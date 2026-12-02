import type { Metadata } from "next";
import { productEntry } from "@/data";
import { generateMetadata as buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/lib/products";
import { productSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { LogisticsRedesign } from "@/components/product/logistics-redesign";
import { LOGISTICS_FAQS } from "@/lib/logistics-faqs";

const product = getProduct("logistics-crm")!;

const PAGE_TITLE = "Logistics CRM Software for Transport Companies | Webamazee";
const META_DESCRIPTION =
  "Logistics CRM software for transport companies and freight forwarders: leads, quotes, shipments, fleet, invoices and payments in one platform. Book a demo.";
const SOFTWARE_DESCRIPTION =
  "Logistics CRM software for transport companies and freight forwarders. It connects leads, customers, quotations, orders, shipments, fleet, invoices and payments, with GPS and live location tracking kept separate from shipment status updates entered by staff or drivers.";
const OG_IMAGE = "/images/og/logistics-crm-og.jpg";
const OG_ALT = "Logistics CRM software for transport companies and freight forwarders";

export async function generateMetadata(): Promise<Metadata> {
  const entry = productEntry("logistics-crm");
  if (!entry) return {};
  const metadata = buildMetadata({
    ...entry,
    title: PAGE_TITLE,
    metaTitle: PAGE_TITLE,
    metaDescription: META_DESCRIPTION,
    ogTitle: PAGE_TITLE,
    ogDescription: META_DESCRIPTION,
    ogImage: OG_IMAGE,
    ogImageAlt: OG_ALT,
    twitterImage: OG_IMAGE,
    canonical: "/products/logistics-crm",
    path: "/products/logistics-crm",
  });
  // Do not restore a meta keywords tag. Parent layout keywords must not leak.
  metadata.keywords = undefined;
  return {
    ...metadata,
    title: { absolute: PAGE_TITLE },
    description: META_DESCRIPTION,
    keywords: undefined,
    robots: { index: true, follow: true },
    alternates: { canonical: "https://www.webamazee.com/products/logistics-crm" },
    openGraph: {
      ...metadata.openGraph,
      title: PAGE_TITLE,
      description: META_DESCRIPTION,
      url: "https://www.webamazee.com/products/logistics-crm",
      locale: "en_US",
      type: "website",
      siteName: "Webamazee",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: PAGE_TITLE,
      description: META_DESCRIPTION,
      site: "@webamazee",
      images: [OG_IMAGE],
    },
  };
}

export default function LogisticsCrmPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema({
            name: product.name,
            description: SOFTWARE_DESCRIPTION,
            slug: "logistics-crm",
            category: product.industry,
            features: product.capabilities.map((c) => c.title),
          }),
          breadcrumbSchema(
            [{ label: "Products", href: "/products" }, { label: product.shortName }],
            "/products/logistics-crm"
          ),
          faqSchema(LOGISTICS_FAQS),
        ]}
      />
      <LogisticsRedesign name={product.name} shortName={product.shortName} />
    </>
  );
}
