import { expect, test } from "@playwright/test";

for (const depth of [50, 200]) {
  test(`repro with depth ${depth}`, async ({ page }) => {
    await page.goto("/");

    await page.evaluate((_depth) => {
      let node = {};

      for (let i = 0; i < _depth; i++) {
        node = { child: node };
      }

      return node;
    }, depth);
  });
}

test("workaround using serializing", async ({ page }) => {
  await page.goto("/");

  const output = await page.evaluate(() => {
    let node = {};

    for (let i = 0; i < 200; i++) {
      node = { child: node };
    }

    return JSON.stringify(node);
  });

  expect(JSON.parse(output)).toBeTruthy();
});
