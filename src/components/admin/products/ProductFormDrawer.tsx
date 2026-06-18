"use client";

import { useState } from "react";
import { SeoModule } from "@/components/admin/seo/SeoModule";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { DEFAULT_SEO_FORM, type SeoFormData } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { ImagePlus, X } from "lucide-react";

type ProductFormData = {
  title: string;
  slug: string;
  price: string;
  description: string;
  images: string[];
};

type ProductFormDrawerProps = {
  open: boolean;
  onClose: () => void;
  product?: {
    id: string;
    title: string;
    slug: string;
    price: string;
    description: string;
    images: string[];
  } | null;
  initialSeo?: SeoFormData;
  onSave: (product: ProductFormData, seo: SeoFormData) => Promise<void>;
};

function getInitialForm(product?: ProductFormDrawerProps["product"]): ProductFormData {
  if (product) {
    return {
      title: product.title,
      slug: product.slug,
      price: product.price,
      description: product.description,
      images: product.images.length ? product.images : [""],
    };
  }
  return {
    title: "",
    slug: "",
    price: "",
    description: "",
    images: [""],
  };
}

function ProductFormContent({
  product,
  initialSeo,
  onSave,
  onClose,
}: Omit<ProductFormDrawerProps, "open">) {
  const [form, setForm] = useState<ProductFormData>(() => getInitialForm(product));
  const [seo, setSeo] = useState<SeoFormData>(initialSeo ?? DEFAULT_SEO_FORM);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(product));

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: !slugTouched ? slugify(title) : prev.slug,
    }));
  };

  const updateImage = (index: number, value: string) => {
    setForm((prev) => {
      const images = [...prev.images];
      images[index] = value;
      return { ...prev, images };
    });
  };

  const addImageField = () => {
    setForm((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  const removeImageField = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form, seo);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Product Details
        </h3>
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          required
          placeholder="Product name"
        />
        <Input
          label="Slug"
          value={form.slug}
          onChange={(e) => {
            setSlugTouched(true);
            setForm((prev) => ({ ...prev, slug: e.target.value }));
          }}
          required
          placeholder="product-slug"
        />
        <Input
          label="Price"
          type="number"
          step="0.01"
          min="0"
          value={form.price}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, price: e.target.value }))
          }
          required
          placeholder="99.99"
        />
        <Textarea
          label="Description"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, description: e.target.value }))
          }
          required
          placeholder="Product description"
        />
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-700">Images</p>
            <Button type="button" variant="ghost" size="sm" onClick={addImageField}>
              <ImagePlus className="h-4 w-4" />
              Add URL
            </Button>
          </div>
          {form.images.map((url, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-1 space-y-2">
                <Input
                  value={url}
                  onChange={(e) => updateImage(index, e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  type="url"
                />
                {url && (
                  <div className="overflow-hidden rounded-lg border border-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`Preview ${index + 1}`}
                      className="h-24 w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>
              {form.images.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeImageField(index)}
                  aria-label="Remove image"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-100 pt-8">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
          SEO Management
        </h3>
        <SeoModule data={seo} onChange={setSeo} />
      </section>

      <div className="sticky bottom-0 -mx-6 flex gap-3 border-t border-slate-100 bg-white px-6 py-4">
        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" disabled={saving} className="flex-1">
          {saving ? "Saving..." : product ? "Update Product" : "Create Product"}
        </Button>
      </div>
    </form>
  );
}

export function ProductFormDrawer({
  open,
  onClose,
  product,
  initialSeo,
  onSave,
}: ProductFormDrawerProps) {
  const formKey = product?.id ?? "new";

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={product ? "Edit Product" : "Add Product"}
      className="lg:max-w-3xl"
    >
      {open && (
        <ProductFormContent
          key={formKey}
          product={product}
          initialSeo={initialSeo}
          onSave={onSave}
          onClose={onClose}
        />
      )}
    </Drawer>
  );
}
