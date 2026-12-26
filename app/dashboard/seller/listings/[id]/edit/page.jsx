import { notFound, redirect } from "next/navigation";
import { fetchApi, requireRole } from "@/lib/session";
import { SellerListingForm } from "@/components/dashboard/seller-listing-form";

export const metadata = { title: "Edit Listing" };
export const dynamic = "force-dynamic";

export default async function EditListingPage({ params }) {
  const user = await requireRole(["seller", "admin"], "/unauthorized");
  if (user.role === "seller" && user.sellerStatus !== "approved") {
    redirect("/dashboard/seller");
  }

  const { id } = await params;
  const [listingRes, catRes] = await Promise.all([
    fetchApi(`/api/v1/listings/mine/${id}`),
    fetchApi("/api/v1/categories"),
  ]);

  if (!listingRes.ok) notFound();
  const listingBody = await listingRes.json().catch(() => null);
  const listing = listingBody?.data;
  if (!listing) notFound();

  const catBody = catRes.ok ? await catRes.json().catch(() => null) : null;
  const categories = Array.isArray(catBody?.data) ? catBody.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Edit Listing</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Update your listing details and images.
        </p>
      </div>

      <SellerListingForm categories={categories} initialListing={listing} />
    </div>
  );
}
