/** 画面のモード。ヒーローの Morning / Night 切替で切り替わる */
export type Mode = "morning" | "night";

/**
 * 写真。width / height は元画像の縦横（px）で、切り抜かずに元の縦横比のまま表示するために使う。
 * 縦長か横長かで、置き方も変わる。
 */
export type Photo = { src: string; alt: string; width: number; height: number };

export type MenuGroup = {
  /** 冷菜 / 温菜 / 〇〇定食 など。省略時は見出しなし */
  title?: string;
  items: string[];
};

export type PastMenu = {
  /** 日付（例: 2026/1/30）。タブの表示に使う */
  date: string;
  /** PRE-OPENING などの補足ラベル */
  label?: string;
  /** 写真（あれば） */
  image?: Photo;
  /** 料理 */
  food: MenuGroup[];
  /** 日本酒（酒場のみ） */
  sake?: string[];
};

/** 見出し + 本文 + 写真 のセクション。見出しと本文は縦書きで表示する */
export type ConceptSection = {
  /** 見出し。読点（、）のところで行（列）が変わる */
  title: string;
  /** 1 要素 = 1 行。縦書きでは 1 行が 1 列になり、折り返さない */
  lines: readonly string[];
  /**
   * 朝も夜も、どのセクションでも同じ大きさの縦長の枠（4:5）に揃えて表示する。枠に合わない分は端が切れる。
   * 横長の写真は左右が大きく切れるので、focus（CSS の object-position。例: "70% 50%"）で残したいところを決める。
   * 省略すると真ん中を残す
   */
  image: Photo & { focus?: string };
};

/** 店舗情報（NEXT OPEN / 営業時間 / 住所 など） */
export type ShopInfo = {
  name: string;
  /** 店名の下に添える短い紹介文。1 要素 = 1 行。省略可 */
  description?: string[];
  /** 次回の営業日。「NEXT OPEN」の下に大きく表示する（例: 2027年1月9日） */
  nextOpen: string;
  /**
   * 次回の営業日の下に小さく添える案内（予約や営業の詳細は Instagram で、など）。省略可。
   * before + link + after で 1 文になり、link のところだけが Instagram へのリンクになる
   */
  nextOpenNote?: { before: string; link: string; after: string };
  /**
   * 営業の案内（ご予約の方法・席数・価格の目安など）。次回の営業日のすぐ下に、小さな見出し付きで並べる。省略可。
   * 分かっていることだけを書く（書かなかった項目は出ない）
   */
  guide?: { label: string; text: string }[];
  /** 営業時間・住所など。1 要素 = 1 行 */
  lines: string[];
};

/** モードごとに表示する内容一式 */
export type ModeContent = {
  concepts: ConceptSection[];
  pastMenus: PastMenu[];
  info: ShopInfo;
};

/** 実績の写真。caption は、縦長・正方形の写真の横に縦書きで添える文（1 要素 = 1 行。省略可） */
export type WorkPhoto = Photo & { caption?: string[] };

/** 実績のメニュー 1 まとまり */
export type WorkMenu = {
  title?: string;
  /**
   * list（既定）: 品名と値段を点線でつなぐ横書きの一覧
   * oshinagaki: お弁当の掛け紙と同じ、1 品 1 行の縦書き（値段は出さない）
   */
  layout?: "list" | "oshinagaki";
  items: { name: string; price?: string }[];
};

/**
 * 実績 1 件。イベントへの出店（content/events.ts）と、お弁当のお届け（content/delivery.ts）で
 * 同じ形を使い、同じ見た目（components/WorkEntry.tsx）で並べる
 */
export type Work = {
  /** 日付（例: 2026/9/23）。分からないときは省略 */
  date?: string;
  /** EVENT / CATERING などの補足ラベル */
  label?: string;
  title: string;
  /** 会場・お届け先（お弁当のお届けでは、区か最寄り駅まで）。省略可 */
  place?: string;
  /** どんな場面だったか（例: 職場の懇親会）。お届け先の横に添える。省略可 */
  occasion?: string;
  /** 概要。1 要素 = 1 行 */
  description: string[];
  /** 関連リンク（イベント公式サイトなど） */
  link?: { label: string; url: string };
  /** 数字で見せる実績（例: フード 約400食） */
  stats?: { label: string; value: string }[];
  /** 提供したメニュー */
  menu?: WorkMenu[];
  /** メニュー表の写真。メニューの一覧のすぐ下に、文章の幅で小さく載せる。caption を付けると写真の下に添える */
  menuPhoto?: WorkPhoto;
  /** 写真。1 枚目を画面の端から大きく表示する */
  images: WorkPhoto[];
};

/**
 * 弁当ケータリングの LP（/lp 以下。広告ごとに 1 枚）で、LP ごとに変わるところ（content/catering.ts）。
 * ここにないもの（お届け実績・お弁当のこと・ご注文の条件・ご注文の流れ・フォーム）は、どの LP も同じものを使う
 */
export type CateringLpContent = {
  /** URL の終わりになる名前（/lp/<slug>） */
  slug: string;
  paths: {
    /** LP の URL */
    lp: string;
  };
  /**
   * ファーストビューの見た目。元にした広告の見た目に合わせる（広告を押した先で、同じものが続いて見えるように）。
   * - wood（書かなければこれ）: 木の天板に、切り抜いた弁当を置く。文字は生成り
   * - photo: 広告と同じ弁当の写真を敷く。上のほうを白くかすませて見出しを置き、数字の列は写真の下に置く
   */
  look?: "wood" | "photo";
  /** タイトルと説明文（リンクを貼ったときに出る） */
  meta: { title: string; description: string };
  /** ファーストビュー。広告のクリエイティブ（CR）と同じ順番・同じ文言にする */
  hero: {
    heading: readonly string[];
    lead: readonly string[];
    /** 季節・場面の呼びかけ。ファーストビューと、ページの終わりに出る。省略可 */
    occasion?: string;
    /** ご予約の案内（例: 1月のご予約受付中）。呼びかけに続けて、太い字で出す。省略可 */
    notice?: string;
    /** 大きく出す価格（look が wood のときだけ出る）。価格を facts の 1 列として書く LP では省く */
    price?: {
      /** 期間限定の価格の期限（例: 12月まで）。campaign と組で書く */
      until?: string;
      /** 価格の前に付ける語（通常 / 1人） */
      regularLabel: string;
      regular: string;
      /** 期間限定の価格。書かなければ、通常の価格だけを大きく出す */
      campaign?: string;
      unit: string;
    };
    /** 1 要素 = 1 列。large が大きい行、ほかは小さい行 */
    facts: readonly { lines: readonly { text: string; large?: boolean }[] }[];
  };
  cta: {
    /** ボタン群の下に小さく添える行。1 行 = 配列 1 つで、要素の境目でだけ折り返す */
    notes: readonly (readonly string[])[];
  };
  order: {
    /** 「ご注文について」の表。1 件 = 1 行 */
    rows: readonly { label: string; lines: readonly string[] }[];
  };
};
