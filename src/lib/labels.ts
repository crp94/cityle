import type { Locale } from './i18n';

/** Spanish and Italian for the short labels that the data and the colour grades hold in English. */
const LABELS: Record<string, [es: string, it: string]> = {
  // Continents
  Europe: ['Europa', 'Europa'],
  Asia: ['Asia', 'Asia'],
  Africa: ['África', 'Africa'],
  'North America': ['América del Norte', 'Nord America'],
  'South America': ['América del Sur', 'Sud America'],
  Oceania: ['Oceanía', 'Oceania'],

  // Levels and tiers
  'None (Inland)': ['Ninguno (interior)', 'Nessuno (entroterra)'],
  Low: ['Bajo', 'Basso'],
  Medium: ['Medio', 'Medio'],
  Moderate: ['Moderado', 'Moderato'],
  High: ['Alto', 'Alto'],
  Severe: ['Grave', 'Grave'],
  'Extremely High': ['Muy alto', 'Molto alto'],

  'Low (<0.30)': ['Baja (<0,30)', 'Bassa (<0,30)'],
  'Moderate (0.30-0.40)': ['Moderada (0,30-0,40)', 'Moderata (0,30-0,40)'],
  'High (0.40-0.50)': ['Alta (0,40-0,50)', 'Alta (0,40-0,50)'],
  'Very High (>0.50)': ['Muy alta (>0,50)', 'Molto alta (>0,50)'],

  // Air
  Good: ['Bueno', 'Buono'],
  Unhealthy: ['Dañino', 'Malsano'],
  Hazardous: ['Peligroso', 'Pericoloso'],
  'Optimal (WHO)': ['Óptimo (OMS)', 'Ottimo (OMS)'],

  // Grades
  'Transit Leader': ['Transporte ejemplar', 'Mobilità esemplare'],
  Balanced: ['Equilibrado', 'Equilibrato'],
  'Car-Oriented': ['Orientada al coche', "Orientata all'auto"],
  'Car-Dependent': ['Dependiente del coche', "Dipendente dall'auto"],
  'Forest City': ['Ciudad bosque', 'Città foresta'],
  Abundant: ['Abundante', 'Abbondante'],
  Sparse: ['Escaso', 'Scarso'],
  'Low UHI': ['Isla de calor débil', 'Isola di calore debole'],
  Elevated: ['Elevado', 'Elevato'],
  'Intense Island': ['Isla de calor intensa', 'Isola di calore intensa'],
  'Mild (≤+1.8°C)': ['Leve (≤+1,8 °C)', 'Lieve (≤+1,8 °C)'],
  'Moderate (≤+2.6°C)': ['Moderado (≤+2,6 °C)', 'Moderato (≤+2,6 °C)'],
  'Severe (>+2.6°C)': ['Grave (>+2,6 °C)', 'Grave (>+2,6 °C)'],
  'Low Carbon (<4t)': ['Baja en carbono (<4 t)', 'Basse emissioni (<4 t)'],
  'Moderate (4-8t)': ['Moderada (4-8 t)', 'Moderate (4-8 t)'],
  'Elevated (8-14t)': ['Elevada (8-14 t)', 'Elevate (8-14 t)'],
  'High Carbon (>14t)': ['Alta en carbono (>14 t)', 'Alte emissioni (>14 t)'],
  'High Stress': ['Estrés alto', 'Stress alto'],
  'Extreme Crisis': ['Crisis extrema', 'Crisi estrema'],
  'Inland Safe': ['Interior, a salvo', 'Entroterra, al sicuro'],
  'Low Risk': ['Riesgo bajo', 'Rischio basso'],
  'Moderate Surge': ['Marejadas moderadas', 'Mareggiate moderate'],
  'High Exposure': ['Exposición alta', 'Esposizione alta'],
  'Severe Subsidence': ['Hundimiento grave', 'Subsidenza grave'],
  'High Income (Tier 1)': ['Renta alta (nivel 1)', 'Reddito alto (livello 1)'],
  'Upper-Mid (Tier 2)': ['Renta media-alta (nivel 2)', 'Reddito medio-alto (livello 2)'],
  'Emerging (Tier 3)': ['Emergente (nivel 3)', 'Emergente (livello 3)'],
  'Developing (Tier 4)': ['En desarrollo (nivel 4)', 'In via di sviluppo (livello 4)'],
  'Hyper-Dense': ['Hiperdensa', 'Iperdensa'],
  'Compact Urban': ['Compacta', 'Compatta'],
  'Medium Density': ['Densidad media', 'Densità media'],
  'Sprawl Footprint': ['Extendida', 'Estesa'],
  'Stable Climate': ['Clima estable', 'Clima stabile'],
  'Sub-variant Shift': ['Cambio de subtipo', 'Cambio di sottotipo'],
  'Biome Shift': ['Cambio de clima', 'Cambio di clima'],
  'High Altitude': ['Gran altitud', 'Alta quota'],
  'Plateau / Inland': ['Meseta / interior', 'Altopiano / entroterra'],
  'Lowland Plain': ['Llanura baja', 'Bassa pianura'],
  'Sea-Level Lowland': ['Casi al nivel del mar', 'Quasi al livello del mare'],

  // Köppen classes
  'Tropical Rainforest': ['Selva tropical', 'Foresta pluviale tropicale'],
  'Tropical Monsoon': ['Tropical monzónico', 'Tropicale monsonico'],
  'Tropical Savanna': ['Sabana tropical', 'Savana tropicale'],
  'Hot Desert': ['Desértico cálido', 'Desertico caldo'],
  'Cold Desert': ['Desértico frío', 'Desertico freddo'],
  'Hot Semi-Arid (Steppe)': ['Semiárido cálido (estepa)', 'Semiarido caldo (steppa)'],
  'Cold Semi-Arid': ['Semiárido frío', 'Semiarido freddo'],
  'Hot-summer Mediterranean': ['Mediterráneo de verano caluroso', 'Mediterraneo con estate calda'],
  'Warm-summer Mediterranean': ['Mediterráneo de verano templado', 'Mediterraneo con estate tiepida'],
  'Oceanic (Maritime)': ['Oceánico (marítimo)', 'Oceanico (marittimo)'],
  'Humid Subtropical': ['Subtropical húmedo', 'Subtropicale umido'],
  'Monsoon Humid Subtropical': ['Subtropical húmedo monzónico', 'Subtropicale umido monsonico'],
  'Subtropical Highland': ['Subtropical de montaña', "Subtropicale d'altura"],
  'Cold Subtropical Highland': ['Subtropical frío de montaña', "Subtropicale freddo d'altura"],
  'Hot-summer Continental': ['Continental de verano caluroso', 'Continentale con estate calda'],
  'Warm-summer Humid Continental': ['Continental húmedo de verano templado', 'Continentale umido con estate tiepida'],
  'Hot-summer Continental (Dry Summer)': [
    'Continental de verano caluroso y seco',
    'Continentale con estate calda e secca',
  ],
  'Warm-summer Continental (Dry Summer)': [
    'Continental de verano templado y seco',
    'Continentale con estate tiepida e secca',
  ],
  'Monsoon Humid Continental': ['Continental húmedo monzónico', 'Continentale umido monsonico'],
  'Monsoon Warm-summer Humid Continental': [
    'Continental monzónico de verano templado',
    'Continentale monsonico con estate tiepida',
  ],
  'Subarctic (Dry Summer)': ['Subártico de verano seco', 'Subartico con estate secca'],
  'Subarctic (Dry Winter)': ['Subártico de invierno seco', 'Subartico con inverno secco'],
};

export const hasLabel = (label: string) => label in LABELS;

/** Decimal commas for Spanish and Italian. */
export const decimals = (text: string, locale: Locale) => (locale === 'en' ? text : text.replace(/(\d)\.(\d)/g, '$1,$2'));

/** The label in the player's language. Text that is not a known label comes back as it is. */
export function labelText(label: string, locale: Locale): string {
  return locale === 'en' ? label : LABELS[label]?.[locale === 'es' ? 0 : 1] ?? label;
}

/** A band and not the decimal, because Gini figures differ by source, year and what is measured. */
export function giniTier(gini: number): string {
  if (gini < 0.3) return 'Low (<0.30)';
  if (gini < 0.4) return 'Moderate (0.30-0.40)';
  if (gini < 0.5) return 'High (0.40-0.50)';
  return 'Very High (>0.50)';
}

/** Millions of people: one decimal, or two below a million so that small cities do not all read 0.1. */
export function millions(population: number): string {
  return (population / 1_000_000).toFixed(population < 1_000_000 ? 2 : 1);
}
