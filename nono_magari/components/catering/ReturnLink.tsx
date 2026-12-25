"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { cateringAdLps } from "@/content/catering";
import { delivery } from "@/content/delivery";
import { recallFormPosition, recallLp } from "@/lib/analytics";

type Props = {
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

const subscribe = () => () => {};
/** 戻れる LP のパス。おぼえていた値は、この中にあるときだけ使う */
const LP_PATHS: readonly string[] = cateringAdLps.map((lp) => lp.paths.lp);
/**
 * おぼえていないとき（フォームのページを直接開いたとき、見ていた LP がもう無いときなど）に戻すページ。
 * LP は広告ごとに入れ替わるので、いつもあるお弁当のページ（/delivery）にしている
 */
const DEFAULT_PATH = delivery.path;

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
 * LP（/lp 以下）から来た人はその LP へ、/delivery から来た人は /delivery へ戻す。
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
