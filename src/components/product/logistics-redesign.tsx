"use client";

import { useId, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, Check, Layers, Lock, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { ServiceIcon } from "@/components/services/service-icon";
import { ProductEnquiryModal } from "@/components/product/product-enquiry-modal";
import { type ProductEnquiryCopy } from "@/components/product/product-enquiry-form";
import { LogisticsPreview } from "@/components/product/product-previews";
import { LOGISTICS_FAQS } from "@/lib/logistics-faqs";

type ModuleCategory = "all" | "commercial" | "dispatch" | "finance";
type PreviewTab = "overview" | "shipments" | "fleet";

const CONTAINER = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8";
const EYEBROW = "text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f6dff]";
const HEADING =
  "font-display text-[1.85rem] font-bold leading-[1.14] tracking-[-0.025em] text-[#0b1528] sm:text-[2.35rem]";

const DEMO_HELPER =
  "Schedule a product demo. Pricing is shared after the demo, based on your business requirements.";
const ACCESS_HELPER =
  "Ask for a company workspace. This is separate from booking a demo. It is not instant signup and not a free trial.";

const ACCESS_COPY: ProductEnquiryCopy = {
  intro: "Ask for a company workspace. This form does not book a demo and does not create an account immediately.",
  phonePlaceholder: "Phone number",
  businessTypePlaceholder: "e.g. Transport company or freight forwarder",
  submitLabel: "Request Access",
  footnote: "The team will review the request and follow up. This does not open a workspace automatically.",
  successHeading: "Access request received",
  successBody:
    "Thanks. The Webamazee team will review your request and follow up about workspace access. This does not book a demo and does not open a workspace automatically.",
};

const HERO_BULLETS = [
  "Leads, customers and quotations",
  "Orders, shipments and fleet",
  "GPS tracking and status updates",
  "Invoices and payments",
];

const OVERVIEW_BLOCKS = [
  {
    title: "CRM for Transport Companies",
    body: "The commercial record and the operational record are the same job. Leads, customers and quotations sit with orders, shipments and fleet. A quote that becomes an order stays connected to the shipment, the invoice and the payment, instead of being handed from a sales tool to a spreadsheet.",
  },
  {
    title: "Customer and Lead Management",
    body: "Leads, Customers, Communications and Tasks keep the enquiry, the customer record and the follow-up together. Sales can take a new enquiry through to quotation. Managers can read the customer history without collecting updates from separate files.",
  },
  {
    title: "Shipment and Order Management",
    body: "Order management and shipment management run from the same workspace as the customer. Orders, Shipments and Routes follow the job from confirmation toward delivery. Operations can see the pickup, the route and the shipment record without leaving the customer history.",
  },
  {
    title: "GPS and Live Location Tracking",
    body: "GPS shipment tracking is available as live location tracking. It answers where a shipment is. It is a different record from a status update entered by a person.",
  },
  {
    title: "Shipment Status Updates",
    body: "Staff and drivers can enter shipment status updates. A driver can update the status of an assigned shipment. That entry records the status a person submitted. It does not replace GPS or live location tracking.",
  },
  {
    title: "CRM for Freight Forwarders",
    body: "Freight forwarders work from quotations, orders, shipment records and documents. Logistics CRM gives a forwarder one place to prepare a quote, confirm the order, manage the shipment and its documents, and raise the invoice, with payments and expenses kept alongside. A forwarded job can be followed from quote to collection. Forwarders in India and forwarders in other markets use this same workflow.",
  },
  {
    title: "Logistics Management and Reporting",
    body: "Dashboard and Reports bring orders, shipments, fleet and revenue into one view, with Invoices, Payments, Expenses and Documents in the same platform. Managers can review sales, operations and finance without rebuilding the numbers from separate tools. The dashboard is a shared overview, not a live feed of every figure.",
  },
];

const PROBLEMS = [
  {
    title: "Customer and shipment records split across files",
    desc: "Lead notes, customer history and shipment details are edited in different spreadsheets. Nobody can see the whole job without asking.",
    icon: "FileStack",
  },
  {
    title: "Location questions and status questions both become calls",
    desc: "Where the shipment is, and what status someone last recorded, are different questions. Without a shared record, the team answers both by phone.",
    icon: "MapPin",
  },
  {
    title: "Enquiries and quotes with no owned follow-up",
    desc: "A quotation is easy to lose when the next action depends on memory rather than a lead and a task.",
    icon: "Users",
  },
  {
    title: "Fleet details kept apart from the order",
    desc: "Vehicle and driver records that sit outside the order make assignment a search, not a step in the job.",
    icon: "Warehouse",
  },
  {
    title: "Invoices copied out of the order by hand",
    desc: "Recreating an invoice from notes and spreadsheets is slow, and the figures are easy to mistype.",
    icon: "Receipt",
  },
  {
    title: "Payments without one outstanding balance",
    desc: "It is hard to see what has been received and what is still open when payments are not kept against the customer and the invoice.",
    icon: "Wallet",
  },
  {
    title: "Sales, operations and finance reported separately",
    desc: "A performance view has to be assembled after the fact when each team keeps its own numbers.",
    icon: "BarChart3",
  },
];

const MODULES: { title: string; group: "CRM & Sales" | "Orders & Fleet" | "Finance & Workspace"; category: Exclude<ModuleCategory, "all">; desc: string; icon: string }[] = [
  { title: "Dashboard", group: "Finance & Workspace", category: "finance", desc: "A shared view of orders, shipments, fleet and revenue.", icon: "LayoutDashboard" },
  { title: "Leads", group: "CRM & Sales", category: "commercial", desc: "Capture and track new business enquiries in one place.", icon: "Users" },
  { title: "Customers", group: "CRM & Sales", category: "commercial", desc: "A complete record of every customer and their history.", icon: "Building2" },
  { title: "Quotes", group: "CRM & Sales", category: "commercial", desc: "Create and send quotations quickly and consistently.", icon: "FileText" },
  { title: "Orders", group: "Orders & Fleet", category: "dispatch", desc: "Track every order from confirmation to completion.", icon: "ClipboardList" },
  { title: "Shipments", group: "Orders & Fleet", category: "dispatch", desc: "Manage shipments from pickup to final delivery.", icon: "Package" },
  { title: "Tracking", group: "Orders & Fleet", category: "dispatch", desc: "GPS and live location tracking, plus shipment status updates entered by staff or drivers. These are separate methods.", icon: "MapPin" },
  { title: "Routes", group: "Orders & Fleet", category: "dispatch", desc: "Plan and organize delivery routes efficiently.", icon: "Route" },
  { title: "Drivers", group: "Orders & Fleet", category: "dispatch", desc: "Keep driver details, assignments and availability organized.", icon: "UserCog" },
  { title: "Vehicles", group: "Orders & Fleet", category: "dispatch", desc: "Track vehicle details, documents and assignments.", icon: "Car" },
  { title: "Fleet", group: "Orders & Fleet", category: "dispatch", desc: "Manage your entire fleet from a single dashboard.", icon: "Warehouse" },
  { title: "Invoices", group: "Finance & Workspace", category: "finance", desc: "Generate accurate invoices directly from orders.", icon: "Receipt" },
  { title: "Payments", group: "Finance & Workspace", category: "finance", desc: "Track payments received and outstanding balances.", icon: "Wallet" },
  { title: "Expenses", group: "Finance & Workspace", category: "finance", desc: "Record and monitor operational expenses.", icon: "Banknote" },
  { title: "Documents", group: "Finance & Workspace", category: "finance", desc: "Store shipment and compliance documents centrally.", icon: "FileStack" },
  { title: "Communications", group: "CRM & Sales", category: "commercial", desc: "Keep customer and team communication in context.", icon: "MessageSquare" },
  { title: "Tasks", group: "Finance & Workspace", category: "finance", desc: "Assign and track tasks across your team.", icon: "ListChecks" },
  { title: "Reports", group: "Finance & Workspace", category: "finance", desc: "Reporting across sales, operations and finance.", icon: "BarChart3" },
];

const MODULE_COPY = new Map(MODULES.map((mod) => [mod.title, mod]));

const GROUP_LABELS: Record<ModuleCategory, string> = {
  all: "All Modules (18)",
  commercial: "CRM & Sales (4)",
  dispatch: "Orders & Fleet (7)",
  finance: "Finance & Workspace (7)",
};

const WORKFLOW = [
  {
    step: "Lead",
    roles: ["Sales", "Admin"],
    modules: ["Leads", "Communications", "Tasks"],
    body: "Sales or an admin captures the enquiry and assigns the next action, so the follow-up is not left in a chat thread or a notebook.",
  },
  {
    step: "Customer",
    roles: ["Sales", "Managers"],
    modules: ["Customers", "Communications"],
    body: "The enquiry becomes a customer record. Later quotes, shipments and invoices attach to that customer instead of starting a new file.",
  },
  {
    step: "Quote",
    roles: ["Sales", "Admin"],
    modules: ["Quotes", "Customers"],
    body: "This is quotation management inside the customer record. Sales prepares the quotation before anyone confirms an order.",
  },
  {
    step: "Order",
    roles: ["Sales", "Operations"],
    modules: ["Orders", "Quotes", "Tasks"],
    body: "An accepted quote becomes an order. Sales and operations share that order. It is the handoff from the commercial agreement to the job that has to be moved.",
  },
  {
    step: "Shipment",
    roles: ["Operations", "Drivers"],
    modules: ["Shipments", "Routes", "Fleet", "Vehicles"],
    body: "Operations assigns the shipment, the route and the vehicle. Fleet and driver records are used as part of the job, not as a separate list. This is shipment management, not invoicing.",
  },
  {
    step: "Delivery",
    roles: ["Drivers", "Operations"],
    modules: ["Tracking", "Drivers", "Documents"],
    body: "Drivers and operations record the delivery. GPS and live location tracking can show where the shipment is. A driver or another staff member can also enter a status update. Those two records stay distinct. Shipment documents can be kept with the job.",
  },
  {
    step: "Invoice",
    roles: ["Accounts", "Operations"],
    modules: ["Invoices", "Orders", "Documents"],
    body: "Accounts raises the invoice from the order and keeps the related documents with that billing record.",
  },
  {
    step: "Payment",
    roles: ["Accounts", "Managers"],
    modules: ["Payments", "Expenses", "Reports", "Dashboard"],
    body: "Invoicing and payment tracking close the same workflow. Accounts records what was received, what remains outstanding, and the expenses against the work. Managers review the reports. The dashboard can show orders, shipments, fleet and revenue together. It is not a live feed of every metric.",
  },
];

const INDIA_BLOCKS = [
  {
    title: "GST invoicing",
    body: "A GST invoice is the tax invoice used by businesses registered for GST in India. Logistics CRM supports GST invoicing for transport businesses that need it. This page does not describe how tax is calculated, how an invoice file is produced, or how a return is filed.",
  },
  {
    title: "E-way bills",
    body: "An e-way bill is a document used in India when goods are moved. E-way bill support is available. This page does not describe how an e-way bill is prepared, checked or submitted.",
  },
  {
    title: "LR/Bilty",
    body: "An LR, also called a bilty, is the lorry receipt used as a consignment note in Indian road transport. LR/Bilty support is available. This page does not describe a print layout or an automatic draft from tracking data.",
  },
  {
    title: "Proof of delivery",
    body: "Proof of delivery, or POD, is the record that a consignment reached the receiver. POD support is available. POD is not GPS or live location tracking, and it is not a status update entered by staff or a driver. This page does not describe how the proof is captured.",
  },
];

const ROLES = [
  { role: "Admin", desc: "Full access to configure the workspace and oversee every module.", modules: ["Dashboard", "Reports", "Tasks", "Documents"] },
  { role: "Sales", desc: "Manage leads, customers and quotations.", modules: ["Leads", "Customers", "Quotes", "Communications"] },
  { role: "Operations", desc: "Coordinate orders, shipments and routes.", modules: ["Orders", "Shipments", "Tracking", "Routes"] },
  { role: "Accounts", desc: "Handle invoices, payments and expenses.", modules: ["Invoices", "Payments", "Expenses", "Reports"] },
  { role: "Drivers", desc: "View assigned shipments and update delivery status. A status update is not GPS or live location tracking.", modules: ["Shipments", "Tracking", "Vehicles", "Routes"] },
  { role: "Managers", desc: "Oversee performance across teams with reporting access.", modules: ["Dashboard", "Reports", "Orders", "Fleet"] },
];

const WORKSPACE_POINTS = [
  { icon: Building2, title: "Dedicated workspace", desc: "Every company has its own workspace." },
  { icon: Lock, title: "Isolated data", desc: "One company's data is not visible to another company." },
  { icon: Layers, title: "Same platform", desc: "Every company uses the same Logistics CRM product, in its own workspace." },
];

const COMPARISON_ROWS = [
  { capability: "Customer and lead management", traditional: "Core work: leads, accounts and sales communication.", tms: "Usually limited to the customer details needed to move a load.", logistics: "Leads, Customers and Communications, kept with the jobs that follow." },
  { capability: "Quotations", traditional: "Usually part of the sales process.", tms: "Often handled outside the core freight-execution product.", logistics: "A Quotes module tied to the customer and the later order." },
  { capability: "Order management", traditional: "Usually limited. A won deal is not an operating order.", tms: "Core work. The order is there to be moved.", logistics: "An Orders module in the same workspace as the customer and the quote." },
  { capability: "Shipment and route tracking", traditional: "Not the usual focus.", tms: "A core execution strength. Planning depth and carrier connectivity vary by product.", logistics: "Shipments and Routes are included. Tracking has two methods: GPS and live location, and status updates entered by staff or drivers." },
  { capability: "Fleet, driver and vehicle management", traditional: "Not the usual focus.", tms: "Common where the business runs or controls transport capacity.", logistics: "Fleet, Drivers and Vehicles modules for records and assignment. Not a fleet-telematics product." },
  { capability: "Invoicing and payment tracking", traditional: "Often limited, or passed to a finance system.", tms: "Often limited, or passed to a finance system.", logistics: "Invoices, Payments and Expenses stay on the same job as the shipment." },
  { capability: "One workflow from lead to payment", traditional: "Usually ends when the deal is won.", tms: "Usually starts when freight has to be planned or moved.", logistics: "Eight connected stages: Lead, Customer, Quote, Order, Shipment, Delivery, Invoice and Payment." },
];

const SHIPMENT_ROWS = [
  { id: "SHP-1042", route: "Mohali → Delhi", status: "In Transit", vehicle: "PB-01-4521", badge: "text-emerald-700 bg-emerald-50" },
  { id: "SHP-1041", route: "Pune → Nagpur", status: "Delivered", vehicle: "PB-65-1123", badge: "text-[#0f6dff] bg-[#edf4ff]" },
  { id: "SHP-1040", route: "Delhi → Jaipur", status: "Pending", vehicle: "HR-26-8890", badge: "text-amber-700 bg-amber-50" },
];

function LogisticsCtaGroup({
  productName,
  variant = "light",
}: {
  productName: string;
  variant?: "light" | "dark";
}) {
  const [accessOpen, setAccessOpen] = useState(false);
  const demoHelperId = useId();
  const accessHelperId = useId();

  function openAccess() {
    setAccessOpen(true);
    trackEvent("product_enquiry_opened", { product: productName, requestType: "Request Access" });
  }

  function onBookDemo(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
  }

  const primaryCls =
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0f6dff] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#0b57d0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6dff]";
  const secondaryCls =
    variant === "dark"
      ? "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-500 px-6 text-[14px] font-bold text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      : "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[14px] font-bold text-[#0b1528] transition-colors hover:border-[#0f6dff] hover:text-[#0f6dff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6dff]";
  const helperCls = variant === "dark" ? "text-[13px] leading-relaxed text-slate-300" : "text-[13px] leading-relaxed text-slate-600";

  return (
    <>
      <div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onBookDemo}
            className={primaryCls}
            aria-describedby={demoHelperId}
            data-cta="book-demo"
            data-scheduling="unconfigured"
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
            Book a Demo
          </button>
          <button
            type="button"
            onClick={openAccess}
            className={secondaryCls}
            aria-describedby={accessHelperId}
            data-cta="request-access"
          >
            Request Access
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 max-w-xl space-y-1">
          <p id={demoHelperId} className={helperCls}>{DEMO_HELPER}</p>
          <p id={accessHelperId} className={helperCls}>{ACCESS_HELPER}</p>
        </div>
      </div>
      <ProductEnquiryModal
        open={accessOpen}
        onClose={() => setAccessOpen(false)}
        productName={productName}
        requestType="Request Access"
        copy={ACCESS_COPY}
        preserveTitleCase
      />
    </>
  );
}

export function LogisticsRedesign({
  name,
  shortName,
}: {
  name: string;
  shortName: string;
}) {
  const [previewTab, setPreviewTab] = useState<PreviewTab>("overview");
  const [moduleFilter, setModuleFilter] = useState<ModuleCategory>("all");
  const visibleModules = moduleFilter === "all" ? MODULES : MODULES.filter((mod) => mod.category === moduleFilter);

  return (
    <div className="min-h-screen bg-white pt-16 text-[#0b1528] selection:bg-[#0f6dff]/15 selection:text-[#0b57d0] sm:pt-20">
      <div id="main-content" className="overflow-x-clip">
        <section className="border-b border-slate-200/80 bg-[#f4f8ff] py-10">
          <div className={CONTAINER}>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-slate-500">
                <li>
                  <Link href="/products" className="transition-colors hover:text-[#0f6dff]">Products</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#0b1528]">{shortName}</li>
              </ol>
            </nav>

            <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className={EYEBROW}>Logistics &amp; Transport</p>
                <h1 className="mt-3 max-w-xl font-display text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b1528] sm:text-[3rem] lg:text-[3.4rem]">
                  Logistics CRM Software for Transport Companies
                </h1>
                <p className="mt-4 max-w-xl text-[17px] leading-[1.65] text-slate-600">
                  Logistics CRM connects the commercial and operational work of a transport company. Leads, customers, quotations, orders, shipments, fleet, invoices and payments stay on one job, from the first enquiry through to payment. It is built for transport companies and freight forwarders in India and in other markets.
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
                  Follow a shipment in two ways: GPS and live location tracking, or a status update entered by staff or a driver. Those are different records. This page does not claim that every dashboard figure updates in real time.
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {HERO_BULLETS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0b1528]">
                      <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <LogisticsCtaGroup productName={name} />
                </div>
                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-slate-600">
                  <a href="#workflow" className="text-[#0f6dff] hover:underline">View 8-step workflow</a>
                  <span aria-hidden="true" className="text-slate-300">/</span>
                  <a href="#features" className="hover:text-[#0f6dff]">Explore all 18 modules</a>
                  <span aria-hidden="true" className="text-slate-300">/</span>
                  <a href="#what-is" className="hover:text-[#0f6dff]">What is Logistics CRM?</a>
                  <span aria-hidden="true" className="text-slate-300">/</span>
                  <a href="#comparison" className="hover:text-[#0f6dff]">Compare CRM options</a>
                  <span aria-hidden="true" className="text-slate-300">/</span>
                  <a href="#faq" className="hover:text-[#0f6dff]">FAQs</a>
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#dce7f6] bg-white p-3.5 shadow-[0_20px_50px_-30px_rgba(11,21,40,0.22)] sm:p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0f6dff]">Logistics &amp; Transport</p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#0b1528]">{name}</p>
                    </div>
                    <div className="inline-flex rounded-lg border border-slate-200 bg-[#f7f9fc] p-0.5">
                      {([
                        { id: "overview", label: "Overview" },
                        { id: "shipments", label: "Shipments" },
                        { id: "fleet", label: "Fleet & Roles" },
                      ] as const).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setPreviewTab(tab.id)}
                          aria-pressed={previewTab === tab.id}
                          className={`rounded-md px-3 py-1.5 text-[11px] font-bold transition-colors ${previewTab === tab.id ? "bg-[#0b1528] text-white" : "text-slate-600 hover:text-[#0b1528]"}`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {previewTab === "overview" && (
                    <LogisticsPreview
                      revenueValue="Demo"
                      showActivity={false}
                      label="Illustrative Logistics CRM dashboard preview with fictional demo data."
                    />
                  )}

                  {previewTab === "shipments" && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4" role="region" aria-label="Illustrative Logistics CRM shipment queue with fictional demo data.">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-500">Shipments &amp; Route Queue</p>
                        <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[10px] font-semibold text-[#0f6dff]">Demo data</span>
                      </div>
                      <div className="divide-y divide-slate-200 border-y border-slate-200">
                        {SHIPMENT_ROWS.map((row) => (
                          <div key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                            <div>
                              <p className="text-xs font-bold text-[#0b1528]">{row.id} · {row.route}</p>
                              <p className="text-[11px] text-slate-500">Vehicle: {row.vehicle}</p>
                            </div>
                            <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${row.badge}`}>{row.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {previewTab === "fleet" && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4" role="region" aria-label="Illustrative Logistics CRM fleet and team overview with fictional demo data.">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-500">Fleet &amp; Workspace Roles</p>
                        <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[10px] font-semibold text-[#0f6dff]">Demo data</span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-slate-200 bg-[#f7f9fc] p-3">
                          <p className="mb-2 text-[12px] font-semibold text-slate-500">Vehicles</p>
                          <ul className="space-y-1.5 text-xs text-slate-700">
                            <li className="flex justify-between"><span>PB-01-4521</span><span className="font-semibold text-emerald-700">Active</span></li>
                            <li className="flex justify-between"><span>PB-65-1123</span><span className="font-semibold text-emerald-700">Active</span></li>
                            <li className="flex justify-between"><span>HR-26-8890</span><span className="font-semibold text-slate-500">Maintenance</span></li>
                          </ul>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-[#f7f9fc] p-3">
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">Workspace Roles</p>
                          <div className="flex flex-wrap gap-1.5">
                            {ROLES.map((role) => (
                              <span key={role.role} className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0b1528]">{role.role}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="mt-3 px-1 text-[11px] leading-relaxed text-slate-500">
                    Illustrative preview with fictional demo data. Not a customer workspace, a production screenshot, or a live deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="what-is" className="scroll-mt-24 bg-white py-10">
          <div className={CONTAINER}>
            <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-12">
              <div>
                <p className={EYEBROW}>Overview</p>
                <h2 className={`${HEADING} mt-2 max-w-xl`}>Logistics CRM Software, Explained for Transport Businesses</h2>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600 lg:justify-self-end">
                A transport CRM has to do more than store contacts. Logistics CRM joins the customer record to the work of moving freight, so the quote, the order, the shipment and the invoice stay connected. It is for transport companies and freight forwarders in India and in other markets. These are the modules in the product. See all{" "}
                <Link href="/products" className="font-semibold text-[#0f6dff] hover:underline">Webamazee products</Link>.
              </p>
            </div>
            <div className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {OVERVIEW_BLOCKS.map((block) => (
                <div key={block.title} className="border-t border-slate-200 py-4">
                  <h3 className="font-display text-[16px] font-bold text-[#0b1528]">{block.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{block.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="challenges" className="scroll-mt-24 bg-white py-10">
          <div className={CONTAINER}>
            <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-12">
              <div>
                <p className={EYEBROW}>The Problem</p>
                <h2 className={`${HEADING} mt-2 max-w-xl`}>Why Transport Teams Outgrow Spreadsheets and Phone Calls</h2>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600 lg:justify-self-end">
                The break usually comes when the team can no longer trust one version of the job. The quote is in a file, the truck is confirmed on a call, and the invoice is copied from both.
              </p>
            </div>
            <div className="mt-7 grid overflow-hidden rounded-2xl border border-slate-200 lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#0b1528] p-6 text-white sm:p-7 lg:col-span-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8fb9ff]">One workspace</p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">The customer, the shipment and the invoice belong on the same job.</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-300">When those records split, follow-up, dispatch and collection each start from a partial story.</p>
                </div>
                <a href="#workflow" className="mt-6 inline-flex items-center gap-1.5 self-start text-[13px] font-bold text-white hover:underline">
                  See how the workflow connects
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
              <ol className="divide-y divide-slate-200 bg-white lg:col-span-8">
                {PROBLEMS.map((item, index) => (
                  <li key={item.title} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[28px_250px_1fr] sm:items-baseline sm:gap-4 sm:px-6">
                    <span className="font-display text-[12px] font-bold text-[#0f6dff]">0{index + 1}</span>
                    <div className="flex items-center gap-2">
                      <ServiceIcon name={item.icon} className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                      <h3 className="font-display text-[15px] font-bold text-[#0b1528]">{item.title}</h3>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-slate-600">{item.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="workflow" className="scroll-mt-24 bg-[#f7f9fc] py-10">
          <div className={CONTAINER}>
            <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-12">
              <div>
                <p className={EYEBROW}>The Solution</p>
                <h2 className={`${HEADING} mt-2`}>From Lead to Payment in One Connected Workflow</h2>
              </div>
              <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 lg:justify-self-end">
                The job moves through eight stages. The same record carries the commercial detail into operations, and then into the invoice and payment. The stages are not separate systems.
              </p>
            </div>
            <ol className="mt-7 grid gap-3">
              {WORKFLOW.map((stage, index) => (
                <li key={stage.step} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[12px] font-bold text-[#0f6dff]" aria-hidden="true">0{index + 1}</span>
                      <h3 className="font-display text-[18px] font-bold text-[#0b1528]">{stage.step}</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-semibold text-slate-500">Team access:</span>
                      {stage.roles.map((role) => (
                        <span key={role} className="rounded-md border border-slate-200 bg-[#f7f9fc] px-2.5 py-1 text-[12px] font-semibold text-[#0b1528]">{role}</span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-slate-600">{stage.body}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {stage.modules.map((moduleName) => {
                      const mod = MODULE_COPY.get(moduleName);
                      if (!mod) return null;
                      return (
                        <div key={mod.title} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#f7f9fc] p-3.5">
                          <ServiceIcon name={mod.icon} className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6dff]" />
                          <div>
                            <p className="font-display text-[14px] font-bold text-[#0b1528]">{mod.title}</p>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">{mod.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 bg-white py-10">
          <div className={CONTAINER}>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className={EYEBROW}>Features</p>
                <h2 className={`${HEADING} mt-2 max-w-xl`}>Logistics CRM Features for Transport and Freight Businesses</h2>
                <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-slate-600">
                  Eighteen modules for the commercial, operational and financial work of a transport business. Invoicing and payment tracking sit with the operational modules, not in a separate finance file.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 lg:shrink-0">
                {(Object.keys(GROUP_LABELS) as ModuleCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setModuleFilter(cat)}
                    aria-pressed={moduleFilter === cat}
                    className={`rounded-lg px-3 py-2 text-[12px] font-bold whitespace-nowrap transition-colors ${moduleFilter === cat ? "bg-[#0b1528] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-[#0f6dff] hover:text-[#0f6dff]"}`}
                  >
                    {GROUP_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleModules.map((mod) => (
                <div key={mod.title} className="border-t border-slate-200 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <ServiceIcon name={mod.icon} className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                      <h3 className="font-display text-[16px] font-bold text-[#0b1528]">{mod.title}</h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">{mod.group}</span>
                  </div>
                  <p className="mt-1.5 pl-[26px] text-[13.5px] leading-relaxed text-slate-600">{mod.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="india-capabilities" className="scroll-mt-24 bg-[#f7f9fc] py-10">
          <div className={CONTAINER}>
            <div className="max-w-3xl">
              <p className={EYEBROW}>For Indian operations</p>
              <h2 className={`${HEADING} mt-2`}>GST Invoicing, E-way Bills, LR/Bilty and POD</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Logistics CRM is for transport companies and freight forwarders in India and in other markets. Indian operations are not a separate product, and the platform is not India-only.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                For teams evaluating a logistics CRM in India, four capabilities are supported: GST invoicing for transport businesses, e-way bill support, LR/Bilty and proof of delivery.
              </p>
            </div>
            <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
              {INDIA_BLOCKS.map((block) => (
                <div key={block.title} className="border-t border-slate-200 py-4">
                  <h3 className="font-display text-[16px] font-bold text-[#0b1528]">{block.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{block.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-slate-600">
              These are product capabilities. They are not a claim of automatic government filing, a government-portal connection, or a compliance certification.
            </p>
          </div>
        </section>

        <section id="roles" className="scroll-mt-24 bg-white py-10">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12`}>
            <div>
              <p className={EYEBROW}>Team access</p>
              <h2 className={`${HEADING} mt-2`}>Role-Based Access for Every Team</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">
                Six roles cover the people who move a job from enquiry to payment. Each role is aimed at a different part of that work.
              </p>
            </div>
            <ul className="divide-y divide-slate-200 border-y border-slate-200 bg-white">
              {ROLES.map((role) => (
                <li key={role.role} className="grid gap-2 px-5 py-4 sm:grid-cols-[140px_1fr_auto] sm:items-center sm:gap-5">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                    <h3 className="font-display text-[15px] font-bold text-[#0b1528]">{role.role}</h3>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-slate-600">{role.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {role.modules.map((name) => (
                      <span key={name} className="rounded-md border border-slate-200 bg-[#f7f9fc] px-2 py-0.5 text-[11px] font-semibold text-slate-600">{name}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="workspaces" className="scroll-mt-24 bg-[#f7f9fc] py-10">
          <div className={`${CONTAINER} grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
            <div className="lg:col-span-6">
              <p className={EYEBROW}>Company workspaces</p>
              <h2 className={`${HEADING} mt-2`}>A Separate Workspace for Each Company</h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
                {"Each company has its own workspace. One company's data is isolated from other companies' data. Customers, orders, fleet and financial records in one workspace are not visible to another company on the platform."}
              </p>
              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {WORKSPACE_POINTS.map((point) => (
                  <li key={point.title} className="grid gap-1.5 py-3.5 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-4">
                    <div className="flex items-center gap-2.5">
                      <point.icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0f6dff]" />
                      <h3 className="font-display text-[14px] font-bold text-[#0b1528]">{point.title}</h3>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-slate-600">{point.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0b1528] p-6 text-white sm:p-7">
                <div className="border-b border-white/10 pb-4">
                  <p className="text-[13px] font-semibold leading-relaxed text-[#d6e4ff]">Illustration of separate company workspaces. Not a customer deployment.</p>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {["Company A Workspace", "Company B Workspace", "Company C Workspace"].map((tenant) => (
                    <div key={tenant} className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                      <div className="flex items-center justify-between">
                        <Building2 aria-hidden="true" className="h-4 w-4 text-[#8fb9ff]" />
                        <Lock aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <p className="mt-3 font-display text-[13px] font-bold text-white">{tenant}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">Own customers, orders, fleet and financial records</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-[12px] leading-relaxed text-slate-300">{"One Logistics CRM platform. Company data stays in the company's workspace."}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="comparison" className="scroll-mt-24 bg-white py-10">
          <div className={CONTAINER}>
            <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-12">
              <div>
                <p className={EYEBROW}>Comparison</p>
                <h2 className={`${HEADING} mt-2 max-w-xl`}>Logistics CRM vs Traditional CRM vs TMS</h2>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600 lg:justify-self-end">
                A traditional CRM is built for the sales relationship. A TMS is built to plan and execute freight movement. Logistics CRM combines the customer record with shipment, fleet and finance work. The table shows the typical focus of each category. It is not a ranking, and it does not name other products.
              </p>
            </div>
            <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[760px] text-left text-[13.5px] leading-relaxed">
                <caption className="px-5 py-3 text-left text-[12.5px] leading-relaxed text-slate-500">
                  Comparison of a traditional CRM, a transportation management system (TMS) and Logistics CRM by Webamazee
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-[#f7f9fc]">
                    <th scope="col" className="px-5 py-3.5 font-display text-[14px] font-bold text-[#0b1528]">Capability</th>
                    <th scope="col" className="px-5 py-3.5 font-display text-[14px] font-bold text-[#0b1528]">Traditional CRM</th>
                    <th scope="col" className="px-5 py-3.5 font-display text-[14px] font-bold text-[#0b1528]">TMS</th>
                    <th scope="col" className="px-5 py-3.5 font-display text-[14px] font-bold text-[#0f6dff]">Logistics CRM (Webamazee)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability}>
                      <th scope="row" className="px-5 py-3.5 font-semibold text-[#0b1528]">{row.capability}</th>
                      <td className="px-5 py-3.5 text-slate-600">{row.traditional}</td>
                      <td className="px-5 py-3.5 text-slate-600">{row.tms}</td>
                      <td className="px-5 py-3.5 font-medium text-[#0b1528]">{row.logistics}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500">
              Typical focus only. Capabilities vary by vendor. The Logistics CRM column describes this product. A dedicated TMS may suit a business whose main requirement is large-scale freight planning. Logistics CRM is not a full TMS, ERP, courier-management platform, warehouse-management platform or fleet-telematics product.
            </p>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 bg-[#f7f9fc] py-10">
          <div className={CONTAINER}>
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <p className={EYEBROW}>Pricing</p>
                <h2 className={`${HEADING} mt-2`}>Pricing After a Product Demo</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Pricing is shared after a product demo, based on your business requirements.</p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Book a Demo to schedule that conversation and see the product. The team shares pricing afterwards. This page does not publish a price, a range, a discount or a free trial.</p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Request Access does not replace the demo and does not reveal pricing on its own. It is a separate request for a company workspace, reviewed by the team. It is not self-service signup.</p>
              </div>
              <LogisticsCtaGroup productName={name} />
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 bg-white py-10">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12`}>
            <div>
              <p className={EYEBROW}>FAQs</p>
              <h2 className={`${HEADING} mt-2`}>Logistics CRM FAQs</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">
                Straight answers on what the product covers, how it differs from a traditional CRM and a TMS, and how to take the next step.
              </p>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-slate-600">
                Still have a question?{" "}
                <Link href="/contact" className="font-semibold text-[#0f6dff] hover:underline">Contact the Webamazee team</Link>.
              </p>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate-600">
                To see the product, book a demo. To ask for a workspace, request access. Those are different actions.
              </p>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-slate-600">
                For coaching institutes, see{" "}
                <Link href="/products/academy-crm" className="font-semibold text-[#0f6dff] hover:underline">Academy CRM</Link>.
              </p>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {LOGISTICS_FAQS.map((faq) => (
                <div key={faq.q} className="py-4">
                  <h3 className="font-display text-[15.5px] font-bold text-[#0b1528]">{faq.q}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f9fc] py-10">
          <div className={CONTAINER}>
            <div className="grid gap-6 rounded-2xl bg-[#0b1528] p-6 text-white sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#87b4ff]">Next step</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">See How It Works for Your Transport Business</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">
                  Bring a current job in mind: a lead you are working, a shipment you need to follow, or an invoice you need to raise. Book a Demo schedules that conversation. Pricing is shared after the demo, based on your business requirements.
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">
                  Request Access is the other action. Use it to ask for a company workspace. It does not schedule the demo, and it is not instant or free signup.
                </p>
                <p className="mt-3 text-[12px] leading-relaxed text-slate-400">
                  Preview figures elsewhere on this page are fictional. No customer results are shown.
                </p>
              </div>
              <LogisticsCtaGroup productName={name} variant="dark" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
