/**
 * Contact form. Four fields: interest, name, email, message.
 * The honeypot stays out of the payload. Dates and qualifying fields are gone.
 */

export const INTERESTS = [
  { value: "keynote", title: "Virtual keynote (How to Future)" },
  { value: "ceo-ai", title: "The CEO AI Session" },
  { value: "senior-leaders", title: "Senior Leaders AI Lab" },
  { value: "lunch-and-learn", title: "Virtual lunch and learn (€399)" },
  { value: "other", title: "Something else / Not sure yet" },
] as const;

export type InterestValue = (typeof INTERESTS)[number]["value"];

export type EnquiryInput = {
  interest: string;
  name: string;
  email: string;
  message: string;
  honey: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const KEYNOTE_TOKENS = new Set([
  "keynote",
  "virtual",
  "online",
  "in-person",
  "inperson",
  "how-to-future",
  "output-paradox",
  "output-paradox-reengage-teams",
]);

const CEO_TOKENS = new Set([
  "ceo-ai",
  "ceo",
  "exec",
  "executive",
  "executive-workflow-upgrade",
  "the-ceo-ai-session",
]);

const LEADERS_TOKENS = new Set([
  "senior-leaders",
  "senior-leaders-ai-lab",
  "team",
  "team-workflow-upgrade",
  "leaders",
]);

const LUNCH_TOKENS = new Set([
  "lunch-and-learn",
  "lunch",
  "lunch-and-learn-20",
  "lunch-and-share",
]);

const OTHER_TOKENS = new Set([
  "other",
  "unsure",
  "not-sure",
  "not-sure-yet",
  "something-else",
]);

function normaliseToken(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase().replace(/[_\s]+/g, "-");
}

/** Map a query token onto an interest chip. Unknown tokens return "". */
export function interestFromToken(value: string | null | undefined): string {
  const token = normaliseToken(value);
  if (!token) return "";
  if (KEYNOTE_TOKENS.has(token)) return "keynote";
  if (CEO_TOKENS.has(token)) return "ceo-ai";
  if (LEADERS_TOKENS.has(token)) return "senior-leaders";
  if (LUNCH_TOKENS.has(token)) return "lunch-and-learn";
  if (OTHER_TOKENS.has(token)) return "other";
  return "";
}

/**
 * Pre-select a chip from the URL.
 * `interest` wins, then legacy `format` and `offer`, then any `keynote` slug.
 * In-person keynote links land on the virtual keynote chip.
 */
export function interestFromQuery(params: { get(name: string): string | null }): string {
  const interest = interestFromToken(params.get("interest"));
  if (interest) return interest;
  const format = interestFromToken(params.get("format"));
  if (format) return format;
  const offer = interestFromToken(params.get("offer"));
  if (offer) return offer;
  if (normaliseToken(params.get("keynote"))) return "keynote";
  return "";
}

export function interestTitle(value: string): string {
  return INTERESTS.find((item) => item.value === value)?.title ?? value;
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!INTERESTS.some((item) => item.value === input.interest)) {
    errors.interest = "Choose what you're interested in.";
  }
  if (!input.name.trim()) {
    errors.name = "Add your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Add a work email address.";
  }
  if (!input.message.trim()) {
    errors.message = "Add a short note.";
  }
  return errors;
}

export function enquiryPayload(input: EnquiryInput): Record<string, string> {
  return {
    interest: input.interest,
    interest_label: interestTitle(input.interest),
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    _subject: "Enquiry from nicharalambous.com",
    _template: "table",
    _captcha: "false",
    _replyto: input.email.trim(),
  };
}
