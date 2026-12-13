import Image from "next/image";
import { site } from "@/content";

/** ロゴ画像（public/nono_logo.png）の大きさと、その中で文字が載っている範囲（px）。画像を差し替えたら測り直す */
const SOURCE = { width: 1440, height: 1920 };
const MARK = { x: 667, y: 837, width: 107, height: 250 };

/** 文字の幅を 1em としたときの長さ */
const em = (px: number) => `${(px / MARK.width).toFixed(3)}em`;

/**
 * 小さく置くロゴ（ヘッダーとフッター）。
 * ロゴ画像は余白が大きいので、文字の部分だけが見えるように枠で切り抜いている。
 * 大きさは文字サイズで決まる（文字の幅 = 1em）。`text-[20px]` のように指定する。夜は白く反転する。
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ width: "1em", height: em(MARK.height) }}
    >
      <Image
        src="/nono_logo.png"
        alt={`${site.name} ロゴ`}
        width={SOURCE.width}
        height={SOURCE.height}
        sizes="320px"
        className="logo absolute max-w-none"
        style={{ width: em(SOURCE.width), height: "auto", left: `-${em(MARK.x)}`, top: `-${em(MARK.y)}` }}
      />
    </span>
  );
}
