import { baseApi, TAG } from "../../api/baseApi";
import { cleanParams } from "../../api/list";
import type { ApiResponse } from "../../api/types";
import type { Ref } from "../catalog/catalog.types";
import type { Product } from "../product/product.types";

export type WishlistProduct = Pick<
  Product,
  | "_id"
  | "name"
  | "slug"
  | "sku"
  | "images"
  | "price"
  | "discount"
  | "stock"
  | "hasVariants"
  | "variants"
  | "isFeatured"
  | "isExclusive"
  | "isUpcoming"
  | "status"
> & { brandId?: Ref | null };

export type WishlistEntry = { productId: WishlistProduct | null; variantId?: string | null; addedAt: string };

export type WishlistArgs = { productId: string; variantId?: string };

const WISHLIST = [TAG.wishlist];

export const wishlistApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWishlist: build.query<WishlistEntry[], void>({
      query: () => "/wishlist",
      transformResponse: (response: ApiResponse<{ products: WishlistEntry[] }>) =>
        [...response.data.products].sort((a, b) => b.addedAt.localeCompare(a.addedAt)),
      providesTags: WISHLIST,
    }),

    addToWishlist: build.mutation<null, WishlistArgs>({
      query: ({ productId, variantId }) => ({
        url: `/wishlist/${productId}`,
        method: "POST",
        params: cleanParams({ variantId }),
      }),
      transformResponse: () => null,
      invalidatesTags: WISHLIST,
    }),

    removeFromWishlist: build.mutation<null, WishlistArgs>({
      query: ({ productId, variantId }) => ({
        url: `/wishlist/${productId}`,
        method: "DELETE",
        params: cleanParams({ variantId }),
      }),
      transformResponse: () => null,
      invalidatesTags: WISHLIST,
    }),

    clearWishlist: build.mutation<null, void>({
      query: () => ({ url: "/wishlist", method: "DELETE" }),
      transformResponse: () => null,
      invalidatesTags: WISHLIST,
    }),
  }),
});

export const {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} = wishlistApi;
