import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  CLOSE_COPY,
  FACTS_COPY,
  HERO_COPY,
  HOME_DESCRIPTION,
  HOME_LINKS,
  HOME_PHOTOS,
  LETTER_COPY,
  LUNCH_COPY,
  NEWS_COPY,
  OFFERS_COPY,
  PRINCIPLES_COPY,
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
  LETTER_COPY,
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
    ["letter", LETTER_COPY.subject],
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
  assert.match(LETTER_COPY.paragraphs[1], /optimising/);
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

test("homepage restores the Letter A card above the six principles", () => {
  const source = readFileSync("components/site/home-letter.tsx", "utf8");
  const css = readFileSync("app/home-letter.css", "utf8");
  const page = readFileSync("app/page.tsx", "utf8");
  assert.equal(LETTER_COPY.greet, "Hello,");
  assert.equal(LETTER_COPY.subject, "Get your team ready for whatever turns up.");
  assert.equal(
    LETTER_COPY.paragraphs[0],
    "I've spent more than 20 years building technology businesses and I still can't tell you what comes next. AI is the wave in front of us today, but it won't be the last one. The businesses that are thriving have teams that are curious, own their work, take action, experiment and are rewarded for going deeper not faster. Those qualities keep working whatever the technology turns out to be.",
  );
  assert.equal(
    LETTER_COPY.paragraphs[1],
    "AI has every team in the world optimising for speed. Great, now everyone (including your competitors) is going faster. The differentiator is no longer speed but depth of knowledge, human opinion, taste and high agency.",
  );
  assert.equal(
    LETTER_COPY.highlight,
    "High trust, low process teams, incentivised to do their best work, are how your business pulls ahead.",
  );
  assert.equal(
    LETTER_COPY.closing,
    "Below are the six principles I start with when I work with leadership teams.",
  );
  assert.equal(LETTER_COPY.signature, "Nic");
  assert.equal(LETTER_COPY.name, "Nic Haralambous");
  assert.equal(HOME_PHOTOS.face, "/v3/new/nic-1722-chip.jpg");
  assert.equal(existsSync("public/v3/new/nic-1722-chip.jpg"), true);

  const letterAt = source.indexOf('id="letter"');
  const principlesAt = source.indexOf('id="principles"');
  assert.ok(letterAt > source.indexOf('id="top"'));
  assert.ok(principlesAt > letterAt);
  assert.match(source, /className="letter letter-a/);
  assert.match(source, /className="sheet"/);
  assert.match(source, /className="greet"/);
  assert.match(source, /className="subj"/);
  assert.match(source, /<mark>\{LETTER_COPY\.highlight\}<\/mark>/);
  assert.match(source, /className="script"/);
  assert.match(source, /className="pname"/);
  assert.match(source, /className="seal"/);
  assert.doesNotMatch(source, /id="promise"|PROMISE_COPY|className="sec promise"/);

  const faceAt = source.indexOf('className="face"');
  const faceTag = source.slice(source.lastIndexOf("<img", faceAt), source.indexOf("/>", faceAt));
  assert.match(faceTag, /HOME_PHOTOS\.face/);
  assert.match(faceTag, /loading="eager"/);
  assert.match(faceTag, /decoding="sync"/);
  assert.doesNotMatch(faceTag, /loading="lazy"|data-src/);

  assert.match(css, /#home-letter \.letter-a \.sheet/);
  assert.match(css, /#home-letter \.letter-a mark/);
  assert.match(css, /#home-letter \.sign \.face/);
  assert.match(css, /--script:/);
  assert.match(page, /Mrs_Saint_Delafield/);
  assert.match(page, /--font-signature/);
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
