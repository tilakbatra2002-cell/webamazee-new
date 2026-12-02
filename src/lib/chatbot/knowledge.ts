/**
 * Knowledge base for the Webamazee assistant.
 *
 * Every answer here is assembled from facts that already exist on the site:
 * the service list, the published packages in `pricing-data.ts`, the contact
 * details in the header and footer, and the process described on the service
 * pages. Nothing is invented — there are no client counts, rankings, revenue
 * figures, timelines or guarantees that the business has not published, and
 * the assistant is written to hand off to a human rather than guess.
 *
 * The matcher is deliberately simple and predictable: keyword scoring over a
 * small set of intents, with a fallback that routes to WhatsApp or email.
 * That keeps answers accurate; a wrong answer from a sales assistant costs
 * more than an honest hand-off.
 */

export interface BotIntent {
  id: string;
  /** Words and phrases that should trigger this intent. */
  keywords: string[];
  /** Replies, in the order they are offered. The first is used by default. */
  replies: string[];
  /** Follow-up chips shown under the answer. */
  chips?: string[];
}

export const WHATSAPP_NUMBER = "918360532487";
export const WHATSAPP_DISPLAY = "+91 83605 32487";
export const CONTACT_EMAIL = "info@webamazee.com";

export const WHATSAPP_GREETING =
  "Hi Webamazee, I would like to talk about my website.";

export function whatsappHref(message: string = WHATSAPP_GREETING) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Shown before the visitor has said anything. */
export const BOT_GREETING =
  "Hello! 👋 Welcome to Webamazee.\n\nI'm your virtual assistant, here to help you explore our services and find the right solution for your business.\n\nWhat can we help you with today?";

export const BOT_STARTER_CHIPS = [
  "I need a website",
  "I need SEO services",
  "I need digital marketing",
  "I need custom software",
  "I want to discuss a project",
];

export const BOT_INTENTS: BotIntent[] = [
  {
    id: "services",
    keywords: [
      "what do you do",
      "services",
      "service",
      "offer",
      "kya karte",
      "kaam",
    ],
    replies: [
      "We build and grow websites. The work splits into three areas: websites (development, redesign, landing pages, e-commerce), search (SEO services, technical SEO, local SEO, AI SEO, link building, competitor analysis) and social (management, marketing, advertising on Instagram, Facebook and LinkedIn, plus AI content optimisation).",
      "If you tell me what you are trying to achieve, I can point you to the right service — or you can browse everything under Services.",
    ],
    chips: ["Website design", "SEO", "E-commerce", "See all services"],
  },
  {
    id: "website",
    keywords: ["website", "web design", "web development", "landing page", "site banao", "new site"],
    replies: [
      "Website work covers new builds and redesigns. A build starts with a short discovery conversation about your offer and the customers you want to reach, then moves through structure, design, build and launch.",
      "Published packages start at Starter Website, Business Website, Professional Website and E-Commerce Website — each one is listed with what it includes on the pricing page.",
    ],
    chips: ["See pricing", "Website redesign", "How long does it take?"],
  },
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "how much", "budget", "kitna", "charge", "quote", "expensive"],
    replies: [
      "Every package and its price is published on the pricing page — website, SEO, AI SEO and social plans are all listed there with what each one includes. I won't guess at a number for your project because the right package depends on scope.",
      "If you share what you need, the team can confirm which package fits and quote accurately.",
    ],
    chips: ["See pricing", "Talk to a human"],
  },
  {
    id: "timeline",
    keywords: ["how long", "timeline", "days", "weeks", "kitne din", "duration", "delivery time", "how soon"],
    replies: [
      "Timelines depend on scope — a landing page and a full e-commerce build are very different jobs. Specific deliverables and timelines are agreed in the proposal before work starts, so you always know the schedule up front.",
      "The quickest way to a real answer is a short conversation about what you need.",
    ],
    chips: ["Talk to a human", "What do you do?"],
  },
  {
    id: "seo",
    keywords: ["seo", "rank", "ranking", "google", "search engine", "traffic", "keyword"],
    replies: [
      "SEO work spans technical SEO, on-page work, local SEO, link building, competitor analysis and AI search optimisation. It starts with an audit of the live site rather than assumptions.",
      "You can run the free audit on this site and get a real read of technical SEO, on-page signals, performance, mobile, security, structured data and AI search readiness before talking to anyone.",
      "One honest note: no one can promise a ranking position. What we can do is fix what is measurably holding the site back.",
    ],
    chips: ["Run free audit", "Talk to a human"],
  },
  {
    id: "digital-marketing",
    keywords: [
      "digital marketing",
      "social media",
      "instagram",
      "facebook",
      "linkedin",
      "smm",
    ],
    replies: [
      "Digital marketing on this site covers social media management, social media marketing and advertising on Instagram, Facebook and LinkedIn. It can sit alongside website and SEO work when that is part of the plan. Tell me which part you want to look at.",
      "Social plans are listed on the pricing page with what each one includes. I won't guess a package or a result for you — the team can confirm scope if you want to talk it through.",
    ],
    chips: ["Social media marketing", "See all services", "See pricing", "Talk to a human"],
  },
  {
    id: "ecommerce",
    keywords: ["ecommerce", "e-commerce", "online store", "store", "shop", "products"],
    replies: [
      "E-commerce builds cover product catalogues, cart and checkout, payment options and the product structure that makes browsing straightforward on mobile. Kabir Oil Mill is a live example of a store built this way — there is a full case study on it.",
    ],
    chips: ["See the case study", "See pricing", "Talk to a human"],
  },
  {
    id: "redesign",
    keywords: ["redesign", "old website", "outdated", "refresh", "improve my site", "looks old"],
    replies: [
      "A redesign is not a repaint. It starts by looking at what the current site is actually doing — what people cannot find, where enquiries drop off, what breaks on mobile — and then restructures around that.",
      "Wellington Tours, Shine Gold Tours and the American-Lao Business Association are all documented redesigns on this site, with before-and-after detail.",
    ],
    chips: ["See case studies", "Talk to a human"],
  },
  {
    id: "process",
    keywords: ["process", "how does it work", "how do you work", "steps", "what happens", "workflow", "kaise kaam"],
    replies: [
      "Projects run in stages, with each stage reviewed before the next begins: discovery and planning, structure and content, design, build, then launch and handover. Nothing moves forward on assumption.",
      "Specific deliverables, timelines and pricing are agreed in your proposal, and where anything conflicts with the general terms, your signed agreement takes precedence.",
    ],
    chips: ["Talk to a human", "What do you do?"],
  },
  {
    id: "audit",
    keywords: ["audit", "free audit", "check my site", "scan", "score"],
    replies: [
      "The free website audit runs live checks on any URL and reports back on technical SEO, on-page signals, performance, mobile readiness, security, structured data and AI search readiness — with the specific issues it actually detected and how to fix each one.",
      "Nothing is invented: if a check could not run, it says so instead of guessing.",
    ],
    chips: ["Run free audit"],
  },
  {
    id: "contact",
    keywords: ["contact", "call you", "phone", "email", "reach you", "talk to", "human", "whatsapp", "baat karni"],
    replies: [
      `Fastest is WhatsApp on ${WHATSAPP_DISPLAY} — a real person replies there. You can also email ${CONTACT_EMAIL} or use the contact page.`,
      `You can reach the team on WhatsApp at ${WHATSAPP_DISPLAY}, by email at ${CONTACT_EMAIL}, or through the contact page. A person will take it from there.`,
    ],
    chips: ["Open WhatsApp", "Email instead"],
  },
  {
    id: "location",
    keywords: ["where are you", "location", "based", "office", "address", "kahan", "which city"],
    replies: [
      "We work with clients in India and overseas — recent projects include businesses in New Zealand and the United States alongside Indian clients. Most collaboration happens over email, calls and WhatsApp, so distance is not the obstacle it used to be.",
    ],
    chips: ["Talk to a human"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "shukriya", "dhanyavad", "much appreciated"],
    replies: [
      "You're welcome. If you want to keep going, tell me what you're looking for.",
      "Any time. I'm here if another question comes up.",
    ],
    chips: ["What services do you offer?", "Talk to a human"],
  },
];

/** Replies used when nothing matches with enough confidence. */
export const BOT_FALLBACKS = [
  "I don't want to guess at that one. A person can answer it properly — WhatsApp is the quickest way to reach the team.",
  "That is outside what I can answer reliably. The team can help directly on WhatsApp or by email.",
];

/** One line per severity, used to keep the tone honest. */
export const BOT_DISCLAIMER =
  "These answers describe what Webamazee publishes. For anything specific to your project, confirm with the team.";

/** Score every intent against the visitor's message and return the best. */
export function matchIntent(input: string): BotIntent | null {
  const text = ` ${normalizeMessage(input)} `;
  let best: { intent: BotIntent; score: number; specificity: number } | null = null;

  for (const intent of BOT_INTENTS) {
    let score = 0;
    let specificity = 0;
    for (const keyword of intent.keywords) {
      const needle = keyword.toLowerCase();
      /* Match on word boundaries so "search" does not fire inside another
         word, and so a stray substring cannot drag in an intent. */
      const pattern = new RegExp(`(^|[\\s-])${escapeRegExp(needle)}([\\s-]|$)`);
      if (pattern.test(text)) {
        // Longer phrases are more specific, so they weigh more.
        score += needle.split(" ").length * 3;
        specificity = Math.max(specificity, needle.length + (intent.id === "services" ? 0 : 24));
      }
    }
    if (score <= 0) continue;
    const better =
      !best ||
      score > best.score ||
      (score === best.score && specificity > best.specificity);
    if (better) best = { intent, score, specificity };
  }

  /* Higher bar than before: a single generic word is no longer enough to
     answer, which is what let "airspeed velocity…" get a location reply. */
  return best && best.score >= 3 ? best.intent : null;
}

export type ConversationState = {
  greeted: boolean;
  lastIntentId: string | null;
  replyCursor: Record<string, number>;
};

export const INITIAL_CONVERSATION_STATE: ConversationState = {
  greeted: false,
  lastIntentId: null,
  replyCursor: {},
};

export type VisitorAction = { label: string; href: string };

export type VisitorReply = {
  text: string;
  chips: string[];
  actions?: VisitorAction[];
  intentId: string;
  state: ConversationState;
};

/** Lowercase, punctuation-stripped form used by the keyword matcher. */
export function normalizeMessage(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Same as normalizeMessage, but keeps contractions together ("what's" → "whats"). */
function spokenMessage(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const HI_REPLY = "Hello! 👋 Welcome to Webamazee. I'm here to help. What can we help you with today?";
const HELLO_REPLY = "Hey there! Welcome to Webamazee. How can I assist you today?";
const HEY_REPLY = "Hi there! 😊 What brings you to Webamazee today?";
const MORNING_REPLY = "Good morning! Welcome to Webamazee. How can we help you today?";
const HOW_ARE_YOU_REPLY = "I'm doing great, thank you for asking! 😊 How can I help you with Webamazee today?";
const WHAT_CAN_YOU_DO_REPLY =
  "I can help you explore Webamazee's services, including website development, SEO, digital marketing and custom software solutions. What are you looking for?";

const GREETING_FOLLOWUPS = [
  "I'm here. Tell me what you need.",
  "Still with you. A website, SEO, digital marketing, or a project — which is closest?",
  "Whenever you're ready, I'll point you to the right page.",
];

const GREETING_RULES: { id: string; phrases: string[]; reply: string }[] = [
  { id: "greet-hi", phrases: ["hi", "hii", "hiii", "hiya", "hi there", "hii there"], reply: HI_REPLY },
  { id: "greet-hello", phrases: ["hello", "helloo", "hello there"], reply: HELLO_REPLY },
  { id: "greet-hey", phrases: ["hey", "heyy", "heyyy", "hey there"], reply: HEY_REPLY },
  { id: "greet-morning", phrases: ["good morning", "goodmorning"], reply: MORNING_REPLY },
  { id: "greet-afternoon", phrases: ["good afternoon", "goodafternoon"], reply: "Good afternoon! Welcome to Webamazee. How can we help you today?" },
  { id: "greet-evening", phrases: ["good evening", "goodevening"], reply: "Good evening! Welcome to Webamazee. How can we help you today?" },
];

type SmallTalkKind = "how-are-you" | "what-can-you-do" | "thanks" | "ack" | "who" | "about" | "help" | "bye" | "yes" | "no";

const SMALL_TALK: { kind: SmallTalkKind; phrases: string[] }[] = [
  {
    kind: "how-are-you",
    phrases: ["how are you", "how are you doing", "how are u", "how r you", "hows it going", "how is it going", "whats up", "whats going on"],
  },
  {
    kind: "what-can-you-do",
    phrases: ["what can you do", "what can you help with", "what can you help me with", "what are you able to do"],
  },
  {
    kind: "thanks",
    phrases: ["thanks", "thank you", "thank u", "thankyou", "thanks a lot", "thank you so much", "thanks so much", "thank you very much", "shukriya", "dhanyavad"],
  },
  {
    kind: "ack",
    phrases: ["ok", "okay", "k", "great", "nice", "cool", "awesome", "perfect", "sounds good", "got it", "alright", "all right"],
  },
  {
    kind: "who",
    phrases: ["who are you", "who r you", "what are you", "whats your name", "what is your name"],
  },
  {
    kind: "about",
    phrases: ["what is webamazee", "whats webamazee", "who is webamazee", "tell me about webamazee", "about webamazee"],
  },
  {
    kind: "help",
    phrases: ["can you help", "can you help me", "help me", "i need help", "help"],
  },
  {
    kind: "bye",
    phrases: ["bye", "goodbye", "good bye", "see you", "see you later", "see ya", "cya", "talk later", "good night", "goodnight", "take care"],
  },
  { kind: "yes", phrases: ["yes", "yeah", "yep", "yup", "sure", "please"] },
  { kind: "no", phrases: ["no", "nope", "nah", "not really", "no thanks", "no thank you"] },
];

const SCOPE_REPLIES = [
  "I can help with Webamazee — website development, SEO, digital marketing and the software products on this site. I don't have a reliable answer for that other question.",
  "That's outside what I can answer here. Ask me about a Webamazee service, or how to reach the team, and I'll help.",
];

const CLARIFY_REPLIES = [
  "I didn't quite catch that. I can help you explore websites, SEO, digital marketing or the software on this site.",
  "When you're ready, tell me what you need and I'll point you to the right page.",
];

function cloneState(state: ConversationState): ConversationState {
  return {
    greeted: state.greeted,
    lastIntentId: state.lastIntentId,
    replyCursor: { ...state.replyCursor },
  };
}

function advance(state: ConversationState, id: string, extra: Partial<ConversationState> = {}): ConversationState {
  const next = cloneState(state);
  next.greeted = extra.greeted ?? next.greeted;
  next.lastIntentId = id;
  next.replyCursor[id] = (next.replyCursor[id] ?? 0) + 1;
  return next;
}

function pickReply(id: string, replies: string[], state: ConversationState, extra: Partial<ConversationState> = {}): { text: string; state: ConversationState } {
  const index = state.replyCursor[id] ?? 0;
  return { text: replies[index % replies.length], state: advance(state, id, extra) };
}

function reply(
  text: string,
  chips: string[],
  intentId: string,
  state: ConversationState,
  actions?: VisitorAction[],
): VisitorReply {
  return { text, chips, actions, intentId, state };
}

function matchPureGreeting(text: string) {
  const stripped = text.replace(/\b(webamazee|there|team|everyone|folks)\b/g, " ").replace(/\s+/g, " ").trim();
  for (const candidate of [text, stripped]) {
    const rule = GREETING_RULES.find((item) => item.phrases.includes(candidate));
    if (rule) return rule;
  }
  return null;
}

function matchSmallTalk(text: string): SmallTalkKind | null {
  return SMALL_TALK.find((item) => item.phrases.includes(text))?.kind ?? null;
}

function leadingRemainder(text: string): string | null {
  const match = text.match(/^(?:hi+|hello+|hey+|heyy+|good morning|good afternoon|good evening|goodmorning|goodafternoon|goodevening|thanks|thank you|thank u|okay|ok|great|nice|cool)[\s,.-]+(.+)$/);
  if (!match) return null;
  const rest = match[1].replace(/^(?:there|webamazee|team)\b[\s,.-]*/, "").trim();
  if (rest.length < 3 || rest === text) return null;
  return rest;
}

function isCustomSoftware(text: string): boolean {
  return /\b(custom software|software|crm|logistics crm|academy crm|web app|mobile app)\b/.test(text);
}

function isProjectTalk(text: string): boolean {
  return /\b(discuss a project|start a project|new project|talk about a project|project discussion|i want to discuss|get started|work with you|hire you|hire webamazee)\b/.test(text);
}

function hasBusinessSignal(text: string): boolean {
  return /\b(webamazee|website|web|site|seo|rank|google|marketing|social|instagram|facebook|linkedin|price|pricing|cost|quote|budget|project|service|design|develop|ecommerce|e-commerce|store|shop|audit|contact|call|email|whatsapp|phone|crm|software|app|agency|blog|portfolio|redesign|landing|client|business|company|invoice)\b/.test(text);
}

function isOffTopic(text: string): boolean {
  if (/\b(weather|forecast|temperature|joke|riddle|recipe|movie|film|song|lyrics|cricket|football|soccer|nba|ipl|bitcoin|stock price|capital of|president|prime minister|homework|translate this|tell me a joke|who won the)\b/.test(text)) {
    return true;
  }
  return /^(what|whats|who|where|when|why|how|can you tell me|do you know)\b/.test(text) && !hasBusinessSignal(text);
}

function greetingReply(rule: (typeof GREETING_RULES)[number], state: ConversationState): VisitorReply {
  const repeated = state.greeted;
  if (!repeated) {
    const next = advance(state, rule.id, { greeted: true });
    return reply(rule.reply, BOT_STARTER_CHIPS, rule.id, next);
  }
  const picked = pickReply("greet-follow", GREETING_FOLLOWUPS, state, { greeted: true });
  return reply(picked.text, BOT_STARTER_CHIPS, "greet-follow", picked.state);
}

function smallTalkReply(kind: SmallTalkKind, state: ConversationState, original: string): VisitorReply {
  if (kind === "how-are-you") {
    const picked = pickReply("how-are-you", [
      HOW_ARE_YOU_REPLY,
      "Still doing well, thank you. What can we help you with at Webamazee?",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "how-are-you", picked.state);
  }
  if (kind === "what-can-you-do") {
    const picked = pickReply("what-can-you-do", [
      WHAT_CAN_YOU_DO_REPLY,
      "I can point you to website development, SEO, digital marketing, or the software products on this site. Tell me which of those you want to look at.",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "what-can-you-do", picked.state);
  }
  if (kind === "thanks") {
    const picked = pickReply("thanks", [
      "You're welcome. If you want to keep going, tell me what you're looking for.",
      "Any time. I'm here if another question comes up.",
    ], state);
    return reply(picked.text, ["What services do you offer?", "Talk to a human"], "thanks", picked.state);
  }
  if (kind === "who") {
    const picked = pickReply("who", [
      "I'm the Webamazee virtual assistant. I can help you explore our services and find the right page, or connect you with the team when you want to talk about a project.",
      "I'm here to help you look around Webamazee — websites, SEO, digital marketing and the software products. I won't guess at anything the site doesn't publish.",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "who", picked.state);
  }
  if (kind === "about") {
    const picked = pickReply("about", [
      "Webamazee is an AI-powered digital marketing company. Published services include website development, SEO and digital marketing, plus two software products: Logistics CRM and Academy CRM. What would you like to explore?",
      "Webamazee helps businesses with websites, SEO and digital marketing, and publishes Logistics CRM and Academy CRM. Tell me which of those you want to look at.",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "about", picked.state);
  }
  if (kind === "help") {
    const picked = pickReply("help", [
      "Yes. Tell me what you need — a website, SEO, digital marketing, or a look at the software products — and I'll point you in the right direction.",
      "I can help you find the right Webamazee service or product page. What are you looking for?",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "help", picked.state);
  }
  if (kind === "bye") {
    const picked = pickReply("bye", [
      "Goodbye for now. If you want to pick this up later, the team is on the contact page. Take care.",
      "See you later. Come back whenever you want to look at a Webamazee service or product.",
    ], state);
    return reply(picked.text, ["Contact page"], "bye", picked.state);
  }
  if (kind === "yes") return acknowledgement(state, true);
  if (kind === "no") {
    const picked = pickReply("no", [
      "No problem. Tell me what you would like to look at instead.",
      "That's fine. A website, SEO, digital marketing or a product page — what should we look at?",
    ], state);
    return reply(picked.text, BOT_STARTER_CHIPS, "no", picked.state);
  }
  return acknowledgement(state, false, original);
}

function acknowledgement(state: ConversationState, affirmative: boolean, original = ""): VisitorReply {
  const last = state.lastIntentId;
  if (last === "contact" || last === "project") {
    const picked = pickReply("ack-contact", [
      "WhatsApp, email and the contact page are the direct routes to the team.",
      "A person can take it from here whenever you're ready.",
    ], state);
    return reply(picked.text, ["Open WhatsApp", "Email instead", "Contact page"], "ack-contact", picked.state);
  }
  if (last === "pricing") {
    const picked = pickReply("ack-pricing", [
      "The pricing page lists the published packages. If you want help choosing, tell me whether this is a website, SEO or social media plan.",
      "I still won't guess a number. The pricing page is the source, and the team can confirm which package fits.",
    ], state);
    return reply(picked.text, ["See pricing", "Talk to a human"], "ack-pricing", picked.state);
  }
  if (last === "seo" || last === "audit" || last === "digital-marketing") {
    const picked = pickReply("ack-seo", [
      "If you want a read of a live site, the free audit is there. Or tell me which service you are looking at.",
      "Happy to keep going. SEO, social media, or a conversation with the team — which is next?",
    ], state);
    return reply(picked.text, ["Run free audit", "See all services", "Talk to a human"], "ack-seo", picked.state);
  }
  const picked = pickReply("ack", affirmative
    ? ["Sure. What would you like to look at?", "Alright. Tell me what you need and I'll point you to the right page."]
    : [
        original === "nice" || original === "great"
          ? "Glad to hear it. What would you like to look at next?"
          : "Okay. What would you like to look at next?",
        "I'm here when you want to look at a service, a product, or how to reach the team.",
      ], state);
  return reply(picked.text, BOT_STARTER_CHIPS, "ack", picked.state);
}

function softwareReply(text: string, state: ConversationState): VisitorReply {
  const logistics = /\blogistics\b/.test(text);
  const academy = /\bacademy|coaching|institute\b/.test(text);
  if (logistics && !academy) {
    const picked = pickReply("software-logistics", [
      "Logistics CRM is the published product for transport companies. It is listed under Products. If you want to talk through whether it fits, use the contact page or WhatsApp. I can't quote a price from here.",
      "I can point you to the Logistics CRM page. For a project conversation, the team is on the contact page or WhatsApp — I won't invent a price or a feature that isn't published.",
    ], state);
    return reply(picked.text, ["Logistics CRM", "Contact page", "Open WhatsApp"], "software-logistics", picked.state);
  }
  if (academy && !logistics) {
    const picked = pickReply("software-academy", [
      "Academy CRM is the published product for coaching institutes. It is listed under Products. If you want to talk through whether it fits, use the contact page or WhatsApp. I can't quote a price from here.",
      "The Academy CRM page is the place to review that product. The team can discuss a project from the contact page or WhatsApp. I can't quote a price from here.",
    ], state);
    return reply(picked.text, ["Academy CRM", "Contact page", "Open WhatsApp"], "software-academy", picked.state);
  }
  const picked = pickReply("software", [
    "The software published on this site is Logistics CRM for transport companies and Academy CRM for coaching institutes. If you want to discuss a project around your own workflow, the team can take that on the contact page or WhatsApp. I can't quote a price from here.",
    "I can point you to Logistics CRM and Academy CRM, which are the two products on this site. For a different workflow, the team needs to discuss the project directly — I won't invent a price or a feature list.",
  ], state);
  return reply(picked.text, ["Logistics CRM", "Academy CRM", "Contact page", "Open WhatsApp"], "software", picked.state);
}

function projectReply(state: ConversationState): VisitorReply {
  const picked = pickReply("project", [
    "Happy to help you start that conversation. Tell me whether this is a website, SEO, digital marketing or software, or reach the team on WhatsApp, email or the contact page.",
    "The team can discuss a project directly. I can also point you to a service page if you tell me what you need. I won't ask you to share a budget here.",
  ], state);
  return reply(picked.text, ["I need a website", "I need SEO services", "I need digital marketing", "Open WhatsApp", "Email instead", "Contact page"], "project", picked.state);
}

function intentReply(intent: BotIntent, state: ConversationState): VisitorReply {
  const picked = pickReply(intent.id, intent.replies, state);
  return reply(picked.text, intent.chips ?? [], intent.id, picked.state);
}

function scopeReply(state: ConversationState): VisitorReply {
  const picked = pickReply("off-topic", SCOPE_REPLIES, state);
  return reply(picked.text, BOT_STARTER_CHIPS, "off-topic", picked.state);
}

function fallbackReply(original: string, state: ConversationState): VisitorReply {
  const picked = pickReply("fallback", BOT_FALLBACKS, state);
  const question = original.replace(/\s+/g, " ").trim().slice(0, 180);
  return reply(picked.text, [], "fallback", picked.state, [
    { label: "Chat on WhatsApp", href: whatsappHref(`Hi, I have a question: ${question}`) },
    { label: "Email us", href: `mailto:${CONTACT_EMAIL}` },
  ]);
}

function answerQuery(query: string, spoken: string, original: string, state: ConversationState): VisitorReply {
  const intent = matchIntent(query);
  if (intent && intent.id !== "services" && intent.id !== "thanks") return intentReply(intent, state);
  if (isCustomSoftware(spoken)) return softwareReply(spoken, state);
  if (isProjectTalk(spoken) && (!intent || intent.id === "services" || intent.id === "thanks")) return projectReply(state);
  if (intent) return intentReply(intent, state);
  if (/^(lol|lmao|haha|hahaha|hehe|hmm+|um+|uh+|ok+|test)$/.test(spoken)) {
    const picked = pickReply("clarify", CLARIFY_REPLIES, state);
    return reply(picked.text, BOT_STARTER_CHIPS, "clarify", picked.state);
  }
  if (isOffTopic(spoken)) return scopeReply(state);
  if (spoken.length < 2) {
    const picked = pickReply("clarify", CLARIFY_REPLIES, state);
    return reply(picked.text, BOT_STARTER_CHIPS, "clarify", picked.state);
  }
  return fallbackReply(original, state);
}

/**
 * Turn a visitor message into the next assistant reply.
 * Pure: the same input and state always produce the same reply and next state.
 * A bare greeting never asks for a budget, email or phone number.
 */
export function replyToVisitor(
  input: string,
  previous: ConversationState = INITIAL_CONVERSATION_STATE,
): VisitorReply {
  const state = cloneState(previous);
  const spoken = spokenMessage(input);
  if (!spoken) {
    const picked = pickReply("clarify", CLARIFY_REPLIES, state);
    return reply(picked.text, BOT_STARTER_CHIPS, "clarify", picked.state);
  }

  const greeting = matchPureGreeting(spoken);
  if (greeting) return greetingReply(greeting, state);

  const smallTalk = matchSmallTalk(spoken);
  if (smallTalk) return smallTalkReply(smallTalk, state, spoken);

  const rest = leadingRemainder(spoken);
  if (rest) {
    const restGreeting = matchPureGreeting(rest);
    const restSmallTalk = matchSmallTalk(rest);
    if (restGreeting) return greetingReply(restGreeting, state);
    if (restSmallTalk) return smallTalkReply(restSmallTalk, state, rest);
    if (matchIntent(rest) || isCustomSoftware(rest) || isProjectTalk(rest)) {
      return answerQuery(rest, rest, input, state);
    }
  }

  return answerQuery(normalizeMessage(input), spoken, input, state);
}
