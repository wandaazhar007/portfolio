'use client';
import './faqComponent.scss';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FAQ_GROUPS } from './faqData';

const FaqComponent: React.FC = () => {
  return (
    <section className="faq">
      <div className="wrapContainer">
        <div className="box-container">
          <div className="header">
            <motion.h1
              initial={{ opacity: 0, scale: 1, y: -100 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Frequently Asked Questions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, scale: 1, y: 100 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              What local business owners usually want to know before we work together.
            </motion.p>

            <div className="boxHeaderContainer">
              <motion.div
                initial={{ opacity: 0, scale: 1, x: -100 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="boxHeader boxHeader1"
              >
                Pricing, Google Ads, SEO, and how I work.
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 1, x: 100 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="boxHeader boxHeader2"
              >
                Don&apos;t see your question? Call or email me and you&apos;ll get
                a straight answer, even if it&apos;s that you don&apos;t need me yet.
              </motion.div>
            </div>
          </div>

          {FAQ_GROUPS.map((group) => (
            <div className="box" key={group[0].id}>
              <ul className="accordion">
                {group.map((item) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <input type="radio" name="accordion" id={item.id} />
                    <label htmlFor={item.id}>{item.question}</label>

                    <div className="content">
                      <div className="answer">
                        <p>{item.answer}</p>
                        {item.links && (
                          <div className="answerLinks">
                            {item.links.map((link) => (
                              <Link key={link.href} href={link.href}>
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqComponent;
