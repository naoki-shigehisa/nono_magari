import { site } from "./site";
import type { CateringAdLpContent, CateringLpContent } from "./types";

/**
 * 弁当ケータリングの LP（/catering 以下と、/lp 以下の広告ごとの LP）の文言とリンク。
 * 価格・条件・注意事項の更新は、このファイルだけで済むようにしている。
 *
 * - LP は広告ごとに持つ。catering が /catering（と、どの LP でも使う中身）、
 *   ファイルの終わりの cateringAdLps が、/lp 以下の LP（訴求ごとに 1 枚。ここに足せばページができる）。
 * - hero の文言は Instagram 広告のクリエイティブ（CR）と一字一句同じにしている。
 *   広告を差し替えるときは、ここも同じ文言に揃える。
 * - notes / cancelPolicy は、ご注文フォーム（Google フォーム）に書かれている文面に合わせている。
 *   フォームの文面を変えたら、ここも同じに直す。
 * - LP のボタンは「申し込み」ではなく「お見積り・相談」。/catering/apply には
 *   簡易フォーム（時期・人数・最寄り駅）を埋め込み、ご注文フォームはテキストリンクで残している。
 * - example（お届け実績）のお品書きは、実際にお弁当に掛けた紙の文面をそのまま載せている。
 */

/**
 * 簡易フォーム（野々のお弁当 空き日・お見積もりの確認）の公開 URL。
 * Google フォームの「送信」→ リンクで出てくる URL から、末尾の ?usp=... を除いたもの。
 */
const INQUIRY_FORM_VIEW_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdghUG7qnJbcuVeLBPAQlBAFJDdltx6TTDjbjURXEr54ulAjg/viewform";

/**
 * ボタン群の下に小さく添える行。1 行 = 配列 1 つ。
 * 狭い画面では、配列の要素の境目でだけ折り返す（文の途中で切れないように）。
 * DM の文例（日付・人数・最寄り駅）だけは、LP を出す月に合わせて変える
 */
const ctaNotes = (dmExample: string) =>
  [
    ["30秒で送れます。", "この時点では注文になりません"],
    [`DMは「${dmExample}」のように`, "送るだけで大丈夫です"],
    ["お届け2日前までキャンセル無料"],
  ] as const;

export const catering = {
  paths: {
    lp: "/catering",
    apply: "/catering/apply",
    thanks: "/catering/thanks",
  },

  meta: {
    title: `季節のお弁当ケータリング | ${site.name}`,
    description:
      "からだがよろこぶ、季節のお弁当。旬の食材とお野菜をたっぷり使った、彩り豊かなお弁当をお届けします。10名様からご注文いただけます。",
  },

  /** Instagram の DM を直接開くリンク */
  dmUrl: site.instagram.dmUrl,

  form: {
    title: "野々のお弁当 空き日・お見積もりの確認フォーム",
    /** 簡易フォームを直接開くリンク（埋め込みがうまく表示されないとき用） */
    directUrl: INQUIRY_FORM_VIEW_URL,
    /** iframe に入れる URL（簡易フォーム） */
    embedUrl: `${INQUIRY_FORM_VIEW_URL}?embedded=true`,
    /** ご注文フォーム（日時・個数などが決まっている方向けの、必須項目の多いフォーム） */
    orderUrl: "https://forms.gle/xEof9eFmkyS2AaiDA",
  },

  /**
   * ファーストビューの弁当の写真。背景を透明に切り抜いたもので、木目の背景
   * （public/catering/wood.webp）の上に影を付けて置いている。
   * 差し替えるときは、同じく背景が透明な画像にして、縦横のピクセル数をここに書く。
   */
  heroImage: {
    src: "/catering/bento.webp",
    width: 584,
    height: 400,
    alt: "経木の箱に、ご飯と季節のおかずを詰めた野々のお弁当",
  },

  /**
   * SNS などでリンクを貼ったときに出る画像（OGP）。透明な画像は使えないので、
   * 木目の上に弁当を置いた 1 枚の画像を別に用意している。
   */
  ogImage: {
    src: "/catering/og.jpg",
    width: 1200,
    height: 630,
    alt: "木の天板に置いた、野々の季節のお弁当",
  },

  /** ファーストビュー。CR と同じ順番・同じ文言 */
  hero: {
    heading: ["からだがよろこぶ、", "季節のお弁当。"],
    lead: ["旬の食材とお野菜をたっぷり使った、", "彩り豊かなお弁当をお届けします。"],
    price: {
      until: "12月まで",
      regularLabel: "通常",
      regular: "1,800",
      campaign: "1,300",
      unit: "円",
    },
    /** 1 要素 = 1 列。large が大きい行、small が小さい行。CR と同じ並び順で表示する */
    facts: [
      { lines: [{ text: "10〜13品", large: true }, { text: "のおかず" }] },
      { lines: [{ text: "メイン", large: true }, { text: "2,3品", large: true }] },
      { lines: [{ text: "10名様〜", large: true }, { text: "ご注文いただけます" }] },
    ],
  },

  cta: {
    form: "フォームでお見積り",
    dm: "DMで相談",
    notes: ctaNotes("12/18・15人・新宿"),
  },

  /** ご注文フォームへのテキストリンク（「ご注文について」の末尾と、簡易フォームの下） */
  orderLink: {
    before: "日時や個数がお決まりの方は、",
    link: "ご注文フォーム",
    after: "からそのままお申し込みいただけます。",
  },

  /**
   * お届け実績。ファーストビューのすぐ下に置く。
   * 売り込みの見せ方（大きな数字など）はせず、写真と短い文で静かに伝える。
   * 写真は public/catering/ に置く。お品書きは、写真の掛け紙に刷ってある文面と同じ順番。
   *
   * 広告から来た人にまず写真を見せたいので、写真のある回をここ（date から menu まで）に書き、
   * 写真のない回は、その下の others に足していく。
   */
  example: {
    title: "お届け実績",
    /** お届けした日。lead の上に小さく置く */
    date: "2026/12/3",
    /** 1 枚目の写真の下に置く文。lead がやや大きい文、text がその下の小さい文 */
    lead: ["23名様分のお弁当を、", "お届けしました。"],
    text: ["ご飯と、季節のおかずを14品。"],
    photos: {
      /** 大きく見せる写真。右に見出し（縦書き）が並ぶ */
      main: {
        src: "/catering/delivery-bento.webp",
        width: 1108,
        height: 1477,
        alt: "白い箱に、ご飯と季節のおかずを詰めたお弁当が並んでいる",
      },
      /** 2 枚目の写真。左に caption が縦書きで並ぶ（1 要素 = 1 行） */
      sub: {
        src: "/catering/delivery-wrapped.webp",
        width: 1280,
        height: 1280,
        alt: "「野々」の名前とお品書きを刷った紙を掛けた、お弁当の箱",
        caption: ["季節の食材を、丁寧に仕立てたお弁当。", "お品書きを添えて、お届けします。"],
      },
    },
    menu: {
      title: "この日のお品書き",
      items: [
        "塩麹唐揚げ",
        "鰆の塩焼き",
        "出汁巻き卵焼き",
        "里芋と蓮根の和風ポテサラ",
        "焼きししとう",
        "焼きかぶの柚子こしょう煮",
        "茗荷漬け",
        "蓮根の白だし漬け",
        "こんにゃくの甘辛煮",
        "切り干し大根と春菊の和物",
        "紫大根の塩麹漬け",
        "小松菜のナムル",
        "しめじのわさび和え",
        "さつまいもの甘露煮",
      ],
    },
    /**
     * 写真のない回。新しいものを先頭に追加する。
     * 写真の代わりに、お品書きを、お弁当に掛けた紙のように白い紙に載せて見せる
     * （紙の右に menu.title が縦書きで立ち、そこから左へ 1 品 1 行で並ぶ）。
     * lead は 1 行 13 文字くらいまで（狭い画面で、行の途中で折り返さないように）
     */
    others: [
      {
        date: "2026/12/22",
        lead: ["季節の炊き込みご飯で、", "23名様分をお届けしました。"],
        text: ["鶏五目の炊き込みご飯と、", "季節のおかずを13品。"],
        menu: {
          title: "お品書き",
          items: [
            "鶏五目の炊き込みご飯",
            "塩麹唐揚げ",
            "スズキの塩焼き",
            "あおさの出汁巻き卵焼き",
            "里芋と蓮根の和風ポテサラ",
            "芽キャベツのおひたし",
            "焼きかぶの柚子こしょう煮",
            "茗荷漬け",
            "大根と柚子の甘酢漬け",
            "菊芋の塩麹和え",
            "ほうれん草と干し柿の味噌和え",
            "小松菜のナムル",
            "しめじのわさび和え",
            "金柑の甘露煮",
          ],
        },
      },
    ],
    /** お品書きの終わりに添える文。狭い画面では、配列の要素の境目でだけ折り返す */
    menuNote: ["おかずは、", "季節や仕入れによって変わります。"],
    /** 実例の最後に置くボタンの上の文言 */
    cta: {
      lines: ["人数と最寄り駅が分かれば、", "配送料込みの金額をお返事します。"],
      note: ["10名様から。", "まだ決まっていなくて大丈夫です"],
    },
  },

  about: {
    title: "お弁当のこと",
    lines: [
      "季節の野菜のおかず10〜13品と、ご飯。",
      "メインは2〜3品入ります。",
      "ふだんの朝ごはんと酒場の料理を、",
      "お弁当向きに調えました。",
    ],
    rice: {
      title: "ご飯の種類",
      base: "白米",
      options: ["雑穀米", "季節の炊き込みご飯", "おにぎり3種", "稲荷3種"],
      optionsNote: "白米以外は、1人あたり +200円",
    },
  },

  order: {
    title: "ご注文について",
    rows: [
      { label: "価格", lines: ["通常 1人 1,800円", "12月まで 1人 1,300円"] },
      { label: "ご注文数", lines: ["10名様から"] },
      {
        label: "お申し込み",
        lines: [
          "事前のお申し込み制です（当日のご注文は受けていません）",
          "お届け希望日の1週間前までにお申し込みください。",
        ],
      },
      {
        label: "お届け",
        lines: [
          "配送料は別途かかります（店舗ピックアップも可）。最寄り駅をお知らせいただければ、配送料込みの金額をお返事します。",
        ],
      },
    ],
    /**
     * ご注文フォーム「ご注意事項」から。
     * 「お届け希望日の1週間前まで」は上の「お申し込み」と重なるので、ここには載せていない。
     */
    notes: {
      title: "ご注意事項",
      items: [
        "お申し込み後、2営業日以内に内容を確認し、メールにてご連絡いたします。",
        "メールでの確定のご連絡をもって、受注完了とさせていただきます。",
        "お届け先が遠方の場合は、お断りさせていただくことがございます。",
      ],
    },
    /** Google フォーム「キャンセル・ご注文内容の変更について」そのまま */
    cancelPolicy: {
      title: "キャンセル・ご注文内容の変更について",
      intro: [
        "野々のケータリングでは、旬の食材を使用し、一品ずつ心を込めてお料理をご用意しております。",
        "食材の仕入れや仕込みの都合上、ご注文確定後のキャンセルにつきましては、以下の通りキャンセル料を頂戴いたします。",
      ],
      sections: [
        {
          title: "キャンセル料",
          lines: [
            "・ご提供日の2日前まで：無料",
            "・前日：ご注文金額の80%",
            "・当日：ご注文金額の100%",
          ],
        },
        {
          title: "人数・ご注文内容の変更",
          lines: [
            "人数やご注文内容の変更は、ご提供日の2日前まで承ります。",
            "※人数の追加につきましては、食材の仕入れ状況により対応できない場合がございます。",
          ],
        },
        {
          title: "キャンセル・変更のご連絡",
          lines: ["キャンセルや変更をご希望の場合は、InstagramのDMよりご連絡ください。"],
        },
        {
          title: "その他",
          lines: [
            "天候や交通事情などにより、お届けが難しい場合は、個別にご相談させていただきます。",
            "当店の都合によりご注文をキャンセルする場合は、キャンセル料はいただかず、お支払い済みの代金は全額返金いたします。",
          ],
        },
      ],
      outro: [
        "食材を大切にしながら、皆さまにおいしいお料理をお届けするため、ご理解いただけますと幸いです。",
      ],
    },
  },

  flow: {
    title: "ご注文の流れ",
    steps: [
      {
        title: "空き日と金額を聞く",
        lines: [
          "フォームかDMで、ご希望の時期・人数・最寄り駅を。まだ決まっていなくて大丈夫です。",
        ],
      },
      {
        title: "野々からお返事",
        lines: ["2営業日以内に、空き状況と配送料込みの金額をメールでお送りします。"],
      },
      {
        title: "内容を決めて、ご注文確定",
        lines: ["ご飯の種類やアレルギーはここで伺います。お届け2日前までキャンセル無料です。"],
      },
      { title: "当日、お届け", lines: [] },
    ],
  },

  nono: {
    title: "野々について",
    lines: [
      "野々は、月に一度だけひらく",
      "西荻窪の朝ごはん屋です。",
      "季節の食材で、和食の朝ごはんを",
      "ととのえてお待ちしています。",
    ],
    image: { src: "/nono_1.jpg", width: 1440, height: 1920, alt: "野々の朝ごはん定食" },
  },

  apply: {
    title: "空き日・お見積もりの確認",
    fallbackLead: "うまく表示されないときは、",
    fallbackLink: "こちらから開けます",
  },

  thanks: {
    title: ["お申し込み", "ありがとうございます"],
    lines: [
      "ご入力いただいたメールアドレスに、",
      "回答の控えをお送りしています。",
      "内容を確認し、2営業日以内に",
      "メールにてご連絡いたします。",
    ],
    back: "お弁当のページへ戻る",
  },
} as const;

/* ---------- 広告ごとの LP（/lp 以下） ---------- */

/** 1 人あたりの通常価格（期間限定の価格がないときの書き方） */
const regularPrice = {
  regularLabel: "1人",
  regular: catering.hero.price.regular,
  unit: catering.hero.price.unit,
} as const;

/** ファーストビューの数字のうち、どの訴求でも変わらない列（おかずの品数・ご注文数） */
const [dishesFact, , minimumFact] = catering.hero.facts;

/**
 * 1月からの LP に共通のところ。期間限定の価格（12月まで 1,300円）は出さないので、
 * 「ご注文について」の価格は通常の価格だけにし、ボタンの下の DM の文例は 1月の日付にする
 */
const january = {
  cta: { notes: ctaNotes("1/22・15人・新宿") },
  order: {
    rows: catering.order.rows.map((row) =>
      row.label === "価格"
        ? { ...row, lines: [`${regularPrice.regularLabel} ${regularPrice.regular}${regularPrice.unit}`] }
        : row,
    ),
  },
} satisfies Pick<CateringLpContent, "cta" | "order">;

/**
 * 1月の広告のうち、弁当の写真の下が同じもの（cr_catering_variety・cr_catering_asagohanya）に共通のところ。
 * 価格は大きく出さず、数字の列の真ん中に書く。代わりに、ご予約の案内（notice）を大きく出す。
 * 呼びかけ（occasion）は、ファーストビューの弁当の写真の下と、ページの終わりに出る
 */
const januaryBelowBento = {
  occasion: "新年会・キックオフ・撮影の日に",
  notice: "1月のご予約受付中",
  facts: [
    dishesFact,
    {
      lines: [
        { text: "おひとり", large: true },
        { text: `${regularPrice.regular}${regularPrice.unit}`, large: true },
      ],
    },
    minimumFact,
  ],
} satisfies Pick<CateringLpContent["hero"], "occasion" | "notice" | "facts">;

/**
 * 広告ごとの LP を 1 枚つくる。slug が URL の終わりになる（/lp/<slug>）。
 * /catering と違うところだけを書き、ほか（お届け実績・お弁当のこと・ご注文の流れ・フォーム）は catering のものを使う
 */
const adLp = (slug: string, lp: Omit<CateringLpContent, "paths">): CateringAdLpContent => ({
  slug,
  paths: { lp: `/lp/${slug}` },
  ...lp,
});

/**
 * /lp/catering_wholesome（1月用）。訴求は /catering と同じ「からだがよろこぶ、季節のお弁当。」
 *
 * - hero の見出し・リード・数字は /catering と同じ。この LP に合わせた広告を作ったら、
 *   その文言と一字一句同じに揃える。
 * - 期間限定の価格の代わりに、通常の価格を大きく出す。
 * - 新年の呼びかけ（hero.occasion）は、ファーストビューの弁当の写真の下と、ページの終わりに出る。
 */
const cateringWholesome = adLp("catering_wholesome", {
  meta: {
    title: `新年会に、季節のお弁当ケータリング | ${site.name}`,
    description:
      "からだがよろこぶ、季節のお弁当。新年会や年始の集まりに、旬の食材とお野菜をたっぷり使った、彩り豊かなお弁当をお届けします。10名様からご注文いただけます。",
  },

  hero: {
    ...catering.hero,
    occasion: "新年会や、年始の集まりに",
    price: regularPrice,
  },

  ...january,
});

/**
 * /lp/catering_variety（1月用）。訴求は「好みが分かれても、どれかは好き。」
 * （大人数で頼んでも、肉・魚・野菜のどれかは口に合う）
 *
 * - hero は広告のクリエイティブ（../docs/catering/cr_catering_variety.webp）と一字一句同じ・同じ順番。
 * - 弁当の写真の下（呼びかけ・ご予約の案内・数字の列）は januaryBelowBento。
 */
const cateringVariety = adLp("catering_variety", {
  meta: {
    title: `新年会・キックオフ・撮影の日に、季節のお弁当ケータリング | ${site.name}`,
    description:
      "好みが分かれても、どれかは好き。肉も魚も野菜も、少しずつ。新年会・キックオフ・撮影の日に、季節のお弁当をお届けします。1月のご予約受付中。10名様からご注文いただけます。",
  },

  hero: {
    heading: ["好みが分かれても、", "どれかは好き。"],
    lead: ["肉も魚も野菜も、少しずつ。", "季節のお弁当をお届けします。"],
    ...januaryBelowBento,
  },

  ...january,
});

/**
 * /lp/catering_asagohanya（1月用）。訴求は「朝ごはん屋がつくる、季節のお弁当。」
 * （つくっているのは、西荻窪の朝ごはん屋「野々」）
 *
 * - hero は広告のクリエイティブ（../docs/catering/cr_catering_asagohanya.webp）と一字一句同じ・同じ順番。
 * - 弁当の写真の下（呼びかけ・ご予約の案内・数字の列）は、/lp/catering_variety の広告と同じ（januaryBelowBento）。
 */
const cateringAsagohanya = adLp("catering_asagohanya", {
  meta: {
    title: `朝ごはん屋がつくる、季節のお弁当ケータリング | ${site.name}`,
    description:
      "朝ごはん屋がつくる、季節のお弁当。西荻窪の朝ごはん屋「野々」が、旬の食材でおかずを10〜13品。新年会・キックオフ・撮影の日にお届けします。1月のご予約受付中。10名様からご注文いただけます。",
  },

  hero: {
    heading: ["朝ごはん屋がつくる、", "季節のお弁当。"],
    lead: ["西荻窪の朝ごはん屋「野々」が、", "旬の食材でおかずを10〜13品。"],
    ...januaryBelowBento,
  },

  ...january,
});

/**
 * 広告ごとの LP の一覧。ここに入れた LP が、/lp/<slug> のページになる（app/lp/[slug]/page.tsx）。
 * LP を足すときは、上と同じ形で 1 枚つくって、ここに加えるだけでよい
 */
export const cateringAdLps: readonly CateringAdLpContent[] = [
  cateringWholesome,
  cateringVariety,
  cateringAsagohanya,
];

/** LP の一覧。フォームのページ・送信完了ページから、見ていた LP へ戻すのに使う（components/catering/ReturnLink.tsx） */
export const cateringLps: readonly CateringLpContent[] = [catering, ...cateringAdLps];
