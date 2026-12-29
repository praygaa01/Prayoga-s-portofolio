import raw from "@/content/signal.json";

/** Weekly price volatility (%), 10 staple foods in 34 provinces, calmest food first. */
export const signal = raw;
export const PROVINCES = raw.provinces.length;

export type Bar = { value: number; group: number; province: string; food: string };

export const bars: Bar[] = raw.commodities.flatMap((commodity, group) =>
  commodity.values.map((value, i) => ({ value, group, province: raw.provinces[i], food: commodity.name })),
);

export const maxValue = Math.max(...bars.map((bar) => bar.value));
export const peakIndex = bars.findIndex((bar) => bar.value === maxValue);
