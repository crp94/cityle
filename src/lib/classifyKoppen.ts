/**
 * Köppen-Geiger class from twelve monthly means, with the rules of Beck et al. (2018),
 * doi:10.1038/sdata.2018.214, Table 2 (0 °C divides temperate from continental climates).
 */
export function classifyKoppen(tempsC: number[], precipMm: number[], latitude: number): string {
  if (tempsC.length !== 12 || precipMm.length !== 12) throw new Error('Köppen needs 12 monthly values');
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

  const annualTemp = sum(tempsC) / 12;
  const annualPrecip = sum(precipMm);
  const hottest = Math.max(...tempsC);
  const coldest = Math.min(...tempsC);

  const aprilToSeptember = precipMm.slice(3, 9);
  const octoberToMarch = [...precipMm.slice(9), ...precipMm.slice(0, 3)];
  const [summer, winter] =
    latitude >= 0 ? [aprilToSeptember, octoberToMarch] : [octoberToMarch, aprilToSeptember];

  if (hottest <= 10) return hottest > 0 ? 'ET' : 'EF';

  const aridityThreshold =
    sum(winter) > 0.7 * annualPrecip
      ? 2 * annualTemp
      : sum(summer) > 0.7 * annualPrecip
        ? 2 * annualTemp + 28
        : 2 * annualTemp + 14;
  if (annualPrecip < 10 * aridityThreshold) {
    return `B${annualPrecip < 5 * aridityThreshold ? 'W' : 'S'}${annualTemp >= 18 ? 'h' : 'k'}`;
  }

  const driest = Math.min(...precipMm);
  if (coldest >= 18) {
    if (driest >= 60) return 'Af';
    return driest >= 100 - annualPrecip / 25 ? 'Am' : 'Aw';
  }

  const drySummer = Math.min(...summer) < 40 && Math.min(...summer) < Math.max(...winter) / 3;
  const dryWinter = Math.min(...winter) < Math.max(...summer) / 10;
  // Where both hold, the wetter half of the year decides.
  const rainSeason =
    drySummer && dryWinter ? (sum(summer) > sum(winter) ? 'w' : 's') : drySummer ? 's' : dryWinter ? 'w' : 'f';

  const group = coldest > 0 ? 'C' : 'D';
  const warmMonths = tempsC.filter((temp) => temp > 10).length;
  const heat = hottest >= 22 ? 'a' : warmMonths >= 4 ? 'b' : group === 'D' && coldest < -38 ? 'd' : 'c';
  return `${group}${rainSeason}${heat}`;
}
