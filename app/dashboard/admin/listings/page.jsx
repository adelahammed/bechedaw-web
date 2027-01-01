import { fetchApi, requireRole } from "@/lib/session";
import { AdminListingsPanel } from "@/components/dashboard/admin-listings-panel";

export const metadata = { title: "Manage Listings" };
export const dynamic = "force-dynamic";

export default async function AdminListingsPage({ searchParams }) {
  await requireRole(["admin"], "/unauthorized");

  const params = await searchParams;
  const qs = new URLSearchParams();
  qs.set("page", "1");
  qs.set("pageSize", "50");
  for (const key of ["q", "status", "categoryId", "condition", "sort"]) {
    const val = params?.[key];
    if (typeof val === "string" && val.trim()) {
      qs.set(key, val.trim());
    }
  }

  const [listingsRes, categoriesRes] = await Promise.all([
    fetchApi(`/api/v1/admin/listings?${qs.toString()}`),
    fetchApi("/api/v1/categories/all"),
  ]);

  const listingsBody = listingsRes.ok
    ? await listingsRes.json().catch(() => null)
    : null;
  const categoriesBody = categoriesRes.ok
    ? await categoriesRes.json().catch(() => null)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Listings</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Search, filter, sort, approve, feature, or remove listings.
        </p>
      </div>
      <AdminListingsPanel
        listings={Array.isArray(listingsBody?.data) ? listingsBody.data : []}
        categories={Array.isArray(categoriesBody?.data) ? categoriesBody.data : []}
        initialFilters={params ?? {}}
      />
    </div>
  );
}
