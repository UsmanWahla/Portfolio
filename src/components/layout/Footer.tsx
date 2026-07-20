"use client";

import { motion } from "framer-motion";
import { GitBranch, Link2, Mail, Heart } from "lucide-react";
import { siteConfig, socialLinks } from "@/lib/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  github: <GitBranch size={18} />,
  linkedin: <Link2 size={18} />,
  mail: <Mail size={18} />,
};

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted flex items-center gap-1">
            Made with{" "}
            <Heart size={14} className="text-red-400 fill-red-400" /> using
            Next.js
          </p>

          <p className="text-sm text-muted">
            {siteConfig.name} &copy; {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted hover:text-primary transition-colors"
                aria-label={link.label}
              >
                {iconMap[link.icon]}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
