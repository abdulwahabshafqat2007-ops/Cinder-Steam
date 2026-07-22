export default function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: "Cinder & Steam",
    address: {
      "@type": "PostalAddress",
      streetAddress: "418 Elm Street",
      addressLocality: "Riverside",
      addressRegion: "CA",
      postalCode: "92501",
      addressCountry: "US",
    },
    telephone: "+1-951-555-0148",
    servesCuisine: "Coffee",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:30",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "07:00",
        closes: "15:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
