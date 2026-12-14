"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { catering } from "@/content/catering";
import { delivery } from "@/content/delivery";
import { recallFormPosition } from "@/lib/analytics";

type Props = {
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

const subscribe = () => () => {};
/** /delivery のボタンからフォームへ来たか（押した場所は、セッションの間おぼえている） */
const cameFromDelivery = () => recallFormPosition() === "delivery";

/**
 * フォームのページ・送信完了ページから「お弁当のページへ戻る」リンク。
 * LP（/catering）から来た人は LP へ、/delivery から来た人は /delivery へ戻す。
 */
export function ReturnLink({ children, ...props }: Props) {
  const fromDelivery = useSyncExternalStore(subscribe, cameFromDelivery, () => false);
  return (
    // タグが読み込み時にページ表示を送るので、ページ間はふつうのリンクで読み込み直す
    <a href={fromDelivery ? delivery.path : catering.paths.lp} {...props}>
      {children}
    </a>
  );
}
