import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { HOME_DESCRIPTION } from "../lib/home-letter";
import {
  BOOKING_NOTE,
  BOOKING_ROWS,
  BOOKING_TITLE,
  ENQUIRE_HREF,
  NEWS_BODY,
  NEWS_BUTTON,
  NEWS_ITEMS,
  NEWS_TITLE,
  PRINCIPLES,
  QUOTE,
  SPEAKER_REEL_ID,
  TEDX_ID,
} from "../lib/home-v3";

const HOME_FILES = [
  "lib/home-v3.ts",
  "components/site/home-v3.tsx",
  "components/site/home-v3-nav.tsx",
  "components/site/home-v3-newsletter.tsx",
  "components/site/home-v3-principles.tsx",
  "components/site/home-v3-videos.tsx",
  "app/home-v3.css",
  "app/page.tsx",
];

test("homepage metadata stays as complete as the previous page", () => {
  const page = readFileSync("app/page.tsx", "utf8");
  assert.match(page, /description: HOME_DESCRIPTION/);
  assert.match(page, /organizationJsonLd/);
  assert.match(page, /\/og\/home\.png/);
  assert.match(page, /canonical: HOME_URL/);
  assert.match(page, /summary_large_image/);
  assert.equal(
    HOME_DESCRIPTION.includes("Nobody can predict the future."),
    true,
  );
});

test("homepage enquire and availability buttons use the current contact target", () => {
  assert.equal(ENQUIRE_HREF, "/contact");
  const page = readFileSync("components/site/home-v3.tsx", "utf8");
  const nav = readFileSync("components/site/home-v3-nav.tsx", "utf8");
  assert.match(page, /id="enquire-home-hero"/);
  assert.match(page, /id="enquire-home-booking"/);
  assert.match(page, /href=\{ENQUIRE_HREF\}/);
  assert.match(nav, /href=\{ENQUIRE_HREF\}/);
  assert.match(page, /href="#watch"/);
  assert.match(page, /id="watch"/);
});

test("homepage video tiles play in the tile and the keynote link stays", () => {
  assert.equal(SPEAKER_REEL_ID, "aQ6UsPH4wKk");
  assert.equal(TEDX_ID, "SopFDmbznws");
  const videos = readFileSync("components/site/home-v3-videos.tsx", "utf8");
  assert.match(videos, /youtube-nocookie\.com\/embed\/\$\{tile\.id\}\?autoplay=1/);
  assert.match(videos, /allow="autoplay; encrypted-media; picture-in-picture; fullscreen"/);
  assert.match(videos, /allowFullScreen/);
  assert.match(videos, /useState\(false\)/);
  assert.doesNotMatch(videos, /iframe_api|youtube\.com\/watch/);
  const page = readFileSync("components/site/home-v3.tsx", "utf8");
  assert.match(page, /HomeV3Videos/);
  assert.match(page, /href=\{KEYNOTE_HREF\}/);
  assert.match(page, /See the keynote/);
  assert.doesNotMatch(page, /SPEAKER_REEL_HREF|TEDX_HREF/);
});

test("principles open from the live homepage descriptions", () => {
  const source = readFileSync("components/site/home-v3-principles.tsx", "utf8");
  assert.match(source, /aria-expanded=\{isOpen\}/);
  assert.match(source, /aria-controls=\{panelId\}/);
  assert.match(source, /type="button"/);
  assert.match(source, /new Set\(\)/);
  assert.equal(PRINCIPLES.length, 6);
  assert.equal(
    PRINCIPLES[0].body,
    "Make the repetitive work easier, and keep the friction where learning happens, because focused friction leads to deeper understanding.",
  );
  assert.equal(
    PRINCIPLES[5].body,
    "Small bets, short cycles and permission to be wrong, so curiosity becomes a practice and trying something new is safe enough to do often.",
  );
  for (const item of PRINCIPLES) {
    assert.equal(item.body.length > 0, true, item.name);
  }
});

test("homepage newsletter posts through the existing Kit helper", () => {
  const source = readFileSync("components/site/home-v3-newsletter.tsx", "utf8");
  assert.match(source, /subscribeToKit/);
  assert.match(source, /name="email_address"/);
  assert.match(source, /subscribeToKit\(\{ email, firstName: "" \}\)/);
  assert.match(source, /font-size is set in css|type="email"/);
  assert.doesNotMatch(source, /substack/i);
  assert.doesNotMatch(source, /fetch\(/);
  assert.equal(NEWS_BUTTON, "Send it to me");
  const css = readFileSync("app/home-v3.css", "utf8");
  assert.match(css, /\.news-form input \{[\s\S]*font-size: 16px/);
});

test("homepage copy is the V3 handoff, virtual only, with no em dashes or quietly", () => {
  assert.equal(BOOKING_ROWS[0][0], "How to Future (keynote)");
  assert.equal(BOOKING_ROWS[0][1], "45 minutes, including Q&A");
  assert.deepEqual(
    BOOKING_ROWS.map((row) => row[3]),
    ["Virtual", "Virtual", "Virtual", "Virtual"],
  );
  assert.match(BOOKING_NOTE, /customised/);
  assert.equal(BOOKING_TITLE.includes("\u00A0"), true);
  assert.equal(NEWS_TITLE, "Three good things and one big\u00A0idea");
  assert.equal(
    NEWS_BODY,
    "Every week I share my three favourite things from the week, hand-picked by me. Then I write about at least one idea that I can't stop thinking about.",
  );
  assert.equal(NEWS_ITEMS.length, 3);
  assert.match(QUOTE, /relateable/);
  assert.match(readFileSync("components/site/home-v3.tsx", "utf8"), /How to/);
  assert.match(readFileSync("components/site/home-v3.tsx", "utf8"), /Future\./);
  assert.doesNotMatch(readFileSync("components/site/home-v3.tsx", "utf8"), /eyebrow|className="pill"|className="kicker"/);

  for (const file of HOME_FILES) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /quietly/i, file);
    assert.doesNotMatch(text, /\u2014|&mdash;|&#8212;|&#x2014;/i, file);
    assert.doesNotMatch(text, /in[- ]person|hybrid/i, file);
  }
});

test("homepage nav and footer are not the shared site chrome", () => {
  const nav = readFileSync("components/site/site-nav.tsx", "utf8");
  const foot = readFileSync("components/conditional-footer.tsx", "utf8");
  assert.match(nav, /pathname === "\/"\) return null/);
  assert.match(foot, /pathname === "\/"\) return null/);
  assert.match(readFileSync("components/site/home-v3.tsx", "utf8"), /<HomeV3Nav/);
  assert.match(readFileSync("components/site/home-v3.tsx", "utf8"), /<footer className="home-foot">/);
});
