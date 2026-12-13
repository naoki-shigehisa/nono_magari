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
  lines: string[];
  /** どのセクションでも同じ大きさの枠（縦長は 4:5、横長は 3:2）に揃えて表示する。枠に合わない分は端が少し切れる */
  image: Photo;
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
  /** 営業時間・住所など。1 要素 = 1 行 */
  lines: string[];
};

/** モードごとに表示する内容一式 */
export type ModeContent = {
  concepts: ConceptSection[];
  pastMenus: PastMenu[];
  info: ShopInfo;
};

/** 出店・イベントなどの実績 1 件 */
export type Work = {
  /** 日付（例: 2026/9/23） */
  date: string;
  /** EVENT / CATERING などの補足ラベル */
  label?: string;
  title: string;
  /** 会場 */
  place: string;
  /** 概要。1 要素 = 1 行 */
  description: string[];
  /** 関連リンク（イベント公式サイトなど） */
  link?: { label: string; url: string };
  /** 数字で見せる実績（例: フード 約400食） */
  stats?: { label: string; value: string }[];
  /** 提供したメニュー */
  menu?: { title?: string; items: { name: string; price?: string }[] }[];
  /** 写真。1 枚目を大きく表示する */
  images: Photo[];
};
