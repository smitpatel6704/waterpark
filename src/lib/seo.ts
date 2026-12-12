export const SITE_URL = "https://aquatown.in";
export const SITE_NAME = "Aqua Town";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const LOGO_IMAGE_URL = `${SITE_URL}/icon-512.png`;

export const PARK_LOCATION = {
  streetAddress: "Y Junction, Narmada Canal, Karan Nagar",
  locality: "Karan Nagar, Kadi–Kalol",
  region: "Gujarat",
  postalCode: "382725",
  country: "IN",
  latitude: 23.257472,
  longitude: 72.373778,
  mapsUrl:
    "https://www.google.com/maps?q=23%C2%B015%2726.9%22N+72%C2%B022%2725.6%22E",
  telephone: "+91 63559 18057",
  telephoneHref: "tel:+916355918057",
  email: "info@aquatown.in",
  launchDateIso: "2027-03-15T09:00:00+05:30",
  launchDateDisplay: "15 March 2027",
} as const;

export const SEO_META = {
  title: "Aqua Town — India's First Inflatable Water Adventure Park | Gujarat",
  description:
    "Aqua Town is India's first inflatable water adventure park at Narmada Canal, Karan Nagar (Kalol–Kadi), near Ahmedabad, Gujarat. Launching 15 March 2027.",
  keywords: [
    "Aqua Town",
    "Aquatown",
    "Aqua Town Water Park",
    "Aquatown Gujarat",
    "India's first inflatable water park",
    "inflatable water adventure park India",
    "water park in Gujarat",
    "water park near Ahmedabad",
    "water park near Gandhinagar",
    "water park in Kalol",
    "water park in Kadi",
    "Narmada Canal Karan Nagar water park",
    "family water park Gujarat",
    "weekend getaway near Ahmedabad",
    "water adventure activities India",
    "kids splash zone Gujarat",
  ].join(", "),
  ogImageAlt:
    "Aqua Town — India's First Inflatable Water Adventure Park at Narmada Canal, Gujarat",
  twitterHandle: "@aquatownin",
} as const;

export const SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["Aquatown", "Aquatown Water Park"],
      description: SEO_META.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#park` },
    },
    {
      "@type": ["AmusementPark", "TouristAttraction"],
      "@id": `${SITE_URL}/#park`,
      name: "Aqua Town — India's First Inflatable Water Adventure Park",
      alternateName: ["Aquatown", "Aquatown Water Park Gujarat"],
      description: SEO_META.description,
      url: SITE_URL,
      logo: LOGO_IMAGE_URL,
      image: [OG_IMAGE_URL],
      telephone: "+916355918057",
      email: PARK_LOCATION.email,
      hasMap: PARK_LOCATION.mapsUrl,
      isAccessibleForFree: false,
      address: {
        "@type": "PostalAddress",
        streetAddress: PARK_LOCATION.streetAddress,
        addressLocality: PARK_LOCATION.locality,
        addressRegion: PARK_LOCATION.region,
        postalCode: PARK_LOCATION.postalCode,
        addressCountry: PARK_LOCATION.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: PARK_LOCATION.latitude,
        longitude: PARK_LOCATION.longitude,
      },
      areaServed: [
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Gandhinagar" },
        { "@type": "City", name: "Kalol" },
        { "@type": "City", name: "Kadi" },
        { "@type": "State", name: "Gujarat" },
      ],
      sameAs: [
        "https://www.instagram.com/aquatownindia",
        "https://www.facebook.com/aquatownin",
      ],
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Giant Floating Inflatable Obstacle Course",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Inflatable Water Slides",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Kids Splash Zone",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Narmada Canal Waterfront Destination",
          value: true,
        },
      ],
    },
    {
      "@type": "Event",
      "@id": `${SITE_URL}/#launch`,
      name: "Aqua Town Grand Launch — India's First Inflatable Water Park",
      description:
        "Grand opening of Aqua Town, India's first inflatable water adventure park at Narmada Canal, Karan Nagar, Gujarat.",
      startDate: PARK_LOCATION.launchDateIso,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      image: [OG_IMAGE_URL],
      location: { "@id": `${SITE_URL}/#park` },
      organizer: { "@id": `${SITE_URL}/#park` },
    },
  ],
};
