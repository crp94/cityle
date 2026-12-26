import type { Locale } from './i18n';
import type { City, ClimateAnalogue } from './types';

/** Spanish and Italian names, listed only where they differ from the English one. */
const CITY_NAMES: Record<'es' | 'it', Record<string, string>> = {
  es: {
    'london-gb': 'Londres', 'paris-fr': 'París', 'berlin-de': 'Berlín', 'rome-it': 'Roma', 'tokyo-jp': 'Tokio',
    'seoul-kr': 'Seúl', 'beijing-cn': 'Pekín', 'shanghai-cn': 'Shanghái', 'singapore-sg': 'Singapur',
    'mumbai-in': 'Bombay', 'dubai-ae': 'Dubái', 'cairo-eg': 'El Cairo', 'cape-town-za': 'Ciudad del Cabo',
    'johannesburg-za': 'Johannesburgo', 'alexandria-eg': 'Alejandría', 'new-york-city-us': 'Nueva York',
    'los-angeles-us': 'Los Ángeles', 'mexico-city-mx': 'Ciudad de México', 'sydney-au': 'Sídney',
    'adelaide-au': 'Adelaida', 'stockholm-se': 'Estocolmo', 'moscow-ru': 'Moscú', 'bucharest-ro': 'Bucarest',
    'istanbul-tr': 'Estambul', 'lisbon-pt': 'Lisboa', 'vienna-at': 'Viena', 'tehran-ir': 'Teherán',
    'almaty-kz': 'Almatý', 'baku-az': 'Bakú', 'ulaanbaatar-mn': 'Ulán Bator', 'dhaka-bd': 'Daca',
    'kathmandu-np': 'Katmandú', 'jakarta-id': 'Yakarta', 'taipei-tw': 'Taipéi', 'honolulu-us': 'Honolulú',
    'port-moresby-pg': 'Puerto Moresby', 'accra-gh': 'Acra', 'algiers-dz': 'Argel', 'havana-cu': 'La Habana',
    'guatemala-city-gt': 'Ciudad de Guatemala', 'manaus-br': 'Manaos', 'guangzhou-cn': 'Cantón',
    'nanjing-cn': 'Nankín', 'busan-kr': 'Busán', 'bangalore-in': 'Bangalore', 'kolkata-in': 'Calcuta',
    'varanasi-in': 'Benarés', 'urumqi-cn': 'Urumchi', 'bishkek-kg': 'Biskek', 'tashkent-uz': 'Taskent',
    'astana-kz': 'Astaná', 'dushanbe-tj': 'Dusambé', 'ashgabat-tm': 'Asjabad', 'karaganda-kz': 'Karagandá',
    'yekaterinburg-ru': 'Ekaterimburgo', 'khabarovsk-ru': 'Jabárovsk', 'chita-ru': 'Chitá', 'riyadh-sa': 'Riad',
    'baghdad-iq': 'Bagdad', 'amman-jo': 'Amán', 'yangon-mm': 'Rangún', 'ho-chi-minh-city-vn': 'Ciudad Ho Chi Minh',
    'hanoi-vn': 'Hanói', 'phnom-penh-kh': 'Nom Pen', 'vientiane-la': 'Vientián', 'marrakech-ma': 'Marrakech',
    'fez-ma': 'Fez', 'tunis-tn': 'Túnez', 'port-said-eg': 'Puerto Saíd', 'abidjan-ci': 'Abiyán',
    'lome-tg': 'Lomé', 'cotonou-bj': 'Cotonú', 'conakry-gn': 'Conakri', 'douala-cm': 'Duala', 'yaounde-cm': 'Yaundé',
    'addis-ababa-et': 'Adís Abeba', 'dar-es-salaam-tz': 'Dar es-Salam', 'khartoum-sd': 'Jartum',
    'windhoek-na': 'Windhoek', 'antananarivo-mg': 'Antananarivo', 'milan-it': 'Milán', 'hamburg-de': 'Hamburgo',
    'munich-de': 'Múnich', 'marseille-fr': 'Marsella', 'amsterdam-nl': 'Ámsterdam', 'zurich-ch': 'Zúrich',
    'manchester-gb': 'Mánchester', 'athens-gr': 'Atenas', 'porto-pt': 'Oporto', 'warsaw-pl': 'Varsovia',
    'krakow-pl': 'Cracovia', 'kyiv-ua': 'Kiev', 'lviv-ua': 'Leópolis', 'prague-cz': 'Praga', 'sofia-bg': 'Sofía',
    'belgrade-rs': 'Belgrado', 'chisinau-md': 'Chisináu', 'nizhny-novgorod-ru': 'Nizhni Nóvgorod',
    'vilnius-lt': 'Vilna', 'tallinn-ee': 'Tallin', 'astrakhan-ru': 'Astracán', 'quebec-city-ca': 'Quebec',
    'montreal-ca': 'Montreal', 'dakar-sn': 'Dakar', 'casablanca-ma': 'Casablanca',
    'rio-de-janeiro-br': 'Río de Janeiro', 'brasilia-br': 'Brasilia', 'kinshasa-cd': 'Kinsasa', 'mysuru-in': 'Mysore',
    'zamboanga-city-ph': 'Zamboanga', 'abuja-ng': 'Abuya', 'ibadan-ng': 'Ibadán', 'barnaul-ru': 'Barnaúl',
    'ulan-ude-ru': 'Ulán-Udé', 'kashgar-cn': 'Kasgar',
  },
  it: {
    'barcelona-es': 'Barcellona', 'london-gb': 'Londra', 'paris-fr': 'Parigi', 'berlin-de': 'Berlino',
    'rome-it': 'Roma', 'seoul-kr': 'Seul', 'beijing-cn': 'Pechino', 'cairo-eg': 'Il Cairo',
    'cape-town-za': 'Città del Capo', 'alexandria-eg': "Alessandria d'Egitto", 'new-york-city-us': 'New York',
    'mexico-city-mx': 'Città del Messico', 's-o-paulo-br': 'San Paolo', 'stockholm-se': 'Stoccolma',
    'moscow-ru': 'Mosca', 'bucharest-ro': 'Bucarest', 'lisbon-pt': 'Lisbona', 'tehran-ir': 'Teheran',
    'ulaanbaatar-mn': 'Ulan Bator', 'dhaka-bd': 'Dacca', 'jakarta-id': 'Giacarta', 'algiers-dz': 'Algeri',
    'havana-cu': "L'Avana", 'guatemala-city-gt': 'Città del Guatemala', 'santiago-cl': 'Santiago del Cile',
    'guangzhou-cn': 'Canton', 'nanjing-cn': 'Nanchino', 'kolkata-in': 'Calcutta', 'kabul-af': 'Kabul',
    'novosibirsk-ru': 'Novosibirsk', 'yekaterinburg-ru': 'Ekaterinburg', 'khabarovsk-ru': 'Chabarovsk',
    'chita-ru': 'Čita', 'riyadh-sa': 'Riad', 'yangon-mm': 'Yangon', 'ho-chi-minh-city-vn': 'Ho Chi Minh',
    'marrakech-ma': 'Marrakech', 'fez-ma': 'Fès', 'tunis-tn': 'Tunisi', 'port-said-eg': 'Porto Said',
    'addis-ababa-et': 'Addis Abeba', 'dar-es-salaam-tz': 'Dar es Salaam', 'khartoum-sd': 'Khartum',
    'milan-it': 'Milano', 'hamburg-de': 'Amburgo', 'munich-de': 'Monaco di Baviera', 'marseille-fr': 'Marsiglia',
    'zurich-ch': 'Zurigo', 'athens-gr': 'Atene', 'warsaw-pl': 'Varsavia', 'krakow-pl': 'Cracovia',
    'kyiv-ua': 'Kiev', 'lviv-ua': 'Leopoli', 'prague-cz': 'Praga', 'belgrade-rs': 'Belgrado',
    'nizhny-novgorod-ru': 'Nižnij Novgorod', 'astrakhan-ru': "Astrachan'", 'zaragoza-es': 'Saragozza',
    'quebec-city-ca': 'Québec', 'san-juan-pr': 'San Juan', 'kinshasa-cd': 'Kinshasa', 'tashkent-uz': 'Tashkent',
    'brasilia-br': 'Brasilia', 'mysuru-in': 'Mysore', 'zamboanga-city-ph': 'Zamboanga',
  },
};

/** Former, short and local names that people still type. */
const OTHER_NAMES: Record<string, string[]> = {
  'beijing-cn': ['Peking'],
  'guangzhou-cn': ['Canton'],
  'mumbai-in': ['Bombay'],
  'kolkata-in': ['Calcutta'],
  'chennai-in': ['Madras'],
  'bangalore-in': ['Bengaluru'],
  'mysuru-in': ['Mysore'],
  'varanasi-in': ['Benares'],
  'thiruvananthapuram-in': ['Trivandrum'],
  'ho-chi-minh-city-vn': ['Saigon', 'Saigón'],
  'yangon-mm': ['Rangoon'],
  'kyiv-ua': ['Kiev', 'Kyjiv'],
  'busan-kr': ['Pusan'],
  'astana-kz': ['Nur-Sultan'],
  'new-york-city-us': ['NYC'],
  'los-angeles-us': ['LA'],
  'mexico-city-mx': ['CDMX'],
};

const LOCALES = ['es', 'it'] as const;

/** Every name a player might type for a city, the English one first. */
export function searchableNames(city: Pick<City, 'id' | 'name'>): string[] {
  const translated = LOCALES.map((locale) => CITY_NAMES[locale][city.id]).filter(Boolean);
  return [...new Set([city.name, ...translated, ...(OTHER_NAMES[city.id] ?? [])])];
}

const countryNames = {
  es: new Intl.DisplayNames(['es'], { type: 'region' }),
  it: new Intl.DisplayNames(['it'], { type: 'region' }),
};

export function cityName(city: Pick<City, 'id' | 'name'>, locale: Locale): string {
  return locale === 'en' ? city.name : CITY_NAMES[locale][city.id] ?? city.name;
}

/** Where the standard name is too official or not the usual one. */
const COUNTRY_NAMES: Record<'es' | 'it', Record<string, string>> = {
  es: { HK: 'Hong Kong', CI: 'Costa de Marfil', MM: 'Myanmar' },
  it: { HK: 'Hong Kong', CD: 'Repubblica Democratica del Congo', MM: 'Myanmar' },
};

export function countryName(city: Pick<City, 'country' | 'countryCode'>, locale: Locale): string {
  return locale === 'en' ? city.country : COUNTRY_NAMES[locale][city.countryCode] ?? countryNames[locale].of(city.countryCode) ?? city.country;
}

/** A climate twin is stored without its id, but ids are made from the English name and the country. */
export function analogueName(twin: Pick<ClimateAnalogue, 'cityName' | 'countryCode'>, locale: Locale): string {
  if (locale === 'en') return twin.cityName;
  // Some ids dropped the accented letters, others only their accents.
  const plain = twin.cityName.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const ids = [twin.cityName, plain].map(
    (name) => `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${twin.countryCode.toLowerCase()}`
  );
  return ids.map((id) => CITY_NAMES[locale][id]).find(Boolean) ?? twin.cityName;
}

export function searchableCountryNames(city: Pick<City, 'country' | 'countryCode'>): string[] {
  const standard = LOCALES.map((locale) => countryNames[locale].of(city.countryCode) ?? '');
  return [city.country, ...standard, ...LOCALES.map((locale) => countryName(city, locale))];
}

/** Ids used above, so that a test can catch a misspelt one. */
export const NAMED_CITY_IDS = [...LOCALES.flatMap((locale) => Object.keys(CITY_NAMES[locale])), ...Object.keys(OTHER_NAMES)];
