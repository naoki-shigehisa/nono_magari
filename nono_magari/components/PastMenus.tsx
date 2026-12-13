"use client";
import Image from "next/image";
import { useState } from "react";
import type { PastMenu } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { MenuHeading, MenuList } from "./MenuList";

type Props = {
  menus: PastMenu[];
};

type YearGroup = { year: string; items: { label: string; index: number }[] };

/**
 * 日付を年ごとにまとめ、新しい順に並べる。
 * content/ では古い順に書いてあるので、ここで逆にする。年は見出しに出すので、日付からは外す。
 */
function groupByYear(menus: PastMenu[]): YearGroup[] {
  const groups: YearGroup[] = [];
  for (let index = menus.length - 1; index >= 0; index--) {
    const { date } = menus[index];
    const year = date.slice(0, 4);
    const last = groups[groups.length - 1];
    const item = { label: date.slice(5), index };
    if (last?.year === year) last.items.push(item);
    else groups.push({ year, items: [item] });
  }
  return groups;
}

/**
 * 過去メニュー。日付の一覧から 1 回分を選んで、お品書きのように見せる。
 * 広い画面では日付を左に縦に並べ、スマホでは横に流す（新しい回が左）。
 */
export function PastMenus({ menus }: Props) {
  // 最新の回を初期表示
  const [index, setIndex] = useState(menus.length - 1);
  const menu = menus[Math.min(index, menus.length - 1)];

  if (!menu) return null;

  const portrait = !!menu.image && menu.image.height > menu.image.width;

  const lists = menu.sake ? (
    // 夜: 肴と日本酒を 2 列に。縦長の写真が隣にあるときは幅が足りないので縦に積む
    <div className={`grid grid-cols-1 gap-x-12 gap-y-12 ${portrait ? "" : "sm:grid-cols-2"}`}>
      <div>
        <MenuHeading>おしながき</MenuHeading>
        <div className="mt-5">
          <MenuList groups={menu.food} variant="sub" />
        </div>
      </div>
      <div>
        <MenuHeading>日本酒</MenuHeading>
        <div className="mt-5">
          <MenuList groups={[{ items: menu.sake }]} />
        </div>
      </div>
    </div>
  ) : (
    <MenuList groups={menu.food} columns={!portrait} />
  );

  return (
    <section className={`${SECTION_X} pt-28 pb-24 md:pt-44 md:pb-36`}>
      <div className={`${CONTENT_WIDTH} mx-auto lg:grid lg:grid-cols-12 lg:gap-x-10`}>
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-10">
            <h2 className="font-mincho text-2xl tracking-[0.06em] text-ink">Past Menus</h2>

            <nav
              aria-label="過去メニューの日付"
              // 右端は薄く消えるので、最後の日付がそこに掛からないよう右の余白を広めに取る
              className="rail -mx-6 mt-5 flex gap-x-7 overflow-x-auto pr-14 pl-6 sm:-mx-10 sm:pl-10 lg:mx-0 lg:mt-10 lg:block lg:overflow-visible lg:mask-none lg:px-0"
            >
              {groupByYear(menus).map(({ year, items }) => (
                <div key={year} className="flex shrink-0 items-baseline gap-x-5 lg:mb-7 lg:block">
                  <div className="text-[11px] tracking-[0.2em] text-muted">{year}</div>
                  <ul className="flex list-none gap-x-5 pl-0 lg:mt-1.5 lg:block">
                    {items.map((item) => {
                      const selected = item.index === index;
                      return (
                        <li key={item.index}>
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={(e) => {
                              setIndex(item.index);
                              // 横に流れる列の端で選んだ日付を、見える位置まで寄せる
                              e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
                            }}
                            // 選択中の印: スマホでは下線、広い画面では日付の前に短い線
                            className={`flex items-center border-b py-2 font-mincho text-[0.9375rem] tracking-[0.08em] whitespace-nowrap transition-colors duration-300 before:h-px before:bg-ink before:transition-all before:duration-300 focus:outline-none focus-visible:text-ink focus-visible:underline focus-visible:underline-offset-4 lg:border-b-0 lg:py-1.5 ${
                              selected
                                ? "border-ink text-ink lg:before:mr-3 lg:before:w-5"
                                : "border-transparent text-muted before:w-0 hover:text-ink"
                            }`}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* 選択中の回。key で回を替えるたびにふわっと出し直す */}
        <article key={menu.date} className="fade-in mt-10 lg:col-span-9 lg:mt-0">
          <header className="flex items-baseline justify-between gap-6 border-b border-line pb-5">
            <h3 className="font-mincho text-[1.75rem] leading-none tracking-[0.04em] text-ink md:text-[2.25rem]">
              {menu.date}
            </h3>
            {menu.label && <p className="text-[11px] tracking-[0.25em] text-muted">{menu.label}</p>}
          </header>

          {/* 写真は切り抜かない。縦長なら品書きの左に、横長なら品書きの上に置く */}
          <div className={`mt-8 md:mt-10 ${portrait ? "md:grid md:grid-cols-2 md:items-start md:gap-x-12" : ""}`}>
            {menu.image && (
              <figure className={`mb-10 ${portrait ? "md:sticky md:top-10 md:mb-0" : "md:mb-12 md:w-[78%]"}`}>
                <Image
                  src={menu.image.src}
                  alt={menu.image.alt}
                  width={menu.image.width}
                  height={menu.image.height}
                  sizes={portrait ? "(min-width: 768px) 380px, 100vw" : "(min-width: 768px) 640px, 100vw"}
                  className="h-auto w-full"
                />
              </figure>
            )}
            {lists}
          </div>
        </article>
      </div>
    </section>
  );
}
