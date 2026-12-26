import { fetchApi } from "@/lib/session";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ListingsBrowser } from "@/components/site/listings-browser";

export const metadata = {
  title: "Browse Listings",
};

export const dynamic = "force-dynamic";

export default async function ListingsPage({ searchParams }) {
  const params = await searchParams;
  const qs = new URLSearchParams();
  const keys = [
    "q",
    "categoryId",
    "condition",
    "location",
    "minPrice",
    "maxPrice",
    "sort",
    "page",
  ];
  for (const key of keys) {
    const val = params?.[key];
    if (typeof val === "string" && val.trim()) {
      qs.set(key, val.trim());
    }
  }
  if (!qs.has("pageSize")) {
    qs.set("pageSize", "12");
  }

  let listings = [];
  let pagination = null;
  let categories = [];

  try {
    const [listingsRes, categoriesRes] = await Promise.all([
      fetchApi(`/api/v1/listings?${qs.toString()}`),
      fetchApi("/api/v1/categories"),
    ]);

    const listingsBody = listingsRes.ok
      ? await listingsRes.json().catch(() => null)
      : null;
    const categoriesBody = categoriesRes.ok
      ? await categoriesRes.json().catch(() => null)
      : null;

    listings = Array.isArray(listingsBody?.data) ? listingsBody.data : [];
    pagination = listingsBody?.pagination ?? null;
    categories = Array.isArray(categoriesBody?.data) ? categoriesBody.data : [];
  } catch {
    listings = [];
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex-1">
        <ListingsBrowser
          listings={listings}
          pagination={pagination}
          categories={categories}
          initialFilters={params ?? {}}
        />
      </main>
      <Footer />
    </div>
  );
}
