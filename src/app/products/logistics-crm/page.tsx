import type { Metadata } from "next";
import { productEntry } from "@/data";
import { generateMetadata as buildMetadata } from "@/lib/metadata";
import { getProduct } from "@/lib/products";
import { productSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { LogisticsRedesign } from "@/components/product/logistics-redesign";
import { LOGISTICS_FAQS } from "@/lib/logistics-faqs";

const product = getProduct("logistics-crm")!;

export async function generateMetadata(): Promise<Metadata> {
  const entry = productEntry("logistics-crm");
  if (!entry) return {};
  const metadata = buildMetadata(entry);
  // SEO title is specified as an absolute title so it bypasses the root
  // layout's "%s | Webamazee" template (which would duplicate the brand).
  // The legacy meta keywords tag is dropped — it predates this work but is
  // ignored by search engines and adds no user value.
  metadata.keywords = undefined;
  return { ...metadata, title: { absolute: entry.metaTitle ?? entry.title } };
}

export default function LogisticsCrmPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema({
            name: product.name,
            description: product.description,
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
      <LogisticsRedesign product={product} />
    </>
  );
}
