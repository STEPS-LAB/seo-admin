"use client";

import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";

export type CatalogProduct = {
  id: string;
  title: string;
  slug: string;
  price: string;
  description: string;
  images: string[];
};

type CatalogProps = {
  products: CatalogProduct[];
  onProductClick: (product: CatalogProduct) => void;
};

export function Catalog({ products, onProductClick }: CatalogProps) {
  return (
    <section id="catalog" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Collection
          </h2>
          <p className="mt-3 text-slate-600">
            Curated essentials designed for modern living
          </p>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-slate-500">
            No products available yet. Add products in the admin panel.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.button
                key={product.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onProductClick(product)}
                className="group overflow-hidden rounded-xl border border-slate-100 bg-white text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  {product.images[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900">{product.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                    {product.description}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-indigo-600">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
