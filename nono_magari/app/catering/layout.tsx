import { CateringShell } from "@/components/catering/CateringShell";

/**
 * /catering 以下（LP から進む、フォームのページと送信完了ページ）だけに効く設定。
 * LP と同じ明朝体・木目の背景・Meta ピクセルを使う（components/catering/CateringShell.tsx）。
 * LP そのものは /lp 以下にある（app/lp/[slug]）。
 */
export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return <CateringShell>{children}</CateringShell>;
}
