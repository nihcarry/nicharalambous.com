/**
 * V3 homepage copy and link targets.
 * Visible copy is word for word from the design handoff (SPEC.md).
 */
import { LUNCH_AND_LEARN_PATH } from "@/lib/lunch-and-learn";
import { OUTPUT_PARADOX_PATH, SOCIAL } from "@/lib/site";

/**
 * Current homepage primary CTA (`talk-home-hero` in the letter layout)
 * goes to /contact. Every enquire and availability button uses that target.
 */
export const ENQUIRE_HREF = "/contact";

export const KEYNOTE_HREF = OUTPUT_PARADOX_PATH;

export type NavChild = {
  href: string;
  label: string;
  external?: boolean;
};

/** Same groups and links as the live site header. */
export const NAV_GROUPS: readonly {
  id: string;
  label: string;
  links: readonly NavChild[];
}[] = [
  {
    id: "keynotes",
    label: "Keynotes",
    links: [
      { href: OUTPUT_PARADOX_PATH, label: "How to Future" },
      { href: `${OUTPUT_PARADOX_PATH}#enquire`, label: "Enquire" },
    ],
  },
  {
    id: "workshops",
    label: "Workshops",
    links: [
      { href: "/workshops", label: "All Workshops" },
      { href: "/workshops/my-week-with-ai", label: "My week with AI" },
      { href: "/workshops/executive-workflow-upgrade", label: "CEO Workflows" },
      { href: "/workshops/team-workflow-upgrade", label: "Exec Teams" },
    ],
  },
  {
    id: "coaching",
    label: "Coaching",
    links: [
      { href: "/coaching", label: "Accountability" },
      { href: "/coaching/apply", label: "Pay What You Can" },
    ],
  },
  {
    id: "content",
    label: "Content",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/#newsletter", label: "Newsletter" },
      { href: SOCIAL.youtube, label: "YouTube", external: true },
      { href: "/books", label: "Books" },
    ],
  },
  {
    id: "about",
    label: "About",
    links: [
      { href: "/about", label: "About" },
      { href: "/media", label: "Media and press" },
    ],
  },
];

export const SPEAKER_REEL_HREF = "https://www.youtube.com/watch?v=aQ6UsPH4wKk";
export const TEDX_HREF = "https://www.youtube.com/watch?v=SopFDmbznws";

export const STATS = [
  { value: "4", line1: "Business", line2: "Exits" },
  { value: "3", line1: "Books", line2: "Published" },
  { value: "20+", line1: "Years", line2: "Building" },
  { value: "16+", line1: "Years", line2: "Speaking" },
] as const;

/**
 * Principle descriptions are the live homepage copy, word for word:
 * https://www.nicharalambous.com/
 * The How to Future keynote page does not list these six descriptions.
 */
export const PRINCIPLES = [
  {
    num: "01",
    name: "Friction",
    body: "Make the repetitive work easier, and keep the friction where learning happens, because focused friction leads to deeper understanding.",
  },
  {
    num: "02",
    name: "High agency",
    body: "Give your people the trust and the room to uncover the problems, decide on the best path forward and the confidence to move without waiting for permission.",
  },
  {
    num: "03",
    name: "Radical ownership",
    body: "Nobody is waiting on others and your team is filled with people who own their own roadmap, deadlines, standards and everything in between. Strong opinions loosely held but quickly actioned. Nobody passes the buck, shifts blame or dodges responsibility.",
  },
  {
    num: "04",
    name: "Incentives",
    body: "If you judge a fish by its ability to climb a tree it will always feel like a failure. Teams are set up to fail because leadership incentivises one outcome while hoping for a different outcome and judging people on an entirely separate output. Set the appropriate incentives and watch your team win.",
  },
  {
    num: "05",
    name: "Data",
    body: "The numbers you track decide what your team pays attention to, so choose ones that reflect depth and outcomes that actually serve your customers, not only speed.",
  },
  {
    num: "06",
    name: "Experimentation",
    body: "Small bets, short cycles and permission to be wrong, so curiosity becomes a practice and trying something new is safe enough to do often.",
  },
] as const;

export const SPEAKER_REEL_ID = "aQ6UsPH4wKk";
export const TEDX_ID = "SopFDmbznws";

/** Non-breaking spaces keep "CEO or team" on one line. */
export const BOOKING_TITLE = "Booking me for your CEO\u00A0or\u00A0team?";

export const BOOKING_LEAD = "Send an enquiry and I reply within 1 business day.";

export const BOOKING_COLUMNS = ["Format", "Length", "Who it is for", "Where"] as const;

export const BOOKING_ROWS = [
  ["How to Future (keynote)", "45 minutes, including Q&A", "C-suite and leadership teams", "Virtual"],
  ["The CEO AI Session", "3 hours, after a briefing call", "The CEO, plus one exec free", "Virtual"],
  ["Senior Leaders AI Lab", "Half a day, hands-on", "Up to 10 senior leaders from one company", "Virtual"],
  ["My week with AI", "90 minutes", "Up to 20 people", "Virtual"],
] as const;

export const BOOKING_NOTE =
  "Keynotes include a pre-engagement alignment call, optional Q&A and an optional recording (licensing included), and are customised to your needs.";

export const QUOTE =
  "\u201cNic's talk was really well received by the team. Nic has the ability to deliver relateable, lasting lessons. The feedback across our business was super positive, and he left our team inspired.\u201d";

export const QUOTE_BY = "Sean Riley, CEO, Ad Dynamo";

/** Non-breaking space keeps the last two words together. */
export const ROOM_TITLE = "What happened in the\u00A0room";

/** Non-breaking space keeps "big idea" together. */
export const NEWS_TITLE = "Three good things and one big\u00A0idea";

export const NEWS_BODY =
  "Every week I share my three favourite things from the week, hand-picked by me. Then I write about at least one idea that I can't stop thinking about.";

export const NEWS_ITEMS = [
  "Things I found on YouTube, X and around the web that made me stop and smile",
  "Handmade music videos, pointless browser toys and gadgets that are odd and useful",
  "At least one idea from my week, like high standards or why a bit of friction is good for you",
] as const;

export const NEWS_BUTTON = "Send it to me";
export const NEWS_PLACEHOLDER = "Email address";
export const NEWS_SENDING = "Sending";
export const NEWS_THANKS = "Thanks, you are in.";

export const FOOTER_BLURB =
  "Keynote speaker, entrepreneur and author. Four startup exits, three books and more than 20 years of building technology\u00A0businesses.";

type FootLink = { href: string; label: string; external?: boolean };

export const FOOTER_COLUMNS: { title: string; links: readonly FootLink[] }[] = [
  {
    title: "Keynotes",
    links: [
      { href: OUTPUT_PARADOX_PATH, label: "How to Future" },
      { href: LUNCH_AND_LEARN_PATH, label: "Virtual lunch and learn" },
      { href: "/contact?interest=keynote", label: "Book a virtual keynote" },
      { href: ENQUIRE_HREF, label: "Enquire" },
    ],
  },
  {
    title: "Workshops",
    links: [
      { href: "/workshops/my-week-with-ai", label: "My week" },
      { href: "/workshops/team-workflow-upgrade", label: "Team" },
      { href: "/workshops/executive-workflow-upgrade", label: "Exec" },
      { href: "/workshops", label: "All workshops" },
    ],
  },
  {
    title: "Coaching",
    links: [
      { href: SOCIAL.nobullship, label: "No Bull Ship (8 weeks)", external: true },
      { href: "/coaching", label: "Accountability business coaching" },
    ],
  },
  {
    title: "Content",
    links: [
      { href: "/#newsletter", label: "Newsletter" },
      { href: SOCIAL.youtube, label: "YouTube", external: true },
      { href: "/blog", label: "Blog" },
      { href: "/books", label: "Books" },
      { href: "/media", label: "Media" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { href: SOCIAL.linkedin, label: "LinkedIn", external: true },
      { href: SOCIAL.youtube, label: "YouTube", external: true },
      { href: SOCIAL.x, label: "X", external: true },
    ],
  },
];
