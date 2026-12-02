import type { Service } from "./services";

export const WHITE_LABEL_SLUG = "white-label-seo";
export const WHITE_LABEL_PATH = "/services/white-label-seo";
export const WHITE_LABEL_URL = "https://www.webamazee.com/services/white-label-seo";
export const WHITE_LABEL_TITLE = "White Label SEO Services for Agencies | Webamazee";
export const WHITE_LABEL_DESCRIPTION =
  "White label SEO services for agencies and consultants. Outsource technical, on-page, local and e-commerce SEO, then deliver the work under your own brand.";
export const WHITE_LABEL_SCHEMA_DESCRIPTION =
  "White label SEO services from Webamazee. Agencies, consultants and marketing companies can outsource agreed SEO execution and deliver the work to their own clients under their own brand. The service does not include a branded reporting portal, automated reports, or guarantees of rankings, traffic or links.";

export const WHITE_LABEL_PRIMARY_CTA = "Get White Label SEO Services";
export const WHITE_LABEL_SECONDARY_CTA = "Request an SEO Consultation";

export const WHITE_LABEL_KEYWORDS = [
  "White Label SEO Services",
  "White Label SEO",
  "White Label SEO Company",
  "White Label SEO Agency",
  "White Label SEO for Agencies",
  "Outsource SEO Services",
  "SEO Reseller Services",
];

export const WHITE_LABEL_FAQS: { q: string; a: string }[] = [
  {
    q: "What are white label SEO services?",
    a: "White label SEO services are SEO execution carried out by Webamazee for a company that delivers the work to its own clients under its own brand. Your agency, consultancy or marketing company remains the client-facing business. Webamazee carries out the agreed search work.",
  },
  {
    q: "Who needs white label SEO?",
    a: "It is for digital marketing agencies, SEO agencies, web development companies, freelance SEO consultants and marketing companies that want to offer SEO under their own brand. If you want Webamazee to work directly on a website you own, use the SEO services page and say that in your enquiry.",
  },
  {
    q: "Which SEO services can I request?",
    a: "Technical SEO, on-page SEO, keyword research, content optimisation, link building, local SEO, e-commerce SEO and SEO audits. You can request one service or several. Nothing is included until it is confirmed in the scope.",
  },
  {
    q: "How does white label SEO delivery work?",
    a: "You tell us the services and sites you need. We confirm the scope, the inputs and how findings will be shared. The agreed work is then carried out. There is no self-serve signup, free trial or instant account.",
  },
  {
    q: "Can we present the work under our own brand?",
    a: "Yes. The service is set up so you can deliver the work to your clients under your brand. It does not include a branded client dashboard, a white-label reporting portal, automated reports or a client login.",
  },
  {
    q: "Do you contact our clients directly?",
    a: "The default is that you deliver the work to your own clients. Direct client account management is not part of this service. If a project needs a different communication arrangement, that has to be agreed before work starts.",
  },
  {
    q: "Do you guarantee rankings, traffic or links?",
    a: "No. Search results depend on the site, competition, implementation and factors outside any provider's control. We do not guarantee rankings, traffic, revenue or link placements.",
  },
  {
    q: "How does pricing work?",
    a: "We do not publish prices, packages or discounts on this page. Fees are discussed after we understand the services, sites and level of support you need. Sending the form does not reserve capacity or start work.",
  },
  {
    q: "Is the free SEO audit the same as this service?",
    a: "No. The free SEO audit is an automated homepage health check. This page is for requesting white label SEO services. Use the enquiry form if you want Webamazee to carry out agreed SEO that you can deliver under your brand.",
  },
  {
    q: "How do I get started?",
    a: "Choose Get White Label SEO Services or Request an SEO Consultation. Both open the enquiry form on this page. We use the same contact process as other Webamazee service enquiries. This is a request for SEO services, not a free trial.",
  },
];

export const whiteLabelOfferings: {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    title: "Technical SEO",
    description:
      "A review of crawlability, indexation, site structure, page experience and structured data, with fixes prioritised against the agreed scope.",
    href: "/services/technical-seo",
    linkLabel: "Technical SEO",
  },
  {
    title: "On-page SEO",
    description:
      "Titles, headings, internal links and page content reviewed so important pages align with the searches they should serve.",
    href: "/services/seo-services",
    linkLabel: "SEO Services",
  },
  {
    title: "Keyword research",
    description:
      "Relevant searches, intent and priorities identified for the sites in scope. Research guides the plan. It does not predict rankings.",
    href: "/services/seo-services",
    linkLabel: "SEO Services",
  },
  {
    title: "Content optimisation",
    description:
      "Existing pages reviewed for clearer structure, coverage and on-page changes. AI-assisted content optimisation can be included when the brief calls for it.",
    href: "/services/ai-content-optimization",
    linkLabel: "AI Content Optimisation",
  },
  {
    title: "Link building",
    description:
      "Relevance-led outreach and mention opportunities. We do not sell a fixed number of links or guarantee placements.",
    href: "/services/link-building",
    linkLabel: "Link Building",
  },
  {
    title: "Local SEO",
    description:
      "Business-profile, citation and location-page support where local search is part of the scope. What we manage is confirmed before work starts.",
    href: "/services/local-seo",
    linkLabel: "Local SEO",
  },
  {
    title: "E-commerce SEO",
    description:
      "Category and product-page structure, internal linking and store-specific technical issues, scoped to the shop in question.",
    href: "/seo-for-ecommerce",
    linkLabel: "SEO for E-Commerce",
  },
  {
    title: "SEO audits",
    description:
      "A scoped review of technical, on-page and content issues, with prioritised findings. This is separate from the automated homepage health check.",
    href: "/free-seo-audit",
    linkLabel: "Homepage SEO check",
  },
];

export const whiteLabelAudiences: { title: string; text: string }[] = [
  {
    title: "Digital marketing agencies",
    text: "You already sell marketing to clients and need SEO execution you can deliver under your own brand.",
  },
  {
    title: "SEO agencies",
    text: "Use additional capacity for technical, content, local or link work when your own team is at its limit.",
  },
  {
    title: "Web development companies",
    text: "Clients often ask for search after a launch. Offer that work without hiring a full SEO team first.",
  },
  {
    title: "Freelance SEO consultants",
    text: "Bring in execution support when a project is larger than one person should cover alone.",
  },
  {
    title: "Marketing companies",
    text: "Keep the client relationship and the brand, and outsource the SEO execution you do not want to staff in-house.",
  },
];

export const whiteLabelModel: { title: string; text: string }[] = [
  {
    title: "You request the SEO",
    text: "Choose the services, the sites and the outcome you need to deliver to your clients.",
  },
  {
    title: "We carry out the agreed work",
    text: "Webamazee completes the SEO inside the scope confirmed before work starts.",
  },
  {
    title: "You deliver it under your brand",
    text: "Your company remains the business your client deals with. You present the work in your own name.",
  },
];

export const whiteLabelSteps: { step: string; title: string; description: string }[] = [
  {
    step: "01",
    title: "Tell us the SEO you need",
    description:
      "Say which services you want, which sites are involved, and how you plan to present the work.",
  },
  {
    step: "02",
    title: "Confirm the scope",
    description:
      "We agree what is included, what is not, and the inputs required. Nothing starts from a self-serve signup.",
  },
  {
    step: "03",
    title: "Share the inputs",
    description:
      "We ask for the goals, existing work, constraints and access needed for that scope. The exact inputs depend on the work.",
  },
  {
    step: "04",
    title: "We carry out the SEO",
    description:
      "Technical, on-page, research, content, link, local, e-commerce or audit work stays inside the scope you confirmed.",
  },
  {
    step: "05",
    title: "You review the findings",
    description:
      "We share findings and progress in a format agreed beforehand. This is not a branded portal and not automated reporting.",
  },
  {
    step: "06",
    title: "Continue or adjust the scope",
    description:
      "Additional sites or services can be added when you need them. They are agreed. They are not assumed.",
  },
];

export const whiteLabelIncluded = [
  "The SEO services you select",
  "A scope confirmed before work starts",
  "Research and recommendations for the sites in that scope",
  "Execution of the agreed SEO work",
  "Findings your team can review and present",
  "A practical way to share progress, agreed before work starts",
];

export const whiteLabelLimits = [
  "A branded client dashboard or reporting portal",
  "Automated white-label reports",
  "A client login or direct account management of your clients",
  "Guaranteed rankings, traffic, revenue or link placements",
  "Published prices, discounts or a free trial",
];

export const whiteLabelBenefits: { title: string; text: string }[] = [
  {
    title: "Offer SEO without hiring every role",
    text: "Use Webamazee for the search work your current team cannot cover, instead of waiting to staff every discipline.",
  },
  {
    title: "Keep your brand in front of the client",
    text: "You sell and present the work. Your client does not need a Webamazee login to receive it.",
  },
  {
    title: "Cover more than one discipline",
    text: "Technical, on-page, content, local, link and store SEO can be requested together or one at a time.",
  },
  {
    title: "Add capacity when demand changes",
    text: "More sites or services can be discussed when your client load changes. Capacity is agreed, not assumed.",
  },
  {
    title: "Brief one team",
    text: "Request a narrow task or a broader set of SEO services without finding a different supplier for every part.",
  },
  {
    title: "Sell a scope you can explain",
    text: "The scope says what is included. Rankings, traffic and link placements are not part of the promise.",
  },
];

export const whiteLabelReasons: { title: string; text: string }[] = [
  {
    title: "Search is already part of the work",
    text: "Technical SEO, local SEO, content optimisation, link building and e-commerce search are existing Webamazee services. White label SEO uses that work. It is not a separate unpublished product.",
  },
  {
    title: "One enquiry for several disciplines",
    text: "You can request a single audit or a broader programme. The list and the fee are confirmed after we understand the work.",
  },
  {
    title: "Built for client-facing teams",
    text: "You deliver the work under your brand. Direct client account management and a client login are not part of this service.",
  },
  {
    title: "The limits are stated before you buy",
    text: "No branded dashboard, no automated reports, and no guarantee of rankings, traffic or links.",
  },
];

export const whiteLabelRelatedLinks: { href: string; label: string; text: string }[] = [
  {
    href: "/services/seo-services",
    label: "SEO Services",
    text: "Technical, on-page, content and authority work.",
  },
  {
    href: "/services/technical-seo",
    label: "Technical SEO",
    text: "Crawl, indexation, page experience and structured data.",
  },
  {
    href: "/services/local-seo",
    label: "Local SEO",
    text: "Business profiles, citations and location pages.",
  },
  {
    href: "/services/link-building",
    label: "Link Building",
    text: "Relevance-led links and mentions.",
  },
  {
    href: "/services/ai-content-optimization",
    label: "AI Content Optimisation",
    text: "Content structure and editorial review.",
  },
  {
    href: "/services/google-ranking-growth",
    label: "Google Ranking Growth",
    text: "Opportunity research and on-page priorities.",
  },
  {
    href: "/seo-for-ecommerce",
    label: "SEO for E-Commerce",
    text: "Search considerations for online stores.",
  },
  {
    href: "/free-seo-audit",
    label: "Free SEO Audit",
    text: "An automated homepage check, not this service enquiry.",
  },
  {
    href: "/contact",
    label: "Contact",
    text: "The general contact page, if you prefer to write there.",
  },
  {
    href: "/services",
    label: "All services",
    text: "Website, search, content and marketing services.",
  },
];

export const whiteLabelServiceOptions = [
  ...whiteLabelOfferings.map((item) => item.title),
  "Not sure yet",
];

export const whiteLabelSeoService: Service = {
  slug: WHITE_LABEL_SLUG,
  name: "White Label SEO",
  shortName: "White Label SEO",
  icon: "Search",
  tagline: "Deliver SEO under your brand",
  shortDesc: "SEO execution you can deliver to your own clients under your brand.",
  metaTitle: "White Label SEO Services for Agencies",
  metaDescription: WHITE_LABEL_DESCRIPTION,
  keyword: "white label SEO services",
  metaKeywords: WHITE_LABEL_KEYWORDS,
  hero: {
    eyebrow: "White Label SEO Services",
    title: "White Label SEO Services",
    highlight: "That help you deliver more SEO under your brand.",
    subtitle:
      "Outsource the SEO execution to Webamazee, then deliver the work to your own clients under your brand.",
    trust: [
      "Built for agencies, consultants and marketing companies",
      "You present the work under your own brand",
      "Scope is confirmed before work starts",
    ],
  },
  pains: [
    {
      title: "SEO sold without delivery capacity",
      desc: "The client is waiting, but the team does not have enough specialist time to do the work.",
    },
    {
      title: "Too many disciplines for one hire",
      desc: "Technical, local, content and link work rarely sit with one person.",
    },
    {
      title: "The work has to carry your brand",
      desc: "Clients expect the SEO from the company they hired, not from a separate portal.",
    },
    {
      title: "A scope that is still unclear",
      desc: "Without a confirmed scope, it is hard to explain what the client will receive.",
    },
  ],
  overview: [
    "White label SEO services let an agency, consultancy or marketing company outsource SEO execution and deliver that work to its own clients under its own brand.",
    "Webamazee carries out the agreed technical, on-page, research, content, link, local, e-commerce or audit work. The scope is confirmed before work starts.",
    WHITE_LABEL_SCHEMA_DESCRIPTION,
  ],
  whoNeeds: whiteLabelAudiences.map((item) => item.title),
  examples: whiteLabelModel.map((item) => item.text),
  whyMattersTitle: "Why teams outsource SEO execution",
  whyMatters: whiteLabelBenefits.map((item) => item.text),
  process: whiteLabelSteps.map((item) => ({
    step: item.step,
    title: item.title,
    desc: item.description,
  })),
  included: whiteLabelOfferings.map((item) => ({
    icon: "Search",
    title: item.title,
    desc: item.description,
  })),
  whyChoose: whiteLabelReasons.map((item) => ({
    icon: "Search",
    title: item.title,
    desc: item.text,
  })),
  industries: whiteLabelAudiences.map((item) => item.title),
  techStack: whiteLabelOfferings.map((item) => item.title),
  measurementAreas: [
    "Agreed scope",
    "Findings shared for review",
    "Completed work against that scope",
  ],
  faqs: WHITE_LABEL_FAQS,
  related: [
    "seo-services",
    "technical-seo",
    "local-seo",
    "link-building",
    "ai-content-optimization",
  ],
};
