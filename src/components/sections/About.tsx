"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Code, Smartphone, Server, Brain, ShoppingBag } from "lucide-react";
import { aboutHighlights, stats, siteConfig } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/animations";

const highlightIcons = [GraduationCap, Code, Smartphone, Server, Brain, ShoppingBag];

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="About Me"
          subtitle="Software engineer passionate about building products that make an impact"
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            <GlassCard glow className="h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/30 shrink-0">
                  <Image
                    src={siteConfig.profileImage}
                    alt={siteConfig.name}
                    fill
                    className="object-cover object-top"
                    sizes="64px"
                  />
                </div>
                <div>
                  <motion.h3
                    variants={fadeUp}
                    transition={defaultTransition}
                    className="text-xl font-semibold"
                  >
                    Who I Am
                  </motion.h3>
                  <p className="text-sm text-muted">{siteConfig.title}</p>
                </div>
              </div>
              <ul className="space-y-4">
                {aboutHighlights.map((item, i) => {
                  const Icon = highlightIcons[i];
                  return (
                    <motion.li
                      key={item}
                      variants={fadeUp}
                      transition={defaultTransition}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={16} className="text-primary" />
                      </div>
                      <span className="text-muted leading-relaxed">{item}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} transition={defaultTransition}>
                <GlassCard className="text-center py-8">
                  <p className="text-3xl md:text-4xl font-bold gradient-text">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
