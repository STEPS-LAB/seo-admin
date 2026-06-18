"use client";

import { JsonLdEditor } from "@/components/admin/seo/JsonLdEditor";
import { MetaTagsSection } from "@/components/admin/seo/MetaTagsSection";
import { OpenGraphPreview } from "@/components/admin/seo/OpenGraphPreview";
import { RobotsSection } from "@/components/admin/seo/RobotsSection";
import { SeoScore } from "@/components/admin/seo/SeoScore";
import type { SeoFormData } from "@/lib/types";

type SeoModuleProps = {
  data: SeoFormData;
  onChange: (data: SeoFormData) => void;
  showScore?: boolean;
};

export function SeoModule({ data, onChange, showScore = true }: SeoModuleProps) {
  return (
    <div className="space-y-8">
      {showScore && <SeoScore data={data} />}
      <MetaTagsSection data={data} onChange={onChange} />
      <RobotsSection data={data} onChange={onChange} />
      <OpenGraphPreview data={data} onChange={onChange} />
      <JsonLdEditor data={data} onChange={onChange} />
    </div>
  );
}
