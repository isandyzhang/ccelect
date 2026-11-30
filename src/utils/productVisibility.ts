import { getCollection } from "astro:content";
import { localizedHref, pageKeyFromContentId, parseLocaleId } from "@i18n/config";

export async function getProductLinkVisibility() {
  const drafts = await getCollection("pages", ({ data }) => data.draft);
  const draftPaths = new Set(
    drafts.map(({ id }) => {
      const { locale, rest } = parseLocaleId(id);
      return localizedHref(locale, pageKeyFromContentId(rest));
    })
  );

  // Keep draft pages available by direct URL in dev, while previewing the public product lineup.
  return (href?: string) => {
    if (!href?.startsWith("/") || href.startsWith("//")) return true;
    const path = href.split(/[?#]/, 1)[0].replace(/\/?$/, "/");
    return !draftPaths.has(path);
  };
}
