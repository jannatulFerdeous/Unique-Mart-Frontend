import { BANGLADESH } from "./locations";

export const DEFAULT_DELIVERY_CHARGE = 160;

export const DISTRICT_DELIVERY_CHARGES: Record<string, number> = {
  Rangpur: 80,
};

const districtRates = Object.entries(DISTRICT_DELIVERY_CHARGES).map(
  ([district, charge]) => `Tk ${charge} inside ${district}`,
);
const otherRate = `Tk ${DEFAULT_DELIVERY_CHARGE} everywhere else`;
export const deliveryChargeSummary = districtRates.length
  ? `${districtRates.join(", ")} and ${otherRate}`
  : `Tk ${DEFAULT_DELIVERY_CHARGE} anywhere in the country`;

const districtOf = (address: { country: string; city: string }) =>
  address.country === BANGLADESH ? address.city : undefined;

export const deliveryChargeFor = (address: { country: string; city: string }): number =>
  DISTRICT_DELIVERY_CHARGES[districtOf(address) ?? ""] ?? DEFAULT_DELIVERY_CHARGE;

export const DEFAULT_DELIVERY_DAYS = 10;
export const DISTRICT_DELIVERY_DAYS: Record<string, number> = {
  Dhaka: 5,
};

export const deliveryDaysFor = (address: { country: string; city: string }): number =>
  DISTRICT_DELIVERY_DAYS[districtOf(address) ?? ""] ?? DEFAULT_DELIVERY_DAYS;

const districtDays = Object.entries(DISTRICT_DELIVERY_DAYS).map(
  ([district, days]) => `within ${days} days inside ${district}`,
);
const outside = Object.keys(DISTRICT_DELIVERY_DAYS).join(" and ");
export const deliveryTimeSummary = districtDays.length
  ? `${districtDays.join(", ")} and within ${DEFAULT_DELIVERY_DAYS} days outside ${outside}`
  : `within ${DEFAULT_DELIVERY_DAYS} days anywhere in the country`;
