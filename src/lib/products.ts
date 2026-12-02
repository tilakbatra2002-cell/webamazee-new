/**
 * Centralized product registry.
 *
 * Each product is a fully data-driven entry used to derive:
 * - navigation ("Products" dropdown)
 * - the products index (showcase cards)
 * - the individual product landing pages
 * - SEO metadata / OpenGraph / canonical
 * - the sitemap (XML + HTML) and internal links
 *
 * To add a future product: add a new object here, create its route folder
 * under `src/app/products/{slug}/`, and it appears in the navbar + sitemap
 * automatically (see src/components/layout/navbar.tsx and src/app/sitemap.ts).
 */

export type ProductFeatureSection = {
  title: string;
  desc: string;
  icon: string;
};

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  /** One-line industry/category label shown on cards. */
  industry: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  /** Optional curated meta-keyword set (mapping layer); falls back to generated keywords. */
  metaKeywords?: string[];
  /** Icon key resolved via the project's ServiceIcon-style registry. */
  icon: string;
  eyebrow: string;
  heading: string;
  supportingCopy: string;
  /** Short positioning line used on the products index card. */
  positioning: string;
  /** Longer product description used on cards and detail hero. */
  description: string;
  /** Honest next-step CTA label (no fake trials). */
  primaryCta: "Request Access" | "Try for Free";
  secondaryCta: string;
  /** Badge shown on the product card + hero (e.g. "LIVE"). */
  badge: string;
  status: string;
  path: string;
  /** Feature highlights shown on the products index card. */
  cardFeatures: string[];
  /** Full capability list shown on the detail page features grid. */
  capabilities: ProductFeatureSection[];
  /** Real-world operational problems this product solves. */
  problems: { title: string; desc: string; icon: string }[];
  /** Workflow steps shown in "The Solution" section. */
  workflow: string[];
  /** Example team roles with different access levels. */
  teamRoles: { role: string; desc: string }[];
  /** Who the product is suitable for (used on Academy CRM detail page). */
  suitableFor?: string[];
};

export const products: Product[] = [
  {
    slug: "logistics-crm",
    name: "Logistics CRM",
    shortName: "Logistics CRM",
    industry: "Logistics & Transport",
    tagline: "Logistics CRM for Smarter Operations",
    metaTitle: "Logistics CRM Software for Transport Companies | Webamazee",
    metaDescription:
      "Logistics CRM software for transport companies and freight forwarders: leads, quotes, shipments, fleet, invoices and payments in one platform. Book a demo.",
    icon: "Truck",
    eyebrow: "LIVE PRODUCT",
    heading: "Logistics CRM Software for Transport Companies",
    supportingCopy:
      "Built for transport companies: manage leads, customers, quotations, orders, shipments, fleet, invoices and payments — your complete CRM for logistics in one centralized platform.",
    positioning:
      "A complete CRM and operations platform for logistics and transport businesses.",
    description:
      "Manage customers, quotations, orders, shipments, drivers, vehicles, fleet, invoices, payments and logistics operations from one centralized platform.",
    primaryCta: "Request Access",
    secondaryCta: "Book a Demo",
    badge: "LIVE",
    status: "LIVE",
    path: "/products/logistics-crm",
    cardFeatures: [
      "Shipment tracking",
      "Fleet & driver management",
      "Quotations & orders",
      "Invoicing & payments",
    ],
    capabilities: [
      { title: "Dashboard", desc: "A shared view of orders, shipments, fleet and revenue.", icon: "LayoutDashboard" },
      { title: "Leads", desc: "Capture and track new business enquiries in one place.", icon: "Users" },
      { title: "Customers", desc: "A complete record of every customer and their history.", icon: "Building2" },
      { title: "Quotes", desc: "Create and send quotations quickly and consistently.", icon: "FileText" },
      { title: "Orders", desc: "Track every order from confirmation to completion.", icon: "ClipboardList" },
      { title: "Shipments", desc: "Manage shipments from pickup to final delivery.", icon: "Package" },
      { title: "Tracking", desc: "GPS and live location tracking, plus shipment status updates entered by staff or drivers. These are separate methods.", icon: "MapPin" },
      { title: "Routes", desc: "Plan and organize delivery routes efficiently.", icon: "Route" },
      { title: "Drivers", desc: "Keep driver details, assignments and availability organized.", icon: "UserCog" },
      { title: "Vehicles", desc: "Track vehicle details, documents and assignments.", icon: "Car" },
      { title: "Fleet", desc: "Manage your entire fleet from a single dashboard.", icon: "Warehouse" },
      { title: "Invoices", desc: "Generate accurate invoices directly from orders.", icon: "Receipt" },
      { title: "Payments", desc: "Track payments received and outstanding balances.", icon: "Wallet" },
      { title: "Expenses", desc: "Record and monitor operational expenses.", icon: "Banknote" },
      { title: "Documents", desc: "Store shipment and compliance documents centrally.", icon: "FileStack" },
      { title: "Communications", desc: "Keep customer and team communication in context.", icon: "MessageSquare" },
      { title: "Tasks", desc: "Assign and track tasks across your team.", icon: "ListChecks" },
      { title: "Reports", desc: "Reporting across sales, operations and finance.", icon: "BarChart3" },
    ],
    problems: [
      { title: "Customer and shipment records split across files", desc: "Lead notes, customer history and shipment details are edited in different spreadsheets. Nobody can see the whole job without asking.", icon: "FileStack" },
      { title: "Location questions and status questions both become calls", desc: "Where the shipment is, and what status someone last recorded, are different questions. Without a shared record, the team answers both by phone.", icon: "MapPin" },
      { title: "Enquiries and quotes with no owned follow-up", desc: "A quotation is easy to lose when the next action depends on memory rather than a lead and a task.", icon: "Users" },
      { title: "Fleet details kept apart from the order", desc: "Vehicle and driver records that sit outside the order make assignment a search, not a step in the job.", icon: "Warehouse" },
      { title: "Invoices copied out of the order by hand", desc: "Recreating an invoice from notes and spreadsheets is slow, and the figures are easy to mistype.", icon: "Receipt" },
      { title: "Payments without one outstanding balance", desc: "It is hard to see what has been received and what is still open when payments are not kept against the customer and the invoice.", icon: "Wallet" },
      { title: "Sales, operations and finance reported separately", desc: "A performance view has to be assembled after the fact when each team keeps its own numbers.", icon: "BarChart3" },
    ],
    workflow: ["Lead", "Customer", "Quote", "Order", "Shipment", "Delivery", "Invoice", "Payment"],
    teamRoles: [
      { role: "Admin", desc: "Full access to configure the workspace and oversee every module." },
      { role: "Sales", desc: "Manage leads, customers and quotations." },
      { role: "Operations", desc: "Coordinate orders, shipments and routes." },
      { role: "Accounts", desc: "Handle invoices, payments and expenses." },
      { role: "Drivers", desc: "View assigned shipments and update delivery status. A status update is not GPS or live location tracking." },
      { role: "Managers", desc: "Oversee performance across teams with reporting access." },
    ],
  },
  {
    slug: "academy-crm",
    name: "Academy CRM",
    shortName: "Academy CRM",
    industry: "Coaching & Education",
    tagline: "Academy CRM for Modern Education Businesses",
    metaTitle: "Academy CRM Software for Coaching Institutes | Webamazee",
    metaDescription:
      "Academy CRM is coaching institute management software for admissions, batches, attendance, fees and follow-ups — one education CRM platform by Webamazee.",
    icon: "GraduationCap",
    eyebrow: "LIVE PRODUCT",
    heading: "Academy CRM Software for Coaching Institutes",
    supportingCopy:
      "Built for coaching institutes and academies: manage leads, students, admissions, batches, attendance, fees and follow-ups — your complete CRM for education businesses in one centralized platform.",
    positioning:
      "A complete CRM and management platform for coaching institutes and academies.",
    description:
      "Manage students, admissions, courses, batches, teachers, attendance, fees, communication and daily academy operations from one platform.",
    primaryCta: "Request Access",
    secondaryCta: "Book a Demo",
    badge: "LIVE",
    status: "LIVE",
    path: "/products/academy-crm",
    cardFeatures: [
      "Admissions & enquiries",
      "Batches & attendance",
      "Fees & payments",
      "Follow-ups & reports",
    ],
    capabilities: [
      { title: "Dashboard", desc: "A real-time overview of students, admissions and fee collection.", icon: "LayoutDashboard" },
      { title: "Leads", desc: "Capture and track enquiries from every source.", icon: "Users" },
      { title: "Students", desc: "A complete academic and contact record for every student.", icon: "GraduationCap" },
      { title: "Admissions", desc: "Move enquiries through a clear admissions process.", icon: "ClipboardCheck" },
      { title: "Courses", desc: "Organize the courses and programs your academy offers.", icon: "BookOpen" },
      { title: "Batches", desc: "Manage batch schedules, capacity and enrollment.", icon: "Presentation" },
      { title: "Teachers", desc: "Keep teacher assignments and schedules organized.", icon: "UserCog" },
      { title: "Attendance", desc: "Record and track attendance for every batch.", icon: "CalendarCheck" },
      { title: "Fees", desc: "Track fee structures, dues and collection status.", icon: "Receipt" },
      { title: "Payments", desc: "Record payments and keep a clear financial history.", icon: "Wallet" },
      { title: "Follow-ups", desc: "Stay on top of enquiry and fee follow-ups.", icon: "MessageSquare" },
      { title: "Notifications", desc: "Keep students, parents and staff informed automatically.", icon: "Bell" },
      { title: "Reports", desc: "Reporting across admissions, attendance and fees.", icon: "BarChart3" },
      { title: "Staff management", desc: "Manage staff roles and responsibilities in one place.", icon: "Users2" },
    ],
    problems: [
      { title: "Student data spread across spreadsheets", desc: "Enquiry, admission and academic details are scattered across files that are hard to maintain.", icon: "FileStack" },
      { title: "Manual admission tracking", desc: "Without a structured process, enquiries and admissions are easy to lose track of.", icon: "ClipboardCheck" },
      { title: "Fee follow-ups", desc: "Tracking who has paid, and who needs a reminder, becomes a manual, repetitive task.", icon: "Wallet" },
      { title: "Attendance tracking", desc: "Manually recording attendance across batches is slow and inconsistent.", icon: "CalendarCheck" },
      { title: "Batch management", desc: "Coordinating schedules, capacity and teachers across batches gets complicated fast.", icon: "Presentation" },
      { title: "Staff coordination", desc: "Without shared visibility, staff responsibilities and handovers get missed.", icon: "Users2" },
      { title: "Manual reporting", desc: "Building reports from scattered records takes time away from running the academy.", icon: "BarChart3" },
    ],
    workflow: ["Lead", "Enquiry", "Admission", "Student", "Batch", "Attendance", "Fees", "Follow-up"],
    teamRoles: [
      { role: "Admin", desc: "Full access to configure the workspace and oversee every module." },
      { role: "Admissions", desc: "Manage enquiries and move students through admissions." },
      { role: "Teachers", desc: "Mark attendance and view assigned batches." },
      { role: "Accounts", desc: "Manage fee structures, payments and dues." },
      { role: "Front desk", desc: "Handle enquiries, follow-ups and day-to-day coordination." },
      { role: "Managers", desc: "Oversee performance across the academy with reporting access." },
    ],
    suitableFor: [
      "Coaching institutes",
      "Training academies",
      "Skill institutes",
      "Computer institutes",
      "IELTS/PTE institutes",
      "Competitive exam institutes",
      "Other education/training businesses",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}
