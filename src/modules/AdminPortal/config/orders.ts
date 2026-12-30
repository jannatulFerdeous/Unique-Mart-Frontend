import type { OrderStatus } from "@/redux/features/order/order.types";
import type {
  PaymentDetails,
  PaymentMethod,
  PaymentRefunds,
  PaymentResult,
  PaymentStatus,
  RefundStatus,
} from "@/redux/features/payment/payment.types";
import type { Tone } from "./types";

export const ORDERS_HREF = "/account/orders";

export const ORDERS_PAGE_SIZE = 10;

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; tone: Tone; blurb: string }> = {
  pending: { label: "Pending", tone: "flow-1", blurb: "We'll confirm your order once it's paid." },
  confirmed: { label: "Confirmed", tone: "flow-2", blurb: "Your order is confirmed." },
  processing: { label: "Processing", tone: "flow-3", blurb: "We're packing your order." },
  shipped: { label: "Shipped", tone: "flow-4", blurb: "Your order is on its way." },
  delivered: { label: "Delivered", tone: "good", blurb: "Your order has been delivered." },
  cancelled: { label: "Cancelled", tone: "critical", blurb: "This order was cancelled." },
};

export const PAYMENT_STATUS_META: Record<PaymentStatus | "none", { label: string; tone: Tone }> = {
  none: { label: "Not paid", tone: "warning" },
  pending: { label: "Payment in progress", tone: "flow-1" },
  paid: { label: "Paid", tone: "good" },
  failed: { label: "Payment failed", tone: "critical" },
  cancelled: { label: "Payment cancelled", tone: "serious" },
  refunded: { label: "Refunded", tone: "neutral" },
  partially_refunded: { label: "Partly refunded", tone: "neutral" },
};

export const PAYMENT_METHOD_NAME: Record<PaymentMethod, string> = {
  sslcommerz: "Paid online with SSLCommerz",
  cod: "Cash on delivery",
};

export const paymentChannel = (details: PaymentDetails) => {
  const brand = details.cardBrand?.trim().toUpperCase() ?? "";
  const type = details.cardType?.trim() ?? "";
  if (!brand && !type) return null;

  const dash = type.indexOf("-");
  const typeName = dash === -1 ? type : type.slice(0, dash).trim();
  const typeProvider = dash === -1 ? "" : type.slice(dash + 1).trim();
  const provider = typeProvider || details.cardIssuer || typeName;
  const last4 = details.cardNumber?.match(/(\d{4})$/)?.[1];
  const ending = last4 ? ` ····${last4}` : "";

  if (brand === "MOBILEBANKING") {
    return { kind: "Mobile banking", label: `Mobile banking · ${provider}`, customer: `Paid with ${provider}` };
  }
  if (brand === "IB" || brand === "INTERNETBANKING") {
    return { kind: "Internet banking", label: `Internet banking · ${provider}`, customer: `Paid by internet banking (${provider})` };
  }
  const network = brand || typeName;
  const bank = details.cardIssuer || typeProvider;
  return {
    kind: "Card",
    label: `Card · ${network}${ending}${bank ? ` (${bank})` : ""}`,
    customer: `Paid by ${network} card${ending}`,
  };
};

export const paymentMethodLabel = (method: PaymentMethod, details: PaymentDetails) =>
  method === "cod" ? "Cash on delivery" : (paymentChannel(details)?.label ?? "SSLCommerz");

export const paymentMetaFor = (status: PaymentStatus | null, method: PaymentMethod | null) =>
  method === "cod" && status === "pending"
    ? { label: "Pay on delivery", tone: "warning" as Tone }
    : PAYMENT_STATUS_META[status ?? "none"];

export const paymentWarnings = (
  payment: PaymentDetails & { paymentStatus: PaymentStatus },
  orderStatus?: OrderStatus,
): string[] => {
  const warnings: string[] = [];
  const holdsMoney = payment.paymentStatus === "paid" || payment.paymentStatus === "partially_refunded";
  if (orderStatus === "cancelled" && holdsMoney) {
    warnings.push("Paid after the order was cancelled. Refund the customer.");
  }
  for (const extra of payment.duplicatePayments ?? []) {
    warnings.push(
      `Paid twice: Tk ${extra.amountBdt} more by transaction ${extra.transactionId}. Refund it from the SSLCommerz panel.`,
    );
  }
  if (payment.riskLevel === "1") {
    warnings.push(
      `SSLCommerz flagged this payment as risky${payment.riskTitle ? ` (${payment.riskTitle})` : ""}. Check it before delivering.`,
    );
  }
  return warnings;
};

export const orderBlurbFor = (status: OrderStatus, method: PaymentMethod | null) =>
  status === "pending" && method === "cod"
    ? "We'll confirm your order soon. Pay in cash when it arrives."
    : ORDER_STATUS_META[status].blurb;

export const ADMIN_ORDERS_HREF = "/admin/orders";

export const STAFF_ORDER_STATUSES = ["confirmed", "processing", "shipped", "delivered", "cancelled"] as const satisfies readonly OrderStatus[];

export const statusBlockedBy = (
  next: OrderStatus,
  payment: PaymentStatus | null,
  method: PaymentMethod | null,
): string | null => {
  const cod = method === "cod";
  if (next === "confirmed" && payment !== "paid" && !cod) return "Only paid orders can be confirmed.";
  if (next === "cancelled" && (payment === "paid" || payment === "partially_refunded")) return "Refund the payment in full first.";
  return null;
};

export const REFUNDS_HREF = "/admin/refunds";

export const PAYMENTS_HREF = "/admin/payments";

export const REFUND_STATUS_META: Record<RefundStatus, { label: string; tone: Tone }> = {
  pending: { label: "Not sent yet", tone: "warning" },
  processing: { label: "With SSLCommerz", tone: "flow-2" },
  refunded: { label: "Refunded", tone: "good" },
  failed: { label: "Rejected", tone: "critical" },
  cancelled: { label: "Cancelled", tone: "serious" },
};

export const refundable = (payment: PaymentRefunds) =>
  ["paid", "partially_refunded"].includes(payment.paymentStatus)
    ? Math.max(
        0,
        Math.round(
          (payment.capturedAmountBdt -
            payment.refundedAmountBdt -
            payment.refunds
              .filter((refund) => refund.status === "pending" || refund.status === "processing")
              .reduce((total, refund) => total + refund.amount, 0)) *
            100,
        ) / 100,
      )
    : 0;

export const findOrderId = (text: string) => text.match(/[a-f\d]{24}/i)?.[0].toLowerCase() ?? null;

export const PAYMENT_POLL_MS = 10_000;

export const PAYMENT_RESULT_NOTICE: Record<PaymentResult, { tone: "good" | "danger"; text: string }> = {
  success: { tone: "good", text: "Payment received. Thank you! We'll confirm your order shortly." },
  failed: { tone: "danger", text: "Your payment didn't go through. You can try again below." },
  cancelled: { tone: "danger", text: "You cancelled the payment. Pay below whenever you're ready." },
};

export const canPay = (status: OrderStatus, payment: PaymentStatus | null, method: PaymentMethod | null) =>
  method !== "cod" &&
  status === "pending" &&
  (payment === null || payment === "pending" || payment === "failed" || payment === "cancelled");

export const canCancel = (status: OrderStatus, payment: PaymentStatus | null, method: PaymentMethod | null) =>
  !["shipped", "delivered", "cancelled"].includes(status) &&
  !((payment === "pending" && method !== "cod") || payment === "paid" || payment === "partially_refunded");

export const orderNumber = (id: string) => `#${id.slice(-8).toUpperCase()}`;
