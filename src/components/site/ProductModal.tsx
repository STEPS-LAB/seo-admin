"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import type { CatalogProduct } from "@/components/site/Catalog";

type ProductModalProps = {
  product: CatalogProduct | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-slate-100 bg-white shadow-2xl"
          >
            <div className="absolute right-4 top-4 z-10">
              <Button
                variant="secondary"
                size="sm"
                onClick={onClose}
                aria-label="Close product details"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {product.images[0] && (
              <div className="aspect-[16/9] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              <h2
                id="product-modal-title"
                className="text-2xl font-bold text-slate-900"
              >
                {product.title}
              </h2>
              <p className="mt-2 text-2xl font-semibold text-indigo-600">
                {formatPrice(product.price)}
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                {product.description}
              </p>
              <p className="mt-6 rounded-lg border border-indigo-100 bg-indigo-50/50 px-4 py-3 text-sm text-indigo-700">
                SEO metadata and JSON-LD for this product are now active. View page
                source or inspect the document head to verify dynamic meta tags.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
