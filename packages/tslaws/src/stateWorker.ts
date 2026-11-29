import { parentPort } from 'node:worker_threads';
import { projectState } from './githubCli.ts';
import type { CheckOptions } from './types.ts';

// Reading a project's state compiles it, and the compiler holds the thread while it does. A root run reads every
// project, so each is read here, on a thread of its own, and the projects compile side by side.
parentPort!.on('message', (options: CheckOptions) => {
  try {
    parentPort!.postMessage({ ok: true, state: projectState(options) });
  } catch (error) {
    parentPort!.postMessage({ ok: false, error: error instanceof Error ? error.message : String(error) });
  }
});
