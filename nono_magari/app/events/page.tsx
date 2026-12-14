import type { Metadata } from "next";
import { Events } from "@/components/Events";
import { events, eventsPage, site } from "@/content";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const { path, meta, intro } = eventsPage;
/** SNS にリンクを貼ったときの画像。いちばん新しい実績の 1 枚目を使う */
const image = events[0]?.images[0];
const images = image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : undefined;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title: meta.title,
    description: meta.description,
    url: path,
    images,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: image ? [image.src] : undefined,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [breadcrumbJsonLd(path, `${intro.label}（${intro.sub}）`)],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <Events />
    </>
  );
}
