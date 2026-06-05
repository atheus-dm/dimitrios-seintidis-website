export const SITE = {
  name: "Dimitrios Seintidis",
  tagline: "Trockenbau und Türmontage",
  description:
    "Premium Trockenbau, Türmontage, Innenausbau und Renovierung in Hamburg. Präzise Handwerkskunst für Wohn- und Gewerbeprojekte.",
  url: "https://dimitrios-seintidis.de",
  email: "ds.innenausbau@hotmail.com",
  phone: "017641752086",
  phoneFormatted: "+49 176 41752086",
  address: {
    street: "Bornheide 79",
    city: "Hamburg",
    zip: "22549",
    country: "Deutschland",
    full: "Bornheide 79, 22549 Hamburg",
  },
  locale: "de-DE",
} as const;

export const NAV_LINKS = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#projekte", label: "Projekte" },
  { href: "#referenzen", label: "Referenzen" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    id: "trockenbau",
    title: "Trockenbau",
    description:
      "Präzise Gipskartonwände, abgehängte Decken und Schallschutzlösungen — sauber geplant, millimetergenau umgesetzt.",
    icon: "Layers",
    features: ["Trennwände", "Deckenabhängungen", "Brandschutz", "Schallschutz"],
  },
  {
    id: "tuermontage",
    title: "Türmontage",
    description:
      "Fachgerechte Montage von Innen- und Zimmertüren mit perfekter Passung, Dichtung und hochwertiger Beschlagtechnik.",
    icon: "DoorOpen",
    features: ["Innentüren", "Zargenmontage", "Schallschutztüren", "Beschläge"],
  },
  {
    id: "innenausbau",
    title: "Innenausbau",
    description:
      "Ganzheitlicher Innenausbau von der Rohbauphase bis zur fertigen Oberfläche — koordiniert, terminsicher, hochwertig.",
    icon: "Hammer",
    features: ["Raumgestaltung", "Oberflächen", "Einbauten", "Detailarbeit"],
  },
  {
    id: "renovierung",
    title: "Renovierung",
    description:
      "Komplette Renovierungen mit Fokus auf Qualität und Minimalbelastung — strukturiert, transparent, zuverlässig.",
    icon: "Paintbrush",
    features: ["Altbausanierung", "Modernisierung", "Umbauten", "Ausbesserungen"],
  },
] as const;

export const GALLERY_PROJECTS = [
  {
    id: 1,
    title: "Penthouse Hamburg-Eppendorf",
    category: "Trockenbau",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  },
  {
    id: 2,
    title: "Büroausbau HafenCity",
    category: "Innenausbau",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  },
  {
    id: 3,
    title: "Altbauwohnung Ottensen",
    category: "Renovierung",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  },
  {
    id: 4,
    title: "Praxisräume Winterhude",
    category: "Türmontage",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa4226a?w=1200&q=80",
  },
  {
    id: 5,
    title: "Townhouse Blankenese",
    category: "Innenausbau",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
  },
  {
    id: 6,
    title: "Loft Altona",
    category: "Trockenbau",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
  },
] as const;

export const BEFORE_AFTER = [
  {
    id: 1,
    title: "Wohnzimmer Renovierung",
    location: "Hamburg-Ottensen",
    before:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80",
  },
  {
    id: 2,
    title: "Bürotrennwände",
    location: "Hamburg-HafenCity",
    before:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Thomas M.",
    role: "Eigentümer, Hamburg-Eppendorf",
    text: "Außergewöhnliche Präzision bei der Trockenbauarbeit. Termine wurden eingehalten, die Baustelle war stets sauber. Absolut empfehlenswert.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sandra K.",
    role: "Architektin, Hamburg",
    text: "Zusammenarbeit auf höchstem Niveau. Dimitrios versteht technische Details und liefert Ergebnisse, die unsere Entwürfe perfekt umsetzen.",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael R.",
    role: "Geschäftsführer, HafenCity",
    text: "Unser Büroumbau wurde termingerecht und ohne Komplikationen abgeschlossen. Professionelle Kommunikation von Anfang bis Ende.",
    rating: 5,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "In welchem Gebiet sind Sie tätig?",
    answer:
      "Wir sind primär in Hamburg und dem Umland tätig — von Blankenese über Eppendorf bis HafenCity. Für größere Projekte sind auch weitere Regionen möglich.",
  },
  {
    question: "Wie läuft eine Anfrage ab?",
    answer:
      "Sie kontaktieren uns per Formular, E-Mail oder Telefon. Wir besprechen Ihr Projekt, führen bei Bedarf eine Besichtigung durch und erstellen ein transparentes Angebot.",
  },
  {
    question: "Bieten Sie Festpreise an?",
    answer:
      "Ja, nach detaillierter Projektaufnahme erstellen wir verbindliche Festpreisangebote. Änderungswünsche werden vor Umsetzung klar kommuniziert und kalkuliert.",
  },
  {
    question: "Wie lange dauert ein typisches Trockenbauprojekt?",
    answer:
      "Das hängt vom Umfang ab. Ein Standardraum (ca. 20 m²) ist oft in 2–4 Tagen fertig. Größere Projekte planen wir mit einem detaillierten Zeitplan.",
  },
  {
    question: "Arbeiten Sie auch mit Architekten zusammen?",
    answer:
      "Selbstverständlich. Wir koordinieren uns regelmäßig mit Planern, Architekten und anderen Gewerken für einen reibungslosen Projektverlauf.",
  },
  {
    question: "Sind Sie versichert?",
    answer:
      "Ja, wir verfügen über eine vollständige Betriebshaftpflichtversicherung. Details können auf Anfrage mitgeteilt werden.",
  },
] as const;
