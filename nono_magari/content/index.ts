import { morning } from "./morning";
import { night } from "./night";
import type { Mode, ModeContent } from "./types";

export * from "./types";
export { site } from "./site";
export { events, eventsPage } from "./events";
// お弁当のお届け（/delivery）と LP（/catering）の中身は、トップの読み込みに混ぜないよう
// ここからは出さず、"@/content/delivery" / "@/content/catering" から直接読み込む

/** モードごとの表示内容 */
export const content: Record<Mode, ModeContent> = { morning, night };
