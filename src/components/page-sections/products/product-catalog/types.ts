export interface CatalogItemImage {
  image: string;
  imageAlt?: string;
  imageLabel?: string;
}

export interface CatalogItem {
  id?: string;
  legacyId?: string;
  title: string;
  description?: string;
  note?: string;
  category?: string;
  image?: string;
  imageAlt?: string;
  images?: CatalogItemImage[];
  iconName?: string;
  specifications?: string[];
  href?: string;
}
