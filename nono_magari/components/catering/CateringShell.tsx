import type { ReactNode } from "react";
import { Shippori_Mincho } from "next/font/google";
import { MetaPixel } from "./MetaPixel";
import css from "./catering.module.css";

/**
 * 弁当ケータリングの LP（/lp 以下）と、その先のフォームのページ（/catering/apply・/catering/thanks）の外枠。
 * 広告のクリエイティブに合わせた明朝体と地の色、Meta ピクセルをここで読み込む。
 * トップや /events・/delivery には影響しない（GA4 だけは app/layout.tsx でサイト全体に入れている）。
 * 書体を二重に読み込まないよう、どちらの layout（app/catering・app/lp/[slug]）もこれを使う。
 */
const mincho = Shippori_Mincho({
  variable: "--font-catering-mincho",
  weight: ["400", "700"],
  display: "swap",
  // 日本語フォントは文字の範囲ごとに分割して配信され、ページで使う文字の分だけ読み込まれる
  preload: false,
});

/**
 * ページの地。
 * - wood: 木目に、生成りの文字（木の天板の広告の LP と、フォームのページ・送信完了ページ）
 * - paper: 生成りの面に、焦げ茶の文字（写真の広告の LP。木目を使わないので、木目の画像も読み込まない）
 */
export type CateringSurface = "wood" | "paper";

/** 生成りの面（LP の本文と、写真の広告の LP の地） */
export const PAPER = "bg-[#f6f1e6] text-[#3d2a1a]";

const SURFACE: Record<CateringSurface, string> = {
  wood: `${css.wood} text-[#fbf7ea]`,
  paper: PAPER,
};

export function CateringShell({
  surface = "wood",
  children,
}: {
  surface?: CateringSurface;
  children: ReactNode;
}) {
  return (
    <div
      className={`${mincho.variable} ${SURFACE[surface]} min-h-dvh`}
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
      {surface === "wood" && <link rel="preload" as="image" type="image/webp" href="/catering/wood.webp" />}
      {children}
      <MetaPixel />
    </div>
  );
}
