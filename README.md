# tsc-laws

<p align="center"><img src="docs/media/brand/logo-512.png" alt="tsc-laws" width="128" height="128"></p>

[![npm](https://img.shields.io/npm/v/tslaws)](https://www.npmjs.com/package/tslaws)
[![CI](https://github.com/Jordan-Hall/tsc-laws/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/Jordan-Hall/tsc-laws/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/Jordan-Hall/tsc-laws)](https://github.com/Jordan-Hall/tsc-laws/blob/master/LICENSE)
[![tslaws](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FJordan-Hall%2Ftsc-laws%2Fmaster%2Fdocs%2Fcertificates%2Fbadge-laws.json)](https://github.com/Jordan-Hall/tsc-laws/blob/master/docs/certificates/README.md)
[![certificates](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FJordan-Hall%2Ftsc-laws%2Fmaster%2Fdocs%2Fcertificates%2Fbadge-certificates.json)](https://github.com/Jordan-Hall/tsc-laws/blob/master/docs/certificates/README.md)

**Laws for TypeScript, checked the way Bend 2 checks its laws, without leaving TypeScript.**

A person writes `law` declarations. A coding agent writes the code. One command, `tslaws check`, says whether the code
satisfies every law, proves what it can, tests the rest, and fails if any exported code is not covered by a law or if
anyone touched the laws.

```ts
export law proved clampWithinBounds(x: number, lo: number, hi: number) {
  assume(lo <= hi);
  const y = clamp(x, lo, hi);
  return y >= lo && y <= hi;
}
```

```
$ tslaws check
PROVED    clampWithinBounds (src/math.laws.ts:5) [smt]
BOUNDED   sortOrders (src/math.laws.ts:11) [smt]
          holds within bounds: int values stay within ±2^26; arrays hold at most 4 elements; loops run at most 4 times
FAILED    sortKeepsLength (src/math.laws.ts:17) [property]
          counterexample: [[3,3]]
UNCOVERED sub (src/math.ts) [coverage]
```

## Watch

What is new in **tslaws 1.2** — a 3D Blender & live-footage launch film covering refinement types, vacuity detection, `induct`/`calc`/`lemma`/`requires`/`ensures`/`decreases`/`unreachable`, standard TypeScript `law()` syntax, the native parallel browser runner (`page`, `userEvent`, `expectElement`, `mock`), and pooled native Z3 with an on-disk proof cache:

[![What is new in tslaws 1.2: a silent preview that plays here](docs/media/tslaws-1.2-launch.gif)](docs/media/tslaws-1.2-launch.mp4)

The preview above plays here without sound. [tslaws-1.2-launch.mp4](docs/media/tslaws-1.2-launch.mp4) is the full 1080p film with narration, live footage, and sound.

What tslaws is, in two minutes (laws, proofs, tests, the coverage gate and the lock):

<video src="https://github.com/Jordan-Hall/tsc-laws/raw/master/docs/media/tslaws-explained.mp4" controls muted width="480"></video>

[tslaws-explained.mp4](docs/media/tslaws-explained.mp4)

Laws, migration and delegated accept: why laws make a port safer, and how a person can lend `accept` to an agent for a limited time:

<video src="https://github.com/Jordan-Hall/tsc-laws/raw/master/docs/media/tslaws-delegation-explainer.mp4" controls muted width="480"></video>

[tslaws-delegation-explainer.mp4](docs/media/tslaws-delegation-explainer.mp4)

What is new in tslaws, as a 101-second animated fable: a law is proved or broken by a counterexample, proofs can carry certificates that cvc5 writes and Carcara checks (loops included, through their invariants), a lock catches edits to a law, a proposed law cannot accept itself, laws run in a sandbox, refinement types (`nat`, `posInt`, `intRange`, `nonEmpty`) and proof primitives (`lemma`, `requires`, `ensures`, `decreases`) narrow inputs and guide proofs, browser laws run in parallel top-level pages with native `page` locators, trusted `userEvent` interactions, and `mock()` route interception, and pooled native Z3 with an on-disk proof cache makes repeat checks fly:

[![What is new in tslaws: a silent preview that plays here](docs/media/tslaws-v1.gif)](docs/media/tslaws-v1.mp4)

The preview above plays here without sound. [tslaws-v1.mp4](docs/media/tslaws-v1.mp4) is the same video with the voice.

What it offers:

- **Plain TypeScript or `law` syntax.** Write laws in standard TypeScript with `law('name', (x: int) => ...)` and
  `law.proved(...)` (works with every stock TypeScript editor, linter, and bundler), or use the `law` keyword via our
  fork of [tsc-ts](https://github.com/vercel-labs/tsc-ts) (the TypeScript 7 compiler, ported to TypeScript and compiled
  natively), which parses `law`, enforces the rules of a specification in the checker (TS9101 to TS9106), and emits
  ordinary, type-checked functions. `law` stays a normal identifier everywhere else.
- **Proof where possible, tests everywhere else.** Z3 (pooled native Z3 when available, or WASM) proves laws over exact
  integers, bigints, strings, booleans, records, and built-in refinement types (`nat`, `posInt`, `nonZeroInt`, `uint8`,
  `uint16`, `uint32`, `int32`, `intRange<Lo, Hi>`, `nonEmpty<T>`, `nonEmptyString`, `asciiString`, `finite`),
  bounded-checks arrays, loops and recursion, proves loops for every iteration count with `invariant`, proves unbounded
  claims with natural-number `induct`, chains equational proofs with `calc` and `lemma`, checks contracts with
  `requires`/`ensures`, termination with `decreases`, dead branches with `unreachable`, logical connectives
  (`implies`/`iff`/`distinct`), catches vacuous `assume()` preconditions automatically, and caches unchanged proofs on
  disk. Whatever does not lower is property-tested with inputs generated from your types, shrunk to a minimal
  counterexample. Every result says which it was.
- **Proofs you can check.** `--certify` has cvc5 write a proof and Carcara check it; see the [certificate gallery](docs/certificates/README.md).
- **Agents cannot weaken the laws.** A lock file hashes the laws and coverage exemptions; `tslaws accept` needs a person at
  a terminal. A coverage gate fails exported code that no law reaches.
- **Built for the agent loop.** `tslaws init` scaffolds the rules and a Claude Code hook that blocks commits on failure;
  `--json` and `--summary` give compact output with a next-action hint per result; `--watch` re-checks on save.
- **Browser laws.** A laws file that imports `tslaws/browser` runs in parallel isolated `BrowserContext`s on a real local
  HTTP origin in Chrome, Edge, Chromium, Firefox, or WebKit — top-level pages by default (`--browser-mode page|iframe`,
  `--headed`), with built-in `page` locators (`getByRole`, `getByText`, `getByLabelText`, `getByTestId`,
  `.filter()`, `.first()`), auto-retrying `expectElement()` assertions, Playwright-backed trusted `userEvent` interactions,
  `mock()` route interception, and in-browser `fast-check`. The file name (`*.browser.laws.ts`) decides
  by default, or the imports with `"levels": "imports"`.
- **A dashboard.** `tslaws ui` opens a dashboard: tree, filters, search, counterexamples, source, live reruns.
- **Are the laws strong enough?** `tslaws mutate` changes your code in small ways and reports every change no law notices.
- **Counterexamples stay fixed.** Failures are saved and replayed first on every later run.
- **For CI and editors.** JUnit and GitHub reporters; VS Code CodeLens, diagnostics and status bar.
- **For agents.** `tslaws mcp` (check, explain, propose; no way to accept) and `tslaws promote` for a person to approve proposals.
- **More kinds of law.** Stateful laws (`runModel`), `forall`/`exists` over arrays, accessibility laws with axe-core, and Chromium, Firefox and WebKit.
- **Humans stay in control.** It is TypeScript, so every counterexample, proof obligation and fix is code a person can read
  and run. A VS Code grammar highlights `law`.

Install with `npm i -D tslaws`: the compiler for your platform comes with it. Start with the [guide to laws](docs/laws.md), the [`tslaws` reference](packages/tslaws/README.md), and the
[basic example](examples/basic/README.md). The rest of this file is the upstream tsc-ts README.

---

## tsc-ts (upstream compiler)

<p>
  <a href="https://vercel.com/labs#active-experiments"><img alt="Vercel Labs Experiment" src="https://img.shields.io/badge/LABS-EXPERIMENT-0a0a0a.svg?style=for-the-badge&amp;logo=Vercel&amp;labelColor=000000" height="28"></a>
  <a href="https://github.com/vercel-labs/tsc-ts/blob/main/LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/github/license/vercel-labs/tsc-ts.svg?style=for-the-badge&amp;labelColor=000000" height="28"></a>
</p>

An experimental TypeScript port of the TypeScript 7.0.2 compiler ([TypeScript-Go](https://github.com/microsoft/typescript-go), or tsgo), compiled to native code with [scriptc](https://scriptc.dev).

## Installation

Install the compiler from npm:

```sh
npm install -D tsc-ts
npx tsc-ts -p tsconfig.json
```

The `tsc-ts` package runs a native executable from a per-platform optional dependency (`@tsc-ts/darwin-arm64`, `@tsc-ts/linux-x64-gnu`, …). See [`packages/tsc-ts`](packages/tsc-ts/README.md).

See [CHANGELOG.md](CHANGELOG.md) for release notes and [GitHub Releases](https://github.com/vercel-labs/tsc-ts/releases) for package archives.

To build the packages for the current platform:

```sh
npm run pack:npm -w tsc-ts             # packages/tsc-ts/dist/npm/*.tgz
npm run pack:npm -w tsc-ts -- --check  # also install the tarballs and compile a project
```

`-- --binary dist/tsc` packs an existing native build, relative to `packages/tsc-ts`, instead of building one.

## Packages

| Package                              | Description                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| [`packages/tsc-ts`](packages/tsc-ts) | The compiler, written in TypeScript, with the `tsc-ts` command line and `--api` server.           |
| [`packages/tsgo`](packages/tsgo)     | Reference builds of tsgo (its command line and per-stage drivers) that the tests compare against. |

Tasks run with [Turborepo](https://turborepo.com).

## Documentation

[`apps/web`](apps/web/README.md) contains the tsc-ts compiler guides. [docs/github.md](docs/github.md) covers accepting
laws on GitHub: proposals on pull requests, and the lock written by CI on merge or on demand (or by hand). [docs/monorepo.md](docs/monorepo.md) covers
running every package of a monorepo from the root. [docs/security-laws.md](docs/security-laws.md) covers the CWE-tagged laws of
`tslaws/security` and the OSV check of covered dependencies.

```sh
npm run dev:web
npm run build:web
```

## Requirements

- Node.js 24+ and npm
- Go 1.26
- A scriptc host: macOS, Linux, or Windows, with `clang` available for linking (on Windows, [zig](https://ziglang.org), which scriptc links with there and which compiles the `--api --pipe` server, `packages/tsc-ts/native/pipe-win32.c`; on macOS and Linux, `clang` also compiles the `--api --listen` server, `packages/tsc-ts/native/listen-posix.c`)

## Build

```sh
npm ci
npm run fetch:upstream   # clone tsgo at the pinned commit
npm run build            # the Node build of tsc-ts (packages/tsc-ts/dist) and the documentation site
npm run build:oracle     # tsgo reference builds in packages/tsgo/dist
```

`package.json` pins scriptc `0.4.8`, with its `@scriptc/threads` package. The build fails with any other version.

## Compiler

`packages/tsc-ts/src/compiler` is the compiler, ported from tsgo 7.0.2 as idiomatic TypeScript. Each part is compared with tsgo on TypeScript's test corpus (about 12,500 files, 17,000 units after splitting multi-file cases):

| Part                         | Compared with tsgo                                  | Status                   |
| ---------------------------- | --------------------------------------------------- | ------------------------ |
| Scanner                      | tokens, values, errors, rescans, JSDoc              | all files match          |
| Parser and AST               | tree, diagnostics, API source file encoding         | all units match          |
| Binder                       | symbols, tables, flow graph, name resolution        | all units match          |
| Module resolution            | results, package IDs, `--traceResolution`           | all requests match       |
| `tsconfig.json` and programs | `--showConfig`, `--listFilesOnly`, `--explainFiles` | all cases match          |
| Command line and options     | output, errors, exit codes, `--locale`              | all cases match          |
| Diagnostics catalog          | messages, 13 translations, output formats           | all match                |
| JavaScript emit              | emitted files, 39 option sets                       | all compared units match |
| Declaration emit             | `.d.ts` and `.d.ts.map` output, declaration errors  | all units match          |
| `--build`, `--incremental`   | output, `.tsbuildinfo`, emitted files, `--watch`    | all scenarios match      |
| Type checker                 | diagnostics per file                                | all files match          |

The corpus scripts are in `packages/tsc-ts/scripts` (`*-corpus.mjs`).

## API server

`tsc-ts --api` serves the same API as TypeScript 7.0.2's `tsc --api`, over stdin and stdout, so tools that drive `tsc --api` (such as scriptc) can run `tsc-ts` instead. On Windows the native executable also serves it over a named pipe it creates (`--pipe \\.\pipe\<name>`), as `tsc --api --pipe` does. On macOS and Linux it serves one client at a time on a Unix socket it creates (`--listen <path>`), keeping parsed files between clients.

```sh
npm run build -w tsc-ts
node packages/tsc-ts/dist/tsc-ts/src/main.js --api --cwd path/to/project
```

Native builds read lib files from the executable's directory, or from `TSC_TS_LIB_DIR`:

```sh
npm run build:native -w tsc-ts       # packages/tsc-ts/dist/tsc
npm run build:native:dev -w tsc-ts   # unoptimized, faster to build
TSC_TS_LIB_DIR=upstream/TypeScript/tsc/internal/bundled/libs packages/tsc-ts/dist/tsc -p path/to/project
```

`build:native` optimizes with a committed profile. `npm run refresh-profile -w tsc-ts` collects it again on Linux: it builds an instrumented tsc-ts, checks the tsc-ts sources and the eight projects in `packages/tsc-ts/profiles/projects.json` with it at `--checkers 1` (tRPC, Playwright, TypeORM, Excalidraw, Sentry, VS Code, T3 Code server and T3 Code web, at pinned commits), and merges the results. The first run clones and installs the projects into `~/.cache/tsc-ts/profile-projects` (`--projects-dir` chooses another directory); later runs reuse them. `--project <dir>[:<tsconfig>]` adds a project, and `--jobs <n>` sets how many checks run at once.

On Linux, the optimized build passes `--exceptions=rare` to scriptc: the check's recursive functions propagate an exception by native unwinding instead of testing a status after each of their calls. The committed profile is collected from builds with the same option (`refresh-profile` passes it to every build), since a profile describes the code of a build with a given setting. Other platforms keep scriptc's status checks.

The pinned scriptc has a second profile phase, so `build:native` builds with the two-phase profile `packages/tsc-ts/profiles/tsc-ts.cs.profdata`, and `refresh-profile` collects only that one. A scriptc without a second phase builds with the one-phase profile `packages/tsc-ts/profiles/tsc-ts.profdata`, which only such a scriptc collects: a scriptc with a second phase instruments different code, though it can report the same version.

`packages/tsc-ts/profiles/tsc-ts.cs.json` and `tsc-ts.json` record the scriptc that collected each profile, whether it has a second profile phase, and the number of functions the profile describes. `tests/profile.test.mjs` fails when neither profile was collected with the pinned scriptc, since the code scriptc generates changes between versions, or when the one-phase profile was collected with a scriptc that has a second profile phase. A profile from older tsc-ts sources still applies to the functions that did not change. `build:native` reports how many of the described functions the build annotates; below 95% it prints a warning, and below 90% it fails when the `CI` environment variable is set. Both messages name `npm run refresh-profile -w tsc-ts`, which takes about 4 minutes on 16 cores once the projects are installed. A scriptc that prints no profile report, or a `tsc-ts.json` without a function count, skips the check with a note. Windows builds print the match as a note without checking it: scriptc inlines its allocator's fast paths on Linux and macOS but not on Windows, so most functions there have different control flow from the profile collected on Linux.

`TSC_TS_BIN=packages/tsc-ts/dist/tsc` runs the tsc-ts tests that take a native build against it.

The server is checked against `tsc --api` 7.0.2 response by response, and scriptc builds the same programs with either. It runs on the tsc-ts compiler, natively or under Node.

Language service methods are supported: `getCompletionsAtPosition`, `getImportAdderEdits`, `getJsDocTags`, `getDocumentationComment`, `getReferencesToSymbolInFile`, `getReferencedSymbolsForNode` and `getSignatureUsages`. Completions include auto imports from the project and its dependencies, and `getImportAdderEdits` returns the edits that import symbols into a file, as in `tsc --api`. The profiling methods (`startCPUProfile`, `stopCPUProfile`, `saveHeapProfile`) are not supported.

## Testing

```sh
npm test                     # compare tsc-ts with tsgo
npm run bench -w tsc-ts      # time tsc-ts against tsgo and TypeScript's JavaScript compiler
npm run lint                 # oxlint
npm run format               # oxfmt
```

## License

[Apache-2.0](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for TypeScript-Go and other third-party notices.
