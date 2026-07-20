import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/data/portfolio";
import type { GitHubProfile, GitHubRepo } from "@/types";

export const revalidate = 3600;

export async function GET() {
  const username = siteConfig.githubUsername;

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`,
        { next: { revalidate: 3600 } }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub data" },
        { status: 502 }
      );
    }

    const profile: GitHubProfile = await profileRes.json();
    const repos: GitHubRepo[] = await reposRes.json();

    const languages: Record<string, number> = {};
    repos.forEach((repo) => {
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    return NextResponse.json({ profile, repos, languages });
  } catch {
    return NextResponse.json(
      { error: "GitHub API unavailable" },
      { status: 500 }
    );
  }
}
