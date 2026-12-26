import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export const metadata = {
  title: "Terms & Policies",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0F1F1A]">
          Terms & Marketplace Policies
        </h1>
        <div className="mt-6 space-y-5 rounded-xl border border-[#E2E8E5] bg-white p-6 text-sm leading-6 text-[#4B5E58]">
          <section>
            <h2 className="text-base font-semibold text-[#0F1F1A]">
              1. Seller Verification
            </h2>
            <p className="mt-1">
              Sellers must submit accurate business details and identification
              for admin review before listing items on Bechedaw.com.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#0F1F1A]">
              2. Listing Moderation
            </h2>
            <p className="mt-1">
              All listings enter a pending state and must be approved by an
              admin before appearing in search results.
            </p>
          </section>
          <section>
            <h2 className="text-base font-semibold text-[#0F1F1A]">
              3. Payments & Reviews
            </h2>
            <p className="mt-1">
              Payments are verified server-side via Stripe. Buyers may submit
              one review per order after marking delivery complete.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
