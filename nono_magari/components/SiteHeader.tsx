import Link from "next/link";
import { site } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { LogoMark } from "./LogoMark";

type Props = {
  /** いま開いているページ。下線を引いて示す */
  current: "events" | "delivery";
};

const LINKS = [
  { page: "events", href: "/events", label: "Events", side: "justify-self-start" },
  { page: "delivery", href: "/delivery", label: "Delivery", side: "justify-self-end" },
] as const;

/**
 * トップ以外のページの頭に置くヘッダー。
 * トップのヒーローと同じく、ロゴを真ん中に。その左右に、ページの名前を 1 つずつ置く。
 */
export function SiteHeader({ current }: Props) {
  const [left, right] = LINKS;
  const link = (item: (typeof LINKS)[number]) => {
    const active = item.page === current;
    return (
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`${item.side} -my-3 py-3 font-mincho text-sm tracking-[0.14em] text-ink transition-opacity duration-300 hover:opacity-60`}
      >
        <span className={`border-b pb-1.5 ${active ? "border-ink" : "border-transparent"}`}>{item.label}</span>
      </Link>
    );
  };

  return (
    <header className={`${SECTION_X} pt-8 md:pt-12`}>
      <nav aria-label="メイン" className={`${CONTENT_WIDTH} mx-auto grid grid-cols-[1fr_auto_1fr] items-center`}>
        {link(left)}
        <Link
          href="/"
          aria-label={`${site.name} トップへ`}
          className="text-[20px] transition-opacity duration-300 hover:opacity-60 md:text-[24px]"
        >
          <LogoMark />
        </Link>
        {link(right)}
      </nav>
    </header>
  );
}
