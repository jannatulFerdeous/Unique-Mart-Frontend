import type { StaticImageData } from "next/image";

export type Product = {
  id: string;
  variantId?: string;
  slug: string;
  name: string;
  image: StaticImageData;
  brand?: string;
  price: number;
  compareAt?: number;
  rating?: number;
  badge?: string;
  inStock?: boolean;
  used?: boolean;
};

export type ProductRailData = {
  title: string;
  href: string;
  products: Product[];
};

export type SpecRow = {
  label: string;
  value: string[];
};

export type SpecGroup = {
  title: string;
  rows: SpecRow[];
};

export type ColorOption = {
  name: string;
  hex: string;
  image?: StaticImageData;
};

export type VariantGroup = {
  label: string;
  values: string[];
};

export type DescriptionBlock = {
  heading?: string;
  paragraphs: string[];
};

export type VariantOffer = {
  id?: string;
  sku: string;
  options: Record<string, string>;
  price: number;
  compareAt?: number;
  stock: number;
};

export type ProductDetail = {
  breadcrumb?: { label: string; slug: string }[];
  gallery: StaticImageData[];
  inStock: boolean;
  highlights: string[];
  colors?: ColorOption[];
  colorGallery?: Record<string, StaticImageData[]>;
  options?: VariantGroup[];
  variants?: VariantOffer[];
  emi?: { months: number; perMonth: number };
  specs: SpecGroup[];
  description?: {
    title: string;
    blocks: DescriptionBlock[];
  };
  richDescription?: {
    title: string;
    html: string;
  };
};
