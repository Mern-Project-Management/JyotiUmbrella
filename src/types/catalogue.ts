import { ObjectId } from "mongodb";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoMeta {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  schema?: string;
}

export interface CategoryDoc {
  _id?: ObjectId;
  name: string;
  slug: string;
  type: string;
  tagline?: string;
  shortDescription?: string;
  description?: string;
  heroImage?: string;
  cardImage?: string;
  imageTitle?: string;
  imageAlt?: string;
  glbUrl?: string;
  sortOrder: number;
  isActive: boolean;
  isFeatured: boolean;
  showInNavbar: boolean;
  navbarGroup?: string;
  navbarSortOrder: number;
  technicalOverview?: string;
  technicalDescription?: string;
  technicalHighlights?: string[];
  faqTagline?: string;
  faqTitle?: string;
  faqs?: FaqItem[];
  seo?: SeoMeta;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductGalleryItem {
  url: string;
  alt?: string;
  label?: string;
  sortOrder?: number;
}

export interface ProductColorItem {
  name: string;
  hex?: string;
  image?: string;
}

export interface ProductSpecifications {
  foldedLength?: string;
  weight?: string;
  arcSpan?: string;
  mechanism?: string;
  ribCount?: string;
  ribMaterial?: string;
  shaftMaterial?: string;
  canopyMaterial?: string;
  coating?: string;
  windResistance?: string;
  uvProtection?: string;
  additionalSpecifications?: Record<string, string>;
}

export interface ProductDoc {
  _id?: ObjectId;
  name: string;
  slug: string;
  modelCode: string;
  categoryId: ObjectId;
  categorySlug?: string;
  brand: string;
  gender?: string;
  shortDescription?: string;
  tagline?: string;
  description?: string;
  thumbnail?: string;
  primaryImage?: string;
  bannerImage?: string;
  bannerTitle?: string;
  bannerDescription?: string;
  bannerImageTitle?: string;
  bannerImageAlt?: string;
  gallery?: ProductGalleryItem[];
  colors?: ProductColorItem[];
  specifications?: ProductSpecifications;
  features?: string[];
  engineeringHighlights?: string[];
  certifications?: { title: string; description?: string; icon?: string }[];
  stockStatus?: string;
  priceType?: string;
  price?: number;
  currency?: string;
  minimumOrderQuantity?: number;
  branding?: {
    available?: boolean;
    description?: string;
    options?: string[];
  };
  dispatch?: {
    description?: string;
    estimatedDays?: string;
  };
  faqs?: FaqItem[];
  relatedProductIds?: ObjectId[];
  isActive: boolean;
  isFeatured: boolean;
  isBestseller: boolean;
  sortOrder: number;
  seo?: SeoMeta;
  createdAt?: Date;
  updatedAt?: Date;
}
