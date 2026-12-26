import Link from "next/link";
import { redirect } from "next/navigation";
import { PlusCircle } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { Button } from "@/components/ui/button";
import { SellerListingsTable } from "@/components/dashboard/seller-listings-table";

export const metadata = { title: "My Listings" };
export const dynamic = "force-dynamic";

export default async function SellerListingsPage() {
  const user = await requireRole(["seller", "admin"], "/unauthorized");
  if (user.role === "seller" && user.sellerStatus !== "approved") {
    redirect("/dashboard/seller");
  }

  const res = await fetchApi("/api/v1/listings/mine?page=1&pageSize=30");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const listings = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1F1A]">My Listings</h1>
          <p className="mt-1 text-sm text-[#4B5E58]">
            Manage your pre-owned product listings.
          </p>
        </div>
        <Link href="/dashboard/seller/listings/create">
          <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
            <PlusCircle className="mr-2 size-4" />
            Create Listing
          </Button>
        </Link>
      </div>

      <SellerListingsTable listings={listings} />
    </div>
  );
}
