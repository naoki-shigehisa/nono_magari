/**
 * セクション共通の寸法。
 * 色はここではなく app/globals.css の CSS 変数にある（朝と夜の切替もそこ）。
 */

/** 本文を載せる幅。写真だけはここからはみ出して画面の端まで使うことがある */
export const CONTENT_WIDTH = "max-w-[1120px]";

/**
 * 広い画面（幅 1024px 以上）で、本文の幅を 12 に割る。セクション（左 5 : 右 7）と同じ割り方・同じ間隔。
 * 実績の文章を、ページのほかの部分と同じ縦の線に揃えるために使う
 */
export const CONTENT_GRID_LG = "lg:mx-auto lg:max-w-[1120px] lg:grid lg:grid-cols-12 lg:gap-x-10";

/** 各セクション共通の左右余白 */
export const SECTION_X = "px-6 sm:px-10";
