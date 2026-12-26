// Takes a picture of a page of a running demo, for example FastAPI's documentation.
//   node scripts/browser-shot.mjs <url> <out.png> [steps.json]
// Steps are done in order: {"click": "selector"}, {"fill": ["selector", "text"]}, {"show": "selector"}, {"wait": 500}, {"shot": "other.png"}.
// {"console": "file.json"} saves what the page has written to the console so far, and {"goto": "url"} opens another page.
// Swagger UI normally comes from a CDN. Set SWAGGER_DIR to an unpacked `swagger-ui-dist` to work offline.
import { readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const [url, out, steps] = process.argv.slice(2);
const [width, height] = (process.env.SIZE ?? "1120x400").split("x").map(Number);
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: 2,
  colorScheme: "dark",
});
if (process.env.SWAGGER_DIR)
  await page.route(/swagger-ui-dist/, (route) =>
    route.fulfill({
      body: readFileSync(join(process.env.SWAGGER_DIR, basename(new URL(route.request().url()).pathname))),
      contentType: route.request().url().endsWith(".css") ? "text/css" : "text/javascript",
    }),
  );
const messages = [];
page.on("console", (m) => messages.push({ type: m.type(), text: m.text() }));
await page.goto(url);
await page.waitForTimeout(1500);
// The dark theme that Swagger UI brings along.
await page.evaluate(() => document.documentElement.classList.add("dark-mode"));
for (const step of steps ? JSON.parse(readFileSync(steps, "utf8")) : []) {
  if (step.click) await page.click(step.click);
  if (step.fill) await page.fill(...step.fill);
  if (step.show)
    await page
      .locator(step.show)
      .first()
      .evaluate((node) => node.scrollIntoView({ block: "start" }));
  if (step.wait) await page.waitForTimeout(step.wait);
  if (step.goto) await page.goto(step.goto);
  if (step.console) writeFileSync(step.console, JSON.stringify(messages.splice(0), null, 2));
  if (step.shot) await page.screenshot({ path: step.shot });
}
await page.screenshot({ path: out });
await browser.close();
