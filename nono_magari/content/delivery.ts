import { catering } from "./catering";
import { site } from "./site";
import type { Photo, Work } from "./types";

/**
 * お弁当のケータリング・デリバリーのページ（/delivery）の文言。
 * 検索から来た人に向けた、ふだんのサイトと同じ見た目のページ。広告の誘導先（/catering）とは別に持つ。
 *
 * - 価格・ご注文の条件・キャンセル料・ご注文の流れ・フォームの URL は、ここには書かずに
 *   content/catering.ts のものをそのまま表示している（components/Delivery.tsx）。
 *   値段や条件を変えるときは catering.ts だけ直せば、両方のページが変わる。
 * - お届けの実績は、下の deliveries に足していく。
 */

/**
 * 検索で見つけてもらいたい区。ページの文・検索向けの設定・構造化データで使う。
 * お届け先はこの 3 区に限らない（都内のほかの区へも届ける）ので、文の中では
 * 「〜をはじめ」と、例として挙げる。この 3 区だけに届けるように読める書き方はしない
 */
const wards = ["杉並区", "中野区", "新宿区"] as const;
const wardsText = wards.join("・");

/** ご飯の種類（白米以外）を「・」でつないだもの */
const riceOptions = catering.about.rice.options.join("・");

/** content/catering.ts の「ご注文について」から、見出しで 1 行を引く */
function orderLines(label: string): string {
  const row = catering.order.rows.find((r) => r.label === label);
  return row ? row.lines.join("、") : "";
}

/** キャンセル料の 3 行を、文の中で読める形にしたもの（「・前日：80%」→「前日は80%」） */
const cancelFees = catering.order.cancelPolicy.sections[0].lines.map((line) =>
  line.replace(/^・/, "").replace("：", "は"),
);

export const delivery = {
  path: "/delivery",
  wards,

  /** 検索結果・SNS に出るタイトルと説明文。説明文は 120 文字前後 */
  meta: {
    title: `和食弁当のケータリング・デリバリー（${wardsText}ほか）| ${site.name}`,
    description: `${site.name}のお弁当ケータリング・デリバリー。旬の野菜をたっぷり使った和食のお弁当を、${wardsText}をはじめ東京都内へ、10名様からお届けします。季節のおかず10〜13品とご飯。会議や集まり、イベントの席に。お見積もり・ご注文はフォームから。`,
    keywords: [
      "ケータリング",
      "デリバリー",
      "弁当",
      "お弁当",
      "和食",
      "野菜",
      "和食弁当",
      "野菜たっぷり",
      "弁当 配達",
      "ケータリング 弁当",
      ...wards,
      "西荻窪",
      site.name,
    ],
    /** 構造化データ（パンくず・サービス名）で使う、このページの短い名前 */
    name: "お弁当のケータリング・デリバリー",
  },

  hero: {
    /** ページの名前（欧文）と、その下に小さく添える日本語 */
    label: "Delivery",
    sub: "ケータリング・デリバリー",
    /**
     * ページの見出し（h1）。検索で探される言葉を入れている。
     * 1 要素 = 途中で折り返さないかたまり。読点（、）で終わるかたまりの後ろでは、必ず行を変える
     */
    heading: ["野菜たっぷり、", "和食のお弁当", "ケータリング・デリバリー"],
    lead: `${wardsText}をはじめ、東京都内へ10名様からお届けします。`,
    /** 縦書きの見出しと本文。見出しは読点（、）で列が変わり、本文は 1 要素 = 1 列 */
    title: "季節の野菜を、ひと箱に。",
    lines: ["旬の野菜のおかずを、十品あまり。", "朝ごはん屋のやさしい味を、", "お弁当にしてお届けします。"],
    /** 背景を透明に切り抜いた弁当の写真（/catering のファーストビューと同じもの） */
    image: catering.heroImage,
    /** 写真の下に並べる数字。content/catering.ts の hero.facts と同じ内容にしておく */
    facts: [
      { label: "おかず", value: "10〜13品" },
      { label: "メイン", value: "2〜3品" },
      { label: "ご注文", value: "10名様から" },
    ],
  },

  /** ボタンと、ページの終わりに並べる入口。リンク先は content/catering.ts の form / dmUrl */
  cta: {
    label: "Contact",
    title: "お見積もり・ご注文",
    lines: ["人数と最寄り駅が分かれば、配送料込みの金額をお返事します。", "まだ決まっていなくても大丈夫です。"],
    estimate: {
      /** ファーストビューのボタンに出す短い文言 */
      short: "空き日・お見積もりを確認",
      title: "空き日・お見積もりを確認する",
      note: "30秒で送れます。この時点では注文になりません。",
    },
    order: {
      short: "ご注文フォーム",
      title: "ご注文フォーム",
      note: "日時や個数がお決まりの方は、そのままお申し込みいただけます。",
    },
    dm: {
      title: "Instagram の DM で相談する",
      note: "「12/18・15人・新宿」のように送るだけで大丈夫です。",
    },
  },

  records: {
    label: "Records",
    title: "お届けの記録",
    lines: ["これまでにお届けした、お弁当ケータリングの実績です。"],
  },

  about: {
    label: "Bento",
    title: "お弁当のこと",
    /** 本文は content/catering.ts の about.lines。ここは見出しの下に添える短い文 */
    lines: ["おかずは、季節や仕入れによって変わります。"],
    riceTitle: "ご飯の種類",
  },

  area: {
    label: "Area",
    title: "お届けエリア",
    /** 罫のあいだに大きく置く一文。届けられる範囲の広いほうを先に言う */
    statement: "東京都内へ、お届けします。",
    lines: [
      `${wardsText}をはじめ、ほかの区へもお届けしています。`,
      "最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。",
      "お届け先が遠方の場合は、お断りさせていただくことがございます。店舗でのお受け取りも承っています。",
    ],
  },

  order: {
    label: "Order",
    title: "価格とご注文",
    cancelLabel: "キャンセル",
  },

  flow: {
    label: "Flow",
    title: "ご注文の流れ",
  },

  /**
   * よくあるご質問。構造化データ（FAQPage）にも同じ文が入る。
   * 値段や条件は content/catering.ts から引いているので、そちらを直せばここも変わる。
   */
  faq: {
    label: "FAQ",
    title: "よくあるご質問",
    items: [
      {
        q: "何名分から注文できますか？",
        a: `${orderLines("ご注文数")}承っています。`,
      },
      {
        q: "いつまでに申し込めばよいですか？",
        a: "お届け希望日の1週間前までにお申し込みください。事前のお申し込み制のため、当日のご注文は受けていません。",
      },
      {
        q: "どの地域に届けてもらえますか？",
        a: `東京都内へお届けしています。${wardsText}をはじめ、ほかの区へもお届けできます。最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。遠方の場合は、お断りさせていただくことがございます。店舗でのお受け取りも承っています。`,
      },
      {
        q: "お弁当の価格と配送料を教えてください。",
        a: `お弁当は、${orderLines("価格")}です（${catering.about.rice.optionsNote}）。配送料は別途かかります。最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。`,
      },
      {
        q: "お弁当の内容は選べますか？",
        a: `おかずは、季節や仕入れによって変わります。ご飯は、${catering.about.rice.base}・${riceOptions}からお選びいただけます。`,
      },
      {
        q: "アレルギーがある場合は、どうすればよいですか？",
        a: "ご注文内容を決めるときに、アレルギーの有無を伺います。気になる点は、お見積もりの際にあわせてお知らせください。",
      },
      {
        q: "キャンセルや人数の変更はできますか？",
        a: `キャンセル料は、${cancelFees.join("、")}です。人数やご注文内容の変更は、ご提供日の2日前まで承ります。`,
      },
    ],
  },

  /** 野々の紹介。トップのコンセプトと同じ組み方（写真 + 縦書き）で見せる */
  nono: {
    title: "西荻窪の、朝ごはん屋から。",
    lines: catering.nono.lines,
    image: {
      src: "/nono_1.jpg",
      alt: "野々の朝ごはん定食。焼き鮭、卵かけご飯、味噌汁、小鉢、お茶",
      width: 1440,
      height: 1920,
    } satisfies Photo,
  },
} as const;

/**
 * お弁当をお届けした実績。新しいものを先頭に追加する。
 * 日付（date）やお届け先（place）は、載せられるときだけ書く。
 * お品書きは layout: "oshinagaki" にすると、掛け紙と同じ縦書きで並ぶ（14 品くらいまでが目安）。
 */
export const deliveries: Work[] = [
  {
    label: "CATERING",
    title: "23名様分のお弁当",
    description: [
      "23名様分のお弁当を、お届けしました。",
      "ご飯と、季節のおかずを14品。",
      "一つひとつに、お品書きを添えています。",
    ],
    stats: [
      { label: "お届け", value: "23名様分" },
      { label: "おかず", value: "14品" },
    ],
    menu: [
      {
        title: "この日のお品書き",
        layout: "oshinagaki",
        items: [
          { name: "塩麹唐揚げ" },
          { name: "鰆の塩焼き" },
          { name: "出汁巻き卵焼き" },
          { name: "里芋と蓮根の和風ポテサラ" },
          { name: "焼きししとう" },
          { name: "焼きかぶの柚子こしょう煮" },
          { name: "茗荷漬け" },
          { name: "蓮根の白だし漬け" },
          { name: "こんにゃくの甘辛煮" },
          { name: "切り干し大根と春菊の和物" },
          { name: "紫大根の塩麹漬け" },
          { name: "小松菜のナムル" },
          { name: "しめじのわさび和え" },
          { name: "さつまいもの甘露煮" },
        ],
      },
    ],
    images: [
      {
        src: "/catering/delivery-bento.webp",
        alt: "白い箱に、ご飯と季節のおかずを詰めたお弁当が並んでいる",
        width: 1108,
        height: 1477,
      },
      {
        src: "/catering/delivery-wrapped.webp",
        alt: "「野々」の名前とお品書きを刷った紙を掛けた、お弁当の箱",
        width: 1280,
        height: 1280,
        caption: ["季節の食材を、丁寧に仕立てたお弁当。", "お品書きを添えて、お届けします。"],
      },
    ],
  },
];
