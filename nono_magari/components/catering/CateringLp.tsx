import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/content";
import { catering } from "@/content/catering";
import { Footer } from "@/components/Footer";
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

/**
 * ファーストビュー。広告のクリエイティブ（CR）と同じ順番・同じ文言で、
 * 見た目も CR に合わせて、木の天板に弁当を置いている。
 */
function Hero() {
  const { hero, heroImage } = catering;
  return (
    <section className={`${css.sunlit} pb-10`}>
      <CateringHeader />
      <div className={`${COLUMN} text-center`}>
        {/* 1 行目（9 文字）が狭い画面でも折り返さないよう、文字の大きさを画面の幅に合わせる */}
        <h1 className="mt-1 text-[clamp(1.375rem,7.2vw,1.75rem)] font-bold leading-[1.45] tracking-[0.2em] [text-indent:0.2em]">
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
        <p className="text-sm tracking-[0.2em] [text-indent:0.2em]">{hero.price.until}</p>
        <p className="mt-0.5 flex items-baseline justify-center gap-3 whitespace-nowrap">
          <span className="text-base tracking-[0.12em]">
            {hero.price.regularLabel}
            {hero.price.regular}
            {hero.price.unit}
          </span>
          <span aria-hidden="true">→</span>
          <span>
            <strong className="text-[clamp(2.25rem,11.3vw,2.75rem)] leading-none font-bold tracking-[0.08em]">
              {hero.price.campaign}
            </strong>
            <span className="text-lg">{hero.price.unit}</span>
          </span>
        </p>

        <ul className="mt-3 grid grid-cols-[1fr_0.8fr_1.15fr] divide-x divide-[#fbf7ea]/55">
          {hero.facts.map((fact, i) => (
            <li key={i} className="flex flex-col justify-center gap-0.5 px-1">
              {fact.lines.map((line) => (
                <span
                  key={line.text}
                  className={
                    "large" in line && line.large
                      ? "text-[1.0625rem] font-bold tracking-[0.12em] whitespace-nowrap"
                      : "text-[0.6875rem] tracking-[0.08em] whitespace-nowrap"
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
          <CtaNotes className="mt-4" />
        </div>
      </div>
    </section>
  );
}

/** お届けの実例。実際に届けたお弁当と包みの写真、その日のお品書き（縦書き） */
function Example() {
  const { example } = catering;
  const { menu } = example;
  return (
    <section className={`${COLUMN} pt-16 pb-14`}>
      <h2 className={css.heading}>{example.title}</h2>
      <p className="mt-7 text-center">
        <span className="block text-[0.8125rem] tracking-[0.24em] [text-indent:0.24em] opacity-75">
          {example.label}
        </span>
        <span className="mt-1 flex items-baseline justify-center gap-1.5">
          <strong className="text-[3.25rem] leading-none font-bold tracking-[0.04em] text-[#7a4219]">
            {example.people.number}
          </strong>
          <span className="text-lg tracking-[0.16em]">{example.people.unit}</span>
        </span>
      </p>

      {example.photos.map((photo, i) => (
        <figure key={photo.src} className={i === 0 ? "mt-8" : "mt-10"}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={PHOTO_SIZES}
            loading="lazy"
            className="w-full h-auto rounded-[3px] shadow-[0_12px_28px_-10px_rgba(61,42,26,0.45)]"
          />
          <figcaption className="mt-4 text-center text-[0.9375rem] leading-[2] tracking-[0.1em]">
            <Lines lines={photo.caption} />
          </figcaption>
        </figure>
      ))}

      <h3 className={`${css.subheading} mt-12`}>{menu.title}</h3>
      {/* 紙は文字の列より少し広げて、品数が多くても文字を大きく保つ */}
      <div className={`${css.menuPaper} -mx-3 mt-5`}>
        <ul className={css.menu} style={{ "--menu-lines": menu.items.length } as CSSProperties}>
          {menu.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-center text-xs tracking-[0.08em] opacity-75">
        <Chunks chunks={menu.note} />
      </p>
    </section>
  );
}

/** 木目の帯に置くボタン（実例のすぐ下）。写真を見た直後に、そのまま聞けるようにする */
function ExampleCta() {
  const { cta } = catering.example;
  return (
    <section className={`${css.band} py-11`}>
      <div className={`${COLUMN} text-center`}>
        <p className="text-[clamp(0.875rem,4.3vw,1.0625rem)] font-bold leading-[1.8] tracking-[0.12em] [text-indent:0.12em]">
          <Lines lines={cta.lines} />
        </p>
        <div className="mt-6">
          <CtaPair position="example" />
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
    <section className={`${COLUMN} py-16`}>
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

function Order() {
  const { order } = catering;
  const policy = order.cancelPolicy;
  return (
    <section className={`${COLUMN} py-16 border-t border-[#3d2a1a]/10`}>
      <h2 className={css.heading}>{order.title}</h2>
      <dl className="mt-8 text-[0.9375rem] leading-[1.9] tracking-[0.06em]">
        {order.rows.map((row) => (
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

/** 紙の色の面（本文）。木目の上に紙を敷いた見え方にする */
const PAPER = "bg-[#f6f1e6] text-[#3d2a1a]";

/** 弁当ケータリングの LP 本体（/catering） */
export function CateringLp() {
  const { hero } = catering;
  return (
    <>
      <main>
        <Hero />

        <div className={PAPER}>
          <Example />
        </div>

        <ExampleCta />

        <div className={PAPER}>
          <About />
          <Order />
          <Flow />
          <Nono />
        </div>

        <section className={`${css.band} py-14`}>
          <div className={`${COLUMN} text-center`}>
            <p className="text-xl font-bold leading-[1.7] tracking-[0.2em] [text-indent:0.2em]">
              <Lines lines={hero.heading} />
            </p>
            <div className="mt-8">
              <CtaPair position="bottom" />
              <CtaNotes className="mt-4" />
            </div>
          </div>
        </section>
      </main>

      {/* 固定ボタンに隠れないよう、スマホでは下に余白を足す */}
      <div className={`${PAPER} pb-20 sm:pb-0`}>
        <Footer showWorksLink={false} />
      </div>

      <StickyCta />
    </>
  );
}
