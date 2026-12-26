"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function AdminCategoriesPanel({ categories }) {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [pending, setPending] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setPending(true);
    try {
      const res = await apiFetch("/api/v1/categories", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        toast({
          title: "Could not create category",
          description: body?.error?.message ?? "Try again.",
          variant: "error",
        });
        return;
      }
      toast({ title: "Category created" });
      setName("");
      setDescription("");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  async function toggleActive(cat) {
    const res = await apiFetch(`/api/v1/categories/${cat.id}`, {
      method: "PATCH",
      body: JSON.stringify({ isActive: !cat.isActive }),
    });
    if (res.ok) {
      toast({ title: "Category updated" });
      router.refresh();
    }
  }

  async function handleDelete(id) {
    const res = await apiFetch(`/api/v1/categories/${id}`, {
      method: "DELETE",
    });
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      toast({
        title: "Cannot delete",
        description: body?.error?.message ?? "Category may be in use.",
        variant: "error",
      });
      return;
    }
    toast({ title: "Category deleted" });
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleCreate}
        className="space-y-4 self-start rounded-xl border border-[#E2E8E5] bg-white p-5 lg:col-span-4"
      >
        <h2 className="text-base font-semibold text-[#0F1F1A]">
          Add Category
        </h2>
        <div>
          <Label htmlFor="cat-name">Category Name</Label>
          <Input
            id="cat-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Electronics"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>
        <div>
          <Label htmlFor="cat-desc">Description</Label>
          <Input
            id="cat-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>
        <Button
          type="submit"
          disabled={pending}
          className="w-full bg-[#0B2D24] text-white hover:bg-[#14453A]"
        >
          <Plus className="mr-1.5 size-4" />
          Add Category
        </Button>
      </form>

      <div className="space-y-3 lg:col-span-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8E5] bg-white p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-[#0F1F1A]">{cat.name}</h3>
                <Badge variant="outline">
                  {cat.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-[#4B5E58]">
                {cat.description || "No description"}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => toggleActive(cat)}
                className="h-8 border-[#E2E8E5] text-xs"
              >
                {cat.isActive ? "Disable" : "Enable"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleDelete(cat.id)}
                className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
