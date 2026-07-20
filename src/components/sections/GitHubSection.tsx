"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GitBranch,
  Star,
  GitFork,
  ExternalLink,
  Users,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GlassCard } from "@/components/shared/GlassCard";
import { TechBadge } from "@/components/shared/TechBadge";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/animations";
import type { GitHubProfile, GitHubRepo } from "@/types";

export function GitHubSection() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          setProfile(data.profile);
          setRepos(data.repos);
          setLanguages(data.languages);
        }
      } catch {
        // Fallback silently
      } finally {
        setLoading(false);
      }
    }
    fetchGitHub();
  }, []);

  return (
    <section id="github" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="GitHub Activity"
          subtitle="Open source contributions and repository highlights"
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {loading ? (
            <GlassCard className="text-center py-16">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"
              />
              <p className="mt-4 text-muted">Loading GitHub data...</p>
            </GlassCard>
          ) : profile ? (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <motion.div variants={fadeUp} transition={defaultTransition}>
                <GlassCard glow className="h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <Image
                      src={profile.avatar_url}
                      alt={profile.name || profile.login}
                      width={64}
                      height={64}
                      className="rounded-full border-2 border-primary/30"
                    />
                    <div>
                      <h3 className="font-semibold text-lg">
                        {profile.name || profile.login}
                      </h3>
                      <p className="text-sm text-muted">@{profile.login}</p>
                    </div>
                  </div>
                  {profile.bio && (
                    <p className="text-sm text-muted mb-4">{profile.bio}</p>
                  )}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-white/5">
                      <BookOpen size={16} className="mx-auto text-primary mb-1" />
                      <p className="text-lg font-bold">{profile.public_repos}</p>
                      <p className="text-xs text-muted">Repos</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5">
                      <Users size={16} className="mx-auto text-primary mb-1" />
                      <p className="text-lg font-bold">{profile.followers}</p>
                      <p className="text-xs text-muted">Followers</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5">
                      <GitBranch size={16} className="mx-auto text-primary mb-1" />
                      <p className="text-lg font-bold">{profile.following}</p>
                      <p className="text-xs text-muted">Following</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
                      <GitBranch size={16} />
                      View Profile
                    </a>
                  </Button>
                </GlassCard>
              </motion.div>

              {/* Repositories */}
              <motion.div
                variants={fadeUp}
                transition={defaultTransition}
                className="lg:col-span-2"
              >
                <GlassCard className="h-full">
                  <h4 className="font-semibold mb-4">Pinned Repositories</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {repos.slice(0, 6).map((repo) => (
                      <motion.a
                        key={repo.name}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        className="p-4 rounded-xl border border-border hover:border-primary/30 transition-colors block"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <GitBranch size={14} className="text-muted" />
                          <span className="text-sm font-medium text-primary">
                            {repo.name}
                          </span>
                        </div>
                        {repo.description && (
                          <p className="text-xs text-muted line-clamp-2 mb-3">
                            {repo.description}
                          </p>
                        )}
                        <div className="flex items-center gap-3 text-xs text-muted">
                          {repo.language && (
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-primary" />
                              {repo.language}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Star size={12} />
                            {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork size={12} />
                            {repo.forks_count}
                          </span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>

              {/* Languages */}
              {Object.keys(languages).length > 0 && (
                <motion.div
                  variants={fadeUp}
                  transition={defaultTransition}
                  className="lg:col-span-3"
                >
                  <GlassCard>
                    <h4 className="font-semibold mb-4">Top Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(languages)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 8)
                        .map(([lang, count]) => (
                          <TechBadge key={lang} label={`${lang} (${count})`} />
                        ))}
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {/* Contribution Graph Placeholder */}
              <motion.div
                variants={fadeUp}
                transition={defaultTransition}
                className="lg:col-span-3"
              >
                <GlassCard>
                  <h4 className="font-semibold mb-4">Contribution Activity</h4>
                  <div className="flex items-center justify-center py-8">
                    <a
                      href={`https://github.com/${siteConfig.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      View contribution graph on GitHub
                    </a>
                  </div>
                  <ContributionGrid />
                </GlassCard>
              </motion.div>
            </div>
          ) : (
            <GlassCard className="text-center py-12">
              <GitBranch size={40} className="mx-auto text-muted mb-4" />
              <p className="text-muted mb-4">
                Unable to load GitHub data. Visit my profile directly.
              </p>
              <Button asChild>
                <a
                  href={`https://github.com/${siteConfig.githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitBranch size={16} />
                  View GitHub Profile
                </a>
              </Button>
            </GlassCard>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function ContributionGrid() {
  const weeks = 52;
  const days = 7;

  const getColor = (w: number, d: number) => {
    const hash = (w * 7 + d) % 10;
    if (hash > 7) return "#3B82F6";
    if (hash > 5) return "rgba(59,130,246,0.5)";
    if (hash > 3) return "rgba(59,130,246,0.2)";
    return "rgba(148,163,184,0.1)";
  };

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-[3px] min-w-max">
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} className="flex flex-col gap-[3px]">
            {Array.from({ length: days }).map((_, d) => (
              <div
                key={d}
                className="w-[11px] h-[11px] rounded-sm"
                style={{ backgroundColor: getColor(w, d) }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
