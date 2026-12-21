import type { ProductDetailsData } from "./types";

export const product_details_data: ProductDetailsData = {
  tabs: [
    { id: "specification", label: "Specification" },
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews" },
  ],

  labels: {
    status: "Status:",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    deliveryTime: "Delivery time:",
    availability: "Availability:",
    color: "Colour",
    share: "Share",
    buyNow: "Buy Now",
    addToCart: "Add To Cart",
    selectColorFirst: "Choose a colour first.",
    quantity: "Quantity",
    decrease: "One fewer",
    increase: "One more",
    added: "Added to your basket.",
    viewCart: "View basket",
    cashPrice: "Cash Discount Price",
    cashNote: "Online / Cash Payment",
    usedTitle: "Contact us to buy this product",
    usedBody: "This is a used product, so it can't be ordered online. Call us or message us on WhatsApp on {phone} for the price and we'll help you buy it.",
    callToBuy: "Call {phone}",
    whatsappToBuy: "WhatsApp Us",
    whatsappMessage: "Hi, I want to buy this used product: {name} ({url}). What is the price, and is it available?",
    similar: "Similar Products",
    trust: "Every order includes",
    noSpecs: "Full specifications for this product are on the way.",
  },

  reviews: {
    heading: "Reviews",
    empty: "No reviews yet — be the first to review this product.",
    write: "Write a Review",
    cancel: "Cancel",
    anonymous: "Customer",
    on: "on",
    ofFive: "out of 5",
    countOne: "1 review",
    countMany: "{n} reviews",
    moderationNote: "Reviews show here under your account name once our team has checked them. You can review each product once.",
    saved: "Thanks — your review is in. It will show here once it's approved.",
    signIn: "Sign in to write a review",
    pending: "Submitting…",

    form: {
      rating: "Your rating",
      ratingHint: "Pick a rating from 1 to 5 stars.",
      comment: "Your review",
      commentPlaceholder: "What did you think of it?",
      submit: "Submit review",
    },

    errors: {
      rating: "Choose a rating.",
      comment: "Write at least 3 characters about the product.",
    },
  },
};
