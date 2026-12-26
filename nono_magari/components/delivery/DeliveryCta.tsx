"use client";
import { Arrow } from "@/components/Arrow";
import { DOOR_LIST, DoorLink } from "@/components/DoorLink";
import { catering } from "@/content/catering";
import { delivery } from "@/content/delivery";
import { rememberFormPosition, track } from "@/lib/analytics";

/**
 * /delivery のお見積もり・ご注文・ご相談の入口。押した数を GA4 に送るので、ここだけクライアント側で動かす。
 * 計測の決まりは広告の LP（/lp 以下）と同じ（lib/analytics.ts）。押した場所（position）は "delivery"。
 * - お見積もり: /catering/apply（簡易フォーム）へ。開いたときに「相談を始めた」が送られる
 * - ご注文フォーム / DM: 別タブで開くので、送信を待たずにそのまま開かせる
 */
const POSITION = "delivery";

const onEstimate = () => rememberFormPosition(POSITION);
const onOrder = () => track("contact_start", { method: "order_form", position: POSITION });
const onDm = () => track("contact_start", { method: "instagram_dm", position: POSITION });

/**
 * 角を丸めない四角いボタン。押しやすい高さ（56px）を確保する。
 * 幅 320px の画面でも文言が 1 行に収まるよう、文字は画面の幅に合わせて少し小さくなる
 */
const BUTTON =
  "group inline-flex min-h-14 items-center justify-between gap-x-4 px-5 font-mincho text-[clamp(0.8125rem,3.9vw,0.9375rem)] tracking-[0.12em] whitespace-nowrap transition-colors duration-300 sm:gap-x-6 sm:px-7";
const ARROW = "transition-[translate] duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1";

/** 主ボタン（お見積もり）と、控えめなボタン（ご注文フォーム）の組。狭い画面では縦に積む */
export function DeliveryButtons({ className = "" }: { className?: string }) {
  const { estimate, order } = delivery.cta;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      {/* ページ間はふつうのリンクで読み込み直す（/catering 以下は、読み込み時にタグがページ表示を送るため） */}
      <a
        href={catering.paths.apply}
        onClick={onEstimate}
        className={`${BUTTON} border border-ink bg-ink text-paper hover:bg-transparent hover:text-ink focus-visible:bg-transparent focus-visible:text-ink`}
      >
        {estimate.short}
        <Arrow className={ARROW} />
      </a>
      <a
        href={catering.form.orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onOrder}
        className={`${BUTTON} border border-line text-ink hover:border-ink focus-visible:border-ink`}
      >
        {order.short}
        <Arrow external className={ARROW} />
      </a>
    </div>
  );
}

/** ページの終わりに並べる 3 つの入口（お見積もり / ご注文フォーム / Instagram の DM） */
export function DeliveryDoors() {
  const { estimate, order, dm } = delivery.cta;
  return (
    <ul className={DOOR_LIST}>
      <li>
        <DoorLink href={catering.paths.apply} title={estimate.title} note={estimate.note} onClick={onEstimate} />
      </li>
      <li>
        <DoorLink href={catering.form.orderUrl} title={order.title} note={order.note} external onClick={onOrder} />
      </li>
      <li>
        <DoorLink href={catering.dmUrl} title={dm.title} note={dm.note} external onClick={onDm} />
      </li>
    </ul>
  );
}
