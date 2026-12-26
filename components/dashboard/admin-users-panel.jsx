"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ban, Search, ShieldCheck, UserCheck } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function AdminUsersPanel({ users }) {
  const router = useRouter();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    );
  });

  async function toggleBan(user) {
    setBusyId(user.id);
    try {
      const res = await apiFetch(`/api/v1/admin/users/${user.id}/ban`, {
        method: "PATCH",
        body: JSON.stringify({ isBanned: !user.isBanned }),
      });
      if (res.ok) {
        toast({ title: user.isBanned ? "User unbanned" : "User banned" });
        router.refresh();
      } else {
        toast({ title: "Action failed", variant: "error" });
      }
    } finally {
      setBusyId(null);
    }
  }

  async function promoteToSeller(user) {
    setBusyId(user.id);
    try {
      const res = await apiFetch(`/api/v1/admin/users/${user.id}/promote`, {
        method: "PATCH",
      });
      if (res.ok) {
        toast({ title: "User promoted to verified seller" });
        router.refresh();
      } else {
        toast({ title: "Could not promote user", variant: "error" });
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users by name or email..."
          className="h-10 border-[#E2E8E5] bg-white pl-9"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
        <Table className="min-w-[740px]">
          <TableHeader className="bg-[#F8FAF9]">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium text-[#0F1F1A]">
                  {user.name}
                </TableCell>
                <TableCell className="text-sm text-[#4B5E58]">
                  {user.email}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  {user.isBanned ? (
                    <Badge className="bg-[#FEE2E2] text-[#DC2626]">Banned</Badge>
                  ) : (
                    <Badge className="bg-[#DCFCE7] text-[#16A34A]">Active</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  {user.role !== "admin" ? (
                    <div className="inline-flex gap-2">
                      {user.role === "user" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busyId === user.id}
                          onClick={() => promoteToSeller(user)}
                          className="h-8 border-[#E2E8E5] text-xs text-[#0B2D24]"
                        >
                          <ShieldCheck className="mr-1 size-3.5 text-[#22C55E]" />
                          Promote to Seller
                        </Button>
                      ) : null}
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busyId === user.id}
                        onClick={() => toggleBan(user)}
                        className={`h-8 text-xs ${
                          user.isBanned
                            ? "border-[#DCFCE7] text-[#16A34A]"
                            : "border-[#FEE2E2] text-[#DC2626]"
                        }`}
                      >
                        {user.isBanned ? (
                          <UserCheck className="mr-1 size-3.5" />
                        ) : (
                          <Ban className="mr-1 size-3.5" />
                        )}
                        {user.isBanned ? "Unban" : "Ban"}
                      </Button>
                    </div>
                  ) : null}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
