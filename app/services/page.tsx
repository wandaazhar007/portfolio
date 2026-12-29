import type { Metadata } from "next";
import { baseOpenGraph } from "../lib/seo";
import Services from "../components/services/Services";
import { SERVICES } from "../components/services/servicesData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://wandaazhar.vercel.app";

export const metadata: Metadata = {
  title: "Web Design, SEO & Google Ads in Twin Falls, Idaho",
  description:
    "Wanda Azhar helps Magic Valley businesses get found and get calls: website design and care, local SEO, Google Ads, and Google Business Profile management. Based in Twin Falls.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    ...baseOpenGraph,
    title: "Web Design, SEO & Google Ads in Twin Falls | Wanda Azhar",
    description:
      "Website design and care, local SEO, Google Ads, and Google Business Profile management for Magic Valley businesses.",
    url: "/services",
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": SERVICES.map((service) => ({
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services`,
    areaServed: {
      "@type": "Place",
      name: "Magic Valley, Idaho",
    },
    provider: {
      "@type": "Person",
      name: "Wanda Azhar",
      url: siteUrl,
      telephone: "+1-646-467-1926",
      email: "wandaazhar@gmail.com",
    },
  })),
};

const ServicesPage = () => {
  return (
    <>
      <Services />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
    </>
  );
};

export default ServicesPage;
