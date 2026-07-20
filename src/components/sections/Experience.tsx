"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar } from "lucide-react";
import { experiences } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeUp, defaultTransition } from "@/lib/animations";

export function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Experience"
          subtitle="Professional journey and hands-on industry experience"
        />

        <div ref={ref} className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title + exp.company}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: i * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-6 mb-12 ${
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 mt-6 z-10">
                <motion.div
                  className="absolute inset-0 rounded-full bg-primary"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              <div className="ml-12 md:ml-0 md:w-1/2">
                <GlassCard glow={i === 0}>
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Briefcase size={16} />
                    <span className="text-sm font-medium">{exp.company}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{exp.title}</h3>
                  <div className="flex items-center gap-2 mt-2 text-sm text-muted">
                    <Calendar size={14} />
                    <span>
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-muted flex items-start gap-2"
                      >
                        <span className="text-primary mt-1.5 shrink-0">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
