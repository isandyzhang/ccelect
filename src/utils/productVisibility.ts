import { getCollection } from "astro:content";
import { localizedHref, pageKeyFromContentId, parseLocaleId, type Locale } from "@i18n/config";

export function exoweldSeriesKey(path?: string): string | undefined {
  return path?.match(/(?:^|\/)products\/exoweld\/([a-z])-series(?:\/|$)/)?.[1];
}

/** Canonical Exoweld series page, e.g. `/products/exoweld/w-series/`. */
export function exoweldSeriesHref(locale: Locale, series: string): string {
  return localizedHref(locale, `products/exoweld/${series}-series`);
}

/** Products showcase with optional series highlight (legacy bookmarks / lineup deep-link). */
export function exoweldListingHref(locale: Locale, series?: string, showAll = false): string {
  const path = localizedHref(locale, showAll ? "products/all" : "products");

  return series ? `${path}?series=${encodeURIComponent(series)}` : `${path}#exoweld`;
}

/** Listing pages that get a twin `/all` demo route. */
export const PRODUCT_ALL_LISTING_KEYS = ["products", "products/exoweld"] as const;

export type ProductAllListingKey = (typeof PRODUCT_ALL_LISTING_KEYS)[number];

export function normalizeProductPath(href?: string): string | null {
  if (!href?.startsWith("/") || href.startsWith("//")) return null;
  return href.split(/[?#]/, 1)[0].replace(/\/?$/, "/");
}

export function isProductAllListingKey(pageKey: string): pageKey is ProductAllListingKey {
  return (PRODUCT_ALL_LISTING_KEYS as readonly string[]).includes(pageKey);
}

/** True for `/products/all/` and `/products/exoweld/all/` (any locale). */
export function isShowAllProductsPath(pathname: string): boolean {
  const path = pathname.replace(/\/?$/, "/");
  return /(?:^|\/)products(?:\/exoweld)?\/all\/$/.test(path);
}

/** Public or `/all` twin of the demo listing pages. */
export function isProductAllDemoListingPath(pathname: string): boolean {
  const path = toPublicProductsHref(pathname.replace(/\/?$/, "/"));
  return /(?:^|\/)products\/$/.test(path) || /(?:^|\/)products\/exoweld\/$/.test(path);
}

export function toAllProductsHref(pathname: string): string {
  const path = pathname.replace(/\/?$/, "/");
  if (path.endsWith("/all/")) return path;
  return `${path.replace(/\/$/, "")}/all/`;
}

export function toPublicProductsHref(pathname: string): string {
  return pathname.replace(/\/all\/?$/, "/");
}

/** Rewrite published listing links so `/all` demos stay in complete mode. */
export function maybeAllListingHref(
  href: string | undefined,
  showAll: boolean
): string | undefined {
  if (!href || !showAll) return href;

  const path = normalizeProductPath(href);
  if (!path) return href;

  if (/(?:^|\/)products\/$/.test(path) || /(?:^|\/)products\/exoweld\/$/.test(path)) {
    const suffix = href.match(/[?#].*$/)?.[0] ?? "";

    return toAllProductsHref(path) + suffix;
  }

  return href;
}

export async function getDraftProductPaths(): Promise<Set<string>> {
  const drafts = await getCollection("pages", ({ data }) => data.draft);
  return new Set(
    drafts.map(({ id }) => {
      const { locale, rest } = parseLocaleId(id);
      return localizedHref(locale, pageKeyFromContentId(rest));
    })
  );
}

export function isDraftHref(href: string | undefined, draftPaths: Set<string>): boolean {
  const path = normalizeProductPath(href);
  if (!path) return false;
  return draftPaths.has(path);
}

export async function getProductLinkVisibility() {
  const draftPaths = await getDraftProductPaths();

  // Keep draft pages available by direct URL in dev, while previewing the public product lineup.
  return (href?: string) => !isDraftHref(href, draftPaths);
}
