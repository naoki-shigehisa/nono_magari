import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CateringLp } from "@/components/catering/CateringLp";
import { PageTracker } from "@/components/catering/PageTracker";
import { cateringAdLps } from "@/content/catering";
import { cateringLpMetadata } from "@/lib/catering-lp";

type Props = { params: Promise<{ slug: string }> };

/**
 * 広告ごとの LP（/lp/<slug>）。どの LP もこの 1 ファイルで出していて、中身は /catering と同じ組み立て
 * （訴求ごとに違うところは content/catering.ts の cateringAdLps）。
 * LP を足すときは cateringAdLps に 1 枚加えるだけで、ここは触らない。
 * 「フォームでお見積り」から先（/catering/apply・/catering/thanks）は /catering と共通
 */
const findLp = (slug: string) => cateringAdLps.find((lp) => lp.slug === slug);

/** 一覧にある LP だけを、ビルドのときにページにする。一覧にない名前は 404 */
export const dynamicParams = false;

export function generateStaticParams() {
  return cateringAdLps.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lp = findLp((await params).slug);
  return lp ? cateringLpMetadata(lp) : {};
}

export default async function Page({ params }: Props) {
  const lp = findLp((await params).slug);
  if (!lp) notFound();
  return (
    <>
      <PageTracker page="lp" />
      <CateringLp lp={lp} />
    </>
  );
}
