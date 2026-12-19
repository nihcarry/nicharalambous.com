/**
 * About: /about
 * Astra V3 Option B biography, businesses, exits, career, books and keynote CTA.
 */
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { personJsonLd } from "@/lib/metadata";
import { OUTPUT_PARADOX_PATH } from "@/lib/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nic Haralambous is a keynote speaker, entrepreneur, product builder and best-selling author. Four exits, three books and more than 20 years of building businesses.",
  alternates: { canonical: "https://www.nicharalambous.com/about" },
  openGraph: {
    type: "profile",
    title: "About Nic Haralambous",
    description:
      "Keynote speaker, entrepreneur, product builder and best-selling author. Four exits and three books.",
    url: "https://www.nicharalambous.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="v3 about-page">
      <JsonLd data={personJsonLd()} />

      <section className="about-section about-hero-band">
        <div className="wrap">
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>
                <span className="about-iam">I am</span>
                Nic&nbsp;Haralambous
              </h1>
              <p className="about-lead">
                I’m a keynote speaker, entrepreneur, product builder and best-selling author. I’ve
                been building businesses since I was 16. In more than 20 years and four exits, I’ve
                learnt as much from failure as from success.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="about-portrait"
              src="/slides/Nic_Speaker_Photo.jpg"
              alt="Nic Haralambous"
              width={480}
              height={500}
            />
          </div>
          <div className="about-stats">
            {KEY_STATS.map((stat) => (
              <a className="about-stat" key={stat.href} href={stat.href}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-story">
        <div className="wrap about-story-grid">
          <div className="about-story-copy">
            <p>
              I built my first website when I was 11 years old, my first business at 16, and a band
              that didn’t go as far as I wanted.
            </p>
            <p>
              My career has taken me from student journalism to mobile product management at
              Vodafone, to co-founding and selling Motribe to Mxit, launching a sock brand with
              R5,000 that grew into five retail stores, and eventually to keynote stages around the
              world, including SXSW, Standard Bank, Vodafone, Old Mutual and Nedbank.
            </p>
            <p>
              Through it all, I’ve learnt that above all else, culture creates change. My work today
              focuses on helping businesses build more curious, entrepreneurial cultures, whether
              through{" "}
              <a className="about-keynotes" href={OUTPUT_PARADOX_PATH}>
                keynotes
              </a>
              , coaching or building products.
            </p>
          </div>
          <blockquote className="about-quote">
            <p>
              “Plan in decades.
              <br />
              Think in years.
              <br />
              Work in months.
              <br />
              <span className="about-swipe">Live in days.”</span>
            </p>
            <cite>Nic Haralambous</cite>
          </blockquote>
        </div>
      </section>

      <section className="about-section about-businesses" id="businesses">
        <div className="wrap">
          <h2>What I&apos;m building now</h2>
          <div className="about-flagships">
            <a
              className="about-flagship"
              href="https://www.nobullship.co"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="about-flagship-stage">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/v3/building/nobullship.png" alt="No Bull Ship homepage" />
              </div>
              <div className="about-flagship-copy">
                <h3>
                  No Bull Ship <span aria-hidden="true">↗</span>
                </h3>
                <p>
                  An 8-week build sprint for experienced professionals. We cut scope ruthlessly, get
                  clear on what matters and ship something every week until your first real product
                  is live.
                </p>
              </div>
            </a>
            <a
              className="about-flagship"
              href="https://thelekkernetwork.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="about-flagship-stage about-flagship-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/v3/building/tln-logo.png" alt="The Lekker Network" />
              </div>
              <div className="about-flagship-copy">
                <h3>
                  The Lekker Network <span aria-hidden="true">↗</span>
                </h3>
                <p>
                  A private community where South African founders, operators and builders around the
                  world meet, share advice and help each other grow their businesses.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="about-section about-exits" id="exits">
        <div className="wrap">
          <div className="about-band-head">
            <h2>Four Business Exits</h2>
            <a className="about-btn" href="/building">
              See all 20 projects on /building <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-exit-grid">
            {EXITS.map((exit) => (
              <article className="about-exit" key={exit.name}>
                {exit.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={exit.image} alt={exit.alt} />
                ) : (
                  <div className="about-exit-initials" aria-hidden="true">
                    {exit.initials}
                  </div>
                )}
                <div className="about-exit-copy">
                  <h3>{exit.name}</h3>
                  <p>{exit.meta}</p>
                  <span className="about-exit-label">{exit.label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-career">
        <div className="wrap">
          <h2>Career</h2>
          <div className="about-career-grid">
            {CAREER_PILLARS.map((pillar) => (
              <article className="about-career-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                {pillar.items.map((item) => (
                  <div className="about-role" key={`${item.company}-${item.role}`}>
                    <b>{item.company}</b>
                    <span>{item.role}</span>
                    {item.dates ? <span>{item.dates}</span> : null}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-books-band" id="books">
        <div className="wrap">
          <div className="about-band-head">
            <h2>Books</h2>
            <a className="about-btn" href="/books">
              View all books <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-book-grid">
            {BOOKS.map((book) => (
              <article className="about-book" key={book.title}>
                <div className="about-book-stage">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={book.src} alt={book.alt} width={320} height={480} />
                </div>
                <div className="about-book-copy">
                  <h3>{book.title}</h3>
                  <p>{book.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section about-speaking" id="speaking">
        <div className="wrap about-speaking-inner">
          <h2>How to Future</h2>
          <p>I deliver 45-minute virtual keynotes for global and remote teams.</p>
          <div className="about-speaking-actions">
            <a className="about-btn" href="/contact">
              Enquire to book
            </a>
            <a className="about-btn about-btn-outline" href={OUTPUT_PARADOX_PATH}>
              See the keynote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

const KEY_STATS = [
  { value: "04", label: "Business Exits", href: "#exits" },
  { value: "03", label: "Books Published", href: "#books" },
  { value: "20+", label: "Years Building", href: "#businesses" },
  { value: "16+", label: "Years Speaking", href: "#speaking" },
];

const EXITS = [
  {
    name: "Nic Harry",
    image: "/v3/building/nicharry.png",
    alt: "Nic Harry",
    meta: "2012-2018 · CEO & Founder",
    label: "Sold",
  },
  {
    name: "Resolve Mobile",
    initials: "RM",
    meta: "2013-2014 · Director & Co-Founder",
    label: "Sold",
  },
  {
    name: "Motribe",
    initials: "M",
    meta: "2010-2012 · CEO & Co-Founder",
    label: "Sold to Mxit",
  },
  {
    name: "Nudjit",
    image: "/v3/building/nudjit.jpg",
    alt: "Nudjit",
    meta: "2008 · Founder",
    label: "Sold to Avusa Holdings",
  },
];

const CAREER_PILLARS = [
  {
    title: "The Speaker & Coach",
    items: [
      { company: "Professional Speaker", role: "Keynote Speaker", dates: "Jan 2010 - Present" },
      { company: "Business Coach & Consultant", role: "Coach", dates: "Mar 2019 - Dec 2022" },
      { company: "Story to Stage", role: "Speaker Coach", dates: "Nov 2020 - Dec 2022" },
    ],
  },
  {
    title: "The Product Builder",
    items: [
      { company: "Yoco", role: "Senior Product Manager" },
      { company: "Vodafone", role: "Product Manager: Social Networking", dates: "Jun 2009 - Jul 2010" },
    ],
  },
  {
    title: "The Writer",
    items: [
      { company: "Daily Maverick", role: "Columnist", dates: "Dec 2019 - Jan 2024" },
      { company: "Courier", role: "Columnist", dates: "Jun 2021 - May 2023" },
      { company: "Entrepreneur Magazine SA", role: "Columnist", dates: "2012 - 2015" },
      { company: "Mail & Guardian Online", role: "Mobile Manager", dates: "Apr 2008 - Aug 2008" },
      { company: "Financial Mail", role: "Campus Editor", dates: "Jun 2007 - May 2008" },
      { company: "702 Talk Radio", role: "Junior Journalist/Intern", dates: "May 2003 - Jul 2003" },
    ],
  },
];

const BOOKS = [
  {
    title: "Do. Fail. Learn. Repeat.",
    src: "/slides/Do_Fail_Learn_repeate.jpg",
    alt: "Do. Fail. Learn. Repeat. book cover",
    copy: "A candid account of the mistakes I made building businesses and what they taught me.",
  },
  {
    title: "How to Start a Side Hustle",
    src: "/slides/How_to_start_a_side_Hustle.jpg",
    alt: "How to Start a Side Hustle book cover",
    copy: "Learn how to test an idea and find your first paying customers while keeping your day job.",
  },
  {
    title: "The Business Builder’s Toolkit",
    src: "/slides/Business_Builders_Toolkit.jpg",
    alt: "The Business Builder’s Toolkit book cover",
    copy: "Practical tools to help you turn an idea into a business and manage its growth.",
  },
];
