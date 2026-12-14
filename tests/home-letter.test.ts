import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  FACTS_COPY,
  HERO_COPY,
  HOME_DESCRIPTION,
  HOME_LINKS,
  HOME_PHOTOS,
  LETTER_COPY,
  NEWS_COPY,
  OFFERS_COPY,
  PRINCIPLES_COPY,
  PROOF_COPY,
} from "../lib/home-letter";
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
  NEWS_COPY,
  HOME_LINKS,
});

test("homepage has the seven How to Future sections", () => {
  const source = readFileSync("components/site/home-letter.tsx", "utf8");
  const sections = [
    ["top", HERO_COPY.titleA],
    ["letter", LETTER_COPY.subject],
    ["principles", PRINCIPLES_COPY.title],
    ["offers", OFFERS_COPY.title],
    ["proof", PROOF_COPY.title],
    ["booking-facts", FACTS_COPY.title],
    ["newsletter", NEWS_COPY.title],
  ] as const;
  assert.equal(sections.length, 7);
  assert.doesNotMatch(source, /id="lunch"|id="close"|LUNCH_COPY|CLOSE_COPY|Want to start smaller|Want your team ready/);
  const factsAt = source.indexOf('id="booking-facts"');
  const newsAt = source.indexOf('id="newsletter"');
  assert.ok(factsAt > 0 && newsAt > factsAt);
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
  assert.equal(
    NEWS_COPY.body,
    "Every week I share my three favourite things from the week, hand-picked by me. Then I write about at least one idea that I can't stop thinking about.",
  );
  assert.match(FACTS_COPY.note, /customised/);
  assert.match(LETTER_COPY.paragraphs[1], /optimising/);
});

test("homepage buttons use the live intro call and enquiry paths", () => {
  assert.equal(HOME_LINKS.intro, INTRO_CALL_URL);
  assert.equal(HOME_LINKS.intro, "https://calendly.com/nharry/output-paradox-intro");
  assert.equal(HOME_LINKS.contact, "/contact");
  assert.equal(HOME_LINKS.keynote, "/contact?interest=keynote");
  assert.equal(HOME_LINKS.exec, "/workshops/request-a-session?offer=exec");
  assert.equal(HOME_LINKS.team, "/workshops/request-a-session?offer=team");
  assert.equal(HOME_LINKS.myWeek, "/workshops/request-a-session?offer=my-week");
  assert.equal(HOME_LINKS.about, "/about");
  assert.equal(HOME_LINKS.more, "/keynotes/output-paradox-reengage-teams");
  assert.equal(HOME_LINKS.facts, "#booking-facts");
  assert.equal(Object.hasOwn(HOME_LINKS, "lunch"), false);
  assert.equal(OFFERS_COPY.items[0].href, HOME_LINKS.keynote);
  assert.equal(OFFERS_COPY.items[1].href, HOME_LINKS.exec);
  assert.equal(OFFERS_COPY.items[2].href, HOME_LINKS.team);
  assert.equal(FACTS_COPY.rows[3].href, HOME_LINKS.myWeek);
  assert.equal(HERO_COPY.primary, "Talk to me");
  assert.equal(HERO_COPY.intro, "Book a free 20-minute intro call");
  assert.equal(OFFERS_COPY.book, "Enquire to book");
  assert.equal(NEWS_COPY.button, "Send it to me");
  assert.equal(
    `${HERO_COPY.reassureBefore}${HERO_COPY.reassureLink}${HERO_COPY.reassureAfter}`,
    "Replies within 1 business day. Booking for someone else? The quick booking facts are further down.",
  );

  const page = readFileSync("components/site/home-letter.tsx", "utf8");
  assert.match(page, /IntroCallLink/);
  assert.match(page, /HOME_LINKS\.contact/);
  assert.doesNotMatch(page, /HOME_LINKS\.lunch|book-lunch-home|talk-home-close/);
  assert.match(page, /HOME_LINKS\.facts/);
  const intro = readFileSync("components/site/checkout-cta.tsx", "utf8");
  assert.match(intro, /target="_blank"/);
  assert.match(intro, /INTRO_CALL_URL/);
});

test("homepage newsletter posts through the existing Kit helper", () => {
  const source = readFileSync("components/site/home-letter-newsletter.tsx", "utf8");
  assert.match(source, /subscribeToKit/);
  assert.match(source, /NEWS_COPY\.button/);
  assert.match(source, /name="email_address"/);
  assert.match(source, /subscribeToKit\(\{ email, firstName: "" \}\)/);
  assert.doesNotMatch(source, /substack/i);
  assert.doesNotMatch(source, /fetch\(/);
  const page = readFileSync("app/page.tsx", "utf8");
  assert.match(page, /description: HOME_DESCRIPTION/);
  assert.match(page, /\/og\/home\.png/);
});

test("homepage newsletter band uses the approved copy and list", () => {
  assert.equal(NEWS_COPY.title, "Three good things and one big\u00A0idea");
  assert.equal(NEWS_COPY.title.includes("\u00A0"), true);
  assert.equal(NEWS_COPY.title.endsWith("big\u00A0idea"), true);
  assert.deepEqual(NEWS_COPY.items, [
    "Things I found on YouTube, X and around the web that made me stop and smile",
    "Handmade music videos, pointless browser toys and gadgets that are odd and useful",
    "At least one idea from my week, like high standards or why a bit of friction is good for you",
  ]);
  assert.equal(NEWS_COPY.button, "Send it to me");

  const source = readFileSync("components/site/home-letter.tsx", "utf8");
  const css = readFileSync("app/home-letter.css", "utf8");
  assert.match(source, /<ol className="inside">/);
  assert.match(source, /className=\{index === NEWS_COPY\.items\.length - 1 \? "is-idea" : undefined\}/);
  assert.match(source, /aria-hidden="true"/);
  assert.doesNotMatch(source, /I write to you every week|eyebrow|className="pill"|className="kicker"/);
  const newsAt = source.indexOf('id="newsletter"');
  const headingAt = source.indexOf('id="news-h"', newsAt);
  const listAt = source.indexOf('className="inside"', newsAt);
  const formAt = source.indexOf("<HomeLetterNewsletter", newsAt);
  assert.ok(headingAt > newsAt && listAt > headingAt && formAt > listAt);

  assert.match(css, /#home-letter \.news h2 \{[\s\S]*text-wrap:\s*balance/);
  assert.match(css, /#home-letter \.news \.inside li\.is-idea/);
  assert.doesNotMatch(css, /#home-letter \.news \.eyebrow|\.pill\b/);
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
