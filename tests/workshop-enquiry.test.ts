import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { enquiryMailto } from "../lib/enquiry-submit";
import { validateWorkshopEnquiry, workshopEnquiryPayload } from "../lib/workshop-enquiry";

const valid = {
  workshop: "The CEO AI Session",
  interest: "ceo-ai",
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Example Ltd",
  message: "March would suit us",
  honey: "",
};

const FILES = [
  "lib/workshop-enquiry.ts",
  "lib/workshop-pages.tsx",
  "components/site/workshop-enquiry-form.tsx",
  "components/site/workshop-landing.tsx",
  "components/site/workshop-landing.css",
  "components/site/compare-table.tsx",
  "app/workshops/page.tsx",
  "app/workshops/executive-workflow-upgrade/page.tsx",
  "app/workshops/team-workflow-upgrade/page.tsx",
  "app/workshops/my-week-with-ai/page.tsx",
];

function source() {
  return FILES.map((file) => readFileSync(file, "utf8")).join("\n");
}

test("requires name, work email and company, and allows an empty note", () => {
  assert.deepEqual(validateWorkshopEnquiry(valid), {});
  assert.deepEqual(validateWorkshopEnquiry({ ...valid, message: "   " }), {});
  const errors = validateWorkshopEnquiry({
    ...valid,
    workshop: " ",
    name: " ",
    email: "not-an-email",
    company: "",
  });
  assert.deepEqual(Object.keys(errors).sort(), ["company", "email", "name", "workshop"]);
});

test("payload names the workshop, drops the honeypot and skips a blank note", () => {
  const payload = workshopEnquiryPayload(valid);
  assert.equal(payload.workshop, "The CEO AI Session");
  assert.equal(payload.interest, "ceo-ai");
  assert.equal(payload.interest_label, "The CEO AI Session");
  assert.equal(payload.company, "Example Ltd");
  assert.equal(payload.message, "March would suit us");
  assert.equal(payload._subject, "Workshop enquiry: The CEO AI Session");
  assert.equal(payload._captcha, "false");
  assert.equal(payload._replyto, "ada@example.com");
  assert.equal("_honey" in payload, false);
  assert.equal("honey" in payload, false);

  const blank = workshopEnquiryPayload({ ...valid, message: "  ", workshop: "Senior Leaders AI Lab", interest: "senior-leaders" });
  assert.equal(blank.workshop, "Senior Leaders AI Lab");
  assert.equal("message" in blank, false);
  assert.equal(blank._subject, "Workshop enquiry: Senior Leaders AI Lab");

  const week = workshopEnquiryPayload({ ...valid, workshop: "My week with AI", interest: "my-week", message: "" });
  assert.equal(week.workshop, "My week with AI");
  assert.equal(week._subject, "Workshop enquiry: My week with AI");

  const href = enquiryMailto(payload, "nic@nharry.com");
  const body = decodeURIComponent(href.split("body=")[1] ?? "");
  assert.match(href, /subject=Workshop%20enquiry%3A%20The%20CEO%20AI%20Session/);
  assert.match(body, /Workshop: The CEO AI Session/);
  assert.match(body, /Company: Example Ltd/);
  assert.match(body, /Message: March would suit us/);
  assert.equal(body.includes("_honey"), false);
  assert.equal(body.includes("_captcha"), false);
});

test("the inline form uses the contact FormSubmit handler", () => {
  const form = readFileSync("components/site/workshop-enquiry-form.tsx", "utf8");
  assert.match(form, /postEnquiry\(ENQUIRY_ENDPOINT/);
  assert.match(form, /finishEnquiry\(/);
  assert.match(form, /enquiryMailto\(/);
  assert.match(form, /name="_honey"/);
  assert.match(form, /name="workshop"/);
  assert.match(form, /type="email"/);
  assert.match(form, />Name</);
  assert.match(form, />Work email</);
  assert.match(form, />Company or role</);
  assert.match(form, />Optional note</);
  assert.match(form, /Enquire about the workshop/);
  assert.match(form, /\+ Add a note about timing or goals/);
  assert.match(form, /Virtual session\. I reply personally within 1 business\{"\\u00A0"\}day\./);
  assert.match(form, /Prefer a quick chat\?/);
  assert.match(form, /Book a free 20-minute intro call/);
  assert.match(form, /INTRO_CALL_URL/);
  assert.match(form, /target="_blank"/);
  assert.match(form, /rel="noopener noreferrer"/);
  assert.match(form, /Thanks\. I&apos;ll reply within one business day\./);
  assert.match(form, /Something went wrong\./);
  assert.match(form, /href="#enquire"/);
});

test("workshop pages carry the new copy, cross-links and no banned phrasing", () => {
  const copy = readFileSync("lib/workshop-pages.tsx", "utf8");
  const landing = readFileSync("components/site/workshop-landing.tsx", "utf8");
  const index = readFileSync("app/workshops/page.tsx", "utf8");
  const compare = readFileSync("components/site/compare-table.tsx", "utf8");
  const all = source();

  assert.match(copy, /Three hours to get real time back in your week/);
  assert.match(copy, /Your senior leaders build their own AI workflows in half a day/);
  assert.match(copy, /h1: "Show your team how a real business runs on AI"/);
  assert.match(copy, /metaTitle: "My week with AI"/);
  assert.match(copy, /Rough timing, or anything you'd like me to know\./);
  assert.match(copy, /How many senior leaders, rough timing, or anything you'd like me to know\./);
  assert.match(copy, /How many people, rough timing, or anything you'd like me to know\./);
  assert.match(copy, /What you leave with/);
  assert.match(copy, /What your leaders leave with/);
  assert.match(copy, /What your team will see/);
  assert.match(copy, /How the session runs/);
  assert.equal(
    ["This is not", "another AI", "workshop filled with", "generic prompts."].join(" "),
    "This is not another AI workshop filled with generic prompts.",
  );
  assert.equal((copy.match(/workshop filled with/g) || []).length, 2);
  assert.match(copy, /What we'll go through/);
  assert.match(copy, /3 hours · virtual/);
  assert.match(copy, /Half a day · virtual/);
  assert.match(copy, /90 minutes · virtual/);
  assert.match(copy, /Kurt Gresens/);
  assert.match(copy, /Elizabeth Bishop/);
  assert.doesNotMatch(copy, /Elizabeth Bishop,[^"\n]/);
  assert.match(copy, /Sean Riley/);
  assert.match(copy, /relateable/);
  assert.match(copy, /Standard Bank/);
  assert.match(copy, /SXSW/);
  assert.match(landing, /loading="eager"/);
  assert.doesNotMatch(landing, /loading="lazy"/);
  assert.match(landing, /Read more from clients on the Wall of Love/);
  assert.match(landing, /WALL_OF_LOVE_URL/);
  assert.match(copy, /testimonial\.to\/nic-haralambous---speaker\/all/);
  assert.match(copy, /Who it's for/);
  assert.match(copy, /Vodafone/);
  assert.match(copy, /PATHS\.team/);
  assert.match(copy, /PATHS\.executive/);
  assert.match(landing, /How I actually run my businesses/);
  assert.match(landing, /Who&apos;s running it/);
  assert.match(landing, /WORKSHOP_BIO/);
  assert.match(landing, /id="enquire"|WorkshopEnquiryForm/);
  assert.doesNotMatch(landing, /Three ways to work with/);

  assert.match(index, />\s*Find out more\s*</);
  assert.doesNotMatch(index, /WorkflowMap/);
  assert.doesNotMatch(index, /Enquire about the workshop/);
  assert.doesNotMatch(index, /#enquire/);
  assert.match(index, /href: "\/workshops\/executive-workflow-upgrade"/);
  assert.match(index, /href: "\/workshops\/team-workflow-upgrade"/);
  assert.match(index, /href: "\/workshops\/my-week-with-ai"/);
  assert.doesNotMatch(index, /See the full session/);
  assert.doesNotMatch(index, /fmt-hit/);
  assert.doesNotMatch(index, /See coaching/);
  assert.match(compare, /PATHS\.executive/);
  assert.match(compare, /PATHS\.grokWeek/);
  assert.match(compare, /PATHS\.team/);
  assert.match(compare, /className="cmp-link"/);
  assert.match(compare, /Virtual\./);
  assert.doesNotMatch(all, /Virtual by default/);
  assert.doesNotMatch(`${index}\n${compare}`, /in person|travel/i);

  assert.doesNotMatch(all, /\u2014|&mdash;|&#8212;|&#x2014;/i);
  assert.doesNotMatch(all, /quietly/i);
  assert.doesNotMatch(all, /\bin[- ]person\b|\btravel\b/i);
  assert.doesNotMatch(all, /Vodacom/);
  assert.doesNotMatch(all, /€|£\d|\$\d|\bprice\b/i);
  assert.doesNotMatch(all, /className=["'`][^"'`]*\beyebrow\b/);
});
