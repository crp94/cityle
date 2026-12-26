/** The monthly climate of a place, January first. */
export interface MonthlyClimate {
  lat: number;
  temps: number[];
  rain: number[];
}

// Seasons are compared with seasons: a southern year starts in July.
const fromMidwinter = (values: number[], lat: number) => (lat >= 0 ? values : [...values.slice(6), ...values.slice(0, 6)]);

const meanGap = (a: number[], b: number[]) => a.reduce((total, value, i) => total + Math.abs(value - b[i]), 0) / a.length;

/**
 * How alike two climates are, 0-100. 100 means the same temperature and rain in every month.
 * A typical gap of 12 °C, or of 150 mm of rain a month, brings it down to 37.
 */
export function climateMatchPct(a: MonthlyClimate, b: MonthlyClimate): number {
  const tempGap = meanGap(fromMidwinter(a.temps, a.lat), fromMidwinter(b.temps, b.lat));
  const rainGap = meanGap(fromMidwinter(a.rain, a.lat), fromMidwinter(b.rain, b.lat));
  return Math.round(100 * Math.exp(-tempGap / 12 - rainGap / 150));
}
