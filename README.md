```sh
$ pnpm install
$ pnpm test

> playwright-evaluate-error@ test /x/playwright-evaluate-error
> playwright test


Running 3 tests using 1 worker

  ✓  1 example.test.ts:4:7 › repro with depth 50 (60ms)
  ✘  2 example.test.ts:4:7 › repro with depth 200 (55ms)
  ✓  3 example.test.ts:19:5 › workaround using serializing (53ms)


  1) example.test.ts:4:7 › repro with depth 200 ────────────────────────────────────────────────────

    Error: page.evaluate: Execution context was destroyed, most likely because of a navigation.

       5 |     await page.goto("/");
       6 |
    >  7 |     await page.evaluate((_depth) => {
         |                ^
       8 |       let node = {};
       9 |
      10 |       for (let i = 0; i < _depth; i++) {
        at /x/playwright-evaluate-error/example.test.ts:7:16

    Error Context: test-results/example-repro-with-depth-200/error-context.md

  1 failed
    example.test.ts:4:7 › repro with depth 200 ─────────────────────────────────────────────────────
  2 passed (1.5s)
 ELIFECYCLE  Test failed. See above for more details.
```
