/**
 * Building: /building. /businesses 301s here.
 *
 * Entrepreneurial history from the approved Option 1 Round 2 mockup:
 * hero, current builds, things to try, exits, back burner, and Deadpool.
 */
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { collectionPageJsonLd } from "@/lib/metadata";
import "../v3-pass.css";
import "./building.css";

export const metadata: Metadata = {
  title: "Building",
  description:
    "From a pop-rock band to a sock company to an AI sprint. What Nic Haralambous is building, what he sold and what he shut down.",
  alternates: { canonical: "https://www.nicharalambous.com/building" },
  openGraph: {
    type: "website",
    title: "Building | Nic Haralambous",
    description:
      "From a pop-rock band to a sock company to an AI sprint. What Nic Haralambous is building, what he sold and what he shut down.",
    url: "https://www.nicharalambous.com/building",
  },
};

const ASSET = "/v3/building";

export default function BuildingPage() {
  return (
    <div className="v3 v3-pass v3-inner building-page">
      <JsonLd
        data={collectionPageJsonLd({
          name: "Building by Nic Haralambous",
          description:
            "What Nic Haralambous is building now, the businesses he sold, and the projects he shut down.",
          url: "https://www.nicharalambous.com/building",
        })}
      />

      <div className="building-hero-band" id="hero">
        <div className="wrap">
          <div className="building-hero">
            <h1>
              I build things.
              <br />
              Then I build more.
            </h1>
            <p>
              From a pop-rock band to a sock company to an AI sprint. Here’s what I’m building, what I
              sold and what I shut down.
            </p>
            <svg className="building-art" viewBox="0 0 380 340" fill="none" aria-hidden="true">
              <defs>
                <pattern id="building-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" stroke="#fff" opacity=".16" />
                </pattern>
                <g id="building-layer" strokeLinejoin="round" strokeWidth="1.5">
                  <path d="M55 0 190 -68 325 0V17L190 85 55 17Z" fill="#0F3D2E" />
                  <path d="M55 0 190 68 325 0M190 68V85" />
                </g>
                <path id="building-plus" d="M-6 0H6M0 -6V6" stroke="#d7e3dd" />
              </defs>
              <path fill="url(#building-grid)" d="M20 20H360V320H20Z" />
              <use href="#building-plus" x="20" y="20" />
              <use href="#building-plus" x="360" y="20" />
              <use href="#building-plus" x="20" y="320" />
              <use href="#building-plus" x="360" y="320" />
              <g stroke="#c1d9cb">
                <use href="#building-layer" y="215" />
                <use href="#building-layer" y="160" />
              </g>
              <path stroke="#fcf039" strokeDasharray="4 4" d="M55 100V215M325 100V215M190 168V283" />
              <use href="#building-layer" y="105" stroke="#fcf039" />
              <path fill="#fcf039" d="M55 105 190 37 325 105 190 173Z" />
              <path
                stroke="#0f3d2e"
                d="M100 82 235 151M145 60 280 128M100 128 235 60M145 151 280 82"
              />
            </svg>
          </div>
          <div className="building-stats">
            <a className="building-stat" href="#now">
              <strong>05</strong>
              <small>Active Now</small>
            </a>
            <a className="building-stat" href="#exits">
              <strong>04</strong>
              <small>Business Exits</small>
            </a>
            <a className="building-stat" href="#paused">
              <strong>02</strong>
              <small>Paused &amp; Parked</small>
            </a>
            <a className="building-stat" href="#deadpool">
              <strong>09</strong>
              <small>In Deadpool</small>
            </a>
          </div>
        </div>
      </div>

      <section className="wrap building-section building-wrap" id="now">
        <h2>What&nbsp;I&apos;m Building&nbsp;Now</h2>
        <div className="building-grid building-lead">
          <article className="building-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="building-visual"
              src={`${ASSET}/nobullship.png`}
              alt="No Bull Ship build sprint homepage"
            />
            <div className="building-copy building-card-body">
              <small>nobullship.co</small>
              <h3>No Bull Ship</h3>
              <p>
                Eight weeks to build a side business and land your first customer. I help experienced
                professionals use AI to get there alongside a full-time job.
              </p>
              <a className="building-btn" href="https://nobullship.co" target="_blank" rel="noopener noreferrer">
                Join the sprint
              </a>
            </div>
          </article>
          <article className="building-card">
            <div className="building-visual building-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ASSET}/tln-logo.png`} alt="The Lekker Network" />
            </div>
            <div className="building-copy building-card-body">
              <small>thelekkernetwork.com</small>
              <h3>The Lekker Network</h3>
              <p>
                South Africans are South Africa’s most valuable export. We connect South African
                professionals wherever they’ve landed in the world.
              </p>
              <a
                className="building-go"
                href="https://thelekkernetwork.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore the network
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap building-section building-wrap">
        <h2>Things&nbsp;You Can&nbsp;Try</h2>
        <div className="building-grid building-try">
          <article className="building-card">
            <div className="building-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ASSET}/taxtherich.png`} alt="Tax The Rich game screen" />
            </div>
            <div className="building-copy building-card-body">
              <small>taxtherichgame.com</small>
              <h3>Tax The Rich</h3>
              <p>
                Run Yew Nork for ten years and see what happens when you tax the rich. The maths and
                the feelings both get a vote.
              </p>
              <a
                className="building-go"
                href="https://taxtherichgame.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Play the game
              </a>
            </div>
          </article>
          <article className="building-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="building-visual"
              src={`${ASSET}/ideareducer.png`}
              alt="The Reducer product coach"
            />
            <div className="building-copy building-card-body">
              <small>ideareducer.com</small>
              <h3>The Reducer</h3>
              <p>
                Give this AI product coach an idea. It’ll pare it down to one user, one job, one
                context and one measurable outcome.
              </p>
              <a
                className="building-go"
                href="https://ideareducer.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reduce an idea
              </a>
            </div>
          </article>
          <article className="building-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="building-visual"
              src={`${ASSET}/buyhomehelper.png`}
              alt="BuyHomeHelper home-buying tracker"
            />
            <div className="building-copy building-card-body">
              <small>buyhomehelper.com</small>
              <h3>BuyHomeHelper</h3>
              <p>
                Buying a home in the Netherlands as an expat? Track viewings, bids and deadlines
                alongside your makelaar.
              </p>
              <a
                className="building-go"
                href="https://buyhomehelper.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Try BuyHomeHelper
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="building-exits building-section" id="exits">
        <div className="wrap">
          <h2>Four Business Exits</h2>
          <div className="building-feature">
            <figure>
              <a href={`${ASSET}/nicharry.png`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/nicharry.png`} alt="Nic Harry Socks online shop" />
              </a>
            </figure>
            <article>
              <small className="building-meta">SOLD 2018 · FEATURED EXIT</small>
              <h3>Nic Harry</h3>
              <small>2012-2018 / CEO &amp; FOUNDER</small>
              <p>
                I started Nic Harry Socks with R5,000 and a six-week deadline. We grew it into a
                fashion business with five retail stores and an online shop that shipped worldwide. I
                sold the business in 2018.
              </p>
            </article>
          </div>
          <div className="building-grid building-sales">
            <article>
              <small>2013–2014</small>
              <h3>Resolve Mobile</h3>
              <small>Director &amp; Co-Founder</small>
              <p>
                Our mobile consultancy helped telecoms operators and brands enter three African
                markets. We worked in Kenya, Ghana and Nigeria.
              </p>
              <small className="building-meta">Sold to Imperial Logistics · 2014</small>
            </article>
            <article>
              <small>2010–2012</small>
              <h3>Motribe</h3>
              <small>CEO &amp; Co-Founder</small>
              <p>
                We built a mobile platform that let people and brands create, manage and monetise
                their own social communities.
              </p>
              <small className="building-meta">Sold to Mxit · 2011</small>
            </article>
            <article>
              <small>2008</small>
              <h3>Nudjit</h3>
              <small>Co-Founder</small>
              <p>Justin Hartman, Gregor Rohrig and I launched a South African gadget review site.</p>
              <figure>
                <a href={`${ASSET}/nudjit.jpg`} aria-label="View the full Nudjit launch screenshot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${ASSET}/nudjit.jpg`} alt="Nudjit’s launch homepage, ’Cause gadgets are kiff" />
                </a>
                <figcaption>4 FEB 2008 LAUNCH SCREENSHOT</figcaption>
              </figure>
              <small className="building-meta">Sold to Avusa Holdings · First Exit</small>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap building-section building-wrap" id="paused">
        <h2>On&nbsp;the Back&nbsp;Burner</h2>
        <div className="building-grid building-duo">
          <article className="building-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ASSET}/savistash.png`} alt="Savistash homepage" />
            <div className="building-copy building-card-body">
              <small>Paused Oct 2026</small>
              <h3>Savistash</h3>
              <p>
                Save links for later and get a daily email digest that brings them back when you can
                use them.
              </p>
              <a className="building-go" href="https://savistash.com" target="_blank" rel="noopener noreferrer">
                Visit Savistash
              </a>
            </div>
          </article>
          <article className="building-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ASSET}/goodweed.png`} alt="GoodWeed journal homepage" />
            <div className="building-copy building-card-body">
              <small>Parked</small>
              <h3>GoodWeed</h3>
              <p>
                A cannabis journal for tracking what you smoked, how it felt and which favourites
                you’d try again.
              </p>
              <a className="building-go" href="https://goodweed.io" target="_blank" rel="noopener noreferrer">
                Visit GoodWeed
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap building-section building-wrap" id="deadpool">
        <h2>Deadpool</h2>
        <div className="building-grid building-ledger">
          <article>
            <small className="building-role">
              <span>Founder</span>2021–2022
            </small>
            <h3>The Slow Fund</h3>
            <p>With Nedbank, we helped 250+ founders launch. Over 20,000 applied in year one.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>2020–2022
            </small>
            <h3>Slow Hustle</h3>
            <p>I built a community around taking your time, with courses, coaching and books.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>
            </small>
            <h3>BookSum.co</h3>
            <p>Writing the book was only half the job. We helped authors promote it on social media.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Host</span>2020–2021
            </small>
            <h3>The&nbsp;Curious Cult&nbsp;Podcast</h3>
            <p>In lockdown, I asked founders, authors and leaders where curiosity took them.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>2020–2021
            </small>
            <h3>Remote Keynote</h3>
            <p>When the stages closed, I matched speakers with remote teams for virtual gigs.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>
            </small>
            <h3>SA Rocks</h3>
            <p>For six years I found a South African story worth sharing every day.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>2006
            </small>
            <h3>Digspot</h3>
            <p>I tried to connect students living in digs around the world on one social network.</p>
          </article>
          <article>
            <small className="building-role">
              <span>Founder</span>2005–2008
            </small>
            <h3>Studentwire</h3>
            <p>
              We brought student reporting from more than ten South African campuses onto one site.
            </p>
          </article>
          <article>
            <small className="building-role">
              <span>Co-Founder</span>2003–2005
            </small>
            <h3>Thus Far</h3>
            <p>My first venture was a pop-rock band. We gave it two years and called it a day.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
