import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { INTRO_CALL_URL } from "@/lib/offers";
import "../v3-pass.css";

const URL = "https://www.nicharalambous.com/contact";

export const metadata: Metadata = {
  title: { absolute: "Enquire | Nic Haralambous" },
  description:
    "Send a quick note about a virtual keynote, a workshop, or a lunch and learn. Nic replies within one business day.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Enquire | Nic Haralambous",
    description: "Tell Nic what you're looking for. He replies within one business day.",
    url: URL,
    images: [{ url: "/og/contact.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enquire | Nic Haralambous",
    description: "Enquire about a virtual keynote, a workshop, or a lunch and learn.",
    images: ["/og/contact.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="v3 v3-pass" data-no-orphan-opt-out="true">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Enquire", path: "/contact" },
        ])}
      />
      <section className="top pd-envelope band-cobalt">
        <div className="wrap">
          <h1>Tell me what you&apos;re looking for</h1>
          <p className="lead">
            Send a quick note and I&apos;ll reply within one business day, or skip the form and{" "}
            <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer">
              book a free 20-minute intro call
            </a>.
          </p>
        </div>
      </section>
      <section className="main band-chalk">
        <div className="wrap">
          <aside className="side">
            <div className="card">
              <h2 className="side-title">What happens next</h2>
              <ol className="next">
                <li>
                  <span className="mono">01</span>
                  I read your note and reply within one business day
                </li>
                <li>
                  <span className="mono">02</span>
                  We jump on a quick 20-minute call if it&apos;s a fit
                </li>
                <li>
                  <span className="mono">03</span>
                  I send a simple proposal with format, date and fee
                </li>
              </ol>
            </div>
          </aside>
          <EnquiryForm />
        </div>
      </section>
    </div>
  );
}
