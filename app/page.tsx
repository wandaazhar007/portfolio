import type { Metadata } from "next";
import { baseOpenGraph } from "./lib/seo";
import Accomplishments from "./components/accomplishments/Accomplishments";
import Biodata from "./components/biodata/Biodata";
import Certifications from "./components/certifications/Certifications";
import Experiences from "./components/experiences/Experiences";
import Headline from "./components/headline/Headline";
import HeadlineTwo from "./components/headlineTwo/HeadlineTwo";

export const metadata: Metadata = {
  title: {
    absolute: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
  },
  description:
    "Wanda Azhar is a web designer and Google Ads specialist in Twin Falls, Idaho, helping Magic Valley businesses with websites, SEO, and Google Business Profile.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...baseOpenGraph,
    title: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
    description:
      "Websites, SEO, Google Ads, and Google Business Profile management for Magic Valley businesses, by Wanda Azhar in Twin Falls, Idaho.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wanda Azhar | Web Designer & Google Ads Specialist in Twin Falls, Idaho",
    description:
      "Websites, SEO, Google Ads, and Google Business Profile management for Magic Valley businesses, by Wanda Azhar in Twin Falls, Idaho.",
  },
};

export default function Home() {
  return (
    <section className="home">
      <div className="wrapContainer">
        <div className="sectionContainer">
          <Headline />
          <Experiences />
          <Accomplishments />
          <HeadlineTwo />
          <Certifications />
          <Biodata />
        </div>
      </div>
    </section>
  );
}