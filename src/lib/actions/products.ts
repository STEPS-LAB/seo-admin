"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { formDataToSeoInput } from "@/lib/seo/serialize";
import type { ProductFormData, SeoFormData } from "@/lib/types";
import { slugify } from "@/lib/utils";

const PAGE_SIZE = 10;

export async function getProducts(page = 1) {
  const skip = (page - 1) * PAGE_SIZE;
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      skip,
      take: PAGE_SIZE,
      orderBy: { createdAt: "desc" },
      include: { seo: true },
    }),
    prisma.product.count(),
  ]);

  return {
    products: products.map((p) => ({
      ...p,
      price: p.price.toString(),
    })),
    total,
    totalPages: Math.ceil(total / PAGE_SIZE),
    page,
    pageSize: PAGE_SIZE,
  };
}

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: { seo: true },
  });
  if (!product) return null;
  return { ...product, price: product.price.toString() };
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { seo: true },
  });
  if (!product) return null;
  return { ...product, price: product.price.toString() };
}

export async function getAllProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { seo: true },
  });
  return products.map((p) => ({ ...p, price: p.price.toString() }));
}

export async function createProduct(
  data: ProductFormData,
  seoData?: SeoFormData,
) {
  const slug = data.slug || slugify(data.title);

  const product = await prisma.product.create({
    data: {
      title: data.title,
      slug,
      price: data.price,
      description: data.description,
      images: data.images.filter(Boolean),
      seo: seoData
        ? { create: formDataToSeoInput(seoData) }
        : undefined,
    },
    include: { seo: true },
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  return { ...product, price: product.price.toString() };
}

export async function updateProduct(
  id: string,
  data: ProductFormData,
  seoData?: SeoFormData,
) {
  const slug = data.slug || slugify(data.title);

  const product = await prisma.product.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      price: data.price,
      description: data.description,
      images: data.images.filter(Boolean),
      ...(seoData
        ? {
            seo: {
              upsert: {
                create: formDataToSeoInput(seoData),
                update: formDataToSeoInput(seoData),
              },
            },
          }
        : {}),
    },
    include: { seo: true },
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  return { ...product, price: product.price.toString() };
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/products");
}
