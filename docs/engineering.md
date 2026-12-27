# What happens to active work when an incompatible record is imported?

Start a run, export it, then change the protocol identifier or detach an output from its task. Import must fail without replacing the active tasks. A valid older run can still be imported.

## Reproduce the case

From the repository root after installing the dependencies listed in the README, run

```sh
node tests/local-runtime.test.js
```

## Decision 1 · Version the interchange format

Application and interchange versions move independently. Accept legacy fields through an explicit conversion step and reject unknown schema versions before modifying state.

## Decision 2 · Validate relationships at runtime

Schemas describe object shape. Runtime checks validate the dependency graph and resolve every output against a task. An invalid import may add an error log but must not replace the active work.

## Limits

The local workspace accepts manual output. There is no model execution service. The web interface loads third-party presentation libraries.

## Reproduce the browser check

Use Node 24 in a clean checkout. Build the pages first where the README specifies a build. Chromium runs in an isolated profile. The test never signs in.

~~~sh
npm ci --prefix checks/browser --ignore-scripts
node checks/browser/node_modules/playwright/cli.js install chromium
node checks/browser/smoke.mjs
~~~
