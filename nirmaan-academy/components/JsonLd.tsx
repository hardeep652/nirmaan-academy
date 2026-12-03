const siteUrl = "https://www.nirmaanacademy.in";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${siteUrl}/#organization`,
      name: "Nirmaan Academy",
      url: siteUrl,
      logo: `${siteUrl}/nirmaan-logo.png`,
      image: `${siteUrl}/nirmaan-logo.png`,
      description: "DDCET coaching and engineering classes in Ahmedabad, Gujarat.",
      telephone: ["+917043412251", "+919106558028"],
      email: "nirmaanacademy7@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "21, 3rd Floor, Shree Ratna Complex, Opp. Krishna Nagar Society, Near Akhbar Nagar Circle",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "380013",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.facebook.com/nirmaanacademy7",
        "https://www.instagram.com/nirmaanacademy/",
        "https://www.linkedin.com/company/nirmaan-academy-ahmedabad/posts/?feedView=all",
        "https://www.youtube.com/@NIRMAANACADEMY/featured",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Nirmaan Academy",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
