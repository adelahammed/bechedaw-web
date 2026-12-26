import { ShieldCheck, Users, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-[#E8F7EE] px-3 py-1 text-xs font-semibold text-[#0B2D24]">
          About Bechedaw.com
        </span>
        <h1 className="mt-3 text-3xl font-bold text-[#0F1F1A] sm:text-4xl">
          Making Pre-Owned Commerce Safe and Organized
        </h1>
        <p className="mt-4 text-base leading-7 text-[#4B5E58]">
          Bechedaw.com is a community-driven buy-and-sell marketplace built to
          replace fragmented social media groups with verified sellers,
          moderated listings, structured search, and secure Stripe payments.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
            <ShieldCheck className="size-7 text-[#22C55E]" />
            <h2 className="mt-3 text-base font-semibold text-[#0F1F1A]">
              Verified Sellers
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5E58]">
              Every seller application is reviewed by our admin team before
              they can list products.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
            <CheckCircle2 className="size-7 text-[#22C55E]" />
            <h2 className="mt-3 text-base font-semibold text-[#0F1F1A]">
              Moderated Quality
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5E58]">
              Listings are approved by admins to ensure accurate descriptions
              and fair pricing.
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
            <Users className="size-7 text-[#22C55E]" />
            <h2 className="mt-3 text-base font-semibold text-[#0F1F1A]">
              Community Trust
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5E58]">
              Buyers can leave verified reviews only after receiving their
              delivered orders.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
