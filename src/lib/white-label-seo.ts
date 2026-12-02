import type { Service } from "./services";

export const WHITE_LABEL_SLUG = "white-label-seo";
export const WHITE_LABEL_PATH = "/services/white-label-seo";
export const WHITE_LABEL_URL = "https://www.webamazee.com/services/white-label-seo";
export const WHITE_LABEL_TITLE = "White Label SEO Services for Agencies | Webamazee";
export const WHITE_LABEL_DESCRIPTION =
  "White label SEO services for agencies and consultants. Deliver technical, on-page, local and e-commerce SEO under your brand. Discuss a partnership.";

export const WHITE_LABEL_KEYWORDS = [
  "White Label SEO Services",
  "White Label SEO",
  "White Label SEO Agency",
  "White Label SEO for Agencies",
  "SEO Reseller Services",
  "White Label SEO Company",
  "Outsource SEO Services",
  "White Label SEO Partner",
];

export const WHITE_LABEL_FAQS: { q: string; a: string }[] = [
  {
    q: "What are white label SEO services?",
    a: "White label SEO services are search delivery carried out for an agency, studio or consultant that keeps the client relationship and presents the work under its own brand. Webamazee can support that execution. This offer does not include a branded client dashboard, a white-label reporting portal or automated reports.",
  },
  {
    q: "Who is white label SEO for?",
    a: "It is for digital marketing agencies, web design and development agencies, freelance SEO consultants and marketing consultants. A business that wants Webamazee to work directly on its own website can use the same form. That request is treated as a direct engagement, not as white label, unless you ask for a different arrangement.",
  },
  {
    q: "How is this different from hiring Webamazee for our own website?",
    a: "If you own the website, we can discuss SEO for that site with you directly. White label SEO is for a partner that sells or manages search for its own clients and wants the delivery to sit behind its brand. The work can overlap. The client relationship does not.",
  },
  {
    q: "Which SEO services can a partnership include?",
    a: "Technical SEO, on-page SEO, keyword research, content optimisation, link building, local SEO, e-commerce SEO and SEO audits. A partnership can include one of these or several. Nothing is included until it is confirmed in the scope.",
  },
  {
    q: "How does the partnership work?",
    a: "You tell us about your agency and the support you need. We agree the scope, the inputs and how progress will be shared. Work then follows that agreement. There is no self-serve signup, free trial or instant account.",
  },
  {
    q: "Will Webamazee contact our clients?",
    a: "The offer is designed so your agency keeps the client relationship. We do not advertise direct client account management or a client login. If a project needs a different communication arrangement, that has to be agreed explicitly. It is not the default.",
  },
  {
    q: "Do you provide a branded dashboard or white-label reports?",
    a: "No. We do not currently offer a branded reporting portal, a client dashboard or automated white-label reports. Before work starts, we agree a practical way to share findings and progress that your team can review and present.",
  },
  {
    q: "Do you guarantee rankings, traffic or links?",
    a: "No. Search results depend on the site, competition, implementation and factors outside any provider's control. Link placements are not guaranteed. We will not promise rankings, traffic or revenue.",
  },
  {
    q: "How does pricing work?",
    a: "We do not publish prices, packages, discounts or a free trial. Fees are discussed after we understand the services, sites and level of support you need. Sending this form does not create an account or reserve capacity.",
  },
  {
    q: "How is client information handled?",
    a: "Enquiry details are used to respond and, if you proceed, to carry out the agreed work. This page does not confirm a security certification, a specific hosting setup or a standard NDA. Confidentiality terms can be discussed before client information is shared.",
  },
  {
    q: "How do we get started?",
    a: "Use Discuss a Partnership and send the form on this page. That enquiry is separate from the general contact form. Contact Our Team opens the contact page if you would rather write to us that way. The free SEO audit is an automated homepage health check and is not a partnership consultation.",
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
      "Category and product-page structure, internal linking and store-specific technical issues, scoped against the shop in question.",
    href: "/seo-for-ecommerce",
    linkLabel: "SEO for E-Commerce",
  },
  {
    title: "SEO audits",
    description:
      "A scoped review of technical, on-page and content issues, with prioritised findings. This is separate from the free homepage health check.",
    href: "/free-seo-audit",
    linkLabel: "Free homepage audit",
  },
];

export const whiteLabelAudiences: { title: string; text: string }[] = [
  {
    title: "Digital marketing agencies",
    text: "You already manage the client relationship and want specialist SEO execution behind your own brand.",
  },
  {
    title: "Web design and development agencies",
    text: "Clients often ask for search support after a launch. A delivery partner lets you offer that work without hiring a full SEO team first.",
  },
  {
    title: "Freelance SEO consultants",
    text: "Use extra capacity for technical, content, local or link work when a project is larger than one person should cover alone.",
  },
  {
    title: "Marketing consultants",
    text: "You advise the client and need an execution partner for a defined SEO scope, without giving up the advisory relationship.",
  },
  {
    title: "Businesses seeking an SEO delivery partner",
    text: "If you want Webamazee to work on your own website, say that in the form. We treat it as a direct engagement, not as white label, unless you ask for another arrangement.",
  },
];

export const whiteLabelSteps: { step: string; title: string; description: string }[] = [
  {
    step: "01",
    title: "Discuss the partnership",
    description:
      "Tell us who you serve, which SEO work you want support with, and how you currently deliver to clients.",
  },
  {
    step: "02",
    title: "Agree the scope",
    description:
      "We confirm the services, the sites or clients involved, and what Webamazee will and will not do. Nothing starts as a self-serve signup.",
  },
  {
    step: "03",
    title: "Share the inputs",
    description:
      "We ask for the access, goals, existing work and constraints needed for that scope. The exact inputs depend on the work.",
  },
  {
    step: "04",
    title: "Carry out the agreed work",
    description:
      "Technical, on-page, research, content, link, local, e-commerce or audit work proceeds only within the scope you confirmed.",
  },
  {
    step: "05",
    title: "Share progress for review",
    description:
      "We agree how findings and progress will be shared before work starts. This is not a branded portal and not automated reporting.",
  },
  {
    step: "06",
    title: "Review the engagement",
    description:
      "If client needs change, the scope can be reviewed. Additional sites or services are agreed. They are not assumed.",
  },
];

export const whiteLabelBenefits: { title: string; text: string }[] = [
  {
    title: "Keep the client relationship",
    text: "You remain the company your client deals with. Webamazee supports the execution behind that relationship.",
  },
  {
    title: "Offer SEO before every role is hired",
    text: "Use delivery support while you decide which search skills should stay in-house.",
  },
  {
    title: "Cover more than one discipline",
    text: "Technical, on-page, content, local, link and store SEO can be discussed together or separately.",
  },
  {
    title: "Present the work under your brand",
    text: "The partnership is built so you can deliver in your own name. Your clients are not asked to use a Webamazee portal.",
  },
  {
    title: "Add support as demand changes",
    text: "More sites or services can be discussed when your client load changes. Capacity is agreed, not promised in advance.",
  },
  {
    title: "Set expectations you can stand behind",
    text: "The scope says what is included. Rankings, traffic and link placements are not part of the promise.",
  },
];

export const whiteLabelReasons: { title: string; text: string }[] = [
  {
    title: "Search is already part of the work",
    text: "Technical SEO, local SEO, content optimisation, link building and e-commerce search are existing Webamazee services. This partnership uses that work. It does not add an unpublished product.",
  },
  {
    title: "One conversation for several disciplines",
    text: "You can brief a narrow task or a broader programme without finding a different supplier for every part of the search work.",
  },
  {
    title: "The client relationship is not taken over",
    text: "We do not advertise direct client management, a client login or a dedicated account manager as part of this offer.",
  },
  {
    title: "The limits are stated up front",
    text: "No branded dashboard, no automated white-label reports, and no guarantee of rankings, traffic or links.",
  },
];

export const whiteLabelEngagement: { title: string; text: string }[] = [
  {
    title: "One discipline",
    text: "Technical SEO, an audit, local SEO, link outreach or another single area, confirmed before work starts.",
  },
  {
    title: "A broader programme",
    text: "Several services for one site or for more than one client, with the list and the fee discussed after we understand the work.",
  },
  {
    title: "Alongside your team",
    text: "You can keep strategy and client communication, and ask Webamazee to execute a defined part of the SEO.",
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
    href: "/services/social-media-marketing",
    label: "Social Media Marketing",
    text: "Campaign work outside this SEO partnership.",
  },
  {
    href: "/free-seo-audit",
    label: "Free SEO Audit",
    text: "An automated homepage check, not a consultation.",
  },
  {
    href: "/contact",
    label: "Contact",
    text: "Reach the team without the partnership form.",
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

export const whiteLabelClientCounts = ["1", "2-5", "6-15", "16-30", "More than 30", "It varies"];

const schemaDescription =
  "White label SEO services for agencies, studios and consultants. Webamazee supports agreed SEO execution while the partner keeps the client relationship and presents the work under its own brand.";

export const whiteLabelSeoService: Service = {
  slug: WHITE_LABEL_SLUG,
  name: "White Label SEO",
  shortName: "White Label SEO",
  icon: "Handshake",
  tagline: "SEO delivery behind your brand",
  shortDesc:
    "SEO delivery for agencies that keep the client relationship and present the work under their own brand.",
  metaTitle: "White Label SEO Services for Agencies",
  metaDescription: WHITE_LABEL_DESCRIPTION,
  keyword: "white label SEO services",
  metaKeywords: WHITE_LABEL_KEYWORDS,
  hero: {
    eyebrow: "White Label SEO",
    title: "White Label SEO Services for Agencies",
    highlight: "Deliver SEO under your own brand.",
    subtitle:
      "Webamazee supports agencies, studios and consultants with SEO execution while you keep the client relationship and present the work under your own brand.",
    trust: [
      "Your client relationship stays with you",
      "Scope is agreed before any work starts",
      "No ranking, traffic or link guarantees",
    ],
  },
  pains: [
    {
      title: "SEO sold without delivery capacity",
      desc: "The agency owns the relationship but does not have enough specialist time to do the work.",
    },
    {
      title: "Too many disciplines for one hire",
      desc: "Technical, local, content and link work rarely sit with one person.",
    },
    {
      title: "An unclear handoff",
      desc: "Without an agreed scope, it is hard to know who is responsible for what.",
    },
    {
      title: "Promises the work cannot support",
      desc: "Rankings and traffic cannot be guaranteed, so the delivery boundary has to be clear.",
    },
  ],
  overview: [
    "White label SEO means a delivery partner carries out agreed search work while the agency, studio or consultant keeps the client relationship and presents the work under its own brand.",
    "Webamazee can act as that partner for technical, on-page, research, content, link, local, e-commerce and audit work. The partnership is scoped before work starts.",
    schemaDescription,
  ],
  whoNeeds: whiteLabelAudiences.map((item) => item.title),
  examples: whiteLabelEngagement.map((item) => item.text),
  whyMattersTitle: "Why agencies use a delivery partner",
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
    icon: "Handshake",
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
