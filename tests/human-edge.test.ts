import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  HUMAN_EDGE_ABOUT,
  HUMAN_EDGE_COVERS,
  HUMAN_EDGE_DETAILS,
  HUMAN_EDGE_ENQUIRE_COPY,
  HUMAN_EDGE_HERO,
  HUMAN_EDGE_INFO_BAR,
  HUMAN_EDGE_PROBLEM,
  HUMAN_EDGE_QUOTES,
  HUMAN_EDGE_TESTIMONIALS,
  KEYNOTE_ENQUIRY_FORMATS,
  formatIsoToDmy,
  keynoteEnquiryPayload,
  validateKeynoteEnquiry,
} from "../lib/human-edge";
import { enquiryMailto, postEnquiry } from "../lib/enquiry-submit";
import { ENQUIRY_ENDPOINT } from "../lib/site";

const validInput = {
  format: "lunch-and-learn",
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines Ltd",
  date: "2027-04-16",
  message: "Leadership offsite in Amsterdam",
  honey: "",
};

test("How to Future hero copy is locked and contains no em dashes", () => {
  const allStrings = JSON.stringify({
    HUMAN_EDGE_HERO,
    HUMAN_EDGE_INFO_BAR,
    HUMAN_EDGE_DETAILS,
    HUMAN_EDGE_QUOTES,
    HUMAN_EDGE_PROBLEM,
    HUMAN_EDGE_COVERS,
    HUMAN_EDGE_TESTIMONIALS,
    HUMAN_EDGE_ABOUT,
    HUMAN_EDGE_ENQUIRE_COPY,
    KEYNOTE_ENQUIRY_FORMATS,
  });
  assert.equal(allStrings.includes("\u2014"), false);
  assert.equal(`${HUMAN_EDGE_HERO.titleBefore} ${HUMAN_EDGE_HERO.titleEm}`, "How to Future");
  assert.equal(HUMAN_EDGE_HERO.subtitle, "Timeless principles to prepare teams for tomorrow.");
  assert.equal(HUMAN_EDGE_HERO.forLine, "For C-suite and leadership teams.");
  assert.equal(HUMAN_EDGE_INFO_BAR.responseText, "Replies within 1 business day");
  assert.equal(HUMAN_EDGE_INFO_BAR.deliveryText, "Virtual only");
  assert.equal(HUMAN_EDGE_DETAILS.length, 5);
  assert.equal(HUMAN_EDGE_DETAILS[0].value, "45 minutes, including Q&A");
  assert.match(HUMAN_EDGE_DETAILS[4].value, /Virtual only/);
  assert.equal(HUMAN_EDGE_DETAILS.some((item) => item.label === "Price"), false);
  assert.equal(allStrings.includes("4,500"), false);
  assert.equal(allStrings.includes("4500"), false);
  assert.equal(allStrings.includes("Vodacom"), false);
  assert.match(HUMAN_EDGE_ABOUT.lead, /Vodafone/);
  assert.equal(
    KEYNOTE_ENQUIRY_FORMATS.find((item) => item.value === "in-person"),
    undefined,
  );
  assert.match(
    KEYNOTE_ENQUIRY_FORMATS.find((item) => item.value === "virtual")?.note ?? "",
    /45 minutes, including Q&A/,
  );
  assert.match(
    KEYNOTE_ENQUIRY_FORMATS.find((item) => item.value === "lunch-and-learn")?.note ?? "",
    /^€399 ex VAT\./,
  );
  assert.equal(HUMAN_EDGE_ENQUIRE_COPY.successMessage, "Thanks, I'll be in touch by email to confirm.");
  assert.match(HUMAN_EDGE_TESTIMONIALS[1].quote, /relateable/);
  assert.deepEqual(
    KEYNOTE_ENQUIRY_FORMATS.map((item) => item.label),
    ["Lunch and share €399", "Virtual keynote"],
  );
  assert.equal(allStrings.toLowerCase().includes("quietly"), false);
  assert.equal(allStrings.toLowerCase().includes("in person"), false);
  assert.equal(allStrings.toLowerCase().includes("hybrid"), false);
});

test("How to Future metadata keeps the lunch price and drops the keynote fee", () => {
  const page = readFileSync("app/keynotes/output-paradox-reengage-teams/page.tsx", "utf8");
  assert.match(page, /Lunch and share at \$\{LUNCH_AND_LEARN_FACTS\.priceLine\}\./);
  assert.equal(page.includes("Keynotes from"), false);
  assert.equal(page.includes("4,500"), false);
  assert.equal(page.includes("4500"), false);
});

test("validates required inline enquiry fields", () => {
  assert.deepEqual(validateKeynoteEnquiry(validInput), {});
  const errors = validateKeynoteEnquiry({
    ...validInput,
    format: "unknown",
    name: " ",
    email: "not-an-email",
    company: "",
  });
  assert.deepEqual(Object.keys(errors).sort(), ["company", "email", "format", "name"]);
});

test("maps inline enquiry fields to the existing FormSubmit payload and mailto fallback", async () => {
  assert.equal(formatIsoToDmy("2027-04-16"), "16/04/2027");
  const payload = keynoteEnquiryPayload(validInput);
  assert.equal(payload.keynote, "How to Future");
  assert.equal(payload._subject, "Keynote enquiry: How to Future");
  assert.equal(payload.format, "lunch-and-learn");
  assert.equal(payload.organisation, "Analytical Engines Ltd");
  assert.equal(payload.date_from, "2027-04-16");
  assert.equal(payload.date_from_display, "16/04/2027");
  assert.equal(payload.name, "Ada Lovelace");
  assert.equal(payload.email, "ada@example.com");
  assert.equal(payload._replyto, "ada@example.com");
  assert.equal(payload._template, "table");
  assert.equal(payload._captcha, "false");
  assert.equal("_honey" in payload, false);

  let postedUrl = "";
  let postedInit: RequestInit | undefined;
  const mockFetch: typeof fetch = async (input, init) => {
    postedUrl = String(input);
    postedInit = init;
    return new Response("{}", { status: 200 });
  };

  const response = await postEnquiry(ENQUIRY_ENDPOINT, payload, mockFetch);
  assert.equal(response.ok, true);
  assert.equal(postedUrl, ENQUIRY_ENDPOINT);
  const postedBody = postedInit?.body;
  assert.ok(postedBody instanceof FormData);
  assert.equal(postedBody.get("format"), "lunch-and-learn");
  assert.equal(postedBody.get("organisation"), "Analytical Engines Ltd");

  const mailto = enquiryMailto(payload, "nic@nharry.com");
  const decoded = decodeURIComponent(mailto.split("body=")[1]);
  assert.match(decoded, /Format: Virtual lunch and learn.*\(€399 ex VAT\)/);
  assert.match(decoded, /Organisation: Analytical Engines Ltd/);
  assert.match(decoded, /Date from: 16\/04\/2027/);
});

test("keynote copy is virtual, 45 minutes, and names Vodafone", () => {
  const files = [
    "lib/human-edge.ts",
    "lib/keynotes-data.ts",
    "lib/metadata.ts",
    "app/keynotes/output-paradox-reengage-teams/page.tsx",
    "components/contextual-cta.tsx",
    "components/site/site-footer.tsx",
    "components/site/logo-strip.tsx",
    "app/media/page.tsx",
    "app/topics/[slug]/page.tsx",
    "app/blog/page.tsx",
    "app/blog/page/[page]/page.tsx",
    "app/books/page.tsx",
    "app/books/[slug]/page.tsx",
  ];
  for (const file of files) {
    const text = readFileSync(file, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/(^|[^:])\/\/.*$/gm, "$1");
    assert.doesNotMatch(text, /In-person keynote|in person or virtual|Up to 90 minutes/i, file);
    assert.doesNotMatch(text, /quietly/i, file);
    if (file !== "lib/metadata.ts") {
      assert.doesNotMatch(text, /\u2014|&mdash;|&#8212;|&#x2014;/i, file);
    }
  }
  const logos = readFileSync("components/site/logo-strip.tsx", "utf8");
  assert.match(logos, /alt: "Vodafone"/);
  assert.equal(logos.includes("Vodacom"), false);
  const footer = readFileSync("lib/home-v3.ts", "utf8");
  assert.match(footer, /\/contact\?interest=keynote/);
  assert.equal(footer.includes("In-person"), false);
  const about = readFileSync("app/about/page.tsx", "utf8");
  assert.match(about, /Standard Bank, Vodafone, Old Mutual/);
  assert.match(about, /45-minute virtual keynotes/);
  assert.match(about, /href="\/contact"/);
  assert.equal(about.includes("Vodacom"), false);
  assert.equal(about.toLowerCase().includes("quietly"), false);
  assert.doesNotMatch(about, /\u2014|&mdash;|&#8212;|&#x2014;/);
  assert.doesNotMatch(about, /Yoco[\s\S]{0,80}Present/);
});

test("inline keynote enquiry form reuses the existing enquiry handler", () => {
  const source = readFileSync("components/site/keynote-enquiry-form.tsx", "utf8");
  assert.match(source, /ENQUIRY_ENDPOINT/);
  assert.match(source, /postEnquiry/);
  assert.match(source, /finishEnquiry/);
  assert.match(source, /enquiryMailto/);
});

test("LogoStrip renders Trusted by label by default", () => {
  const source = readFileSync("components/site/logo-strip.tsx", "utf8");
  assert.match(source, /label = "Trusted by"/);
});
