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
 * 検索で見つけてもらいたい区。タイトル・見出し（h1）・お届けエリアの文で使う。
 * お届け先はこの 2 区に限らない（都内のほかの区へも届ける）ので、文の中では
 * 「〜を中心に」と書く。この区だけに届けるように読める書き方はしない
 */
const wards = ["杉並区", "中野区"] as const;
const wardsText = wards.join("・");
/** 「ほかの区へも」の例として挙げる区 */
const otherWard = "新宿区";

/**
 * お届け先の目安になる駅。「お届けエリア」に並べる。実際に届けられる範囲の駅だけを書く。
 * stations は上の 2 区の中の駅。otherStations は、隣り合う区・市の主な駅
 * （新宿区・渋谷区・豊島区・武蔵野市。例として挙げるので、表示では「など」が付く）
 */
const stations = ["西荻窪", "荻窪", "阿佐ヶ谷", "高円寺", "久我山", "中野"] as const;
const otherStations = ["新宿", "渋谷", "池袋", "吉祥寺"] as const;

/** お受け取りの場所。区の名前までを書く（くわしい場所は載せない） */
const pickup = "店舗（杉並区）";

/**
 * 季節の語。「こんな日に」と、検索向けの説明文に入る。季節が変わったら、下の season を差し替える。
 * work は「職場の集まりに」の行に、gathering は「地域の会や、家での集まりに」の行に添える
 */
const seasons = {
  /** 12〜1月 */
  newYear: { work: "新年会", gathering: "年始の集まり" },
  /** 2〜3月 */
  spring: { work: "歓送迎会", gathering: "お花見・謝恩会" },
} as const;
const season: (typeof seasons)[keyof typeof seasons] = seasons.newYear;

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
  /** 構造化データに入れる、お届け先の区（検索で見つけてもらいたい区と、ほかの区の例） */
  servedWards: [...wards, otherWard],

  /**
   * 検索結果・SNS に出るタイトルと説明文。説明文は 120 文字前後。
   * 説明文の駅は、字数に収まるよう上の stations から主なものだけを挙げている。期間限定の価格は入れない
   */
  meta: {
    title: `${wardsText}のお弁当ケータリング・仕出し弁当（10名から）｜${site.name}`,
    description: `${site.name}のお弁当ケータリング。季節の野菜のおかず10〜13品とご飯の和食弁当を、${wardsText}を中心に、西荻窪・荻窪・阿佐ヶ谷・高円寺・中野などへ10名様からお届けします。${season.work}や懇親会、撮影の日の仕出し弁当に。事前予約制。`,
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
      otherWard,
      "西荻窪",
      site.name,
    ],
    /** 構造化データ（パンくず・サービス名）で使う、このページの短い名前 */
    name: "お弁当のケータリング・デリバリー",
  },

  /** ほかのページ（/events）から、このページへ進む行に添える一文 */
  summary: `${[...wards, otherWard].join("・")}をはじめ、東京都内へ10名様からお届けします。`,

  hero: {
    /** ページの名前（欧文）と、その下に小さく添える日本語 */
    label: "Delivery",
    sub: "ケータリング・デリバリー",
    /**
     * ページの見出し（h1）。検索で探される言葉（区の名前）を入れている。
     * 1 要素 = 途中で折り返さないかたまり。読点（、）で終わるかたまりの後ろでは、必ず行を変える
     */
    heading: ["季節の野菜のお弁当を、", `${wardsText}へ`],
    /** 見出しのすぐ下に添える文。1 要素 = 1 行 */
    lead: ["野菜たっぷり、和食のお弁当を。", "ケータリング・デリバリーで、10名様からお届けします。"],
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

  /** どんな場面のお弁当か。1 件 = 罫で区切った 1 行（説明は足さず、添える語だけ） */
  scenes: {
    label: "Occasions",
    title: "こんな日に",
    items: [
      { title: "職場の集まりに", note: `${season.work}・懇親会` },
      { title: "撮影の日に", note: "ロケ弁として" },
      { title: "地域の会や、家での集まりに", note: season.gathering },
    ],
  },

  area: {
    label: "Area",
    title: "お届けエリア",
    /** 罫のあいだに大きく置く一文。届けられる範囲の広いほうを先に言う */
    statement: "東京都内へ、お届けします。",
    /** 区と、お届け先の目安になる駅。1 件 = 罫で区切った 1 行 */
    stations: [
      { label: wardsText, text: stations.join("・") },
      { label: "そのほか", text: `${otherStations.join("・")} など` },
    ],
    lines: [
      `${wardsText}を中心に、${otherWard}など、ほかの区へもお届けしています。`,
      "最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。",
      "お届け先が遠方の場合は、お断りさせていただくことがございます。",
      `${pickup}でのお受け取りも承っています。`,
    ],
  },

  order: {
    label: "Order",
    title: "価格とご注文",
    /** 見出しの下に添える短い文。条件そのものは content/catering.ts の order.rows */
    lines: ["一品ずつ仕込むお弁当なので、事前予約制です。", "ご予約は、お届け希望日の1週間前までに。"],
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
        q: "当日の注文はできますか？",
        a: "当日のご注文は受けていません。事前予約制で、お届け希望日の1週間前までにお申し込みください。",
      },
      {
        q: "どの地域に届けてもらえますか？",
        a: `${wardsText}を中心に、東京都内へお届けしています。${otherWard}など、ほかの区へもお届けできます。最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。遠方の場合は、お断りさせていただくことがございます。${pickup}でのお受け取りも承っています。`,
      },
      {
        q: "どこで受け取れますか？",
        a: `${pickup}でお受け取りいただけます。お届けの場合は、最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。`,
      },
      {
        q: "仕出し弁当としてお願いできますか？",
        a: `はい、承っています。職場の集まりや地域の会の仕出し弁当として、${wardsText}を中心に、${orderLines("ご注文数")}お届けします。事前予約制です。`,
      },
      {
        q: "撮影現場に届けてもらえますか？（ロケ弁）",
        a: `はい、承っています。季節の野菜のおかずを詰めたお弁当を、撮影の日のロケ弁に。${orderLines("ご注文数")}、お届け希望日の1週間前までにご予約ください。お届け先が遠方の場合は、お断りさせていただくことがございます。`,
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
 * 日付（date）・お届け先の区か最寄り駅（place）・場面（occasion）は、載せられるときだけ書く（書かなかった項目は出ない）。
 * 人数は title と stats に入れる。
 * お品書きは layout: "oshinagaki" にすると、掛け紙と同じ縦書きで並ぶ（14 品くらいまでが目安）。
 */
export const deliveries: Work[] = [
  {
    date: "2026/12/3",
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
