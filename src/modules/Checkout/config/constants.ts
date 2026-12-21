// The coupon list at checkout. Set false to hide it.
export const COUPONS_AT_CHECKOUT = true;

export const checkout_data = {
  title: "Checkout",

  signInTitle: "Sign in to check out",
  signInBody: "Orders are placed from your account, so you can follow them afterwards.",
  signIn: "Sign in",
  loading: "Getting your order ready…",
  errorTitle: "Couldn't load your checkout",
  retry: "Try again",
  emptyTitle: "Your basket is empty",
  emptyBody: "Add something to your basket, then come back to check out.",
  emptyAction: "Keep shopping",

  addressHeading: "Delivery address",
  addAddress: "Add a new address",
  firstAddress: "Where should we deliver? Add an address to continue.",
  default: "Default",
  needAddress: "Choose or add a delivery address to place your order.",
  deliveryTo: "Delivery {price} · within {days} days",

  couponsHeading: "Coupons",
  couponsLoading: "Finding coupons for your basket…",
  couponSaves: "You save {amount}",
  couponUse: "Apply",
  couponInUse: "Applied",
  couponsMore: "Show {n} more",
  couponsLess: "Show fewer",
  couponHaveCode: "Have a code?",
  couponLabel: "Coupon code",
  couponPlaceholder: "Enter a code",
  couponApply: "Apply",
  couponApplying: "Checking…",
  couponRemove: "Remove",
  couponFailed: "Couldn't check that code. Please try again.",

  agreeBefore: "I have read and agree to the ",
  agreeTerms: "Terms & Conditions",
  agreePrivacy: "Privacy Policy",
  agreeRefund: "Return & Refund Policy",

  paymentHeading: "Payment",
  // Shown under the payment options, in Bangla as the client asked.
  priceNotice:
    "কারিগরি ত্রুটির কারণে যদি পণ্যের মূল্যে কোনো অসঙ্গতি দেখা যায়, তবে ইউনিক অ্যান্ড স্মার্ট কর্তৃপক্ষ অর্ডার বাতিলের অধিকার সংরক্ষণ করে।",
  methods: {
    sslcommerz: {
      label: "Full payment",
      note: "Pay the whole amount now by card, mobile banking or internet banking. You finish paying on SSLCommerz.",
      place: "Place order and pay",
      placing: "Opening SSLCommerz…",
    },
    cod: {
      label: "Cash on delivery",
      note: "Pay in cash when your order arrives.",
      place: "Place order",
      placing: "Placing your order…",
    },
  },

  unpaidHeading: "Your order is placed, but SSLCommerz didn't open",
  unpaidBody: "Nothing has been charged. You can pay for it from your order.",
  unpaidFallback: "Couldn't start the payment.",
  viewOrder: "Go to my order",
} as const;
