import { test, expect } from "@playwright/test";

test("product light split keeps copy on the left and photo on the right", async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === "desktop") {
    await page.setViewportSize({ width: 1536, height: 816 });
  }
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = page.locator("product-showcase");

  await expect(scene).toHaveAttribute("data-layout", "light");
  await expect(scene).toHaveAttribute("data-media-ready", "");
  await expect(scene).toHaveAttribute("data-photo-ready", "");
  await expect(page.locator("#products .feature-grid-content")).toHaveCount(0);
  await expect(page.locator("#products")).not.toHaveAttribute("data-showcase-stick");

  const copy = scene.locator(".showcase-copy");
  const photo = scene.locator(".product-photo");
  const real = scene.locator(".product-photo-real img");

  await expect(copy).toBeVisible();
  await expect(photo).toBeVisible();
  await expect(real).toHaveCSS("opacity", "1");
  await expect(real).toHaveCSS("object-fit", "contain");

  if (testInfo.project.name !== "mobile") {
    const copyBox = await copy.boundingBox();
    const photoBox = await photo.boundingBox();

    expect(copyBox.x).toBeLessThan(photoBox.x);
    expect(copyBox.y + copyBox.height / 2).toBeGreaterThan(photoBox.y);
    expect(copyBox.y + copyBox.height / 2).toBeLessThan(photoBox.y + photoBox.height);
  }

  await expect(scene.getByRole("link", { name: "探索產品" })).toBeVisible();
  await expect(scene.locator(".product-photo a")).toHaveCount(0);
});

test("product light split stays static while scrolling the homepage", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = page.locator("product-showcase");
  const section = page.locator("#products");

  await expect(scene).toHaveAttribute("data-media-ready", "");
  await expect(scene.locator(".product-photo-real")).toHaveCSS("opacity", "1");
  await section.evaluate((node) => {
    const top = node.getBoundingClientRect().top + window.scrollY;

    window.scrollTo(0, top + Math.min(600, Math.max(0, node.offsetHeight - window.innerHeight)));
  });
  await expect(page.locator("#products")).not.toHaveAttribute("data-showcase-stick");
  await expect(scene.locator(".product-photo-real")).toHaveCSS("opacity", "1");
  await expect(scene.locator(".showcase-heading")).toBeVisible();
});
