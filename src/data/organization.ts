// Single source of truth for company details used in structured data.
// Keep these in sync with the footer and contact page.
export const SITE_URL = "https://fantasyappdevelopment.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const organization = {
  name: "Fantasy App Development",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/fantasy-logo.webp`,
  email: "info@fantasyappdevelopment.com",
  telephone: "+91-9571999427",
  employees: 35,
  description:
    "Fantasy App Development is a fantasy sports app development company in Jaipur, India. It builds custom and white-label fantasy sports apps for Android, iOS, and web and has worked with more than 400 clients in the US, UK, UAE, Australia, India and other countries, covering cricket, football, basketball, hockey, baseball, and kabaddi.",
  address: {
    streetAddress: "RV Tower, Plot No-18-A, Nityanand Nagar, Khatipura",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302021",
    addressCountry: "IN",
  },
  geo: { latitude: 26.902983, longitude: 75.752905 },
  // Add only real, owned profile URLs here (LinkedIn, Clutch, GoodFirms, YouTube...).
  sameAs: [] as string[],
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: organization.name,
      legalName: organization.name,
      url: organization.url,
      logo: {
        "@type": "ImageObject",
        url: organization.logo,
      },
      image: organization.logo,
      description: organization.description,
      email: organization.email,
      telephone: organization.telephone,
      priceRange: "$$",
      numberOfEmployees: {
        "@type": "QuantitativeValue",
        value: organization.employees,
      },
      address: { "@type": "PostalAddress", ...organization.address },
      geo: { "@type": "GeoCoordinates", ...organization.geo },
      areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "India" },
    ],
      knowsLanguage: ["en", "hi"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: organization.telephone,
        email: organization.email,
        availableLanguage: ["English", "Hindi"],
      },
      knowsAbout: [
        "Fantasy sports app development",
        "White-label fantasy sports software",
        "Fantasy cricket app development",
        "Fantasy football app development",
        "Fantasy basketball app development",
        "Fantasy hockey app development",
        "Fantasy baseball app development",
        "Fantasy kabaddi app development",
        "Live sports data API integration",
      ],
      ...(organization.sameAs.length ? { sameAs: organization.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: organization.url,
      name: organization.name,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

// Service schema for a sport page, linked to the organization above.
export function serviceJsonLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    url: `${SITE_URL}${path}`,
    name,
    serviceType: name,
    description,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "India" },
    ],
  };
}
