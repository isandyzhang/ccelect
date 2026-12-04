import { test, expect } from "@playwright/test";
import { writeFile } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  // External fonts and embedded players are not needed to verify local visitor flows.
  await page.route(/https:\/\/(?:fonts\.|www\.youtube|i\.ytimg)/, (route) => route.abort());
});

for (const prefix of ["", "/en", "/ja"]) {
  test(`${prefix || "zh-tw"}: search, empty results, query changes and contact`, async ({
    page,
  }) => {
    const errors = [];

    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${prefix}/search/?q=Exoweld`);
    await expect(page.locator(".search-result").first()).toBeVisible();
    const hrefs = await page
      .locator(".search-result-title a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));

    expect(
      hrefs.every((href) =>
        prefix ? href?.startsWith(`${prefix}/`) : !/^\/(en|ja)\//.test(href || "")
      )
    ).toBe(true);
    const field = page.locator('input[name="q"]');

    await field.fill("zzqvzx987654321");
    await expect(page.locator(".search-status")).toContainText("zzqvzx987654321");
    await expect(page.locator(".search-result")).toHaveCount(0);
    await field.fill("Exoweld");
    await field.fill("WE");
    await expect(page.locator(".search-section")).toHaveAttribute("aria-busy", "false");
    await expect(page).toHaveURL(/q=WE/);
    await expect(page.locator(".search-status")).toContainText("WE");
    await field.fill(prefix === "/en" ? "grounding" : "接地");
    await page.locator(".search-tab").nth(1).click();
    await expect(page.locator(".search-result").first()).toBeVisible();
    expect(
      await page
        .locator(".search-result-title a")
        .evaluateAll((links) => links.every((link) => link.getAttribute("href").includes("/blog/")))
    ).toBe(true);
    await page.goto(`${prefix}/contact/`);
    await expect(page.locator("main form")).toHaveCount(0);
    await expect(page.locator('main a[href="tel:+886223632992"]')).toBeVisible();
    await expect(page.locator('main a[href="mailto:cce@ccelect.com.tw"]')).toBeVisible();
    await expect(page.locator('main a[href*="line.me"]')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test(`${prefix || "zh-tw"}: series pages, product details and localized contact`, async ({
    page,
  }, testInfo) => {
    const errors = [];
    const wSeries = `${prefix}/products/exoweld/w-series/`;
    const gSeries = `${prefix}/products/exoweld/g-series/`;

    page.on("pageerror", (error) => errors.push(error.message));

    // Legacy showcase bookmarks soft-redirect to the series page.
    await page.goto(`${prefix}/products/?series=w`);
    await expect(page).toHaveURL(wSeries);

    await page.goto(gSeries);
    await expect(page).toHaveURL(gSeries);
    await expect(page.locator(".product-series")).toBeVisible();
    await expect(page.locator(".catalog-card-body h2")).toHaveText([
      "GEE",
      "GET",
      "GST",
      "GEY",
      "GEP",
    ]);
    await page.locator('a[href$="/gee/"]').click();
    await expect(page.locator("h1")).toHaveText("GEE");
    await expect(page.locator(".product-specs")).toContainText("140828");
    await expect(page.locator(".product-specs")).toContainText("22-325 mm²");
    await page.locator(".product-cta-secondary").click();
    await expect(page).toHaveURL(gSeries);

    await page.goto(wSeries);
    await page.locator('a[href$="/we/"]').click();
    await expect(page.locator("h1")).toHaveText("WE");
    const selector = page.locator("[data-mold-selector]");

    await expect(selector.getByRole("button", { name: "Imperial" })).toHaveCount(0);
    await selector.locator("[data-conductor-a]").selectOption("100");
    await expect(selector.locator('[data-conductor-b] option[value="100"]')).toHaveText("100 mm²");
    await selector.locator("[data-conductor-b]").selectOption("100");
    await expect(selector.locator("[data-model]")).toHaveValue("WE-100/100");
    const csv = await page.request.get("/downloads/we-mold-combinations-demo.csv");

    expect(await csv.text()).not.toMatch(/AWG|kcmil|nearest US/i);
    await expect(page.locator(".product-cta-secondary")).toHaveAttribute("href", wSeries);
    await expect(page.locator(".product-cta-primary")).toHaveAttribute(
      "href",
      `${prefix}/contact/`
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth + 1
    );

    expect(overflow).toBe(false);
    await page.screenshot({ path: testInfo.outputPath("product.png"), fullPage: true });
    await page.locator(".product-cta-primary").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/contact/$`));
    expect(errors).toEqual([]);
  });

  test(`${prefix || "zh-tw"}: welding tools open their own photo and description`, async ({
    page,
  }) => {
    const catalog = `${prefix}/products/welding-tools/`;

    await page.goto(`${catalog}#molds`);
    await expect(page.locator(".catalog-card-hit")).toHaveCount(11);
    const mold = page.locator("#molds");
    const title = (await mold.locator("h2").textContent())?.trim();

    await mold.locator(".catalog-card-hit").click();
    await expect(page).toHaveURL(`${catalog}molds/`);
    const detail = page.locator(".tool-detail");

    await expect(detail.locator("h1")).toHaveText(title ?? "");
    await expect(detail.locator(".tool-description")).not.toBeEmpty();
    await expect(detail.locator("img")).toHaveCount(1);
    await detail.locator("img").evaluate((img) => img.decode());
    await expect(page.locator("[data-mold-selector]")).toHaveCount(0);
    await detail.locator(".tool-back").click();
    await expect(page).toHaveURL(`${catalog}#molds`);

    await page.locator("#split-mold .catalog-card-hit").click();
    await expect(page).toHaveURL(`${catalog}split-mold/`);
    await expect(detail.locator("figcaption")).toBeVisible();
  });
}

test("both product listings mark draft series and switch galleries in place", async ({
  page,
}) => {
  const labels = [];

  for (const path of ["/products/", "/products/all/"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const filters = page.locator("#exoweld [data-series-filter]");
    const draft = page.locator('[data-series-filter="s"]');
    const g = page.locator('[data-series-filter="g"]');

    await expect(filters).toHaveCount(8);
    await expect(draft).toHaveJSProperty("tagName", "SPAN");
    await expect(draft.getByRole("img", { name: "規劃中", exact: true })).toBeVisible();
    await expect(g).toHaveAttribute("href", "#product-lineup-series-g");
    await expect(g.locator("img")).not.toHaveAttribute("src", /140828/);
    await expect(g.locator(".product-lineup__draft-marker")).toHaveCount(0);
    labels.push(await filters.allTextContents());
  }

  expect(labels[0]).toEqual(labels[1]);

  await page.goto("/products/", { waitUntil: "domcontentloaded" });
  await page.locator('[data-series-filter="g"]').click();
  await expect(page).toHaveURL(/\/products\/\?series=g/);
  await expect(page.locator('[data-series-gallery="g"]')).toBeVisible();
  await expect(page.locator('[data-series-gallery="w"]')).toBeHidden();
  await expect(page.locator('[data-series-filter="g"]')).toHaveAttribute("aria-current", "true");
});

test("search module download failure can be retried", async ({ page }) => {
  let fail = true;

  await page.route("**/pagefind/pagefind.js*", (route) =>
    fail ? route.abort() : route.continue()
  );
  await page.goto("/search/?q=Exoweld");
  const retry = page.locator(".search-retry");

  await expect(retry).toBeVisible();
  fail = false;
  await retry.click();
  await expect(page.locator(".search-result").first()).toBeVisible();
  await expect(retry).toBeHidden();
});

test("an older search cannot replace a newer query", async ({ page }) => {
  await page.route("**/pagefind/pagefind.js*", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `export async function search(query) {
      window.__queries = [...(window.__queries || []), query];
      await new Promise(resolve => setTimeout(resolve, query === "slow" ? 900 : 10));
      if (query === "slow") window.__slowFinished = true;
      return { results: [{ id: query, data: async () => ({ url: "/products/", excerpt: query, meta: { title: query } }) }] };
    }`,
    })
  );
  await page.goto("/search/?q=slow");
  await page.waitForFunction(() => window.__queries?.includes("slow"));
  await page.locator('input[name="q"]').fill("quick");
  await expect(page.locator(".search-result-title")).toHaveText("quick");
  await page.waitForFunction(() => window.__slowFinished);
  await expect(page.locator(".search-result-title")).toHaveText("quick");
  await expect(page.locator(".search-result")).toHaveCount(1);
});

test("a rejected search API request can be retried without an unhandled error", async ({
  page,
}) => {
  const errors = [];

  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/pagefind/pagefind.js*", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `export async function search() {
      if (!window.__failedSearch) { window.__failedSearch = true; throw new Error("Temporary index failure"); }
      return { results: [{ id: "WE", data: async () => ({ url: "/products/", excerpt: "WE", meta: { title: "WE" } }) }] };
    }`,
    })
  );
  await page.goto("/search/?q=WE");
  await expect(page.locator(".search-retry")).toBeVisible();
  await page.locator(".search-retry").click();
  await expect(page.locator(".search-result-title")).toHaveText("WE");
  expect(errors).toEqual([]);
});

test("production excludes upstream drafts and disables unavailable translations", async ({
  page,
  request,
}) => {
  expect((await request.get("/pricing/")).status()).toBe(404);
  expect(
    (await request.get("/blog/why-we-rebuilt-our-dns-resolver-from-scratch-again/")).status()
  ).toBe(404);
  const sitemap = await (await request.get("/sitemap-0.xml")).text();

  expect(sitemap).not.toContain("dns-resolver");
  expect(sitemap).not.toContain("/pricing/");
  await page.goto("/blog/exothermic-welding-process/");
  await page.locator(".lang-switcher summary").click();
  await expect(page.locator('.language-menu [data-locale="en"]')).toHaveAttribute(
    "aria-disabled",
    "true"
  );
  await expect(page.locator('.language-menu [data-locale="en"]')).not.toHaveAttribute("href");
  // The same persisted menu must regain valid links on the next page.
  await page.locator(".lang-switcher summary").press("Escape");
  await page.locator('main a[href="/blog/"]').first().click();
  await page.locator(".lang-switcher summary").click();
  await expect(page.locator('.language-menu [data-locale="en"]')).toHaveAttribute(
    "href",
    "/en/blog/"
  );
});

test("mobile menu traps focus, closes with Escape and works after navigation", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  const errors = [];

  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/products/");
  const hamburger = page.locator(".nav-hamburger");

  await hamburger.click();
  const productsTrigger = page.getByRole("button", { name: "商品櫥窗" });
  await expect(productsTrigger.locator(".nav-item-icon")).toHaveCSS("opacity", "0");
  await productsTrigger.click();
  const productsPanel = page.locator(".mobile-categories-panel");
  await expect(productsPanel).toHaveCSS("opacity", "1");
  await expect(page.locator(".mobile-list")).toHaveCSS("opacity", "0");
  const exoweld = productsPanel.getByRole("button", { name: "Exoweld 熱熔接型錄" });
  const back = productsPanel.getByRole("button", { name: "返回主選單" });
  await expect(back).toBeFocused();
  await expect(productsPanel.getByRole("link", { name: "W 系列" })).toHaveCount(0);
  await expect(productsPanel.locator(".mobile-category-trigger")).toHaveCount(3);
  await exoweld.click();
  const category = page.locator(".mobile-category-panel.is-active");
  const categoryBack = category.getByRole("button", { name: "返回商品分類" });
  await expect(categoryBack).toBeFocused();
  await expect(category.getByRole("link", { name: "W 系列" })).toBeVisible();
  await categoryBack.click();
  await expect(exoweld).toBeFocused();
  await back.click();
  await expect(productsTrigger).toBeFocused();
  await expect(productsPanel).toHaveAttribute("inert", "");
  await page.keyboard.press("Escape");

  for (let cycle = 0; cycle < 3; cycle++) {
    await hamburger.click();
    const menu = page.locator(".mobile.is-open");

    await expect(menu).toBeVisible();
    await expect(menu.locator(".mobile-close")).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    expect(await menu.evaluate((node) => node.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(hamburger).toBeFocused();
    await expect(page.locator(".mobile")).toHaveAttribute("inert", "");
  }
  await hamburger.click();
  await productsTrigger.click();
  await exoweld.click();
  await category.getByRole("link", { name: "W 系列" }).click();
  await expect(page).toHaveURL(/\/products\/exoweld\/w-series\/$/);
  await hamburger.click();
  await expect(page.locator(".mobile.is-open")).toBeVisible();
  await page.keyboard.press("Escape");
  expect(errors).toEqual([]);
});

test("animation cleanup survives repeated client navigation", async ({ page }, testInfo) => {
  const errors = [];

  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (let cycle = 0; cycle < 2; cycle++) {
    await page.locator("grounding-flow").scrollIntoViewIfNeeded();
    await expect(page.locator("grounding-flow")).toHaveAttribute("data-ready", "true", {
      timeout: 15000,
    });
    await page.locator('main a[href="/contact/"]').first().click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await page.locator(".main-nav-logo-link").click();
    await expect(page).toHaveURL("/");
  }
  await page.screenshot({ path: testInfo.outputPath("home.png"), fullPage: true });
  const media = await page.evaluate(() => ({
    images: Array.from(document.images).map((img) => ({
      src: img.currentSrc,
      loading: img.loading,
      width: img.naturalWidth,
    })),
    resources: performance.getEntriesByType("resource").map((entry) => ({
      url: entry.name,
      bytes: entry.transferSize,
      ms: entry.duration,
    })),
  }));

  await testInfo.attach("media.json", {
    body: JSON.stringify(media, null, 2),
    contentType: "application/json",
  });
  await writeFile(testInfo.outputPath("media.json"), JSON.stringify(media, null, 2));
  expect(errors).toEqual([]);
});
