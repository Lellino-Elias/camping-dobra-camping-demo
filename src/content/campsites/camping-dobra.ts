import type { CampsiteConfig } from "../types";

/**
 * Campingplatz Dobra — Camping am Dobra-Stausee (Waldviertel, Niederösterreich).
 * Quelle ist sehr dünn (Abschiedsnotiz + Gastronomie-/COVID-Seiten); der Bau stützt
 * sich bewusst auf die provenienzgebundenen Slider-Fotos (See, Boote, „Haus am See“)
 * + die belegten Textfakten (Gastronomie, Bootsverleih, Fischerei, Gruppen-Events).
 * Nur 6 verwertbare Fotos → bewusst schlanker Aufbau. Siehe REPORT.md (Caveats).
 */
const IMG = "/campsites/camping-dobra";

const campingDobra: CampsiteConfig = {
  name: "Campingplatz Dobra",
  shortName: "Dobra",
  slug: "camping-dobra",
  ort: "Dobra-Stausee · Waldviertel",
  region: "Niederösterreich",
  brandKind: "Camping am See",
  see: "Dobra-Stausee",
  regionLong: "Waldviertel · Niederösterreich · Österreich",

  heroVariant: "center",

  claim: "Dein Sommer am Dobra-Stausee",
  claimEmphasis: "am Dobra-Stausee",
  emailDetail: "euer eigener Bootsverleih direkt am See",
  intro:
    "Ein ruhiger Campingplatz direkt am Dobra-Stausee im Waldviertel: Stellplätze am Wasser, ein eigener Bootsverleih und das „Haus am See“ für Speisen und Getränke.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Dobra Logo" },

  statement: {
    text: "Morgens liegt Nebel über dem Wasser, abends schaukeln die Boote am Steg — den Takt gibt der Dobra-Stausee vor.",
    emphasis: "der Dobra-Stausee",
  },

  pillars: [
    {
      title: "Direkt am Wasser",
      text: "Steg, Boote und Stellplätze liegen unmittelbar am Ufer — der Dobra-Stausee beginnt vor dem Vorzelt.",
      image: { src: `${IMG}/see-boot-ruine.webp`, alt: "Dobra-Stausee mit Boot, Steg und Burgruine" },
    },
    {
      title: "Boote am eigenen Steg",
      text: "Tret- und Ruderboote warten direkt am Steg — den See erkundest du am liebsten vom Wasser aus.",
      image: { src: `${IMG}/boote-steg.webp`, alt: "Boote am Steg im Morgennebel über dem Dobra-Stausee" },
    },
    {
      title: "Das Haus am See",
      text: "Das „Haus am See“ serviert Speisen und Getränke — gern auch Geburtstage und Feiern auf Voranmeldung.",
      image: { src: `${IMG}/stellplaetze-haus-am-see.webp`, alt: "Haus am See mit Schild Gastronomie Campingverwaltung Bootsverleih am Dobra-Stausee im Abendlicht" },
    },
  ],

  usps: [
    "Direkt am Dobra-Stausee",
    "Eigener Bootsverleih",
    "Tret- & Ruderboote",
    "Haus am See: Gastronomie",
    "Angeln am See",
    "Feiern auf Voranmeldung",
  ],

  trust: {
    heading: "Warum der Dobra-Stausee ein Sommerplatz ist",
    headingEmphasis: "Dobra-Stausee",
    intro:
      "Ein stiller Platz am Wasser im Waldviertel: Boote am eigenen Steg, das „Haus am See“ für die Pause und ein Ufer, an dem der Tag mit Morgennebel beginnt und mit Sonnenuntergang am Stausee endet.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-see.webp`, alt: "Campingplatz Dobra am Dobra-Stausee mit Tretbooten am Steg" },
  },

  camping: {
    heading: "Camping am Dobra-Stausee",
    intro:
      "Stellplätze am Ufer, Boote am Steg und das „Haus am See“ gleich nebenan — Campingtage am ruhigen Stausee im Waldviertel.",
    features: [
      {
        title: "Stellplätze am See",
        text: "Die Plätze liegen am ruhigen Ufer des Dobra-Stausees, gleich beim „Haus am See“ — Seeblick direkt vom Vorzelt.",
        image: { src: `${IMG}/stellplaetze-haus-am-see.webp`, alt: "Stellplätze und Haus am See am Dobra-Stausee im Abendlicht" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Dobra-Stausee",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über Krems ins westliche Waldviertel, dann den Schildern Richtung Dobra-Stausee folgen — die Anreise mit dem Pkw ist am bequemsten.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Krems an der Donau als Tor zum Waldviertel, von dort weiter mit dem Auto an den See.",
      },
    ],
  },

  galerie: {
    heading: "Sommertage am Dobra-Stausee",
    headingEmphasis: "Sommertage",
    intro:
      "Morgennebel, Boote am Steg und glühende Abendhimmel — ein paar Eindrücke vom Ufer des Dobra-Stausees.",
    tag: "am Dobra-Stausee",
    images: [
      { src: `${IMG}/sonnenuntergang.webp`, alt: "Sonnenuntergang über dem Dobra-Stausee" },
    ],
  },

  booking: {
    heading: "Lust auf Campingtage am Dobra-Stausee?",
    headingEmphasis: "am Dobra-Stausee",
    intro:
      "Sag uns einfach deinen Zeitraum — wir melden uns persönlich mit der Verfügbarkeit am See.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise — auf der Website sind keine Preise angegeben (bitte bestätigen). Preise zzgl. Ortstaxe.",
    highlight: {
      title: "Direkt am Wasser",
      text: "Vom Stellplatz sind es nur wenige Schritte zum Bootssteg.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 34, perExtraGuest: 7 },
      { id: "zelt", label: "Zeltplatz", perNight: 26, perExtraGuest: 7 },
    ],
  },

  kontakt: {
    coords: { lat: 48.595064, lng: 15.387286 },
    tel: "",
    telHref: "",
    mail: "office@camping-dobra.at",
    adresse: "Campingplatz Dobra · 3594 · Österreich",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default campingDobra;
