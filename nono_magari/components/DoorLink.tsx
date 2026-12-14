import type { MouseEventHandler } from "react";
import { Arrow } from "./Arrow";

type Props = {
  href: string;
  title: string;
  /** 題の下に小さく添える文 */
  note?: string;
  /** 外のサイトへ出るリンク。別タブで開き、矢印が斜め上を向く */
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * 罫で区切った 1 行ぶんの大きなリンク（お見積もり・ご注文・ご相談の入口）。
 * ボタンの代わりに、行そのものを押せるようにしている。並べるときは <ul className={DOOR_LIST}> に入れる。
 */
export function DoorLink({ href, title, note, external = false, onClick }: Props) {
  return (
    // /catering 以下へ進む行もあるので、ふつうのリンクで読み込み直す（あちらは読み込み時にタグがページ表示を送る）
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-x-4 border-t border-line py-7 text-ink md:py-9"
    >
      <span>
        {/* いちばん長い題（16 文字）が、幅 360px の画面でも 1 行に収まる大きさ */}
        <span className="block font-mincho text-[clamp(0.9375rem,4.1vw,1.1875rem)] leading-[1.6] tracking-[0.06em] wrap-anywhere break-keep md:text-[1.5rem] md:tracking-[0.1em]">
          {title}
        </span>
        {note && (
          <span className="mt-2 block text-xs leading-[1.9] tracking-[0.04em] wrap-anywhere break-keep text-body">
            {note}
          </span>
        )}
      </span>
      <Arrow
        external={external}
        className="text-muted transition-[translate,color] duration-300 group-hover:translate-x-1.5 group-hover:text-ink group-focus-visible:translate-x-1.5 group-focus-visible:text-ink"
      />
    </a>
  );
}

/** DoorLink を並べるリスト。最後の行の下にも罫を引く */
export const DOOR_LIST = "list-none border-b border-line pl-0";
