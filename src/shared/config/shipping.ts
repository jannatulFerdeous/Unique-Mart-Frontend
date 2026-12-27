import { BANGLADESH } from "./locations";

// Delivery charges, hardcoded. The backend charges the same rates
// (order.constant.ts in Unique-Mart-Backend); change both together. Every
// address pays the default unless its district is listed below.
export const DEFAULT_DELIVERY_CHARGE = 160;

// District (zila) → charge, only for districts that differ from the default.
// Names must match BD_DIVISIONS in locations.ts exactly.
export const DISTRICT_DELIVERY_CHARGES: Record<string, number> = {
  Rangpur: 80,
};

// The rates in a sentence, for policy and help copy: "Tk 80 inside Rangpur and
// Tk 160 everywhere else". Built from the table so the words follow the rates.
const districtRates = Object.entries(DISTRICT_DELIVERY_CHARGES).map(
  ([district, charge]) => `Tk ${charge} inside ${district}`,
);
const otherRate = `Tk ${DEFAULT_DELIVERY_CHARGE} everywhere else`;
export const deliveryChargeSummary = districtRates.length
  ? `${districtRates.join(", ")} and ${otherRate}`
  : `Tk ${DEFAULT_DELIVERY_CHARGE} anywhere in the country`;

// Bangladesh addresses store their district as the city.
const districtOf = (address: { country: string; city: string }) =>
  address.country === BANGLADESH ? address.city : undefined;

export const deliveryChargeFor = (address: { country: string; city: string }): number =>
  DISTRICT_DELIVERY_CHARGES[districtOf(address) ?? ""] ?? DEFAULT_DELIVERY_CHARGE;

// Days to deliver, shown to shoppers (SSLCommerz asks for it). Same split as
// the charges: Dhaka district, and everywhere else.
export const DEFAULT_DELIVERY_DAYS = 10;
export const DISTRICT_DELIVERY_DAYS: Record<string, number> = {
  Dhaka: 5,
};

export const deliveryDaysFor = (address: { country: string; city: string }): number =>
  DISTRICT_DELIVERY_DAYS[districtOf(address) ?? ""] ?? DEFAULT_DELIVERY_DAYS;

// "within 5 days inside Dhaka and within 10 days outside Dhaka".
const districtDays = Object.entries(DISTRICT_DELIVERY_DAYS).map(
  ([district, days]) => `within ${days} days inside ${district}`,
);
const outside = Object.keys(DISTRICT_DELIVERY_DAYS).join(" and ");
export const deliveryTimeSummary = districtDays.length
  ? `${districtDays.join(", ")} and within ${DEFAULT_DELIVERY_DAYS} days outside ${outside}`
  : `within ${DEFAULT_DELIVERY_DAYS} days anywhere in the country`;
