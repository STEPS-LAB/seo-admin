"use client";

import { useCallback, useState } from "react";
import { ProductTable } from "@/components/admin/products/ProductTable";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "@/lib/actions/products";
import type { SeoFormData } from "@/lib/types";

type ProductsPageClientProps = {
  initialData: Awaited<ReturnType<typeof getProducts>>;
};

export function ProductsPageClient({ initialData }: ProductsPageClientProps) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async (page = data.page) => {
    setLoading(true);
    try {
      const next = await getProducts(page);
      setData(next);
    } finally {
      setLoading(false);
    }
  }, [data.page]);

  return (
    <ProductTable
      initialProducts={data.products}
      initialPage={data.page}
      totalPages={data.totalPages}
      loading={loading}
      onRefresh={() => refresh(data.page)}
      onDelete={deleteProduct}
      onSave={async (id, product, seo: SeoFormData) => {
        if (id) {
          await updateProduct(id, product, seo);
        } else {
          await createProduct(product, seo);
        }
      }}
      onPageChange={refresh}
    />
  );
}
