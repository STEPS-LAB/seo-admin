"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  showCounter?: boolean;
  optimalRange?: [number, number];
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      showCounter,
      optimalRange,
      maxLength,
      value,
      id,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const length = String(value ?? "").length;

    const counterColor = (() => {
      if (!showCounter || !optimalRange) return "text-slate-400";
      const [min, max] = optimalRange;
      if (length >= min && length <= max) return "text-emerald-600";
      if (length >= min - 20 && length <= max + 20) return "text-amber-600";
      return "text-red-500";
    })();

    return (
      <div className="space-y-1.5">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={textareaId}
              className="block text-sm font-medium text-slate-700"
            >
              {label}
            </label>
            {showCounter && (
              <span className={cn("text-xs font-medium", counterColor)}>
                {length}
                {maxLength ? ` / ${maxLength}` : ""}
              </span>
            )}
          </div>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          value={value}
          maxLength={maxLength}
          className={cn(
            "w-full resize-y rounded-lg border border-slate-100 bg-white px-3 py-2 text-sm text-slate-900",
            "placeholder:text-slate-400 transition-colors",
            "focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
            error && "border-red-300 focus:border-red-300 focus:ring-red-500/20",
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
