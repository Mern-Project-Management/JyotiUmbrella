export interface BrandItem {
  _id?: string;
  title: string;
  name?: string;
  slug: string;
  logo?: string;
  image?: string;
  imageTitle?: string;
  altText?: string;
  tagline?: string;
  shortDescription?: string;
  fullDescription?: string;
  heroImage?: string;
  showcaseImage?: string;
  mobileImage?: string;
  optionalModelUrl?: string;
  backgroundTheme?: "dark" | "light" | "charcoal";
  accentColor?: string;
  highlights?: string[];
  displayOrder?: number;
  isActive?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface BrandProduct {
  _id: string;
  name: string;
  slug: string;
  brand: string;
  categoryName: string;
  categorySlug: string;
  shortDescription?: string;
  primaryImage?: string;
  thumbnail?: string;
  modelCode?: string;
}
