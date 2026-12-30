import type { ApiResponse } from "@/redux/api/types";
import type { Banner } from "@/redux/features/banner/banner.types";
import type { HeroSlide } from "@/modules/Home/config/types";
import { API_BASE_URL } from "@/shared/config/api";
import { HERO_MOBILE_SIZE, HERO_SIZE } from "@/shared/libs/hero/types";

export const HERO_BANNERS_TAG = "hero-banners";

const REVALIDATE_SECONDS = 300;

const toHeroSlide = (banner: Banner): HeroSlide => {
  const art = { src: banner.image.url, width: HERO_SIZE.width, height: HERO_SIZE.height };
  const mobileArt = banner.mobileImage?.url
    ? { src: banner.mobileImage.url, width: HERO_MOBILE_SIZE.width, height: HERO_MOBILE_SIZE.height }
    : art;

  return {
    id: banner._id,
    theme: "light",
    alt: banner.title,
    href: banner.link,
    desktop: art,
    mobile: mobileArt,
  };
};

export async function getHeroSlides(): Promise<HeroSlide[] | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/banners/active`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [HERO_BANNERS_TAG] },
    });
    if (!response.ok) return null;

    const { data }: ApiResponse<Banner[]> = await response.json();
    return data.map(toHeroSlide);
  } catch {
    return null;
  }
}
