import Link from "next/link";
import { Heart } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { ListingCard } from "@/components/site/listing-card";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Wishlist" };
export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  await requireRole(["user", "seller"], "/unauthorized");

  const [profileRes, listingsRes] = await Promise.all([
    fetchApi("/api/v1/users/me"),
    fetchApi("/api/v1/listings?page=1&pageSize=50"),
  ]);

  const profileBody = profileRes.ok
    ? await profileRes.json().catch(() => null)
    : null;
  const listingsBody = listingsRes.ok
    ? await listingsRes.json().catch(() => null)
    : null;

  const wishlistIds = new Set(profileBody?.data?.wishlist ?? []);
  const allListings = Array.isArray(listingsBody?.data)
    ? listingsBody.data
    : [];
  const saved = allListings.filter((item) => wishlistIds.has(item.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">My Wishlist</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Items you saved for later viewing or purchase.
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center">
          <Heart className="mx-auto size-8 text-[#7A8E87]" />
          <p className="mt-3 text-sm text-[#4B5E58]">
            Your wishlist is empty.
          </p>
          <Link href="/listings" className="mt-4 inline-block">
            <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
              Browse Listings
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
