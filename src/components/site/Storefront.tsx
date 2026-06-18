"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { About } from "@/components/site/About";
import { Catalog, type CatalogProduct } from "@/components/site/Catalog";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ProductModal } from "@/components/site/ProductModal";

type StorefrontProps = {
  products: CatalogProduct[];
};

export function Storefront({ products }: StorefrontProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");

  const selectedProduct = useMemo(
    () => products.find((p) => p.slug === productSlug) ?? null,
    [products, productSlug],
  );

  const [modalProduct, setModalProduct] = useState<CatalogProduct | null>(null);

  const activeModalProduct = modalProduct ?? selectedProduct;

  const handleProductClick = useCallback(
    (product: CatalogProduct) => {
      setModalProduct(product);
      router.push(`?product=${product.slug}`, { scroll: false });
    },
    [router],
  );

  const handleCloseModal = useCallback(() => {
    setModalProduct(null);
    router.push("/", { scroll: false });
  }, [router]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Catalog products={products} onProductClick={handleProductClick} />
        <About />
      </main>
      <footer className="border-t border-slate-100 bg-white px-4 py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Store. Premium SEO Demo.
      </footer>
      <ProductModal product={activeModalProduct} onClose={handleCloseModal} />
    </>
  );
}
