import type { NextConfig } from "next";

// /instagram の転送は app/instagram/route.ts（アクセス数を GA4 に送るため、ここには書かない）
const nextConfig: NextConfig = {
  // 実績のページは /works から /events に名前を変えた。古い URL（写真を含む）は新しい場所へ送る
  redirects() {
    return [
      { source: "/works", destination: "/events", permanent: true },
      { source: "/works/:path*", destination: "/events/:path*", permanent: true },
      // 以前の LP（/catering。12月までの広告の誘導先）は、もう無い。古いリンクから来た人は、お弁当のページへ送る。
      // /catering/apply・/catering/thanks（フォームのページ）と、public/catering/ の写真は、そのまま残る。
      // あとで /catering に別のページを置けるように、ブラウザがずっとおぼえる転送（permanent）にはしていない
      { source: "/catering", destination: "/delivery", permanent: false },
    ];
  },
};

export default nextConfig;
