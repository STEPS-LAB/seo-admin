"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatPrice } from "@/lib/utils";
import type { SeoFormData } from "@/lib/types";
import type { SeoMetadata } from "@/generated/prisma/client";
import { seoToFormData } from "@/lib/seo/serialize";
import { ProductFormDrawer } from "@/components/admin/products/ProductFormDrawer";

type ProductRow = {
  id: string;
  title: string;
  slug: string;
  price: string;
  description: string;
  images: string[];
  createdAt: Date | string;
  seo: {
    id: string;
    metaTitle: string | null;
    metaDescription: string | null;
    keywords: string[];
    canonicalUrl: string | null;
    focusKeyword: string | null;
    robots: unknown;
    openGraph: unknown;
    jsonLdSchemas: unknown;
  } | null;
};

type ProductTableProps = {
  initialProducts: ProductRow[];
  initialPage: number;
  totalPages: number;
  loading?: boolean;
  onRefresh: () => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onSave: (
    id: string | null,
    product: {
      title: string;
      slug: string;
      price: string;
      description: string;
      images: string[];
    },
    seo: SeoFormData,
  ) => Promise<void>;
  onPageChange?: (page: number) => Promise<void>;
};

export function ProductTable({
  initialProducts,
  initialPage,
  totalPages,
  loading,
  onRefresh,
  onDelete,
  onSave,
  onPageChange,
}: ProductTableProps) {
  const [page, setPage] = useState(initialPage);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const openCreate = () => {
    setEditingProduct(null);
    setDrawerOpen(true);
  };

  const openEdit = (product: ProductRow) => {
    setEditingProduct(product);
    setDrawerOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setDeletingId(id);
    try {
      await onDelete(id);
      await onRefresh();
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <Card>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      </Card>
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Product Catalog</h1>
          <p className="text-sm text-slate-500">
            Manage products and embedded SEO settings
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                <th className="px-4 py-3 font-medium text-slate-600">Product</th>
                <th className="px-4 py-3 font-medium text-slate-600">Slug</th>
                <th className="px-4 py-3 font-medium text-slate-600">Price</th>
                <th className="px-4 py-3 font-medium text-slate-600">SEO</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {initialProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-500">
                    No products yet. Add your first product to get started.
                  </td>
                </tr>
              ) : (
                initialProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.images[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.images[0]}
                            alt=""
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-lg bg-slate-100" />
                        )}
                        <span className="font-medium text-slate-900">
                          {product.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{product.slug}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      {product.seo?.metaTitle ? (
                        <span className="text-emerald-600">Configured</span>
                      ) : (
                        <span className="text-amber-600">Missing</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(product.id)}
                          disabled={deletingId === product.id}
                          aria-label={`Delete ${product.title}`}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-4 py-3">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={async (nextPage) => {
              setPage(nextPage);
              await onPageChange?.(nextPage);
            }}
          />
        </div>
      </Card>

      <ProductFormDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        product={editingProduct}
        initialSeo={
          editingProduct?.seo
            ? seoToFormData(editingProduct.seo as SeoMetadata)
            : undefined
        }
        onSave={async (productData, seoData) => {
          await onSave(editingProduct?.id ?? null, productData, seoData);
          setDrawerOpen(false);
          await onRefresh();
        }}
      />
    </>
  );
}
