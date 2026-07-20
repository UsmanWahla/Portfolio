"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderOpen } from "lucide-react";
import { siteConfig, typingRoles } from "@/lib/data/portfolio";
import { Button } from "@/components/ui/button";
import { TypingAnimation } from "@/components/shared/TypingAnimation";
import { FloatingIcons } from "@/components/shared/FloatingIcons";
import { fadeUp, slideLeft, slideRight, defaultTransition } from "@/lib/animations";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding pt-28 md:pt-32 overflow-hidden"
    >
      <FloatingIcons />

      <div className="container-custom grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideLeft}
          transition={{ ...defaultTransition, delay: 0.2 }}
        >
          <motion.p
            variants={fadeUp}
            className="text-primary font-medium mb-4 tracking-wide uppercase text-sm"
          >
            Welcome to my portfolio
          </motion.p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            {siteConfig.name}
          </h1>

          <p className="mt-4 text-xl md:text-2xl text-muted font-medium">
            {siteConfig.title}
          </p>

          <div className="mt-3 h-8 text-lg md:text-xl text-primary font-mono">
            <TypingAnimation words={typingRoles} />
          </div>

          <p className="mt-6 text-muted text-base md:text-lg max-w-lg leading-relaxed">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href="#projects">
                <FolderOpen size={18} />
                View Projects
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/cv.pdf" download="Muhammad_Usman_Tahir_CV.pdf">
                <Download size={18} />
                Download CV
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideRight}
          transition={{ ...defaultTransition, delay: 0.4 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-sm lg:max-w-md">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-3xl scale-110"
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative glass-card rounded-3xl p-6 glow-primary flex flex-col items-center">
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
                  <Image
                    src={siteConfig.profileImage}
                    alt={siteConfig.name}
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 768px) 192px, 224px"
                  />
                </div>
                <motion.div
                  className="absolute -inset-2 rounded-full border border-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>

              <p className="mt-6 text-lg font-semibold">{siteConfig.name}</p>
              <p className="text-sm text-primary font-medium">{siteConfig.title}</p>

              <div className="mt-5 flex gap-3 flex-wrap justify-center">
                {["React Native", "Node.js", "Shopify", "Python"].map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 font-mono"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-primary transition-colors"
        aria-label="Scroll to about section"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
}
