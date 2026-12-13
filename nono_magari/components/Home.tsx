"use client";
import { useEffect, useState } from "react";
import { content, type Mode } from "@/content";
import { Concept } from "./Concept";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Info } from "./Info";
import { InstagramCta } from "./InstagramCta";
import { PastMenus } from "./PastMenus";

/**
 * トップページ本体。
 * Morning / Night の状態をここで持ち、表示内容は content/ から引く。
 * 色は <html data-mode> で切り替わる CSS 変数（app/globals.css）なので、各セクションはモードを知らなくてよい。
 */
export function Home() {
  const [mode, setMode] = useState<Mode>("morning");
  const c = content[mode];

  // ページの外側（スクロールの端に見える地の色）まで一緒に変わるよう、<html> に付ける。
  // ほかのページへ移るときは外して、朝の配色に戻す
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    return () => {
      delete document.documentElement.dataset.mode;
    };
  }, [mode]);

  return (
    <div className="overflow-x-clip bg-paper text-body [line-break:strict]">
      <Hero mode={mode} onChange={setMode} />

      {/* key でモード切替時に中身を入れ替え（過去メニューの選択も最新の回に戻る）、ふわっと出す */}
      <main key={mode} className="fade-in">
        {c.concepts.map((section, i) => (
          <Concept key={section.title} section={section} flip={i % 2 === 1} />
        ))}
        <PastMenus menus={c.pastMenus} />
        <div className="bg-tint">
          <Info info={c.info} />
          <InstagramCta />
        </div>
      </main>

      <Footer current="home" />
    </div>
  );
}
