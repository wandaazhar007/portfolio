//app/faq/page.tsx
import FaqComponent from '../components/faqComponent/FaqComponent';
import { FAQ_GROUPS } from '../components/faqComponent/faqData';
import { Metadata } from 'next';
import { baseOpenGraph } from '../lib/seo';

export const metadata: Metadata = {
  title: 'Web Design & Google Ads FAQ in Twin Falls, Idaho',
  description:
    'Answers for Magic Valley business owners about website pricing, SEO timelines, Google Ads budgets, and Google Business Profile management in Twin Falls, Idaho.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    ...baseOpenGraph,
    title: 'Web Design & Google Ads FAQ | Wanda Azhar',
    description:
      'Straight answers about website pricing, SEO, Google Ads, and Google Business Profile management for Magic Valley businesses.',
    url: '/faq',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flat().map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const FaqPage: React.FC = () => {
  return (
    <>
      <FaqComponent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}

export default FaqPage;
