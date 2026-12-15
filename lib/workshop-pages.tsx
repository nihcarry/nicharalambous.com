import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { LUNCH_AND_LEARN_PATH } from "@/lib/lunch-and-learn";
import { executiveWorkshopJsonLd, grokWeekJsonLd, PATHS, teamWorkshopJsonLd } from "@/lib/offers";

const KEYNOTE_PATH = "/keynotes/output-paradox-reengage-teams";

export const WALL_OF_LOVE_URL = "https://testimonial.to/nic-haralambous---speaker/all";

export const WORKSHOP_BIO =
  "I've been building businesses since I was 16, sold four of them and written three books. I've spent more than 20 years building technology businesses, and spoken for teams at Standard Bank, Vodafone, Sage, Old Mutual and Nedbank.";

export const WORKSHOP_STATS = [
  { value: "4", label: "startup exits" },
  { value: "3", label: "books" },
  { value: "20+", label: "years building" },
  { value: "16+", label: "years speaking" },
] as const;

export const WORKSHOP_CREDENTIALS = [
  "Standard Bank",
  "Vodafone",
  "Sage",
  "Old Mutual",
  "Nedbank",
  "SXSW",
] as const;

export type WorkshopStep = { title: string; body: string };
export type WorkshopFaq = { question: string; answer: ReactNode };

export type WorkshopTestimonial = {
  quote: string;
  name: string;
  role?: string;
  initials: string;
};

export type WorkshopMap = {
  desktop: string;
  mobile: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type WorkshopPageData = {
  path: string;
  name: string;
  interest: string;
  metaTitle: string;
  description: string;
  socialTitle: string;
  jsonLd: Parameters<typeof JsonLd>[0]["data"];
  h1: string;
  subhead: string;
  leaveHeading: string;
  leave: readonly string[];
  format: string;
  notePlaceholder: string;
  questions: readonly string[];
  questionsClose: string;
  proof: readonly string[];
  testimonial: WorkshopTestimonial;
  map: WorkshopMap;
  interruptLead: string;
  interruptBody: string;
  stepsHeading: string;
  duration: string;
  steps: readonly WorkshopStep[];
  audienceHeading: string;
  audience: ReactNode;
  faqs: readonly WorkshopFaq[];
  photo: string;
  photoAlt: string;
  ctaTitle: string;
  ctaPoints: readonly string[];
  stickyDetail: string;
  stickyId: string;
};

function WLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="ws-link" href={href}>
      {children}
    </a>
  );
}

function WhoItem({ lead, rest }: { lead: string; rest: string }) {
  return (
    <li>
      <strong>{lead}</strong> {rest}
    </li>
  );
}

const SHARED_PROOF_LEAD =
  "I use AI tools to run multiple businesses every day, from one chat with a team of bots around me. One routes the work, each business has a bot that owns it, and specialists handle writing, design, engineering, video, ads, invoices and meeting notes. Nothing important goes out unless I say yes.";

export const ceoWorkshop: WorkshopPageData = {
  path: PATHS.executive,
  name: "The CEO AI Session",
  interest: "ceo-ai",
  metaTitle: "The CEO AI Session",
  description:
    "Three hours to get real time back in your week. Built on your own work, in the AI tools you already use, with one exec free. Virtual.",
  socialTitle: "The CEO AI Session | Nic Haralambous",
  jsonLd: executiveWorkshopJsonLd(),
  h1: "Three hours to get real time back in your week",
  subhead:
    "The CEO AI Session is built for you after a briefing call. We review how your week works today, then build the upgrade live, on your own work, in the AI tools your business already uses. Bring one exec along for free.",
  leaveHeading: "What you leave with",
  leave: [
    "Real time back in your week, because the work around the work goes to AI.",
    "An upgrade built on your own work during the session, running when we finish.",
    "A clear view of where your week goes, from a review of your current workflow.",
    "Your COO or another senior leader alongside you, on a free seat, so you don't have to translate the value afterwards.",
  ],
  format: "3 hours, hands-on. One to one, plus one exec free. Virtual.",
  notePlaceholder: "Rough timing, or anything you'd like me to know.",
  questions: [
    "Are you curious about AI, but still running your own week the way you did two years ago?",
    "Have you sat through AI demos and training, and still not changed how one real piece of your own work gets done?",
    "Would it help to have your COO or another senior leader see the change happen on your week, with you?",
  ],
  questionsClose:
    "If you nodded at any of those, this session is for you. In my experience, once a CEO sees a new workflow free up time for them, they can't stop working with AI.",
  proof: [
    SHARED_PROOF_LEAD,
    "In this session I show you which of those practices hold up, and we put them to work on your week.",
  ],
  testimonial: {
    quote:
      'Practical, useful and actionable for all levels of our associates and it provided us a road map for further developing a culture of curiosity at Wipfli. One partner called Nic\'s talk "the best and most inspirational presentation I\'ve ever attended"',
    name: "Kurt Gresens",
    role: "CEO, Wipfli",
    initials: "KG",
  },
  map: {
    desktop: "/workshops/maps/executive-workflow-upgrade-map.png",
    mobile: "/workshops/maps/executive-workflow-upgrade-map-mobile.png",
    width: 1200,
    height: 712,
    alt: "Workflow map of The CEO AI Session: six steps over three hours, from briefing call to leaving with the upgrade running, and an example of where a CEO's week goes before and after.",
    caption: "Example map. In the session we build yours on your own week.",
  },
  interruptLead: "This is not another AI workshop filled with generic prompts.",
  interruptBody:
    "The three hours go on your week: your routines, your real work and the tools you already use. You'll leave motivated to build, and ready to swap the old ways of working for bolder, better ones.",
  stepsHeading: "How the session runs",
  duration: "3 hours · virtual",
  steps: [
    {
      title: "Briefing call.",
      body: "We talk through your setup, your level with AI and where we'll focus.",
    },
    {
      title: "Setup.",
      body: "I work with you to set things up in the AI tools your business already uses.",
    },
    {
      title: "Review your workflow.",
      body: "We find where your week goes, and which work around the work AI can take on.",
    },
    {
      title: "See what holds up.",
      body: "I show you how I use AI every day, and we work through what you're most curious to explore.",
    },
    {
      title: "Build the upgrade live.",
      body: "We build the changes on your own week of work, and I tell you what I think about how you work while we do it.",
    },
    {
      title: "Leave with it running.",
      body: "You finish with the upgrade running, and your exec has seen it happen.",
    },
  ],
  audienceHeading: "Who this is for",
  audience: (
    <>
      <ul className="ws-who">
        <WhoItem lead="CEOs" rest="who want real time back in their week." />
        <WhoItem
          lead="Founders running a company"
          rest="who want to see how AI can change their business and their teams."
        />
      </ul>
      <p className="ws-follow">
        It&apos;s built for one leader per session, plus one exec for free. If you want more of your senior leaders in the room, the{" "}
        <WLink href={PATHS.team}>Senior Leaders AI Lab</WLink> is the better fit.
      </p>
    </>
  ),
  faqs: [
    {
      question: "Do I need to know AI tools already?",
      answer: "No. The briefing call tells me where you are today, and I build the session around that.",
    },
    {
      question: "We use Claude or ChatGPT. Do I need to switch?",
      answer: "No. We work in the AI tools your business already uses.",
    },
    {
      question: "Can I bring someone from my team?",
      answer: (
        <>
          Yes, one exec for free, usually your COO or another senior leader. For a bigger group, book the{" "}
          <WLink href={PATHS.team}>Senior Leaders AI Lab</WLink>.
        </>
      ),
    },
    {
      question: "Is the session virtual?",
      answer: "Yes. The session is virtual.",
    },
  ],
  photo: "/v3/new/bio-exec-07.jpg",
  photoAlt: "Nic Haralambous, portrait",
  ctaTitle: "Get real time back in your week",
  ctaPoints: [
    "3 hours, hands-on, on your own week of work.",
    "One to one, plus one exec on a free seat.",
    "Virtual. You finish with the upgrade running.",
  ],
  stickyDetail: "3 hours, plus one exec free",
  stickyId: "buy-exec-sticky",
};

export const leadersWorkshop: WorkshopPageData = {
  path: PATHS.team,
  name: "Senior Leaders AI Lab",
  interest: "senior-leaders",
  metaTitle: "Senior Leaders AI Lab",
  description:
    "Your senior leaders build their own AI workflows in half a day. Up to 10 people from one company, on their own work. Virtual.",
  socialTitle: "Senior Leaders AI Lab | Nic Haralambous",
  jsonLd: teamWorkshopJsonLd(),
  h1: "Your senior leaders build their own AI workflows in half a day",
  subhead:
    "A hands-on workshop for up to 10 senior leaders from one company. Each of them brings real work they do every week and builds their own workflows on it with me, keeping ownership of the thinking while AI does the work around the work.",
  leaveHeading: "What your leaders leave with",
  leave: [
    "A workflow each leader built on their own real work, running by the end of the half day.",
    "Hands-on practice across the workflows an executive actually cares about, from research and content to meeting management.",
    "Their ideas, opinions, taste and creativity still theirs, with AI doing the work around the work.",
    "Nothing to switch: we set up beforehand in the AI tools your business already uses.",
  ],
  format: "Half a day, hands-on. Up to 10 senior leaders from one company, senior leaders only. Virtual.",
  notePlaceholder: "How many senior leaders, rough timing, or anything you'd like me to know.",
  questions: [
    "Have your senior leaders been handed AI tools and told to get on with it, while their week still runs the way it did two years ago?",
    "Are your leaders using AI for quick answers, but not yet for the report, the follow-ups or the meeting prep that keep eating their hours?",
    "Do you want your leaders to get hands-on with AI without handing over their ideas, opinions and taste?",
  ],
  questionsClose:
    "If you nodded at any of those, this session is for you. I think senior leaders need to get properly hands-on with workflow automation, on their own work.",
  proof: [
    SHARED_PROOF_LEAD,
    "The lab uses the same idea with your leaders: AI takes the work around the work, and the thinking and the decisions stay with them.",
  ],
  testimonial: {
    quote:
      "Having Nic facilitate the session was invaluable, and allowed for the level of discussion that was required from the workshop for the day. Nic's questions and discussion triggers allowed the team to really interrogate where we are now rather just continue to assume that we're developing a strategy from a known starting point.",
    name: "Elizabeth Bishop",
    initials: "EB",
  },
  map: {
    desktop: "/workshops/maps/team-workflow-upgrade-map.png",
    mobile: "/workshops/maps/team-workflow-upgrade-map-mobile.png",
    width: 1200,
    height: 712,
    alt: "Workflow map of the Senior Leaders AI Lab: five steps over half a day, and an example of what each leader brings, builds and keeps ownership of.",
    caption: "Example map. Your leaders bring their own work on the day.",
  },
  interruptLead: "This is not another AI workshop filled with generic prompts.",
  interruptBody:
    "I'm not presenting at your leaders. Each of them brings real work they do every week, and builds on it while I help. I'd rather your leaders leave with one workflow they actually use than ten ideas they never get to.",
  stepsHeading: "How the session runs",
  duration: "Half a day · virtual",
  steps: [
    {
      title: "Setup before the day.",
      body: "I work with your organisation to set things up in the AI tools you already use.",
    },
    {
      title: "Bring real work.",
      body: "Each leader arrives with real work they do every week.",
    },
    {
      title: "Walk through the executive workflows.",
      body: "Marketing, content, research, development and design, product iterations, opportunity hunting, outreach, customer interviews, video editing, meeting management and outcomes-based engagement with staff and with AI.",
    },
    {
      title: "Build on their own work.",
      body: "Each leader builds their own workflows on the work they brought, and I'm there helping.",
    },
    {
      title: "Leave with something running.",
      body: "Each leader finishes the half day with a workflow running on their own work, and the thinking still theirs.",
    },
  ],
  audienceHeading: "Who this is for",
  audience: (
    <>
      <ul className="ws-who">
        <WhoItem
          lead="Senior leaders, usually 35 and older"
          rest="who want to get properly hands-on with workflow automation on their own work."
        />
        <WhoItem
          lead="CEOs and leadership teams"
          rest="who want up to 10 of their senior leaders building together."
        />
      </ul>
      <p className="ws-follow">
        It isn&apos;t for a whole department or an all-hands; for a bigger group, the{" "}
        <WLink href={LUNCH_AND_LEARN_PATH}>lunch and learn</WLink> or a{" "}
        <WLink href={KEYNOTE_PATH}>keynote</WLink> is the better fit. For the CEO&apos;s own week, one to one, that&apos;s{" "}
        <WLink href={PATHS.executive}>The CEO AI Session</WLink>.
      </p>
    </>
  ),
  faqs: [
    {
      question: "How is this different from the lunch and learn?",
      answer: (
        <>
          The <WLink href={LUNCH_AND_LEARN_PATH}>lunch and learn</WLink> is a 45-minute How to Future slot for a wider group: a 20-minute talk plus Q&amp;A. This is a half day of building on their own work.
        </>
      ),
    },
    {
      question: "Do we need anything set up before the session?",
      answer: "No. I work with your organisation beforehand to set things up in the AI tools you already use.",
    },
    {
      question: "What if we use Claude or ChatGPT, or limit which AI tools we can use?",
      answer: "You don't need to switch tools. If you use Claude or ChatGPT, I can adapt to those.",
    },
    {
      question: "How many people can we bring?",
      answer: "Up to 10 senior leaders, all from one company.",
    },
    {
      question: "Is the session virtual?",
      answer: "Yes. The session is virtual.",
    },
  ],
  photo: "/v3/new/bio-team-10.jpg",
  photoAlt: "Nic Haralambous, portrait",
  ctaTitle: "Get your senior leaders building with AI",
  ctaPoints: [
    "Half a day, hands-on, on their own work.",
    "Up to 10 senior leaders from one company.",
    "Virtual. Each leader leaves with a workflow running.",
  ],
  stickyDetail: "Half a day, up to 10 senior leaders",
  stickyId: "buy-team-sticky",
};

export const weekWorkshop: WorkshopPageData = {
  path: PATHS.grokWeek,
  name: "My week with AI",
  interest: "my-week",
  metaTitle: "My week with AI",
  description:
    "A 90-minute virtual show-and-tell for up to 20 people. Your team sees how I work with AI every day, on real work.",
  socialTitle: "My week with AI | Nic Haralambous",
  jsonLd: grokWeekJsonLd(),
  h1: "Show your team how a real business runs on AI",
  subhead:
    "A 90-minute virtual show-and-tell for up to 20 people from your organisation. Your team sees how I work with AI every day, on my real work, and what's out there for them to do.",
  leaveHeading: "What your team will see",
  leave: [
    "How I run several businesses from one chat, with AI handling work across content, operations, admin and product.",
    "What AI does for me every week, with nothing staged.",
    "How I stay in control of what goes out.",
    "What your team could do with the same approach, before anyone builds anything of their own.",
  ],
  format: "90 minutes. Up to 20 people, one organisation. Virtual.",
  notePlaceholder: "How many people, rough timing, or anything you'd like me to know.",
  questions: [
    "Have you bought AI tools, run a few training sessions, and still can't point to a week of work that actually changed?",
    "Are your people using ChatGPT on the side, while the real work still lives in inboxes, slide decks and status meetings?",
    "Do you want your team to see a working setup, on real work, before you ask them to build one of their own?",
  ],
  questionsClose:
    "If you nodded at any of those, this session is for you. I think the quickest way to get a team moving is to show them what working with AI looks like when it's already in the business, not when it's still a slide.",
  proof: [
    "I use AI tools to run multiple businesses every day, from one chat with a team of bots around me.",
    "One routes the work, each business has a bot that owns it, and specialists handle writing, design, engineering, video, ads, invoices and meeting notes. Nothing important goes out unless I say yes.",
  ],
  testimonial: {
    quote:
      "Nic's talk was really well received by the team. Nic has the ability to deliver relateable, lasting lessons. The feedback across our business was super positive, and he left our team inspired.",
    name: "Sean Riley",
    role: "CEO, Ad Dynamo",
    initials: "SR",
  },
  map: {
    desktop: "/workshops/maps/my-week-with-ai-map.png",
    mobile: "/workshops/maps/my-week-with-ai-map-mobile.png",
    width: 1200,
    height: 726,
    alt: "Map of Nic's AI setup: one chat, a router bot, a bot per business and specialist bots, with nothing important going out without his yes, plus the five parts of the 90-minute session.",
    caption: "My real setup, simplified.",
  },
  interruptLead: "This is not another AI demo filled with prompts.",
  interruptBody:
    "Your people watch, ask questions and see my setup working. They leave with a clear picture of what's possible, and what they might build next, without building anything in the session.",
  stepsHeading: "What we'll go through",
  duration: "90 minutes · virtual",
  steps: [
    {
      title: "Where you are.",
      body: "Where your team is with AI today, and what they'll see.",
    },
    {
      title: "A tour of my week.",
      body: "How I actually work with AI across my businesses, live and on my real work.",
    },
    {
      title: "What's working.",
      body: "The parts of the setup that hold up day to day, and why.",
    },
    {
      title: "Lessons learned.",
      body: "What I've learned along the way, including what I'd do differently.",
    },
    {
      title: "Back to your team.",
      body: "What's out there for your team to do with the same approach, then live Q&A.",
    },
  ],
  audienceHeading: "Who it's for",
  audience: (
    <>
      <ul className="ws-who ws-who-single">
        <li>
          Leadership teams and teams, up to 20 people from one organisation, who want to see real AI work in practice before anyone builds anything.
        </li>
      </ul>
      <p className="ws-follow">
        It isn&apos;t for a group that wants to leave with their own workflows already built. That&apos;s the{" "}
        <WLink href={PATHS.team}>Senior Leaders AI Lab</WLink>.
      </p>
    </>
  ),
  faqs: [
    {
      question: "Will my team build anything in the session?",
      answer: (
        <>
          No. This is a show-and-tell: I show, they watch and ask questions. If you want people building their own workflows, look at the{" "}
          <WLink href={PATHS.team}>Senior Leaders AI Lab</WLink>.
        </>
      ),
    },
    {
      question: "Do my team need Grok Bot to attend?",
      answer: "No. I show it all on my own Grok Bot, so nobody needs to switch tools to attend.",
    },
    {
      question: "Is the session virtual?",
      answer: "Yes. The session is virtual.",
    },
    {
      question: "How is this different from the lunch and learn?",
      answer: (
        <>
          The <WLink href={LUNCH_AND_LEARN_PATH}>lunch and learn</WLink> is a 45-minute How to Future slot for any team size: a 20-minute talk plus Q&amp;A. This is 90 minutes on how I work with AI, for up to 20 people from one organisation.
        </>
      ),
    },
  ],
  photo: "/v3/new/bio-week-09.jpg",
  photoAlt: "Nic Haralambous, portrait",
  ctaTitle: "Show your team what working with AI looks like",
  ctaPoints: [
    "90 minutes, live, on my real work.",
    "Up to 20 people from one organisation.",
    "Virtual, with live Q&A at the end.",
  ],
  stickyDetail: "90 minutes, up to 20 people",
  stickyId: "buy-my-week-sticky",
};
