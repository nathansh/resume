import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { chromium } from "playwright";

export interface PrintOptions {
  /** Also write a PNG of each page into this folder (preview-1.png, preview-2.png, ...). */
  previewDir?: string;
}

/**
 * Print the HTML to PDF with Chromium. Fails if any page's content overflows its box,
 * so nothing gets silently clipped at the bottom of a page.
 *
 * Locally this uses the installed Google Chrome; in CI, Playwright's own Chromium.
 */
export async function printPdf(html: string, outPath: string, options: PrintOptions = {}) {
  const browser = await chromium.launch({
    channel: process.env.CI ? undefined : "chrome",
    // Linux Chromium hints glyphs to the pixel grid, which narrows word gaps until PDF text
    // extraction stops seeing spaces ("thefrontend"). Unhinted text keeps true advances.
    args: ["--font-render-hinting=none"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 816, height: 1056 },
      deviceScaleFactor: 2,
    });
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    const overflowing = await page.$$eval(".page", (pages) =>
      pages
        .map((el, i) => ({ page: i + 1, by: el.scrollHeight - el.clientHeight }))
        .filter(({ by }) => by > 0),
    );
    if (overflowing.length > 0) {
      const detail = overflowing.map(({ page, by }) => `page ${page} by ${by}px`).join(", ");
      throw new Error(`Content overflows: ${detail}. Move a pageBreakBefore or trim.`);
    }

    mkdirSync(dirname(outPath), { recursive: true });
    await page.pdf({ path: outPath, preferCSSPageSize: true, printBackground: true });

    if (options.previewDir) {
      mkdirSync(options.previewDir, { recursive: true });
      const pages = await page.$$(".page");
      for (const [i, el] of pages.entries()) {
        await el.screenshot({ path: join(options.previewDir, `preview-${i + 1}.png`) });
      }
    }
  } finally {
    await browser.close();
  }
}
