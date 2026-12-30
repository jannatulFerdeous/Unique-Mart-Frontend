export const USED_MAIN_CATEGORY = "2nd-hand-product";

export const USED_PRICE_LABEL = "Call for price";

export const isUsedProduct = (name: string, mainCategorySlug?: string) =>
  mainCategorySlug === USED_MAIN_CATEGORY || /\(used\)/i.test(name);
