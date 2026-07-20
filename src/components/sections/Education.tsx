"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Award } from "lucide-react";
import { education, certificates } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeUp, defaultTransition } from "@/lib/animations";

export function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="education" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in software engineering"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={defaultTransition}
          className="max-w-2xl mx-auto"
        >
          <GlassCard glow className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <GraduationCap size={32} className="text-primary" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold">{education.degree}</h3>
            <p className="mt-2 text-primary font-medium">{education.institution}</p>
            <p className="mt-1 text-muted">{education.period}</p>
            <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
              <span className="text-sm text-muted">CGPA</span>
              <span className="text-2xl font-bold gradient-text">{education.cgpa}</span>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

export function Certificates() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section-padding pt-0">
      <div className="container-custom">
        <SectionHeading
          title="Certificates"
          subtitle="Professional certifications and achievements"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={defaultTransition}
        >
          {certificates.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <GlassCard key={cert.title}>
                  <Award size={24} className="text-primary mb-3" />
                  <h4 className="font-semibold">{cert.title}</h4>
                  <p className="text-sm text-muted mt-1">{cert.issuer}</p>
                  <p className="text-xs text-muted mt-2">{cert.date}</p>
                </GlassCard>
              ))}
            </div>
          ) : (
            <GlassCard className="text-center py-12">
              <Award size={40} className="mx-auto text-muted/50 mb-4" />
              <p className="text-muted">
                Certificates will be displayed here. Check back soon!
              </p>
            </GlassCard>
          )}
        </motion.div>
      </div>
    </section>
  );
}
