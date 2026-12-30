import type { Product, ProductVariant } from "../product/product.types";

export type CartProduct = Pick<Product, "_id" | "name" | "slug" | "price" | "discount" | "images" | "hasVariants"> & {
  variants: ProductVariant[];
};

export type CartItem = {
  _id: string;
  productId: CartProduct | null;
  variantId?: string | null;
  quantity: number;
  price: number;
};

export type Cart = {
  _id?: string;
  items: CartItem[];
};

export type AddToCartArgs = {
  productId: string;
  variantId?: string;
  quantity: number;
};

export type UpdateCartItemArgs = { itemId: string; quantity: number };
