"use client";
import type { MouseEvent, ReactNode } from "react";
import type { CateringLpContent } from "@/content";
import { catering } from "@/content/catering";
import { rememberFormPosition, track, type ContactMethod, type CtaPosition } from "@/lib/analytics";

/** 押しやすい高さ（44px 以上）を確保した共通の形 */
const BASE =
  "inline-flex items-center justify-center gap-1.5 min-h-[3.25rem] px-2 min-[360px]:px-3 rounded-full tracking-[0.04em] min-[360px]:tracking-[0.08em] whitespace-nowrap [text-shadow:none] transition-opacity hover:opacity-85 active:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

/**
 * ボタンを置く面。wood: 木目や焦げ茶の上（ファーストビュー・固定ボタン・フォームのページ）、
 * paper: 生成りの面の上（本文）。面に合わせて、色を反転させる。
 */
export type CtaTone = "wood" | "paper";

/** キーボードで選んだときの枠。生成りの面では、塗りのボタンの文字色（生成り）だと見えないので焦げ茶にする */
const FOCUS_RING: Record<CtaTone, string> = {
  wood: "focus-visible:ring-current",
  paper: "focus-visible:ring-[#5a2f12] focus-visible:ring-offset-[#f6f1e6]",
};

/** 塗りのボタン（主）。面から浮いて見えるよう、下に影を落とす */
const FILLED: Record<CtaTone, string> = {
  wood: "bg-[#fbf7ea] text-[#4a2810] shadow-[0_8px_18px_-6px_rgba(38,14,2,0.6)]",
  paper: "bg-[#5a2f12] text-[#fbf7ea] shadow-[0_8px_18px_-8px_rgba(61,42,26,0.55)]",
};
const FILLED_TEXT = "text-[clamp(0.8125rem,3.9vw,0.9375rem)] font-bold";

/** 細線の角丸（CR のボタンと同じ形）。木目の上では、木目が透けすぎないよう薄く色を敷く */
const OUTLINE: Record<CtaTone, string> = {
  wood: "border border-current bg-[#3a1804]/20",
  paper: "border border-[#5a2f12]/70 text-[#5a2f12]",
};
const OUTLINE_TEXT = "text-[clamp(0.8125rem,3.7vw,0.875rem)]";

/** 外部リンクへ移る前に、イベントの送信を待つ時間（ミリ秒） */
const NAVIGATE_DELAY_MS = 150;

/** CR のボタンに付いている紙飛行機 */
function PaperPlane() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="shrink-0"
    >
      <path d="M21 4 3 10.2l7.6 2.6L13.4 20 21 4Z" />
      <path d="M10.6 12.8 21 4" />
    </svg>
  );
}

/**
 * 外部リンク（DM、フォームへの直接リンク）用のクリック処理。
 * イベントを送ってから移動する。新しく送ったときだけ少し待ち、送信済みならすぐ移動する。
 */
function trackThenNavigate(method: ContactMethod, position: CtaPosition) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    const sent = track("contact_start", { method, position });
    // 別タブで開く操作（Ctrl / Cmd + クリックなど）はブラウザに任せる
    if (!sent || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const href = e.currentTarget.href;
    e.preventDefault();
    window.setTimeout(() => {
      window.location.href = href;
    }, NAVIGATE_DELAY_MS);
  };
}

type CtaProps = {
  position: CtaPosition;
  /** ボタンを置く面。省略すると wood */
  tone?: CtaTone;
  className?: string;
  children?: ReactNode;
};

/** 「フォームでお見積り」。計測は /catering/apply を開いたときに行う */
export function FormCta({ position, tone = "wood", className = "", children }: CtaProps) {
  return (
    // タグが読み込み時にページ表示を送るので、ページ間はふつうのリンクで読み込み直す
    <a
      href={catering.paths.apply}
      onClick={() => rememberFormPosition(position)}
      className={`${BASE} ${FOCUS_RING[tone]} ${FILLED[tone]} ${FILLED_TEXT} ${className}`}
    >
      {children ?? catering.cta.form}
    </a>
  );
}

/** 「DMで相談」。Instagram の DM を直接開く */
export function DmCta({ position, tone = "wood", className = "", children }: CtaProps) {
  return (
    <a
      href={catering.dmUrl}
      rel="noopener noreferrer"
      onClick={trackThenNavigate("instagram_dm", position)}
      className={`${BASE} ${FOCUS_RING[tone]} ${OUTLINE[tone]} ${OUTLINE_TEXT} ${className}`}
    >
      <span>{children ?? catering.cta.dm}</span>
      <PaperPlane />
    </a>
  );
}

/** 簡易フォームを直接開くリンク（埋め込みがうまく表示されないとき用） */
export function FormDirectLink({ position, className = "", children }: CtaProps) {
  return (
    <a
      href={catering.form.directUrl}
      rel="noopener noreferrer"
      onClick={trackThenNavigate("form_direct", position)}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * ご注文フォーム（日時・個数が決まっている方向け）へのテキストリンク。別タブで開く。
 * 別タブなので、イベントの送信を待たずにそのまま開かせる。
 */
export function OrderFormLink({ position, className = "" }: { position: CtaPosition; className?: string }) {
  const { before, link, after } = catering.orderLink;
  return (
    <p className={className}>
      {before}
      <a
        href={catering.form.orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("contact_start", { method: "order_form", position })}
        className="inline-block py-1 underline underline-offset-4 hover:opacity-80"
      >
        {link}
      </a>
      {after}
    </p>
  );
}

/** ページの中に置いたボタンの組に付ける目印。固定ボタン（StickyCta）が、これを見て出し入れを決める */
export const CTA_PAIR_ATTR = "data-cta-pair";

/**
 * フォームと DM のボタンを横に並べる。主ボタンを広めにする。
 * 幅 320px の画面でも 1 段に収まるよう、ボタンの文字と余白は画面の幅に合わせて少し詰まる。
 */
export function CtaPair({ position, tone }: { position: CtaPosition; tone?: CtaTone }) {
  return (
    <div {...{ [CTA_PAIR_ATTR]: position }} className="flex flex-wrap gap-2 min-[360px]:gap-3">
      <FormCta position={position} tone={tone} className="flex-[1.5_1_auto]" />
      <DmCta position={position} tone={tone} className="flex-[1_1_auto]" />
    </div>
  );
}

/** ボタン群の下に小さく添える行（所要時間・DM の文例・キャンセル無料）。DM の文例が LP ごとに違うので、LP から渡す */
export function CtaNotes({
  notes,
  className = "",
}: {
  notes: CateringLpContent["cta"]["notes"];
  className?: string;
}) {
  return (
    <ul className={`space-y-1 text-[0.6875rem] leading-[1.7] tracking-[0.04em] ${className}`}>
      {notes.map((chunks) => (
        <li key={chunks[0]}>
          {chunks.map((chunk) => (
            <span key={chunk} className="inline-block">
              {chunk}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}
