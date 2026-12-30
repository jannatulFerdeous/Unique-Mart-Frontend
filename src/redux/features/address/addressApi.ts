import { baseApi, TAG } from "../../api/baseApi";
import type { ApiResponse } from "../../api/types";
import type { Address, SaveAddressArgs } from "./address.types";

const LIST = { type: TAG.address, id: "LIST" } as const;

export const addressApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAddresses: build.query<Address[], void>({
      query: () => "/user-address",
      transformResponse: (response: ApiResponse<Address[]>) => response.data,
      providesTags: (addresses = []) => [LIST, ...addresses.map(({ _id }) => ({ type: TAG.address, id: _id }))],
    }),

    saveAddress: build.mutation<Address, SaveAddressArgs>({
      query: ({ id, fields }) =>
        id
          ? { url: `/user-address/${id}`, method: "PATCH", body: fields }
          : { url: "/user-address", method: "POST", body: fields },
      transformResponse: (response: ApiResponse<Address>) => response.data,
      invalidatesTags: [LIST],
    }),

    deleteAddress: build.mutation<null, string>({
      query: (id) => ({ url: `/user-address/${id}`, method: "DELETE" }),
      transformResponse: () => null,
      invalidatesTags: [LIST],
    }),
  }),
});

export const { useGetAddressesQuery, useSaveAddressMutation, useDeleteAddressMutation } = addressApi;
