import type { Metadata } from "next";
import { CateringLp } from "@/components/catering/CateringLp";
import { PageTracker } from "@/components/catering/PageTracker";
import { site } from "@/content";
import { catering } from "@/content/catering";

const { title, description } = catering.meta;
const image = catering.ogImage;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: catering.paths.lp },
  // 広告の誘導先なので、検索結果には出さない。検索から来る人には /delivery を見せる
  // （同じ言葉で 2 つのページが競い合わないように）。ページの中のリンクはたどらせる
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title,
    description,
    url: catering.paths.lp,
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image.src] },
};

export default function Page() {
  return (
    <>
      <PageTracker page="lp" />
      <CateringLp />
    </>
  );
}
