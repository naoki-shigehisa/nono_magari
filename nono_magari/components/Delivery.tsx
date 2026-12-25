import Image from "next/image";
import { Fragment } from "react";
import { catering } from "@/content/catering";
import { deliveries, delivery } from "@/content/delivery";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { Concept, VerticalCopy } from "./Concept";
import { DeliveryButtons, DeliveryDoors } from "./delivery/DeliveryCta";
import { Footer } from "./Footer";
import { Lines, PageTitle, Row, Rows, Section, SectionTitle } from "./Section";
import { SiteHeader } from "./SiteHeader";
import { photoSides, WorkEntry } from "./WorkEntry";

/** セクションどうしの間隔 */
const GAP = "pt-28 md:pt-44";
/** 補足の小さな文 */
const NOTE = "text-[13px] leading-[2.1] tracking-[0.04em] wrap-anywhere break-keep";

/**
 * お弁当のケータリング・デリバリーのページ本体（朝の配色）。
 * 文言とお届けの実績は content/delivery.ts、価格・条件・ご注文の流れ・フォームの URL は
 * content/catering.ts から引く（/catering の LP と同じ内容になるように）。
 */
export function Delivery() {
  const { hero, records, about, scenes, area, order, flow, faq, nono, cta } = delivery;
  const policy = catering.order.cancelPolicy;
  const [fees, changes] = policy.sections;
  const sides = photoSides(deliveries);

  return (
    <div className="overflow-x-clip bg-paper text-body [line-break:strict]">
      <SiteHeader current="delivery" />

      <main>
        {/*
          ファーストビュー。白い紙の上に弁当をひとつ置き、縦書きを添える。
          スマホでは上から「名前 → 弁当 → 見出しとボタン → 縦書き → 数字」の順。
          広い画面では、弁当の右に縦書き、その下に見出しとボタン・数字を並べる
          （見出しと数字が横に並ぶのは、十分に幅のある画面だけ）。
        */}
        <section className={`${SECTION_X} pt-16 md:pt-28`}>
          <div
            className={`fade-in ${CONTENT_WIDTH} mx-auto flex flex-col md:grid md:grid-cols-12 md:gap-x-10`}
          >
            <div className="md:col-span-12">
              <PageTitle as="p" label={hero.label} sub={hero.sub} />
            </div>

            {/* 切り抜きの弁当は、本文の幅より少しだけ外へ出して大きく見せる */}
            <figure className="-mx-3 mt-10 md:col-span-8 md:row-start-2 md:mx-0 md:mt-14 md:-ml-5">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                width={hero.image.width}
                height={hero.image.height}
                sizes="(min-width: 1200px) 750px, (min-width: 768px) 64vw, 100vw"
                preload
                className="h-auto w-full"
              />
            </figure>

            <div className="mt-10 md:col-span-12 md:row-start-3 md:mt-16 xl:col-span-7 xl:mt-20 xl:self-end">
              {/* 長い見出しが言葉の途中で折り返さないよう、かたまりごとに並べる。読点（、）の後ろでは行を変える */}
              <h1 className="font-mincho text-[clamp(1.125rem,5.6vw,1.3125rem)] leading-[1.8] font-medium tracking-[0.1em] text-ink md:text-[1.625rem]">
                {hero.heading.map((chunk) => (
                  <Fragment key={chunk}>
                    <span className="inline-block">{chunk}</span>
                    {chunk.endsWith("、") && <br />}
                  </Fragment>
                ))}
              </h1>
              <p className={`mt-4 ${NOTE}`}>
                <Lines lines={hero.lead} />
              </p>
              <DeliveryButtons className="mt-8" />
            </div>

            <VerticalCopy
              as="p"
              title={hero.title}
              lines={hero.lines}
              className="mt-14 self-end md:col-span-4 md:row-start-2 md:mt-14 md:self-start md:justify-self-end md:pt-3 lg:mr-10"
            />

            <dl className="mt-14 flex divide-x divide-line border-y border-line md:col-span-12 md:row-start-4 md:mt-14 xl:col-span-5 xl:row-start-3 xl:mt-20 xl:self-end">
              {hero.facts.map((fact) => (
                <div key={fact.label} className="flex-1 py-5 pl-4 first:pl-0 sm:pl-6">
                  <dt className="text-[11px] tracking-[0.2em] text-muted">{fact.label}</dt>
                  <dd className="mt-2 font-mincho text-[1.0625rem] leading-none tracking-[0.06em] whitespace-nowrap text-ink sm:text-[1.25rem]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* お届けの実績。Events と同じ組み方で並べる */}
        <section className={GAP}>
          <div className={SECTION_X}>
            <div className={`reveal ${CONTENT_WIDTH} mx-auto`}>
              <SectionTitle label={records.label} title={records.title} lines={records.lines} />
            </div>
          </div>
          {deliveries.map((work, i) => (
            <WorkEntry
              key={`${work.date}-${work.title}`}
              work={work}
              flip={sides[i]}
              heading="h3"
              className={i === 0 ? "pt-14 md:pt-20" : "pt-24 md:pt-36"}
            />
          ))}
        </section>

        <Section label={about.label} title={about.title} lines={about.lines} className={GAP}>
          <p className="font-mincho text-[0.9375rem] leading-[2.2] tracking-[0.06em] text-ink md:text-base">
            <Lines lines={catering.about.lines} />
          </p>
          <div className="mt-10">
            <Rows>
              <Row label={about.riceTitle}>
                {[catering.about.rice.base, ...catering.about.rice.options].join("・")}
                <span className={`block font-sans text-body ${NOTE}`}>{catering.about.rice.optionsNote}</span>
              </Row>
            </Rows>
          </div>
        </Section>

        {/* どんな場面のお弁当か。1 行ずつ、添える語は右に小さく（狭い画面では下に回る） */}
        <Section label={scenes.label} title={scenes.title} className={GAP}>
          <ul className="list-none border-b border-line pl-0">
            {scenes.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-6"
              >
                <span className="font-mincho text-base tracking-[0.08em] text-ink md:text-[1.0625rem]">{item.title}</span>
                {/* 下に回ったときも、ほかの行と同じく右に寄せる */}
                <span className="ml-auto text-[13px] tracking-[0.04em]">{item.note}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section label={area.label} title={area.title} className={GAP}>
          {/* 区の名前だけを大きく並べると、その区にしか届けないように見える。広い範囲を一文で先に言い、駅の例は区で分けずにその下へ並べる */}
          <p className="border-t border-line py-7 font-mincho text-[clamp(1.0625rem,5.2vw,1.25rem)] tracking-[0.14em] break-keep text-ink md:py-9 md:text-[1.375rem] lg:text-[1.75rem]">
            {area.statement}
          </p>
          <Rows>
            {area.stations.map((row) => (
              <Row key={row.label} label={row.label}>
                {/* 駅の名前の途中では折り返さない（「・」の後ろで折り返す） */}
                <span className="break-keep">{row.text}</span>
              </Row>
            ))}
          </Rows>
          <div className={`mt-8 space-y-3 ${NOTE}`}>
            {area.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </Section>

        <Section label={order.label} title={order.title} lines={order.lines} className={GAP}>
          <Rows>
            {catering.order.rows.map((row) => (
              <Row key={row.label} label={row.label}>
                <Lines lines={row.lines} />
              </Row>
            ))}
            <Row label={order.cancelLabel}>
              <Lines lines={fees.lines.map((line) => line.replace(/^・/, ""))} />
              <span className={`mt-1 block font-sans text-body ${NOTE}`}>{changes.lines[0]}</span>
            </Row>
          </Rows>
          <ul className={`mt-8 list-none space-y-2 pl-0 ${NOTE}`}>
            {catering.order.notes.items.map((item) => (
              <li key={item} className="grid grid-cols-[1em_1fr]">
                <span aria-hidden="true">・</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <DeliveryButtons className="mt-10" />
        </Section>

        <Section label={flow.label} title={flow.title} className={GAP}>
          <ol className="list-none border-b border-line pl-0">
            {catering.flow.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.25rem_1fr] items-baseline border-t border-line py-6">
                <span aria-hidden="true" className="font-mincho text-sm tracking-[0.1em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-mincho text-base tracking-[0.08em] text-ink md:text-[1.0625rem]">{step.title}</p>
                  {step.lines.length > 0 && (
                    <p className={`mt-2 ${NOTE}`}>
                      <Lines lines={step.lines} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section label={faq.label} title={faq.title} className={GAP}>
          <dl className="border-b border-line">
            {faq.items.map((item) => (
              <div key={item.q} className="border-t border-line py-6">
                <dt className="font-mincho text-base leading-[1.8] tracking-[0.06em] text-ink md:text-[1.0625rem]">
                  {item.q}
                </dt>
                <dd className={`mt-2 ${NOTE}`}>{item.a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* 野々の紹介。トップのコンセプトと同じ組み方で、写真は右に */}
        <div className="pt-8 md:pt-8">
          <Concept section={nono} flip />
        </div>
      </main>

      {/* ここから下は生成りの面。お見積もり・ご注文の入口を、罫で区切った行で並べる */}
      <div className="mt-28 bg-tint md:mt-44">
        <Section
          label={cta.label}
          title={cta.title}
          lines={cta.lines}
          reveal={false}
          className="pt-24 pb-24 md:pt-36 md:pb-36"
        >
          <DeliveryDoors />
        </Section>
      </div>
      <Footer current="delivery" />
    </div>
  );
}
