import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { site, type CateringLpContent } from "@/content";
import { catering } from "@/content/catering";
import { CateringHeader } from "./CateringHeader";
import { CtaNotes, CtaPair, OrderFormLink } from "./Cta";
import { StickyCta } from "./StickyCta";
import css from "./catering.module.css";

/** 1 カラムの幅。スマホ基準で、PC では中央に寄せる */
const COLUMN = "mx-auto w-full max-w-[520px] px-6";
/** 本文の写真の表示幅（COLUMN の内側いっぱい） */
const PHOTO_SIZES = "(min-width: 520px) 472px, calc(100vw - 48px)";

function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}

/** 文の途中で折り返さないよう、かたまりごとに改行できる場所を決めて並べる */
function Chunks({ chunks }: { chunks: readonly string[] }) {
  return (
    <>
      {chunks.map((chunk) => (
        <span key={chunk} className="inline-block">
          {chunk}
        </span>
      ))}
    </>
  );
}

type HeroContent = CateringLpContent["hero"];

/** いちばん長い行の文字数。見出しの文字の大きさを、この行が 1 行に収まるように決めるのに使う */
const longestLine = (lines: readonly string[]) => Math.max(...lines.map((line) => Array.from(line).length));

/** ファーストビューで大きく出す価格の数字 */
const PRICE = "text-[clamp(2.25rem,11.3vw,2.75rem)] leading-none font-bold tracking-[0.08em]";

/** ファーストビューの価格。期間限定の価格があれば「通常 → 期間限定」の形で、なければ通常の価格だけを大きく出す */
function HeroPrice({ price }: { price: NonNullable<HeroContent["price"]> }) {
  if (!price.campaign) {
    return (
      <p className="mt-0.5 flex items-baseline justify-center gap-3 whitespace-nowrap">
        <span className="text-base tracking-[0.12em]">{price.regularLabel}</span>
        <span>
          <strong className={PRICE}>{price.regular}</strong>
          <span className="text-lg">{price.unit}</span>
        </span>
      </p>
    );
  }
  return (
    <>
      <p className="text-sm tracking-[0.2em] [text-indent:0.2em]">{price.until}</p>
      <p className="mt-0.5 flex items-baseline justify-center gap-3 whitespace-nowrap">
        <span className="text-base tracking-[0.12em]">
          {price.regularLabel}
          {price.regular}
          {price.unit}
        </span>
        <span aria-hidden="true">→</span>
        <span>
          <strong className={PRICE}>{price.campaign}</strong>
          <span className="text-lg">{price.unit}</span>
        </span>
      </p>
    </>
  );
}

/**
 * ファーストビュー。広告のクリエイティブ（CR）と同じ順番・同じ文言で、
 * 見た目も CR に合わせて、木の天板に弁当を置いている。木目を使うのはここだけ。
 */
function Hero({ lp }: { lp: CateringLpContent }) {
  const { heroImage } = catering;
  const { hero } = lp;
  return (
    <section className={`${css.sunlit} pb-10`}>
      <CateringHeader />
      <div className={`${COLUMN} text-center`}>
        {/*
          狭い画面でも行の途中で折り返さないよう、文字の大きさを、画面の幅といちばん長い行の文字数から決める
          （catering.module.css の .heroHeading）
        */}
        <h1
          className={`${css.heroHeading} mt-1 font-bold leading-[1.45]`}
          style={{ "--heading-chars": longestLine(hero.heading) } as CSSProperties}
        >
          <Lines lines={hero.heading} />
        </h1>
        <p className="mt-2 text-[0.8125rem] leading-[1.8] tracking-[0.16em] [text-indent:0.16em]">
          <Lines lines={hero.lead} />
        </p>
      </div>

      {/* 弁当は文字の列より少し広く、画面の端近くまで大きく見せる */}
      <div className="mx-auto mt-4 w-full max-w-[540px] px-3">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          width={heroImage.width}
          height={heroImage.height}
          sizes="(min-width: 540px) 516px, calc(100vw - 24px)"
          preload
          className={`${css.bento} w-full h-auto`}
        />
      </div>

      <div className={`${COLUMN} mt-5 text-center`}>
        {/*
          弁当の下は、CR と同じ順番で、呼びかけ → ご予約の案内 → 価格 → 数字。どれも、書いてある LP でだけ出る。
          呼びかけは 1 行に収める（幅 320px の画面では、15 文字が入るように文字を少し小さくする）
        */}
        {hero.occasion && (
          <p className="text-[min(0.9375rem,4.5vw)] tracking-[0.2em] [text-indent:0.2em]">{hero.occasion}</p>
        )}
        {hero.notice && (
          <p className="mt-1 text-[clamp(1.125rem,5.8vw,1.375rem)] font-bold leading-[1.5] tracking-[0.24em] [text-indent:0.24em]">
            {hero.notice}
          </p>
        )}
        {hero.price && <HeroPrice price={hero.price} />}

        {/*
          数字の列。列の幅は中身に合わせて広がるので、真ん中の列の語が長い LP（「おひとり」）でも並ぶ。
          幅 355px より狭い画面では 3 列が入りきらないので、文字を画面の幅に合わせて少し小さくする
        */}
        <ul className="mt-3 grid grid-cols-[1fr_0.8fr_1.15fr] divide-x divide-[#fbf7ea]/55">
          {hero.facts.map((fact, i) => (
            <li key={i} className="flex flex-col justify-center gap-0.5 px-1">
              {fact.lines.map((line) => (
                <span
                  key={line.text}
                  className={
                    line.large
                      ? "text-[min(1.0625rem,4.8vw)] font-bold tracking-[0.12em] whitespace-nowrap"
                      : "text-[min(0.6875rem,3.1vw)] tracking-[0.08em] whitespace-nowrap"
                  }
                >
                  {line.text}
                </span>
              ))}
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <CtaPair position="hero" />
          <CtaNotes notes={lp.cta.notes} className="mt-4" />
        </div>
      </div>
    </section>
  );
}

/** 実例の写真。紙の面からわずかに浮いて見えるよう、下へ薄く影を落とす */
const PRINT_SHADOW = "shadow-[0_18px_32px_-18px_rgba(61,42,26,0.55)]";
/** 細い線の色（本文の文字色を薄くしたもの） */
const HAIRLINE = "bg-[#3d2a1a]/25";

/** 実例の日付。文の上に小さく置く */
const RECORD_DATE = "text-xs tracking-[0.2em] opacity-70";
/**
 * 実例の文。lead がやや大きい文、text がその下の小さい文。
 * lead は、幅 375px より狭い画面では文字を少し小さくして、13 文字の行が幅 320px でも 1 行に収まるようにする
 */
const RECORD_LEAD = "text-[clamp(1.0625rem,5.05vw,1.1875rem)] leading-[2] tracking-[0.14em]";
const RECORD_TEXT = "mt-2 text-[0.8125rem] leading-[2] tracking-[0.12em] opacity-80";

/**
 * お届け実績。
 * 売り込みの見せ方（大きな数字・太字の呼びかけ）はせず、写真を左右にずらして置き、
 * 見出し・写真に添える文・お品書きを縦書きにして、静かに見せる。
 * 写真のない回は、お品書きを白い紙に載せて、写真の代わりにする。
 */
function Example() {
  const { example } = catering;
  const { main, sub } = example.photos;
  const { menu, others, cta } = example;
  return (
    // 写真を画面の端まで寄せるので、左右の余白は中の要素ごとに付ける
    <section className="mx-auto w-full max-w-[520px] pt-16 pb-16">
      {/* 1 枚目は左端から。右の余白に見出しを縦書きで置く */}
      <div className="grid grid-cols-[1fr_22%] items-start">
        <div className="order-2 flex flex-col items-center gap-5 pt-1">
          <h2 className={css.verticalHeading}>{example.title}</h2>
          <span aria-hidden="true" className={`h-14 w-px ${HAIRLINE}`} />
        </div>
        <Image
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          sizes="(min-width: 520px) 406px, 78vw"
          loading="lazy"
          className={`order-1 w-full h-auto rounded-r-[2px] ${PRINT_SHADOW}`}
        />
      </div>

      <div className="mt-10 px-6">
        <p className={RECORD_DATE}>{example.date}</p>
        <p className={`mt-3 ${RECORD_LEAD}`}>
          <Lines lines={example.lead} />
        </p>
        <p className={RECORD_TEXT}>
          <Lines lines={example.text} />
        </p>
      </div>

      {/* 2 枚目は右端まで。左の余白に、添える文を縦書きで置く */}
      <figure className="mt-14 grid grid-cols-[28%_1fr] items-end">
        <figcaption
          className={`${css.vertical} justify-self-center text-[clamp(0.6875rem,3.3vw,0.8125rem)] leading-[2.1] tracking-[0.18em]`}
        >
          <Lines lines={sub.caption} />
        </figcaption>
        <Image
          src={sub.src}
          alt={sub.alt}
          width={sub.width}
          height={sub.height}
          sizes="(min-width: 520px) 374px, 72vw"
          loading="lazy"
          className={`w-full h-auto rounded-l-[2px] ${PRINT_SHADOW}`}
        />
      </figure>

      <div className="mt-16 px-6">
        <h3 className={`${css.label} flex items-center gap-4`}>
          {menu.title}
          <span aria-hidden="true" className={`h-px flex-1 ${HAIRLINE}`} />
        </h3>
        {/* 文字の列より少し広げて、品数が多くても文字を大きく保つ */}
        <div className={`${css.menuFrame} -mx-2 mt-7`}>
          <ul className={css.menu} style={{ "--menu-lines": menu.items.length } as CSSProperties}>
            {menu.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/*
        写真のない回。写真の代わりに、お品書きを白い紙に載せて置く（お弁当に掛けた紙と同じく、右に見出し、左へ品）。
        1 枚目の写真と同じく、紙は左端から置く
      */}
      {others.map((record) => (
        <div key={record.date} className="mt-20">
          <div className="px-6">
            <p className={RECORD_DATE}>{record.date}</p>
            <p className={`mt-3 ${RECORD_LEAD}`}>
              <Lines lines={record.lead} />
            </p>
            <p className={RECORD_TEXT}>
              <Lines lines={record.text} />
            </p>
          </div>
          <div className={`${css.paper} mt-9 mr-6 rounded-r-[2px] ${PRINT_SHADOW}`}>
            <h3 className={css.paperHeading}>{record.menu.title}</h3>
            <div className={css.paperMenuFrame}>
              <ul className={css.menu} style={{ "--menu-lines": record.menu.items.length } as CSSProperties}>
                {record.menu.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-12 px-6">
        <p className="border-t border-[#3d2a1a]/25 pt-4 text-right text-xs tracking-[0.1em] opacity-75">
          <Chunks chunks={example.menuNote} />
        </p>
      </div>

      {/* 写真を見た流れで、そのまま聞けるようにする。ここも呼びかけは控えめに */}
      <div className="mt-16 px-6 text-center">
        <p className="text-[0.9375rem] leading-[2] tracking-[0.12em] [text-indent:0.12em]">
          <Lines lines={cta.lines} />
        </p>
        <div className="mt-6">
          <CtaPair position="example" tone="paper" />
        </div>
        <p className="mt-4 text-[0.6875rem] leading-[1.7] tracking-[0.04em]">
          <Chunks chunks={cta.note} />
        </p>
      </div>
    </section>
  );
}

function About() {
  const { about } = catering;
  return (
    <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10`}>
      <h2 className={css.heading}>{about.title}</h2>
      <p className="mt-8 text-[0.9375rem] leading-[2.1] tracking-[0.08em] text-center">
        <Lines lines={about.lines} />
      </p>

      <h3 className={`${css.subheading} mt-12`}>{about.rice.title}</h3>
      <ul className="mt-5 text-[0.9375rem] leading-[2.1] tracking-[0.08em] text-center">
        <li>{about.rice.base}</li>
        {about.rice.options.map((option) => (
          <li key={option}>{option}</li>
        ))}
      </ul>
      <p className="mt-2 text-xs tracking-[0.08em] text-center opacity-80">
        {about.rice.optionsNote}
      </p>
    </section>
  );
}

/** 表（価格・ご注文数など）だけは LP ごとに持つ（期間限定の価格を出す LP と、出さない LP がある） */
function Order({ lp }: { lp: CateringLpContent }) {
  const { order } = catering;
  const policy = order.cancelPolicy;
  return (
    <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10`}>
      <h2 className={css.heading}>{order.title}</h2>
      <dl className="mt-8 text-[0.9375rem] leading-[1.9] tracking-[0.06em]">
        {lp.order.rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[6.5em_1fr] gap-3 py-4 border-b border-[#3d2a1a]/10">
            <dt className="opacity-70">{row.label}</dt>
            <dd>
              <Lines lines={row.lines} />
            </dd>
          </div>
        ))}
      </dl>

      <h3 className={`${css.subheading} mt-12`}>{order.notes.title}</h3>
      <ul className="mt-5 space-y-2 text-[0.8125rem] leading-[1.9] tracking-[0.04em]">
        {order.notes.items.map((item) => (
          <li key={item} className="grid grid-cols-[1em_1fr]">
            <span aria-hidden="true">・</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <details className="mt-8 border-y border-[#3d2a1a]/10">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 py-3 text-[0.9375rem] tracking-[0.08em]">
          {policy.title}
          <span aria-hidden="true" className="text-xs opacity-60">
            ▼
          </span>
        </summary>
        <div className="pb-6 text-[0.8125rem] leading-[1.9] tracking-[0.04em]">
          {policy.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {policy.sections.map((section) => (
            <Fragment key={section.title}>
              <h4 className="mt-5 font-bold">{section.title}</h4>
              {section.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </Fragment>
          ))}
          {policy.outro.map((line) => (
            <p key={line} className="mt-5">
              {line}
            </p>
          ))}
        </div>
      </details>

      <OrderFormLink position="order" className="mt-8 text-[0.8125rem] leading-[1.9] tracking-[0.04em]" />
    </section>
  );
}

function Flow() {
  const { flow } = catering;
  return (
    <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10`}>
      <h2 className={css.heading}>{flow.title}</h2>
      <ol className="mt-8 space-y-6">
        {flow.steps.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr] items-baseline">
            <span aria-hidden="true" className="text-xl text-[#5f7a3a]">
              {i + 1}
            </span>
            <div>
              <p className="text-[0.9375rem] tracking-[0.08em]">{step.title}</p>
              {step.lines.length > 0 && (
                <p className="mt-1 text-[0.8125rem] leading-[1.9] tracking-[0.04em] opacity-80">
                  <Lines lines={step.lines} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Nono() {
  const { nono } = catering;
  return (
    <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10 text-center`}>
      <h2 className={css.heading}>{nono.title}</h2>
      <Image
        src={nono.image.src}
        alt={nono.image.alt}
        width={nono.image.width}
        height={nono.image.height}
        sizes={PHOTO_SIZES}
        loading="lazy"
        className="mt-8 w-full aspect-[4/3] object-cover rounded-[3px]"
      />
      <p className="mt-8 text-[0.9375rem] leading-[2.1] tracking-[0.08em]">
        <Lines lines={nono.lines} />
      </p>
      <p className="mt-4">
        <a
          href={site.instagram.url}
          rel="noopener noreferrer"
          aria-label={`Instagram ${site.instagram.handle}`}
          className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] tracking-[0.08em] underline underline-offset-4 decoration-current/40 hover:opacity-80"
        >
          Instagram {site.instagram.handle}
        </a>
      </p>
    </section>
  );
}

/** 生成りの面（本文） */
const PAPER = "bg-[#f6f1e6] text-[#3d2a1a]";

/**
 * 弁当ケータリングの LP 本体。/catering と、広告ごとの LP（/lp 以下）で同じものを使い、
 * LP ごとに変わるところ（content/catering.ts）だけを lp で受け取る
 */
export function CateringLp({ lp }: { lp: CateringLpContent }) {
  const { hero } = lp;
  return (
    <>
      <main>
        <Hero lp={lp} />

        {/* 木目はファーストビューだけ。ここから下は生成りの面で続ける */}
        <div className={PAPER}>
          <Example />
          <About />
          <Order lp={lp} />
          <Flow />
          <Nono />

          <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10 text-center`}>
            {hero.occasion && (
              <p className="mb-5 text-[0.8125rem] tracking-[0.2em] [text-indent:0.2em] opacity-80">
                {hero.occasion}
              </p>
            )}
            <p className="text-xl leading-[1.8] tracking-[0.2em] [text-indent:0.2em]">
              <Lines lines={hero.heading} />
            </p>
            <div className="mt-8">
              <CtaPair position="bottom" tone="paper" />
              <CtaNotes notes={lp.cta.notes} className="mt-4" />
            </div>
          </section>
        </div>
      </main>

      {/* 固定ボタンに隠れないよう、スマホでは下に余白を足す */}
      <div className={`${PAPER} pb-20 sm:pb-0`}>
        {/* トップや /events・/delivery のフッターとは見た目が別なので、この LP の中に持つ */}
        <footer className="px-6 sm:px-10 py-10 border-t border-black/10 dark:border-white/10 text-center text-xs sm:text-sm">
          <p>
            Copyright © {site.copyrightYear} {site.name}
          </p>
        </footer>
      </div>

      <StickyCta />
    </>
  );
}
