// Checking several projects at once (src/pool.ts): each takes a share of the one budget, the shares in use never add up
// to more than the budget, and every project runs whatever the others do. Needs `npm run build` for dist/.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { largestShare, projectShare, runShared, type SharedTask } from '../dist/pool.js';

/** Tasks that record how many slots are held at once; each stays open until the next turn of the event loop. */
function recorded(shares: number[]): { tasks: SharedTask<number>[]; peak: () => number; order: number[] } {
  let held = 0;
  let most = 0;
  const order: number[] = [];
  const tasks = shares.map((share, index) => ({
    share,
    run: async (given: number) => {
      held += given;
      most = Math.max(most, held);
      order.push(index);
      await new Promise((resolve) => setImmediate(resolve));
      held -= given;
      return given;
    },
  }));
  return { tasks, peak: () => most, order };
}

describe('largestShare', () => {
  it('keeps two slots back from the largest of several projects', () => {
    assert.equal(largestShare(10, 34), 8);
    assert.equal(largestShare(6, 2), 4);
    assert.equal(projectShare(63, 10, largestShare(10, 34)), 8);
  });

  it('keeps nothing back from a project alone, or in a small budget', () => {
    assert.equal(largestShare(10, 1), 10);
    assert.equal(largestShare(4, 34), 4);
    assert.equal(projectShare(63, 4, largestShare(4, 34)), 4);
  });

  it('leaves room for a project of Node laws beside the largest', async () => {
    const most = largestShare(10, 3);
    const { tasks, peak, order } = recorded([projectShare(0, 10, most), projectShare(63, 10, most)]);
    await runShared(tasks, 10);
    assert.equal(peak(), 10);
    assert.deepEqual(order, [1, 0]);
  });
});

describe('projectShare', () => {
  it('gives a project of Node laws two slots', () => {
    assert.equal(projectShare(0, 10), 2);
  });

  it('gives a project one slot per page law, up to the whole budget', () => {
    assert.equal(projectShare(1, 10), 2);
    assert.equal(projectShare(6, 10), 6);
    assert.equal(projectShare(63, 10), 10);
  });

  it('never gives more than the budget, nor less than one', () => {
    assert.equal(projectShare(0, 1), 1);
    assert.equal(projectShare(40, 1), 1);
  });
});

describe('runShared', () => {
  it('never holds more slots than the budget', async () => {
    const { tasks, peak } = recorded([2, 2, 10, 2, 6, 2, 2, 3]);
    const outcomes = await runShared(tasks, 10);
    assert.equal(outcomes.length, 8);
    assert.ok(peak() <= 10, `held ${peak()} of 10`);
  });

  it('runs the small ones side by side', async () => {
    const { tasks, peak } = recorded([2, 2, 2, 2, 2]);
    await runShared(tasks, 10);
    assert.equal(peak(), 10);
  });

  it('starts the largest first, so it has the budget to itself', async () => {
    const { tasks, order } = recorded([2, 10, 2]);
    await runShared(tasks, 10);
    assert.deepEqual(order, [1, 0, 2]);
  });

  it('returns the outcomes in the order of the tasks', async () => {
    const { tasks } = recorded([2, 10, 4]);
    const outcomes = await runShared(tasks, 10);
    assert.deepEqual(
      outcomes.map((o) => (o.status === 'fulfilled' ? o.value : undefined)),
      [2, 10, 4],
    );
  });

  it('cuts a share above the budget down to it, and runs everything in turn on a budget of one', async () => {
    const { tasks, peak } = recorded([5, 2, 9]);
    const outcomes = await runShared(tasks, 1);
    assert.equal(peak(), 1);
    assert.deepEqual(
      outcomes.map((o) => (o.status === 'fulfilled' ? o.value : undefined)),
      [1, 1, 1],
    );
  });

  it('runs every task when one fails or throws', async () => {
    const outcomes = await runShared<string>(
      [
        { share: 2, run: () => Promise.reject(new Error('one')) },
        {
          share: 2,
          run: () => {
            throw new Error('two');
          },
        },
        { share: 2, run: () => Promise.resolve('three') },
      ],
      2,
    );
    assert.deepEqual(
      outcomes.map((o) => (o.status === 'fulfilled' ? o.value : String((o.reason as Error).message))),
      ['one', 'two', 'three'],
    );
  });

  it('settles at once with nothing to run', async () => {
    assert.deepEqual(await runShared([], 4), []);
  });
});
