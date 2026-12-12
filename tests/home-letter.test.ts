import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  CLOSE_COPY,
  FACTS_COPY,
  HERO_COPY,
  HOME_DESCRIPTION,
  HOME_LINKS,
  LUNCH_COPY,
  NEWS_COPY,
  OFFERS_COPY,
  PRINCIPLES_COPY,
  PROMISE_COPY,
  PROOF_COPY,
} from "../lib/home-letter";
import { LUNCH_AND_LEARN_PATH } from "../lib/lunch-and-learn";
import { INTRO_CALL_URL } from "../lib/offers";

const HOME_FILES = [
  "lib/home-letter.ts",
  "components/site/home-letter.tsx",
  "components/site/home-letter-newsletter.tsx",
  "app/home-letter.css",
  "app/page.tsx",
];

function stringsIn(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => stringsIn(item, out));
  else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => stringsIn(item, out));
  }
  return out;
}

const COPY = stringsIn({
  HERO_COPY,
  HOME_DESCRIPTION,
  PROMISE_COPY,
  PRINCIPLES_COPY,
  OFFERS_COPY,
  PROOF_COPY,
  FACTS_COPY,
  LUNCH_COPY,
  CLOSE_COPY,
  NEWS_COPY,
  HOME_LINKS,
});

test("homepage has the nine How to Future sections", () => {
  const source = readFileSync("components/site/home-letter.tsx", "utf8");
  const sections = [
    ["top", HERO_COPY.titleA],
    ["promise", PROMISE_COPY.title],
    ["principles", PRINCIPLES_COPY.title],
    ["offers", OFFERS_COPY.title],
    ["proof", PROOF_COPY.title],
    ["booking-facts", FACTS_COPY.title],
    ["lunch", LUNCH_COPY.title],
    ["close", CLOSE_COPY.title],
    ["newsletter", NEWS_COPY.title],
  ] as const;
  assert.equal(sections.length, 9);
  for (const [id, heading] of sections) {
    assert.match(source, new RegExp(`id="${id}"`));
    assert.ok(COPY.includes(heading), heading);
  }
  assert.equal(
    `${HERO_COPY.titleA} ${HERO_COPY.titleB}`,
    "Nobody can predict the future. Your business can still be ready for it.",
  );
  assert.equal(Object.hasOwn(HERO_COPY, "label"), false);
  const copyOpen = source.indexOf('<div className="copy">');
  const h1Open = source.indexOf('<h1 id="hero-h">', copyOpen);
  assert.ok(copyOpen >= 0 && h1Open > copyOpen);
  const aboveH1 = source.slice(copyOpen, h1Open);
  assert.doesNotMatch(aboveH1, /How to Future|className="series"|HERO_COPY\.label/);
  assert.match(aboveH1, /<div className="copy">\s*$/);
  assert.doesNotMatch(source, /className="series"/);
  assert.doesNotMatch(readFileSync("app/home-letter.css", "utf8"), /\.series\b/);
  assert.equal(OFFERS_COPY.items[0].title, "How to Future (keynote)");
  assert.equal(PRINCIPLES_COPY.items.length, 6);
  assert.equal(OFFERS_COPY.items.length, 3);
  assert.doesNotMatch(source, /eyebrow|section-kicker|uppercase|tracking-widest|tracking-wider/);
});

test("homepage keynote is a virtual 45-minute session and names Vodafone", () => {
  assert.equal(FACTS_COPY.rows[0].format, "How to Future (keynote)");
  assert.equal(FACTS_COPY.rows[0].length, "45 minutes, including Q&A");
  assert.deepEqual(
    FACTS_COPY.rows.map((row) => row.where),
    ["Virtual", "Virtual", "Virtual", "Virtual"],
  );
  assert.deepEqual(
    FACTS_COPY.rows.slice(1).map((row) => row.format),
    ["The CEO AI Session", "Senior Leaders AI Lab", "My week with AI"],
  );
  assert.doesNotMatch(readFileSync("lib/home-letter.ts", "utf8"), /in person|travel/i);
  assert.match(OFFERS_COPY.items[0].body, /Virtual, 45 minutes including Q&A/);
  assert.match(PROOF_COPY.p2, /16 years/);
  assert.match(PROOF_COPY.p2, /Vodafone/);
  assert.match(PROOF_COPY.quotes[0].quote, /relateable/);
  assert.match(LUNCH_COPY.body, /€399 ex VAT/);
  assert.match(NEWS_COPY.body, /favourite/);
  assert.match(FACTS_COPY.note, /customised/);
  assert.match(PROMISE_COPY.paragraphs[1], /optimising/);
});

test("homepage buttons use the live intro call, enquiry paths and lunch booking", () => {
  assert.equal(HOME_LINKS.intro, INTRO_CALL_URL);
  assert.equal(HOME_LINKS.intro, "https://calendly.com/nharry/output-paradox-intro");
  assert.equal(HOME_LINKS.contact, "/contact");
  assert.equal(HOME_LINKS.keynote, "/contact?interest=keynote");
  assert.equal(HOME_LINKS.exec, "/workshops/request-a-session?offer=exec");
  assert.equal(HOME_LINKS.team, "/workshops/request-a-session?offer=team");
  assert.equal(HOME_LINKS.myWeek, "/workshops/request-a-session?offer=my-week");
  assert.equal(HOME_LINKS.about, "/about");
  assert.equal(HOME_LINKS.more, "/keynotes/output-paradox-reengage-teams");
  assert.equal(HOME_LINKS.lunch, LUNCH_AND_LEARN_PATH);
  assert.equal(HOME_LINKS.lunch, "/keynotes/output-paradox-reengage-teams#checkout");
  assert.equal(HOME_LINKS.facts, "#booking-facts");
  assert.equal(OFFERS_COPY.items[0].href, HOME_LINKS.keynote);
  assert.equal(OFFERS_COPY.items[1].href, HOME_LINKS.exec);
  assert.equal(OFFERS_COPY.items[2].href, HOME_LINKS.team);
  assert.equal(FACTS_COPY.rows[3].href, HOME_LINKS.myWeek);
  assert.equal(HERO_COPY.primary, "Talk to me");
  assert.equal(HERO_COPY.intro, "Book a free 20-minute intro call");
  assert.equal(OFFERS_COPY.book, "Enquire to book");
  assert.equal(LUNCH_COPY.book, "Book a lunch and share");
  assert.equal(NEWS_COPY.button, "Send it to me");
  assert.equal(
    `${HERO_COPY.reassureBefore}${HERO_COPY.reassureLink}${HERO_COPY.reassureAfter}`,
    "Replies within 1 business day. Booking for someone else? The quick booking facts are further down.",
  );

  const page = readFileSync("components/site/home-letter.tsx", "utf8");
  assert.match(page, /IntroCallLink/);
  assert.match(page, /HOME_LINKS\.contact/);
  assert.match(page, /HOME_LINKS\.lunch/);
  assert.match(page, /HOME_LINKS\.facts/);
  const intro = readFileSync("components/site/checkout-cta.tsx", "utf8");
  assert.match(intro, /target="_blank"/);
  assert.match(intro, /INTRO_CALL_URL/);
});

test("homepage newsletter posts through the existing Kit helper", () => {
  const source = readFileSync("components/site/home-letter-newsletter.tsx", "utf8");
  assert.match(source, /subscribeToKit/);
  assert.match(source, /NEWS_COPY\.button/);
  assert.doesNotMatch(source, /substack/i);
  assert.doesNotMatch(source, /fetch\(/);
  const page = readFileSync("app/page.tsx", "utf8");
  assert.match(page, /description: HOME_DESCRIPTION/);
  assert.match(page, /\/og\/home\.png/);
});

test("homepage copy has no em dashes and never says quietly", () => {
  const prose = COPY.join("\n");
  assert.doesNotMatch(prose, /quietly/i);
  assert.doesNotMatch(prose, /\u2014|&mdash;|&#8212;|&#x2014;/i);
  for (const file of HOME_FILES) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /quietly/i, file);
    assert.doesNotMatch(text, /\u2014|&mdash;|&#8212;|&#x2014;/i, file);
  }
});
