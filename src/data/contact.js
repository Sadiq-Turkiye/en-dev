// Contact details and form options — single source of truth for the site.

export const CONTACT = {
  phone: "+90 537 349 36 95",
  phoneHref: "tel:+905373493695",
  email: "M.abuali@en-dev.co",
  whatsappHref: "https://wa.me/905373493695",
  linkedin: "https://www.linkedin.com/company/en-dev-platform",
  city: "Arnavutköy, İstanbul, Türkiye",
  coords: "41°11'07.1\" N · 28°44'26.5\" E",
  // Google Maps embed (no API key required).
  mapEmbed: "https://maps.google.com/maps?q=41.185306,28.740694&z=16&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=41.185306,28.740694",
};

// Offices shown on the About page.
export const OFFICES = [
  {
    title: "Istanbul office",
    lines: ["Arnavutköy, İstanbul", "Türkiye"],
    mapLink: "https://www.google.com/maps/search/?api=1&query=41.185306,28.740694",
  },
  {
    label: "Coming soon",
    title: "Zurich office",
    lines: ["Zurich", "Switzerland"],
    soon: true,
  },
];

export const PERSONAS = [
  { value: "investor", label: "Investor", hint: "Explore opportunities", reason: "Investment opportunity" },
  { value: "owner", label: "Project owner", hint: "Develop a project", reason: "New project" },
  { value: "partner", label: "Partner", hint: "Work together", reason: "Partnership" },
  { value: "other", label: "Other", hint: "General question", reason: null },
];

export const REASONS = ["Investment opportunity", "Tender", "New project", "Partnership", "Technical support"];

export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About Us" },
  { to: "/portfolio", label: "Our Portfolio" },
  { to: "/contact", label: "Contact Us" },
];
