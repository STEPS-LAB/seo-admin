"use client";

import { Toggle } from "@/components/ui/Toggle";
import type { SeoFormData } from "@/lib/types";

type RobotsSectionProps = {
  data: SeoFormData;
  onChange: (data: SeoFormData) => void;
};

export function RobotsSection({ data, onChange }: RobotsSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Robots & Indexing
      </h3>
      <div className="space-y-3">
        <Toggle
          label="NoIndex"
          description="Prevent search engines from indexing this page"
          checked={data.robots.noindex}
          onChange={(noindex) =>
            onChange({ ...data, robots: { ...data.robots, noindex } })
          }
        />
        <Toggle
          label="NoFollow"
          description="Prevent search engines from following links"
          checked={data.robots.nofollow}
          onChange={(nofollow) =>
            onChange({ ...data, robots: { ...data.robots, nofollow } })
          }
        />
        <Toggle
          label="NoArchive"
          description="Prevent cached copies in search results"
          checked={data.robots.noarchive}
          onChange={(noarchive) =>
            onChange({ ...data, robots: { ...data.robots, noarchive } })
          }
        />
      </div>
    </div>
  );
}
