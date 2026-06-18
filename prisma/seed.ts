import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.redirect.deleteMany();
  await prisma.seoMetadata.deleteMany();
  await prisma.product.deleteMany();

  const homeSeo = await prisma.seoMetadata.create({
    data: {
      pageKey: "home",
      metaTitle: "Store — Premium Curated Products",
      metaDescription:
        "Discover handpicked premium products. Elegant design, exceptional quality, and SEO-optimized shopping experience built for the modern web.",
      keywords: ["premium store", "curated products", "ecommerce"],
      canonicalUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      focusKeyword: "premium products",
      robots: { noindex: false, nofollow: false, noarchive: false },
      openGraph: {
        title: "Store — Premium Curated Products",
        description:
          "Discover handpicked premium products. Elegant design and exceptional quality.",
        imageUrl:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=630&fit=crop",
      },
      jsonLdSchemas: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Store",
          url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
          description: "Premium curated product storefront",
        },
      ],
    },
  });

  const products = [
    {
      title: "Aurora Wireless Headphones",
      slug: "aurora-wireless-headphones",
      price: 299.99,
      description:
        "Studio-grade wireless headphones with adaptive noise cancellation and 40-hour battery life.",
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
      ],
      seo: {
        metaTitle: "Aurora Wireless Headphones — Premium Audio | Store",
        metaDescription:
          "Experience studio-grade sound with Aurora Wireless Headphones. Adaptive ANC, 40-hour battery, and premium comfort for discerning listeners.",
        keywords: ["headphones", "wireless audio", "noise cancelling", "premium"],
        focusKeyword: "wireless headphones",
        canonicalUrl: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}?product=aurora-wireless-headphones`,
        robots: { noindex: false, nofollow: false, noarchive: false },
        openGraph: {
          title: "Aurora Wireless Headphones",
          description: "Studio-grade wireless headphones with adaptive ANC.",
          imageUrl:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=630&fit=crop",
        },
        jsonLdSchemas: [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Aurora Wireless Headphones",
            description:
              "Studio-grade wireless headphones with adaptive noise cancellation.",
            image:
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
            offers: {
              "@type": "Offer",
              price: "299.99",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        ],
      },
    },
    {
      title: "Nimbus Smart Watch",
      slug: "nimbus-smart-watch",
      price: 449.0,
      description:
        "Elegant smartwatch with health tracking, sapphire glass, and week-long battery.",
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
      ],
      seo: {
        metaTitle: "Nimbus Smart Watch — Health & Style | Store",
        metaDescription:
          "Track your wellness in style with the Nimbus Smart Watch. Sapphire glass, advanced health sensors, and elegant design for everyday wear.",
        keywords: ["smartwatch", "health tracking", "wearable", "premium"],
        focusKeyword: "smart watch",
        canonicalUrl: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}?product=nimbus-smart-watch`,
        robots: { noindex: false, nofollow: false, noarchive: false },
        openGraph: {
          title: "Nimbus Smart Watch",
          description: "Elegant smartwatch with health tracking and sapphire glass.",
          imageUrl:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=630&fit=crop",
        },
        jsonLdSchemas: [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Nimbus Smart Watch",
            description: "Elegant smartwatch with health tracking.",
            image:
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
            offers: {
              "@type": "Offer",
              price: "449.00",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        ],
      },
    },
    {
      title: "Velvet Desk Lamp",
      slug: "velvet-desk-lamp",
      price: 189.5,
      description:
        "Minimalist desk lamp with warm dimmable LED and touch controls for focused workspaces.",
      images: [
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop",
      ],
      seo: {
        metaTitle: "Velvet Desk Lamp — Minimal Workspace Lighting | Store",
        metaDescription:
          "Illuminate your workspace with the Velvet Desk Lamp. Warm dimmable LED, touch controls, and a minimalist design that elevates any desk.",
        keywords: ["desk lamp", "lighting", "workspace", "minimalist"],
        focusKeyword: "desk lamp",
        canonicalUrl: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}?product=velvet-desk-lamp`,
        robots: { noindex: false, nofollow: false, noarchive: false },
        openGraph: {
          title: "Velvet Desk Lamp",
          description: "Minimalist desk lamp with warm dimmable LED.",
          imageUrl:
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&h=630&fit=crop",
        },
        jsonLdSchemas: [
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Velvet Desk Lamp",
            description: "Minimalist desk lamp with warm dimmable LED.",
            image:
              "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop",
            offers: {
              "@type": "Offer",
              price: "189.50",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        ],
      },
    },
  ];

  for (const product of products) {
    const { seo, ...productData } = product;
    await prisma.product.create({
      data: {
        ...productData,
        seo: { create: seo },
      },
    });
  }

  await prisma.redirect.createMany({
    data: [
      {
        sourceUrl: "/old-catalog",
        targetUrl: "/#catalog",
        permanent: true,
      },
      {
        sourceUrl: "/legacy-products",
        targetUrl: "/#catalog",
        permanent: false,
      },
    ],
  });

  console.log(`Seeded home SEO (${homeSeo.id}), ${products.length} products, and 2 redirects.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
