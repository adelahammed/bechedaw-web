"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ListingCard } from "./listing-card";

const STEPS = [
  {
    step: "01",
    title: "Create Your Account",
    desc: "Register as a buyer or apply as a verified seller in minutes.",
  },
  {
    step: "02",
    title: "List or Browse Goods",
    desc: "Discover moderated pre-owned items with clear pricing and condition.",
  },
  {
    step: "03",
    title: "Pay Securely Online",
    desc: "Checkout through Stripe with verified server-side confirmation.",
  },
  {
    step: "04",
    title: "Receive & Review",
    desc: "Mark delivery complete and share trusted feedback for the community.",
  },
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    desc: "Every seller account is reviewed and approved by platform admins.",
  },
  {
    icon: CheckCircle2,
    title: "Moderated Listings",
    desc: "Listings go through quality checks before appearing publicly.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "No risky manual transfers—pay safely via Stripe Checkout.",
  },
  {
    icon: Star,
    title: "Community Reviews",
    desc: "Verified buyers rate completed orders to build seller trust.",
  },
  {
    icon: Bot,
    title: "AI Shopping Assistant",
    desc: "Ask Bechedaw Assistant to find products matching your budget.",
  },
];

const TESTIMONIALS = [
  {
    name: "Arif Rahman",
    role: "Buyer in Dhaka",
    quote:
      "Found a like-new laptop well below retail price. Having verified sellers and Stripe checkout made me feel completely safe.",
  },
  {
    name: "Nusrat Jahan",
    role: "Verified Seller",
    quote:
      "My home studio gear sold within two days. The seller dashboard keeps all orders and payouts super organized.",
  },
  {
    name: "Tariq Hasan",
    role: "Buyer in Chattogram",
    quote:
      "The AI assistant helped me compare options under my budget in seconds instead of scrolling endless groups.",
  },
];

export function HomeSections({ featuredListings, categories }) {
  return (
    <div>
      <section className="border-b border-[#E2E8E5] bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F7EE] px-3.5 py-1 text-xs font-semibold text-[#0B2D24]">
              <Sparkles className="size-3.5 text-[#22C55E]" />
              Trusted Community Marketplace
            </span>
            <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-[#0F1F1A] sm:text-5xl">
              Buy & Sell Pre-Owned Goods with{" "}
              <span className="text-[#22C55E]">Confidence</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#4B5E58]">
              Bechedaw.com replaces unverified social groups with approved
              sellers, moderated listings, structured search, and secure Stripe
              payments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register">
                <Button className="h-11 bg-[#0B2D24] px-6 text-sm font-semibold text-white hover:bg-[#14453A]">
                  Start Selling
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/listings">
                <Button
                  variant="outline"
                  className="h-11 border-[#E2E8E5] px-6 text-sm font-semibold text-[#0B2D24] hover:bg-[#E8F7EE]"
                >
                  Explore Listings
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-5">
              <UserCheck className="size-7 text-[#22C55E]" />
              <p className="mt-3 text-lg font-bold text-[#0F1F1A]">
                100% Verified
              </p>
              <p className="mt-1 text-xs leading-5 text-[#4B5E58]">
                Admin-approved sellers before any listing goes live.
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8E5] bg-[#E8F7EE] p-5">
              <ShieldCheck className="size-7 text-[#0B2D24]" />
              <p className="mt-3 text-lg font-bold text-[#0F1F1A]">
                Escrow Safety
              </p>
              <p className="mt-1 text-xs leading-5 text-[#4B5E58]">
                Stripe-backed payments with order delivery tracking.
              </p>
            </div>
            <div className="col-span-2 rounded-xl border border-[#E2E8E5] bg-[#0B2D24] p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
                    AI Powered
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    Bechedaw Shopping Assistant
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    Describe what you need and your budget—get instant verified
                    matches.
                  </p>
                </div>
                <Bot className="size-10 shrink-0 text-[#22C55E]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
              Curated Picks
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
              Featured Listings
            </h2>
          </div>
          <Link
            href="/listings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D24] hover:text-[#22C55E]"
          >
            View all listings
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {featuredListings.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#4B5E58]">
              No featured listings yet. Check back soon or explore all listings.
            </p>
            <Link href="/listings" className="mt-4 inline-block">
              <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
                Browse Marketplace
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-[#E2E8E5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
              Simple Process
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
              How Bechedaw.com Works
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-6"
              >
                <span className="inline-block rounded-lg bg-[#0B2D24] px-2.5 py-1 text-xs font-bold text-[#22C55E]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#0F1F1A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#4B5E58]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
              Explore
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
              Popular Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D24] hover:text-[#22C55E]"
          >
            All categories
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {categories.length === 0 ? (
          <p className="mt-6 text-sm text-[#4B5E58]">
            Categories will appear here once added by the admin.
          </p>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="flex flex-col items-center rounded-xl border border-[#E2E8E5] bg-white p-5 text-center transition-colors hover:border-[#22C55E] hover:bg-[#E8F7EE]/50"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-[#E8F7EE] text-[#0B2D24]">
                  <Layers className="size-5" />
                </span>
                <span className="mt-3 text-sm font-semibold text-[#0F1F1A]">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-[#E2E8E5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
              Built for Trust
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
              Why Choose Bechedaw.com?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-5"
                >
                  <span className="grid size-10 place-items-center rounded-lg bg-[#E8F7EE] text-[#0B2D24]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-[#0F1F1A]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#4B5E58]">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-[#0F1F1A] sm:text-3xl">
          Trusted by Community Members
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-[#E2E8E5] bg-white p-6"
            >
              <p className="text-sm leading-6 text-[#4B5E58]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-4 border-t border-[#E2E8E5] pt-3">
                <p className="text-sm font-semibold text-[#0F1F1A]">{t.name}</p>
                <p className="text-xs text-[#7A8E87]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-[#0B2D24] px-6 py-10 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Have items you no longer need?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
            Turn pre-owned electronics, furniture, books, and gear into cash on
            a trusted platform.
          </p>
          <Link href="/become-a-seller" className="mt-6 inline-block">
            <Button className="h-11 bg-[#22C55E] px-6 font-semibold text-[#0B2D24] hover:bg-[#22C55E]/90">
              Become a Verified Seller
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
