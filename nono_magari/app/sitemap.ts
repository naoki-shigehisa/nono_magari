import type { MetadataRoute } from "next";
import { eventsPage, site } from "@/content";
import { delivery } from "@/content/delivery";

/**
 * トップ / Delivery（お弁当のケータリング・デリバリー）/ Events（出店・イベント）。/sitemap.xml として配信される。
 * 広告の誘導先（/catering 以下と、/lp 以下の広告ごとの LP）は検索結果に出さないので、ここには載せない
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
      priority: 0.8,
    },
    {
      url: `${site.url}${eventsPage.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
