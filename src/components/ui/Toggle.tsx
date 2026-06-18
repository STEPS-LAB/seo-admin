"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  id?: string;
};

export function Toggle({
  checked,
  onChange,
  label,
  description,
  id,
}: ToggleProps) {
  const toggleId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-white p-4">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={toggleId}
          className="block text-sm font-medium text-slate-900"
        >
          {label}
        </label>
        {description && (
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        )}
      </div>
      <button
        id={toggleId}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2",
          checked
            ? "border-indigo-600 bg-indigo-600"
            : "border-slate-200 bg-slate-100",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          animate={{ x: checked ? 22 : 2 }}
          className="absolute top-1 inline-block h-5 w-5 rounded-full bg-white shadow-sm"
        />
      </button>
    </div>
  );
}
