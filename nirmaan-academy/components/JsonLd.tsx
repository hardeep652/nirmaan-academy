const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nirmaanacademy.com";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Nirmaan Academy",
  url: siteUrl,
  logo: `${siteUrl}/nirmaan-logo.png`,
  description:
    "Nirmaan Academy offers expert DDCET coaching, degree engineering, and diploma engineering classes in Ahmedabad.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  telephone: "+91-9979888886",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    ratingCount: "247",
    reviewCount: "247",
  },
};

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "DDCET Coaching Program",
  description:
    "Expert DDCET coaching for diploma to degree engineering entrance exam. Comprehensive study material, experienced faculty, and proven track record of top rankers.",
  provider: {
    "@type": "EducationalOrganization",
    name: "Nirmaan Academy",
    url: siteUrl,
  },
  educationalCredentialAwarded: "Engineering Admission",
  offers: {
    "@type": "Offer",
    category: "Paid",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nirmaan Academy",
  url: siteUrl,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is DDCET?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DDCET (Diploma to Degree Common Entrance Test) is a Gujarat state-level entrance exam for diploma holders seeking admission to second-year degree engineering (B.E./B.Tech) programs.",
      },
    },
    {
      "@type": "Question",
      name: "What courses does Nirmaan Academy offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nirmaan Academy offers DDCET coaching, degree engineering tuition, and diploma engineering classes in Ahmedabad for aspiring engineers.",
      },
    },
    {
      "@type": "Question",
      name: "How many students has Nirmaan Academy trained?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nirmaan Academy has trained over 2500 students with more than 180 top rankers and a proven success record.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Nirmaan Academy located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nirmaan Academy is located in Ahmedabad, Gujarat, and offers both in-person and online coaching for engineering aspirants.",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Courses",
      item: `${siteUrl}/courses`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Admissions",
      item: `${siteUrl}/admissions`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "About Us",
      item: `${siteUrl}/about`,
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Contact",
      item: `${siteUrl}/contact`,
    },
  ],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: "Nirmaan Academy",
  url: siteUrl,
  logo: `${siteUrl}/nirmaan-logo.png`,
  image: `${siteUrl}/nirmaan-logo.png`,
  description:
    "Nirmaan Academy offers expert DDCET coaching, degree engineering, and diploma engineering classes in Ahmedabad.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Ahmedabad",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380001",
    addressCountry: "IN",
  },
  telephone: "+91-9979888886",
  email: "info@nirmaanacademy.com",
  priceRange: "₹",
  openingHours: ["Mo-Su 07:00-21:00"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    ratingCount: "247",
    reviewCount: "247",
  },
};

export default function JsonLd() {
  const jsonLdArray = [organizationJsonLd, courseJsonLd, websiteJsonLd, localBusinessJsonLd, faqJsonLd, breadcrumbJsonLd];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLdArray)
          .replace(/</g, "\\u003c"),
      }}
    />
  );
}
