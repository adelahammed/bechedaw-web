import { notFound } from "next/navigation";
import { CheckCircle2, Eye, MapPin, Star, Tag } from "lucide-react";

import { fetchApi, getServerSession } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Badge } from "@/components/ui/badge";
import { ListingDetailActions } from "@/components/site/listing-detail-actions";

export const dynamic = "force-dynamic";

export default async function ListingDetailsPage({ params }) {
  const { id } = await params;
  const [listingRes, reviewsRes, user] = await Promise.all([
    fetchApi(`/api/v1/listings/${id}`),
    fetchApi(`/api/v1/reviews/listing/${id}`),
    getServerSession(),
  ]);

  if (!listingRes.ok) {
    notFound();
  }

  const listingBody = await listingRes.json().catch(() => null);
  const listing = listingBody?.data;
  if (!listing) {
    notFound();
  }

  const reviewsBody = reviewsRes.ok
    ? await reviewsRes.json().catch(() => null)
    : null;
  const reviews = Array.isArray(reviewsBody?.data) ? reviewsBody.data : [];

  let wishlisted = false;
  if (user) {
    const profileRes = await fetchApi("/api/v1/users/me");
    const profileBody = profileRes.ok
      ? await profileRes.json().catch(() => null)
      : null;
    const list = profileBody?.data?.wishlist;
    if (Array.isArray(list)) {
      wishlisted = list.includes(listing.id);
    }
  }

  const images =
    Array.isArray(listing.images) && listing.images.length > 0
      ? listing.images
      : ["/logo.png"];

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#E2E8E5] bg-white">
              <img
                src={images[0]}
                alt={listing.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {images.length > 1 ? (
              <div className="grid grid-cols-4 gap-3">
                {images.slice(1, 5).map((img, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-lg border border-[#E2E8E5] bg-white"
                  >
                    <img
                      src={img}
                      alt={`${listing.title} ${idx + 2}`}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-[#E8F7EE] text-[#0B2D24] capitalize">
                  {listing.condition}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs text-[#7A8E87]">
                  <Tag className="size-3.5 text-[#22C55E]" />
                  {listing.categoryName || "General"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#7A8E87]">
                  <Eye className="size-3.5" />
                  {listing.views} views
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold text-[#0F1F1A]">
                {listing.title}
              </h1>

              <p className="mt-2 text-3xl font-bold text-[#0B2D24]">
                {formatPrice(listing.price)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#4B5E58]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-[#22C55E]" />
                  {listing.location}
                </span>
                <span>Posted {formatDate(listing.createdAt)}</span>
                <span className="font-medium text-[#0B2D24]">
                  {typeof listing.quantity === "number" ? listing.quantity : 1}{" "}
                  available
                </span>
              </div>

              <div className="mt-5 border-t border-[#E2E8E5] pt-5">
                <h2 className="text-sm font-semibold text-[#0F1F1A]">
                  Description
                </h2>
                <p className="mt-2 text-sm leading-6 whitespace-pre-line text-[#4B5E58]">
                  {listing.description}
                </p>
              </div>

              {listing.seller ? (
                <div className="mt-5 rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0F1F1A]">
                        {listing.seller.name}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#4B5E58]">
                        <span className="inline-flex items-center gap-1 font-medium text-[#0B2D24]">
                          <Star className="size-3.5 fill-[#22C55E] text-[#22C55E]" />
                          {listing.seller.avgRating || "New"}
                        </span>
                        <span>({listing.seller.reviewCount} reviews)</span>
                      </div>
                    </div>
                    {listing.seller.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-xs font-semibold text-[#16A34A]">
                        <CheckCircle2 className="size-3.5" />
                        Verified Seller
                      </span>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <ListingDetailActions
                listing={listing}
                user={user}
                initialWishlisted={wishlisted}
              />
            </div>
          </div>
        </div>

        <section className="mt-10 rounded-xl border border-[#E2E8E5] bg-white p-6">
          <h2 className="text-lg font-bold text-[#0F1F1A]">
            Buyer Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="mt-2 text-sm text-[#4B5E58]">
              No reviews for this item yet.
            </p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0F1F1A]">
                      {rev.reviewerName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2D24]">
                      <Star className="size-3.5 fill-[#22C55E] text-[#22C55E]" />
                      {rev.rating}/5
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#4B5E58]">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
