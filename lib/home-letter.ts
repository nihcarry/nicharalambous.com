/**
 * Homepage copy for the How to Future refocus.
 * Strings are Nic's words. Do not reword them.
 */
import { KEYNOTE_ENQUIRY_PATH, sessionRequestHref } from "@/lib/checkout-links";
import { LUNCH_AND_LEARN_PATH } from "@/lib/lunch-and-learn";
import { INTRO_CALL_URL } from "@/lib/offers";

export const HOME_LINKS = {
  contact: "/contact",
  intro: INTRO_CALL_URL,
  keynote: KEYNOTE_ENQUIRY_PATH,
  exec: sessionRequestHref("executive-workflow-upgrade"),
  team: sessionRequestHref("team-workflow-upgrade"),
  myWeek: sessionRequestHref("my-week-with-grok-bot"),
  about: "/about",
  more: "/keynotes/output-paradox-reengage-teams",
  lunch: LUNCH_AND_LEARN_PATH,
  facts: "#booking-facts",
} as const;

export const HOME_PHOTOS = {
  hero: "/v3/nic-hero-4-hd.webp",
  heroWidth: 682,
  heroHeight: 1024,
  heroAlt: "Nic Haralambous speaking, one hand held out",
  /** Face chip on the Letter A card. */
  face: "/v3/new/nic-1722-chip.jpg",
  faceAlt: "Nic Haralambous",
  /** Monogram on the letter sheet. */
  seal: "/favicon.svg",
  bio: "/v3/new/bio-exec-07.jpg",
  bioAlt: "Nic Haralambous with his arms crossed",
} as const;

export const HERO_COPY = {
  titleA: "Nobody can predict the future.",
  titleB: "Your business can still be ready for it.",
  subhead:
    "I work with CEOs and executive teams to understand how to evolve their businesses and stay just one step ahead of the incoming tech. You don't need to predict the future, your team needs to be equipped to handle whatever comes their way.",
  primary: "Talk to me",
  intro: "Book a free 20-minute intro call",
  reassureBefore: "Replies within 1 business day. Booking for someone else? The ",
  reassureLink: "quick booking facts",
  reassureAfter: " are further down.",
} as const;

export const HOME_DESCRIPTION = `${HERO_COPY.titleA} ${HERO_COPY.titleB} ${HERO_COPY.subhead}`;

export const LETTER_COPY = {
  greet: "Hello,",
  subject: "Get your team ready for whatever turns up.",
  paragraphs: [
    "I've spent more than 20 years building technology businesses and I still can't tell you what comes next. AI is the wave in front of us today, but it won't be the last one. The businesses that are thriving have teams that are curious, own their work, take action, experiment and are rewarded for going deeper not faster. Those qualities keep working whatever the technology turns out to be.",
    "AI has every team in the world optimising for speed. Great, now everyone (including your competitors) is going faster. The differentiator is no longer speed but depth of knowledge, human opinion, taste and high agency.",
  ],
  highlight:
    "High trust, low process teams, incentivised to do their best work, are how your business pulls ahead.",
  closing: "Below are the six principles I start with when I work with leadership teams.",
  signature: "Nic",
  name: "Nic Haralambous",
} as const;

export const PRINCIPLES_COPY = {
  title: "Six principles to get you started",
  items: [
    {
      title: "1. Friction",
      body: "Make the repetitive work easier, and keep the friction where learning happens, because focused friction leads to deeper understanding.",
    },
    {
      title: "2. High agency",
      body: "Give your people the trust and the room to uncover the problems, decide on the best path forward and the confidence to move without waiting for permission.",
    },
    {
      title: "3. Radical ownership",
      body: "Nobody is waiting on others and your team is filled with people who own their own roadmap, deadlines, standards and everything in between. Strong opinions loosely held but quickly actioned. Nobody passes the buck, shifts blame or dodges responsibility.",
    },
    {
      title: "4. Incentives",
      body: "If you judge a fish by its ability to climb a tree it will always feel like a failure. Teams are set up to fail because leadership incentivises one outcome while hoping for a different outcome and judging people on an entirely separate output. Set the appropriate incentives and watch your team win.",
    },
    {
      title: "5. Data",
      body: "The numbers you track decide what your team pays attention to, so choose ones that reflect depth and outcomes that actually serve your customers, not only speed.",
    },
    {
      title: "6. Experimentation",
      body: "Small bets, short cycles and permission to be wrong, so curiosity becomes a practice and trying something new is safe enough to do often.",
    },
  ],
} as const;

export const OFFERS_COPY = {
  title: "The keynote gives your people the principles. The workshops put them to work.",
  unsure: "Not sure which one fits? Book a free 20-minute intro call",
  book: "Enquire to book",
  items: [
    {
      title: "How to Future (keynote)",
      body: "Timeless principles to prepare teams for tomorrow, for C-suite and leadership teams. Virtual, 45 minutes including Q&A.",
      href: HOME_LINKS.keynote,
      id: "enquire-keynote-home",
    },
    {
      title: "The CEO AI Session",
      body: "Workshops focused on your own week of work, after a briefing call, so you get real time back and see how AI can change your business. Bring one exec along free.",
      href: HOME_LINKS.exec,
      id: "enquire-exec-home",
    },
    {
      title: "Senior Leaders AI Lab",
      body: "Half a day workshop, hands-on, where up to 10 of your senior leaders each build workflows on their own work and leave with something running.",
      href: HOME_LINKS.team,
      id: "enquire-team-home",
    },
  ],
} as const;

export const PROOF_COPY = {
  title:
    "I've built and sold four companies, written three books (two best-sellers) and shipped products and apps to millions of users around the world.",
  p1: "I've been building businesses since I was 16, and I've spent more than 20 years building technology businesses and learning through failure and success. I use AI tools to run multiple businesses every day, and help leaders rethink business processes for the new landscape we're all walking.",
  p2: "My professional speaking career began over 16 years ago and since then I have spoken at conferences and events around the world, including SXSW and for teams at Standard Bank, Vodafone, Sage, Old Mutual, Nedbank and many more.",
  link: "Read the full story",
  roomTitle: "What happened in the room",
  quotes: [
    {
      quote:
        "\u201cNic's talk was really well received by the team. Nic has the ability to deliver relateable, lasting lessons. The feedback across our business was super positive, and he left our team inspired.\u201d",
      who: "Sean Riley, CEO, Ad Dynamo",
    },
    {
      quote:
        "\u201cThank you for bringing such important insights, energy, and engagement to a topic that truly matters to our team.\u201d",
      who: "Outsystems",
    },
  ],
  more: "More from the people who booked it",
} as const;

export const FACTS_COLUMNS = ["Format", "Length", "Who it is for", "Where", "How to book"] as const;

export const FACTS_COPY = {
  title: "Booking me for your CEO or team?",
  lead: "Send an enquiry and I reply within 1 business day.",
  book: "Enquire to book",
  rows: [
    {
      format: "How to Future (keynote)",
      length: "45 minutes, including Q&A",
      who: "C-suite and leadership\u00A0teams",
      where: "Virtual",
      href: HOME_LINKS.keynote,
    },
    {
      format: "The CEO AI Session",
      length: "3 hours, after a briefing call",
      who: "The CEO, plus one exec free",
      where: "Virtual",
      href: HOME_LINKS.exec,
    },
    {
      format: "Senior Leaders AI Lab",
      length: "Half a day, hands-on",
      who: "Up to 10 senior leaders from one company",
      where: "Virtual",
      href: HOME_LINKS.team,
    },
    {
      format: "My week with AI",
      length: "90 minutes",
      who: "Up to 20 people",
      where: "Virtual",
      href: HOME_LINKS.myWeek,
    },
  ],
  note: "Keynotes include a pre-engagement alignment call, optional Q&A and an optional recording (licensing included), and are customised to your needs.",
  button: "Talk to me",
} as const;

export const LUNCH_COPY = {
  title: "Want to start smaller? Book a lunch and share",
  body: "A 20-minute talk plus Q&A, live on Zoom, Teams or Meet, for any team size. €399 ex VAT. Wednesdays or Fridays, starting 11:00, 12:00 or 13:00 Amsterdam time, booked at least 7 days ahead.",
  book: "Book a lunch and share",
} as const;

export const CLOSE_COPY = {
  title: "Want your team ready for what's next? Let's talk.",
  button: "Talk to me",
} as const;

export const NEWS_COPY = {
  title: "I write to you every week",
  body: "Every week I'll send you my three favourite things from the week and at least one idea that I can't stop thinking about.",
  button: "Send it to me",
  placeholder: "Email address",
  sending: "Sending",
  thanks: "Thanks, you are in.",
} as const;
