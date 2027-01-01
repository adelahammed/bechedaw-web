"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

const CONDITIONS = ["new", "like-new", "used", "refurbished"];

export function SellerListingForm({ categories, initialListing = null }) {
  const router = useRouter();
  const { toast } = useToast();
  const isEdit = Boolean(initialListing);

  const [title, setTitle] = useState(initialListing?.title ?? "");
  const [description, setDescription] = useState(
    initialListing?.description ?? ""
  );
  const [categoryId, setCategoryId] = useState(
    initialListing?.categoryId ?? categories[0]?.id ?? ""
  );
  const [condition, setCondition] = useState(
    initialListing?.condition ?? "used"
  );
  const [price, setPrice] = useState(
    initialListing?.price ? String(initialListing.price) : ""
  );
  const [quantity, setQuantity] = useState(
    initialListing?.quantity ? String(initialListing.quantity) : "1"
  );
  const [location, setLocation] = useState(initialListing?.location ?? "");
  const [images, setImages] = useState(
    Array.isArray(initialListing?.images) ? initialListing.images : []
  );
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setImages((prev) => [...prev, url]);
      toast({ title: "Image uploaded" });
    } catch (err) {
      toast({
        title: "Upload failed",
        description: err.message,
        variant: "error",
      });
    } finally {
      setUploading(false);
    }
  }

  function addImageUrl() {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setImageUrlInput("");
  }

  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const numericPrice = Number(price);
    const numericQty = Number(quantity);
    if (
      !title.trim() ||
      !description.trim() ||
      !categoryId ||
      !location.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      !Number.isInteger(numericQty) ||
      numericQty < 1 ||
      images.length === 0
    ) {
      toast({
        title: "Incomplete listing",
        description:
          "Please fill all fields, enter a positive price, quantity >= 1, and add at least one image.",
        variant: "error",
      });
      return;
    }

    setPending(true);
    try {
      const endpoint = isEdit
        ? `/api/v1/listings/${initialListing.id}`
        : "/api/v1/listings";
      const method = isEdit ? "PATCH" : "POST";

      const res = await apiFetch(endpoint, {
        method,
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          categoryId,
          condition,
          price: numericPrice,
          quantity: numericQty,
          location: location.trim(),
          images,
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        toast({
          title: "Save failed",
          description: body?.error?.message ?? "Could not save listing.",
          variant: "error",
        });
        return;
      }

      toast({
        title: isEdit ? "Listing updated" : "Listing created",
        description: isEdit
          ? "Changes saved."
          : "Your listing is pending admin approval.",
      });
      router.push("/dashboard/seller/listings");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-xl border border-[#E2E8E5] bg-white p-6"
    >
      <div>
        <Label htmlFor="l-title">Title</Label>
        <Input
          id="l-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. iPhone 13 128GB Midnight"
          className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
        />
      </div>

      <div>
        <Label htmlFor="l-desc">Description</Label>
        <textarea
          id="l-desc"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe condition, battery health, included accessories..."
          className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3 text-sm text-[#0F1F1A]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="l-cat">Category</Label>
          <select
            id="l-cat"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A]"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="l-cond">Condition</Label>
          <select
            id="l-cond"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A] capitalize"
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="l-price">Price (BDT)</Label>
          <Input
            id="l-price"
            type="number"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="25000"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>

        <div>
          <Label htmlFor="l-qty">Quantity</Label>
          <Input
            id="l-qty"
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="1"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>

        <div>
          <Label htmlFor="l-loc">Location</Label>
          <Input
            id="l-loc"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Dhanmondi, Dhaka"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>
      </div>

      <div>
        <Label>Product Images</Label>
        <div className="mt-1.5 flex flex-wrap gap-2">
          <Input
            value={imageUrlInput}
            onChange={(e) => setImageUrlInput(e.target.value)}
            placeholder="Paste image URL"
            className="min-w-0 flex-1 border-[#E2E8E5] bg-[#F8FAF9]"
          />
          <Button
            type="button"
            variant="outline"
            onClick={addImageUrl}
            className="border-[#E2E8E5]"
          >
            <Plus className="mr-1 size-4" />
            Add URL
          </Button>
          <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0B2D24] hover:bg-[#E8F7EE]">
            {uploading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Upload className="size-4" />
            )}
            Upload
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {images.length > 0 ? (
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-lg border border-[#E2E8E5]"
              >
                <img
                  src={img}
                  alt={`Listing ${idx + 1}`}
                  className="aspect-square w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  className="absolute top-1 right-1 grid size-6 place-items-center rounded bg-[#DC2626] text-white"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={pending || uploading}
        className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
      >
        {pending ? (
          <Loader2 className="mr-2 size-4 animate-spin" />
        ) : (
          <Save className="mr-2 size-4" />
        )}
        {isEdit ? "Update Listing" : "Create Listing"}
      </Button>
    </form>
  );
}
