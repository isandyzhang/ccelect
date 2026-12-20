import type { CatalogItem } from "../components/page-sections/products/product-catalog/types";

export const weldingToolsKey = "products/welding-tools";

export const catalogPageKeys = new Set([
  weldingToolsKey,
  "products/grounding-materials",
  "products/grounding-components",
  "products/lightning-protection",
]);

export type CatalogProduct = CatalogItem & {
  id: string;
  image: string;
  description: string;
  illustration?: boolean;
};

export function catalogProducts(sections?: { _component: string; items?: unknown }[]) {
  const catalog = sections?.find(
    (section) => section._component === "page-sections/products/product-catalog"
  );

  if (!Array.isArray(catalog?.items)) return [];

  return catalog.items.filter(
    (item): item is CatalogProduct =>
      typeof item?.id === "string" &&
      /^[a-z0-9-]+$/.test(item.id) &&
      typeof item.image === "string" &&
      typeof item.title === "string" &&
      typeof item.description === "string"
  );
}
