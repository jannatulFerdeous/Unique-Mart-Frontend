import { refreshStorefront } from "@/shared/api/storefront.actions";

export const refreshShop = async (_args: unknown, { queryFulfilled }: { queryFulfilled: Promise<unknown> }) => {
  try {
    await queryFulfilled;
    await refreshStorefront();
  } catch {}
};
