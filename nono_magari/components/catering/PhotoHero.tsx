import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Noto_Serif_JP } from "next/font/google";
import { site, type CateringLpContent } from "@/content";
import { catering } from "@/content/catering";
import { CtaNotes, CtaPair } from "./Cta";
import css from "./catering.module.css";

/**
 * 写真の広告と同じ明朝体（Noto Serif JP の Medium）。写真の上の文字だけに使う
 * （写真の下は、ほかの LP と同じ Shippori Mincho のまま）。
 * 広告を押した先で、同じ文字がそのまま続いて見えるように、書体も広告に合わせている。
 * この書体のぶん、写真の広告の LP では読み込みが 150KB ほど増える（使う字のぶんだけが読み込まれる）。
 * 入口が同じなので、書体の一覧（CSS。圧縮して 34KB ほど）だけは、木の天板の LP でも読み込まれる
 */
const serif = Noto_Serif_JP({
  variable: "--font-photo-serif",
  weight: ["500"],
  display: "swap",
  // 日本語フォントは文字の範囲ごとに分割して配信され、ページで使う文字の分だけ読み込まれる
  preload: false,
});

/** 見出しのいちばん長い行の文字数。この行が白い面に収まるように、文字の大きさを決めるのに使う */
const longestLine = (lines: readonly string[]) => Math.max(...lines.map((line) => Array.from(line).length));

/** 行の終わりに来ると、後ろ半分が空きになる字（全角の句読点・閉じかっこ） */
const TRAILING_PUNCTUATION = /[、。，．」』）]$/;

/**
 * 1 要素 = 1 行。行の途中では折り返さない（.photoTop が nowrap にしている）。
 * 句読点で終わる行は、後ろの空きを数えずに真ん中へ置く（catering.module.css の .photoTrimEnd）
 */
function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={TRAILING_PUNCTUATION.test(line) ? `block ${css.photoTrimEnd}` : "block"}>
          {line}
        </span>
      ))}
    </>
  );
}

/**
 * ロゴ。広告と同じく、店名・細い罫・ローマ字を重ねて、白い面の上に墨色で置く。
 * 木の天板の LP のロゴ（CateringHeader）と同じく、押すとトップページへ進む。
 */
function PhotoLogo() {
  return (
    <Link
      href="/"
      aria-label={`${site.name} トップページへ`}
      className={`${css.photoLogo} rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-current`}
    >
      <span className={css.photoLogoName}>{site.name}</span>
      <span aria-hidden="true" className={css.photoLogoRule} />
      <span aria-hidden="true" className={css.photoLogoRoman}>
        nono
      </span>
    </Link>
  );
}

/**
 * ファーストビュー（写真の広告の LP。look: "photo"）。
 * 広告と同じ写真を画面の幅いっぱいに敷き、広告と同じ場所に、同じ順番・同じ文言を、同じ書体で置く
 * （位置と大きさは catering.module.css の .photoFrame 以下。広告の画像を測って合わせてある）。
 * 広告の最後の行（ご予約・お問い合わせは Instagram の DM または HP にて）の代わりに、写真のすぐ下にボタンを置く。
 */
export function PhotoHero({ lp }: { lp: CateringLpContent }) {
  const photo = catering.photoHeroImage;
  const { hero } = lp;
  return (
    <section>
      <div className={`${serif.variable} ${css.photoFrame}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 520px) 520px, 100vw"
          preload
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* 上の白い面: ロゴ・見出し・リード */}
        <div className={css.photoTop}>
          <span aria-hidden="true" className={css.photoPanel} />
          <PhotoLogo />
          <h1
            className={css.photoHeading}
            style={{ "--heading-chars": longestLine(hero.heading) } as CSSProperties}
          >
            <Lines lines={hero.heading} />
          </h1>
          <p className={css.photoLead}>
            <Lines lines={hero.lead} />
          </p>
        </div>

        {/* 下の白い面: 呼びかけ ｜ ご予約の案内、罫、数字の列。どれも、書いてある LP でだけ出る */}
        <div className={css.photoBand}>
          <span aria-hidden="true" className={css.photoPanel} />
          {(hero.occasion || hero.notice) && (
            <>
              <p className={css.photoCall}>
                {hero.occasion && <span>{hero.occasion}</span>}
                {hero.occasion && hero.notice && <span aria-hidden="true" className={css.photoCallBar} />}
                {hero.notice && <span>{hero.notice}</span>}
              </p>
              <div aria-hidden="true" className={css.photoRule} />
            </>
          )}
          <ul className={css.photoFacts}>
            {hero.facts.map((fact, i) => (
              <li key={i}>
                {fact.lines.map((line) => (
                  <span key={line.text} className={line.large ? css.photoFactLarge : css.photoFactSmall}>
                    {line.text}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 生成りの面に置くので、ボタンは本文と同じ焦げ茶 */}
      <div className="mx-auto w-full max-w-[520px] px-6 pt-6 pb-12 text-center">
        <CtaPair position="hero" tone="paper" />
        <CtaNotes notes={lp.cta.notes} className="mt-4" />
      </div>
    </section>
  );
}
