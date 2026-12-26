import { fetchApi, requireRole } from "@/lib/session";
import { AdminCategoriesPanel } from "@/components/dashboard/admin-categories-panel";

export const metadata = { title: "Manage Categories" };
export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/categories/all");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const categories = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">
          Manage Categories
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Create, activate/deactivate, or delete product categories.
        </p>
      </div>
      <AdminCategoriesPanel categories={categories} />
    </div>
  );
}
