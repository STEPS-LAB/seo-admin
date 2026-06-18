"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type TabItem = {
  href: string;
  label: string;
};

type TabsProps = {
  items: TabItem[];
  className?: string;
};

export function Tabs({ items, className }: TabsProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex gap-1 overflow-x-auto rounded-xl border border-slate-100 bg-white p-1",
        className,
      )}
      aria-label="Admin navigation"
    >
      {items.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
              isActive ? "text-indigo-600" : "text-slate-600 hover:text-slate-900",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="admin-tab-underline"
                className="absolute inset-0 rounded-lg bg-indigo-50"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
