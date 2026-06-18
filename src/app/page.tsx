import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLdScript } from "@/components/site/JsonLdScript";
import { Storefront } from "@/components/site/Storefront";
import { getAllProducts } from "@/lib/actions/products";
import { getSeoForMetadata } from "@/lib/actions/seo";
import type { OpenGraphConfig, RobotsConfig } from "@/lib/types";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ product?: string }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const seo = await getSeoForMetadata(params.product);

  if (!seo) {
    return {
      title: "Store",
      description: "Premium curated product storefront",
    };
  }

  const robots = (seo.robots as RobotsConfig) ?? {
    noindex: false,
    nofollow: false,
    noarchive: false,
  };
  const openGraph = (seo.openGraph as OpenGraphConfig) ?? {
    title: "",
    description: "",
    imageUrl: "",
  };

  const title = seo.metaTitle ?? "Store";
  const description =
    seo.metaDescription ?? "Premium curated product storefront";

  return {
    title,
    description,
    keywords: seo.keywords,
    alternates: seo.canonicalUrl
      ? { canonical: seo.canonicalUrl }
      : undefined,
    robots: {
      index: !robots.noindex,
      follow: !robots.nofollow,
      noarchive: robots.noarchive,
    },
    openGraph: {
      title: openGraph.title || title,
      description: openGraph.description || description,
      images: openGraph.imageUrl ? [{ url: openGraph.imageUrl }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: openGraph.title || title,
      description: openGraph.description || description,
      images: openGraph.imageUrl ? [openGraph.imageUrl] : undefined,
    },
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const [products, seo] = await Promise.all([
    getAllProducts(),
    getSeoForMetadata(params.product),
  ]);

  const jsonLdSchemas = seo?.jsonLdSchemas ?? [];

  return (
    <>
      <JsonLdScript schemas={jsonLdSchemas} />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-slate-500">
            Loading...
          </div>
        }
      >
        <Storefront
          products={products.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
            price: p.price,
            description: p.description,
            images: p.images,
          }))}
        />
      </Suspense>
    </>
  );
}
