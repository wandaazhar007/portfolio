export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  links?: { href: string; label: string }[];
};

export const FAQ_GROUPS: FaqItem[][] = [
  [
    {
      id: "services",
      question: "What can you help my business with?",
      answer:
        "Four things: designing and looking after your website, SEO, Google Ads, and managing your Google Business Profile. You can hire me for one of them or have me handle all four.",
      links: [{ href: "/services", label: "See my services" }],
    },
    {
      id: "pricing",
      question: "How much does it cost?",
      answer:
        "It depends on what you need. A simple website costs less than a large one, and ongoing work like SEO or Google Ads depends on how much there is to manage. Tell me your goals and budget, and I'll give you the scope and price in writing before any work starts.",
    },
    {
      id: "google-ads",
      question: "How do Google Ads work, and what should I spend?",
      answer:
        "Your ad appears when someone nearby searches for what you offer, and you usually pay only when they click. The right budget depends on your industry, since some clicks cost much more than others. What you spend on ads is separate from my management fee. I set up call and form tracking so you can see what your money brings in.",
    },
    {
      id: "business-profile",
      question: "What does Google Business Profile management include?",
      answer:
        "Your profile is the listing people see on Google Search and Maps. I keep your categories, services, hours, and photos accurate, publish regular posts, and help you reply to reviews.",
    },
  ],
  [
    {
      id: "seo-timeline",
      question: "How long does SEO take?",
      answer:
        "Usually several months, depending on your competition and the state of your website today. Google Ads can bring in visitors much sooner, so some businesses start with ads while SEO builds. Nobody can honestly guarantee the number one spot on Google, and I won't promise it.",
    },
    {
      id: "existing-website",
      question: "I already have a website. Can you work with it?",
      answer:
        "Yes. I'll look at it first and tell you whether it needs a few fixes or a rebuild. I work with WordPress and custom-coded sites.",
    },
    {
      id: "service-area",
      question: "Which areas do you serve?",
      answer:
        "I live in Twin Falls and work with businesses across the Magic Valley, including Jerome, Kimberly, Buhl, Filer, and Burley. I can also work remotely with businesses elsewhere.",
    },
  ],
  [
    {
      id: "results",
      question: "How will I know it's working?",
      answer:
        "We agree on what to measure before we start, such as calls, form submissions, or search rankings. Then I report on those numbers in plain English.",
    },
    {
      id: "examples",
      question: "Can I see examples of your work?",
      answer:
        "Yes. A recent local project is twinfallsroofers.com, a website for a Twin Falls roofing company.",
      links: [{ href: "/my-works", label: "See more projects" }],
    },
    {
      id: "ai-tools",
      question: "Do you use AI tools?",
      answer:
        "Yes, tools like Claude Code and ChatGPT help me work faster. I make the decisions and personally review everything before it goes live.",
    },
    {
      id: "get-started",
      question: "How do I get started?",
      answer:
        "Call or email me with what your business does, which towns you serve, and what you want more of. We'll go from there.",
      links: [
        { href: "tel:+16464671926", label: "Call (646) 467-1926" },
        { href: "mailto:wandaazhar@gmail.com", label: "wandaazhar@gmail.com" },
      ],
    },
  ],
];
