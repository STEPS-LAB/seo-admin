import type { SeoMetadata } from "@/generated/prisma/client";
import type { InputJsonValue } from "@/generated/prisma/internal/prismaNamespace";
import {
  DEFAULT_OPEN_GRAPH,
  DEFAULT_ROBOTS,
  DEFAULT_SEO_FORM,
  type OpenGraphConfig,
  type RobotsConfig,
  type SeoFormData,
} from "@/lib/types";

export function seoToFormData(
  seo: SeoMetadata | null | undefined,
): SeoFormData {
  if (!seo) return { ...DEFAULT_SEO_FORM };

  const robots = (seo.robots as RobotsConfig) ?? DEFAULT_ROBOTS;
  const openGraph = (seo.openGraph as OpenGraphConfig) ?? DEFAULT_OPEN_GRAPH;
  const jsonLdSchemas = Array.isArray(seo.jsonLdSchemas)
    ? (seo.jsonLdSchemas as unknown[])
    : [];

  return {
    metaTitle: seo.metaTitle ?? "",
    metaDescription: seo.metaDescription ?? "",
    keywords: seo.keywords ?? [],
    canonicalUrl: seo.canonicalUrl ?? "",
    focusKeyword: seo.focusKeyword ?? "",
    robots: {
      noindex: Boolean(robots.noindex),
      nofollow: Boolean(robots.nofollow),
      noarchive: Boolean(robots.noarchive),
    },
    openGraph: {
      title: openGraph.title ?? "",
      description: openGraph.description ?? "",
      imageUrl: openGraph.imageUrl ?? "",
    },
    jsonLdSchemas,
  };
}

export function formDataToSeoInput(data: SeoFormData) {
  return {
    metaTitle: data.metaTitle || null,
    metaDescription: data.metaDescription || null,
    keywords: data.keywords,
    canonicalUrl: data.canonicalUrl || null,
    focusKeyword: data.focusKeyword || null,
    robots: data.robots as InputJsonValue,
    openGraph: data.openGraph as InputJsonValue,
    jsonLdSchemas: data.jsonLdSchemas as InputJsonValue,
  };
}
