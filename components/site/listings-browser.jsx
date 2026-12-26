"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ListingCard } from "./listing-card";

const CONDITIONS = [
  { value: "", label: "All Conditions" },
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

const SORTS = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export function ListingsBrowser({
  listings,
  pagination,
  categories,
  initialFilters,
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialFilters.q ?? "");
  const [categoryId, setCategoryId] = useState(initialFilters.categoryId ?? "");
  const [condition, setCondition] = useState(initialFilters.condition ?? "");
  const [location, setLocation] = useState(initialFilters.location ?? "");
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice ?? "");
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice ?? "");
  const [sort, setSort] = useState(initialFilters.sort ?? "newest");

  function applyFilters(nextPage = 1) {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (categoryId) params.set("categoryId", categoryId);
    if (condition) params.set("condition", condition);
    if (location.trim()) params.set("location", location.trim());
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort && sort !== "newest") params.set("sort", sort);
    if (nextPage > 1) params.set("page", String(nextPage));

    const qs = params.toString();
    router.push(qs ? `/listings?${qs}` : "/listings");
  }

  function handleReset() {
    setQ("");
    setCategoryId("");
    setCondition("");
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    router.push("/listings");
  }

  const currentPage = pagination?.page ?? 1;
  const totalPages = pagination?.totalPages ?? 0;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
            Browse Listings
          </h1>
          <p className="mt-1 text-sm text-[#4B5E58]">
            {pagination?.totalItems ?? listings.length} approved item
            {(pagination?.totalItems ?? listings.length) === 1 ? "" : "s"} found
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters(1);
        }}
        className="mt-6 rounded-xl border border-[#E2E8E5] bg-white p-4 sm:p-5"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title or description..."
              className="h-10 border-[#E2E8E5] bg-[#F8FAF9] pl-9"
            />
          </div>

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="h-10 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A]"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="h-10 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A]"
          >
            {CONDITIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (e.g. Dhaka)"
            className="h-10 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min price (BDT)"
            className="h-10 border-[#E2E8E5] bg-[#F8FAF9]"
          />

          <Input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price (BDT)"
            className="h-10 border-[#E2E8E5] bg-[#F8FAF9]"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A]"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <Button
              type="submit"
              className="h-10 flex-1 bg-[#0B2D24] text-white hover:bg-[#14453A]"
            >
              <Filter className="mr-2 size-4" />
              Apply
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="h-10 border-[#E2E8E5] text-[#4B5E58]"
            >
              Reset
            </Button>
          </div>
        </div>
      </form>

      {listings.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[#E2E8E5] bg-white p-12 text-center">
          <p className="text-base font-semibold text-[#0F1F1A]">
            No listings matched your filters
          </p>
          <p className="mt-1 text-sm text-[#4B5E58]">
            Try adjusting your search keywords, price range, or category.
          </p>
          <Button
            type="button"
            onClick={handleReset}
            className="mt-4 bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}

      {totalPages > 1 ? (
        <Pagination className="mt-10">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) applyFilters(currentPage - 1);
                }}
                aria-disabled={currentPage <= 1}
              />
            </PaginationItem>
            {pages.map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={p === currentPage}
                  onClick={(e) => {
                    e.preventDefault();
                    applyFilters(p);
                  }}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) applyFilters(currentPage + 1);
                }}
                aria-disabled={currentPage >= totalPages}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ) : null}
    </div>
  );
}
