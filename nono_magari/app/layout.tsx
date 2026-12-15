import type { Metadata } from "next";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { content, site } from "@/content";
import { RESTAURANT_ID, WEBSITE_ID, absoluteUrl as absolute, jsonLdScript } from "@/lib/seo";

/** ゴシック。補足やラベル、店舗情報などの小さな文字に使う */
const notoSans = Noto_Sans_JP({
  variable: "--font-noto-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

/** 明朝。ロゴと同じ声で話すところ（見出し・コンセプト・おしながき）に使う */
const shippori = Shippori_Mincho({
  variable: "--font-shippori",
  weight: ["400", "500"],
  display: "swap",
  // 日本語フォントは文字の範囲ごとに分割して配信され、ページで使う文字の分だけ読み込まれる
  preload: false,
});

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
    images: [
      {
        url: site.ogImage.src,
        width: site.ogImage.width,
        height: site.ogImage.height,
        alt: site.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [site.ogImage.src],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.jpg",
    apple: "/favicon.jpg",
    shortcut: "/favicon.jpg",
  },
};

/**
 * schema.org の構造化データ。
 * 朝ごはん屋「野々」を Restaurant、夜の「野々酒場」をその department として表現する。
 * 営業日が不定期なので営業時間は入れず、住所・最寄り駅・SNS を中心に持たせる。
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "ja",
    },
    {
      "@type": "Restaurant",
      "@id": RESTAURANT_ID,
      name: site.name,
      alternateName: [`${site.name} 間借り朝ごはん`, "nono_magari"],
      description: site.description,
      url: site.url,
      image: [absolute(site.ogImage.src), absolute("/nono_3.jpg"), absolute("/favicon.jpg")],
      logo: absolute("/nono_logo.png"),
      sameAs: [site.instagram.url],
      address: {
        "@type": "PostalAddress",
        ...site.address,
      },
      hasMap: site.venue.mapUrl,
      containedInPlace: {
        "@type": "Place",
        name: site.venue.name,
        address: { "@type": "PostalAddress", ...site.address },
      },
      servesCuisine: ["和食", "Japanese"],
      // 朝ごはんの価格の目安（content/morning.ts の info.guide と揃える）
      priceRange: "¥2,000 - ¥3,000",
      hasMenu: site.url,
      slogan: content.morning.concepts[0]?.title,
      department: {
        "@type": "BarOrPub",
        name: content.night.info.name,
        description: content.night.concepts.map((c) => c.lines.join("")).join(" "),
        servesCuisine: ["和食", "Japanese"],
        sameAs: [site.instagram.url],
        address: { "@type": "PostalAddress", ...site.address },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSans.variable} ${shippori.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
        />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
