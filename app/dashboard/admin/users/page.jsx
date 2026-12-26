import { fetchApi, requireRole } from "@/lib/session";
import { AdminUsersPanel } from "@/components/dashboard/admin-users-panel";

export const metadata = { title: "Manage Users" };
export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/admin/users");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const users = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Users</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Search accounts, promote buyers to sellers, or ban/unban users.
        </p>
      </div>
      <AdminUsersPanel users={users} />
    </div>
  );
}
