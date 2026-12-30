export type BannerStatus = "active" | "inactive";

export type BannerImage = {
  url: string;
  publicId: string | null;
};

export type Banner = {
  _id: string;
  title: string;
  description: string | null;
  image: BannerImage;
  mobileImage: BannerImage | null;
  buttonText: string | null;
  link: string;
  status: BannerStatus;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type BannerFields = {
  title: string;
  link: string;
  status: BannerStatus;
  sortOrder: number;
};

export type CreateBannerArgs = BannerFields & { image: File; mobileImage?: File };

export type UpdateBannerArgs = {
  banner: Banner;
  changes: Partial<Omit<BannerFields, "sortOrder">> & {
    image?: File;
    mobileImage?: File;
    removeMobileImage?: boolean;
  };
};
