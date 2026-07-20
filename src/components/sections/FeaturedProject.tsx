"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  FileText,
  ArrowDown,
} from "lucide-react";
import { featuredProject } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { TechBadge } from "@/components/shared/TechBadge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fadeUp, defaultTransition } from "@/lib/animations";

export function FeaturedProject() {
  const [slide, setSlide] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const current = featuredProject.screenshots[slide];

  const nextSlide = () =>
    setSlide((s) => (s + 1) % featuredProject.screenshots.length);
  const prevSlide = () =>
    setSlide(
      (s) =>
        (s - 1 + featuredProject.screenshots.length) %
        featuredProject.screenshots.length
    );

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Featured Project"
          subtitle="A deep dive into my flagship full-stack mobile commerce platform"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={defaultTransition}
        >
          <GlassCard glow className="overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-card border border-border">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6"
                    >
                      <div className="relative h-[85%] w-auto aspect-[9/19] rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
                        <Image
                          src={current.src}
                          alt={current.title}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 200px, 280px"
                        />
                      </div>
                      <p className="mt-3 text-sm font-medium">{current.title}</p>
                      <p className="text-xs text-muted text-center">
                        {current.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <button
                    onClick={prevSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer z-10"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer z-10"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={18} />
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {featuredProject.screenshots.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                          i === slide ? "bg-primary w-6" : "bg-muted/40"
                        }`}
                        aria-label={`Go to screenshot ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                  {featuredProject.title}
                </h3>
                <p className="mt-4 text-muted leading-relaxed">
                  {featuredProject.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {featuredProject.techStack.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {featuredProject.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={featuredProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitBranch size={16} />
                        GitHub
                      </a>
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    <FileText size={16} />
                    Case Study
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-lg font-semibold mb-6 text-center">
                System Architecture
              </h4>
              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-0">
                {featuredProject.architecture.map((node, i) => (
                  <div key={node} className="flex flex-col md:flex-row items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.15 }}
                      whileHover={{ scale: 1.05 }}
                      className="px-5 py-3 rounded-xl glass-card text-sm font-medium text-center min-w-[120px]"
                    >
                      {node}
                    </motion.div>
                    {i < featuredProject.architecture.length - 1 && (
                      <motion.div
                        animate={{ y: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        className="my-1 md:my-0 md:mx-3 text-primary"
                      >
                        <ArrowDown className="md:hidden" size={20} />
                        <span className="hidden md:inline text-primary">→</span>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <Tabs defaultValue="features">
                <TabsList className="w-full flex-wrap h-auto gap-1">
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="challenges">Challenges</TabsTrigger>
                  <TabsTrigger value="role">Role & Responsibilities</TabsTrigger>
                </TabsList>

                <TabsContent value="features">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-2">
                    {featuredProject.features.map((feature, i) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ y: -2 }}
                        className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-center text-sm"
                      >
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="challenges">
                  <div className="grid md:grid-cols-2 gap-6 mt-2">
                    <div>
                      <h5 className="font-semibold text-red-400 mb-3">Challenges</h5>
                      <ul className="space-y-2">
                        {featuredProject.challenges.map((c) => (
                          <li key={c} className="text-sm text-muted flex gap-2">
                            <span className="text-red-400 shrink-0">✕</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-green-400 mb-3">Solutions</h5>
                      <ul className="space-y-2">
                        {featuredProject.solutions.map((s) => (
                          <li key={s} className="text-sm text-muted flex gap-2">
                            <span className="text-green-400 shrink-0">✓</span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="role">
                  <div className="mt-2">
                    <p className="text-primary font-medium mb-3">
                      {featuredProject.role}
                    </p>
                    <ul className="space-y-2">
                      {featuredProject.responsibilities.map((r) => (
                        <li key={r} className="text-sm text-muted flex gap-2">
                          <span className="text-primary shrink-0">▸</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
