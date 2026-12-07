// Preise, Leistungen, Testimonials — Single Source of Truth

export const SITE = {
  name: 'STEINEGGER Fahrzeugaufbereitung',
  tagline: 'Fahrzeugaufbereitung mit Herz & Seele',
  address: 'Nettelkofen 21a, 85567 Grafing bei München',
  phone: '+4915203053368',
  whatsapp: '4915203053368',
  email: 'steinegger.fahrzeugaufbereitung@gmx.de',
  url: 'https://steinegger-fahrzeugaufbereitung.de',
  phoneHours: 'Mo–Fr: 08:00–17:00 Uhr',
  openingHours: {
    label: 'Nur nach Terminvereinbarung',
    hours: 'Mo–Fr: 08:00–17:00 Uhr',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
  appointment: {
    short: 'Termine ausschließlich nach Vereinbarung',
    walkIn: 'Vereinbare vorab kurz einen Termin per Telefon, WhatsApp oder e-mail.',
  },
  geo: { lat: 48.051087, lng: 11.942217 },
} as const;

export interface ServicePackage {
  name: string;
  description: string;
  features: string[];       // First 4 shown by default
  moreFeatures: string[];   // Remaining shown on "Alle anzeigen"
  prices: { klein: string; kombi: string; suv: string };
}

export const interiorPackages: ServicePackage[] = [
  {
    name: 'Bronze',
    description: 'Grundlegende Trockenreinigung, Cockpitpflege und Scheibenreinigung für den perfekten Alltag.',
    features: [
      'Saugen aller Sitze, Böden & Verkleidungen',
      'Reinigung Armaturen, Mittelkonsole & Türverkleidungen',
      'Ausblasen der Ritzen mittels Tornado-Druckluft',
    ],
    moreFeatures: [
      'Absaugen der Fußmatten',
      'Luftaustrittdüsen-Reinigung',
      'Aschenbecher säubern',
      'Lenkrad säubern',
      'Reinigung aller Displays mit Displayreiniger',
    ],
    prices: { klein: '70 €', kombi: '85 €', suv: '120 €' },
  },
  {
    name: 'Silber',
    description: 'Tiefenreinigung inklusive Polster-Sprühextraktion und Fleckenbehandlung für ein neuwertiges Gefühl.',
    features: [
      'Alles aus Bronze',
      'Fensterreinigung innen inkl. Spiegel',
      '2-Stufen Fußmattenreinigung (Sprühextraktion)',
      'Fleckenbehandlung',
      'Sitz-Reinigung mittels Sprühextraktionsgerät',
    ],
    moreFeatures: [
      'Reinigung des Kofferraums',
      'Lenkrad-Pflege (bei Leder/Alcantara mit speziellem Reiniger + Lederpflege)',
    ],
    prices: { klein: '130 €', kombi: '190 €', suv: '240 €' },
  },
  {
    name: 'Gold',
    description: 'Das ultimative Wellness-Programm: Intensivreinigung aller Oberflächen mit Langzeitschutz.',
    features: [
      'Alles aus Silber',
      'Intensivreinigung Böden & Fußmatten (Sprühextraktion)',
      'Intensive Klimaanlagenreinigung & Desinfektion',
      'Reinigung & Pflege aller Lederflächen',
    ],
    moreFeatures: [
      'Aufkleber-/Vignetten-Entfernung im Innenraum',
    ],
    prices: { klein: '220 €', kombi: '260 €', suv: '300 €' },
  },
];

export const exteriorPackages: ServicePackage[] = [
  {
    name: 'Bronze',
    description: 'Handwäsche, Felgen, Radkästen & Reifenpflege.',
    features: [
      'Schonende Handwäsche des kompletten Fahrzeuges',
      'Felgenreinigung mit speziellem Felgenreiniger & Haarbürsten',
      'Reinigung der Radkästen',
      'Fensterreinigung außen inkl. Spiegel',
    ],
    moreFeatures: [
      'Reinigung der Reifen inkl. Pflege',
      'Insektenentfernung',
      'Reinigung der Tankdeckelmulde',
    ],
    prices: { klein: '70 €', kombi: '80 €', suv: '95 €' },
  },
  {
    name: 'Silber',
    description: 'Bronze + Kunststoffpflege, Unterboden & Detailreinigung.',
    features: [
      'Alles aus Bronze',
      'Intensive Reinigung & Pflege äußerer Kunststoffteile',
      'Unterbodenwäsche',
      'Reinigung der Einstiege & Türfalze',
    ],
    moreFeatures: [
      'Intensive Detailreinigung mittels Haarpinseln in verschiedenen Härtegraden',
    ],
    prices: { klein: '120 €', kombi: '150 €', suv: '180 €' },
  },
  {
    name: 'Gold',
    description: 'Silber + Dichtungen, Motorwäsche & Versiegelung.',
    features: [
      'Alles aus Silber',
      'Reinigung & Pflege aller Türdichtungen/Gummis',
      'Motorwäsche mit Versiegelung',
    ],
    moreFeatures: [],
    prices: { klein: '160 €', kombi: '200 €', suv: '230 €' },
  },
];

export interface Bundle {
  name: string;
  description: string;
  price: string;
  bestseller?: boolean;
  features?: string[];
}

export const bundles: Bundle[] = [
  {
    name: 'Kombi-Pflege',
    description: 'Silber Innen + Bronze Außen — der perfekte Einstieg für Neukunden.',
    price: 'ab 200 €',
    features: ['Silber Innenreinigung', 'Bronze Außenwäsche'],
  },
  {
    name: 'Rundum-Sorglos',
    description: 'Gold Innen + Silber Außen — umfassende Aufbereitung für ein „Neues Auto"-Gefühl.',
    price: 'ab 340 €',
    bestseller: true,
    features: ['Gold Innenreinigung', 'Silber Außenaufbereitung', 'Felgenreinigung'],
  },
  {
    name: 'Familien-Spezial',
    description: 'Silber Innen + Tierhaarentfernung + Klimadesinfektion. Ideal für Familien.',
    price: 'ab 210 €',
    features: ['Tiefenreinigung', 'Geruchseliminierung'],
  },
  {
    name: 'Business Express',
    description: 'Gold Komplett + Motorwäsche — perfekt für Firmenwagen und Fuhrparks.',
    price: 'ab 430 €',
    features: ['Gold Komplett', 'Motorwäsche', 'Express-Service'],
  },
];

export interface Einzelleistung {
  name: string;
  basePrice: string;       // "Ab X€" base info
  prices?: {
    klein: string;
    kombi: string;
    suv: string;
  };
  note?: string;            // e.g. "pro Sitz", "pro Stück", "pro Std."
  allPrice?: string;        // e.g. "alle Sitze: 80€"
}

export const einzelleistungen: Einzelleistung[] = [
  {
    name: 'Polsterwäsche (Sprühextraktion)',
    basePrice: 'ab 24,99 €',
    note: 'pro Sitz',
    allPrice: 'alle Sitze: 80 €',
  },
  {
    name: 'Tierhaarentfernung',
    basePrice: 'ab 40 €',
    note: 'pro Std.',
    prices: { klein: '40 €', kombi: '50 €', suv: '60 €' },
  },
  {
    name: 'Lederreinigung inkl. Pflege',
    basePrice: 'ab 35 €',
    note: 'pro Sitz',
    allPrice: 'alle Sitze: 120 €',
  },
  {
    name: 'Scheibenreinigung innen',
    basePrice: 'ab 15 €',
    prices: { klein: '15 €', kombi: '20 €', suv: '25 €' },
  },
  {
    name: 'Fußmattenreinigung (Sprühextraktion)',
    basePrice: 'ab 7,99 €',
    note: 'pro Stück',
    allPrice: 'alle Matten: 25 €',
  },
  {
    name: 'Kofferraumreinigung',
    basePrice: 'ab 24,99 €',
    prices: { klein: '24,99 €', kombi: '29,99 €', suv: '34,99 €' },
  },
  {
    name: 'Vignetten-/Aufkleber-Entfernung',
    basePrice: 'ab 4,99 €',
    note: 'pro Stück',
  },
  {
    name: 'Motorwäsche mit Konservierung',
    basePrice: 'ab 39,99 €',
    prices: { klein: '39,99 €', kombi: '44,99 €', suv: '49,99 €' },
  },
  {
    name: 'Türdichtungen/Gummis Pflege',
    basePrice: 'ab 14,99 €',
    prices: { klein: '14,99 €', kombi: '19,99 €', suv: '24,99 €' },
  },
  {
    name: 'Klimadesinfektion',
    basePrice: 'ab 34,99 €',
    note: 'pro Ausführung',
  },
];

export interface Testimonial {
  text: string;
  author: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    text: 'Ich bin wirklich sehr zufrieden mit der Autoreinigung! Der Innenraum wurde extrem gründlich und mit viel Sorgfalt gereinigt. Alles wirkt frisch, sauber und gepflegt. Absolut empfehlenswert, ich komme gerne wieder!',
    author: 'Roland B.',
    rating: 5,
  },
  {
    text: 'Wer eine professionelle Innenreinigung sucht, ist hier genau richtig. Der Vorher-Nachher-Effekt bei meinem Auto war unglaublich. Die Amaturen glänzen wieder und die Sitze sehen wieder aus wie neu. Man merkt, dass hier mit Liebe zum Detail gearbeitet wird.',
    author: 'Celina G.',
    rating: 5,
  },
  {
    text: 'Sehr kompetenter Service von Anfang bis Ende. Die Beratung war freundlich und transparent, das Endergebnis schlichtweg beeindruckend. Mein Fahrzeug sieht wieder aus wie am ersten Tag. Tolle Arbeit!',
    author: 'Thomas W.',
    rating: 5,
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: 'Wie lange dauert eine Aufbereitung?',
    answer: 'Je nach Paket zwischen 4 Stunden und 2 Werktagen.',
  },
  {
    question: 'Muss ich den Termin vorab buchen?',
    answer: 'Ja, unbedingt. Um jedem Fahrzeug die nötige Aufmerksamkeit schenken zu können, arbeiten wir ausschließlich nach vorheriger Terminvereinbarung. Bitte komm nicht unangekündigt vorbei — eine kurze Nachricht per WhatsApp, Telefon oder e-mail genügt.',
  },
];

export const trustMetrics = [
  { value: '100%', label: 'Zufriedene Kunden' },
  { value: 'Nettelkofen', label: 'Lokal verwurzelt' },
  { value: 'Handarbeit', label: 'Mit Liebe zum Detail' },
];

export const processSteps = [
  { num: '01', title: 'Terminanfrage', desc: 'Kurze Nachricht per WhatsApp, Telefon oder e-mail — wir melden uns innerhalb von 24h.', icon: 'calendar_today', primary: true },
  { num: '02', title: 'Empfang', desc: 'Gemeinsame Begutachtung in der Halle in Nettelkofen.', icon: 'car_repair', primary: false },
  { num: '03', title: 'Veredelung', desc: 'Präzise Arbeit nach höchsten Qualitätsstandards.', icon: 'auto_fix_high', primary: false },
  { num: '04', title: 'Übergabe', desc: 'Ein strahlendes Ergebnis und Tipps zur Nachpflege.', icon: 'verified', primary: false },
];

export const SONDERFAHRZEUGE_HINWEIS = 'Motorräder, Wohnmobile, Transporter sowie Busse nach Absprache.' as const;

// ── About Page ──────────────────────────────
export const aboutValues = [
  {
    title: 'Handwerkskunst',
    desc: 'Keine Fließbandarbeit, kein Zeitdruck. Jedes Fahrzeug bekommt genau die Aufmerksamkeit, die es verdient — von Hand, mit Können und Erfahrung.',
    icon: 'auto_fix_high',
  },
  {
    title: 'Liebe zum Detail',
    desc: 'Wir sehen, was andere übersehen. Jede Naht, jede Ritze, jeder Quadratzentimeter zählt. Dein Fahrzeug verlässt uns erst, wenn wir selbst zufrieden sind.',
    icon: 'visibility',
  },
  {
    title: 'Vertrauen',
    desc: 'Keine große Firma, sondern ein Mensch, der für sein Handwerk brennt. Du gibst dein Auto nicht an einen Betrieb ab — du gibst es in die Hände von jemandem, dem es genauso wichtig ist wie dir.',
    icon: 'verified',
  },
] as const;

// ── Extended Process Steps ──────────────────
export const extendedProcessSteps = [
  {
    num: '01',
    title: 'Terminanfrage & persönliche Beratung',
    desc: 'Schreib uns per WhatsApp, ruf an oder schick eine e-mail. Wir nehmen uns Zeit, deinen Bedarf zu verstehen — und beraten dich ehrlich, welches Paket wirklich zu deinem Fahrzeug passt. Kein Upselling, sondern das, was Sinn macht. Innerhalb von 24 Stunden bekommst du einen Terminvorschlag.',
    icon: 'calendar_today',
    primary: true,
  },
  {
    num: '02',
    title: 'Empfang & gemeinsame Inspektion',
    desc: 'Bei der Fahrzeugübergabe in Nettelkofen schauen wir uns dein Auto zusammen an — ganz in Ruhe, ohne Hektik. Wir dokumentieren den Ist-Zustand, klären offene Fragen und besprechen, ob es Stellen gibt, die besondere Aufmerksamkeit brauchen.',
    icon: 'car_repair',
    primary: false,
  },
  {
    num: '03',
    title: 'Die Veredelung',
    desc: 'Jetzt beginnt die Verwandlung. Mit professionellen Produkten, modernsten Geräten und handwerklicher Präzision arbeiten wir Schritt für Schritt dein gewähltes Paket ab — mit derselben Sorgfalt, als wäre es unser eigenes Auto. Je nach Umfang dauert das zwischen 4 Stunden und 2 Tagen.',
    icon: 'auto_fix_high',
    primary: false,
  },
  {
    num: '04',
    title: 'Übergabe & gemeinsames Staunen',
    desc: 'Bevor du dein Fahrzeug zurückbekommst, durchläuft es unsere Qualitätskontrolle unter Speziallicht. Bei der Übergabe schauen wir uns das Ergebnis zusammen an — und stoßen bei einer Spezi, Apfelschorle oder einem kühlen Bier darauf an. Dazu bekommst du persönliche Pflegetipps, damit der Glanz möglichst lange hält.',
    icon: 'verified',
    primary: false,
  },
] as const;

// ── Preparation Tips ────────────────────────
export const prepTips = [
  { title: 'Auto ausräumen', desc: 'Entferne bitte alle persönlichen Gegenstände aus dem Fahrzeug — Taschen, Kindersitze, Ladekabel etc.', icon: 'inventory_2' },
  { title: 'Grobe Verschmutzung melden', desc: 'Sag uns vorher Bescheid, wenn besondere Verschmutzungen vorliegen (Tierhaare, starke Polsterflecken etc.).', icon: 'report' },
  { title: 'Termin einplanen', desc: 'Je nach Paket kann die Aufbereitung 4 Stunden bis 2 Tage dauern. Plane den Zeitraum entsprechend ein.', icon: 'schedule' },
  { title: 'Schlüssel bereithalten', desc: 'Wir benötigen alle Fahrzeugschlüssel, um Türen, Kofferraum und ggf. Tank öffnen zu können.', icon: 'key' },
  { title: 'Tankstand beachten', desc: 'Ein halb voller Tank genügt. So können wir das Fahrzeug bei Bedarf bewegen.', icon: 'local_gas_station' },
  { title: 'Waschanlagen vermeiden', desc: 'Bitte fahre vor dem Termin nicht durch eine Waschanlage. Wir reinigen dein Auto schonend von Hand.', icon: 'block' },
] as const;

// ── Extended FAQs ───────────────────────────
export const extendedFaqs = [
  ...faqs,
  {
    question: 'Wie kann ich den Glanz nach der Aufbereitung erhalten?',
    answer: 'Wir empfehlen, das Fahrzeug regelmäßig von Hand zu waschen und auf automatische Waschanlagen zu verzichten.',
  },
  {
    question: 'Welche Zahlungsmethoden akzeptieren Sie?',
    answer: 'Wir akzeptieren Barzahlung, EC-Karte und Überweisung. Die Bezahlung erfolgt nach der Aufbereitung bei der Fahrzeugübergabe.',
  },
  {
    question: 'Kann ich während der Aufbereitung zuschauen?',
    answer: 'Selbstverständlich! Du bist jederzeit willkommen, uns bei der Arbeit über die Schulter zu schauen. Alternativ kannst du dein Fahrzeug auch einfach abgeben und wir melden uns, wenn es fertig ist.',
  },
  {
    question: 'Gibt es Rabatte für Stammkunden?',
    answer: 'Ja, wir bieten für wiederkehrende Kunden attraktive Konditionen an. Sprich uns einfach darauf an.',
  },
] as const;

// ── Gallery Items ───────────────────────────
export const beforeAfterGallery = [
  {
    title: 'Fußraum- & Mattenreinigung',
    description: 'Gründliche Entfernung von festsitzendem Schmutz, Sand und Laub für einen gepflegten Einstiegsbereich.',
    beforeSrc: '/images/fussraum-reinigung-vorher.webp',
    afterSrc: '/images/fussraum-reinigung-nachher.webp',
  },
  {
    title: 'Intensive Cockpit-Pflege',
    description: 'Detailgetreue Reinigung von Pedalerie, Verkleidungen und Böden, um das Neuwagen-Gefühl zurückzuholen.',
    beforeSrc: '/images/cockpit-pflege-vorher.webp',
    afterSrc: '/images/cockpit-pflege-nachher.webp',
  },
  {
    title: 'Tiefenreinigung (Rückbank & Fußraum)',
    description: 'Restlose Beseitigung von Verschmutzungen im hinteren Fußraum durch professionelle Sauger und spezielle Bürsten.',
    beforeSrc: '/images/rueckbank-fussraum-vorher.webp',
    afterSrc: '/images/rueckbank-fussraum-nachher.webp',
  },
  {
    title: 'Polsterreinigung & Fleckenentfernung',
    description: 'Sprühextraktion löst selbst hartnäckige Ränder und tiefsitzenden Schmutz aus den Stoffsitzen.',
    beforeSrc: '/images/polsterreinigung-fleckenentfernung-vorher.webp',
    afterSrc: '/images/polsterreinigung-fleckenentfernung-nachher.webp',
  },
] as const;

export const galleryItems = [
  { src: '/images/audi-rs3-quattro-aufbereitung-halle-nettelkofen-frontal.webp', alt: 'Audi RS3 Quattro Frontalansicht in der Aufbereitungshalle Steinegger Nettelkofen bei Grafing', caption: 'Willkommen in unserer Halle', span: 'wide' as const },
  { src: '/images/audi-rs3-fahrzeugaufbereitung-halle-nettelkofen-frontal-2.webp', alt: 'Audi RS3 Frontalansicht bei professioneller Fahrzeugaufbereitung – Steinegger Halle Nettelkofen', caption: 'Perfektion aus jedem Blickwinkel', span: 'tall' as const },
  { src: '/images/audi-rs3-sportback-detailing-werkstatt-grafing.webp', alt: 'Audi RS3 Sportback mit schwarzen Felgen im Detailing-Atelier Steinegger Grafing', caption: 'Bereit für die Veredelung', span: 'wide' as const },
] as const;

// ── Legal Placeholder ───────────────────────
export const LEGAL = {
  ownerName: 'Kilian Steinegger',
  companyName: 'Steinegger Fahrzeugaufbereitung',
  street: 'Nettelkofen 21a',
  zip: '85567',
  city: 'Grafing bei München',
  phone: SITE.phone,
  email: SITE.email,
  taxId: '[STEUERNUMMER / UST-ID]', // ⚠️ Platzhalter — vor Go-Live ersetzen
  registryCourt: '[REGISTERGERICHT]', // ⚠️ Platzhalter — falls Gewerbeanmeldung
  registryNumber: '[HANDELSREGISTERNUMMER]', // ⚠️ Platzhalter — falls vorhanden
} as const;


/* ── Gutscheine ─────────────────────────────── */
export const GIFT_VOUCHER = {
  delivery: 'Als PDF per Mail oder WhatsApp',
  deliveryLong: 'Du bekommst den Gutschein als PDF per Mail oder WhatsApp – zum Ausdrucken oder direkt Weiterleiten.',
  priceNote: 'Die Preise gelten für Kleinwagen. Bei größeren Fahrzeugen stimmen wir den Gutschein kurz mit dir ab.',
} as const;

/** WhatsApp link with a prefilled voucher request (optionally for a specific package). */
export function voucherWhatsAppUrl(packageName?: string): string {
  const text = packageName
    ? `Hallo! Ich möchte gerne einen Gutschein für das Paket „${packageName}" verschenken.`
    : 'Hallo! Ich möchte gerne einen Gutschein verschenken.';
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** mailto link with a prefilled voucher request. */
export function voucherMailUrl(packageName?: string): string {
  const subject = packageName ? `Gutschein-Anfrage: ${packageName}` : 'Gutschein-Anfrage';
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Christmas campaign window (every year, Europe/Berlin): 20 Nov – 26 Dec.
 * The homepage revalidates hourly, so the hero switches back automatically.
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', month: '2-digit', day: '2-digit' })
    .formatToParts(now);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return (month === 11 && day >= 20) || (month === 12 && day <= 26);
}
