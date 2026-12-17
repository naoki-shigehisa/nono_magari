"use client";
import { useEffect } from "react";
import { captureUtm, debugPageView, recallFormPosition, rememberLp, track } from "@/lib/analytics";

type Props = {
  page: "lp" | "apply" | "thanks";
};

/**
 * ページを開いたときの計測。画面には何も出さない。
 * - どのページでも: URL の utm_* をセッションにおぼえる
 * - lp: 見ている LP をおぼえる（フォームのページ・送信完了ページから、同じ LP へ戻すため）
 * - apply: 「申込みを始めた」を送る（1 セッション 1 回）
 * - thanks: 送信済みの印があるときだけ「送信した」を 1 回送る（印は、送れたあとに track が消す）
 *
 * この effect が動く時点では、タグ（fbq / gtag）はまだ入っていない（タグを差し込む next/script の
 * effect のほうが、あとに動く）。track は、タグが入るのを待ってから渡す（lib/analytics.ts）。
 */
export function PageTracker({ page }: Props) {
  useEffect(() => {
    captureUtm();
    debugPageView();
    if (page === "lp") {
      rememberLp(window.location.pathname);
    }
    if (page === "apply") {
      track("contact_start", { method: "form", position: recallFormPosition() });
    }
    if (page === "thanks") {
      track("lead");
    }
  }, [page]);

  return null;
}
