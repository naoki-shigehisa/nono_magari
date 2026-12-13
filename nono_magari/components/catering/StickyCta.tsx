"use client";
import { useEffect, useState } from "react";
import { CTA_PAIR_ATTR, CtaPair } from "./Cta";

/** この割合以上が画面に入っていれば「見えている」とみなす（端数のずれで 1 に届かないことがあるため） */
const SEEN_RATIO = 0.98;

/**
 * スマホで画面下に固定するボタン。PC 幅では出さない。
 * ページの中のボタン（ファーストビュー・実例の最後・ページの最後）がどれも画面に入りきっていない間だけ出す。
 * 小さい画面でも、フォームと DM のボタンがいつも 1 組だけ見えているようにするため。
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = Array.from(
      document.querySelectorAll(`[${CTA_PAIR_ATTR}]:not([${CTA_PAIR_ATTR}="sticky"])`),
    );
    if (targets.length === 0) return;

    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= SEEN_RATIO) seen.add(entry.target);
          else seen.delete(entry.target);
        }
        setVisible(seen.size === 0);
      },
      { threshold: SEEN_RATIO },
    );
    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`sm:hidden fixed inset-x-0 bottom-0 z-20 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#5c3113]/95 text-[#fbf7ea] shadow-[0_-10px_24px_-12px_rgba(38,14,2,0.7)] backdrop-blur-sm transition-transform duration-200 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <CtaPair position="sticky" />
    </div>
  );
}
