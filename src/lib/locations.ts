import { indiaLocationPages } from "./locations-india";
import { commercialLocationPages } from "./locations-commercial";
import { intlCommercialLocationPages } from "./locations-commercial-intl";
import { applyApprovedLocationMeta } from "./location-meta";

/**
 * Centralized location-based SEO page registry.
 *
 * Each entry is a fully data-driven landing page targeting a location + service
 * combination. All metadata, structured data, canonical URLs, internal links
 * and sitemap entries are derived from these entries — so adding a new location
 * page is just: add an entry here + create a thin route folder.
 *
 * Public URLs are flat and SEO-friendly (no /locations/ prefix).
 * Webamazee is positioned as a GLOBAL digital growth company — these are target
 * SEO landing pages, not claims of local offices or restricted service areas.
 */

export type LocationService =
  | "web-design"
  | "seo"
  | "digital-marketing"
  | "ai-marketing";

/** Title-case a keyword for the H1 / page title (keeps small words lowercase). */
function titleCase(s: string): string {
  const small = new Set(["in", "and", "the", "of", "for", "on", "a", "an", "to"]);
  return s
    .split(" ")
    .map((w, i) =>
      i === 0 || !small.has(w) ? w.charAt(0).toUpperCase() + w.slice(1) : w
    )
    .join(" ");
}

/**
 * A long-form topical block rendered as its own section.
 *
 * Used when a page needs depth that the fixed section grid cannot express —
 * for example a dedicated local SEO or technical SEO explainer. The shape is
 * deliberately generic so one renderer covers every deep-dive on a page.
 */
export type LocationDeepDive = {
  /** Rendered as the section H2. */
  heading: string;
  eyebrow?: string;
  intro?: string[];
  /** Grouped bullet points rendered as cards with an H3 each. */
  groups?: { title: string; points: string[] }[];
  /** Closing note rendered as a single emphasised paragraph. */
  note?: string;
  /** Contextual internal links rendered as pills under the block. */
  links?: { label: string; href: string }[];
};

export type LocationPage = {
  slug: string;
  location: string;
  country: string;
  service: LocationService;
  primaryKeyword: string;
  metaTitle: string;
  /** Use when the page title already includes the site brand. */
  absoluteTitle?: boolean;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroText: string;
  intro: string[];
  /** Search-intent: points the page genuinely answers for the searcher. */
  intent?: { heading: string; body: string }[];
  /** Core service explanation — what the customer actually receives. */
  coreService?: string[];
  whyNeeds: { title: string; desc: string }[];
  /**
   * Service cards. `slug` resolves to `/services/<slug>` unless an explicit
   * `href` is provided (used when the right destination is a page outside
   * `/services`, e.g. the free SEO audit tool).
   */
  servicesIncluded: { name: string; slug: string; desc: string; benefit?: string; href?: string }[];
  whyChoose: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  relevantServices: { name: string; slug: string }[];
  outcomes: string[];
  /** Industries relevant to the location + service. */
  industries?: { name: string; desc: string; href?: string }[];
  /** Supporting blog links (only real existing posts). */
  blogLinks?: { label: string; href: string }[];
  /** Selected real projects that support the location page. */
  portfolioLinks?: { label: string; href: string; description?: string }[];
  /** Existing location-specific service routes linked from priority location hubs. */
  locationServices?: { name: string; description: string; cta: string; href: string }[];
  /** Location cluster internal links (contextual, not a footer block). */
  clusterLinks?: { label: string; href: string }[];
  /** Optional heading for the cluster link strip (defaults to nearby-locations wording). */
  clusterTitle?: string;
  /** Optional hero call-to-action overrides (max two are rendered). */
  heroCtas?: { label: string; href: string }[];
  /** Hide the shared global statistics band on this page. */
  hideStats?: boolean;
  /**
   * Render the genuine Google Business Profile review section on this page.
   * Only enable where the real, published reviews support the claims made.
   */
  showReviews?: boolean;
  /** Render the inline free SEO-audit request form near the end of the page. */
  showLeadForm?: boolean;
  /** Page-specific Open Graph / social image (falls back to the site default). */
  ogImage?: string;
  /** Page-specific Open Graph / Twitter title (falls back to the SEO title). */
  ogTitle?: string;
  /**
   * A single genuine, verified project used as proof high on the page.
   * Every field must come from existing repository data.
   */
  featuredProject?: {
    eyebrow: string;
    heading: string;
    name: string;
    market: string;
    year: string;
    body: string[];
    tech: string[];
    image: string;
    imageAlt: string;
    caseStudyHref: string;
    liveUrl: string;
  };
  /** Platforms and technologies genuinely used by Webamazee. */
  technologies?: { heading: string; intro: string; items: { name: string; desc: string }[] };
  /** Remote collaboration explainer. */
  remoteDelivery?: { heading: string; intro: string; steps: { title: string; desc: string }[] };
  /** Commercial "what does it cost" section (no invented pricing). */
  pricing?: {
    heading: string;
    intro: string[];
    factors: { title: string; desc: string }[];
    note?: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
  faqs: { q: string; a: string }[];
  internalLinks: { label: string; href: string }[];
  keywords: string[];
  contentNotes: { heading: string; body: string }[];
  /**
   * Optional H2 overrides for the shared sections, so a hand-written page can
   * use wording that matches its own search intent instead of the generic
   * template phrasing. Anything omitted keeps the shared default.
   */
  sectionTitles?: {
    intro?: string;
    coreService?: string;
    whyNeeds?: string;
    servicesIncluded?: string;
    whyChoose?: string;
    process?: string;
    outcomes?: string;
    industries?: string;
  };
  /** Optional long-form topical sections rendered as their own blocks. */
  deepDives?: LocationDeepDive[];
  /** Optional replacement for the shared "outcomes are not guaranteed" note. */
  outcomesNote?: string;
  /** Optional location-specific closing CTA copy. */
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
};

// ---------- Shared, brand-consistent sections (slightly tailored per service) ----------

const webDesignProcess = [
  { step: "01", title: "Discover", desc: "We map your business goals, audience and competitors to define the right build." },
  { step: "02", title: "Strategy", desc: "We plan the site structure, messaging and conversion paths before designing." },
  { step: "03", title: "Design & Build", desc: "We craft a fast, modern, SEO-friendly website on a solid technical foundation." },
  { step: "04", title: "Launch", desc: "We go live with analytics, tracking and quality checks in place." },
  { step: "05", title: "Measure & Improve", desc: "We monitor performance and refine the site to keep improving results." },
];

const seoProcess = [
  { step: "01", title: "Discover", desc: "We audit your site, market and competitors to find real opportunities." },
  { step: "02", title: "Strategy", desc: "We build a keyword and content plan aligned to your business goals." },
  { step: "03", title: "Optimize", desc: "We improve technical, on-page and content signals across your site." },
  { step: "04", title: "Launch", desc: "We roll out changes and connect measurement and reporting." },
  { step: "05", title: "Measure & Improve", desc: "We track rankings and traffic, then iterate to compound growth." },
];

const webDesignWhyChoose = [
  { title: "Strategy-first approach", desc: "We design around your goals and your customers, not just aesthetics." },
  { title: "SEO-friendly development", desc: "Clean structure, fast pages and semantic markup built in from the start." },
  { title: "Conversion-focused design", desc: "Every layout and call to action is built to turn visitors into enquiries." },
  { title: "Performance optimization", desc: "Speed and Core Web Vitals are a core part of every build." },
  { title: "Global experience", desc: "We help businesses worldwide with modern, scalable websites." },
];

const seoWhyChoose = [
  { title: "AI-powered SEO", desc: "We combine AI-assisted analysis with human strategy for better results." },
  { title: "Data-driven strategy", desc: "Every decision is backed by analytics and real search data." },
  { title: "White-hat only", desc: "Ethical, Google-safe tactics that protect your business long-term." },
  { title: "Transparent communication", desc: "Clear reporting on rankings, traffic and progress." },
  { title: "Global experience", desc: "We help businesses worldwide improve their organic visibility." },
];

const webDesignOutcomes = [
  "A fast, modern website that builds credibility",
  "Clearer messaging that helps visitors understand your offer",
  "Conversion-focused pages that turn traffic into enquiries",
  "A site built to rank well on search engines",
  "A better experience on mobile and desktop alike",
];

const seoOutcomes = [
  "Better organic search visibility",
  "More qualified, relevant traffic",
  "Higher conversion potential from search visitors",
  "Stronger on-page and technical foundations",
  "Clear reporting on rankings and progress",
];

const globalPositioning =
  "Webamazee works with businesses in different markets through structured online collaboration, clear milestones and practical digital execution tailored to their real service area.";

// ---------- Location content (unique per market) ----------

function buildEntry({
  slug,
  location,
  country,
  service,
  primaryKeyword,
  intro,
  whyNeeds,
  servicesIncluded,
  faqs,
  contentNotes,
  marketNotes,
}: {
  slug: string;
  location: string;
  country: string;
  service: LocationService;
  primaryKeyword: string;
  intro: string[];
  whyNeeds: { title: string; desc: string }[];
  servicesIncluded: { name: string; slug: string; desc: string }[];
  faqs: { q: string; a: string }[];
  contentNotes: { heading: string; body: string }[];
  marketNotes: string;
}): LocationPage {
  const isDesign = service === "web-design";
  const serviceNoun = isDesign ? "Web Designing" : "SEO Services";
  const eyebrow = `WEBAMAZEE · ${location.toUpperCase()}`;
  const h1 = titleCase(primaryKeyword);

  const relevantServices = isDesign
    ? [
        { name: "Website Development", slug: "website-development" },
        { name: "Website Redesign", slug: "website-redesign" },
        { name: "Landing Page Development", slug: "landing-page-development" },
        { name: "E-Commerce Development", slug: "ecommerce-development" },
        { name: "SEO Services", slug: "seo-services" },
        { name: "Technical SEO", slug: "technical-seo" },
      ]
    : [
        { name: "AI SEO", slug: "ai-seo" },
        { name: "Technical SEO", slug: "technical-seo" },
        { name: "Local SEO", slug: "local-seo" },
        { name: "Google Ranking Growth", slug: "google-ranking-growth" },
        { name: "Competitor Analysis", slug: "competitor-analysis" },
        { name: "Link Building", slug: "link-building" },
        { name: "AI Content Optimization", slug: "ai-content-optimization" },
      ];

  const internalLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const capTitle = h1;
  return {
    slug,
    location,
    country,
    service,
    primaryKeyword,
    metaTitle: capTitle,
    metaDescription: isDesign
      ? `Looking for a ${primaryKeyword}? Webamazee creates fast, modern and conversion-focused websites designed to help businesses grow online. Get a free website audit.`
      : `Grow your online visibility with strategic ${primaryKeyword.toLowerCase()} including technical SEO, content optimization and Google ranking growth. Get a free audit.`,
    h1,
    eyebrow,
    heroText: isDesign
      ? `Create a fast, modern and conversion-focused website designed to help your business attract customers, build credibility and grow online.`
      : `Improve your search visibility, organic traffic, qualified leads and website conversions with strategic, white-hat SEO built for real results.`,
    intro: [marketNotes, ...intro, globalPositioning],
    whyNeeds,
    servicesIncluded,
    whyChoose: isDesign ? webDesignWhyChoose : seoWhyChoose,
    process: isDesign ? webDesignProcess : seoProcess,
    relevantServices,
    outcomes: isDesign ? webDesignOutcomes : seoOutcomes,
    faqs,
    internalLinks,
    keywords: [primaryKeyword, location, country, isDesign ? "web design" : "SEO"],
    contentNotes,
  };
}

// ---------- 1 & 2. ZIRAKPUR ----------

const zirakpurIntro = [
  "Zirakpur is a growing hub for businesses across retail, real estate, healthcare and services, often serving customers across the wider Chandigarh Tricity region. For many of these businesses, a strong online presence is no longer optional — it's how new customers find them.",
];

export const locationPages: LocationPage[] = [
  buildEntry({
    slug: "web-designing-company-zirakpur",
    location: "Zirakpur",
    country: "India",
    service: "web-design",
    primaryKeyword: "web designing company in Zirakpur",
    marketNotes:
      "Businesses in and around Zirakpur increasingly compete for attention online. A professional website helps local businesses stand out, build trust and turn searches into enquiries.",
    intro: [
      "A well-designed website is the foundation of a modern business. In Zirakpur, where customers often compare options online before visiting or calling, your website is often their first impression.",
      "Webamazee designs and builds fast, modern, conversion-focused websites that help Zirakpur businesses attract customers, build credibility and grow online — whether you need a business website, an online store or a redesign.",
    ],
    whyNeeds: [
      { title: "Online competition", desc: "Customers compare businesses online, so a weak website can send them to a competitor." },
      { title: "Mobile usage", desc: "Most local searches happen on phones — your site must work beautifully on mobile." },
      { title: "Credibility", desc: "A professional website reassures customers you're established and trustworthy." },
      { title: "Lead generation", desc: "Clear calls to action turn visitors into enquiries, calls and sales." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "A professional site that represents your brand and captures enquiries." },
      { name: "Website Development", slug: "website-development", desc: "Fast, reliable builds on a modern technical foundation." },
      { name: "WordPress Development", slug: "website-development", desc: "Easy-to-manage websites you can update yourself." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores built to sell and scale." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "Focused pages that convert ads and campaigns." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an outdated site without losing SEO value." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Interfaces that are clear, intuitive and on-brand." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Faster pages that rank better and convert more." },
    ],
    faqs: [
      { q: "How much does a website cost in Zirakpur?", a: "The cost depends on the scope — a business site differs from an e-commerce store. We provide clear, fixed quotes tailored to your goals after a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes. We modernize outdated sites and preserve your SEO value during the migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes. Clean structure, fast pages and semantic markup are built in from the start." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build online stores with checkout, payments and product management." },
      { q: "Can Webamazee work with businesses outside Zirakpur?", a: "Absolutely. Webamazee is a global digital growth company helping businesses online worldwide." },
    ],
    contentNotes: [
      { heading: "A website that works as hard as you do", body: "Your website should do more than look good — it should attract visitors, answer their questions and turn them into enquiries. We focus on clear messaging, strong calls to action and a design that reflects your brand." },
      { heading: "Designed for how customers search today", body: "People in and around Zirakpur use search engines and their phones to find businesses. A responsive, fast website ensures you're there when they're looking, whether they're on a laptop or a mobile device." },
    ],
  }),
  buildEntry({
    slug: "seo-services-zirakpur",
    location: "Zirakpur",
    country: "India",
    service: "seo",
    primaryKeyword: "SEO services in Zirakpur",
    marketNotes:
      "For Zirakpur businesses, showing up when customers search matters. SEO helps you become visible for the services you offer in your local market.",
    intro: [
      "Search is where many customers begin — whether they're looking for a service, a product or a local provider. If your business doesn't appear, those customers never get a chance to know you.",
      "Webamazee provides strategic SEO services that help Zirakpur businesses improve their search visibility, attract relevant traffic and convert more of it into enquiries and sales.",
    ],
    whyNeeds: [
      { title: "Local search visibility", desc: "Customers search for services near them — being visible in those results matters." },
      { title: "Organic traffic", desc: "Search traffic is highly relevant and cost-effective compared to paid ads." },
      { title: "Qualified leads", desc: "People searching for your service are already interested in what you offer." },
      { title: "Google rankings", desc: "Higher rankings mean more visibility, more clicks and more enquiries." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix crawlability, speed and site health for better rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize titles, content and structure for relevant keywords." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve visibility for location-based searches." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to understand intent and build content that ranks." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Refine content to be genuinely helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Understand what's working for competitors and find gaps." },
      { name: "Link Building", slug: "link-building", desc: "Earn quality backlinks that strengthen authority." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "A data-led path to improving your search positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we help businesses improve visibility for location-based searches relevant to their market." },
      { q: "Can you improve existing Google rankings?", a: "Yes. We audit your current situation and build a strategy to improve your search positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix crawlability, site speed and technical health issues that limit rankings." },
      { q: "Can you work with businesses outside Zirakpur?", a: "Absolutely. Webamazee is a global digital growth company helping businesses online worldwide." },
      { q: "How does your SEO process work?", a: "We discover, strategize, optimize, launch and measure — with clear reporting throughout." },
    ],
    contentNotes: [
      { heading: "SEO reviewed over time", body: "SEO is iterative. We review changes against your starting point and adjust the plan as search performance and business priorities evolve." },
      { heading: "A transparent, ethical approach", body: "We use white-hat, Google-safe techniques and report clearly on rankings, traffic and progress — so you always know what your investment is doing." },
    ],
  }),

  // ---------- 3 & 4. NEW ZEALAND ----------

  buildEntry({
    slug: "web-designing-company-new-zealand",
    location: "New Zealand",
    country: "New Zealand",
    service: "web-design",
    primaryKeyword: "web designing company in New Zealand",
    marketNotes:
      "New Zealand businesses — from local services to hospitality and retail — rely on a strong online presence to connect with customers. A fast, trustworthy website helps you stand out and grow.",
    intro: [
      "A great website helps New Zealand businesses build credibility, win trust and convert visitors into customers. Whether you're a local service provider or an established brand, your website is central to how customers experience you.",
      "Webamazee designs and builds premium, conversion-focused websites for businesses across New Zealand — with performance and SEO considered as part of the project scope.",
    ],
    whyNeeds: [
      { title: "Customer trust", desc: "A polished website reassures customers you're professional and reliable." },
      { title: "Local search", desc: "Customers search for providers nearby — a strong site helps you get found." },
      { title: "Mobile experience", desc: "New Zealanders browse on phones; your site must perform on every device." },
      { title: "Conversion", desc: "Clear messaging and calls to action turn visits into enquiries." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "Professional sites that represent your brand." },
      { name: "Website Development", slug: "website-development", desc: "Fast, modern builds on a solid technical foundation." },
      { name: "WordPress Development", slug: "website-development", desc: "Easy-to-manage websites you can update yourself." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores built for New Zealand businesses." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "High-converting pages for campaigns and offers." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an existing site while protecting SEO." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Clear, intuitive, on-brand interfaces." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Faster pages that rank and convert better." },
    ],
    faqs: [
      { q: "How much does a website cost in New Zealand?", a: "Costs vary with scope. We provide transparent, fixed quotes after understanding your goals in a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes, and we preserve your SEO value during the migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes — clean structure, fast pages and semantic markup are standard." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build online stores with payments and product management." },
      { q: "Can Webamazee work with businesses outside New Zealand?", a: "Yes. Webamazee is a global digital growth company helping businesses online worldwide." },
    ],
    contentNotes: [
      { heading: "A website that builds confidence", body: "For New Zealand customers, trust is everything. A fast, clear, professional website shows you're a business they can rely on — and helps you convert interest into enquiries." },
      { heading: "Performance matters", body: "New Zealanders expect fast, responsive websites. We optimize speed and mobile experience so your site performs brilliantly on every device." },
    ],
  }),
  {
  ...buildEntry({
    slug: "seo-services-new-zealand",
    location: "New Zealand",
    country: "New Zealand",
    service: "seo",
    primaryKeyword: "SEO services in New Zealand",
    marketNotes:
      "New Zealand businesses compete for attention in search results. Strategic SEO helps them get found by the right customers and grow sustainably.",
    intro: [
      "When customers search for what you offer, do they find you? SEO helps New Zealand businesses appear in relevant search results, attract quality traffic and grow online.",
      "Webamazee provides strategic SEO services tailored to New Zealand businesses — improving visibility, organic traffic and enquiries with a transparent, ethical approach.",
    ],
    whyNeeds: [
      { title: "Competitive search", desc: "Stand out among businesses competing for the same customers." },
      { title: "Organic growth", desc: "Build sustainable traffic without relying only on paid ads." },
      { title: "Qualified leads", desc: "Attract people already searching for your services." },
      { title: "Local relevance", desc: "Improve visibility for the searches your customers make." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix site health and crawlability for better rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize content and structure for relevant keywords." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve visibility in location-based searches." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to understand intent and build winning content." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Make content genuinely helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Find opportunities your competitors are missing." },
      { name: "Link Building", slug: "link-building", desc: "Earn authority that supports rankings." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "A data-led path to improving positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we improve visibility for the location-based searches relevant to your business." },
      { q: "Can you improve existing rankings?", a: "Yes — we audit your current situation and build a strategy to improve positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix speed, crawlability and technical issues." },
      { q: "Can you work with businesses outside New Zealand?", a: "Yes. Webamazee is a global digital growth company." },
      { q: "How does your SEO process work?", a: "Discover, strategize, optimize, launch and measure — with clear reporting throughout." },
    ],
    contentNotes: [
      { heading: "Sustainable, compounding growth", body: "SEO builds on itself. Each improvement strengthens the next, so your visibility and traffic grow steadily over time." },
      { heading: "A transparent partnership", body: "We keep you informed with clear reporting on rankings, traffic and progress — so you always know what's working." },
    ],
  }),
  clusterTitle: "Related New Zealand services",
  clusterLinks: [
    { label: "Web Design in New Zealand", href: "/web-designing-company-new-zealand" },
    { label: "New Zealand Services", href: "/services-in-new-zealand" },
  ],
  },

  // ---------- 5 & 6. UNITED STATES ----------

  buildEntry({
    slug: "web-designing-company-united-states",
    location: "United States",
    country: "United States",
    service: "web-design",
    primaryKeyword: "web designing company in United States",
    marketNotes:
      "The US digital market is highly competitive. A fast, polished, conversion-focused website helps American businesses stand out, build trust and win customers online.",
    intro: [
      "In a market as competitive as the United States, your website is one of your most powerful assets. It's how you make a strong first impression, build credibility and convert visitors into customers.",
      "Webamazee designs and builds premium, high-performance websites for US businesses — focused on conversion, speed and search visibility in a crowded digital landscape.",
    ],
    whyNeeds: [
      { title: "Competitive markets", desc: "Stand out among businesses vying for the same customers online." },
      { title: "Lead generation", desc: "Clear paths from visitor to enquiry and sale." },
      { title: "Scalability", desc: "Websites built to grow with your business and audience." },
      { title: "Credibility", desc: "A professional site builds the trust customers need to buy." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "Professional sites that build trust and convert." },
      { name: "Website Development", slug: "website-development", desc: "Fast, modern builds engineered for performance." },
      { name: "WordPress Development", slug: "website-development", desc: "Manageable websites you can update yourself." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Stores built to sell at scale." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "Focused pages that maximize campaign ROI." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an existing site without losing SEO." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Interfaces optimized for clarity and conversion." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Fast pages that rank higher and convert more." },
    ],
    faqs: [
      { q: "How much does a website cost in the United States?", a: "Costs depend on scope. We provide clear, fixed quotes tailored to your business after a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes, and we preserve your SEO value during migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes — clean structure, fast pages and semantic markup are standard." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build scalable online stores with payments and product management." },
      { q: "Can Webamazee work with businesses outside the United States?", a: "Yes. Webamazee is a global digital growth company." },
    ],
    contentNotes: [
      { heading: "Built to win in a competitive market", body: "American customers have plenty of choice. A fast, polished, conversion-focused website helps you stand out and turn interest into action." },
      { heading: "Speed is a competitive advantage", body: "Every second matters. We optimize performance so your site loads fast, ranks well and keeps visitors engaged." },
    ],
  }),
  buildEntry({
    slug: "seo-services-united-states",
    location: "United States",
    country: "United States",
    service: "seo",
    primaryKeyword: "SEO services in United States",
    marketNotes:
      "US search results are fiercely competitive. Strategic SEO helps American businesses win visibility, attract qualified traffic and grow sustainably.",
    intro: [
      "In the United States, search is where customers compare options and make decisions. SEO helps your business appear in relevant results, attract the right traffic and convert it into growth.",
      "Webamazee provides strategic, white-hat SEO for US businesses — improving visibility, organic traffic and enquiries with a data-driven approach.",
    ],
    whyNeeds: [
      { title: "Competitive search results", desc: "Win visibility in a crowded, high-competition market." },
      { title: "Lead generation", desc: "Attract customers actively searching for your services." },
      { title: "Organic traffic", desc: "Build sustainable traffic that reduces reliance on paid ads." },
      { title: "Conversion optimization", desc: "Turn search visitors into enquiries and customers." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix site health for better crawlability and rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize content and structure for target keywords." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve visibility in local and regional searches." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to understand intent and build winning content." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Make content genuinely helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Find opportunities competitors are missing." },
      { name: "Link Building", slug: "link-building", desc: "Earn quality backlinks that support rankings." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "A data-led path to improving positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we improve visibility for location-based searches." },
      { q: "Can you improve existing rankings?", a: "Yes — we audit and build a strategy to improve positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix speed, crawlability and technical issues." },
      { q: "Can you work with businesses outside the United States?", a: "Yes. Webamazee is a global digital growth company." },
      { q: "How does your SEO process work?", a: "Discover, strategize, optimize, launch and measure." },
    ],
    contentNotes: [
      { heading: "Winning in a crowded market", body: "Competitive keywords take work. Our data-driven approach targets the opportunities most likely to move your business forward." },
      { heading: "A long-term, ethical approach", body: "We build sustainable rankings with white-hat techniques and clear reporting, so growth lasts." },
    ],
  }),

  // ---------- 7 & 8. UNITED KINGDOM ----------

  buildEntry({
    slug: "web-designing-company-united-kingdom",
    location: "United Kingdom",
    country: "United Kingdom",
    service: "web-design",
    primaryKeyword: "web designing company in United Kingdom",
    marketNotes:
      "UK businesses across services, retail and hospitality need a strong online presence to build credibility and win customers. A fast, professional website makes that possible.",
    intro: [
      "Your website is often the first thing UK customers see about your business. A clear, fast, professional site builds trust and turns interest into enquiries.",
      "Webamazee designs and builds premium, conversion-focused websites for UK businesses — with performance and SEO built in from the start.",
    ],
    whyNeeds: [
      { title: "Credibility", desc: "A polished website reassures customers you're professional." },
      { title: "Local markets", desc: "Service businesses need a strong local online presence." },
      { title: "Search visibility", desc: "A well-built site helps you get found in search results." },
      { title: "Conversion", desc: "Clear calls to action turn visitors into customers." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "Professional sites that build trust." },
      { name: "Website Development", slug: "website-development", desc: "Fast, modern builds." },
      { name: "WordPress Development", slug: "website-development", desc: "Easy-to-manage websites." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores built to sell." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "High-converting campaign pages." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an existing site while protecting SEO." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Clear, on-brand interfaces." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Faster pages that rank and convert." },
    ],
    faqs: [
      { q: "How much does a website cost in the United Kingdom?", a: "Costs vary with scope. We provide clear, fixed quotes after a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes, and we preserve your SEO value during migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes — clean structure, fast pages and semantic markup are standard." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build online stores with payments and product management." },
      { q: "Can Webamazee work with businesses outside the United Kingdom?", a: "Yes. Webamazee is a global digital growth company." },
    ],
    contentNotes: [
      { heading: "Building trust with a professional presence", body: "UK customers value reliability. A clear, professional website helps you make a confident first impression and convert interest into enquiries." },
      { heading: "Fast, responsive, and ready to convert", body: "We optimize speed and mobile experience so your site performs brilliantly and turns visitors into customers." },
    ],
  }),
  buildEntry({
    slug: "seo-services-united-kingdom",
    location: "United Kingdom",
    country: "United Kingdom",
    service: "seo",
    primaryKeyword: "SEO services in United Kingdom",
    marketNotes:
      "UK search markets are competitive, especially for local services. SEO helps businesses get found by the right customers and grow sustainably.",
    intro: [
      "When customers search for your services in the UK, visibility matters. SEO helps you appear in relevant results, attract qualified traffic and grow.",
      "Webamazee provides strategic, white-hat SEO for UK businesses — improving visibility, organic traffic and enquiries with a clear, ethical approach.",
    ],
    whyNeeds: [
      { title: "Competitive local markets", desc: "Stand out among businesses serving the same customers." },
      { title: "Service businesses", desc: "SEO helps service providers get found for what they offer." },
      { title: "Search visibility", desc: "Appear in the results your customers actually see." },
      { title: "Conversion", desc: "Turn search visitors into enquiries and customers." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix site health for better rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize content and structure." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve local search visibility." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to build content that ranks." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Make content helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Find winning opportunities." },
      { name: "Link Building", slug: "link-building", desc: "Earn authority that supports rankings." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "Improve your search positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we improve local search visibility." },
      { q: "Can you improve existing rankings?", a: "Yes — we audit and build a strategy to improve positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix speed and technical issues." },
      { q: "Can you work with businesses outside the United Kingdom?", a: "Yes. Webamazee is a global digital growth company." },
      { q: "How does your SEO process work?", a: "Discover, strategize, optimize, launch and measure." },
    ],
    contentNotes: [
      { heading: "A clear path to better visibility", body: "We focus on the searches that matter to your business and build a plan to win them — sustainably and ethically." },
      { heading: "Transparent, long-term growth", body: "Clear reporting and white-hat techniques mean your SEO investment compounds over time." },
    ],
  }),

  // ---------- 9 & 10. AUSTRALIA ----------

  buildEntry({
    slug: "web-designing-company-australia",
    location: "Australia",
    country: "Australia",
    service: "web-design",
    primaryKeyword: "web designing company in Australia",
    marketNotes:
      "Australian businesses across services, retail and hospitality rely on a strong online presence to connect with customers. A fast, professional website builds credibility and drives growth.",
    intro: [
      "Your website is central to how Australian customers experience your business. A fast, clear, professional site builds trust and turns visits into enquiries.",
      "Webamazee designs and builds premium, conversion-focused websites for Australian businesses — with performance and SEO built in from the start.",
    ],
    whyNeeds: [
      { title: "Customer trust", desc: "A professional site reassures customers you're reliable." },
      { title: "Local search", desc: "Customers search for providers — a strong site helps you get found." },
      { title: "Performance", desc: "Australian customers expect fast, responsive websites." },
      { title: "Lead generation", desc: "Clear calls to action turn visitors into enquiries." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "Professional sites that build trust." },
      { name: "Website Development", slug: "website-development", desc: "Fast, modern builds." },
      { name: "WordPress Development", slug: "website-development", desc: "Easy-to-manage websites." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores built to sell." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "High-converting campaign pages." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an existing site while protecting SEO." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Clear, on-brand interfaces." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Faster pages that rank and convert." },
    ],
    faqs: [
      { q: "How much does a website cost in Australia?", a: "Costs depend on scope. We provide clear, fixed quotes after a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes, and we preserve your SEO value during migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes — clean structure, fast pages and semantic markup are standard." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build online stores with payments and product management." },
      { q: "Can Webamazee work with businesses outside Australia?", a: "Yes. Webamazee is a global digital growth company." },
    ],
    contentNotes: [
      { heading: "Built for how Australians buy", body: "Customers expect a fast, clear, trustworthy online experience. We build websites that deliver on that expectation and turn interest into action." },
      { heading: "Performance and SEO from the start", body: "We optimize speed, structure and on-page fundamentals so your website ranks and converts." },
    ],
  }),
  buildEntry({
    slug: "seo-services-australia",
    location: "Australia",
    country: "Australia",
    service: "seo",
    primaryKeyword: "SEO services in Australia",
    marketNotes:
      "Australian search markets are competitive, especially for service businesses. SEO helps businesses get found, attract quality traffic and grow.",
    intro: [
      "When customers search for your services in Australia, being visible matters. SEO helps you appear in relevant results, attract qualified traffic and grow sustainably.",
      "Webamazee provides strategic, white-hat SEO for Australian businesses — improving visibility, organic traffic and enquiries with a transparent approach.",
    ],
    whyNeeds: [
      { title: "Competitive search", desc: "Stand out among businesses serving the same customers." },
      { title: "Service businesses", desc: "SEO helps service providers get found for what they offer." },
      { title: "Organic traffic", desc: "Build sustainable traffic that reduces paid-ad reliance." },
      { title: "Lead generation", desc: "Attract customers actively searching for your services." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix site health for better rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize content and structure." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve local search visibility." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to build content that ranks." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Make content helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Find winning opportunities." },
      { name: "Link Building", slug: "link-building", desc: "Earn authority that supports rankings." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "Improve your search positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we improve local search visibility." },
      { q: "Can you improve existing rankings?", a: "Yes — we audit and build a strategy to improve positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix speed and technical issues." },
      { q: "Can you work with businesses outside Australia?", a: "Yes. Webamazee is a global digital growth company." },
      { q: "How does your SEO process work?", a: "Discover, strategize, optimize, launch and measure." },
    ],
    contentNotes: [
      { heading: "A sustainable path to growth", body: "We focus on the searches that matter and build an ethical, data-driven plan that compounds over time." },
      { heading: "Clear reporting, real progress", body: "You'll always know what's working with transparent reporting on rankings, traffic and progress." },
    ],
  }),

  // ---------- 11 & 12. UAE ----------

  buildEntry({
    slug: "web-designing-company-uae",
    location: "UAE",
    country: "United Arab Emirates",
    service: "web-design",
    primaryKeyword: "web designing company in UAE",
    marketNotes:
      "The UAE's digital market is fast-moving and competitive. A premium, high-performance website helps businesses position themselves strongly and win customers online.",
    intro: [
      "In a competitive market like the UAE, your website is a statement about your business. A premium, fast, conversion-focused site helps you stand out, build trust and grow.",
      "Webamazee designs and builds premium websites for UAE businesses — focused on positioning, performance and conversion.",
    ],
    whyNeeds: [
      { title: "Premium positioning", desc: "A polished website reflects the quality of your business." },
      { title: "Competitive markets", desc: "Stand out in a crowded, fast-moving digital landscape." },
      { title: "Lead generation", desc: "Clear paths from visitor to enquiry and sale." },
      { title: "International audience", desc: "A strong site helps you connect with global customers." },
    ],
    servicesIncluded: [
      { name: "Business Website Design", slug: "website-development", desc: "Premium sites that build trust." },
      { name: "Website Development", slug: "website-development", desc: "Fast, modern builds." },
      { name: "WordPress Development", slug: "website-development", desc: "Easy-to-manage websites." },
      { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores built to sell." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "High-converting campaign pages." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Modernize an existing site while protecting SEO." },
      { name: "UI/UX Design", slug: "website-redesign", desc: "Clear, premium interfaces." },
      { name: "Website Speed Optimization", slug: "website-development", desc: "Faster pages that rank and convert." },
    ],
    faqs: [
      { q: "How much does a website cost in the UAE?", a: "Costs depend on scope and positioning. We provide clear, fixed quotes after a free consultation." },
      { q: "How long does website development take?", a: "Project timing depends on scope, content readiness and integrations. We confirm a schedule after reviewing the requirements." },
      { q: "Can Webamazee redesign an existing website?", a: "Yes, and we preserve your SEO value during migration." },
      { q: "Do you build SEO-friendly websites?", a: "Yes — clean structure, fast pages and semantic markup are standard." },
      { q: "Can you build an e-commerce website?", a: "Yes, we build online stores with payments and product management." },
      { q: "Can Webamazee work with businesses outside the UAE?", a: "Yes. Webamazee is a global digital growth company." },
    ],
    contentNotes: [
      { heading: "A premium presence that wins trust", body: "In a market that values quality, a polished, high-performance website helps you position your business strongly and convert interest into customers." },
      { heading: "Built to perform globally", body: "We optimize speed, mobile experience and SEO so your site performs brilliantly for international audiences." },
    ],
  }),
  buildEntry({
    slug: "seo-services-uae",
    location: "UAE",
    country: "United Arab Emirates",
    service: "seo",
    primaryKeyword: "SEO services in UAE",
    marketNotes:
      "The UAE's search market is competitive and international. Strategic SEO helps businesses improve visibility, attract qualified traffic and grow.",
    intro: [
      "In a competitive market like the UAE, visibility online is essential. SEO helps your business appear in relevant search results, attract the right customers and grow.",
      "Webamazee provides strategic, white-hat SEO for UAE businesses — improving visibility, organic traffic and enquiries with a data-driven approach.",
    ],
    whyNeeds: [
      { title: "Competitive search", desc: "Stand out in a fast-moving, competitive market." },
      { title: "Lead generation", desc: "Attract customers actively searching for your services." },
      { title: "Search visibility", desc: "Appear in the results your customers see." },
      { title: "Conversion", desc: "Turn search visitors into enquiries and customers." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Fix site health for better rankings." },
      { name: "On-Page SEO", slug: "seo-services", desc: "Optimize content and structure." },
      { name: "Local SEO", slug: "local-seo", desc: "Improve local search visibility." },
      { name: "AI SEO", slug: "ai-seo", desc: "Use AI to build content that ranks." },
      { name: "Content Optimization", slug: "ai-content-optimization", desc: "Make content helpful and searchable." },
      { name: "Competitor Analysis", slug: "competitor-analysis", desc: "Find winning opportunities." },
      { name: "Link Building", slug: "link-building", desc: "Earn authority that supports rankings." },
      { name: "Google Ranking Growth", slug: "google-ranking-growth", desc: "Improve your search positions." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Search outcomes depend on the starting point, competition and implementation. We review progress against an agreed baseline." },
      { q: "Do you provide local SEO?", a: "Yes, we improve local search visibility." },
      { q: "Can you improve existing rankings?", a: "Yes — we audit and build a strategy to improve positions." },
      { q: "Do you provide technical SEO?", a: "Yes, we fix speed and technical issues." },
      { q: "Can you work with businesses outside the UAE?", a: "Yes. Webamazee is a global digital growth company." },
      { q: "How does your SEO process work?", a: "Discover, strategize, optimize, launch and measure." },
    ],
    contentNotes: [
      { heading: "Winning visibility in a competitive market", body: "We focus on the searches that matter to your business and build an ethical, data-driven plan to win them." },
      { heading: "A long-term, transparent approach", body: "White-hat techniques and clear reporting mean your SEO investment compounds over time." },
    ],
  }),
];

/**
 * SEO location pages with hand-written content.
 *
 * These keep their own H1, title and service grid — only the curated detail
 * overrides are applied, never the web-design priority rewrite below.
 */
const prioritySeoSlugs = new Set(["seo-services-zirakpur"]);

const priorityWebDesignSlugs = new Set([
  "web-designing-company-zirakpur",
  "web-designing-company-mohali",
  "web-designing-company-panchkula",
  "web-designing-company-chandigarh",
  "web-designing-company-new-zealand",
  "web-designing-company-united-states",
  "web-designing-company-united-kingdom",
  "web-designing-company-uae",
]);

const completeWebServices = [
  { name: "Website Development", slug: "website-development", desc: "Strategy, design and development for a fast, responsive business website.", benefit: "A dependable digital foundation" },
  { name: "Web Design", slug: "website-development", desc: "Clear, brand-aligned interfaces planned around real customer journeys.", benefit: "A credible first impression" },
  { name: "E-Commerce Development", slug: "ecommerce-development", desc: "Online stores with practical product, cart and checkout experiences.", benefit: "A smoother route to purchase" },
  { name: "SEO Services", slug: "seo-services", desc: "Technical, on-page and content work that supports organic visibility.", benefit: "Build relevant search visibility" },
  { name: "Landing Page Development", slug: "landing-page-development", desc: "Focused campaign pages with one clear conversion goal.", benefit: "Turn campaign traffic into action" },
  { name: "Website Redesign", slug: "website-redesign", desc: "Modernise an existing website while planning carefully around its SEO value.", benefit: "Improve the experience without careless migration" },
  { name: "AI SEO", slug: "ai-seo", desc: "Human-led search strategy supported by AI-assisted research and analysis.", benefit: "Sharper search intent coverage" },
  { name: "AI Content Optimization", slug: "ai-content-optimization", desc: "Improve useful website content around audience needs and search intent.", benefit: "Clearer, more relevant content" },
];

const locationProjectLinks = [
  { label: "Kabir Oil Mill e-commerce case study", href: "/work/kabir-oil-mill", description: "A complete online store for an oil products business." },
  { label: "Wellington Tours website case study", href: "/work/wellington-tours", description: "A New Zealand travel website built to support enquiries." },
  { label: "Shine Gold Tours India redesign", href: "/work/shine-gold-tours-india", description: "A modern travel website redesign focused on discovery and leads." },
];

const locationServiceRoutes: Record<string, { seo: string; digital: string; ai: string; audience: string }> = {
  "web-designing-company-zirakpur": {
    seo: "/seo-services-zirakpur",
    digital: "/digital-marketing-company-zirakpur",
    ai: "/ai-marketing-company-zirakpur",
    audience: "local customers across Zirakpur and the wider Tricity",
  },
  "web-designing-company-chandigarh": {
    seo: "/seo-services-chandigarh",
    digital: "/digital-marketing-company-chandigarh",
    ai: "/ai-marketing-company-chandigarh",
    audience: "professional and consumer audiences across Chandigarh and the Tricity",
  },
  "web-designing-company-mohali": {
    seo: "/seo-services-mohali",
    digital: "/digital-marketing-company-mohali",
    ai: "/ai-marketing-company-mohali",
    audience: "technology, B2B and service buyers in Mohali",
  },
  "web-designing-company-panchkula": {
    seo: "/seo-services-panchkula",
    digital: "/digital-marketing-company-panchkula",
    ai: "/ai-marketing-company-panchkula",
    audience: "customers comparing trusted providers in Panchkula and nearby markets",
  },
  "web-designing-company-new-zealand": {
    seo: "/seo-services-new-zealand",
    digital: "/digital-marketing-company-new-zealand",
    ai: "/ai-marketing-company-new-zealand",
    audience: "regional, nationwide and tourism audiences in New Zealand",
  },
  "web-designing-company-united-states": {
    seo: "/seo-services-united-states",
    digital: "/digital-marketing-company-usa",
    ai: "/ai-marketing-company-usa",
    audience: "competitive regional and national audiences in the United States",
  },
  "web-designing-company-united-kingdom": {
    seo: "/seo-services-united-kingdom",
    digital: "/digital-marketing-company-uk",
    ai: "/ai-marketing-company-uk",
    audience: "regional and UK-wide customers who value clear service information",
  },
  "web-designing-company-uae": {
    seo: "/seo-services-uae",
    digital: "/digital-marketing-company-uae",
    ai: "/ai-marketing-company-uae",
    audience: "local, expatriate and international buyers in the UAE",
  },
};

function buildLocationServices(page: LocationPage) {
  const routes = locationServiceRoutes[page.slug];
  if (!routes) return undefined;
  return [
    {
      name: `Web Designing Company in ${page.location}`,
      description: `Build a fast, conversion-focused website for ${routes.audience}.`,
      cta: "Explore Web Design",
      href: `/${page.slug}`,
    },
    {
      name: `SEO Services in ${page.location}`,
      description: `Strengthen search visibility with useful content and technical SEO shaped around ${routes.audience}.`,
      cta: "Explore SEO Services",
      href: routes.seo,
    },
    {
      name: `Digital Marketing Company in ${page.location}`,
      description: `Connect website, search, content and measurement for ${routes.audience}.`,
      cta: "Explore Digital Marketing",
      href: routes.digital,
    },
    {
      name: `AI Marketing Company in ${page.location}`,
      description: `Use human-led AI research and optimisation to support marketing for ${routes.audience}.`,
      cta: "Explore AI Marketing",
      href: routes.ai,
    },
  ];
}

/**
 * A six-step SEO process for the curated Zirakpur page. The shared
 * five-step `seoProcess` stays as the default for every other location page.
 */
const zirakpurSeoProcess = [
  {
    step: "01",
    title: "SEO & Website Audit",
    desc: "A full crawl, Search Console review, indexation checks and competitor benchmark, ending in a prioritised list of what is currently limiting visibility — agreed as the baseline everything else is measured against.",
  },
  {
    step: "02",
    title: "Keyword & Search Intent Research",
    desc: "Search terms grouped by intent rather than volume: service searches with local modifiers, research questions asked before a decision, and comparison or brand searches made just before someone contacts you. Each group is matched to a page that can realistically earn it.",
  },
  {
    step: "03",
    title: "Technical & On-Page Optimization",
    desc: "Crawlability, indexation, canonicals, redirects, internal linking, metadata, page structure, image handling and Core Web Vitals — fixed in order of impact rather than in a fixed order of convenience.",
  },
  {
    step: "04",
    title: "Content & Local SEO",
    desc: "Service and location pages, Google Business Profile accuracy, review process guidance, and content that answers the questions customers actually ask before they call, message or visit.",
  },
  {
    step: "05",
    title: "Authority & Off-Page Strategy",
    desc: "Links, mentions and citations approached through relevance instead of volume, supported by ongoing competitor gap analysis so the plan responds to what rivals in the Tricity are actually doing.",
  },
  {
    step: "06",
    title: "Monitoring & Continuous Optimization",
    desc: "Regular review of Search Console data, rankings, page performance and enquiries — because SEO is an ongoing programme, not a one-off fix. The plan is adjusted as the data, the algorithm and your business priorities change.",
  },
];

/**
 * Curated content for the priority SEO location pages.
 *
 * Every claim here is either a description of Webamazee's own working method or
 * a general statement about how search works. No rankings, client counts,
 * awards, timelines or percentage improvements are invented.
 */
const prioritySeoDetails: Record<string, Partial<LocationPage>> = {
  "seo-services-zirakpur": {
    metaTitle: "SEO Company in Zirakpur | Local & Technical SEO",
    ogTitle: "SEO Company in Zirakpur & Tricity | Webamazee",
    metaDescription:
      "Looking for an SEO company in Zirakpur? Webamazee offers local, technical and content SEO with a clear scope, measurable reporting and a free SEO audit.",
    h1: "SEO Company in Zirakpur — Built Around Enquiries, Not Just Rankings",
    heroText:
      "Webamazee is an SEO company in Zirakpur helping businesses become easier to find on Google — through sound technical health, content that matches how people search, and local visibility across the Tricity. We work remotely with businesses in Zirakpur and beyond.",
    heroCtas: [
      { label: "Get a Free SEO Audit", href: "/free-seo-audit" },
      { label: "Talk to Our Team", href: "/contact" },
    ],
    // The shared proof band shows unsubstantiated "40+ clients / 50+ websites"
    // figures. On this page it is replaced by evidence we can actually point to:
    // a real portfolio project below and the genuine Google review section.
    hideStats: true,
    showReviews: true,
    ogImage: "/images/og/seo-company-zirakpur-og.jpg",
    // Every field below is taken from the published portfolio record for this
    // project (src/lib/portfolio.ts) — no results, metrics or client claims invented.
    featuredProject: {
      eyebrow: "Real, verifiable work",
      heading: "A real Indian business website rebuilt for discovery and enquiries",
      name: "Shine Gold Tours India",
      market: "Travel and Tourism · India",
      year: "2025",
      body: [
        "Shine Gold Tours India needed a stronger visual hierarchy and a more inviting way for travellers to discover destinations and tour options. Webamazee redesigned the site with a modern UI and UX, clearer content organisation and responsive enquiry paths.",
        "The project is listed in our public portfolio alongside its live website, so the work can be reviewed directly rather than taken on trust. SEO considerations — structure, metadata and enquiry paths — were part of the redesign, not an afterthought.",
      ],
      tech: ["WordPress", "HTML5", "CSS3", "JavaScript", "Responsive UI"],
      image: "/images/portfolio/shine-gold-tours-india-live-homepage.webp",
      imageAlt: "Shine Gold Tours India redesigned travel website homepage by Webamazee",
      caseStudyHref: "/work/shine-gold-tours-india",
      liveUrl: "https://shinegoldtoursindia.com/",
    },
    keywords: [
      "SEO company in Zirakpur",
      "SEO services in Zirakpur",
      "SEO agency in Zirakpur",
      "local SEO services in Zirakpur",
      "technical SEO services Zirakpur",
      "SEO audit in Zirakpur",
      "SEO experts in Zirakpur",
      "SEO services Zirakpur",
      "local SEO agency Zirakpur",
      "digital marketing company in Zirakpur",
      "Zirakpur",
      "India",
    ],
    sectionTitles: {
      intro: "If you're comparing SEO companies in Zirakpur, start here",
      coreService: "What SEO in Zirakpur actually involves",
      whyNeeds: "Common SEO challenges businesses in Zirakpur face",
      servicesIncluded: "Our SEO services in Zirakpur",
      whyChoose: "Why choose Webamazee as your SEO company in Zirakpur",
      process: "Our SEO process",
      outcomes: "What SEO can help you achieve",
      industries: "SEO strategies for different Zirakpur businesses",
    },
    intro: [
      "Webamazee is an SEO company in Zirakpur businesses work with when organic search needs to produce enquiries, not just traffic. Engagements combine local SEO, technical SEO, on-page optimisation, content and authority building into a single plan that is measured against a documented baseline.",
      "Most Zirakpur businesses compete in a connected market. A customer may search from Zirakpur, compare options in Chandigarh or Mohali, then call, message or travel. Being visible across that journey depends on several things working together: a website search engines can crawl, pages that answer the questions people actually ask, consistent business information, and enough topical authority for those pages to be taken seriously.",
      "We work remotely, with defined milestones, written updates and scheduled reviews, so progress does not depend on frequent in-person meetings. Webamazee does not promise a specific position or a fixed date for results — outcomes depend on competition, the condition of the website, existing authority, how quickly recommendations are implemented and time. What we do commit to is a clear scope, priority-led work and reporting you can check.",
    ],
    coreService: [
      "An SEO engagement starts with the commercial question rather than the keyword list: which searches, if you appeared for them, would realistically bring in the customers you want? That answer decides which pages get built or improved, which local signals matter, and what is deliberately left alone.",
      "From there the work usually splits across five connected areas. Local SEO covers Google Business Profile accuracy, service-area relevance, consistent business details and location pages that genuinely describe where and how you serve. Technical SEO covers crawlability, indexation, canonicals, sitemaps, robots.txt rules, redirects, Core Web Vitals and structured data. On-page work covers titles, headings, internal links and page structure. Content covers the questions customers ask before they contact you. Authority covers the links, mentions and wider footprint that make the other four areas count for more.",
      "Keyword research sits underneath all of it. For a Zirakpur business that usually means three overlapping groups: service terms with local intent, problem-led questions from people still researching, and comparison or brand searches made just before someone decides. Each group needs a different kind of page, and treating all three the same way is one of the most common reasons local SEO stalls.",
      "Implementation is where most of the value sits. We can make the changes directly on your website, or work alongside your developer or existing agency with written, prioritised recommendations. Either way the reporting covers the work completed, the queries and pages that moved, and the enquiries those pages produced.",
    ],
    whyNeeds: [
      { title: "Pages that don't appear for relevant searches", desc: "Key service pages missing from the queries customers actually use, so competitors capture that demand instead." },
      { title: "Technical issues quietly holding the site back", desc: "Crawlability, indexation, speed and duplication problems cap how far even good content can go." },
      { title: "Structure that works against you", desc: "Flat internal linking leaves important pages buried — for search engines and for visitors alike." },
      { title: "Content without local relevance", desc: "Pages that never describe how and where you actually serve can't compete for local searches." },
      { title: "A website that still isn't found", desc: "Having a website is not the same as being visible. If you don't appear for the right searches, the site isn't doing its job." },
      { title: "Visitors who don't become enquiries", desc: "Traffic arrives but leaves without calling or messaging — the offer, the proof or the next step isn't clear enough." },
    ],
    servicesIncluded: [
      { name: "Technical SEO", slug: "technical-seo", desc: "Crawlability, indexation, canonicals, sitemaps, redirects and Core Web Vitals — the foundation everything else stands on.", benefit: "A site search engines can trust" },
      { name: "On-Page SEO", slug: "seo-services", desc: "Titles, headings, internal links and page structure mapped to the way people actually search.", benefit: "Clearer relevance signals" },
      { name: "Local SEO", slug: "local-seo", desc: "Google Business Profile accuracy, service-area content and consistent business details across the Tricity.", benefit: "Stronger local relevance" },
      { name: "SEO Content Strategy", slug: "ai-content-optimization", desc: "Service and question pages planned around what customers ask before they contact you.", benefit: "Content that earns its place" },
      { name: "Keyword Research", slug: "competitor-analysis", desc: "Service, question and comparison searches mapped to pages that can realistically earn them.", benefit: "Evidence, not guesswork" },
      { name: "Website SEO Audit", slug: "seo-audit", href: "/free-seo-audit", desc: "A prioritised list of what is limiting visibility today — technical, on-page and local — agreed as the baseline.", benefit: "A clear starting point" },
      { name: "Link Building", slug: "link-building", desc: "Relevant links, mentions and citations approached through relevance, not volume.", benefit: "Authority that compounds" },
      { name: "AI Search Optimisation", slug: "ai-seo", desc: "Clear answers, consistent business details and structured data for classic search and AI answer engines.", benefit: "Coverage of modern discovery" },
    ],
    whyChoose: [
      { title: "A clear project scope", desc: "You know what is being done, by when, and against what starting point — agreed before the work begins." },
      { title: "Practical, prioritised recommendations", desc: "Work is ordered by likely impact on enquiries, not by what is easiest to sell or fastest to tick off." },
      { title: "Technical and content, planned together", desc: "Crawlable foundations and useful content in one plan — and where fixes need development, we can implement them directly." },
      { title: "Transparent reporting", desc: "Monthly reporting against an agreed baseline: work completed, queries and pages that moved, and the enquiries they produced." },
      { title: "Communication that keeps work moving", desc: "Defined milestones, written updates and scheduled reviews, so progress does not stall between meetings." },
      { title: "Remote collaboration, done properly", desc: "Structured online delivery keeps the plan specific to Zirakpur without requiring a local office or frequent travel." },
    ],
    process: zirakpurSeoProcess,
    deepDives: [
      {
        heading: "What the first months usually look like",
        eyebrow: "Realistic timeline",
        intro: [
          "A typical sequence for a single-location business with a working website — a pattern, not a promise of dates or positions. Competition, the condition of the site and how quickly changes are approved all affect timing.",
          "For competitive local terms, meaningful movement commonly takes several months. Anyone giving a fixed date for a specific position is guessing.",
        ],
        groups: [
          {
            title: "Month 1",
            points: [
              "Audit, tracking set-up and an agreed baseline.",
              "Priority fixes identified and started.",
            ],
          },
          {
            title: "Months 2–3",
            points: [
              "Technical and on-page fixes on the pages that matter.",
              "First new or rewritten service pages published.",
              "Early signals show up as impressions and wider query coverage.",
            ],
          },
          {
            title: "Months 4–6",
            points: [
              "Authority work begins to compound.",
              "Enquiry impact reviewed against the baseline.",
              "What moves is doubled down on; what does not is dropped.",
            ],
          },
        ],
        note: "Timelines vary with competition and starting condition. We report against your own baseline rather than promising a position by a date.",
      },
      {
        heading: "Local SEO for Zirakpur",
        eyebrow: "Local search",
        intro: [
          "The local SEO services in Zirakpur cover the part of search that connects a business to people searching with a place in mind, or searching from a place. For a Zirakpur business that usually means three overlapping audiences: people in Zirakpur itself, people moving through the Tricity, and people elsewhere researching the area before they arrive.",
          "The work is mostly factual and unglamorous. It is also where local service businesses tend to see the clearest movement, because it depends less on outranking national publishers and more on being accurate, consistent and genuinely useful.",
        ],
        groups: [
          {
            title: "Google Business Profile",
            points: [
              "Categories, services, hours and attributes completed properly and kept accurate — not set once and forgotten.",
              "Photography and posts that reflect the real premises or work, within Google's guidelines.",
              "Review responses handled as part of normal operations. We advise on process; we never buy, trade or fabricate reviews.",
            ],
          },
          {
            title: "Location pages and service-area relevance",
            points: [
              "Pages that describe where you serve and what genuinely changes there, written for a person rather than as a place-name swap.",
              "Zirakpur localities, the Chandigarh–Ambala corridor and the wider Tricity referenced only where the business really serves them.",
              "Consistent name, address and phone details across the site, so search engines and customers see the same information.",
            ],
          },
          {
            title: "Local pack and map results",
            points: [
              "Proximity, relevance and prominence all influence map results, and no one can control where a searcher happens to be standing.",
              "We optimise what is legitimately in your control — profile accuracy, categories, local content, citations and reviews — and we do not promise a map position.",
            ],
          },
          {
            title: "Citations and consistency",
            points: [
              "Listings reviewed and corrected on the directories and platforms that actually matter for your category.",
              "Duplicate or conflicting business records identified, because inconsistency dilutes trust in the details search engines rely on.",
            ],
          },
          {
            title: "How local SEO is measured",
            points: [
              "Google Business Profile insights — profile views, searches, direction requests, calls and messages — compared month on month.",
              "Local pack and map positions for the service terms customers actually use, tracked against the agreed baseline.",
              "Search Console impressions and clicks for location and service pages, not just the homepage.",
              "Enquiries attributed to local search — calls, form submissions and WhatsApp messages — rather than traffic for its own sake.",
            ],
          },
        ],
        note: "Reviews carry real weight in local search and in the decision that follows it. They have to be earned. We can help you design a request and response process that works within platform rules.",
      },
      {
        heading: "Technical SEO for Zirakpur businesses",
        eyebrow: "Technical foundations",
        intro: [
          "Technical SEO services in Zirakpur will not rescue a website that has nothing useful to say, but weak technical foundations will quietly cap even a good one. If a search engine cannot crawl a page, or if three different URLs serve the same content, the best page on the site can still go unnoticed.",
          "In practice, most issues we find on small and mid-sized business websites fall into a fairly short list.",
        ],
        groups: [
          {
            title: "Crawlability and indexability",
            points: [
              "robots.txt rules, noindex tags and server responses reviewed so important pages can actually be crawled and indexed.",
              "XML sitemaps kept accurate and submitted, with stale or redirected URLs removed.",
              "Google Search Console used as the primary evidence source for coverage, page indexing and manual actions.",
            ],
          },
          {
            title: "Duplication and canonicalisation",
            points: [
              "One preferred version of every page: consistent trailing slashes, HTTP to HTTPS and non-www to www handled with a single redirect.",
              "Canonical tags used where similar pages genuinely need to exist, and parameters that generate duplicate URLs brought under control.",
              "Paginated, filtered and campaign URLs reviewed so they do not create an endless supply of near-duplicates.",
            ],
          },
          {
            title: "Performance and mobile usability",
            points: [
              "Core Web Vitals — LCP, CLS and INP — reviewed on the templates people actually land on, not just the homepage.",
              "Images resized, compressed and served in modern formats, with lazy loading where it genuinely helps.",
              "Layouts, fonts and tap targets checked at the screen sizes local customers use.",
            ],
          },
          {
            title: "Structure, data and migration",
            points: [
              "Structured data added where it honestly describes the page: Organization, Service, Breadcrumb, FAQ where the questions are visible, and Product for stores.",
              "Internal linking reviewed so priority pages sit within a couple of clicks and receive contextual anchor text.",
              "Redirects planned and tested on any redesign or replatform, so visibility already earned is not thrown away.",
            ],
          },
        ],
        note: "If your site needs development work to fix any of this, Webamazee can implement it rather than leaving you with a document and a developer quote.",
      },
      {
        heading: "SEO and AI search",
        eyebrow: "Modern discovery",
        intro: [
          "Search no longer ends at ten blue links. Google's AI Overviews, along with assistants such as ChatGPT, Gemini and Perplexity, increasingly answer questions directly and cite a small number of sources. That does not replace SEO, but it does change what a well-optimised page looks like.",
          "The practical shift is towards clarity. Systems that generate answers lean on content that states facts plainly, keeps its entities consistent and shows its sources.",
        ],
        groups: [
          {
            title: "What we optimise for",
            points: [
              "Direct answers to the questions customers actually ask, placed near the top of the page instead of buried under preamble.",
              "Entity clarity — the same business name, address, services and people described consistently across the site and the wider web.",
              "Structured data that describes what a page genuinely is, so machines do not have to guess.",
              "Topical depth rather than isolated posts: a cluster of related pages that covers a subject properly.",
            ],
          },
          {
            title: "What we do not claim",
            points: [
              "Nobody can guarantee inclusion in an AI Overview, and no legitimate agency can promise it — these systems select sources dynamically.",
              "What we can do is make a site easier to understand, easier to cite and more credible to reference. That is the controllable part, and it also helps traditional rankings.",
            ],
          },
        ],
        links: [
          { label: "What Is AI SEO? AI-Powered SEO Guide for 2026", href: "/blog/ai-seo-guide-2026" },
          { label: "AEO vs GEO vs SEO: What's the Difference in 2026?", href: "/blog/aeo-vs-geo-vs-seo" },
          { label: "SEO vs AI SEO: What Is the Difference and Which One Does Your Business Need?", href: "/blog/seo-vs-ai-seo" },
        ],
      },
      {
        heading: "How to choose an SEO company in Zirakpur",
        eyebrow: "Making the decision",
        intro: [
          "Choosing an SEO company or SEO agency in Zirakpur is mostly a question of trust and fit, and most businesses will be weighing up two or three options. These are the questions worth putting to any agency you are considering — including us.",
        ],
        groups: [
          {
            title: "Questions worth asking any SEO company",
            points: [
              "What exactly will be done each month, and who will do it?",
              "How will progress be reported, and against what starting point?",
              "What access, content or approvals will you need from us?",
              "What happens if the plan needs to change after three months?",
              "Are the techniques used ones you would be comfortable explaining to Google?",
            ],
          },
          {
            title: "How Webamazee answers them",
            points: [
              "A written scope built around priorities, not a fixed task list that ignores what your site actually needs.",
              "Reporting against an agreed baseline, covering work completed, queries, pages and enquiries.",
              "Remote collaboration with defined milestones and scheduled reviews, so work does not stall between meetings.",
              "Ethical, Google-safe methods only — no link schemes, no doorway pages, no invented proof.",
            ],
          },
        ],
        note: "Cost and timelines are covered in the FAQ below. The honest answer is that both depend on the starting point, so we scope before quoting rather than quoting before understanding.",
      },
      {
        heading: "Your SEO deliverables, made explicit",
        eyebrow: "What you receive",
        intro: [
          "It is hard to judge an SEO proposal when the work is described in vague terms. This checklist sets out the concrete deliverables a typical Webamazee engagement produces, so the SEO services in Zirakpur you compare can be judged on what is actually handed over rather than on promises.",
        ],
        groups: [
          {
            title: "Research and foundation",
            points: [
              "Technical SEO audit with a prioritised list of the issues currently limiting visibility.",
              "Keyword and search-intent map covering service, question and comparison searches.",
              "Competitor benchmark against the businesses you really lose customers to.",
              "Documented baseline from Search Console and analytics, agreed before work begins.",
            ],
          },
          {
            title: "On-page and technical work",
            points: [
              "Title, meta, heading and internal-link improvements on the pages that matter.",
              "Canonical, redirect, sitemap and robots.txt corrections where they are needed.",
              "Core Web Vitals and image optimisation, including sizing, formats and lazy loading.",
              "Structured data added only where it honestly describes the visible content.",
            ],
          },
          {
            title: "Content and local SEO",
            points: [
              "Service and location page copy written around real customer questions.",
              "Google Business Profile cleanup: categories, services, hours and attributes.",
              "Citation consistency review across the platforms relevant to your category.",
              "A review-request and response process that stays within platform rules.",
            ],
          },
          {
            title: "Authority and reporting",
            points: [
              "Relevance-led link, mention and citation outreach rather than volume schemes.",
              "Monthly report covering work completed, rankings, traffic and enquiries.",
              "Scheduled review with clear priorities for the next cycle of work.",
              "Direct implementation where useful, so recommendations do not sit in a document.",
            ],
          },
        ],
        note: "Deliverables are scoped to your site's needs — a clean, newer site needs different work from an older one with technical debt. You receive the work itself, not just a list of suggestions.",
        links: [
          { label: "Start with a free SEO audit", href: "/free-seo-audit" },
          { label: "Explore our SEO services", href: "/services/seo-services" },
        ],
      },
    ],
    outcomes: [
      "Greater visibility for the searches that match what you actually sell",
      "More qualified organic traffic — people searching with intent, not volume for its own sake",
      "A stronger local presence across Zirakpur and the wider Tricity",
      "More relevant enquiries from pages that answer real questions",
      "Better conversion opportunities through clearer page structure and calls to action",
      "Growing topical authority, so new pages can gain traction faster than the first ones did",
    ],
    outcomesNote:
      "These are the outcomes good SEO practice is designed to support. They are not guaranteed. Real results depend on your competition, the condition of your website, the authority it already has, how quickly recommendations are implemented and how much time the work is given.",
    industries: [
      { name: "Real Estate and Property", desc: "Project, builder and locality pages built around how buyers actually search, with enquiry paths that work on a phone.", href: "/seo-for-local-business" },
      { name: "Restaurants and Cafes", desc: "Menu, location and opening information made machine-readable, plus the local signals behind \"near me\" searches.", href: "/seo-for-local-business" },
      { name: "Hotels and Guest Houses", desc: "Room, location and local-attraction content for people researching the Tricity before they travel.", href: "/seo-for-tourism" },
      { name: "Healthcare and Clinics", desc: "Condition, treatment and doctor pages written for patients, with the trust signals health searches demand.", href: "/seo-for-healthcare" },
      { name: "Gyms and Fitness Studios", desc: "Programme, timetable and membership pages that compete locally rather than against national fitness publishers.", href: "/seo-for-local-business" },
      { name: "Salons and Beauty", desc: "Service, price-range and stylist pages supported by a review process that compounds over time.", href: "/seo-for-local-business" },
      { name: "Education and Coaching", desc: "Course, admission and outcome pages for a decision families research over weeks, not minutes.", href: "/seo-for-professional-services" },
      { name: "Professional Services", desc: "Expertise-led content for accountants, lawyers, architects and consultants, where credibility drives the enquiry.", href: "/seo-for-professional-services" },
      { name: "E-Commerce", desc: "Category, product and content structure built for commercial intent instead of general blog traffic.", href: "/seo-for-ecommerce" },
      { name: "Travel and Tourism", desc: "Itinerary, destination and season pages that earn visibility well before the booking decision is made.", href: "/seo-for-tourism" },
      { name: "Local Service Businesses", desc: "Plumbers, electricians, movers and repair services: fast pages, clear service areas and review-led trust.", href: "/seo-for-local-business" },
      { name: "SaaS and Technology", desc: "Problem-led and comparison content for buyers who research thoroughly before they ever speak to sales.", href: "/seo-for-saas" },
    ],
    pricing: {
      heading: "What SEO costs in Zirakpur",
      intro: [
        "There is no single answer, and any agency that quotes a monthly fee before looking at your website is guessing. Cost is driven by how much work it takes to move a specific site in a specific market.",
        "Webamazee scopes the engagement after an audit, then proposes a monthly or project fee against a written scope. A single-location local business usually needs less than a brand competing across the whole Tricity, and a site with years of technical debt needs more than a clean one.",
      ],
      factors: [
        { title: "Competition", desc: "A niche B2B service is a different job from competing for real estate, healthcare or hospitality terms across the Tricity." },
        { title: "Starting condition", desc: "Technical debt, thin content or a messy migration history all need remedial work before growth work can compound." },
        { title: "Content scope", desc: "How many service, location and question-led pages genuinely need writing or rewriting." },
        { title: "Implementation", desc: "Whether we change the site directly or work alongside your own developers affects how much of the budget goes to execution." },
        { title: "Market coverage", desc: "Serving Zirakpur alone is a smaller job than targeting Zirakpur, Chandigarh, Mohali and Panchkula together." },
        { title: "Reporting cadence", desc: "How often we review, how deep the reporting goes, and whether SEO is connected to wider marketing activity." },
      ],
      note: "No price list is published here because a generic one would be misleading. If you are comparing affordable SEO services in Zirakpur, compare the scope behind each quote rather than only the monthly fee — a cheap retainer that cannot cover technical, content and local work rarely moves the metrics that matter. A free audit and a short conversation are enough to give a realistic range for your site.",
      ctaLabel: "Request an SEO Proposal",
      ctaHref: "/contact",
      secondaryLabel: "Get a Free SEO Audit",
      secondaryHref: "/free-seo-audit",
    },
    contentNotes: [
      { heading: "Competing across the Tricity", body: "A Zirakpur business usually needs local relevance and regional reach at the same time. We help you present your service area and offer clearly, without repeating place names across every paragraph just to signal location." },
      { heading: "Areas, not a single pin", body: "Zirakpur is not one uniform market. Searches connected with VIP Road, Dhakoli, Baltana, the Patiala Road side, Airport Road and the Chandigarh–Ambala Highway corridor tend to carry different intent — passing-through traffic behaves differently from residents searching from a neighbourhood. Content that reflects those patterns honestly is more useful than a page that repeats the town name." },
      { heading: "Built for mobile-first discovery", body: "Local searches are usually made on a phone, often on the move or on an unreliable connection. Page weight, image handling and tap targets matter for the ranking as much as they do for the person waiting for the page to load." },
      { heading: "Search-ready without doorway copy", body: "Local visibility is supported by useful service information, factual service areas and genuine internal links — not by thin location pages built only to match a search term." },
    ],
    faqs: [
      {
        q: "What does an SEO company in Zirakpur do?",
        a: "It improves how visible a business is in organic search for the terms its customers actually use. In practice that means auditing the website, researching search intent, fixing technical and on-page issues, building or improving service and location content, strengthening local signals such as Google Business Profile, earning relevant authority, and reporting on what changed.",
      },
      {
        q: "How much do SEO services in Zirakpur cost?",
        a: "It depends on competition, the condition of your website, how much content is needed, which markets you target and whether we implement changes directly. We scope the work after an audit and then quote against a written scope, rather than publishing a price that would not reflect your situation.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can be implemented within weeks and sometimes move things quickly. Broader visibility usually takes months, because search engines need time to crawl changes, evaluate content and compare it with competitors. We agree a baseline at the start so progress can be judged against your own starting point — and we do not give fixed dates for specific positions.",
      },
      {
        q: "Can Webamazee guarantee first-page rankings?",
        a: "No. Rankings depend on your competitors, the condition of your website, the authority it already has and Google's own systems, none of which anyone can fully control. We commit to a clear scope, priority-led work and honest reporting instead — not to positions or timelines.",
      },
      {
        q: "Does Webamazee provide local SEO services?",
        a: "Yes. Local work covers Google Business Profile accuracy, categories, service-area relevance, consistent name, address and phone details, location pages that genuinely describe where you serve, and a review process that stays within platform rules.",
      },
      {
        q: "Can Webamazee work with businesses remotely?",
        a: "Yes. Most collaboration happens online — scheduled calls, written updates and defined milestones — so progress does not depend on in-person meetings. We work with businesses in Zirakpur, across India and in international markets.",
      },
      {
        q: "What is included in an SEO audit?",
        a: "You can start with the free SEO audit tool on this site, which checks technical, on-page, performance, mobile and structured-data signals and returns a prioritised list of issues. Prefer a human review? Ask us for a manual audit that also covers competitors, search intent and local presence — that review becomes the baseline we report against.",
      },
      {
        q: "Does my business need technical SEO?",
        a: "If search engines struggle to crawl, index or understand your site, yes — technical issues quietly limit everything else you do. Most small and mid-sized sites have at least a few: slow pages, duplicate URLs, missing or stale sitemaps. We check this first, so you only pay for the technical work your site actually needs.",
      },
      {
        q: "How can I get started with Webamazee?",
        a: "Request a free SEO audit from this page or call us. We review your website, your local presence and your competitors, then outline what we would prioritise and why. If the scope fits, you get a written proposal before any work starts.",
      },
      {
        q: "Can you help with my Google Business Profile?",
        a: "Yes. We review and complete the profile, align categories and services with what you actually offer, clean up inconsistent listings and advise on how to request and respond to reviews. We work within Google's rules: a profile needs a real business that meets Google's eligibility guidelines, and we never use virtual offices or fake addresses. We do not promise a specific position in the map pack.",
      },
      {
        q: "Do you provide monthly SEO services?",
        a: "Yes. Most engagements are ongoing monthly retainers, because search visibility needs continuous work and review. Project-based audits and one-off technical clean-ups are also possible where that is the better fit.",
      },
      {
        q: "Do I need a new website before starting SEO?",
        a: "Usually not. Most sites can be improved substantially without rebuilding. A redesign is only worth recommending when the platform itself blocks the technical work — and in that case we plan the migration carefully so existing visibility is preserved.",
      },
      {
        q: "How do I choose an SEO company in Zirakpur?",
        a: "There is no single best SEO company in Zirakpur for every business — the right choice depends on your industry, goals and starting point. When comparing options, ask what will be done each month, who will do it, how progress is reported and against what baseline, and whether the methods used are ones they would defend to Google. Be cautious of guaranteed rankings, fixed timelines, vague reporting or very cheap packages built on tactics that cannot be explained.",
      },
      {
        q: "What industries do you provide SEO for?",
        a: "Common ones include real estate, restaurants and cafes, hotels, healthcare and clinics, gyms, salons, education and coaching, professional services, e-commerce, travel and tourism, local trades and B2B or SaaS companies. The strategy changes by industry because the search intent behind each one is different.",
      },
    ],
    blogLinks: [
      { label: "Local SEO Checklist for Service Businesses", href: "/blog/local-seo-checklist" },
      { label: "Core Web Vitals for Business Websites: A Practical Guide", href: "/blog/core-web-vitals-guide" },
      { label: "What Is AI SEO? AI-Powered SEO Guide for 2026", href: "/blog/ai-seo-guide-2026" },
      { label: "E-Commerce SEO Strategy: From Category Pages to Product Discovery", href: "/blog/ecommerce-seo-strategy" },
      { label: "When Should You Redesign Your Website? A Practical Business Guide", href: "/blog/redesign-before-after-seo" },
    ],
    clusterTitle: "Related Zirakpur and Tricity pages",
    clusterLinks: [
      { label: "SEO services in Chandigarh", href: "/seo-services-chandigarh" },
      { label: "SEO services in Mohali", href: "/seo-services-mohali" },
      { label: "SEO services in Panchkula", href: "/seo-services-panchkula" },
      { label: "Web design in Zirakpur", href: "/web-designing-company-zirakpur" },
      { label: "Digital marketing company in Zirakpur", href: "/digital-marketing-company-zirakpur" },
    ],
    portfolioLinks: [
      { label: "Shine Gold Tours India redesign", href: "/work/shine-gold-tours-india", description: "A travel website redesign planned around discovery, content structure and enquiries." },
      { label: "Wellington Tours case study", href: "/work/wellington-tours", description: "A travel website built to support enquiries, with SEO considered from the build." },
      { label: "Kabir Oil Mill e-commerce build", href: "/work/kabir-oil-mill", description: "An online store structured so products and categories can be found and indexed." },
    ],
    internalLinks: [
      { label: "Home", href: "/" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Free SEO Audit", href: "/free-seo-audit" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    relevantServices: [
      { name: "Google Ranking Growth", slug: "google-ranking-growth" },
      { name: "Website Development", slug: "website-development" },
      { name: "Website Redesign", slug: "website-redesign" },
    ],
    ctaTitle: "Ready to Improve Your Website's Search Visibility?",
    ctaSubtitle:
      "Tell us what you sell and where you want to be found. We will review your website, your local presence and your competitors, then outline what we would prioritise — or call +91 83605 32487 to talk it through.",
    ctaLabel: "Get a Free SEO Audit",
    ctaHref: "/free-seo-audit",
    ctaSecondaryLabel: "Chat on WhatsApp",
    ctaSecondaryHref:
      "https://wa.me/918360532487?text=Hi%20Webamazee%2C%20I%20would%20like%20to%20discuss%20SEO%20for%20my%20business%20in%20Zirakpur.",
    showLeadForm: true,
  },
};

const priorityLocationDetails: Record<string, Partial<LocationPage>> = {
  "web-designing-company-zirakpur": {
    metaTitle: "Web Designing Company in Zirakpur",
    metaDescription:
      "Webamazee designs fast, mobile-friendly websites for Zirakpur and Tricity businesses. View real work and request a free website consultation from Webamazee.",
    h1: "Web Designing Company in Zirakpur",
    // Exact target keywords for this page (per brief). Kept as a focused set
    // rather than repeating the phrase throughout the page body.
    keywords: [
      "web designing company in Zirakpur",
      "web design company in Zirakpur",
      "website designing company in Zirakpur",
      "website design in Zirakpur",
      "web development company in Zirakpur",
      "website development company in Zirakpur",
      "WordPress development in Zirakpur",
      "ecommerce website development in Zirakpur",
    ],
    heroText: "Webamazee designs and develops fast, modern and conversion-focused websites for businesses in Zirakpur and the Chandigarh Tricity.",

    // Search intent this page genuinely answers — written for a Zirakpur business
    // owner, not repeated keyword blocks.
    intent: [
      {
        heading: "A website that earns enquiries from the Tricity",
        body: "Many Zirakpur businesses draw customers from Zirakpur itself as well as Chandigarh, Mohali and Panchkula. The site needs to make your offer, service area and contact options easy to understand across devices.",
      },
      {
        heading: "Fast-loading pages for mobile-first visitors",
        body: "A lot of local searches in and around Zirakpur happen on phones. We optimise images, code and hosting so pages load quickly, which keeps visitors on the site and supports better search performance.",
      },
      {
        heading: "Found when customers search nearby",
        body: "A clear service structure, useful local content and sensible internal links help search engines understand what you offer and where you serve, so you can appear for relevant local searches.",
      },
      {
        heading: "Built to turn visits into calls and messages",
        body: "Every page is planned around a clear next step — call, WhatsApp, enquiry form, direction or purchase — so the website supports lead generation rather than just looking presentable.",
      },
    ],

    // What a Zirakpur business actually receives — unique, useful detail.
    coreService: [
      "Webamazee plans and builds websites for the way businesses in Zirakpur and the wider Chandigarh Tricity actually win customers. A typical project starts with a short discovery conversation about your offer, the customers you want to reach and the action you want them to take — whether that is a phone call, a WhatsApp message, a form enquiry or an online order.",
      "For service businesses such as clinics, salons, coaching centres, real estate and property consultants, legal and financial advisers, contractors and local trades, we build clear service pages, contact and enquiry journeys, and easy call or WhatsApp options. For restaurants, cafes and retailers, the focus is on menus or catalogues, opening information, location and online orders or reservations. For product and e-commerce businesses, we plan product discovery, cart and checkout so buying is straightforward on mobile.",
      "Every website is mobile responsive and tested across phones, tablets and desktops. We treat page speed and Core Web Vitals as part of the build, not an afterthought, and use clean, semantic structure and sensible heading hierarchy so search engines can understand the site. Calls to action, forms and tracking are set up before launch so you can see where enquiries come from.",
      "After launch we can continue with SEO, local search support and improvements based on real visitor behaviour — so the website keeps pace as your business grows. Throughout the project we collaborate remotely with clear milestones and review stages, which works well for busy Zirakpur business owners.",
    ],

    whyNeeds: [
      { title: "Tricity competition", desc: "Customers can compare providers across Zirakpur, Chandigarh, Mohali and Panchkula, so the website must explain the difference quickly." },
      { title: "Mobile-first discovery", desc: "Local service, retail and property searches often begin on a phone and need direct calls, directions or enquiry paths." },
      { title: "Trust before contact", desc: "Clear services, genuine work and practical business information help a growing company feel established." },
      { title: "Local and wider reach", desc: "The site should support nearby enquiries without limiting a business that also serves the wider region." },
    ],
    whyChoose: [
      { title: "Tricity-aware planning", desc: "We structure pages for businesses competing across connected local markets, not for one isolated neighbourhood." },
      { title: "Lead-focused journeys", desc: "Calls, forms, location information and service details are organised around the way nearby customers decide." },
      { title: "SEO-ready foundations", desc: "Service hierarchy, local relevance and technical structure are considered before launch." },
      { title: "Practical e-commerce", desc: "Retail and product businesses can add a clear online buying experience without unnecessary complexity." },
      { title: "Remote, accountable delivery", desc: "Milestones and shared reviews keep the project clear even when most collaboration happens online." },
    ],
    industries: [
      { name: "Local businesses", desc: "Service pages and contact journeys for businesses serving Zirakpur and the Tricity.", href: "/seo-for-local-business" },
      { name: "E-commerce", desc: "Online stores for retailers and product businesses that want to sell beyond walk-in trade.", href: "/seo-for-ecommerce" },
      { name: "Professional services", desc: "Credibility-led websites for consultants, agencies and specialist practices.", href: "/seo-for-professional-services" },
      { name: "Healthcare", desc: "Clear service and enquiry information for clinics and healthcare providers.", href: "/seo-for-healthcare" },
      { name: "Travel and tourism", desc: "Destination, package and enquiry experiences for travel businesses.", href: "/seo-for-tourism" },
      { name: "Property and home services", desc: "Mobile-friendly websites for businesses responding to local property and household needs." },
    ],
    contentNotes: [
      { heading: "Competing across the Tricity", body: "A Zirakpur website often needs to establish local relevance while explaining why customers from neighbouring Chandigarh, Mohali and Panchkula should choose the business. We help you present your service area and offer clearly without repeating place names across the page." },
      { heading: "Built for fast, mobile-first browsing", body: "Zirakpur customers often search and compare businesses on their phones, sometimes on slower connections. We optimise images, code and page weight so the site loads quickly and stays usable on mobile, which supports both visitor experience and search visibility." },
      { heading: "Designed around enquiries and sales", body: "For local services, restaurants, property, healthcare and retail alike, the website is structured around a clear next step — a call, WhatsApp message, booking, direction or purchase — rather than decorative pages that do not contribute to the business." },
      { heading: "Search-ready without doorway copy", body: "We support local visibility with useful service information, factual service areas and genuine internal links to relevant pages, instead of thin, keyword-stuffed location pages that search engines tend to ignore." },
      { heading: "Fast routes to action", body: "For mobile visitors, clear calls, directions, enquiries and product actions matter more than decorative complexity. We make the contact and conversion paths obvious from every important page." },
    ],
    // Genuine supporting resources (only real existing posts) and nearby
    // Tricity location pages — natural internal linking, not a link dump.
    blogLinks: [
      { label: "How much does it cost to hire a web developer?", href: "/blog/web-developer-cost-guide-2026" },
      { label: "When should you redesign your website? A practical guide", href: "/blog/redesign-before-after-seo" },
      { label: "Core Web Vitals for business websites: a practical guide", href: "/blog/core-web-vitals-guide" },
      { label: "Local SEO checklist for service businesses", href: "/blog/local-seo-checklist" },
    ],
    clusterLinks: [
      { label: "Web design in Chandigarh", href: "/web-designing-company-chandigarh" },
      { label: "Web design in Mohali", href: "/web-designing-company-mohali" },
      { label: "Web design in Panchkula", href: "/web-designing-company-panchkula" },
      { label: "All services in Zirakpur", href: "/services-in-zirakpur" },
    ],
    portfolioLinks: [locationProjectLinks[0], locationProjectLinks[2], locationProjectLinks[1]],
    ctaTitle: "Build a Stronger Digital Presence for Your Zirakpur Business",
    ctaSubtitle: "Tell us how customers currently find you and we will map the website, search and enquiry journey around your next stage of growth.",
    ctaLabel: "Plan Your Website",
  },
  "web-designing-company-mohali": {
    heroText: "Build a polished website for Mohali's technology, B2B and service market—one that explains a complex offer clearly and turns serious research into an enquiry.",
    whyNeeds: [
      { title: "Technology-led expectations", desc: "Startups and IT buyers expect a modern, fast experience that reflects the quality of the team behind it." },
      { title: "Longer B2B decisions", desc: "Capability, process, proof and contact options must support buyers who compare several providers." },
      { title: "Recruitment and credibility", desc: "A clear company story helps customers, partners and prospective team members understand the business." },
      { title: "Scalable content", desc: "Growing teams need a structure that can accommodate new services, products and market pages." },
    ],
    whyChoose: [
      { title: "B2B message clarity", desc: "We turn technical capabilities into pages that decision-makers can understand and navigate." },
      { title: "Scalable architecture", desc: "The content model can grow with new services, sectors and product features." },
      { title: "Performance-conscious build", desc: "Responsive delivery and technical discipline support a professional product impression." },
      { title: "Search and conversion together", desc: "Organic landing pages still guide visitors toward demos, calls or qualified enquiries." },
      { title: "Structured collaboration", desc: "Clear review stages work well with founders, marketing teams and technical stakeholders." },
    ],
    industries: [
      { name: "SaaS and technology", desc: "Product, feature and comparison journeys for software businesses.", href: "/seo-for-saas" },
      { name: "Professional services", desc: "Authority-led sites for consultants, agencies and B2B specialists.", href: "/seo-for-professional-services" },
      { name: "E-commerce", desc: "Maintainable stores for growing product brands.", href: "/seo-for-ecommerce" },
      { name: "Healthcare", desc: "Accessible information and enquiry journeys for clinics and providers.", href: "/seo-for-healthcare" },
      { name: "Local businesses", desc: "Search-ready websites for companies serving Mohali and the wider Tricity.", href: "/seo-for-local-business" },
      { name: "Education and training", desc: "Course, programme and admissions information organised for prospective students." },
    ],
    contentNotes: [
      { heading: "Explaining technical value", body: "Mohali technology and B2B firms often need the website to translate specialist work into outcomes a buyer can evaluate." },
      { heading: "SEO across a longer journey", body: "Feature, service and educational pages can answer different questions before a prospect is ready to contact sales." },
      { heading: "Ready for the next service line", body: "A modular structure avoids a full rebuild whenever the business expands its offer." },
    ],
    portfolioLinks: [locationProjectLinks[1], locationProjectLinks[0], locationProjectLinks[2]],
    ctaTitle: "Plan a Website That Matches Your Mohali Business",
    ctaSubtitle: "Bring us your product, service or growth challenge and we will shape a clear website roadmap around it.",
    ctaLabel: "Discuss Your Website",
  },
  "web-designing-company-panchkula": {
    metaTitle: "Web Design & Digital Marketing in Panchkula",
    heroText: "Create a trustworthy website for Panchkula customers who want clear service information, a strong local reputation and an easy way to take the next step.",
    whyNeeds: [
      { title: "Reputation-led buying", desc: "Professional practices and local services need the website to reinforce trust before a call or appointment." },
      { title: "Cross-city customers", desc: "Many businesses serve the wider Tricity, so navigation and location context must support more than one audience." },
      { title: "Clear appointments and enquiries", desc: "Visitors should quickly find the right service and know how to contact or book." },
      { title: "Modernising established brands", desc: "Long-running businesses often need a better digital experience without losing familiar brand equity." },
    ],
    whyChoose: [
      { title: "Trust-first design", desc: "Service detail, credentials, work and contact information are presented in a calm, credible hierarchy." },
      { title: "Local journey planning", desc: "The site supports calls, enquiries and location intent without turning every paragraph into local keywords." },
      { title: "Careful redesigns", desc: "Existing content and search value are reviewed before changing URLs or page structure." },
      { title: "Accessible mobile experience", desc: "Readable layouts and clear controls support people researching services on the move." },
      { title: "Connected SEO support", desc: "Technical, on-page and content work can continue after launch where required." },
    ],
    industries: [
      { name: "Healthcare", desc: "Reassuring, accessible pages for clinics and specialist providers.", href: "/seo-for-healthcare" },
      { name: "Professional services", desc: "Credibility and enquiry journeys for consultants and practices.", href: "/seo-for-professional-services" },
      { name: "Local businesses", desc: "Service and location visibility for Panchkula-focused companies.", href: "/seo-for-local-business" },
      { name: "E-commerce", desc: "Online stores for retailers moving beyond local footfall.", href: "/seo-for-ecommerce" },
      { name: "Travel and tourism", desc: "Package discovery and enquiry websites for travel operators.", href: "/seo-for-tourism" },
      { name: "Education", desc: "Programme information and enquiry paths for institutes and training providers." },
    ],
    contentNotes: [
      { heading: "Trust before an appointment", body: "For healthcare and professional services, the website should answer practical questions before asking someone to enquire." },
      { heading: "Serving Panchkula and the Tricity", body: "Useful area context and linked service pages can support regional visibility without producing repetitive doorway content." },
      { heading: "Redesign without disruption", body: "Established businesses benefit from an inventory of useful pages, links and search signals before migration." },
    ],
    portfolioLinks: [locationProjectLinks[2], locationProjectLinks[0], locationProjectLinks[1]],
    ctaTitle: "Turn Your Panchkula Website Into a Better Customer Journey",
    ctaSubtitle: "We will review the information customers need and plan a clearer path from first visit to enquiry.",
    ctaLabel: "Start the Conversation",
  },
  "web-designing-company-chandigarh": {
    metaTitle: "Web Design & Digital Marketing in Chandigarh",
    heroText: "Present a Chandigarh business with the clarity expected in a competitive professional market, from the first search result to the final enquiry or purchase action.",
    whyNeeds: [
      { title: "Professional competition", desc: "A polished digital presence helps firms stand out when buyers compare expertise and service quality." },
      { title: "Regional visibility", desc: "Many organisations serve the full Tricity and need clear service-area and content architecture." },
      { title: "Mixed buyer journeys", desc: "Customers may research on mobile, return on desktop and contact only after reviewing proof and details." },
      { title: "Campaign readiness", desc: "Focused landing pages should be available when a business runs a new service, event or advertising campaign." },
    ],
    whyChoose: [
      { title: "Professional positioning", desc: "We organise messages, proof and service detail for discerning business and consumer audiences." },
      { title: "Regional information architecture", desc: "Service and market pages are connected without duplicating weak location copy." },
      { title: "Campaign landing pages", desc: "Focused pages can support launches and paid campaigns without disrupting the main site." },
      { title: "Search-ready development", desc: "Performance, headings, metadata and internal links are part of the build process." },
      { title: "Clear stakeholder reviews", desc: "Defined milestones make feedback manageable for founders and established teams." },
    ],
    industries: [
      { name: "Professional services", desc: "Authority-led websites for firms, consultants and specialist practices.", href: "/seo-for-professional-services" },
      { name: "Healthcare", desc: "Accessible service and enquiry content for clinics and providers.", href: "/seo-for-healthcare" },
      { name: "SaaS and technology", desc: "Feature and solution pages for software and technology companies.", href: "/seo-for-saas" },
      { name: "E-commerce", desc: "Product discovery and checkout experiences for online retailers.", href: "/seo-for-ecommerce" },
      { name: "Travel and tourism", desc: "Destination, package and lead-generation journeys.", href: "/seo-for-tourism" },
      { name: "Local businesses", desc: "Useful service pages for companies serving Chandigarh and the Tricity.", href: "/seo-for-local-business" },
    ],
    contentNotes: [
      { heading: "A professional search journey", body: "The title and description earn the click, while useful service detail and proof determine whether a Chandigarh prospect stays." },
      { heading: "Regional SEO architecture", body: "We separate genuinely useful market pages from duplicated location copy and connect them to core services." },
      { heading: "Ready for campaigns", body: "A flexible site can support focused landing pages when a company launches a new offer or targets a new audience." },
    ],
    portfolioLinks: [locationProjectLinks[2], locationProjectLinks[1], locationProjectLinks[0]],
    ctaTitle: "Build a More Credible Chandigarh Website",
    ctaSubtitle: "Let us turn your services, proof and regional reach into a website customers can understand and trust.",
    ctaLabel: "Plan Your Project",
  },
  "web-designing-company-new-zealand": {
    metaTitle: "Web Designing Company in New Zealand | Webamazee",
    absoluteTitle: true,
    h1: "Web Designing Company in New Zealand",
    primaryKeyword: "web designing company in New Zealand",
    metaDescription:
      "Webamazee builds custom, responsive websites for New Zealand businesses, including WordPress, ecommerce, redesigns and SEO-friendly foundations.",
    keywords: [
      "web designing company in New Zealand",
      "web design company in New Zealand",
      "website design in New Zealand",
      "website development in New Zealand",
      "WordPress website design in New Zealand",
      "ecommerce website development in New Zealand",
      "website redesign in New Zealand",
      "SEO-friendly web development in New Zealand",
    ],
    heroText:
      "Webamazee designs custom, responsive websites for businesses across New Zealand, from WordPress and ecommerce builds to redesigns and SEO-friendly development.",
    heroCtas: [
      { label: "Get a Free Website Consultation", href: "/contact" },
      { label: "View Our Work", href: "/portfolio" },
    ],
    hideStats: true,

    intro: [
      "An effective business website gives people enough context to decide: what you offer, who you help, where you work and how to take the next step.",
      "The right structure depends on how customers compare and contact you: a local service enquiry, a tour question and an online purchase need different paths. We scope those journeys first, then choose a platform your team can maintain.",
    ],

    featuredProject: {
      eyebrow: "New Zealand project",
      heading: "New Zealand Website Design Project",
      name: "Wellington Tours",
      market: "New Zealand",
      year: "2025",
      body: [
        "Wellington Tours is a New Zealand-based travel and tours business offering city and intercity tours and transport services. The website presents its experiences and practical information, with a direct path for visitors to enquire.",
        "Webamazee delivered strategy, information architecture, UI/UX, responsive development and a WordPress build with Elementor. The documented project scope also includes enquiry-journey work and on-page SEO foundations.",
      ],
      tech: [
        "Strategy",
        "Information architecture",
        "UI/UX",
        "Responsive development",
        "WordPress",
        "Elementor",
        "Enquiry journey",
        "On-page SEO",
      ],
      image: "/images/portfolio/wellington-tours-live-homepage.webp",
      imageAlt: "Wellington Tours travel website homepage designed and developed by Webamazee",
      caseStudyHref: "/work/wellington-tours",
      liveUrl: "https://wellingtontour.co.nz/",
    },

    intent: [
      {
        heading: "Choose one primary action",
        body: "Decide whether each important page should prompt a quote request, booking, call, signup or purchase, and keep competing actions to a minimum.",
      },
      {
        heading: "Place actions beside useful detail",
        body: "Put enquiry or booking options close to the service, package or product information that helps a visitor make a decision.",
      },
      {
        heading: "Keep forms proportionate",
        body: "Ask only for details needed to respond or prepare an estimate, and make contact options easy to use on a phone.",
      },
      {
        heading: "Measure meaningful actions",
        body: "Agree tracking for form submissions, bookings or purchases, then review the quality of enquiries as well as activity volume.",
      },
    ],

    coreService: [
      "Good web design starts with the job the site needs to do: explain services, answer customers’ questions and guide people to a call, form, booking or purchase. We map those journeys before visual design, so page structure supports a real business action.",
      "Development brings together custom page layouts, responsive front-end work and a content platform suited to the team. A project may use WordPress with Elementor, ecommerce tools or custom functionality; the right choice depends on how the website will be managed and what it needs to do.",
      "SEO-friendly development covers semantic page structure, clear headings, descriptive metadata, useful internal links, mobile usability and performance checks within the agreed scope. For a redesign or migration, we review existing URLs and content and plan redirects before launch.",
    ],

    whyNeeds: [
      { title: "Make the offer easy to assess", desc: "Explain what you do, who it suits and what customers can expect before they contact your team." },
      { title: "Work on small screens", desc: "Keep navigation, service information, forms and contact controls practical for visitors using a phone." },
      { title: "Represent coverage accurately", desc: "Show genuine service areas and useful regional information without implying offices or publishing thin location pages." },
      { title: "Stay useful as the business changes", desc: "A clear structure and maintainable platform make it easier to update services, content or products over time." },
    ],

    servicesIncluded: [
      { name: "Custom Website Design", slug: "website-development", desc: "Page layouts and visual direction shaped around your brand, content and customer journey." },
      { name: "Responsive Web Design", slug: "website-development", desc: "Mobile-first layouts, navigation, forms and controls designed for phones, tablets and desktop." },
      { name: "Website Development", slug: "website-development", desc: "Front-end implementation, CMS setup, forms and agreed integrations, tested before launch." },
      { name: "WordPress Website Design", slug: "website-development", desc: "WordPress and Elementor pages for teams that want to manage routine content updates themselves." },
      { name: "Ecommerce Website Development", slug: "ecommerce-development", desc: "Product discovery, product pages, cart and checkout on a platform chosen for the store’s needs." },
      { name: "Website Redesign", slug: "website-redesign", desc: "Review existing content and URLs, then plan the new structure and redirects before migration." },
      { name: "Landing Page Development", slug: "landing-page-development", desc: "Focused campaign or service pages with one clear visitor action and an agreed measurement plan." },
      { name: "SEO-Friendly Development", slug: "website-development", desc: "Semantic structure, clear headings, metadata and useful internal links included in the agreed build scope." },
    ],

    technologies: {
      heading: "Platforms and technologies we build on",
      intro:
        "Platform choice starts with how your team will update the site, the functions it needs and who will maintain it—not with a one-size-fits-all stack.",
      items: [
        { name: "WordPress + Elementor", desc: "A practical fit for content-led websites when your team wants to edit pages, services or articles through a visual editor." },
        { name: "WooCommerce", desc: "Consider it when you need product listings, cart and checkout within a WordPress site and want the store managed alongside your content." },
        { name: "Shopify", desc: "A hosted commerce option when store operations such as products, payments and order management are central to the project." },
        { name: "Next.js + React", desc: "Useful for custom web experiences where bespoke interfaces, integrations or a tailored front end justify a more developer-led build." },
        { name: "HTML, CSS + JavaScript", desc: "The front-end building blocks for custom layouts and interactions; pair them with a suitable CMS or application when content needs editing." },
      ],
    },

    whyChoose: [
      { title: "Plan the information first", desc: "We organise pages around customer questions and next steps before visual details are finalised." },
      { title: "Choose a platform for the job", desc: "Recommendations reflect editing needs, catalogue and functionality rather than a preferred stack." },
      { title: "Keep conversion paths visible", desc: "Quote, booking, contact or purchase actions are planned around the point where a visitor needs them." },
      { title: "Build search foundations early", desc: "Headings, metadata, crawlable structure and performance are considered during design and development; rankings are not promised." },
      { title: "Work through clear stages", desc: "Shared reviews, written decisions and a practical handover support a remote project from brief to launch." },
    ],

    remoteDelivery: {
      heading: "Nationwide web design, delivered remotely",
      intro:
        "Webamazee works remotely with businesses throughout New Zealand. Auckland, Hamilton, Wellington, Tauranga, Christchurch, Dunedin and other centres are examples of service areas—not claims of local office locations.",
      steps: [
        { title: "Agree the working rhythm", desc: "We schedule discovery and review calls in advance and confirm how decisions and questions will be shared." },
        { title: "Share the brief and materials", desc: "We gather your goals, content, brand assets and existing website details to confirm the project scope." },
        { title: "Review the design together", desc: "You can comment on page structure and interface direction before development moves ahead." },
        { title: "Check work at milestones", desc: "Staged reviews keep feedback and approvals connected to the agreed scope." },
        { title: "Launch and hand over", desc: "After agreed checks, we launch the site and share guidance for managing its content." },
      ],
    },

    process: [
      { step: "01", title: "Discovery", desc: "Clarify your audience, offer, service area, existing site and the action the website should support." },
      { step: "02", title: "Strategy and structure", desc: "Plan page hierarchy, navigation, content needs and the route from first visit to enquiry or purchase." },
      { step: "03", title: "UI/UX design", desc: "Shape the visual system and responsive layouts, then review the design before development." },
      { step: "04", title: "Responsive development and testing", desc: "Build the agreed platform and check key pages, forms, mobile layouts and SEO foundations." },
      { step: "05", title: "Launch and handover", desc: "Complete the agreed launch checks, publish the site and hand over practical content guidance." },
    ],

    outcomes: [
      "A page structure that makes services and coverage easier to understand",
      "Responsive layouts and usable enquiry paths across common screen sizes",
      "Clear actions for enquiries, bookings or purchases",
      "Search-friendly technical foundations within the agreed build scope",
      "A maintainable platform and handover suited to your team",
    ],

    industries: [
      { name: "Travel and tourism", desc: "Tour and destination pages need clear itineraries, inclusions and enquiry or booking paths.", href: "/seo-for-tourism" },
      { name: "Hospitality and accommodation", desc: "Guests compare rooms, amenities, dates and location details, so information should lead cleanly to a booking or enquiry.", href: "/seo-for-tourism" },
      { name: "Ecommerce and retail", desc: "Product categories, specifications, delivery details and checkout need a logical structure for browsing and buying.", href: "/seo-for-ecommerce" },
      { name: "Professional services", desc: "Clear expertise, service scope and genuine project examples help buyers assess a firm before contacting it.", href: "/seo-for-professional-services" },
      { name: "Healthcare", desc: "Accessible service information, provider details and appointment contact paths help visitors find relevant next steps.", href: "/seo-for-healthcare" },
      { name: "SaaS and technology", desc: "Feature, use-case and integration pages help buyers understand a product and decide whether to request a demo.", href: "/seo-for-saas" },
      { name: "Education and training", desc: "Programme details, entry requirements, dates and enquiry steps need to be easy for prospective learners to compare." },
      { name: "Local and trade services", desc: "Service areas, job types and quote requests should be easy to find without implying locations the business does not operate from.", href: "/seo-for-local-business" },
    ],

    pricing: {
      heading: "How much does website design cost in New Zealand?",
      intro: [
        "Website cost depends on the work involved, not just the country. A small service site, a content-heavy tourism website and an online store have different design, functionality and migration requirements.",
        "We scope the brief before quoting and set out the agreed inclusions in writing. Webamazee’s published website and ecommerce package pricing is a starting reference; a project estimate depends on its final requirements.",
      ],
      factors: [
        { title: "Pages and content structure", desc: "Page count, service depth and the amount of existing content to organise all affect the design and build." },
        { title: "Custom design", desc: "Bespoke layouts and interface behaviour require different effort from adapting a standard theme." },
        { title: "Platform and CMS", desc: "WordPress, WooCommerce, Shopify and custom builds have different setup and maintenance needs." },
        { title: "Ecommerce or booking", desc: "Product catalogues, checkout, booking availability and enquiry flows change the functionality required." },
        { title: "Integrations", desc: "Payment, CRM, email, analytics and other connections each need scoping and testing." },
        { title: "Copy and visual assets", desc: "The estimate depends on whether you supply approved text and imagery or need content support." },
        { title: "Migration and redirects", desc: "Moving an existing site can include URL mapping, content transfer and redirect checks." },
        { title: "Custom functionality and support", desc: "Portals, calculators, ongoing updates or other tailored requirements are scoped separately." },
      ],
      note: "A written proposal records the agreed pages, functionality, content responsibilities and any ongoing support before work starts.",
      ctaLabel: "Discuss Your Website Scope",
      ctaHref: "/contact",
      secondaryLabel: "See published package pricing",
      secondaryHref: "/pricing",
    },

    relevantServices: [
      { name: "Website Development", slug: "website-development" },
      { name: "Website Redesign", slug: "website-redesign" },
      { name: "Ecommerce Development", slug: "ecommerce-development" },
      { name: "Landing Page Development", slug: "landing-page-development" },
      { name: "SEO Services", slug: "seo-services" },
      { name: "Local SEO", slug: "local-seo" },
      { name: "AI SEO", slug: "ai-seo" },
    ],

    contentNotes: [
      {
        heading: "Mobile-first design",
        body: "Start with the small-screen journey: readable type, clear navigation, comfortable tap targets, short forms and visible contact actions. Then extend the layout for tablets and desktop rather than shrinking a desktop design down.",
      },
      {
        heading: "SEO-friendly website foundations",
        body: "Use logical page hierarchy, semantic headings, descriptive titles and metadata, helpful internal links and crawlable navigation. Performance, image handling and indexability checks belong in the agreed build scope; none guarantees a ranking.",
      },
      {
        heading: "Redesign and migration planning",
        body: "Before replacing a site, review valuable pages, URLs, content, internal links and search signals. Map relevant redirects, check the new navigation and test important forms before launch to reduce avoidable disruption.",
      },
    ],

    faqs: [
      { q: "How much does website design cost in New Zealand?", a: "It depends on page scope, custom design, platform, ecommerce or booking features, integrations, content and migration needs. We scope the requirements and provide a written estimate; published package pricing is available as a starting reference." },
      { q: "How long does a website project take?", a: "Timing depends on the number of pages, functionality, content readiness and review schedule. We agree a project timeline after discovery rather than promise one duration for every build." },
      { q: "Which platform is right for my business website?", a: "WordPress can suit content-led sites your team will update; WooCommerce or Shopify may fit online stores; Next.js and React are options for bespoke experiences. We recommend a platform after clarifying requirements and maintenance needs." },
      { q: "Do you build WordPress websites with Elementor?", a: "Yes. WordPress with Elementor can suit teams that want to edit pages and content visually. Wellington Tours is a documented WordPress and Elementor project." },
      { q: "Can you build an ecommerce website for a New Zealand business?", a: "Yes. We can plan product discovery, product pages, cart and checkout, with WooCommerce or Shopify considered according to the catalogue and store requirements." },
      { q: "Can you redesign an existing website without losing search visibility?", a: "We review useful URLs, content, links and search signals, then plan redirects and launch checks. Careful migration reduces avoidable risk, but no redesign can guarantee unchanged rankings." },
      { q: "Will my website be built with SEO in mind?", a: "The agreed build can include crawlable structure, clear headings, descriptive metadata, internal links, mobile usability and performance checks. These are foundations, not a promise of rankings." },
      { q: "Will the website work well on mobile?", a: "Responsive layouts are planned for phones, tablets and desktop, with navigation, forms and calls to action checked across common screen sizes." },
      { q: "Can you work remotely with a New Zealand business?", a: "Yes. Projects can be managed through scheduled calls, shared design reviews, written decisions and agreed milestones, with remote launch handover." },
      { q: "Which locations in New Zealand do you serve?", a: "We work remotely with businesses nationwide, including Auckland, Hamilton, Wellington, Tauranga, Christchurch, Dunedin and other centres. These are service areas, not claims of local offices." },
    ],

    portfolioLinks: [],
    blogLinks: [
      { label: "How much does it cost to hire a web developer?", href: "/blog/web-developer-cost-guide-2026" },
      { label: "When should you redesign your website? A practical guide", href: "/blog/redesign-before-after-seo" },
      { label: "Core Web Vitals for business websites: a practical guide", href: "/blog/core-web-vitals-guide" },
    ],
    clusterTitle: "Explore related New Zealand services",
    clusterLinks: [
      { label: "New Zealand Services", href: "/services-in-new-zealand" },
      { label: "SEO Services in New Zealand", href: "/seo-services-new-zealand" },
    ],
    ctaTitle: "Ready to Build Your New Zealand Business Website?",
    ctaSubtitle:
      "Tell us what your site needs to do and where the current experience falls short. Start with an audit or talk with our team about a new build.",
    ctaLabel: "Get a Free Website Audit",
    ctaHref: "/free-seo-audit",
    ctaSecondaryLabel: "Talk to Our Team",
    ctaSecondaryHref: "/contact",
  },
  "web-designing-company-united-states": {
    metaTitle: "Web Design & Digital Marketing in United States",
    heroText: "Create a focused website for US buyers who compare options quickly, expect specific proof and need a clear reason to choose your business.",
    whyNeeds: [
      { title: "Competitive category pages", desc: "Broad markets require precise positioning rather than generic claims that could belong to any competitor." },
      { title: "Multi-state scope", desc: "Service coverage and location strategy must reflect where the business genuinely operates." },
      { title: "Proof-led decisions", desc: "Case studies, process and useful service details help buyers evaluate risk before contacting sales." },
      { title: "Conversion clarity", desc: "Each key page needs one obvious next step for a visitor at that stage of research." },
    ],
    whyChoose: [
      { title: "Specific positioning", desc: "We structure messages around audience problems and buying intent rather than broad agency language." },
      { title: "Scalable market architecture", desc: "Service and regional pages are planned around genuine coverage and content value." },
      { title: "Proof in context", desc: "Relevant work and process details sit close to the decisions they support." },
      { title: "Conversion-focused development", desc: "Forms, calls and landing pages are designed around measurable customer actions." },
      { title: "Asynchronous project delivery", desc: "Written updates and staged reviews keep work moving across time zones." },
    ],
    industries: [
      { name: "SaaS and technology", desc: "Product, feature and comparison pages for software buying journeys.", href: "/seo-for-saas" },
      { name: "E-commerce", desc: "Scalable product discovery and shopping experiences.", href: "/seo-for-ecommerce" },
      { name: "Professional services", desc: "Authority-focused websites for specialist and B2B firms.", href: "/seo-for-professional-services" },
      { name: "Healthcare", desc: "Accessible service information for healthcare organisations.", href: "/seo-for-healthcare" },
      { name: "Travel and tourism", desc: "Destination and package experiences that support enquiries.", href: "/seo-for-tourism" },
      { name: "Local businesses", desc: "Service-area content for businesses with a genuine local footprint.", href: "/seo-for-local-business" },
    ],
    contentNotes: [
      { heading: "Competing on specificity", body: "US buyers often have many alternatives, so pages need a clear audience, offer and reason to act." },
      { heading: "SEO across real service areas", body: "Regional pages should reflect genuine coverage and distinct customer needs, not a list of interchangeable city pages." },
      { heading: "Evidence near the decision", body: "Relevant work, process and FAQs reduce uncertainty before a demo, call or purchase." },
    ],
    portfolioLinks: [locationProjectLinks[1], locationProjectLinks[0], locationProjectLinks[2]],
    ctaTitle: "Build a More Focused Website for US Buyers",
    ctaSubtitle: "We will map your offer, market coverage and conversion path before recommending pages or technology.",
    ctaLabel: "Plan Your US Website",
  },
  "web-designing-company-united-kingdom": {
    metaTitle: "Web Design & Digital Marketing in United Kingdom",
    heroText: "Build a credible website for UK customers who value precise service information, transparent expectations and a straightforward path to enquiry.",
    whyNeeds: [
      { title: "Clear service scope", desc: "Visitors need to know what is included, who the service suits and where the business operates." },
      { title: "Regional relevance", desc: "UK-wide and regional providers need different content structures and should not imply locations they do not have." },
      { title: "Professional trust", desc: "Useful detail, proof and transparent contact expectations strengthen credibility." },
      { title: "Legacy website migration", desc: "Established businesses often need redesigns that preserve valuable pages and links." },
    ],
    whyChoose: [
      { title: "Plain-English structure", desc: "We organise specialist services so buyers can understand scope without unnecessary jargon." },
      { title: "Honest market positioning", desc: "Regional and nationwide reach is represented without manufactured office locations." },
      { title: "Migration-aware redesign", desc: "Useful URLs, content and internal links are reviewed before a new site goes live." },
      { title: "Professional lead journeys", desc: "Service pages answer key questions before directing visitors to an enquiry." },
      { title: "Time-zone overlap", desc: "Planned reviews and written updates provide practical collaboration with UK teams." },
    ],
    industries: [
      { name: "Professional services", desc: "Clear authority and lead journeys for firms and consultants.", href: "/seo-for-professional-services" },
      { name: "SaaS and technology", desc: "Product and comparison content for software buyers.", href: "/seo-for-saas" },
      { name: "E-commerce", desc: "Product-led shopping experiences for online brands.", href: "/seo-for-ecommerce" },
      { name: "Healthcare", desc: "Accessible service information for providers.", href: "/seo-for-healthcare" },
      { name: "Travel and tourism", desc: "Destination and booking-enquiry journeys.", href: "/seo-for-tourism" },
      { name: "Local businesses", desc: "Search-focused sites for businesses serving genuine local areas.", href: "/seo-for-local-business" },
    ],
    contentNotes: [
      { heading: "Regional versus UK-wide intent", body: "The site architecture should reflect whether customers choose locally, regionally or nationally." },
      { heading: "Protecting established visibility", body: "A redesign starts with useful URLs, content and links so valuable search equity is not discarded casually." },
      { heading: "Clarity before enquiry", body: "Transparent service scope and helpful FAQs improve the quality of conversations that follow." },
    ],
    portfolioLinks: [locationProjectLinks[0], locationProjectLinks[1], locationProjectLinks[2]],
    ctaTitle: "Plan a Clearer Website for Your UK Audience",
    ctaSubtitle: "Tell us where you operate and how customers choose you, and we will map a credible digital journey.",
    ctaLabel: "Discuss Your UK Website",
  },
  "web-designing-company-uae": {
    heroText: "Create a polished, multilingual-ready digital foundation for UAE customers and international buyers who expect speed, clarity and premium presentation.",
    whyNeeds: [
      { title: "Diverse audiences", desc: "Businesses may serve residents, international buyers and partners with different expectations and levels of familiarity." },
      { title: "Premium presentation", desc: "Strong visual standards still need clear service details and practical conversion paths." },
      { title: "Mobile and messaging journeys", desc: "Visitors often expect fast mobile contact through forms, calls or messaging channels." },
      { title: "Multi-market growth", desc: "The website may need to support UAE demand while remaining credible to customers in other countries." },
    ],
    whyChoose: [
      { title: "International audience planning", desc: "We structure information for buyers with different contexts rather than assuming one uniform journey." },
      { title: "Premium without friction", desc: "Visual quality supports the offer while navigation and conversion actions remain direct." },
      { title: "Mobile contact focus", desc: "Calls, forms and messaging routes are considered for visitors who want a quick response." },
      { title: "Scalable market content", desc: "Service and country content can grow without duplicating the same page repeatedly." },
      { title: "Remote delivery", desc: "Structured approvals and written handovers support UAE teams across time zones." },
    ],
    industries: [
      { name: "E-commerce", desc: "Premium product presentation and reliable shopping journeys.", href: "/seo-for-ecommerce" },
      { name: "Professional services", desc: "Authority-led websites for consultants and specialist firms.", href: "/seo-for-professional-services" },
      { name: "SaaS and technology", desc: "Product and solution pages for regional and international buyers.", href: "/seo-for-saas" },
      { name: "Travel and tourism", desc: "Experience, destination and enquiry journeys for travel brands.", href: "/seo-for-tourism" },
      { name: "Healthcare", desc: "Clear, accessible information for providers serving diverse audiences.", href: "/seo-for-healthcare" },
      { name: "Local businesses", desc: "Useful service pages for companies with a genuine UAE footprint.", href: "/seo-for-local-business" },
    ],
    contentNotes: [
      { heading: "Designing for diverse buyers", body: "A UAE website may need to work for local customers, expatriate audiences and international decision-makers at the same time." },
      { heading: "Search across service and market intent", body: "Useful market pages should explain genuine availability and customer needs rather than imply offices or coverage that do not exist." },
      { heading: "Premium presentation with direct action", body: "Strong visual design is paired with clear contact routes so the experience remains commercially useful." },
    ],
    portfolioLinks: [locationProjectLinks[1], locationProjectLinks[0], locationProjectLinks[2]],
    ctaTitle: "Build a Premium Website for Your UAE Audience",
    ctaSubtitle: "Share your customer mix, service area and growth plans so we can shape the right digital foundation.",
    ctaLabel: "Plan Your UAE Website",
  },
};

function additionalLocationFaqs(page: LocationPage): { q: string; a: string }[] {
  const local = page.country === "India";
  return [
    {
      q: `Can Webamazee combine web design and digital marketing for a ${page.location} business?`,
      a: `Yes. We can plan the website, SEO foundations and supporting digital marketing around one commercial strategy for businesses serving ${page.location}.`,
    },
    {
      q: `Do you build e-commerce websites for businesses in ${page.location}?`,
      a: "Yes. Our e-commerce development service covers product structure, responsive storefront design and the core shopping journey.",
    },
    {
      q: `Can you redesign an existing ${page.location} business website?`,
      a: "Yes. We review the current content, user journeys and search visibility before planning a careful, modern redesign.",
    },
    {
      q: `How do projects work when Webamazee is not physically based in ${page.location}?`,
      a: local
        ? "We collaborate through structured calls, shared project updates and clear review stages, so the work does not depend on frequent in-person meetings."
        : `Webamazee serves ${page.location} remotely through scheduled calls, shared project updates and clear review stages. We do not claim a physical office in this market.`,
    },
    {
      q: `Can you help with SEO after a ${page.location} website launches?`,
      a: "Yes. We offer SEO, technical SEO, local SEO where relevant, and AI-assisted content optimization as separate ongoing services.",
    },
    {
      q: `What should a ${page.location} business prepare before starting?`,
      a: "A clear offer, target audience, preferred customer action and any existing brand or website materials give the project a strong starting point.",
    },
  ];
}

/**
 * Slugs with hand-curated content that must not be topped up with the generic
 * cross-service FAQ padding or the broad location-services grid. Those helpers
 * exist to give thin pages enough substance; on curated pages they dilute the
 * page's single search intent.
 */
const curatedLocationSlugs = new Set([
  "web-designing-company-new-zealand",
  // Hand-written SEO page: keep its own FAQs and keywords intact.
  "seo-services-zirakpur",
]);

function enhancePriorityLocation(page: LocationPage): LocationPage {
  // Curated SEO pages keep their own H1, title and service grid.
  if (prioritySeoSlugs.has(page.slug)) {
    return { ...page, ...(prioritySeoDetails[page.slug] ?? {}) };
  }
  if (!priorityWebDesignSlugs.has(page.slug)) return page;
  const details = priorityLocationDetails[page.slug] ?? {};
  const faqs = [...page.faqs];
  for (const faq of additionalLocationFaqs(page)) {
    if (faqs.length >= 10) break;
    if (!faqs.some((item) => item.q === faq.q)) faqs.push(faq);
  }
  const serving = page.country === "India"
    ? `for growing businesses in ${page.location} and the wider region`
    : `for businesses serving customers across ${page.location}, delivered remotely without claiming a local office`;
  return {
    ...page,
    h1: `Web Design & Digital Marketing Company in ${page.location}`,
    metaTitle: `Web Design & Digital Marketing Company in ${page.location}`,
    metaDescription: `Webamazee provides web design, website development, e-commerce, SEO and digital marketing ${serving}. Plan a practical growth-focused website.`,
    heroText: `Build a clear, fast and conversion-focused website, then support it with practical SEO and digital marketing shaped around the ${page.location} market.`,
    servicesIncluded: completeWebServices,
    relevantServices: completeWebServices.map(({ name, slug }) => ({ name, slug })),
    portfolioLinks: page.location === "New Zealand"
      ? [locationProjectLinks[1], locationProjectLinks[2], locationProjectLinks[0]]
      : page.location === "United Arab Emirates" || page.location === "UAE"
        ? [locationProjectLinks[1], locationProjectLinks[0], locationProjectLinks[2]]
        : locationProjectLinks.slice(0, 3),
    faqs,
    keywords: Array.from(new Set([
      ...page.keywords,
      `digital marketing company in ${page.location}`,
      `web design company in ${page.location}`,
      `web development company in ${page.location}`,
      `SEO company in ${page.location}`,
      `e-commerce development company in ${page.location}`,
      `website development company in ${page.location}`,
    ])),
    ...details,
    locationServices: curatedLocationSlugs.has(page.slug) ? undefined : buildLocationServices(page),
  };
}

function faqCandidatesFor(page: LocationPage): { q: string; a: string }[] {
  const place = page.location;
  const remote = page.country === "India"
    ? "We use clear milestones, shared reviews and scheduled calls, with in-person meetings not required for the project to progress."
    : `We work remotely with ${place} businesses through scheduled calls, written updates and defined review stages.`;

  if (page.service === "seo") {
    return [
      { q: `What does SEO cost for a business targeting ${place}?`, a: "Cost depends on competition, technical condition, content scope and the markets being targeted. We define priorities before proposing an engagement." },
      { q: `How long does an SEO project for ${place} take?`, a: "Technical fixes can be implemented quickly, while search visibility develops over time. The plan depends on the starting point and competitive landscape." },
      { q: `Can you improve local visibility in ${place}?`, a: `Yes, where local search is relevant. We review factual business information, service-area content and the website signals that support ${place} searches.` },
      { q: `Does ${place} SEO include technical work?`, a: "Yes. Crawlability, indexation, performance, canonicals and internal structure can be included when the audit identifies a need." },
      { q: `Can SEO support an e-commerce business serving ${place}?`, a: "Yes. Category structure, product content, technical controls and internal links can be planned around commercial search intent." },
      { q: `How do you collaborate with businesses in ${place}?`, a: remote },
    ];
  }

  if (page.service === "digital-marketing") {
    return [
      { q: `What does a digital marketing plan for ${place} include?`, a: "The mix depends on the audience and goal, and may connect SEO, content, landing pages, measurement and website improvements." },
      { q: `How is the right channel chosen for a ${place} business?`, a: "We start with the customer journey, commercial goal and available evidence rather than recommending every channel by default." },
      { q: `Can you build campaign landing pages for ${place} audiences?`, a: "Yes. Focused landing pages can support a specific service, offer or campaign with clear tracking and conversion actions." },
      { q: `Can digital marketing work with an existing website?`, a: "Yes. We first identify whether the current website can support the campaign or whether specific technical and content improvements are needed." },
      { q: `How will marketing activity be measured?`, a: "Measurement is agreed around meaningful actions such as qualified enquiries, bookings or orders rather than relying only on reach and clicks." },
      { q: `How do you work remotely with ${place} teams?`, a: remote },
    ];
  }

  if (page.service === "ai-marketing") {
    return [
      { q: `How can AI support marketing for a ${place} business?`, a: "AI can assist research, content analysis and workflow efficiency, while people remain responsible for strategy, accuracy and approval." },
      { q: "Does AI replace the marketing team?", a: "No. It supports repetitive and analytical work; human judgement is still required for positioning, quality and business decisions." },
      { q: `Can AI help research search intent in ${place}?`, a: "It can help organise themes and questions, but findings must be checked against real customer needs and reliable search data." },
      { q: "How is AI-generated content reviewed?", a: "Content should be fact-checked, edited for the brand and reviewed for usefulness before publication." },
      { q: "Can AI marketing connect with an existing SEO plan?", a: "Yes. AI-assisted analysis can support research and optimisation without replacing the technical and editorial foundations of SEO." },
      { q: `How do you deliver AI marketing work for ${place} clients?`, a: remote },
    ];
  }

  return [
    { q: `How much does a business website in ${place} cost?`, a: "Cost depends on page scope, content, integrations and e-commerce requirements. We provide a clear proposal after understanding the project." },
    { q: `How long does web design for a ${place} business take?`, a: "Timing depends on scope and content readiness. The schedule is agreed after the required pages, functionality and review stages are clear." },
    { q: `Can you build an online store for customers in ${place}?`, a: "Yes. We can plan product discovery, cart, checkout and store management around the business requirements." },
    { q: `Can an existing ${place} website be redesigned safely?`, a: "Yes. We review useful URLs, content, internal links and search considerations before planning the migration." },
    { q: "Is website maintenance available after launch?", a: "Ongoing support can be scoped around the platform, update frequency and the level of assistance the team needs." },
    { q: `How do you collaborate with a ${place} business remotely?`, a: remote },
  ];
}

function ensureTenLocationFaqs(page: LocationPage): LocationPage {
  if (curatedLocationSlugs.has(page.slug)) return page;
  const faqs = [...page.faqs];
  for (const faq of faqCandidatesFor(page)) {
    if (faqs.length >= 10) break;
    if (!faqs.some((item) => item.q === faq.q)) faqs.push(faq);
  }
  return { ...page, faqs: faqs.slice(0, 10) };
}

// Combined registry: existing international pages + India-focused pages + commercial
// (Digital Marketing / AI Marketing) pages. Adding here automatically flows the
// slugs into the XML sitemap and the centralized getters.
export const allLocationPages: LocationPage[] = [
  ...locationPages,
  ...indiaLocationPages,
  ...commercialLocationPages,
  ...intlCommercialLocationPages,
].map(enhancePriorityLocation).map(ensureTenLocationFaqs).map(applyApprovedLocationMeta);

export function getLocationPage(slug: string): LocationPage | undefined {
  return allLocationPages.find((p) => p.slug === slug);
}

export function getAllLocationPages(): LocationPage[] {
  return allLocationPages;
}
