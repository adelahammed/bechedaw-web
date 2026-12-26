import { fetchApi } from "@/lib/session";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { HomeSections } from "@/components/site/home-sections";

export const dynamic = "force-dynamic";

async function loadHomeData() {
  try {
    const [featuredRes, categoriesRes] = await Promise.all([
      fetchApi("/api/v1/listings/featured"),
      fetchApi("/api/v1/categories"),
    ]);

    const featuredBody = featuredRes.ok
      ? await featuredRes.json().catch(() => null)
      : null;
    const categoriesBody = categoriesRes.ok
      ? await categoriesRes.json().catch(() => null)
      : null;

    return {
      featuredListings: Array.isArray(featuredBody?.data)
        ? featuredBody.data
        : [],
      categories: Array.isArray(categoriesBody?.data)
        ? categoriesBody.data
        : [],
    };
  } catch {
    return { featuredListings: [], categories: [] };
  }
}

export default async function HomePage() {
  const { featuredListings, categories } = await loadHomeData();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex-1">
        <HomeSections
          featuredListings={featuredListings}
          categories={categories}
        />
      </main>
      <Footer />
    </div>
  );
}
