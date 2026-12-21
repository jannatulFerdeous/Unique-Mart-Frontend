import { baseApi, TAG } from "../../api/baseApi";
import type { ApiResponse } from "../../api/types";

// Mirror the backend enum in `report.constant.ts`.
export const REPORT_STATUSES = ["pending", "in_progress", "resolved", "closed"] as const;

export type ReportStatus = (typeof REPORT_STATUSES)[number];

// Mirrors the backend Report document; the admin routes populate who sent it.
export type Report = {
  _id: string;
  userId: { _id: string; name: string; email: string } | string | null;
  title: string;
  description: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
  // Only on the two lists: how many messages, and who wrote the latest.
  messageCount?: number;
  lastMessageFrom?: "staff" | "customer" | null;
};

// One message on a report. `authorName` is only sent to staff.
export type ReportMessage = {
  _id: string;
  fromStaff: boolean;
  text: string;
  createdAt: string;
  authorName?: string;
};

// Mirrors the backend `REPORT_MESSAGE_MAX_LENGTH`.
export const REPORT_MESSAGE_MAX = 2000;

// How often the lists look for new replies and statuses.
export const REPORT_LIST_POLL_MS = 60_000;

// Mirrors the backend `createReportValidationSchema`.
export type ReportFields = { title: string; description: string };

export const REPORT_LIMITS = { title: { min: 3, max: 200 }, description: { min: 10, max: 2000 } } as const;

const ALL = { type: TAG.report, id: "LIST" } as const;
const MINE = { type: TAG.report, id: "MINE" } as const;
const thread = (id: string) => ({ type: TAG.report, id: `THREAD-${id}` }) as const;

export const reportApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMyReports: build.query<Report[], void>({
      query: () => "/reports/my",
      transformResponse: (response: ApiResponse<Report[]>) => response.data,
      providesTags: [MINE],
    }),

    createReport: build.mutation<Report, ReportFields>({
      query: (body) => ({ url: "/reports", method: "POST", body }),
      transformResponse: (response: ApiResponse<Report>) => response.data,
      invalidatesTags: [MINE, ALL],
    }),

    // Admin: everyone's, newest first.
    getAllReports: build.query<Report[], void>({
      query: () => "/reports",
      transformResponse: (response: ApiResponse<Report[]>) => response.data,
      providesTags: [ALL],
    }),

    setReportStatus: build.mutation<Report, { id: string; status: ReportStatus }>({
      query: ({ id, status }) => ({ url: `/reports/${id}/status`, method: "PATCH", body: { status } }),
      transformResponse: (response: ApiResponse<Report>) => response.data,
      invalidatesTags: [ALL, MINE],
    }),

    // The conversation on a report, oldest first: its sender and admins.
    getReportMessages: build.query<ReportMessage[], string>({
      query: (id) => `/reports/${id}/messages`,
      transformResponse: (response: ApiResponse<ReportMessage[]>) => response.data,
      providesTags: (_result, _error, id) => [thread(id)],
    }),

    sendReportMessage: build.mutation<ReportMessage, { id: string; text: string }>({
      query: ({ id, text }) => ({ url: `/reports/${id}/messages`, method: "POST", body: { text } }),
      transformResponse: (response: ApiResponse<ReportMessage>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [thread(id), ALL, MINE],
    }),

    deleteReport: build.mutation<null, string>({
      query: (id) => ({ url: `/reports/${id}`, method: "DELETE" }),
      transformResponse: () => null,
      invalidatesTags: [ALL, MINE],
    }),
  }),
});

export const {
  useGetMyReportsQuery,
  useCreateReportMutation,
  useGetAllReportsQuery,
  useSetReportStatusMutation,
  useDeleteReportMutation,
  useGetReportMessagesQuery,
  useSendReportMessageMutation,
} = reportApi;
