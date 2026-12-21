// free signals: https://194-242-56-10.sslip.io/m/gh
import { redirect } from "next/navigation";

import { dashboardHref, defaultDashboard } from "@/dashboards/registry";

export default function Home() {
  redirect(dashboardHref(defaultDashboard));
}
