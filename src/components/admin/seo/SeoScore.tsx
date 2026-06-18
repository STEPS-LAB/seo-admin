"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { analyzeSeo } from "@/lib/seo/analyzer";
import type { SeoCheckStatus, SeoFormData } from "@/lib/types";
import { cn } from "@/lib/utils";

type SeoScoreProps = {
  data: SeoFormData;
};

const statusColors: Record<SeoCheckStatus, string> = {
  good: "bg-emerald-500",
  warning: "bg-amber-500",
  bad: "bg-red-500",
};

const statusLabels: Record<SeoCheckStatus, string> = {
  good: "Good",
  warning: "Needs improvement",
  bad: "Issue",
};

function ScoreRing({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 128 128">
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="10"
        />
        <motion.circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={score}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl font-bold text-slate-900"
        >
          {score}
        </motion.span>
        <span className="text-xs text-slate-500">/ 100</span>
      </div>
    </div>
  );
}

export function SeoScore({ data }: SeoScoreProps) {
  const analysis = analyzeSeo(data);

  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        SEO Analysis
      </h3>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <ScoreRing score={analysis.score} />
        <ul className="w-full space-y-2" aria-label="SEO checklist">
          {analysis.items.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2"
            >
              <span
                className={cn(
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                  statusColors[item.status],
                )}
                aria-label={statusLabels[item.status]}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-slate-900">
                    {item.label}
                  </p>
                  <span className="shrink-0 text-xs text-slate-400">
                    {item.points}/{item.maxPoints}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{item.message}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
