import { JsonLd } from "@/components/json-ld";
import { StickyBookBar } from "@/components/site/sticky-book";
import { WorkshopChatLine, WorkshopEnquireLink, WorkshopEnquiryForm } from "@/components/site/workshop-enquiry-form";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { PATHS } from "@/lib/offers";
import {
  WALL_OF_LOVE_URL,
  WORKSHOP_BIO,
  WORKSHOP_CREDENTIALS,
  WORKSHOP_STATS,
  type WorkshopPageData,
} from "@/lib/workshop-pages";
import "./workshop-landing.css";
import "../../app/v3-pass.css";

function Check() {
  return (
    <svg className="ws-check" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#1D4ED8" />
      <path d="M5 9.2 L7.7 11.8 L13 6.2" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function splitSubhead(text: string) {
  const at = text.indexOf(". ");
  if (at === -1) return { first: text, rest: "" };
  return { first: text.slice(0, at + 1), rest: text.slice(at + 2) };
}

function WorkflowMapFigure({ page }: { page: WorkshopPageData }) {
  return (
    <figure className="ws-map">
      <div className="ws-map-frame">
        <picture>
          <source media="(max-width: 719px)" srcSet={page.map.mobile} />
          <img
            src={page.map.desktop}
            width={page.map.width}
            height={page.map.height}
            alt={page.map.alt}
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>{page.map.caption}</figcaption>
    </figure>
  );
}

export function WorkshopLanding({ page }: { page: WorkshopPageData }) {
  const sub = splitSubhead(page.subhead);
  const fiveSteps = page.steps.length === 5;

  return (
    <div className="v3 has-sticky workshop-landing v3-pass" data-no-orphan-opt-out="true">
      <JsonLd data={page.jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshops", path: PATHS.workshops },
          { name: page.name, path: page.path },
        ])}
      />

      <section className="hero ws-hero band-cobalt">
        <div className="wrap">
          <div className="ws-copy">
            <h1>{page.h1}</h1>
            <div className="ws-rule" aria-hidden="true" />
            <p className="ws-sub">
              <span className="ws-sub-first">{sub.first}</span>
              {sub.rest ? (
                <>
                  {" "}
                  <span className="ws-sub-rest">{sub.rest}</span>
                </>
              ) : null}
            </p>
            <WorkshopEnquireLink className="btn ws-jump" />
            <p className="ws-format ws-format-m">{page.format}</p>
            <div className="ws-leave">
              <h2>{page.leaveHeading}</h2>
              <ul className="ws-points">
                {page.leave.map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="ws-format ws-format-d">{page.format}</p>
            </div>
          </div>
          <WorkshopEnquiryForm
            workshop={page.name}
            interest={page.interest}
            notePlaceholder={page.notePlaceholder}
          />
        </div>
      </section>

      <section className="ws-questions band-chalk">
        <div className="wrap">
          <h2 className="ws-h">Three questions</h2>
          <ol className="ws-qs">
            {page.questions.map((question, index) => (
              <li key={question}>
                <span className="ws-num">{String(index + 1).padStart(2, "0")}</span>
                <p>{question}</p>
              </li>
            ))}
          </ol>
          <p className="ws-payoff">{page.questionsClose}</p>
        </div>
      </section>

      <section className="ws-proof band-cobalt">
        <div className="wrap">
          <div className="ws-proof-top">
            <div>
              <h2 className="ws-h">How I actually run my&nbsp;businesses</h2>
              {page.proof.map((paragraph) => (
                <p className="ws-body" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="ws-proof-side">
              <figure className="ws-quote">
                <blockquote>
                  <p>{page.testimonial.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="ws-initials" aria-hidden="true">
                    {page.testimonial.initials}
                  </span>
                  <span className="ws-quote-who">
                    <strong>{page.testimonial.name}</strong>
                    {page.testimonial.role ? <span>{page.testimonial.role}</span> : null}
                  </span>
                </figcaption>
              </figure>
              <a className="ws-love" href={WALL_OF_LOVE_URL} target="_blank" rel="noopener noreferrer">
                Read more from clients on the Wall of Love
              </a>
            </div>
          </div>
          <WorkflowMapFigure page={page} />
        </div>
      </section>

      <section className="ws-callout-band band-chalk">
        <div className="wrap">
          <div className="ws-callout">
            <h2 className="ws-h">{page.interruptLead}</h2>
            <p className="ws-body">{page.interruptBody}</p>
          </div>
        </div>
      </section>

      <section className="ws-session band-cobalt">
        <div className="wrap">
          <div className="ws-section-head">
            <h2 className="ws-h">{page.stepsHeading}</h2>
            <span className="ws-chip">{page.duration}</span>
          </div>
          <ol className={fiveSteps ? "ws-steps ws-steps-five" : "ws-steps"}>
            {page.steps.map((step, index) => {
              const last = index === page.steps.length - 1;
              return (
                <li className={last ? "ws-outcome" : undefined} key={step.title}>
                  <span className="ws-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="ws-audience band-chalk">
        <div className="wrap">
          <h2 className="ws-h">{page.audienceHeading}</h2>
          {page.audience}
        </div>
      </section>

      <section className="ws-runner band-cobalt">
        <div className="wrap ws-runner-grid">
          <h2 className="ws-h ws-runner-title">Who&apos;s running it</h2>
          <img className="ws-photo" src={page.photo} alt={page.photoAlt} width={1000} height={1250} />
          <div className="ws-runner-body">
            <p className="ws-bio">{WORKSHOP_BIO}</p>
            <ul className="ws-stats">
              {WORKSHOP_STATS.map((stat) => (
                <li key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
            <ul className="ws-creds" aria-label="Clients and stages">
              {WORKSHOP_CREDENTIALS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ws-finale band-chalk">
        <div className="wrap ws-finale-grid">
          <div className="ws-finale-copy">
            <h2>{page.ctaTitle}</h2>
            <ul className="ws-points">
              {page.ctaPoints.map((item) => (
                <li key={item}>
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <WorkshopChatLine className="ws-cta-alt" />
          </div>
          <WorkshopEnquiryForm
            workshop={page.name}
            interest={page.interest}
            notePlaceholder={page.notePlaceholder}
            idPrefix="close-"
            anchored={false}
          />
        </div>
      </section>

      <section className="ws-faq band-cobalt">
        <div className="wrap">
          <h2 className="ws-h">FAQ</h2>
          <div className="faq">
            {page.faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <StickyBookBar
        title={page.name}
        detail={page.stickyDetail}
        href="#enquire"
        label="Enquire about the workshop"
        id={page.stickyId}
      />
    </div>
  );
}
