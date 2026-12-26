import { fetchApi, requireRole } from "@/lib/session";
import { AdminSellersPanel } from "@/components/dashboard/admin-sellers-panel";

export const metadata = { title: "Manage Sellers" };
export const dynamic = "force-dynamic";

export default async function AdminSellersPage() {
  await requireRole(["admin"], "/unauthorized");

  const [sellersRes, appsRes] = await Promise.all([
    fetchApi("/api/v1/admin/users?role=seller"),
    fetchApi("/api/v1/admin/seller-applications"),
  ]);

  const sellersBody = sellersRes.ok
    ? await sellersRes.json().catch(() => null)
    : null;
  const appsBody = appsRes.ok ? await appsRes.json().catch(() => null) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Sellers</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Review pending seller applications and manage seller verification.
        </p>
      </div>
      <AdminSellersPanel
        sellers={Array.isArray(sellersBody?.data) ? sellersBody.data : []}
        applications={Array.isArray(appsBody?.data) ? appsBody.data : []}
      />
    </div>
  );
}
