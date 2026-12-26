import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { site, type CateringLpContent } from "@/content";
import { catering } from "@/content/catering";
import { CtaNotes, CtaPair } from "./Cta";
import css from "./catering.module.css";

/** 見出しのいちばん長い行の文字数。この行が写真の幅に収まるように、文字の大きさを決めるのに使う */
const longestLine = (lines: readonly string[]) => Math.max(...lines.map((line) => Array.from(line).length));

/** 行の終わりに来ると、後ろ半分が空きになる字（全角の句読点・閉じかっこ） */
const TRAILING_PUNCTUATION = /[、。，．」』）]$/;

/**
 * 1 要素 = 1 行。行の途中では折り返さない（.photoCopy が nowrap にしている）。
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
 * ロゴ。広告と同じく、店名・細い罫・ローマ字を重ねて、写真の上に置く。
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

/** 数字の列の文字。大きい行（数字）と、小さい行（添える語） */
const FACT_LARGE = "text-[min(1.125rem,4.8vw)] font-bold tracking-[0.1em] whitespace-nowrap";
const FACT_SMALL = "text-[min(0.75rem,3.1vw)] tracking-[0.06em] whitespace-nowrap opacity-85";

/**
 * ファーストビュー（写真の広告の LP。look: "photo"）。
 * 広告と同じ写真・同じ言葉・同じ並びで始めて、広告を押した先で同じものが続いて見えるようにする。
 * 文字の置き方は、ページとして読みやすいように組み直してある（catering.module.css の .photoFrame から下）。
 * - 写真の上: ロゴ・見出し・リード（写真の上のほうを、ぼかして白くかすませた上に置く）
 * - 写真の下の端: 呼びかけ ｜ ご予約の案内
 * - 写真のすぐ下（生成りの面）: 数字の列・ボタン。広告の最後の行（ご予約・お問い合わせは
 *   Instagram の DM または HP にて）の代わりに、ボタンを置いている
 */
/**
 * ファーストビューの写真を読み込む大きさ。
 * 写真の LP では、「お届け実績」の 1 枚目（同じ写真）も、この大きさで読み込む。そろえておくと、ブラウザが
 * ファーストビューで読んだのと同じ画像を使うので、同じ写真を 2 回ダウンロードしない
 */
export const PHOTO_HERO_SIZES = "(min-width: 520px) 520px, 100vw";

export function PhotoHero({ lp }: { lp: CateringLpContent }) {
  const photo = catering.photoHeroImage;
  const { hero } = lp;
  const image = {
    src: photo.src,
    width: photo.width,
    height: photo.height,
    sizes: PHOTO_HERO_SIZES,
    className: css.photoImage,
  };
  return (
    <section>
      <div className={css.photoFrame}>
        <Image {...image} alt={photo.alt} preload />
        {/* かすみ用に、同じ写真をもう 1 枚重ねる（同じ画像なので、読み込みは 1 回で済む） */}
        <div aria-hidden="true" className={css.photoHaze}>
          <Image {...image} alt="" loading="eager" />
        </div>

        <div className={css.photoCopy}>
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

        {(hero.occasion || hero.notice) && (
          <p className={css.photoNotice}>
            {hero.occasion && <span>{hero.occasion}</span>}
            {hero.occasion && hero.notice && <span aria-hidden="true" className={css.photoNoticeBar} />}
            {hero.notice && <strong className="font-bold">{hero.notice}</strong>}
          </p>
        )}
      </div>

      <div className="mx-auto w-full max-w-[520px] px-6 pt-5 pb-12 text-center">
        {/* 数字の列。木の天板の LP と同じ 3 列で、生成りの面に焦げ茶の文字で置く */}
        <ul className="grid grid-cols-[1fr_0.8fr_1.15fr] divide-x divide-[#3d2a1a]/30">
          {hero.facts.map((fact, i) => (
            <li key={i} className="flex flex-col justify-center gap-0.5 px-1">
              {fact.lines.map((line) => (
                <span key={line.text} className={line.large ? FACT_LARGE : FACT_SMALL}>
                  {line.text}
                </span>
              ))}
            </li>
          ))}
        </ul>

        {/* 生成りの面に置くので、ボタンは本文と同じ焦げ茶 */}
        <div className="mt-5">
          <CtaPair position="hero" tone="paper" />
          <CtaNotes notes={lp.cta.notes} className="mt-4" />
        </div>
      </div>
    </section>
  );
}
