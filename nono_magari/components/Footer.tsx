import Link from "next/link";
import { site } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";

type Props = {
  /** 実績ページへのリンクを出すか（実績ページ自身では出さない） */
  showWorksLink?: boolean;
};

export function Footer({ showWorksLink = true }: Props) {
  return (
    <footer className={`${SECTION_X} bg-tint`}>
      <div
        className={`${CONTENT_WIDTH} mx-auto flex items-center justify-between gap-6 border-t border-line py-8 text-xs tracking-[0.08em] text-muted`}
      >
        {showWorksLink ? (
          <nav aria-label="フッター">
            <Link
              href="/works"
              className="-my-2 inline-block py-2 font-mincho text-sm tracking-[0.14em] text-ink transition-opacity duration-300 hover:opacity-60"
            >
              Works
            </Link>
          </nav>
        ) : (
          <span />
        )}
        <p>
          Copyright © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
