"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  className?: string;
}

export function TechBadge({ label, className }: TechBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center rounded-lg px-3 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20",
        className
      )}
    >
      {label}
    </motion.span>
  );
}
