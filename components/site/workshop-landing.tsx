import { JsonLd } from "@/components/json-ld";
import { StickyBookBar } from "@/components/site/sticky-book";
import { WorkshopChatLine, WorkshopEnquireLink, WorkshopEnquiryForm } from "@/components/site/workshop-enquiry-form";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { PATHS } from "@/lib/offers";
import { WORKSHOP_BIO, type WorkshopPageData } from "@/lib/workshop-pages";
import "./workshop-landing.css";

export function WorkshopLanding({ page }: { page: WorkshopPageData }) {
  return (
    <div className="v3 has-sticky workshop-landing" data-no-orphan-opt-out="true">
      <JsonLd data={page.jsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshops", path: PATHS.workshops },
          { name: page.name, path: page.path },
        ])}
      />

      <section className="hero ws-hero pd-spotlight">
        <div className="wrap">
          <div className="ws-copy">
            <h1>
              {page.h1Lines ? (
                <>
                  {page.h1Lines.desktop.map((line) => (
                    <span className="ws-h1-d" key={`d-${line}`}>
                      {line}
                    </span>
                  ))}
                  {page.h1Lines.mobile.map((line) => (
                    <span className="ws-h1-m" key={`m-${line}`}>
                      {line}
                    </span>
                  ))}
                </>
              ) : (
                page.h1
              )}
            </h1>
            <p className="ws-sub">{page.subhead}</p>
            <h2 className="ws-leave-title">{page.leaveHeading}</h2>
            <ul className="ws-points">
              {page.leave.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="ws-format">{page.format}</p>
          </div>
          <WorkshopEnquiryForm
            workshop={page.name}
            interest={page.interest}
            notePlaceholder={page.notePlaceholder}
          />
        </div>
      </section>

      <section className="p-pen">
        <div className="wrap">
          <h2 className="ws-h">Three questions</h2>
          <ol className="ws-qs">
            {page.questions.map((question) => (
              <li key={question}>
                <p>{question}</p>
              </li>
            ))}
          </ol>
          <p className="ws-close">{page.questionsClose}</p>
        </div>
      </section>

      <section className="p-lightbulb ws-band">
        <div className="wrap">
          <h2 className="ws-h">How I actually run my businesses</h2>
          <p className="ws-body">{page.proof}</p>
        </div>
      </section>

      <section className="dark pd-calendar">
        <div className="wrap">
          <div className="ws-callout">
            <h2 className="ws-h">
              {page.interruptLines
                ? page.interruptLines.map((line) => (
                    <span className="ws-line-m" key={line}>
                      {line}
                    </span>
                  ))
                : page.interruptLead}
            </h2>
            <p className="ws-body">{page.interruptBody}</p>
          </div>
        </div>
      </section>

      <section className="p-pen">
        <div className="wrap">
          <h2 className="ws-h">{page.stepsHeading}</h2>
          <ol className="ws-steps">
            {page.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="p-lightbulb ws-band">
        <div className="wrap">
          <h2 className="ws-h">{page.audienceHeading}</h2>
          {page.audience}
        </div>
      </section>

      <section className="p-pen">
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

      <section className="p-person ws-band">
        <div className="wrap bio">
          <div className="pic">
            <img src={page.photo} alt={page.photoAlt} width={1000} height={1250} />
          </div>
          <div>
            <h2 className="ws-h">Who&apos;s running it</h2>
            <p className="ws-body">{WORKSHOP_BIO}</p>
          </div>
        </div>
      </section>

      <section className="dark pd-cta">
        <div className="wrap">
          <div className="final">
            <h2>
              <span className={page.ctaLines ? "ws-cta-full" : undefined}>{page.ctaTitle}</span>
              {page.ctaLines?.map((line) => (
                <span className="ws-cta-m" key={line}>
                  {line}
                </span>
              ))}
            </h2>
            <p className="final-sub">{page.ctaSubtitle}</p>
            <div className="ws-cta-actions">
              <WorkshopEnquireLink className="btn" />
              <WorkshopChatLine className="ws-cta-alt" />
            </div>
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
