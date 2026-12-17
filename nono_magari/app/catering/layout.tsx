import { Shippori_Mincho } from "next/font/google";
import { MetaPixel } from "@/components/catering/MetaPixel";
import css from "@/components/catering/catering.module.css";

/**
 * /catering 以下（弁当ケータリングの LP）だけに効く設定。
 * 広告のクリエイティブに合わせた明朝体と木目の背景、Meta ピクセルをここで読み込む。
 * トップや /events・/delivery には影響しない（GA4 だけは app/layout.tsx でサイト全体に入れている）。
 * 広告ごとの LP（/lp/catering_wholesome）も、この layout をそのまま使っている。
 */
const mincho = Shippori_Mincho({
  variable: "--font-catering-mincho",
  weight: ["400", "700"],
  display: "swap",
  // 日本語フォントは文字の範囲ごとに分割して配信され、ページで使う文字の分だけ読み込まれる
  preload: false,
});

export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${mincho.variable} ${css.wood} min-h-dvh text-[#fbf7ea]`}
      style={{
        fontFamily:
          'var(--font-catering-mincho), "Hiragino Mincho ProN", "Yu Mincho", "YuMincho", serif',
        // 本文サイトの詰め組み（palt）を外し、CR と同じゆったりした字送りにする
        fontFeatureSettings: "normal",
      }}
    >
      {/*
        背景の木目は CSS から読み込まれるので、そのままだと CSS を読み終えるまで取りに行かない。
        ページの読み込みと同時に取りに行かせて、木目が遅れて現れるのを抑える（React が <head> に移す）
      */}
      <link rel="preload" as="image" type="image/webp" href="/catering/wood.webp" />
      {children}
      <MetaPixel />
    </div>
  );
}
