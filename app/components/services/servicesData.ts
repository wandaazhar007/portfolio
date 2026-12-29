export type ServiceItem = {
  title: string;
  description: string;
  includes: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Website design and care",
    description:
      "A fast, mobile-friendly website that makes it easy to call you, built in WordPress or custom code. After launch I can keep it updated, secure, and running well.",
    includes: ["New sites and redesigns", "Content updates and maintenance", "Speed and mobile optimization"],
  },
  {
    title: "Search engine optimization (SEO)",
    description:
      "I set up your site so Google understands what you do and where you do it, with pages for the services and towns your customers actually search for.",
    includes: ["Service and location pages", "Technical SEO fixes", "Search Console tracking"],
  },
  {
    title: "Google Ads and SEM",
    description:
      "Search campaigns aimed at people in your area who are ready to buy, with tracking so you can see which clicks turn into calls and form submissions.",
    includes: ["Campaign setup and keywords", "Call and form tracking", "Ongoing budget and bid adjustments"],
  },
  {
    title: "Google Business Profile management",
    description:
      "Your profile is often the first thing a local customer sees. I keep it complete, accurate, and active so you show up well on Search and Maps.",
    includes: ["Categories, services, and hours", "Photos and regular posts", "Review replies"],
  },
];

export const WORKING_STYLE = [
  {
    title: "You talk to me directly",
    text: "I plan the work, do the work, and answer your calls and emails.",
  },
  {
    title: "Clear pricing up front",
    text: "You get the scope and the price in writing before anything starts.",
  },
  {
    title: "Results you can check",
    text: "We agree on what to measure, such as calls, form submissions, or rankings, and I report on it in plain English.",
  },
  {
    title: "Here for the long run",
    text: "I live in Twin Falls. I would rather look after a few local businesses for years than chase one-off projects.",
  },
];
