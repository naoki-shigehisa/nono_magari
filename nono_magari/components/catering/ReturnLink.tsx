"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { catering, cateringLps } from "@/content/catering";
import { delivery } from "@/content/delivery";
import { recallFormPosition, recallLp } from "@/lib/analytics";

type Props = {
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

const subscribe = () => () => {};
/** 戻れる LP のパス。おぼえていた値は、この中にあるときだけ使う */
const LP_PATHS: readonly string[] = cateringLps.map((lp) => lp.paths.lp);
/** おぼえていないとき（フォームのページを直接開いたときなど）に戻す LP */
const DEFAULT_PATH = catering.paths.lp;

/**
 * 戻る先。/delivery のボタンからフォームへ来た人は /delivery へ、LP から来た人は、見ていた LP へ
 * （押した場所と、見ていた LP は、セッションの間おぼえている）
 */
function returnPath(): string {
  if (recallFormPosition() === "delivery") return delivery.path;
  const lp = recallLp();
  return lp && LP_PATHS.includes(lp) ? lp : DEFAULT_PATH;
}

/**
 * フォームのページ・送信完了ページから「お弁当のページへ戻る」リンク。
 * LP（/catering か、広告ごとの LP）から来た人はその LP へ、/delivery から来た人は /delivery へ戻す。
 */
export function ReturnLink({ children, ...props }: Props) {
  const href = useSyncExternalStore(subscribe, returnPath, () => DEFAULT_PATH);
  return (
    // タグが読み込み時にページ表示を送るので、ページ間はふつうのリンクで読み込み直す
    <a href={href} {...props}>
      {children}
    </a>
  );
}
