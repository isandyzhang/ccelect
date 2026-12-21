import type { Locale } from "./config";
import {
  defaultLocale,
  isLocale,
  localizedHref,
  pageKeyFromContentId,
  parseLocaleId,
} from "./config";
import { getCollection } from "astro:content";

import footerEn from "@data/en/footer.json";
import mainNavEn from "@data/en/mainNav.json";
import seoEn from "@data/en/seo.json";
import footerJa from "@data/ja/footer.json";
import mainNavJa from "@data/ja/mainNav.json";
import seoJa from "@data/ja/seo.json";
import footerZh from "@data/zh-tw/footer.json";
import mainNavZh from "@data/zh-tw/mainNav.json";
import productsNavZh from "@data/zh-tw/productsNav.json";
import seoZh from "@data/zh-tw/seo.json";
import productsNavEn from "@data/en/productsNav.json";
import productsNavJa from "@data/ja/productsNav.json";
import siteConfig from "@data/site.json";
import {
  exoweldListingHref,
  exoweldSeriesKey,
  getProductLinkVisibility,
  normalizeProductPath,
} from "../utils/productVisibility";

const seoMap = {
  "zh-tw": seoZh,
  en: seoEn,
  ja: seoJa,
} as const;

const navMap = {
  "zh-tw": mainNavZh,
  en: mainNavEn,
  ja: mainNavJa,
} as const;

const footerMap = {
  "zh-tw": footerZh,
  en: footerEn,
  ja: footerJa,
} as const;

const productsNavMap = {
  "zh-tw": productsNavZh,
  en: productsNavEn,
  ja: productsNavJa,
} as const;

export function getSeo(locale: Locale = defaultLocale) {
  return seoMap[locale] ?? seoMap[defaultLocale];
}

export function getMainNav(locale: Locale = defaultLocale) {
  return navMap[locale] ?? navMap[defaultLocale];
}

export function getFooter(locale: Locale = defaultLocale) {
  return footerMap[locale] ?? footerMap[defaultLocale];
}

export interface ProductNavItem {
  name: string;
  path: string;
  hint?: string;
  draft?: boolean;
  useCatalogItems?: boolean;
  catalogIds?: string[];
  children: ProductNavItem[];
}

export async function getProductsNav(
  locale: Locale = defaultLocale,
  options: { includeDrafts?: boolean } = {}
) {
  const { includeDrafts = false } = options;
  const { navData } = productsNavMap[locale] ?? productsNavMap[defaultLocale];
  const isVisible = await getProductLinkVisibility();
  const mapNav = (items: ProductNavItem[]): ProductNavItem[] =>
    items
      .filter(({ path }) => includeDrafts || isVisible(path))
      .map((item) => {
        const draft = !isVisible(item.path);
        const series = exoweldSeriesKey(item.path);
        const overview =
          normalizeProductPath(item.path) === localizedHref(locale, "products/exoweld");

        return {
          ...item,
          path: !draft && (series || overview) ? exoweldListingHref(locale, series) : item.path,
          draft,
          children: mapNav(item.children ?? []),
        };
      });

  return { navData: mapNav(navData as ProductNavItem[]) };
}

export async function getProductGroups(groups: ProductNavItem[]) {
  const paths = new Set(
    groups.filter(({ useCatalogItems }) => useCatalogItems !== false).map(({ path }) => path)
  );
  const pages = await getCollection("pages");
  const catalogByPath = new Map(
    pages.flatMap(({ id, data }) => {
      const { locale, rest } = parseLocaleId(id);
      const path = localizedHref(locale, pageKeyFromContentId(rest));

      if (!paths.has(path) || path.endsWith("/exoweld/")) return [];
      const catalog = data.pageSections?.find(
        (section) => section._component === "page-sections/products/product-catalog"
      );

      return catalog && Array.isArray(catalog.items) ? [[path, catalog.items] as const] : [];
    })
  );

  return groups.map((group) => {
    const items = catalogByPath.get(group.path);

    if (!items) return group;
    const groupedById = new Map(
      group.children.flatMap((child) => (child.catalogIds ?? []).map((id) => [id, child] as const))
    );
    const addedGroups = new Set<ProductNavItem>();
    return {
      ...group,
      children: items.flatMap((item): ProductNavItem[] => {
        if (typeof item.id !== "string" || typeof item.title !== "string") return [];

        const grouped = groupedById.get(item.id);
        if (grouped) {
          if (addedGroups.has(grouped)) return [];
          addedGroups.add(grouped);
          return [{ ...grouped, draft: group.draft || grouped.draft }];
        }

        return [{
          name: item.title,
          path: item.href || `${group.path}${item.id}/`,
          draft: group.draft,
          children: [],
        }];
      }),
    };
  });
}

export function resolveLocale(value?: string | null): Locale {
  if (value && isLocale(value)) return value;
  return defaultLocale;
}

const lineLabels: Record<Locale, { label: string; shortLabel: string }> = {
  "zh-tw": {
    label: "透過 LINE 官方帳號聯絡我們",
    shortLabel: "LINE",
  },
  en: {
    label: "Contact us on LINE",
    shortLabel: "LINE",
  },
  ja: {
    label: "LINE 公式アカウントでお問い合わせ",
    shortLabel: "LINE",
  },
};

export function getLineContact(locale: Locale = defaultLocale) {
  const href = siteConfig.lineOfficialAccountUrl?.trim() ?? "";
  const labels = lineLabels[locale] ?? lineLabels[defaultLocale];

  return {
    href,
    basicId: siteConfig.lineBasicId?.trim() ?? "",
    iconSrc: siteConfig.lineIconSrc?.trim() ?? "/images/line-icon.svg",
    ...labels,
  };
}
