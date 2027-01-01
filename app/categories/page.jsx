import Link from "next/link";
import { Layers } from "lucide-react";
import { fetchApi } from "@/lib/session";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export const metadata = {
  title: "Categories",
};

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  let categories = [];
  try {
    const res = await fetchApi("/api/v1/categories");
    const body = res.ok ? await res.json().catch(() => null) : null;
    categories = Array.isArray(body?.data) ? body.data : [];
  } catch {
    categories = [];
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
          Browse by Category
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Explore verified pre-owned products organized by category.
        </p>

        {categories.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
            No categories available yet.
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="flex items-start gap-4 rounded-xl border border-[#E2E8E5] bg-white p-5 transition-colors hover:border-[#22C55E]"
              >
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="size-12 shrink-0 rounded-lg border border-[#E2E8E5] object-cover"
                  />
                ) : (
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#E8F7EE] text-[#0B2D24]">
                    <Layers className="size-6" />
                  </span>
                )}
                <div>
                  <h2 className="text-base font-semibold text-[#0F1F1A]">
                    {cat.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#4B5E58]">
                    {cat.description || "Browse approved listings in this category."}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
