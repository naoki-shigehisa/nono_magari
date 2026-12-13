import Image from "next/image";
import Link from "next/link";
import { site, works, type Work } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { Footer } from "./Footer";
import { InstagramCta } from "./InstagramCta";
import { MenuHeading, splitNote } from "./MenuList";

/** 実績ページ本体（朝の配色）。中身は content/works.ts から引く */
export function Works() {
  return (
    <div className="bg-paper text-body [line-break:strict]">
      {/* トップのヒーローを低くしたもの。ロゴからトップへ戻れる */}
      <header className="relative h-[32vh] w-full sm:h-[40vh]">
        <Link
          href="/"
          aria-label={`${site.name} トップへ`}
          className="absolute inset-0 transition-opacity duration-300 hover:opacity-70"
        >
          <Image src="/nono_logo.png" alt={`${site.name} ロゴ`} fill preload className="object-contain" />
        </Link>
      </header>

      <main className={`${SECTION_X} pt-12 pb-24 md:pt-20 md:pb-36`}>
        <div className={`${CONTENT_WIDTH} mx-auto`}>
          <div className="md:grid md:grid-cols-12 md:items-end md:gap-x-10">
            <h1 className="font-mincho text-[2rem] leading-none tracking-[0.06em] text-ink md:col-span-5 md:text-[2.75rem]">
              Works
            </h1>
            <p className="mt-6 text-[13px] leading-[2.1] tracking-[0.04em] wrap-anywhere break-keep md:col-span-7 md:mt-0">
              お店の外で、野々の味をお届けした記録です。
              <br />
              イベント出店やケータリングのご相談は Instagram の DM からどうぞ。
            </p>
          </div>

          <div className="mt-14 md:mt-20">
            {works.map((work) => (
              <WorkEntry key={`${work.date}-${work.title}`} work={work} />
            ))}
          </div>

          <p className="mt-20 border-t border-line pt-8 md:mt-28">
            <Link
              href="/"
              className="font-mincho text-sm tracking-[0.1em] text-ink transition-opacity duration-300 hover:opacity-60"
            >
              ← トップへ戻る
            </Link>
          </p>
        </div>
      </main>

      <div className="bg-tint">
        <InstagramCta />
      </div>
      <Footer showWorksLink={false} />
    </div>
  );
}

/** 実績 1 件。写真（1 枚目）を左に大きく、右に概要・数字・メニューを並べ、2 枚目以降は下に全幅で置く */
function WorkEntry({ work }: { work: Work }) {
  const [main, ...rest] = work.images;
  return (
    <article className="border-t border-line pt-6 pb-16 last:pb-0 md:pb-28">
      <p className="flex items-baseline gap-5 text-[11px] tracking-[0.25em] text-muted">
        <span className="font-mincho text-sm tracking-[0.1em] text-ink">{work.date}</span>
        {work.label && <span>{work.label}</span>}
      </p>

      <div className={`mt-8 md:mt-12 ${main ? "md:grid md:grid-cols-12 md:gap-x-10" : ""}`}>
        {main && (
          <figure className="mb-10 md:col-span-5 md:mb-0">
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              sizes="(min-width: 1120px) 440px, (min-width: 768px) 40vw, 100vw"
              className="h-auto w-full"
            />
          </figure>
        )}

        <div className="md:col-span-7 md:pl-4">
          <h2 className="font-mincho text-[1.625rem] leading-[1.5] font-medium tracking-[0.1em] text-ink md:text-[2rem]">
            {work.title}
          </h2>
          <p className="mt-2 text-xs tracking-[0.14em] text-muted">{work.place}</p>

          <p className="mt-8 font-mincho text-[0.9375rem] leading-[2.1] tracking-[0.06em] wrap-anywhere break-keep">
            {work.description.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>

          {work.stats && (
            <dl className="mt-10 flex divide-x divide-line border-y border-line">
              {work.stats.map((s) => (
                <div key={s.label} className="flex-1 py-6 pl-6 first:pl-0">
                  <dt className="text-[11px] tracking-[0.2em] text-muted">{s.label}</dt>
                  <dd className="mt-2 font-mincho text-[1.75rem] leading-none tracking-[0.06em] text-ink md:text-[2rem]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {work.menu && (
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-2">
              {work.menu.map((group, i) => (
                <div key={group.title ?? i}>
                  {group.title && <MenuHeading>{group.title}</MenuHeading>}
                  <ul className="mt-4 list-none space-y-2.5 pl-0 font-mincho text-[0.9375rem] leading-[1.7] tracking-[0.04em]">
                    {group.items.map((item) => {
                      // 銘柄などの（…）は、値段の行の下に小さく添える
                      const [name, note] = splitNote(item.name);
                      return (
                        <li key={item.name}>
                          <div className="flex items-baseline gap-3">
                            <span>{name}</span>
                            {/* 品名と値段をつなぐ点線 */}
                            <span
                              aria-hidden="true"
                              className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-line"
                            />
                            {item.price && <span className="shrink-0 text-ink tabular-nums">{item.price}</span>}
                          </div>
                          {note && <p className="mt-0.5 text-[0.8125rem] text-muted">{note}</p>}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {work.link && (
            <p className="mt-10 text-[13px] tracking-[0.04em]">
              <a
                href={work.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-line pb-0.5 text-ink transition-colors duration-300 hover:border-ink"
              >
                {work.link.label}
              </a>
            </p>
          )}
        </div>
      </div>

      {rest.map((img) => (
        // スマホでは左右の余白をなくして、少しでも大きく見せる
        <figure key={img.src} className="-mx-6 mt-14 sm:mx-0 md:mt-24">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1120px) 1040px, 100vw"
            className="h-auto w-full"
          />
        </figure>
      ))}
    </article>
  );
}
