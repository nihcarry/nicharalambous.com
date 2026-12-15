import type { Metadata } from "next";
import { bookOfferHref } from "@/lib/site";
import "./v3-pass.css";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Nic Haralambous" },
  description: "That page is not on nicharalambous.com. Go home, read the How to Future keynote, or send an enquiry.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="v3 v3-pass v3-inner" data-no-orphan-opt-out="true">
      <section className="top pd-person not-found band-cobalt" style={{ paddingBottom: 120 }}>
        <div className="wrap">
          <h1>That page is not here</h1>
          <p className="lead">
            The link may be old, or the page may have moved. Here are the places people usually want.
          </p>
          <div className="acts">
            <a className="btn" href="/">
              Home
            </a>
            <a className="btn ghost" href="/keynotes/output-paradox-reengage-teams">
              How to Future
            </a>
            <a className="btn ghost" href="/contact">
              Enquire
            </a>
            <a className="quiet-link" href={bookOfferHref()}>
              Book a lunch and learn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
