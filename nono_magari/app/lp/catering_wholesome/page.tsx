import type { Metadata } from "next";
import { CateringLp } from "@/components/catering/CateringLp";
import { PageTracker } from "@/components/catering/PageTracker";
import { cateringWholesome } from "@/content/catering";
import { cateringLpMetadata } from "@/lib/catering-lp";

export const metadata: Metadata = cateringLpMetadata(cateringWholesome);

/**
 * 1月用の LP。中身は /catering と同じ組み立てで、期間限定の価格を出さず、新年の呼びかけを添えている
 * （違うところは content/catering.ts の cateringWholesome）。
 * 「フォームでお見積り」から先（/catering/apply・/catering/thanks）は /catering と共通
 */
export default function Page() {
  return (
    <>
      <PageTracker page="lp" />
      <CateringLp lp={cateringWholesome} />
    </>
  );
}
