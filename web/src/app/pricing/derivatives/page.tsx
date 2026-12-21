// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { Suspense } from "react";

import { DerivativesPage } from "@/dashboards/pricing/DerivativesPage";

export const metadata: Metadata = { title: "Pricing · Derivatives" };

export default function Page() {
  return (
    <Suspense>
      <DerivativesPage />
    </Suspense>
  );
}
