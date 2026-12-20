const W = 1280;
const H = 720;
// Top of the lightning down conductor on the factory's left corner.
const SEED = { x: 152, y: 254 };
const BRIDGE = 3;
const HEAD = 36;
const PULSE_GAP = 260;
const PULSE_WIDTH = 46;
const PULSE_SPEED = 150;
const CALLOUT_THRESHOLDS = [0.82, 0.86, 0.9];
const REVEAL_SCROLL_SHARE = 0.8;

type CopperField = {
  index: Uint32Array;
  dist: Float32Array;
  rgb: Uint8Array;
  maxDist: number;
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const remap = (value: number, inMin: number, inMax: number) =>
  clamp((value - inMin) / Math.max(0.0001, inMax - inMin));

const isSoft = (r: number, g: number, b: number) => r > 55 && r - g > 32 && r > b * 1.6;
const isCore = (r: number, g: number, b: number) => r > 120 && r - g > 50 && r > b * 1.8;

// Geodesic distance along the copper pixels of the plate, so light travels the drawn routes.
const buildField = (image: HTMLImageElement): CopperField => {
  const scratch = document.createElement("canvas");

  scratch.width = W;
  scratch.height = H;
  const context = scratch.getContext("2d", { willReadFrequently: true })!;

  context.drawImage(image, 0, 0, W, H);
  // The front cross-connection is gray in the plate. Include its existing route
  // in the copper field so it draws and pulses with the other conductors.
  // Reuse the plate's conductor texture, including its copper core and soft edges.
  // This avoids introducing a flat, differently colored stroke into the scene.
  const material = document.createElement("canvas");

  material.width = 6;
  material.height = 120;
  const materialContext = material.getContext("2d")!;

  materialContext.drawImage(image, 489, 300, 6, 120, 0, 0, 6, 120);
  const materialPixels = materialContext.getImageData(0, 0, 6, 120);

  for (let i = 0; i < materialPixels.data.length; i += 4) {
    const [r, g, b] = materialPixels.data.subarray(i, i + 3);

    if (!isSoft(r, g, b)) materialPixels.data[i + 3] = 0;
  }
  materialContext.putImageData(materialPixels, 0, 0);
  context.save();
  context.translate(222, 524);
  context.rotate(Math.atan2(-69, 318) - Math.PI / 2);
  context.drawImage(material, -3, 0, 6, Math.hypot(318, 69));
  context.restore();
  const data = context.getImageData(0, 0, W, H).data;
  const size = W * H;
  const soft = new Uint8Array(size);
  const graph = new Uint8Array(size);

  for (let i = 0; i < size; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];

    if (isSoft(r, g, b)) soft[i] = graph[i] = 1;
    if (!isCore(r, g, b)) continue;
    const x = i % W;
    const y = (i / W) | 0;

    // Occluders cut the routes into fragments; a small dilation bridges them.
    for (let dy = -BRIDGE; dy <= BRIDGE; dy++) {
      const ny = y + dy;

      if (ny < 0 || ny >= H) continue;
      for (let dx = -BRIDGE; dx <= BRIDGE; dx++) {
        const nx = x + dx;

        if (nx >= 0 && nx < W) graph[ny * W + nx] = 1;
      }
    }
  }

  const dist = new Float32Array(size).fill(Infinity);
  const queue = new Int32Array(size);
  const flood = (start: number, base: number) => {
    let head = 0;
    let tail = 0;

    dist[start] = base;
    queue[tail++] = start;
    while (head < tail) {
      const p = queue[head++];
      const x = p % W;
      const y = (p / W) | 0;
      const d = dist[p];

      for (let dy = -1; dy <= 1; dy++) {
        const ny = y + dy;

        if (ny < 0 || ny >= H) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;

          if (nx < 0 || nx >= W) continue;
          const n = ny * W + nx;
          const step = dx && dy ? Math.SQRT2 : 1;

          if (!graph[n] || dist[n] <= d + step) continue;
          dist[n] = d + step;
          queue[tail++] = n;
        }
      }
    }
  };
  const nearestGraph = (x: number, y: number) => {
    let best = -1;
    let bestDistance = Infinity;

    for (let i = 0; i < size; i++) {
      if (!graph[i]) continue;
      const d = Math.hypot((i % W) - x, ((i / W) | 0) - y);

      if (d < bestDistance) {
        bestDistance = d;
        best = i;
      }
    }
    return best;
  };

  const seed = nearestGraph(SEED.x, SEED.y);

  if (seed < 0) throw new Error("No copper pixels found");
  flood(seed, 0);

  const graphList: number[] = [];

  for (let i = 0; i < size; i++) if (graph[i]) graphList.push(i);
  const seen = new Int32Array(size);

  // Remaining islands start where they come closest to an already lit route.
  for (let guard = 1; guard <= 400; guard++) {
    const reached: number[] = [];
    let pending = -1;

    for (let k = 0; k < graphList.length; k++) {
      const i = graphList[k];

      if (dist[i] < Infinity) {
        if (k % 5 === 0) reached.push(i);
      } else if (pending < 0) {
        pending = i;
      }
    }
    if (pending < 0) break;

    const island: number[] = [pending];
    let head = 0;

    seen[pending] = guard;
    while (head < island.length) {
      const p = island[head++];
      const x = p % W;
      const y = (p / W) | 0;

      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;

          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const n = ny * W + nx;

          if (graph[n] && seen[n] !== guard && dist[n] === Infinity) {
            seen[n] = guard;
            island.push(n);
          }
        }
      }
    }

    let start = pending;
    let base = Infinity;

    for (let k = 0; k < island.length; k += 3) {
      const p = island[k];
      const px = p % W;
      const py = (p / W) | 0;

      for (const q of reached) {
        const d = dist[q] + Math.hypot((q % W) - px, ((q / W) | 0) - py);

        if (d < base) {
          base = d;
          start = p;
        }
      }
    }
    flood(start, Number.isFinite(base) ? base : 0);
  }

  const picks: number[] = [];
  let maxDist = 0;

  for (let i = 0; i < size; i++) {
    if (!soft[i] || dist[i] === Infinity) continue;
    picks.push(i);
    if (dist[i] > maxDist) maxDist = dist[i];
  }
  const index = new Uint32Array(picks);
  const fieldDist = new Float32Array(picks.length);
  const rgb = new Uint8Array(picks.length * 3);

  picks.forEach((p, k) => {
    fieldDist[k] = dist[p];
    rgb[k * 3] = data[p * 4];
    rgb[k * 3 + 1] = data[p * 4 + 1];
    rgb[k * 3 + 2] = data[p * 4 + 2];
  });

  return { index, dist: fieldDist, rgb, maxDist };
};

function setupHotspots(flow: HTMLElement, compact: MediaQueryList, signal: AbortSignal) {
  const carousel = flow.querySelector<HTMLElement>(".anno-labels")!;
  const cards = Array.from(carousel.querySelectorAll<HTMLElement>(".anno-label"));
  const hotspots = Array.from(flow.querySelectorAll<HTMLButtonElement>(".anno-hotspot"));
  const routes = flow.querySelectorAll<SVGGElement>(".anno-overlay g");
  let pinned: string | undefined;
  let hovered: string | undefined;
  let focused: string | undefined;
  let mobile = cards[0].dataset.model;
  let leaveTimer = 0;
  let enabled = false;
  let revealedCount = 0;

  const render = () => {
    const active = enabled
      ? compact.matches
        ? mobile
        : (focused ?? hovered ?? pinned)
      : undefined;

    hotspots.forEach((hotspot, index) => {
      const selected = active === hotspot.dataset.model;

      hotspot.inert = !enabled;
      hotspot.toggleAttribute("data-active", selected);
      if (compact.matches) {
        hotspot.removeAttribute("aria-expanded");
        if (selected) hotspot.setAttribute("aria-current", "true");
        else hotspot.removeAttribute("aria-current");
      } else {
        hotspot.removeAttribute("aria-current");
        hotspot.setAttribute("aria-expanded", String(selected || index < revealedCount));
      }
    });
    cards.forEach((card, index) => {
      const selected = active === card.dataset.model;
      const revealed = !compact.matches && index < revealedCount;

      card.toggleAttribute("data-active", selected);
      card.toggleAttribute("data-revealed", revealed);
      card.inert = !compact.matches && !selected && !revealed;
    });
    routes.forEach((route, index) => {
      route.toggleAttribute("data-active", active === route.dataset.model);
      route.toggleAttribute("data-revealed", !compact.matches && index < revealedCount);
    });
  };

  const modelAt = (target: EventTarget | null) =>
    target instanceof Element
      ? target.closest<HTMLElement | SVGGElement>("[data-model]")?.dataset.model
      : undefined;

  const syncCarousel = () => {
    if (!compact.matches) return;
    const left = cards[0].offsetLeft + carousel.scrollLeft;
    const nearest = cards.reduce((best, card) =>
      Math.abs(card.offsetLeft - left) < Math.abs(best.offsetLeft - left) ? card : best
    );

    if (mobile === nearest.dataset.model) return;
    mobile = nearest.dataset.model;
    render();
  };

  hotspots.forEach((hotspot, index) => {
    hotspot.addEventListener(
      "click",
      (event) => {
        const model = hotspot.dataset.model;

        if (compact.matches) {
          carousel.scrollTo({
            left: cards[index].offsetLeft - cards[0].offsetLeft,
            behavior: "instant",
          });
          syncCarousel();
        } else {
          pinned = pinned === model ? undefined : model;
          if (!pinned) hovered = focused = undefined;
          render();
          if (pinned && event.detail === 0) cards[index].focus({ preventScroll: true });
        }
      },
      { signal }
    );
  });

  flow.addEventListener(
    "pointerover",
    (event) => {
      const model = modelAt(event.target);

      if (!enabled || compact.matches || event.pointerType !== "mouse" || !model) return;
      window.clearTimeout(leaveTimer);
      hovered = model;
      render();
    },
    { signal }
  );
  flow.addEventListener(
    "pointerout",
    (event) => {
      const model = modelAt(event.target);

      if (compact.matches || !model || model === modelAt(event.relatedTarget)) return;
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(() => {
        hovered = undefined;
        render();
      }, 180);
    },
    { signal }
  );
  flow.addEventListener(
    "focusin",
    (event) => {
      if (
        !compact.matches &&
        event.target instanceof Element &&
        event.target.matches(":focus-visible")
      ) {
        focused = modelAt(event.target);
        render();
      }
    },
    { signal }
  );
  flow.addEventListener(
    "focusout",
    (event) => {
      if (!compact.matches && modelAt(event.relatedTarget) !== focused) {
        focused = undefined;
        render();
      }
    },
    { signal }
  );
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (
        !compact.matches &&
        pinned &&
        !(event.target instanceof Node && flow.contains(event.target) && modelAt(event.target))
      ) {
        pinned = focused = hovered = undefined;
        render();
      }
    },
    { signal }
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || compact.matches || !(focused || hovered || pinned)) return;
      const active = focused ?? hovered ?? pinned;

      if (cards.some((card) => card === document.activeElement)) {
        hotspots
          .find((hotspot) => hotspot.dataset.model === active)
          ?.focus({ preventScroll: true });
      }
      pinned = focused = hovered = undefined;
      render();
    },
    { signal }
  );
  carousel.addEventListener("scroll", syncCarousel, { passive: true, signal });
  compact.addEventListener(
    "change",
    () => {
      pinned = focused = hovered = undefined;
      syncCarousel();
      render();
    },
    { signal }
  );
  signal.addEventListener("abort", () => window.clearTimeout(leaveTimer), { once: true });

  flow.dataset.interactive = "";
  render();
  return (progress: number) => {
    const count = CALLOUT_THRESHOLDS.filter((threshold) => progress > threshold).length;
    const interactive = count > 0;

    if (enabled === interactive && revealedCount === count) return;
    enabled = interactive;
    revealedCount = count;
    if (!enabled) pinned = focused = hovered = undefined;
    render();
  };
}

class GroundingFlow extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    this.cleanup?.();
    const asset = document.documentElement.getAttribute("data-home-theme") === "light" ? "light" : "dark";
    const sceneImage = (name: string) =>
      this.querySelector<HTMLImageElement>(`img[data-scene="${name}"][data-home-asset="${asset}"]`) ??
      this.querySelector<HTMLImageElement>(`img.scene-${name}`)!;
    const structuresImage = sceneImage("structures");
    const poweredImage = sceneImage("powered");
    const copperImage = sceneImage("copper");
    const canvas = this.querySelector<HTMLCanvasElement>(".copper-canvas")!;
    const button = this.querySelector<HTMLButtonElement>(".playback")!;
    const section = this.closest<HTMLElement>("section.grounding-experience")!;
    const track = section.querySelector<HTMLElement>(".grounding-track")!;
    const sticky = this.closest<HTMLElement>(".grounding-sticky")!;
    const context = canvas.getContext("2d")!;
    const frameData = context.createImageData(W, H);
    const pixels = new Uint32Array(frameData.data.buffer);
    const events = new AbortController();
    const { signal } = events;
    const compactLayout = window.matchMedia("(width < 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setHotspots = setupHotspots(this, compactLayout, signal);

    track.dataset.scrollReveal = "";
    let field: CopperField | undefined;
    let mediaReady = false;
    let visible = false;
    let paused = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let progress = 0;
    let copperDraw = 0;
    let ticking = false;

    const setVar = (name: string, value: number) => section.style.setProperty(name, String(value));

    const flowing = () =>
      !!field &&
      visible &&
      !paused &&
      !document.hidden &&
      !compactLayout.matches &&
      !reducedMotion.matches &&
      progress > 0.8;

    const draw = () => {
      if (!field) return;
      const { index, dist, rgb, maxDist } = field;
      const front = copperDraw * (maxDist + HEAD);
      const pulseGate = flowing() ? remap(progress, 0.8, 0.88) : 0;
      const offset = elapsed * PULSE_SPEED;

      for (let k = 0; k < index.length; k++) {
        const d = dist[k];

        if (d > front) {
          pixels[index[k]] = 0;
          continue;
        }
        const head = front - d < HEAD && copperDraw < 1 ? 1 - (front - d) / HEAD : 0;
        let boost = head * 0.85;

        if (pulseGate) {
          const phase = (((d - offset) % PULSE_GAP) + PULSE_GAP) % PULSE_GAP;

          if (phase < PULSE_WIDTH)
            boost = Math.max(boost, Math.sin((phase / PULSE_WIDTH) * Math.PI) * 0.75 * pulseGate);
        }
        const r = rgb[k * 3];
        const g = rgb[k * 3 + 1];
        const b = rgb[k * 3 + 2];
        const nr = r + (255 - r) * boost;
        const ng = g + (236 - g) * boost;
        const nb = b + (200 - b) * boost;

        pixels[index[k]] = (255 << 24) | ((nb | 0) << 16) | ((ng | 0) << 8) | (nr | 0);
      }
      context.putImageData(frameData, 0, 0);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!flowing()) return;
      if (previous) elapsed += Math.min((now - previous) / 1000, 0.1);
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      stop();
      button.hidden = compactLayout.matches || reducedMotion.matches || progress <= 0.82;
      this.toggleAttribute("data-paused", paused);
      button.setAttribute("aria-pressed", String(paused));
      button.setAttribute("aria-label", paused ? "播放動畫" : "暫停動畫");
      if (flowing()) frame = requestAnimationFrame(tick);
    };

    const apply = (value: number) => {
      progress = value;
      // Start with a dim factory; 0–0.18 brightens it, then the remaining layers follow.
      // 0.18–0.40 power lines, 0.40–0.46 copper base, 0.46–0.80 copper routes, 0.82–0.95 annotations
      copperDraw = remap(value, 0.46, 0.8);
      setVar("--structures-opacity", 0.35 + 0.65 * remap(value, 0, 0.18));
      setVar("--power-draw", remap(value, 0.18, 0.4));
      setVar("--copper-base", remap(value, 0.4, 0.46));
      setVar("--copper-gray", field ? 1 : 1 - copperDraw);
      setVar("--anno-progress", remap(value, 0.82, 0.95));
      setHotspots(value);
      draw();
      sync();
    };

    const measure = () => {
      if (!mediaReady) {
        apply(0);
        return;
      }
      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, rect.height - sticky.offsetHeight);
      const scrolled = clamp(-rect.top, 0, travel);

      setVar("--heading-progress", remap(1 - rect.top / window.innerHeight, 0.4, 0.8));

      // Keep the fully revealed scene in view for the final part of the sticky scroll.
      apply(remap(scrolled, 0, travel * REVEAL_SCROLL_SHARE));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        measure();
      });
    };

    const images = [structuresImage, poweredImage, copperImage];

    // Decode even cached images, then prepare the first frame before revealing any layer.
    const armMedia = async () => {
      const results = await Promise.allSettled(images.map((image) => image.decode()));

      if (signal.aborted) return;
      results.forEach((result, index) => {
        // A failed layer must not leave the entire scene hidden or show a broken-image icon.
        images[index].toggleAttribute("data-load-error", result.status === "rejected");
      });
      if (results[2].status === "fulfilled") {
        try {
          field = buildField(copperImage);
          this.dataset.ready = "true";
        } catch {
          field = undefined;
        }
      }
      mediaReady = true;
      measure();
      this.dataset.mediaReady = "true";
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measure();
      else sync();
    });

    button.addEventListener(
      "click",
      () => {
        paused = !paused;
        sync();
      },
      { signal }
    );
    document.addEventListener("visibilitychange", sync, { signal });
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onScroll, { passive: true, signal });
    reducedMotion.addEventListener("change", measure, { signal });
    window.addEventListener(
      "ccelect:home-theme",
      () => {
        this.cleanup?.();
        this.connectedCallback();
      },
      { signal }
    );
    void armMedia();
    observer.observe(track);
    measure();

    this.cleanup = () => {
      events.abort();
      stop();
      observer.disconnect();
      field = undefined;
      delete this.dataset.ready;
      delete this.dataset.mediaReady;
      delete this.dataset.interactive;
      delete this.dataset.paused;
      delete track.dataset.scrollReveal;
      images.forEach((image) => image.removeAttribute("data-load-error"));
      for (const name of [
        "--heading-progress",
        "--structures-opacity",
        "--power-draw",
        "--copper-base",
        "--copper-gray",
        "--anno-progress",
      ]) {
        section.style.removeProperty(name);
      }
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

if (!customElements.get("grounding-flow")) {
  customElements.define("grounding-flow", GroundingFlow);
}
