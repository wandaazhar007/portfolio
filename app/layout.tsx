import "./styles/globals.scss";
import type { Metadata } from "next";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import SearchBlogProvider from "./context/SearchBlogContext";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://wandaazhar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
    template: "%s | Wanda Azhar",
  },
  description:
    "Wanda Azhar is a web designer and Google Ads specialist in Twin Falls, Idaho, helping Magic Valley businesses with websites, SEO, and Google Business Profile.",
  keywords: [
    "Google Ads Specialist in Twin Falls, Idaho",
    "Google Business Profile management in Magic Valley",
    "Web Designer in Twin Falls, Idaho",
    "Web Developer in Twin Falls, Idaho, United States",
    "AI-assisted web development",
    "Programmer in Twin Falls, Idaho",
    "DevOps in Twin Falls, Idaho",
    "Wanda Azhar portfolio",
    "Full Stack Web Developer Twin Falls",
    "Frontend Developer Twin Falls",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
    description:
      "Websites, SEO, Google Ads, and Google Business Profile management for Magic Valley businesses, by Wanda Azhar in Twin Falls, Idaho.",
    url: siteUrl,
    siteName: "Wanda Azhar Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
    description:
      "Websites, SEO, Google Ads, and Google Business Profile management for Magic Valley businesses, by Wanda Azhar in Twin Falls, Idaho.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Wanda Azhar",
  url: siteUrl,
  image: `${siteUrl}/wanda-azhar.jpg`,
  jobTitle: "Web Designer & Google Ads Specialist",
  description:
    "Web designer and Google Ads specialist in Twin Falls, Idaho, helping Magic Valley businesses with websites, SEO, and Google Business Profile.",
  knowsAbout: [
    "Google Ads",
    "Google Business Profile",
    "WordPress",
    "Web Design",
    "PHP",
    "Laravel",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Technical SEO",
    "AI-assisted development",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Twin Falls",
    addressRegion: "Idaho",
    addressCountry: "US",
  },
  sameAs: [
    "https://github.com/wandaazhar007/",
    "https://www.linkedin.com/in/wanda-azhar/",
    "https://instagram.com/wanda_azharr/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Wanda Azhar Portfolio",
  url: siteUrl,
  description:
    "Portfolio website of Wanda Azhar, featuring web development projects, experience, and technical blog resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SearchBlogProvider>
          <Navbar />
          {children}
          <Footer />
        </SearchBlogProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </body>
    </html>
  );
}