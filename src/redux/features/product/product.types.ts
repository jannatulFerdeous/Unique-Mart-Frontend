import type { Attribute } from "../attribute/attribute.types";
import type { CatalogStatus, Ref } from "../catalog/catalog.types";

export type AttributeValue = string | number | boolean | string[];

export type ProductAttribute = { attributeId: string; value: AttributeValue };

export type ProductVariant = {
  _id?: string;
  sku: string;
  attributes: { attributeId: Pick<Attribute, "_id" | "name" | "slug" | "type" | "options"> | string; value: AttributeValue }[];
  price: number;
  discount: number;
  stock: number;
};

export type ColorImages = { value: string; images: string[] };

export type ProductSpecification = {
  group: Ref;
  attributes: { attribute: Pick<Attribute, "_id" | "name" | "slug" | "type">; value: AttributeValue }[];
};

export type Product = {
  _id: string;
  name: string;
  slug: string;
  sku?: string;
  description: string | null;
  brandId?: Ref | string;
  mainCategoryId: Ref | string;
  categoryId: Ref | string;
  subCategoryId: Ref | string | null;
  attributes?: ProductAttribute[];
  specifications?: ProductSpecification[];
  hasVariants: boolean;
  variants: ProductVariant[];
  images: { url: string; publicId: string | null }[];
  colorImages?: ColorImages[];
  price: number;
  discount: number;
  stock: number;
  salesCount: number;
  isFeatured: boolean;
  isExclusive: boolean;
  isUpcoming: boolean;
  status: CatalogStatus;
  createdAt: string;
  updatedAt: string;
};

export type ProductListParams = {
  page: number;
  limit: number;
  searchTerm?: string;
  mainCategory?: string;
  category?: string;
  featured?: "true";
};

export type VariantFields = {
  sku?: string;
  attributes: ProductAttribute[];
  price: number;
  discount: number;
  stock: number;
};

export type ProductFields = {
  name: string;
  description: string;
  mainCategoryId: string;
  categoryId: string;
  subCategoryId?: string;
  sku?: string;
  brandId: string;
  attributes: ProductAttribute[];
  hasVariants: boolean;
  variants: VariantFields[];
  colorImages?: ColorImages[];
  price: number;
  discount: number;
  stock: number;
  isFeatured: boolean;
  isExclusive: boolean;
  isUpcoming: boolean;
  status: CatalogStatus;
};

export type UpdateProductArgs = { id: string; changes: Partial<ProductFields> };

export type UploadProductImagesArgs = { id: string; images: File[]; keep?: string[] };

export const salePrice = (item: Pick<Product, "price" | "discount">) => Math.max(0, item.price - item.discount);

export const productAttributes = (product: Product): ProductAttribute[] =>
  product.attributes ??
  (product.specifications ?? []).flatMap((group) =>
    group.attributes.map(({ attribute, value }) => ({ attributeId: attribute._id, value })),
  );
