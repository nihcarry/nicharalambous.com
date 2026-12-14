/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { HomeV3Nav } from "@/components/site/home-v3-nav";
import { HomeV3Newsletter } from "@/components/site/home-v3-newsletter";
import {
  BOOKING_COLUMNS,
  BOOKING_LEAD,
  BOOKING_NOTE,
  BOOKING_ROWS,
  BOOKING_TITLE,
  ENQUIRE_HREF,
  FOOTER_BLURB,
  FOOTER_COLUMNS,
  KEYNOTE_HREF,
  NEWS_BODY,
  NEWS_ITEMS,
  NEWS_TITLE,
  PRINCIPLES,
  QUOTE,
  QUOTE_BY,
  ROOM_TITLE,
  SPEAKER_REEL_HREF,
  STATS,
  TEDX_HREF,
} from "@/lib/home-v3";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: false,
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-plex",
  adjustFontFallback: false,
  preload: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-newsreader",
  adjustFontFallback: false,
  preload: false,
});

const ICON = "/v3/home";

function FootLinks({ links }: { links: (typeof FOOTER_COLUMNS)[number]["links"] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HomeV3() {
  const [keynotes, workshops, coaching, content, elsewhere] = FOOTER_COLUMNS;

  return (
    <div
      id="home-v3"
      className={`${inter.variable} ${plex.variable} ${newsreader.variable}`}
      data-no-orphan-opt-out="true"
    >
      <HomeV3Nav />

      <section className="hero" id="top" aria-labelledby="hero-h">
        <div className="hero-copy">
          <h1 id="hero-h">
            <span className="line">How to</span>
            <span className="line">Future.</span>
          </h1>
          <p className="lead">
            Nobody can predict the future.
            <br />
            Your business can still <br className="only-m" />
            be ready for it.
          </p>
          <div className="hero-ctas">
            <a className="btn-yellow" id="enquire-home-hero" href={ENQUIRE_HREF}>
              Enquire to book
              <img className="arrow-d" src={`${ICON}/arrow-up-right-desktop.svg`} alt="" width={20} height={20} />
              <img className="arrow-m" src={`${ICON}/arrow-up-right-mobile.svg`} alt="" width={12} height={12} />
            </a>
            <a className="watch" href="#watch">
              <img
                className="play-d"
                src={`${ICON}/play-triangle-watch-nic-speak-desktop.svg`}
                alt=""
                width={24}
                height={27}
              />
              <img
                className="play-m"
                src={`${ICON}/play-triangle-watch-nic-speak-mobile.svg`}
                alt=""
                width={12}
                height={14}
              />
              Watch Nic speak
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src={`${ICON}/hero-cutout-figma.webp`}
            alt="Nic Haralambous"
            width={1511}
            height={1445}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      <section className="stats" aria-label="Track record">
        {STATS.map((stat) => (
          <div className="stat" key={stat.value + stat.line2}>
            <span className="stat-n">{stat.value}</span>
            <span className="stat-l">
              {stat.line1}
              <br />
              {stat.line2}
            </span>
          </div>
        ))}
      </section>

      <section className="principles" aria-labelledby="principles-h">
        <div className="principles-copy">
          <h2 id="principles-h">
            <span className="line">
              <span className="cobalt">Six</span> principles
            </span>
            <span className="line">to get</span>
            <span className="line">you started</span>
          </h2>
          <p className="dek">
            Timeless principles to prepare
            <br />
            teams for tomorrow.
          </p>
          <a className="keynote-link" href={KEYNOTE_HREF}>
            See the keynote
            <img className="arrow-d" src={`${ICON}/arrow-up-right-desktop.svg`} alt="" width={24} height={24} />
            <img className="arrow-m" src={`${ICON}/arrow-up-right-mobile.svg`} alt="" width={14} height={14} />
          </a>
        </div>
        <ol className="principle-list">
          {PRINCIPLES.map((item) => (
            <li key={item.num}>
              <span className="idx">{item.num}</span>
              <span className="pname">{item.name}</span>
              <img className="plus-d" src={`${ICON}/plus-desktop-26.svg`} alt="" width={26} height={26} />
              <img className="plus-m" src={`${ICON}/plus-mobile-18.svg`} alt="" width={18} height={18} />
            </li>
          ))}
        </ol>
      </section>

      <section className="watch-row" id="watch" aria-label="Watch Nic speak">
        <a
          className="tile tile-reel"
          href={SPEAKER_REEL_HREF}
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source media="(max-width: 1199px)" srcSet={`${ICON}/video-tile-mobile-speaker-reel-2x.webp`} />
            <img
              src={`${ICON}/video-tile-desktop-speaker-reel-2x.webp`}
              alt="Speaker reel"
              width={840}
              height={844}
            />
          </picture>
        </a>
        <a className="tile tile-tedx" href={TEDX_HREF} target="_blank" rel="noopener noreferrer">
          <picture>
            <source media="(max-width: 1199px)" srcSet={`${ICON}/video-tile-mobile-tedx-2x.webp`} />
            <img src={`${ICON}/video-tile-desktop-tedx-2x.webp`} alt="TEDxCapeTown talk" width={690} height={844} />
          </picture>
        </a>
        <div className="statement">
          <p>
            I&apos;ve been
            <br />
            building
            <br />
            businesses
            <br />
            since I was 16.
          </p>
        </div>
      </section>

      <section className="room" aria-labelledby="room-h">
        <div className="room-wrap">
          <h2 id="room-h">{ROOM_TITLE}</h2>
          <figure className="quote-card">
            <span className="accent" aria-hidden="true" />
            <blockquote>
              <p>{QUOTE}</p>
            </blockquote>
            <figcaption>{QUOTE_BY}</figcaption>
          </figure>
        </div>
      </section>

      <section className="book" aria-labelledby="book-h">
        <div className="band-wrap">
          <h2 id="book-h">{BOOKING_TITLE}</h2>
          <p className="book-lead">{BOOKING_LEAD}</p>
          <table aria-labelledby="book-h">
            <colgroup>
              <col className="c1" />
              <col className="c2" />
              <col className="c3" />
              <col className="c4" />
            </colgroup>
            <thead>
              <tr>
                {BOOKING_COLUMNS.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BOOKING_ROWS.map((row) => (
                <tr key={row[0]}>
                  <th scope="row" data-label={BOOKING_COLUMNS[0]}>
                    {row[0]}
                  </th>
                  <td data-label={BOOKING_COLUMNS[1]}>{row[1]}</td>
                  <td data-label={BOOKING_COLUMNS[2]}>{row[2]}</td>
                  <td data-label={BOOKING_COLUMNS[3]}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="book-note">{BOOKING_NOTE}</p>
          <a className="book-cta" id="enquire-home-booking" href={ENQUIRE_HREF}>
            Enquire to book
          </a>
        </div>
      </section>

      <section className="news" id="newsletter" aria-labelledby="news-h">
        <div className="band-wrap news-grid">
          <div className="news-copy">
            <h2 id="news-h">{NEWS_TITLE}</h2>
            <p>{NEWS_BODY}</p>
            <HomeV3Newsletter />
          </div>
          <ol className="news-list">
            {NEWS_ITEMS.map((item, index) => (
              <li key={item}>
                <span className="n" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="home-foot">
        <div className="band-wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <a className="foot-wm" href="/">
                <img src={`${ICON}/nh-mark-footer-white-30.svg`} alt="" width={30} height={30} />
                Nic Haralambous
              </a>
              <p>{FOOTER_BLURB}</p>
            </div>
            <div className="foot-links">
              <div className="foot-col">
                <h2>{keynotes.title}</h2>
                <FootLinks links={keynotes.links} />
              </div>
              <div className="foot-stack">
                <div className="foot-col">
                  <h2>{workshops.title}</h2>
                  <FootLinks links={workshops.links} />
                </div>
                <div className="foot-col">
                  <h2>{coaching.title}</h2>
                  <FootLinks links={coaching.links} />
                </div>
              </div>
              <div className="foot-col">
                <h2>{content.title}</h2>
                <FootLinks links={content.links} />
              </div>
              <div className="foot-col">
                <h2>{elsewhere.title}</h2>
                <FootLinks links={elsewhere.links} />
              </div>
            </div>
          </div>
          <div className="legal">
            <span>© 2026 Nic Haralambous</span>
            <nav aria-label="Legal">
              <a href="/privacy">Privacy policy</a>
              <CookieSettingsButton />
              <a href="/rss.xml">RSS</a>
              <a href="/sitemap.xml">Sitemap</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
