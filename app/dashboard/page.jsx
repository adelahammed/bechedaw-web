import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/session";
import { dashboardPathForRole } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
  const user = await getServerSession();
  if (!user) {
    redirect("/login");
  }
  redirect(dashboardPathForRole(user.role));
}
