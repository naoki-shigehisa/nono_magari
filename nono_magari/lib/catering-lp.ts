import type { Metadata } from "next";
import { site, type CateringLpContent } from "@/content";
import { catering } from "@/content/catering";

/**
 * 弁当ケータリングの LP（/catering と、広告ごとの LP）のメタデータ。
 * 広告の誘導先なので、どの LP も検索結果には出さない。検索から来る人には /delivery を見せる
 * （同じ言葉で 2 つのページが競い合わないように）。ページの中のリンクはたどらせる
 */
export function cateringLpMetadata(lp: CateringLpContent): Metadata {
  const { title, description } = lp.meta;
  const path = lp.paths.lp;
  const image = catering.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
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
  };
}
