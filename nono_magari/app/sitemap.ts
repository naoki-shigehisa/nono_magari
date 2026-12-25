import type { MetadataRoute } from "next";
import { eventsPage, site } from "@/content";
import { delivery } from "@/content/delivery";

/**
 * トップ / Delivery（お弁当のケータリング・デリバリー）/ Events（出店・イベント）。/sitemap.xml として配信される。
 * Delivery は、検索から来る人に見せるページで、検索結果にいちばん出したい。トップと同じ、いちばん高い優先度で載せる
 * （ここから外さない。ページの側も app/delivery/page.tsx で index にしている）。
 * 広告の誘導先（/lp 以下の広告ごとの LP と、そこから進む /catering 以下のフォーム）は検索結果に出さないので、ここには載せない
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}${delivery.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}${eventsPage.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
