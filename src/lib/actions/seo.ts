"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { formDataToSeoInput } from "@/lib/seo/serialize";
import type { SeoFormData } from "@/lib/types";

export async function getSeoByPageKey(pageKey: string) {
  const seo = await prisma.seoMetadata.findUnique({
    where: { pageKey },
  });
  return seo;
}

export async function getSeoForMetadata(slug?: string | null) {
  if (slug) {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: { seo: true },
    });
    if (product?.seo) return product.seo;
  }
  return prisma.seoMetadata.findUnique({ where: { pageKey: "home" } });
}

export async function getAllPageSeo() {
  return prisma.seoMetadata.findMany({
    where: { pageKey: { not: null } },
    orderBy: { pageKey: "asc" },
  });
}

export async function upsertPageSeo(pageKey: string, data: SeoFormData) {
  const seo = await prisma.seoMetadata.upsert({
    where: { pageKey },
    create: { pageKey, ...formDataToSeoInput(data) },
    update: formDataToSeoInput(data),
  });

  revalidatePath("/");
  revalidatePath("/admin/seo");
  return seo;
}

export async function upsertProductSeo(productId: string, data: SeoFormData) {
  const seo = await prisma.seoMetadata.upsert({
    where: { productId },
    create: { productId, ...formDataToSeoInput(data) },
    update: formDataToSeoInput(data),
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  return seo;
}
