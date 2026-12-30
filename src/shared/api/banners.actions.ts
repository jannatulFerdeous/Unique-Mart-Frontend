"use server";

import { updateTag } from "next/cache";
import { HERO_BANNERS_TAG } from "./banners";

export async function refreshHomepageBanners() {
  updateTag(HERO_BANNERS_TAG);
}
