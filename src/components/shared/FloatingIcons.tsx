"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Flame,
  GitBranch,
  ShoppingBag,
  Database,
  Braces,
} from "lucide-react";

const icons = [
  { Icon: Code2, label: "React", color: "#61DAFB", x: "10%", y: "15%", delay: 0 },
  { Icon: Database, label: "Node", color: "#68A063", x: "85%", y: "20%", delay: 0.5 },
  { Icon: Braces, label: "Python", color: "#3776AB", x: "75%", y: "70%", delay: 1 },
  { Icon: ShoppingBag, label: "Shopify", color: "#96BF48", x: "15%", y: "75%", delay: 1.5 },
  { Icon: Flame, label: "Firebase", color: "#FFCA28", x: "50%", y: "10%", delay: 2 },
  { Icon: GitBranch, label: "GitHub", color: "#F8FAFC", x: "90%", y: "50%", delay: 2.5 },
];

export function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map(({ Icon, label, color, x, y, delay }) => (
        <motion.div
          key={label}
          className="absolute hidden md:flex items-center justify-center w-12 h-12 rounded-xl glass-card"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.4, 0.8, 0.4],
            y: [-8, 8, -8],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 3, repeat: Infinity, delay },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
            scale: { duration: 0.5, delay: delay * 0.5 },
          }}
        >
          <Icon size={22} style={{ color }} aria-hidden />
          <span className="sr-only">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
