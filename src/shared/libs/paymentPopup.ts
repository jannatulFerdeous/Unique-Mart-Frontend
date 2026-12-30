"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { TAG } from "@/redux/api/baseApi";
import { paymentApi } from "@/redux/features/payment/paymentApi";
import {
  PAYMENT_MESSAGE,
  type PaymentMessage,
  type PaymentResult,
  type PaymentStatus,
} from "@/redux/features/payment/payment.types";
import { useAppDispatch } from "@/redux/hooks";

const WIDTH = 480;
const HEIGHT = 720;

const POLL_MS = 3_000;

const RESULT_OF: Partial<Record<PaymentStatus, PaymentResult>> = {
  paid: "success",
  failed: "failed",
  cancelled: "cancelled",
};

export function openPaymentWindow(): Window | null {
  const left = Math.round(window.screenX + Math.max(0, (window.outerWidth - WIDTH) / 2));
  const top = Math.round(window.screenY + Math.max(0, (window.outerHeight - HEIGHT) / 2));
  const popup = window.open("about:blank", "sslcommerz", `popup,width=${WIDTH},height=${HEIGHT},left=${left},top=${top}`);
  try {
    if (popup) {
      popup.document.title = "Opening SSLCommerz…";
      popup.document.body.style.cssText = "font:16px system-ui,sans-serif;display:grid;place-items:center;height:100vh;margin:0";
      popup.document.body.textContent = "Opening SSLCommerz…";
    }
  } catch {}
  return popup;
}

export function goToPayment(popup: Window | null, checkoutUrl: string) {
  if (popup && !popup.closed) popup.location.replace(checkoutUrl);
  else window.location.assign(checkoutUrl);
}

export function usePaymentPopup(onSettled: (orderId: string, result: PaymentResult) => void) {
  const dispatch = useAppDispatch();
  const [session, setSession] = useState<{ orderId: string; popup: Window } | null>(null);
  const [closed, setClosed] = useState(false);

  const settle = useEffectEvent((result: PaymentResult) => {
    if (!session) return;
    try {
      session.popup.close();
    } catch {}
    dispatch(paymentApi.util.invalidateTags([{ type: TAG.payment, id: session.orderId }]));
    setSession(null);
    setClosed(false);
    onSettled(session.orderId, result);
  });

  useEffect(() => {
    if (!session) return;
    const onMessage = (event: MessageEvent<PaymentMessage>) => {
      if (event.origin !== window.location.origin || event.data?.type !== PAYMENT_MESSAGE) return;
      if (event.data.orderId !== session.orderId || !event.data.result) return;
      settle(event.data.result);
    };
    const timer = window.setInterval(async () => {
      if (session.popup.closed) setClosed(true);
      try {
        const payment = await dispatch(
          paymentApi.endpoints.getOrderPayment.initiate(session.orderId, { forceRefetch: true, subscribe: false }),
        ).unwrap();
        const result = payment && RESULT_OF[payment.paymentStatus];
        if (result) settle(result);
      } catch {}
    }, POLL_MS);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(timer);
    };
  }, [session, dispatch]);

  return {
    orderId: session?.orderId ?? null,
    closed,
    start: (orderId: string, popup: Window) => {
      setClosed(false);
      setSession({ orderId, popup });
    },
    focus: () => session?.popup.focus(),
  };
}
