// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";

import { IndexOverview } from "@/dashboards/pricing/IndexOverview";

export const metadata: Metadata = { title: "Pricing · Index" };

export default function PricingPage() {
  return <IndexOverview />;
}
