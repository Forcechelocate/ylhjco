// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";

import { CompareDashboard } from "@/dashboards/compare/CompareDashboard";

export const metadata: Metadata = { title: "Compare" };

export default function ComparePage() {
  return <CompareDashboard />;
}
