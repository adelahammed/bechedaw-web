import { redirect } from "next/navigation";
import { fetchApi, requireRole } from "@/lib/session";
import { SellerListingForm } from "@/components/dashboard/seller-listing-form";

export const metadata = { title: "Create Listing" };
export const dynamic = "force-dynamic";

export default async function CreateListingPage() {
  const user = await requireRole(["seller", "admin"], "/unauthorized");
  if (user.role === "seller" && user.sellerStatus !== "approved") {
    redirect("/dashboard/seller");
  }

  const res = await fetchApi("/api/v1/categories");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const categories = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Create Listing</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          New listings are saved as pending until approved by an admin.
        </p>
      </div>

      <SellerListingForm categories={categories} />
    </div>
  );
}
