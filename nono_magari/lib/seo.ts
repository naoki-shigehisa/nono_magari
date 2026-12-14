import { site } from "@/content";

/** ページのパスや写真のパスを、構造化データ用の絶対 URL にする */
export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** app/layout.tsx の構造化データに置いてある、サイトと店の @id。ほかのページから参照する */
export const WEBSITE_ID = `${site.url}/#website`;
export const RESTAURANT_ID = `${site.url}/#restaurant`;

/** パンくず（トップ > このページ）の構造化データ */
export function breadcrumbJsonLd(path: string, name: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.url },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  };
}

/** 構造化データを <script> に入れる文字列にする。"<" を < にして、文中に </script> が現れても壊れないようにする */
export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
