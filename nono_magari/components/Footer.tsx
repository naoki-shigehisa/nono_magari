import Link from "next/link";
import { site } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { Arrow } from "./Arrow";
import { LogoMark } from "./LogoMark";

type Page = "home" | "events" | "delivery";

type Props = {
  /** いま開いているページ。フッターの一覧からは外す */
  current: Page;
};

/** フッターに並べるページ。label は欧文の名前、note はその横に添える日本語の説明 */
const LINKS: { page: Page; href: string; label: string; note: string }[] = [
  { page: "home", href: "/", label: "Top", note: "朝ごはんと、酒場" },
  { page: "events", href: "/events", label: "Events", note: "出店・イベントの記録" },
  { page: "delivery", href: "/delivery", label: "Delivery", note: "お弁当のケータリング・デリバリー" },
];

/**
 * サイト共通のフッター（トップ / Events / Delivery）。
 * 店舗情報と同じ割り方で、左に名前（ロゴ）、右に罫で区切った行を並べる。行はほかのページへのリンク。
 */
export function Footer({ current }: Props) {
  return (
    <footer className={`${SECTION_X} bg-tint`}>
      <div className={`${CONTENT_WIDTH} mx-auto border-t border-line pt-10 pb-8 md:pt-12 md:pb-10`}>
        <div className="md:grid md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5 md:pt-3">
            <Link
              href="/"
              aria-label={`${site.name} トップへ`}
              className="inline-block text-[18px] transition-opacity duration-300 hover:opacity-60"
            >
              <LogoMark />
            </Link>
          </div>

          <nav aria-label="フッター" className="mt-8 md:col-span-7 md:mt-0">
            <ul className="list-none divide-y divide-line pl-0">
              {LINKS.filter((item) => item.page !== current).map((item) => (
                <li key={item.page}>
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-x-5 py-5 text-ink md:gap-x-8"
                  >
                    <span className="w-[5.25em] shrink-0 font-mincho text-base tracking-[0.14em]">{item.label}</span>{" "}
                    <span className="flex-1 text-xs leading-[1.8] tracking-[0.08em] text-body">{item.note}</span>
                    <Arrow className="self-center text-muted transition-[translate,color] duration-300 group-hover:translate-x-1.5 group-hover:text-ink group-focus-visible:translate-x-1.5 group-focus-visible:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 text-right text-xs tracking-[0.08em] text-muted md:mt-16">
          Copyright © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
