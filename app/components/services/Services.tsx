import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faCheck, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { SERVICES, WORKING_STYLE } from "./servicesData";
import styles from "./services.module.scss";

const PHONE_HREF = "tel:+16464671926";
const EMAIL_HREF = "mailto:wandaazhar@gmail.com?subject=Website%20and%20marketing%20inquiry";

const ContactButtons = () => (
  <div className={styles.actions}>
    <a href={PHONE_HREF} className={styles.primaryButton}>
      <FontAwesomeIcon icon={faPhone} className={styles.icon} />
      Call (646) 467-1926
    </a>
    <a href={EMAIL_HREF} className={styles.secondaryButton}>
      <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />
      Email me
    </a>
  </div>
);

const Services = () => {
  return (
    <main className={styles.services}>
      <div className="wrapContainer">
        <section className={styles.intro}>
          <h1>Websites and Google marketing for Magic Valley businesses</h1>
          <div className={styles.introText}>
            <p>
              I&apos;m Wanda Azhar, a web designer in Twin Falls. I build your website, then help
              local customers find it through SEO, Google Ads, and your Google Business Profile.
            </p>
            <ContactButtons />
          </div>
        </section>

        <section className={styles.section}>
          <h2>What I can do for you</h2>
          <div className={styles.serviceGrid}>
            {SERVICES.map((service) => (
              <article key={service.title} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.includes.map((item) => (
                    <li key={item}>
                      <FontAwesomeIcon icon={faCheck} className={styles.icon} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.project}`}>
          <div className={styles.projectImage}>
            <Image
              src="/services/twinfallsroofers.jpg"
              alt="Homepage of twinfallsroofers.com, the Canyon Construction Services website"
              width={1440}
              height={900}
              sizes="(max-width: 768px) 90vw, 50vw"
            />
          </div>
          <div className={styles.projectText}>
            <h2>Recent local work: Canyon Construction Services</h2>
            <p>
              A website for a Twin Falls roofing company, built around how homeowners search for a
              roofer and how they get in touch.
            </p>
            <ul>
              <li>Separate pages for six services, from roof repair to commercial roofing</li>
              <li>Pages for nine nearby communities, including Jerome, Burley, and Buhl</li>
              <li>Phone number and free estimate button at the top of the page</li>
            </ul>
            <a href="https://twinfallsroofers.com" target="_blank" rel="noopener noreferrer">
              Visit twinfallsroofers.com
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className={styles.icon} />
            </a>
            <Link href="/my-works">See more projects</Link>
          </div>
        </section>

        <section className={styles.section}>
          <h2>What working with me is like</h2>
          <dl className={styles.workingStyle}>
            {WORKING_STYLE.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.contact}>
          <div>
            <h2>Tell me about your business</h2>
            <p>Let me know what you do, which towns you serve, and what you want more of.</p>
          </div>
          <ContactButtons />
        </section>
      </div>
    </main>
  );
};

export default Services;
