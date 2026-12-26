import type { Locale } from './i18n';
import type { Playlist } from './playlists';

interface PlaylistText {
  name: string;
  blurb: string;
}

const TEXTS: Record<Exclude<Locale, 'en'>, Record<string, PlaylistText>> = {
  es: {
    'highest-elevation': {
      name: 'Las ciudades más altas',
      blurb:
        'Doce de las ciudades más altas del juego, desde Johannesburgo, a 1753 m, hasta Potosí, a 4067 m. El aire más fino, el frío y la radiación ultravioleta marcan la vida diaria tanto como la latitud.',
    },
    'sinking-cities': {
      name: 'Ciudades que se hunden',
      blurb:
        'Quince ciudades con un riesgo de inundación costera muy alto según estos datos, desde megaciudades como Yakarta y Shanghái hasta puertos más pequeños como Semarang. Es un nivel de riesgo, no una predicción de cuándo se inundará ninguna de ellas.',
    },
    megacities: {
      name: 'Megaciudades',
      blurb:
        'Doce de las áreas metropolitanas más pobladas del juego, todas con unos 20 millones de habitantes o más. Tokio encabeza la lista, con unos 37,4 millones. Una escala así cambia casi todo lo demás en el funcionamiento de una ciudad.',
    },
    'small-but-mighty': {
      name: 'Pequeñas pero grandes',
      blurb:
        'Las áreas metropolitanas menos pobladas del juego, desde Hobart, con unos 255 000 habitantes, hasta Nakhon Ratchasima, con 466 000. Son menos conocidas que las megaciudades, así que hay que fiarse más de las pistas.',
    },
    'cleanest-air': {
      name: 'El aire más limpio',
      blurb:
        'Las doce ciudades del juego con menos PM2.5 al año, desde Quito, con 2,1 µg/m³, hasta Winnipeg, con 5,5 µg/m³. Es mucho menos que en la mayoría de las 255 ciudades. El viento y la geografía ayudan tanto como las políticas.',
    },
    'fastest-warming': {
      name: 'Las que más se calentarán',
      blurb:
        'Las doce ciudades del juego con el mayor calentamiento previsto para 2050, entre +2,7 y +3,3 °C, con Montreal y Kabul a la cabeza. Son estimaciones de modelos si las emisiones siguen altas, no una predicción segura para ninguna ciudad.',
    },
    'urban-heat-islands': {
      name: 'Islas de calor de hormigón',
      blurb:
        'Las doce ciudades del juego con la isla de calor urbana más intensa según las estimaciones. Phoenix va primera, con 5,0 °C más que el campo que la rodea. El asfalto, la densidad de edificios y la falta de árboles pesan más que la latitud.',
    },
    'driest-cities': {
      name: 'Las ciudades más secas',
      blurb:
        'Las doce ciudades del juego con menos lluvia al año, desde Lima, con unos 3 mm, hasta Jartum, con unos 120 mm. Es una fracción de lo que recibe la mayoría de las 255 ciudades. Son climas desérticos en los que viven millones de personas.',
    },
  },
  it: {
    'highest-elevation': {
      name: 'Le città più alte',
      blurb:
        "Dodici delle città più alte del gioco, da Johannesburg, a 1753 m, fino a Potosí, a 4067 m. L'aria più rarefatta, il freddo e la radiazione ultravioletta segnano la vita quotidiana quanto la latitudine.",
    },
    'sinking-cities': {
      name: 'Città che sprofondano',
      blurb:
        'Quindici città con un rischio di inondazione costiera molto alto secondo questi dati, da megalopoli come Giacarta e Shanghai a porti più piccoli come Semarang. È un livello di rischio, non una previsione di quando una di loro finirà sommersa.',
    },
    megacities: {
      name: 'Megalopoli',
      blurb:
        'Dodici delle aree metropolitane più popolose del gioco, tutte con circa 20 milioni di abitanti o più. In testa c’è Tokyo, con circa 37,4 milioni. Una scala simile cambia quasi tutto il resto nel funzionamento di una città.',
    },
    'small-but-mighty': {
      name: 'Piccole ma grandi',
      blurb:
        'Le aree metropolitane meno popolose del gioco, da Hobart, con circa 255 000 abitanti, a Nakhon Ratchasima, con 466 000. Sono meno note delle megalopoli, quindi bisogna affidarsi di più agli indizi.',
    },
    'cleanest-air': {
      name: "L'aria più pulita",
      blurb:
        "Le dodici città del gioco con meno PM2.5 all'anno, da Quito, con 2,1 µg/m³, a Winnipeg, con 5,5 µg/m³. È molto meno che nella maggior parte delle 255 città. Il vento e la geografia aiutano quanto le politiche.",
    },
    'fastest-warming': {
      name: 'Quelle che si scalderanno di più',
      blurb:
        'Le dodici città del gioco con il maggiore riscaldamento previsto al 2050, tra +2,7 e +3,3 °C, con Montreal e Kabul in testa. Sono stime di modelli se le emissioni restano alte, non una previsione certa per nessuna città.',
    },
    'urban-heat-islands': {
      name: 'Isole di calore di cemento',
      blurb:
        "Le dodici città del gioco con l'isola di calore urbana più intensa secondo le stime. Phoenix è prima, con 5,0 °C in più rispetto alla campagna circostante. L'asfalto, la densità degli edifici e la mancanza di alberi pesano più della latitudine.",
    },
    'driest-cities': {
      name: 'Le città più secche',
      blurb:
        "Le dodici città del gioco con meno pioggia all'anno, da Lima, con circa 3 mm, a Khartum, con circa 120 mm. È una frazione di quanto riceve la maggior parte delle 255 città. Sono climi desertici in cui vivono milioni di persone.",
    },
  },
};

export function playlistText(playlist: Playlist, locale: Locale): PlaylistText {
  return (locale === 'en' ? undefined : TEXTS[locale][playlist.id]) ?? playlist;
}
