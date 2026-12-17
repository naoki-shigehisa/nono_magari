import type { Metadata } from "next";
import { CateringLp } from "@/components/catering/CateringLp";
import { PageTracker } from "@/components/catering/PageTracker";
import { catering } from "@/content/catering";
import { cateringLpMetadata } from "@/lib/catering-lp";

export const metadata: Metadata = cateringLpMetadata(catering);

export default function Page() {
  return (
    <>
      <PageTracker page="lp" />
      <CateringLp lp={catering} />
    </>
  );
}
