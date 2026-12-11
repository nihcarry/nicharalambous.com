import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { enquiryPayload, interestFromQuery, validateEnquiry } from "../lib/enquiry";
import { subscribeToKit } from "../lib/kit";
import { KIT_SUBSCRIBE_URL } from "../lib/site";

const valid = {
  interest: "keynote",
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "All-hands in March",
  honey: "",
};

function params(query: string) {
  return new URLSearchParams(query);
}

test("requires interest, name, email and a note", () => {
  const errors = validateEnquiry({ ...valid, interest: "", email: "not-an-email", message: " " });
  assert.ok(errors.interest);
  assert.ok(errors.email);
  assert.ok(errors.message);
  assert.equal(errors.name, undefined);
  assert.equal(validateEnquiry(valid).email, undefined);
  assert.equal("organisation" in validateEnquiry(valid), false);
});

test("payload carries the chip, name, email and message, and drops the honeypot", () => {
  const payload = enquiryPayload(valid);
  assert.equal(payload.interest, "keynote");
  assert.equal(payload.interest_label, "Virtual keynote (How to Future)");
  assert.equal(payload.name, "Ada Lovelace");
  assert.equal(payload.email, "ada@example.com");
  assert.equal(payload.message, "All-hands in March");
  assert.equal(payload._captcha, "false");
  assert.equal("_honey" in payload, false);
  assert.equal("organisation" in payload, false);
  assert.equal("team_size" in payload, false);
  assert.equal("budget_eur_ex_vat" in payload, false);
  assert.equal("format" in payload, false);
});

test("query params pre-select a chip, including legacy format and keynote links", () => {
  assert.equal(interestFromQuery(params("interest=keynote")), "keynote");
  assert.equal(interestFromQuery(params("interest=ceo-ai")), "ceo-ai");
  assert.equal(interestFromQuery(params("interest=senior-leaders")), "senior-leaders");
  assert.equal(interestFromQuery(params("interest=lunch-and-learn")), "lunch-and-learn");
  assert.equal(interestFromQuery(params("interest=other")), "other");
  assert.equal(interestFromQuery(params("format=lunch-and-learn")), "lunch-and-learn");
  assert.equal(interestFromQuery(params("format=lunch")), "lunch-and-learn");
  assert.equal(interestFromQuery(params("format=virtual")), "keynote");
  assert.equal(interestFromQuery(params("format=in-person")), "keynote");
  assert.equal(interestFromQuery(params("format=inperson")), "keynote");
  assert.equal(interestFromQuery(params("format=unsure")), "other");
  assert.equal(interestFromQuery(params("offer=exec")), "ceo-ai");
  assert.equal(interestFromQuery(params("offer=team")), "senior-leaders");
  assert.equal(interestFromQuery(params("keynote=output-paradox-reengage-teams")), "keynote");
  assert.equal(interestFromQuery(params("interest=lunch-and-learn&format=virtual")), "lunch-and-learn");
  assert.equal(interestFromQuery(params("")), "");
});

test("contact page is the four-field form with no in-person keynote pitch", () => {
  const page = readFileSync("app/contact/page.tsx", "utf8");
  const form = readFileSync("components/site/enquiry-form.tsx", "utf8");
  const model = readFileSync("lib/enquiry.ts", "utf8");
  const copy = `${page}\n${form}\n${model}`;
  assert.match(page, /Tell me what you&apos;re looking for/);
  assert.match(page, /Send a quick note and I&apos;ll reply within one business day/);
  assert.match(page, /book a free 20-minute intro call/);
  assert.match(page, /INTRO_CALL_URL/);
  assert.match(page, /target="_blank"/);
  assert.match(page, /I read your note and reply within one business day/);
  assert.match(page, /We jump on a quick 20-minute call if it&apos;s a fit/);
  assert.match(page, /I send a simple proposal with format, date and fee/);
  assert.match(form, /What are you interested in\?/);
  assert.match(form, /INTERESTS\.map/);
  assert.match(model, /Virtual keynote \(How to Future\)/);
  assert.match(model, /The CEO AI Session/);
  assert.match(model, /Senior Leaders AI Lab/);
  assert.match(model, /Virtual lunch and learn \(€399\)/);
  assert.match(model, /Something else \/ Not sure yet/);
  assert.match(form, />Name</);
  assert.match(form, />Email</);
  assert.match(form, /Tell me a bit about your team or what you need/);
  assert.match(form, /Rough timing, audience, or whatever is on your mind\./);
  assert.match(form, /Send message/);
  assert.match(form, /name="_honey"/);
  assert.match(form, /role="radiogroup"/);
  assert.doesNotMatch(form, /name="organisation"|name="team_size"|name="audience"|name="budget"|Decision maker|In-person keynote|Date window/i);
  assert.doesNotMatch(`${page}\n${form}`, /in person|in-person keynote|quietly/i);
  assert.doesNotMatch(copy, /\u2014|&mdash;|&#8212;|&#x2014;/i);
  assert.doesNotMatch(page, /Book the lunch and learn|The lunch and learn/);
});

test("kit subscribe uses the form endpoint and a mocked fetch", async () => {
  let called = "";
  const fetchImpl: typeof fetch = async (input, init) => {
    called = String(input);
    assert.equal(init?.method, "POST");
    const body = init?.body;
    assert.ok(body instanceof FormData);
    assert.equal(body.get("email_address"), "ada@example.com");
    assert.equal(body.get("fields[first_name]"), "Ada");
    return new Response("{}", { status: 200 });
  };
  const result = await subscribeToKit(
    { email: "ada@example.com", firstName: "Ada" },
    fetchImpl,
  );
  assert.equal(result.ok, true);
  assert.equal(called, KIT_SUBSCRIBE_URL);
});
