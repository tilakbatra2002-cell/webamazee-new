import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { WhiteLabelSeoPage } from "@/components/services/white-label-seo-page";
import { getRelatedServices } from "@/lib/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import {
  WHITE_LABEL_DESCRIPTION,
  WHITE_LABEL_FAQS,
  WHITE_LABEL_KEYWORDS,
  WHITE_LABEL_PATH,
  WHITE_LABEL_SLUG,
  WHITE_LABEL_TITLE,
  WHITE_LABEL_URL,
  whiteLabelOfferings,
  whiteLabelSeoService,
} from "@/lib/white-label-seo";

const schemaDescription =
  "White label SEO services for agencies, studios and consultants. Webamazee supports agreed SEO execution while the partner keeps the client relationship and presents the work under its own brand. The offer does not include a branded reporting portal, automated white-label reports, or guarantees of rankings, traffic or links.";

export const metadata: Metadata = {
  title: { absolute: WHITE_LABEL_TITLE },
  description: WHITE_LABEL_DESCRIPTION,
  keywords: WHITE_LABEL_KEYWORDS,
  robots: { index: true, follow: true },
  alternates: { canonical: WHITE_LABEL_URL },
  openGraph: {
    title: WHITE_LABEL_TITLE,
    description: WHITE_LABEL_DESCRIPTION,
    url: WHITE_LABEL_URL,
    siteName: site.name,
    locale: site.defaultLocale,
    type: "website",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "Webamazee white label SEO services for agencies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WHITE_LABEL_TITLE,
    description: WHITE_LABEL_DESCRIPTION,
    site: site.twitterHandle,
    images: [site.ogImage],
  },
};

export default function Page() {
  const related = getRelatedServices(whiteLabelSeoService);
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "White Label SEO Services for Agencies",
            description: schemaDescription,
            slug: WHITE_LABEL_SLUG,
            keywords: WHITE_LABEL_KEYWORDS,
            related: related.map((item) => ({ name: item.name, slug: item.slug })),
            offers: whiteLabelOfferings.map((item) => ({
              name: item.title,
              description: item.description,
            })),
          }),
          breadcrumbSchema(
            [{ label: "Services", href: "/services" }, { label: "White Label SEO" }],
            WHITE_LABEL_PATH
          ),
          faqSchema(WHITE_LABEL_FAQS),
        ]}
      />
      <WhiteLabelSeoPage />
    </>
  );
}
