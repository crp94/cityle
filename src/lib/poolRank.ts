import citiesData from '../data/curated-cities.json';
import type { City } from './types';

const cities = citiesData as City[];

/** Numeric city fields that can be ranked within the pool. */
export type RankedField =
  | 'pm25_annual_ugm3'
  | 'elevation_m'
  | 'density_urban_pop_km2'
  | 'transit_active_share_pct'
  | 'tree_canopy_pct'
  | 'uhi_index_c'
  | 'temp_2050_anomaly_c'
  | 'heatwave_days_above_35c_2050'
  | 'gdp_per_capita_ppp'
  | 'carbon_footprint_tco2e_capita';

const sortedValues = new Map<RankedField, number[]>();

function valuesFor(field: RankedField): number[] {
  let values = sortedValues.get(field);
  if (!values) {
    values = cities
      .map((city) => city[field])
      .filter((value): value is number => typeof value === 'number')
      .sort((a, b) => a - b);
    sortedValues.set(field, values);
  }
  return values;
}

/** Share of the city pool (0-100) with a strictly lower value than `value`. */
export function percentBelow(field: RankedField, value: number): number {
  const values = valuesFor(field);
  return Math.round((100 * values.filter((other) => other < value).length) / values.length);
}
