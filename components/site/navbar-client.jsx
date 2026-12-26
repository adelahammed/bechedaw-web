"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { dashboardPathForRole } from "@/lib/format";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function NavbarClient({ user }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  function handleSearch(e) {
    e.preventDefault();
    const q = search.trim();
    setMobileOpen(false);
    router.push(q ? `/listings?q=${encodeURIComponent(q)}` : "/listings");
  }

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await authClient.signOut();
      setMenuOpen(false);
      setMobileOpen(false);
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const dashboardHref = user ? dashboardPathForRole(user.role) : "/login";
  const ordersHref =
    user?.role === "seller"
      ? "/dashboard/seller/purchases"
      : "/dashboard/user/orders";
  const profileHref =
    user?.role === "seller"
      ? "/dashboard/seller/profile"
      : user?.role === "admin"
        ? "/dashboard/admin"
        : "/dashboard/user/profile";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8E5] bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo.png"
              alt="Bechedaw.com"
              width={160}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4B5E58] transition-colors hover:text-[#0B2D24]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 items-center md:flex"
        >
          <div className="relative w-full">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pre-owned goods..."
              className="h-9 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] pr-3 pl-9 text-sm text-[#0F1F1A] placeholder:text-[#7A8E87] focus:border-[#22C55E] focus:bg-white focus:outline-none"
            />
          </div>
        </form>

        <div className="hidden items-center gap-2.5 md:flex">
          {!user ? (
            <>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="h-9 border-[#E2E8E5] text-[#0B2D24] hover:bg-[#E8F7EE]"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="h-9 bg-[#0B2D24] text-white hover:bg-[#14453A]">
                  Register
                </Button>
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-2.5 py-1.5 text-sm font-medium text-[#0F1F1A] hover:bg-[#E8F7EE]"
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name}
                    width={28}
                    height={28}
                    className="size-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid size-7 place-items-center rounded-full bg-[#0B2D24] text-xs font-semibold text-white">
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[110px] truncate">{user.name}</span>
                <ChevronDown className="size-4 text-[#7A8E87]" />
              </button>

              {menuOpen ? (
                <div className="absolute right-0 mt-2 w-52 rounded-lg border border-[#E2E8E5] bg-white p-1.5 shadow-lg">
                  <Link
                    href={dashboardHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#0F1F1A] hover:bg-[#E8F7EE]"
                  >
                    <LayoutDashboard className="size-4 text-[#0B2D24]" />
                    Dashboard
                  </Link>
                  {user.role === "seller" ? (
                    <Link
                      href="/dashboard/seller/listings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#0F1F1A] hover:bg-[#E8F7EE]"
                    >
                      <Package className="size-4 text-[#0B2D24]" />
                      My Listings
                    </Link>
                  ) : null}
                  {user.role !== "admin" ? (
                    <Link
                      href={ordersHref}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#0F1F1A] hover:bg-[#E8F7EE]"
                    >
                      <ShoppingBag className="size-4 text-[#0B2D24]" />
                      My Orders
                    </Link>
                  ) : null}
                  <Link
                    href={profileHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#0F1F1A] hover:bg-[#E8F7EE]"
                  >
                    <Settings className="size-4 text-[#0B2D24]" />
                    Profile Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={signingOut}
                    className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-[#DC2626] hover:bg-[#FEE2E2]/60"
                  >
                    <LogOut className="size-4" />
                    {signingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="grid size-9 place-items-center rounded-lg border border-[#E2E8E5] text-[#0F1F1A] md:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#E2E8E5] bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pre-owned goods..."
                className="h-10 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] pr-3 pl-9 text-sm text-[#0F1F1A]"
              />
            </div>
          </form>

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#4B5E58] hover:bg-[#E8F7EE] hover:text-[#0B2D24]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#E2E8E5] pt-4">
            {!user ? (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1"
                >
                  <Button
                    variant="outline"
                    className="w-full border-[#E2E8E5] text-[#0B2D24]"
                  >
                    Login
                  </Button>
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1"
                >
                  <Button className="w-full bg-[#0B2D24] text-white hover:bg-[#14453A]">
                    Register
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[#0B2D24] hover:bg-[#E8F7EE]"
                >
                  Dashboard
                </Link>
                {user.role === "seller" ? (
                  <Link
                    href="/dashboard/seller/listings"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-[#0F1F1A] hover:bg-[#E8F7EE]"
                  >
                    My Listings
                  </Link>
                ) : null}
                {user.role !== "admin" ? (
                  <Link
                    href={ordersHref}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-[#0F1F1A] hover:bg-[#E8F7EE]"
                  >
                    My Orders
                  </Link>
                ) : null}
                <Link
                  href={profileHref}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[#0F1F1A] hover:bg-[#E8F7EE]"
                >
                  Profile Settings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-[#DC2626] hover:bg-[#FEE2E2]/60"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
