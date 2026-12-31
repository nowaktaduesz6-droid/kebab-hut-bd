/**
 * KONFIGURACJA LOKALU — KEBAB HUT BD
 * Tutaj w jednym miejscu łatwo zmienisz adres, telefon, godziny otwarcia i linki.
 */
window.SITE_CONFIG = {
  brandName: "KEBAB HUT BD",
  tagline: "Prawdziwy kebab — na miejscu i na wynos",

  // Zmień poniższe dane na docelowe dane swojego lokalu:
  contact: {
    addressLine1: "ul. Przykładowa 12",
    addressLine2: "00-000 Twoje Miasto",
    phoneDisplay: "+48 000 000 000",
    phoneHref: "tel:+48000000000",
    email: "", // opcjonalnie, np. "kontakt@kebabhutbd.pl"
    googleMapsUrl: "https://maps.google.com/?q=Kebab+Hut+BD",
    facebookUrl: "", // opcjonalnie, np. "https://facebook.com/..."
    instagramUrl: "", // opcjonalnie, np. "https://instagram.com/..."
  },

  hours: [
    { days: "Poniedziałek – Czwartek", time: "11:00 – 22:00" },
    { days: "Piątek – Sobota", time: "11:00 – 23:00" },
    { days: "Niedziela", time: "12:00 – 22:00" },
  ],

  // Dodatkowe informacje wyświetlane w sekcji "Na miejscu i na wynos"
  highlights: [
    "Na miejscu i na wynos",
    "Świeże warzywa i autorskie sosy",
    "Opakowanie na wynos: 1 zł",
    "Menu w wersjach mięsnych i wege",
  ],

  // Ustaw na false, gdy uzupełnisz już prawdziwy adres, telefon i godziny otwarcia
  showPlaceholderNotice: true,
};

/**
 * PEŁNE MENU KEBAB HUT BD (pozycje 1–45 zgodne z tablicami graficznymi)
 */
window.MENU_DATA = [
  {
    id: "pita",
    title: "Pita Kebab",
    accentWord: "Kebab",
    badge: "Klasyk z grilla",
    image: "assets/crops/pita.jpg",
    columns: ["Mały", "Średni", "Duży", "Mega"],
    items: [
      {
        num: 1,
        name: "Pita Kebab",
        desc: "mięso, surówka, sos",
        prices: [17, 23, 27, 31],
      },
      {
        num: 2,
        name: "Pita Kebab plus Ser",
        desc: "mięso, surówka, sos, ser",
        prices: [19, 25, 28, 32],
      },
      {
        num: 3,
        name: "Pita Kebab Samo Mięso",
        desc: "mięso, sos",
        prices: [20, 26, 30, 35],
      },
      {
        num: 4,
        name: "Pita Kebab Amerykański",
        desc: "mięso, frytki, sos",
        prices: [20, 25, 28, 34],
      },
      {
        num: 5,
        name: "Pita Kebab Holenderski",
        desc: "mięso, frytki, sos, surówka, ser",
        prices: [20, 24, 27, 33],
      },
      {
        num: 6,
        name: "Kebab HUT Special",
        nameHighlight: "MEGA 50 cm",
        desc: "mięso, warzywa, sos, ser",
        prices: [null, null, null, 42],
        special: true,
      },
    ],
  },
  {
    id: "dania",
    title: "Dania Kebab",
    accentWord: "Kebab",
    badge: "Na talerzu",
    image: "assets/crops/dania.jpg",
    columns: ["Mały", "Duży"],
    items: [
      {
        num: 7,
        name: "Kebab Danie",
        desc: "mięso, surówka, frytki, sos",
        prices: [30, 35],
      },
      {
        num: 8,
        name: "Kebab Danie Samo Mięso",
        desc: "mięso, frytki, sos / mięso, surówka, sos",
        prices: [35, 40],
      },
      {
        num: 9,
        name: "Specjał Danie",
        desc: "mięso, surówka, frytki, sos, ser",
        prices: [null, 50],
        special: true,
      },
    ],
  },
  {
    id: "tortilla",
    title: "Tortilla Kebab",
    accentWord: "Kebab",
    badge: "Zwijany na gorąco",
    image: "assets/crops/tortilla.jpg",
    columns: ["Średni", "Duży", "Mega"],
    items: [
      {
        num: 10,
        name: "Tortilla Kebab",
        desc: "mięso, surówka, sos",
        prices: [24, 27, 31],
      },
      {
        num: 11,
        name: "Tortilla Kebab Serowy",
        desc: "mięso, surówka, sos, ser",
        prices: [26, 29, 33],
      },
      {
        num: 12,
        name: "Tortilla Kebab Samo Mięso",
        desc: "mięso, sos",
        prices: [25, 30, 36],
      },
      {
        num: 13,
        name: "Tortilla Kebab Holenderski",
        desc: "mięso, frytki, sos, ser, surówka",
        prices: [24, 28, 36],
      },
      {
        num: 14,
        name: "Tortilla Kebab Amerykański",
        desc: "mięso, frytki, sos",
        prices: [25, 28, 34],
      },
      {
        num: 15,
        name: "Tortilla Kebab",
        nameHighlight: "MEGA",
        desc: "mięso, surówka, sos, ser",
        prices: [null, null, 42],
        special: true,
      },
    ],
  },
  {
    id: "kapsalon",
    title: "Kapsalon",
    accentWord: "",
    badge: "Zapiekany z serem",
    image: "assets/crops/kapsalon.jpg",
    firstColLabel: "Wariant",
    columns: ["Cena w zł"],
    items: [
      {
        num: 16,
        name: "Kapsalon",
        desc: "mięso, frytki, surówka, sos, ser",
        prices: [25],
      },
      {
        num: 17,
        name: "Kapsalon Super",
        nameHighlight: "MEGA",
        desc: "mięso, frytki, surówka, sos, ser",
        prices: [35],
        special: true,
      },
    ],
  },
  {
    id: "box",
    title: "Box Kebab",
    accentWord: "Kebab",
    badge: "Wygodny kubełek",
    image: "assets/crops/box.jpg",
    columns: ["Mały", "Duży"],
    items: [
      {
        num: 18,
        name: "Kebab Box",
        desc: "mięso, surówka, sos",
        prices: [22, 26],
      },
      {
        num: 19,
        name: "Kebab Box Samo Mięso",
        desc: "mięso, frytki, sos / mięso, surówka, sos",
        prices: [27, 31],
      },
      {
        num: 20,
        name: "Kebab Box",
        nameHighlight: "MEGA",
        desc: "mięso, surówka, frytki, sos, ser",
        prices: [null, 35],
        special: true,
      },
    ],
  },
  {
    id: "bulka",
    title: "Bułka Kebab",
    accentWord: "Kebab",
    badge: "Chrupiąca bułka z sezamem",
    image: "assets/crops/bulka.jpg",
    columns: ["Mały", "Duży"],
    items: [
      {
        num: 21,
        name: "Bułka Kebab",
        desc: "mięso, surówka, sos",
        prices: [24, 28],
      },
      {
        num: 22,
        name: "Bułka Kebab Samo Mięso",
        desc: "mięso, sos",
        prices: [30, 33],
      },
      {
        num: 23,
        name: "Bułka Kebab Amerykański",
        desc: "mięso, frytki, sos",
        prices: [26, 29],
      },
      {
        num: 24,
        name: "Bułka Kebab Holenderski",
        desc: "mięso, frytki, sos, ser, surówka",
        prices: [27, 30],
      },
    ],
  },
  {
    id: "wegetarianskie",
    title: "Wegetariańskie",
    accentWord: "",
    badge: "Bez mięsa",
    image: "assets/crops/wege.jpg",
    columns: ["Mały", "Duży"],
    items: [
      {
        num: 25,
        name: "Pita Wegetariańska",
        desc: "",
        prices: [15, 18],
      },
      {
        num: 26,
        name: "Wegetariańskie z frytkami",
        desc: "",
        prices: [18, 21],
      },
      {
        num: 27,
        name: "Sałatka",
        desc: "",
        prices: [null, 22],
      },
    ],
  },
  {
    id: "przekaski",
    title: "Przekąski",
    accentWord: "",
    badge: "Frytki, stripsy i zestaw dla dzieci",
    image: "assets/crops/przekaski.jpg",
    columns: ["Mały", "Duży"],
    items: [
      {
        num: 28,
        name: "Frytki",
        desc: "",
        prices: [12, 15],
      },
      {
        num: 29,
        name: "Frytki z serem",
        desc: "",
        prices: [14, 17],
      },
      {
        num: 30,
        name: "Frytki, mięso, sos",
        desc: "",
        prices: [17, 20],
      },
      {
        num: 31,
        name: "Stripsy z kurczaka i frytki",
        desc: "",
        prices: [null, 22],
      },
      {
        num: 32,
        name: "Nuggetsy i frytki",
        desc: "",
        prices: [null, 22],
      },
      {
        num: 33,
        name: "",
        nameHighlight: "Zestaw dziecięcy",
        desc: "nuggetsy, frytki / mały kebab, napój lub sok",
        prices: [null, 25],
        special: true,
      },
      {
        num: 34,
        name: "Tortilla Kebab",
        nameHighlight: "NUGGETS",
        desc: "nuggetsy, surówka, sos",
        prices: [null, 25],
      },
    ],
  },
  {
    id: "napoje",
    title: "Napoje",
    accentWord: "",
    badge: "Zimne napoje i Ayran",
    image: "assets/crops/napoje.jpg",
    firstColLabel: "Napój",
    columns: ["Cena w zł"],
    items: [
      { num: 35, name: "Napój 0,33 l", desc: "", prices: [6] },
      { num: 36, name: "Napój 0,5 l", desc: "", prices: [8] },
      { num: 37, name: "Energy drink", desc: "", prices: [8] },
      { num: 38, name: "Sok", desc: "", prices: [6] },
      { num: 39, name: "Woda", desc: "", prices: [5] },
      { num: 40, name: "Mango Juice", desc: "", prices: [6] },
      { num: 41, name: "Ayran", desc: "", prices: [6] },
    ],
  },
  {
    id: "dodatki",
    title: "Dodatki",
    accentWord: "",
    badge: "Wzbogać swoją porcję",
    image: "assets/crops/dodatki.jpg",
    firstColLabel: "Dodatek",
    columns: ["Cena w zł"],
    items: [
      { num: 42, name: "Ser", desc: "", prices: [3] },
      { num: 43, name: "Ser feta", desc: "", prices: [3] },
      { num: 44, name: "Mięso", desc: "", prices: [5] },
      { num: 45, name: "Frytki", desc: "", prices: [4] },
    ],
  },
];

window.SAUCES_DATA = [
  {
    name: "Sos ostry",
    note: "Wyrazisty, pikantny z nutą chili",
    level: "Ostry",
    image: "assets/crops/sos-ostry.jpg",
  },
  {
    name: "Sos łagodny",
    note: "Kremowy, delikatnie przyprawiony",
    level: "Łagodny",
    image: "assets/crops/sos-lagodny.jpg",
  },
  {
    name: "Sos czosnkowy",
    note: "Aromatyczny ze świeżymi ziołami",
    level: "Klasyk",
    image: "assets/crops/sos-czosnkowy.jpg",
  },
  {
    name: "Ketchup",
    note: "Pomidorowy klasyk — idealny do frytek",
    level: "Łagodny",
    image: "assets/crops/sos-ketchup.jpg",
  },
];

window.MENU_BOARDS = [
  {
    title: "Pita Kebab & Dania Kebab",
    range: "Pozycje 1–9",
    src: "assets/menu-boards/01-pita-i-dania.jpg",
  },
  {
    title: "Tortilla Kebab & Kapsalon",
    range: "Pozycje 10–17",
    src: "assets/menu-boards/02-tortilla-i-kapsalon.jpg",
  },
  {
    title: "Box Kebab & Bułka Kebab",
    range: "Pozycje 18–24 + opakowanie",
    src: "assets/menu-boards/03-box-i-bulka.jpg",
  },
  {
    title: "Wegetariańskie & Przekąski",
    range: "Pozycje 25–34",
    src: "assets/menu-boards/04-wegetarianskie-i-przekaski.jpg",
  },
  {
    title: "Napoje, Dodatki & Sosy",
    range: "Pozycje 35–45 + sosy",
    src: "assets/menu-boards/05-napoje-dodatki-sosy.jpg",
  },
];
