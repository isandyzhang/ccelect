import { test, expect } from "@playwright/test";

const scrollToProgress = (page, progress) =>
  page.locator(".grounding-track").evaluate((track, value) => {
    const top = track.getBoundingClientRect().top + window.scrollY;
    const frameHeight = track.querySelector(".grounding-sticky").offsetHeight;

    window.scrollTo(0, top + (track.getBoundingClientRect().height - frameHeight) * value);
  }, progress * 0.8);

const sceneProgress = (page) =>
  page.locator(".grounding-experience").evaluate((section) => ({
    structures: Number(section.style.getPropertyValue("--structures-opacity")),
    power: Number(section.style.getPropertyValue("--power-draw")),
    copper: Number(section.style.getPropertyValue("--copper-base")),
    annotations: Number(section.style.getPropertyValue("--anno-progress")),
  }));

test("grounding waits for every image and reveals the current scroll frame", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "mobile");
  const errors = [];
  let releaseCopper;
  const copperGate = new Promise((resolve) => {
    releaseCopper = resolve;
  });

  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(/scene-copper/, async (route) => {
    await copperGate;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const scene = page.locator("grounding-flow");

  try {
    await expect
      .poll(() => page.locator("img.scene-structures").evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(0);
    await scrollToProgress(page, 0.9);
    await expect(scene).not.toHaveAttribute("data-media-ready");
    await expect(scene).toHaveCSS("opacity", "0");
    await expect(scene).toHaveCSS("visibility", "hidden");
    expect(await sceneProgress(page)).toEqual({
      structures: 0.35,
      power: 0,
      copper: 0,
      annotations: 0,
    });
  } finally {
    releaseCopper();
  }

  await expect(scene).toHaveAttribute("data-media-ready", "true", { timeout: 15000 });
  await expect(scene).toHaveAttribute("data-ready", "true");
  await expect(scene).toHaveCSS("transition-duration", "0.35s");
  await expect(scene).toHaveCSS("opacity", "1");
  const lateFrame = await sceneProgress(page);

  expect(lateFrame.structures).toBe(1);
  expect(lateFrame.copper).toBe(1);
  expect(lateFrame.annotations).toBeCloseTo((0.9 - 0.82) / (0.95 - 0.82), 2);
  await expect(scene.getByRole("heading", { name: "全方位接地網熔接解決方案" })).toBeVisible();
  await expect(scene.getByText("點擊節點查看不同銅導體接頭規格與適用工況")).toHaveCount(0);
  const eyebrow = scene.locator(".grounding-eyebrow");
  const title = scene.getByRole("heading", { name: "全方位接地網熔接解決方案" });
  const scrollToEntry = (fraction) =>
    page.locator(".grounding-track").evaluate((track, value) => {
      const top = track.getBoundingClientRect().top + window.scrollY;

      window.scrollTo(0, top - innerHeight * value);
    }, fraction);

  await scrollToEntry(0.7);
  await expect(eyebrow).toHaveCSS("opacity", "0");
  await expect(title).toHaveCSS("opacity", "0");
  await expect(title).toHaveCSS("translate", "0px -24px");
  await scrollToEntry(0.5);
  await expect
    .poll(() => eyebrow.evaluate((element) => Number(getComputedStyle(element).opacity)))
    .toBeCloseTo(0.5, 1);
  await expect(title).toHaveCSS("opacity", "0");
  await scrollToEntry(0.4);
  await expect
    .poll(() => title.evaluate((element) => Number(getComputedStyle(element).opacity)))
    .toBeCloseTo(0.29, 1);
  await scrollToEntry(0.15);
  await expect(title).toHaveCSS("opacity", "1");
  await expect(title).toHaveCSS("translate", "0px");
  await expect(scene.locator(".anno-hotspot")).toHaveCount(3);
  await expect(scene.locator(".anno-label[data-active]")).toHaveCount(0);
  const revealedCards = scene.locator(".anno-label[data-revealed]");

  await scrollToProgress(page, 0.8);
  await expect(revealedCards).toHaveCount(0);
  await scrollToProgress(page, 0.84);
  await expect(revealedCards.locator(".anno-text")).toHaveText(["T 接"]);
  await scrollToProgress(page, 0.88);
  await expect(revealedCards.locator(".anno-text")).toHaveText(["T 接", "十字熔接"]);
  await scrollToProgress(page, 0.94);
  await expect(revealedCards.locator(".anno-text")).toHaveText(["T 接", "十字熔接", "直通熔接"]);
  await expect(revealedCards.last()).toHaveCSS("opacity", "1");
  const weCard = await revealedCards.last().boundingBox();
  const factoryImage = await scene.locator("img.scene-structures").boundingBox();
  expect(weCard.y + weCard.height).toBeLessThanOrEqual(factoryImage.y + 1);
  await expect(scene.locator(".anno-overlay g[data-revealed]")).toHaveCount(3);
  for (const [model, title] of [
    ["wt", "T 接"],
    ["wx", "十字熔接"],
    ["we", "直通熔接"],
  ]) {
    const hotspot = scene.locator(`.anno-hotspot[data-model="${model}"]`);
    const callout = scene.locator(`.anno-label[href="/products/exoweld/w-series/${model}/"]`);
    const route = scene.locator(`.anno-overlay g[data-model="${model}"]`);

    await hotspot.hover();
    await expect(hotspot).toHaveAttribute("aria-expanded", "true");
    await expect(callout.locator(".anno-details > *")).toHaveText([model.toUpperCase(), title]);
    await expect(callout.locator(".anno-model")).toHaveCSS("font-size", "26px");
    await expect(callout).toBeVisible();
    await expect(scene.locator(".anno-overlay g[data-active]")).toHaveCount(1);
    await expect(route.locator(".anno-leader")).toHaveCSS("stroke-width", "1px");
    await expect(route.locator(".anno-leader")).toHaveCSS("stroke-dasharray", "none");
    await expect
      .poll(() => callout.locator(".anno-photo img").evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  const we = scene.locator('.anno-hotspot[data-model="we"]');

  await we.click();
  await page.mouse.move(4, 4);
  await expect(we).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(scene.locator(".anno-label[data-active]")).toHaveCount(0);
  await we.focus();
  await page.keyboard.press("Enter");
  await expect(scene.locator('.anno-label[data-model="we"]')).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(we).toBeFocused();
  await expect(scene.locator(".anno-label[data-active]")).toHaveCount(0);
  await expect(revealedCards).toHaveCount(3);
  await scene.getByRole("button", { name: "暫停動畫" }).click();
  await expect(we.locator(".anno-beacon")).toHaveCSS("background-color", "rgb(239, 68, 68)");
  expect(
    await we
      .locator(".anno-beacon")
      .evaluate((beacon) => getComputedStyle(beacon, "::after").animationPlayState)
  ).toBe("paused");
  await expect
    .poll(() =>
      scene.locator("canvas").evaluate((canvas) => {
        const context = canvas.getContext("2d");
        const pixels = context.getImageData(378, 487, 5, 5).data;

        return Array.from({ length: pixels.length / 4 }, (_, index) =>
          Array.from(pixels.slice(index * 4, index * 4 + 4))
        ).some(([r, g, b, alpha]) => r > 120 && r - g > 32 && r > b * 1.6 && alpha === 255);
      })
    )
    .toBe(true);
  await page.screenshot({ path: testInfo.outputPath("grounding-ready.png") });

  await scrollToProgress(page, 0);
  await expect(revealedCards).toHaveCount(0);
  await expect(page.locator("img.scene-structures")).toHaveCSS("opacity", "0.35");
  await expect(page.locator("img.scene-powered")).toHaveCSS("clip-path", "inset(0px 100% 0px 0px)");
  await expect(page.locator("img.scene-copper")).toHaveCSS("opacity", "0");
  await page.screenshot({ path: testInfo.outputPath("grounding-start.png") });

  await scrollToProgress(page, 0.3);
  await expect(page.locator("img.scene-structures")).toHaveCSS("opacity", "1");
  await expect.poll(async () => (await sceneProgress(page)).copper).toBe(0);
  await scrollToProgress(page, 0.9);
  await expect
    .poll(async () => (await sceneProgress(page)).annotations)
    .toBeCloseTo(lateFrame.annotations, 2);
  expect(errors).toEqual([]);
  await scrollToProgress(page, 0.95);
  await scene.locator('.anno-label[data-model="we"]').click();
  await expect(page).toHaveURL(/\/products\/exoweld\/w-series\/we\/$/);
  await expect(page.getByRole("heading", { name: "WE", exact: true })).toBeVisible();
});

test("homepage hero copy holds its position on entry and while fading out", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const hero = page.locator("#homepage-banner");
  const copy = hero.locator(".hero-image-banner__copy");
  await expect(hero.locator(".hero-image-banner__line-inner").first()).toHaveCSS(
    "animation-name",
    "none"
  );
  await expect(hero.locator(".hero-image-banner__description-en")).toHaveCSS(
    "animation-name",
    "none"
  );
  await expect(copy).toHaveCSS("translate", "none");
});

test("mobile homepage keeps the hero and product banner in the page flow", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const hero = page.locator("#homepage-banner");

  await expect(hero).toHaveCSS("position", "relative");
  expect(await hero.evaluate((node) => node.offsetHeight / innerHeight)).toBeLessThan(0.8);
  await expect(hero.locator("video")).toHaveCSS("object-fit", "cover");
  const banner = page.locator("#products");

  await expect(banner.locator("product-showcase")).toHaveAttribute("data-media-ready", "");
  await expect(banner).not.toHaveAttribute("data-showcase-stick");
  await expect(banner.locator(".product-photo-real img")).toHaveCSS("object-fit", "cover");
  await expect(banner.locator(".feature-grid-content")).toHaveCount(0);
});

test("grounding reveals mobile layers before synchronizing the carousel and numbered hotspots", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const scene = page.locator("grounding-flow");
  const hotspots = scene.locator(".anno-hotspot");
  const carousel = scene.locator(".anno-labels");
  const sticky = page.locator(".grounding-sticky");

  await expect(scene).toHaveAttribute("data-media-ready", "true");
  await expect(scene).toHaveAttribute("data-ready", "true");
  await expect(sticky).toHaveCSS("position", "sticky");
  await expect(scene.locator("img.scene-copper")).toHaveCSS("object-fit", "contain");
  await expect(carousel.locator(".anno-label:not([inert])")).toHaveCount(3);
  await scrollToProgress(page, 0);
  await expect(scene.locator("img.scene-structures")).toHaveCSS("opacity", "0.35");
  await expect(scene.locator("img.scene-copper")).toHaveCSS("opacity", "0");
  await scrollToProgress(page, 0.3);
  await expect(scene.locator("img.scene-structures")).toHaveCSS("opacity", "1");
  await expect.poll(async () => (await sceneProgress(page)).power).toBeGreaterThan(0);
  expect((await sceneProgress(page)).copper).toBe(0);
  await scrollToProgress(page, 0.56);
  await expect(scene.locator("img.scene-copper")).toHaveCSS("opacity", "1");
  const litPixels = () =>
    scene.locator("canvas").evaluate((canvas) => {
      const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
      let total = 0;

      for (let i = 3; i < data.length; i += 4) if (data[i]) total++;
      return total;
    });

  const partialCopper = await litPixels();

  expect(partialCopper).toBeGreaterThan(1);
  await scrollToProgress(page, 0.95);
  await expect.poll(litPixels).toBeGreaterThan(partialCopper);
  expect((await sticky.boundingBox()).y).toBeCloseTo(0, 0);
  await expect(hotspots.locator(".anno-number")).toHaveText(["1", "2", "3"]);
  await expect(hotspots.nth(0)).toHaveAttribute("aria-current", "true");
  await expect(hotspots.nth(0).locator(".anno-number")).toHaveCSS(
    "background-color",
    "rgb(252, 165, 165)"
  );
  await hotspots.nth(2).tap();
  await expect(hotspots.nth(2)).toHaveAttribute("aria-current", "true");
  await expect(carousel.locator(".anno-label[data-active]")).toHaveAttribute("data-model", "we");
  await carousel.evaluate((element) => element.scrollTo({ left: 0, behavior: "instant" }));
  await expect(hotspots.nth(0)).toHaveAttribute("aria-current", "true");
  await scrollToProgress(page, 0.3);
  await expect(scene.locator("img.scene-copper")).toHaveCSS("opacity", "0");
  await scrollToProgress(page, 0.95);
  const wtCard = carousel.locator('.anno-label[data-model="wt"]');

  await expect(wtCard.locator(".anno-details > *")).toHaveText(["WT", "T 接"]);
  await expect(wtCard.locator(".anno-model")).toHaveCSS("font-size", "20px");
  await wtCard.tap();
  await expect(page).toHaveURL(/\/products\/exoweld\/w-series\/wt\/$/);
});

test("grounding tolerates a failed image and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(/scene-copper/, (route) => route.abort());
  await page.goto("/");
  await scrollToProgress(page, 0.9);
  const scene = page.locator("grounding-flow");

  await expect(scene).toHaveAttribute("data-media-ready", "true");
  await expect(scene).toHaveCSS("opacity", "1");
  await expect(scene).toHaveCSS("transition-duration", "0s");
  const title = scene.getByRole("heading", { name: "全方位接地網熔接解決方案" });

  await expect(title).toHaveCSS("translate", "none");
  await expect(title).toHaveCSS("clip-path", "none");
  await expect(page.locator("img.scene-copper")).toHaveCSS("visibility", "hidden");
  await expect(scene).not.toHaveAttribute("data-ready");
});

test("grounding layers still follow scrolling with reduced motion enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const scene = page.locator("grounding-flow");

  await expect(scene).toHaveAttribute("data-media-ready", "true");
  await expect(page.locator(".grounding-sticky")).toHaveCSS("position", "sticky");
  await scrollToProgress(page, 0);
  await expect(scene.locator("img.scene-structures")).toHaveCSS("opacity", "0.35");
  await expect(scene.locator("img.scene-copper")).toHaveCSS("opacity", "0");
  await scrollToProgress(page, 0.3);
  await expect.poll(async () => (await sceneProgress(page)).power).toBeGreaterThan(0);
  expect((await sceneProgress(page)).copper).toBe(0);
  await scrollToProgress(page, 0.95);
  await expect(scene.locator("img.scene-copper")).toHaveCSS("opacity", "1");
  await expect(scene.locator('.anno-hotspot[data-model="wt"]')).not.toHaveAttribute("inert");
  await expect(scene.locator(".playback")).toBeHidden();

  const remaining = await page.locator(".grounding-track").evaluate((track) => {
    return (
      track.getBoundingClientRect().bottom - track.querySelector(".grounding-sticky").offsetHeight
    );
  });
  expect(remaining).toBeGreaterThan(page.viewportSize().height * 0.18);
  await page.evaluate((distance) => window.scrollBy(0, distance), remaining / 2);
  await expect
    .poll(() => sceneProgress(page))
    .toEqual({
      structures: 1,
      power: 1,
      copper: 1,
      annotations: 1,
    });
  expect((await page.locator(".grounding-sticky").boundingBox()).y).toBeCloseTo(0, 0);
});

test("grounding stays readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  try {
    await page.goto("/");
    await expect(page.locator("grounding-flow")).toHaveCSS("opacity", "1");
    await expect(page.locator("grounding-flow")).toHaveCSS("visibility", "visible");
    await expect(page.locator(".anno-label")).toHaveCount(3);
    await expect(page.locator(".anno-label").first()).toBeVisible();
  } finally {
    await context.close();
  }
});
