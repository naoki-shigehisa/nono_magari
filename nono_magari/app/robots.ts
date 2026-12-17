import type { MetadataRoute } from "next";
import { site } from "@/content";

/**
 * /robots.txt として配信される。
 * 検索結果に出さないページ（/catering 以下と、/lp 以下の広告ごとの LP）も、ここでは止めない。止めてしまうと、
 * 各ページに書いた noindex を検索エンジンが読めず、URL だけが検索結果に残ることがある。
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
