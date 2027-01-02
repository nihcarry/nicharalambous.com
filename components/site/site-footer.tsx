/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
import { CookieSettingsButton } from "@/components/cookie-consent";
import { FOOTER_BLURB, FOOTER_COLUMNS } from "@/lib/home-v3";

const KEEP_LAST_PAIR = new Set([
  "Book a virtual keynote",
  "No Bull Ship (8 weeks)",
  "Accountability business coaching",
]);

function linkLabel(label: string) {
  if (!KEEP_LAST_PAIR.has(label)) return label;
  const last = label.lastIndexOf(" ");
  const prev = label.lastIndexOf(" ", last - 1);
  if (prev < 0) return <span className="keep-pair">{label}</span>;
  return (
    <>
      {label.slice(0, prev + 1)}
      <span className="keep-pair">{label.slice(prev + 1)}</span>
    </>
  );
}

function FootLinks({ links }: { links: (typeof FOOTER_COLUMNS)[number]["links"] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {linkLabel(link.label)}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  const [keynotes, workshops, coaching, content, elsewhere] = FOOTER_COLUMNS;

  return (
    <footer className="home-foot">
      <div className="band-wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="foot-wm" href="/">
              <img src="/v3/home/nh-mark-footer-white-30.svg" alt="" width={30} height={30} />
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
          <span>© {new Date().getFullYear()} Nic Haralambous</span>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy policy</a>
            <CookieSettingsButton />
            <a href="/rss.xml">RSS</a>
            <a href="/sitemap.xml">Sitemap</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
