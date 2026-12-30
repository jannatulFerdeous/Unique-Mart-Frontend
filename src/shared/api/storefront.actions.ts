"use server";

import { updateTag } from "next/cache";
import { STOREFRONT_TAG } from "./storefront";

export async function refreshStorefront() {
  updateTag(STOREFRONT_TAG);
}
