import type { ApiMeta } from "../../api/types";
import type { PaymentMethod } from "../payment/payment.types";

export const ORDER_STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderItem = {
  _id: string;
  productId: string;
  variantId?: string;
  name: string;
  sku: string;
  image: string | null;
  quantity: number;
  price: number;
  discount: number;
  subtotal: number;
};

export type ShippingAddress = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
};

export type Order = {
  _id: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  totalAmount: number;
  couponId: string | null;
  couponCode: string | null;
  shippingAddressId: string;
  shippingAddress: ShippingAddress;
  orderStatus: OrderStatus;
  createdAt: string;
  updatedAt: string;
};

export type OrderListParams = { page: number; limit: number; orderStatus?: OrderStatus };

export type OrderList = { items: Order[]; meta: ApiMeta };

export type OrderCustomer = { _id: string; name: string; email?: string; phone?: string };

export type StaffOrder = Order & { userId: OrderCustomer | string | null };

export type StaffOrderList = { items: StaffOrder[]; meta: ApiMeta };

export type CreateOrderArgs = { shippingAddressId: string; couponCode?: string; paymentMethod?: PaymentMethod };

export type UpdateOrderStatusArgs = { id: string; orderStatus: OrderStatus };
