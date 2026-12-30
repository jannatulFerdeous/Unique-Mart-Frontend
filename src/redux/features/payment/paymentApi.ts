import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { baseApi, TAG } from "../../api/baseApi";
import { cleanParams, toPaged } from "../../api/list";
import type { ApiResponse } from "../../api/types";
import type {
  CreatePaymentArgs,
  CreateRefundArgs,
  Payment,
  PaymentList,
  PaymentListParams,
  StaffPayment,
  PaymentRefunds,
  PaymentSession,
  Refund,
  RefundArgs,
} from "./payment.types";

export const paymentOrderId = (payment: StaffPayment) =>
  !payment.orderId ? "" : typeof payment.orderId === "string" ? payment.orderId : payment.orderId._id;

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrderPayment: build.query<Payment | null, string>({
      async queryFn(orderId, _api, _extra, baseQuery) {
        const result = await baseQuery(`/payments/orders/${orderId}/status`);
        if (result.error?.status === 404) return { data: null };
        if (result.error) return { error: result.error as FetchBaseQueryError };
        return { data: (result.data as ApiResponse<Payment>).data };
      },
      providesTags: (_result, _error, orderId) => [{ type: TAG.payment, id: orderId }],
    }),

    getPayments: build.query<PaymentList, PaymentListParams>({
      query: (params) => ({ url: "/payments", params: cleanParams({ ...params, sort: "-createdAt" }) }),
      transformResponse: toPaged<StaffPayment>,
      providesTags: (result) => [
        { type: TAG.payment, id: "LIST" },
        ...(result?.items ?? []).map((each) => ({ type: TAG.payment, id: paymentOrderId(each) })),
      ],
    }),

    createPayment: build.mutation<PaymentSession, CreatePaymentArgs>({
      query: (body) => ({ url: "/payments/create", method: "POST", body }),
      transformResponse: (response: ApiResponse<PaymentSession>) => response.data,
      invalidatesTags: (_result, _error, { orderId }) => [{ type: TAG.payment, id: orderId }],
    }),

    getRefunds: build.query<PaymentRefunds, string>({
      query: (orderId) => `/payments/orders/${orderId}/refunds`,
      transformResponse: (response: ApiResponse<PaymentRefunds>) => response.data,
      providesTags: (_result, _error, orderId) => [{ type: TAG.payment, id: orderId }],
    }),

    createRefund: build.mutation<unknown, CreateRefundArgs>({
      query: ({ orderId, ...body }) => ({ url: `/payments/orders/${orderId}/refunds`, method: "POST", body }),
      invalidatesTags: (_result, _error, { orderId }) => [{ type: TAG.payment, id: orderId }],
    }),

    retryRefund: build.mutation<unknown, RefundArgs>({
      query: ({ orderId, refundTransId }) => ({
        url: `/payments/orders/${orderId}/refunds/${refundTransId}/retry`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, { orderId }) => [{ type: TAG.payment, id: orderId }],
    }),

    checkPayment: build.mutation<{ paymentStatus?: string }, string>({
      query: (orderId) => ({ url: `/payments/orders/${orderId}/check`, method: "POST" }),
      transformResponse: (response: ApiResponse<{ paymentStatus?: string }>) => response.data,
      invalidatesTags: (_result, _error, orderId) => [
        { type: TAG.payment, id: orderId },
        { type: TAG.payment, id: "LIST" },
      ],
    }),

    checkRefundStatus: build.mutation<Refund, RefundArgs>({
      query: ({ orderId, refundTransId }) => `/payments/orders/${orderId}/refunds/${refundTransId}/status`,
      transformResponse: (response: ApiResponse<Refund>) => response.data,
      invalidatesTags: (_result, _error, { orderId }) => [{ type: TAG.payment, id: orderId }],
    }),
  }),
});

export const {
  useGetPaymentsQuery,
  useGetOrderPaymentQuery,
  useCreatePaymentMutation,
  useGetRefundsQuery,
  useCreateRefundMutation,
  useRetryRefundMutation,
  useCheckRefundStatusMutation,
  useCheckPaymentMutation,
} = paymentApi;
