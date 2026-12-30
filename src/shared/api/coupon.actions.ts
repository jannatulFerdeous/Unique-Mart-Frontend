"use server";

import {
  basketCoupons,
  checkCoupon,
  type BasketCoupon,
  type CouponCheck,
  type CouponLine,
} from "@/shared/libs/storefront/coupon";
import { getActiveCoupons, getCatalog } from "./storefront";

const toBasket = (lines: unknown): CouponLine[] =>
  Array.isArray(lines)
    ? lines.flatMap((line) =>
        line && typeof line.productId === "string" && Number.isFinite(line.total) && line.total > 0
          ? [{ productId: line.productId, total: Number(line.total) }]
          : [],
      )
    : [];

export async function listCoupons(lines: unknown): Promise<BasketCoupon[]> {
  const [catalog, coupons] = await Promise.all([getCatalog(), getActiveCoupons()]);
  return basketCoupons(catalog, coupons, toBasket(lines));
}

export async function applyCoupon(code: unknown, lines: unknown): Promise<CouponCheck> {
  if (typeof code !== "string" || !code.trim()) return { ok: false, reason: "Enter a coupon code." };
  const [catalog, coupons] = await Promise.all([getCatalog(), getActiveCoupons()]);
  return checkCoupon(catalog, coupons, code, toBasket(lines));
}
