"use client";

import { useState } from "react";
import { SeoModule } from "@/components/admin/seo/SeoModule";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { upsertPageSeo } from "@/lib/actions/seo";
import { seoToFormData } from "@/lib/seo/serialize";
import type { SeoFormData } from "@/lib/types";
import type { SeoMetadata } from "@/generated/prisma/client";

type SeoPageClientProps = {
  homeSeo: SeoMetadata | null;
};

export function SeoPageClient({ homeSeo }: SeoPageClientProps) {
  const [data, setData] = useState<SeoFormData>(seoToFormData(homeSeo));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await upsertPageSeo("home", data);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Advanced SEO Management
          </h1>
          <p className="text-sm text-slate-500">
            Configure homepage meta tags, robots, Open Graph, and JSON-LD schemas
          </p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : saved ? "Saved!" : "Save SEO Settings"}
        </Button>
      </div>

      <Card>
        <p className="mb-6 text-sm text-slate-500">
          Editing SEO for:{" "}
          <span className="font-medium text-slate-900">Homepage (/)</span>
        </p>
        <SeoModule data={data} onChange={setData} />
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save SEO Settings"}
        </Button>
      </div>
    </div>
  );
}
