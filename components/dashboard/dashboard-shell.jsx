"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  CheckSquare,
  FolderTree,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  PlusCircle,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  User,
  Users,
  X,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

function getNavItems(user) {
  if (user.role === "admin") {
    return [
      { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
      { href: "/dashboard/admin/sellers", label: "Manage Sellers", icon: ShieldCheck },
      { href: "/dashboard/admin/listings", label: "Manage Listings", icon: Package },
      { href: "/dashboard/admin/categories", label: "Categories", icon: FolderTree },
      { href: "/dashboard/admin/orders", label: "Manage Orders", icon: ShoppingBag },
      { href: "/dashboard/admin/transactions", label: "Transactions", icon: Receipt },
      { href: "/dashboard/admin/reviews", label: "Manage Reviews", icon: Star },
    ];
  }

  if (user.role === "seller") {
    if (user.sellerStatus !== "approved") {
      return [
        { href: "/dashboard/seller", label: "Seller Status", icon: Store },
        { href: "/dashboard/seller/purchases", label: "My Purchases", icon: ShoppingBag },
        { href: "/dashboard/seller/profile", label: "Profile", icon: User },
      ];
    }
    return [
      { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/seller/listings", label: "My Listings", icon: Package },
      { href: "/dashboard/seller/listings/create", label: "Create Listing", icon: PlusCircle },
      { href: "/dashboard/seller/sales", label: "My Sales", icon: BarChart3 },
      { href: "/dashboard/seller/purchases", label: "My Purchases", icon: ShoppingBag },
      { href: "/dashboard/seller/profile", label: "Profile", icon: User },
    ];
  }

  return [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "My Orders", icon: ShoppingBag },
    { href: "/dashboard/user/wishlist", label: "Wishlist", icon: Heart },
    { href: "/dashboard/user/reviews", label: "My Reviews", icon: MessageSquareText },
    { href: "/dashboard/user/become-seller", label: "Become a Seller", icon: Store },
    { href: "/dashboard/user/profile", label: "Profile", icon: User },
  ];
}

export function DashboardShell({ user, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const items = getNavItems(user);

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await authClient.signOut();
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F1F1A]">
      {open ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E2E8E5] bg-[#0B2D24] text-white transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Link href="/" className="rounded-lg bg-white px-2.5 py-1">
            <Image
              src="/logo.png"
              alt="Bechedaw.com"
              width={130}
              height={32}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-8 place-items-center rounded-md border border-white/20 text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === `/dashboard/${user.role}`
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#22C55E] text-[#0B2D24] font-semibold"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="size-9 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-9 place-items-center rounded-full bg-[#22C55E] text-sm font-bold text-[#0B2D24]">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="truncate text-xs text-white/65 capitalize">
                {user.role}
                {user.role === "seller" && user.sellerStatus
                  ? ` (${user.sellerStatus})`
                  : ""}
              </p>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <Link href="/" className="flex-1">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-white/20 bg-transparent text-xs text-white hover:bg-white/10"
              >
                Marketplace
              </Button>
            </Link>
            <Button
              type="button"
              size="sm"
              onClick={handleLogout}
              disabled={signingOut}
              className="bg-white/10 text-xs text-white hover:bg-[#DC2626]"
            >
              <LogOut className="size-3.5" />
            </Button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E2E8E5] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid size-9 place-items-center rounded-lg border border-[#E2E8E5] text-[#0F1F1A] lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <span className="text-sm font-semibold text-[#0F1F1A] capitalize">
              {user.role} Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#4B5E58]">
            <span className="hidden sm:inline">{user.email}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7EE] px-2.5 py-1 font-semibold text-[#0B2D24] capitalize">
              <CheckSquare className="size-3.5 text-[#22C55E]" />
              {user.role}
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
