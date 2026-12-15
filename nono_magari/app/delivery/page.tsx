import type { Metadata } from "next";
import { Delivery } from "@/components/Delivery";
import { site } from "@/content";
import { catering } from "@/content/catering";
import { deliveries, delivery } from "@/content/delivery";
import { RESTAURANT_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const { path, meta, servedWards, faq } = delivery;
const { title, description } = meta;
/** SNS にリンクを貼ったときの画像（1200×630）。/catering と同じ、木目に弁当を置いた 1 枚 */
const image = catering.ogImage;

export const metadata: Metadata = {
  title,
  description,
  keywords: [...meta.keywords],
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title,
    description,
    url: path,
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image.src] },
  robots: { index: true, follow: true },
};

const url = absoluteUrl(path);
const SERVICE_ID = `${url}#service`;

/**
 * schema.org の構造化データ。
 * お弁当のケータリング・デリバリーを Service として表し、提供する店（app/layout.tsx の Restaurant）、
 * お届け先（東京都と、その中の例としての区）、1 人あたりの通常価格と最少の注文数を持たせる。
 * 「よくあるご質問」は、ページに出している文とまったく同じものを FAQPage にしている。
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "ja",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": SERVICE_ID },
      primaryImageOfPage: absoluteUrl(image.src),
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    breadcrumbJsonLd(path, meta.name),
    {
      "@type": "Service",
      "@id": SERVICE_ID,
      name: `${site.name} ${meta.name}`,
      serviceType: ["ケータリング", "仕出し弁当", "弁当のデリバリー"],
      category: "和食",
      description,
      url,
      image: [absoluteUrl(image.src), ...deliveries.flatMap((work) => work.images.map((photo) => absoluteUrl(photo.src)))],
      provider: { "@id": RESTAURANT_ID },
      // お届け先はこの区に限らないので、東京都を先に、区はその中の例として挙げる
      areaServed: [
        { "@type": "AdministrativeArea", name: "東京都" },
        ...servedWards.map((ward) => ({ "@type": "AdministrativeArea", name: `東京都${ward}` })),
      ],
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "JPY",
        // 1 人あたりの通常価格（content/catering.ts）。「1,800」→ 1800
        price: Number(catering.hero.price.regular.replace(/,/g, "")),
        eligibleQuantity: { "@type": "QuantitativeValue", minValue: 10, unitText: "名" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <Delivery />
    </>
  );
}
