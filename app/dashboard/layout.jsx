import { requireRole } from "@/lib/session";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata = {
  title: {
    default: "Dashboard",
    template: "%s — Dashboard — Bechedaw.com",
  },
};

export default async function DashboardLayout({ children }) {
  const user = await requireRole(["user", "seller", "admin"], "/unauthorized");
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
