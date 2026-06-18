"use client";

import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import type { SeoFormData } from "@/lib/types";

type OpenGraphPreviewProps = {
  data: SeoFormData;
  onChange: (data: SeoFormData) => void;
  siteName?: string;
};

export function OpenGraphPreview({
  data,
  onChange,
  siteName = "Store",
}: OpenGraphPreviewProps) {
  const ogTitle = data.openGraph.title || data.metaTitle || "Page Title";
  const ogDescription =
    data.openGraph.description ||
    data.metaDescription ||
    "Page description will appear here when shared on social platforms.";
  const ogImage = data.openGraph.imageUrl;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Open Graph Preview
      </h3>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <Input
            label="OG Title"
            value={data.openGraph.title}
            onChange={(e) =>
              onChange({
                ...data,
                openGraph: { ...data.openGraph, title: e.target.value },
              })
            }
            placeholder="Defaults to meta title"
          />
          <Input
            label="OG Description"
            value={data.openGraph.description}
            onChange={(e) =>
              onChange({
                ...data,
                openGraph: { ...data.openGraph, description: e.target.value },
              })
            }
            placeholder="Defaults to meta description"
          />
          <Input
            label="OG Image URL"
            type="url"
            value={data.openGraph.imageUrl}
            onChange={(e) =>
              onChange({
                ...data,
                openGraph: { ...data.openGraph, imageUrl: e.target.value },
              })
            }
            placeholder="https://example.com/og-image.jpg"
          />
        </div>
        <Card padding="none" className="overflow-hidden">
          <p className="border-b border-slate-100 px-4 py-2 text-xs font-medium text-slate-500">
            Social share preview
          </p>
          {ogImage ? (
            <div className="aspect-[1.91/1] w-full bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ogImage}
                alt="Open Graph preview"
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          ) : (
            <div className="flex aspect-[1.91/1] items-center justify-center bg-slate-50 text-sm text-slate-400">
              No image URL set
            </div>
          )}
          <div className="space-y-1 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              {siteName}
            </p>
            <p className="line-clamp-2 text-base font-semibold text-slate-900">
              {ogTitle}
            </p>
            <p className="line-clamp-2 text-sm text-slate-500">
              {ogDescription}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
