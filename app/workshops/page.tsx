import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CompareTable } from "@/components/site/compare-table";
import { IntroCallLink } from "@/components/site/checkout-cta";
import { WorkflowMap } from "@/components/site/workflow-map";
import { StickyBookBar } from "@/components/site/sticky-book";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { PATHS, executiveWorkshopJsonLd, teamWorkshopJsonLd } from "@/lib/offers";
import { SITE_URL } from "@/lib/site";
import "@/components/site/workshop-landing.css";
import "../v3-pass.css";

const PATH = PATHS.workshops;
const URL = `https://www.nicharalambous.com${PATH}`;
const DESCRIPTION =
  "Three sessions: My week with AI, the Senior Leaders AI Lab and The CEO AI Session. 3 hours for the CEO, half a day for senior leaders. Virtual.";
const SOCIAL_TITLE = "AI workshops | Nic Haralambous";

export const metadata: Metadata = {
  title: "AI workshops",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
  },
};

function hubWorkshopsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI workshops",
    itemListElement: [
      { "@type": "ListItem", position: 1, item: executiveWorkshopJsonLd() },
      { "@type": "ListItem", position: 2, item: teamWorkshopJsonLd() },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "My week with AI",
          serviceType: "Workshop",
          description: "A 90-minute show-and-tell for up to 20 people. Virtual.",
          url: `${SITE_URL}${PATHS.grokWeek}`,
          provider: { "@type": "Person", name: "Nic Haralambous", url: `${SITE_URL}/` },
        },
      },
    ],
  };
}

const SESSIONS = [
  {
    title: "The CEO AI Session",
    audience: "For CEOs and founders",
    description:
      "For the CEO: a briefing call, then a custom session built for you. If the leader doesn't get AI, nobody else in the organisation will.",
    length: "3 hours",
    who: "One to one, plus one exec free",
    href: "/workshops/executive-workflow-upgrade",
    enquire: "/workshops/executive-workflow-upgrade#enquire",
    id: "buy-exec-hub",
    flagship: true,
  },
  {
    title: "Senior Leaders AI Lab",
    audience: "For up to 10 senior leaders",
    description: "A hands-on workshop. Each person builds their own workflows and keeps ownership of the thinking.",
    length: "Half a day",
    who: "Up to 10 senior leaders from one company",
    href: "/workshops/team-workflow-upgrade",
    enquire: "/workshops/team-workflow-upgrade#enquire",
    id: "buy-team-hub",
    flagship: false,
  },
  {
    title: "My week with AI",
    audience: "For teams of up to 20",
    description: "A show-and-tell: I take your team through my own AI setup, how I work with it and what's out there to do.",
    length: "90 minutes",
    who: "Up to 20 people",
    href: "/workshops/my-week-with-ai",
    enquire: "/workshops/my-week-with-ai#enquire",
    id: "buy-my-week-hub",
    flagship: false,
  },
] as const;

export default function WorkshopsPage() {
  return (
    <div className="v3 has-sticky workshop-v4 v3-pass" data-no-orphan-opt-out="true">
      <JsonLd data={hubWorkshopsJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshops", path: PATH },
        ])}
      />
      <section className="hero hub wf band-cobalt">
        <WorkflowMap />
        <div className="hub-fade" aria-hidden="true" />
        <div className="wrap">
          <div className="copy">
            <h1>
              <em>AI</em> workshops
            </h1>
            <p className="say">
              Three sessions. My week with AI, the Senior Leaders AI Lab and The CEO AI Session. Virtual.
            </p>
            <div className="acts" style={{ marginTop: 8 }}>
              <a className="btn btn-wrap" href="#formats">
                Pick a session
              </a>
              <IntroCallLink />
            </div>
          </div>
        </div>
      </section>
      <section className="ws-pick band-chalk" id="formats">
        <div className="wrap">
          <h2>Pick the session that{"\u00A0"}fits</h2>
          <div className="formats">
            {SESSIONS.map((session) => (
              <article className={session.flagship ? "fmt fmt-flag" : "fmt"} key={session.href}>
                <h3>{session.title}</h3>
                <p className="ws-aud">{session.audience}</p>
                <p className="ws-desc">{session.description}</p>
                <dl className="ws-kv">
                  <div>
                    <dt>Length</dt>
                    <dd>{session.length}</dd>
                  </div>
                  <div>
                    <dt>Who</dt>
                    <dd>{session.who}</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>Virtual</dd>
                  </div>
                </dl>
                <div className="ws-card-cta">
                  <a
                    id={session.id}
                    className={session.flagship ? "btn btn-wrap" : "btn btn-wrap ws-outline"}
                    href={session.enquire}
                  >
                    Enquire about the workshop
                  </a>
                  <a className="ws-see" href={session.href}>
                    See the full session
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ws-compare band-cobalt">
        <div className="wrap">
          <h2>How the sessions{"\u00A0"}compare</h2>
          <div className="cmp-panel">
            <CompareTable />
          </div>
        </div>
      </section>
      <div className="ip pd-calendar band-chalk">
        <div className="wrap">
          <span>
            <b>Accountability business coaching.</b> Two calls a month, plus chat in between.
          </span>
          <a className="link" href="/coaching" style={{ color: "#fff" }}>
            See coaching
          </a>
        </div>
      </div>
      <section className="ws-unsure band-cobalt">
        <div className="wrap">
          <h2>Not sure which{"\u00A0"}one?</h2>
          <p className="final-sub">Book a free 20-minute intro call and we&apos;ll pick the session that fits.</p>
          <div className="acts">
            <IntroCallLink />
          </div>
        </div>
      </section>
      <StickyBookBar title="AI workshops" detail="Three sessions. Virtual." href="#formats" label="See sessions" id="hub-sticky" />
    </div>
  );
}
