"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function Footer() {
  const { toast } = useToast();
  const { data: session } = authClient.useSession();
  const [email, setEmail] = useState("");
  const role = session?.user?.role;
  const showBecomeSeller = !role || role === "user";

  function handleNewsletter(e) {
    e.preventDefault();
    if (!email.trim()) return;
    toast({
      title: "Subscribed!",
      description: "You will receive weekly highlights from Bechedaw.com.",
    });
    setEmail("");
  }

  return (
    <footer className="mt-auto border-t border-[#E2E8E5] bg-[#0B2D24] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-block rounded-lg bg-white px-3 py-1.5">
              <Image
                src="/logo.png"
                alt="Bechedaw.com"
                width={150}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-white/75">
              A trusted community marketplace for buying and selling pre-owned
              goods with verified sellers, moderated listings, and secure
              online payments.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow us on X"
                className="grid size-9 place-items-center rounded-lg border border-white/15 text-white/80 transition-colors hover:border-[#22C55E] hover:text-[#22C55E]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#22C55E] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/listings" className="hover:text-white">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              {showBecomeSeller ? (
                <li>
                  <Link href="/become-a-seller" className="hover:text-white">
                    Become a Seller
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#22C55E] uppercase">
              Company & Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms & Policies
                </Link>
              </li>
              <li className="flex items-center gap-2 pt-1 text-white/70">
                <Mail className="size-4 text-[#22C55E]" />
                support@bechedaw.com
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Phone className="size-4 text-[#22C55E]" />
                +880 1700-000000
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <MapPin className="size-4 text-[#22C55E]" />
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#22C55E] uppercase">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-white/75">
              Get curated deals and verified seller highlights in your inbox.
            </p>
            <form onSubmit={handleNewsletter} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-10 min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus:border-[#22C55E] focus:outline-none"
              />
              <Button
                type="submit"
                className="h-10 bg-[#22C55E] px-4 text-[#0B2D24] font-semibold hover:bg-[#22C55E]/90"
              >
                Join
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
