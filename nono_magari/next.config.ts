import type { NextConfig } from "next";

// /instagram の転送は app/instagram/route.ts（アクセス数を GA4 に送るため、ここには書かない）
const nextConfig: NextConfig = {
  // 実績のページは /works から /events に名前を変えた。古い URL（写真を含む）は新しい場所へ送る
  redirects() {
    return [
      { source: "/works", destination: "/events", permanent: true },
      { source: "/works/:path*", destination: "/events/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
