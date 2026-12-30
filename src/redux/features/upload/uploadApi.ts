import { baseApi } from "../../api/baseApi";
import { toFormData } from "../../api/list";
import type { ApiResponse } from "../../api/types";

export type UploadedImage = { url: string; width?: number; height?: number };

export const uploadApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadDescriptionImage: build.mutation<UploadedImage, File>({
      query: (image) => ({
        url: new URL("/api/description-images", window.location.origin).href,
        method: "POST",
        body: toFormData({}, { field: "image", list: [image] }),
      }),
      transformResponse: (response: ApiResponse<UploadedImage>) => response.data,
    }),
  }),
});

export const { useUploadDescriptionImageMutation } = uploadApi;
