"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Smartphone,
  Layers,
  Code,
  Palette,
  Wind,
  Server,
  Zap,
  Globe,
  Database,
  Flame,
  Braces,
  Coffee,
  Cpu,
  ShoppingBag,
  Store,
  Phone,
  GitBranch,
  Send,
  PenTool,
} from "lucide-react";
import { skillCategories } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  smartphone: Smartphone,
  layers: Layers,
  code: Code,
  palette: Palette,
  wind: Wind,
  server: Server,
  zap: Zap,
  globe: Globe,
  database: Database,
  flame: Flame,
  braces: Braces,
  snake: Braces,
  coffee: Coffee,
  cpu: Cpu,
  "shopping-bag": ShoppingBag,
  store: Store,
  phone: Phone,
  "git-branch": GitBranch,
  github: GitBranch,
  send: Send,
  figma: PenTool,
};

export function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Tools and technologies I use to bring ideas to life"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={fadeUp}
              transition={defaultTransition}
            >
              <GlassCard className="h-full">
                <h3 className="text-lg font-semibold mb-4 gradient-text">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill) => {
                    const Icon = iconMap[skill.icon] || Code;
                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.05, x: 4 }}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <Icon size={18} className="text-primary shrink-0" />
                        <span className="text-sm text-muted">{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
