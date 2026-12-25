import { CateringShell } from "@/components/catering/CateringShell";
import { cateringAdLps } from "@/content/catering";

/**
 * LP（/lp 以下）の外枠。フォームのページ（/catering 以下）と同じ明朝体と Meta ピクセルを使う
 * （components/catering/CateringShell.tsx）。
 * 地の色は、LP の見た目（content/catering.ts の look）に合わせる。木の天板の広告の LP は木目、
 * 写真の広告の LP は生成りの面（木目の画像を読み込まない）。
 */
type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

export default async function LpLayout({ children, params }: Props) {
  const { slug } = await params;
  const lp = cateringAdLps.find((item) => item.slug === slug);
  return <CateringShell surface={lp?.look === "photo" ? "paper" : "wood"}>{children}</CateringShell>;
}
