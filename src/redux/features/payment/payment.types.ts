import type { ApiMeta } from "../../api/types";
import type { OrderStatus } from "../order/order.types";

export const PAYMENT_STATUSES = ["pending", "paid", "failed", "cancelled", "refunded", "partially_refunded"] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const PAYMENT_METHODS = ["sslcommerz", "cod"] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export type PaymentDetails = {
  cardType?: string;
  cardBrand?: string;
  cardIssuer?: string;
  cardNumber?: string;
  cardIssuerCountry?: string;
  gatewayTranDate?: string;
  riskLevel?: string;
  riskTitle?: string;
  duplicatePayments?: DuplicatePayment[];
};

export type DuplicatePayment = {
  transactionId: string;
  bankTransactionId?: string;
  amountBdt: number;
  detectedAt: string;
};

export type Payment = {
  orderId: string;
  amountBdt: number;
  transactionAmount: number;
  transactionCurrency: string;
  exchangeRate: number;
  capturedAmountBdt: number;
  refundedAmountBdt: number;
  pendingRefundAmountBdt: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paidAt?: string;
} & Pick<PaymentDetails, "cardType" | "cardBrand" | "cardIssuer" | "cardNumber">;

export type StaffPayment = {
  _id: string;
  orderId: { _id: string; totalAmount: number; orderStatus: OrderStatus; createdAt: string } | string | null;
  userId: { _id: string; name: string; email?: string } | string | null;
  amount: number;
  capturedAmountBdt: number;
  refundedAmount: number;
  pendingRefundAmount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paidAt?: string;
  sslcommerzTransactionId?: string;
  sslcommerzBankTransactionId?: string;
  createdAt: string;
  updatedAt: string;
} & PaymentDetails;

export type PaymentListParams = {
  page: number;
  limit: number;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
};

export type PaymentList = { items: StaffPayment[]; meta: ApiMeta };

export type PaymentSession = {
  paymentId: string;
  orderId: string;
  transactionId: string;
  amountBdt: number;
  transactionAmount: number;
  currency: string;
  exchangeRate: number;
  checkoutUrl: string;
};

export type CreatePaymentArgs = { orderId: string };

export const REFUND_STATUSES = ["pending", "processing", "refunded", "failed", "cancelled"] as const;

export type RefundStatus = (typeof REFUND_STATUSES)[number];

export type Refund = {
  refundTransId: string;
  refundRefId?: string;
  amount: number;
  status: RefundStatus;
  remarks: string;
  requestedBy: string;
  createdAt: string;
  completedAt?: string;
};

export type PaymentRefunds = PaymentDetails & {
  orderId: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paidAt?: string;
  transactionId?: string;
  bankTransactionId?: string;
  amountBdt: number;
  capturedAmountBdt: number;
  refundedAmountBdt: number;
  pendingRefundAmountBdt: number;
  refunds: Refund[];
};

export type CreateRefundArgs = { orderId: string; amount?: number; remarks: string };

export type RefundArgs = { orderId: string; refundTransId: string };

export const PAYMENT_RESULTS = ["success", "failed", "cancelled"] as const;

export type PaymentResult = (typeof PAYMENT_RESULTS)[number];

export const PAYMENT_MESSAGE = "unique-mart:payment-result";

export type PaymentMessage = { type: typeof PAYMENT_MESSAGE; orderId: string; result: PaymentResult | null };
