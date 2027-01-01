"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit, Layers, Loader2, Plus, Save, Trash2, Upload, X } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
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
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState("");
  const [editUploading, setEditUploading] = useState(false);
  const [editPending, setEditPending] = useState(false);

  async function handleImageUpload(e, isEdit = false) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isEdit) setEditUploading(true);
    else setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      if (isEdit) setEditImage(url);
      else setImage(url);
      toast({ title: "Category image uploaded" });
    } catch (err) {
      toast({
        title: "Upload failed",
        description: err.message,
        variant: "error",
      });
    } finally {
      if (isEdit) setEditUploading(false);
      else setUploading(false);
    }
  }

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
          image: image.trim(),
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
      setImage("");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  function startEdit(cat) {
    setEditingId(cat.id);
    setEditName(cat.name ?? "");
    setEditDescription(cat.description ?? "");
    setEditImage(cat.image ?? "");
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editingId || !editName.trim()) return;
    setEditPending(true);
    try {
      const res = await apiFetch(`/api/v1/categories/${editingId}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: editName.trim(),
          description: editDescription.trim(),
          image: editImage.trim(),
        }),
      });
      if (!res.ok) {
        toast({ title: "Could not update category", variant: "error" });
        return;
      }
      toast({ title: "Category updated" });
      setEditingId(null);
      router.refresh();
    } finally {
      setEditPending(false);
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
        <div>
          <Label htmlFor="cat-img">Category Image</Label>
          <div className="mt-1.5 flex gap-2">
            <Input
              id="cat-img"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL"
              className="min-w-0 flex-1 border-[#E2E8E5] bg-[#F8FAF9]"
            />
            <label className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0B2D24] hover:bg-[#E8F7EE]">
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Upload className="size-4" />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, false)}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>
        <Button
          type="submit"
          disabled={pending || uploading}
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
            className="rounded-xl border border-[#E2E8E5] bg-white p-4"
          >
            {editingId === cat.id ? (
              <form onSubmit={handleSaveEdit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Name</Label>
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="mt-1 border-[#E2E8E5] bg-[#F8FAF9]"
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Input
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="mt-1 border-[#E2E8E5] bg-[#F8FAF9]"
                    />
                  </div>
                </div>
                <div>
                  <Label>Category Image</Label>
                  <div className="mt-1 flex gap-2">
                    <Input
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      placeholder="Image URL"
                      className="min-w-0 flex-1 border-[#E2E8E5] bg-[#F8FAF9]"
                    />
                    <label className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0B2D24] hover:bg-[#E8F7EE]">
                      {editUploading ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Upload className="size-4" />
                      )}
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, true)}
                        className="hidden"
                        disabled={editUploading}
                      />
                    </label>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={editPending || editUploading}
                    className="bg-[#0B2D24] text-white"
                  >
                    <Save className="mr-1 size-3.5" />
                    Save
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingId(null)}
                    className="border-[#E2E8E5]"
                  >
                    <X className="mr-1 size-3.5" />
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="size-11 rounded-lg border border-[#E2E8E5] object-cover"
                    />
                  ) : (
                    <span className="grid size-11 place-items-center rounded-lg bg-[#E8F7EE] text-[#0B2D24]">
                      <Layers className="size-5" />
                    </span>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-[#0F1F1A]">
                        {cat.name}
                      </h3>
                      <Badge variant="outline">
                        {cat.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-[#4B5E58]">
                      {cat.description || "No description"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => startEdit(cat)}
                    className="h-8 border-[#E2E8E5] text-xs"
                  >
                    <Edit className="mr-1 size-3.5" />
                    Edit
                  </Button>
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
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
