/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other v3 pages */
import { IntroCallLink } from "@/components/site/checkout-cta";
import { HomeLetterNewsletter } from "@/components/site/home-letter-newsletter";
import {
  CLOSE_COPY,
  FACTS_COLUMNS,
  FACTS_COPY,
  HERO_COPY,
  HOME_LINKS,
  HOME_PHOTOS,
  LETTER_COPY,
  LUNCH_COPY,
  NEWS_COPY,
  OFFERS_COPY,
  PRINCIPLES_COPY,
  PROOF_COPY,
} from "@/lib/home-letter";

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="tlink" href={href}>
      <span>{children}</span>
    </a>
  );
}

export function HomeLetter({ fontClassName }: { fontClassName: string }) {
  return (
    <div id="home-letter" className={`v3 home-letter ${fontClassName}`} data-no-orphan-opt-out="true">
      <section className="hero" id="top" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="copy">
            <h1 id="hero-h">
              <span className="h-a">{HERO_COPY.titleA}</span>
              <span className="h-b">{HERO_COPY.titleB}</span>
            </h1>
            <p className="lead">{HERO_COPY.subhead}</p>
            <div className="cta">
              <a className="btn" id="talk-home-hero" href={HOME_LINKS.contact}>
                {HERO_COPY.primary}
              </a>
              <IntroCallLink label={HERO_COPY.intro} />
            </div>
            <p className="reassure">
              {HERO_COPY.reassureBefore}
              <a href={HOME_LINKS.facts}>{HERO_COPY.reassureLink}</a>
              {HERO_COPY.reassureAfter}
            </p>
          </div>
          <div className="photo">
            <img
              src={HOME_PHOTOS.hero}
              width={HOME_PHOTOS.heroWidth}
              height={HOME_PHOTOS.heroHeight}
              alt={HOME_PHOTOS.heroAlt}
              fetchPriority="high"
              decoding="sync"
            />
          </div>
        </div>
      </section>

      <section className="letter letter-a p-envelope" id="letter" aria-labelledby="letter-h">
        <div className="wrap">
          <div className="stack">
            <article className="sheet">
              <img
                className="seal"
                src={HOME_PHOTOS.seal}
                alt=""
                width={34}
                height={34}
                loading="eager"
                decoding="sync"
              />
              <p className="greet">{LETTER_COPY.greet}</p>
              <h2 className="subj" id="letter-h">
                {LETTER_COPY.subject}
              </h2>
              <div className="body">
                {LETTER_COPY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  <mark>{LETTER_COPY.highlight}</mark>
                </p>
                <p>{LETTER_COPY.closing}</p>
              </div>
              <div className="sign">
                <img
                  className="face"
                  src={HOME_PHOTOS.face}
                  alt={HOME_PHOTOS.faceAlt}
                  width={320}
                  height={320}
                  loading="eager"
                  decoding="sync"
                />
                <div>
                  <span className="script" aria-hidden="true">
                    {LETTER_COPY.signature}
                  </span>
                  <div className="pname">{LETTER_COPY.name}</div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec cream2 principles p-lightbulb" id="principles" aria-labelledby="principles-h">
        <div className="wrap">
          <h2 id="principles-h">{PRINCIPLES_COPY.title}</h2>
          <ol>
            {PRINCIPLES_COPY.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec offers p-gear" id="offers" aria-labelledby="offers-h">
        <div className="wrap">
          <h2 id="offers-h">{OFFERS_COPY.title}</h2>
          <ul className="offer-grid">
            {OFFERS_COPY.items.map((item) => (
              <li key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <a className="btn" id={item.id} href={item.href}>
                  {OFFERS_COPY.book}
                </a>
              </li>
            ))}
          </ul>
          <p className="unsure">
            <IntroCallLink label={OFFERS_COPY.unsure} />
          </p>
        </div>
      </section>

      <section className="sec cream2 proof p-person" id="proof" aria-labelledby="proof-h">
        <div className="wrap">
          <div className="grid">
            <img
              src={HOME_PHOTOS.bio}
              alt={HOME_PHOTOS.bioAlt}
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
            />
            <div className="prose">
              <h2 id="proof-h">{PROOF_COPY.title}</h2>
              <p>{PROOF_COPY.p1}</p>
              <p>{PROOF_COPY.p2}</p>
              <TextLink href={HOME_LINKS.about}>{PROOF_COPY.link}</TextLink>
            </div>
          </div>
          <h3 id="room-h">{PROOF_COPY.roomTitle}</h3>
          <div className="quotes">
            {PROOF_COPY.quotes.map((item) => (
              <figure key={item.who}>
                <blockquote>{item.quote}</blockquote>
                <figcaption>{item.who}</figcaption>
              </figure>
            ))}
          </div>
          <TextLink href={HOME_LINKS.more}>{PROOF_COPY.more}</TextLink>
        </div>
      </section>

      <section className="sec dark facts pd-calendar" id="booking-facts" aria-labelledby="facts-h">
        <div className="wrap">
          <h2 id="facts-h">{FACTS_COPY.title}</h2>
          <p className="lead">{FACTS_COPY.lead}</p>
          <table className="cmp" aria-labelledby="facts-h">
            <thead>
              <tr>
                {FACTS_COLUMNS.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FACTS_COPY.rows.map((row) => (
                <tr key={row.format}>
                  <td className="is-format" data-col={FACTS_COLUMNS[0]}>
                    {row.format}
                  </td>
                  <td data-col={FACTS_COLUMNS[1]}>{row.length}</td>
                  <td data-col={FACTS_COLUMNS[2]}>{row.who}</td>
                  <td data-col={FACTS_COLUMNS[3]}>{row.where}</td>
                  <td data-col={FACTS_COLUMNS[4]}>
                    <TextLink href={row.href}>{FACTS_COPY.book}</TextLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{FACTS_COPY.note}</p>
          <a className="btn" id="talk-home-facts" href={HOME_LINKS.contact}>
            {FACTS_COPY.button}
          </a>
        </div>
      </section>

      <section className="sec lunch p-calendar" id="lunch" aria-labelledby="lunch-h">
        <div className="wrap">
          <div className="card">
            <div>
              <h2 id="lunch-h">{LUNCH_COPY.title}</h2>
              <p>{LUNCH_COPY.body}</p>
            </div>
            <a className="btn ghost" id="book-lunch-home" href={HOME_LINKS.lunch}>
              {LUNCH_COPY.book}
            </a>
          </div>
        </div>
      </section>

      <section className="sec dark close pd-cta" id="close" aria-labelledby="close-h">
        <div className="wrap">
          <h2 id="close-h">{CLOSE_COPY.title}</h2>
          <a className="btn" id="talk-home-close" href={HOME_LINKS.contact}>
            {CLOSE_COPY.button}
          </a>
        </div>
      </section>

      <section className="news pd-envelope" id="newsletter" aria-labelledby="news-h">
        <div className="wrap">
          <div>
            <h2 id="news-h">{NEWS_COPY.title}</h2>
            <p>{NEWS_COPY.body}</p>
          </div>
          <HomeLetterNewsletter />
        </div>
      </section>
    </div>
  );
}
