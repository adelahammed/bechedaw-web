import Link from "next/link";
import { MapPin, Tag } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CONDITION_STYLES = {
  new: "bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]/20",
  "like-new": "bg-[#E8F7EE] text-[#0B2D24] border-[#0B2D24]/20",
  used: "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20",
  refurbished: "bg-[#F8FAF9] text-[#4B5E58] border-[#E2E8E5]",
};

export function ListingCard({ listing }) {
  const imageSrc = listing.images?.[0] || "/logo.png";
  const conditionClass =
    CONDITION_STYLES[listing.condition] ?? CONDITION_STYLES.used;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8E5] bg-white transition-shadow hover:shadow-md">
      <Link
        href={`/listings/${listing.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8FAF9]"
      >
        <img
          src={imageSrc}
          alt={listing.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {listing.isFeatured ? (
          <span className="absolute top-2.5 left-2.5 rounded-md bg-[#22C55E] px-2 py-0.5 text-[11px] font-semibold text-[#0B2D24]">
            Featured
          </span>
        ) : null}
        <Badge
          variant="outline"
          className={`absolute top-2.5 right-2.5 capitalize ${conditionClass}`}
        >
          {listing.condition}
        </Badge>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#7A8E87]">
          <span className="inline-flex items-center gap-1 truncate">
            <Tag className="size-3.5 text-[#22C55E]" />
            {listing.categoryName || "General"}
          </span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="size-3.5" />
            {listing.location}
          </span>
        </div>

        <Link href={`/listings/${listing.id}`} className="mt-2">
          <h3 className="line-clamp-1 text-base font-semibold text-[#0F1F1A] group-hover:text-[#0B2D24]">
            {listing.title}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-5 text-[#4B5E58]">
          {listing.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8E5] pt-3">
          <div>
            <span className="text-base font-bold text-[#0B2D24]">
              {formatPrice(listing.price)}
            </span>
            <p className="text-[11px] text-[#7A8E87]">
              {typeof listing.quantity === "number" ? listing.quantity : 1} in
              stock
            </p>
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button
              size="sm"
              className="h-8 bg-[#0B2D24] px-3 text-xs text-white hover:bg-[#14453A]"
            >
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8E5] bg-white">
      <div className="aspect-[4/3] w-full animate-pulse bg-[#E8F7EE]" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/2 animate-pulse rounded bg-[#E2E8E5]" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#E2E8E5]" />
        <div className="h-3 w-full animate-pulse rounded bg-[#E8F7EE]" />
        <div className="flex justify-between pt-2">
          <div className="h-5 w-20 animate-pulse rounded bg-[#E2E8E5]" />
          <div className="h-8 w-24 animate-pulse rounded bg-[#E2E8E5]" />
        </div>
      </div>
    </div>
  );
}
