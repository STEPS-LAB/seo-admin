"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { SeoFormData } from "@/lib/types";
import { keywordsToString, parseKeywords } from "@/lib/utils";

type MetaTagsSectionProps = {
  data: SeoFormData;
  onChange: (data: SeoFormData) => void;
};

export function MetaTagsSection({ data, onChange }: MetaTagsSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Standard Meta Tags
      </h3>
      <Input
        label="Meta Title"
        value={data.metaTitle}
        onChange={(e) => onChange({ ...data, metaTitle: e.target.value })}
        placeholder="Page title for search engines"
        showCounter
        optimalRange={[50, 60]}
        maxLength={70}
      />
      <Textarea
        label="Meta Description"
        value={data.metaDescription}
        onChange={(e) => onChange({ ...data, metaDescription: e.target.value })}
        placeholder="Compelling description for search results"
        showCounter
        optimalRange={[120, 160]}
        maxLength={200}
      />
      <Input
        label="Focus Keyword"
        value={data.focusKeyword}
        onChange={(e) => onChange({ ...data, focusKeyword: e.target.value })}
        placeholder="Primary keyword to optimize for"
      />
      <Input
        label="Keywords"
        value={keywordsToString(data.keywords)}
        onChange={(e) =>
          onChange({ ...data, keywords: parseKeywords(e.target.value) })
        }
        placeholder="keyword one, keyword two, keyword three"
      />
      <Input
        label="Canonical URL"
        type="url"
        value={data.canonicalUrl}
        onChange={(e) => onChange({ ...data, canonicalUrl: e.target.value })}
        placeholder="https://example.com/page"
      />
    </div>
  );
}
