import { site } from "./site";
import type { Work } from "./types";

/** 出店・イベントのページ（/events）の文言。実績そのものは、下の events に足していく */
export const eventsPage = {
  path: "/events",
  meta: {
    title: `Events 出店・イベントの記録 | ${site.name}`,
    description: `${site.name}のイベント出店の記録。音楽フェス「超PMAM」（幕張メッセ）への飲食出展など、お店の外で料理をお出しした日のメニューと写真を載せています。`,
  },
  intro: {
    /** ページの名前（欧文）と、その下に小さく添える日本語 */
    label: "Events",
    sub: "出店・イベントの記録",
    /** 縦書きの見出し。読点（、）のところで列が変わる */
    title: "お店の外でも、野々の味を。",
    /** 縦書きの本文。1 要素 = 1 列（英数字は横に寝るので、できるだけ入れない） */
    lines: ["イベントへの出店など、", "お店を出て料理をお出しした日の記録です。"],
  },
  /** ページの終わりに置く案内。1 件 = 罫で区切った 1 行のリンク */
  contact: {
    label: "Contact",
    title: "出店のご相談",
    lines: ["イベントへの出店や、お弁当のご相談を承っています。"],
    /** Instagram の DM を開く行 */
    dm: { title: "Instagram の DM で相談する", note: "出店のご依頼・ご相談は、こちらからどうぞ。" },
    /** お弁当のページ（/delivery）へ進む行。添える文は content/delivery.ts の hero.lead */
    delivery: { title: "お弁当のケータリング・デリバリー" },
  },
} as const;

// イベントへの出店などの実績（/events）。新しいものを先頭に追加する
export const events: Work[] = [
  {
    date: "2026/9/23",
    label: "EVENT",
    title: "超PMAM 飲食出展",
    place: "幕張メッセ",
    description: [
      "幕張メッセで開催された音楽フェス「超PMAM」に、飲食ブースとして出展しました。",
      "具沢山の豚汁やとろろ丼など、野々らしいやさしい味をフェス仕様のカップでお出ししました。",
    ],
    link: { label: "超PMAM 公式サイト", url: "https://shadows-japan.com/cho-pmam/" },
    stats: [
      { label: "フード", value: "約400食" },
      { label: "ドリンク", value: "約400杯" },
    ],
    menu: [
      {
        title: "フード",
        items: [
          { name: "具沢山！豚汁", price: "800円" },
          { name: "豚汁・白米セット", price: "1,100円" },
          { name: "とろろ丼", price: "700円" },
          { name: "和風ガパオライス", price: "1,000円" },
        ],
      },
      {
        title: "ドリンク",
        items: [
          { name: "ビール・晴れ風", price: "800円" },
          { name: "レモンサワー・本搾り", price: "700円" },
          { name: "日本酒 60ml（三井の寿 +14 純米吟醸 山田錦 大辛口）", price: "700円" },
          { name: "ポカリスエット 500ml", price: "400円" },
          { name: "水 550ml", price: "300円" },
        ],
      },
    ],
    menuPhoto: {
      src: "/events/cho-pmam_menu.jpg",
      alt: "超PMAM で提供したフードとドリンクのメニュー表",
      width: 1822,
      height: 1020,
      caption: ["当日のメニュー表"],
    },
    images: [
      {
        src: "/events/cho-pmam_booth.jpg",
        alt: "超PMAM の野々ブース。「野々」の幕の下にメニューと注文口が並ぶ",
        width: 1108,
        height: 1477,
      },
    ],
  },
];
