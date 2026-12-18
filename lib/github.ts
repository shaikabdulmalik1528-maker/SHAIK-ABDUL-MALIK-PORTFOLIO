import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
  fork: boolean;
}

export interface GitHubShowcaseData {
  source: "live" | "fallback";
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  fetchedAt: string;
  note?: string;
}

const FALLBACK_REPOS: GitHubRepo[] = PROJECTS.filter((p) => p.githubUrl).map(
  (project, index) => ({
    id: index + 1,
    name: project.title,
    description: project.shortDescription,
    html_url: project.githubUrl!,
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "",
    topics: project.tags,
    fork: false,
  })
);

export async function fetchGitHubShowcase(): Promise<GitHubShowcaseData> {
  const username = PROFILE.githubUsername;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "malik-ai-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=8&type=owner`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return {
        source: "fallback",
        profile: null,
        repos: FALLBACK_REPOS,
        fetchedAt: new Date().toISOString(),
        note: `GitHub API returned status ${profileRes.status}/${reposRes.status}. Showing curated portfolio repository data.`,
      };
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const rawRepos = (await reposRes.json()) as GitHubRepo[];
    const repos = rawRepos.filter((r) => !r.fork).slice(0, 6);

    return {
      source: "live",
      profile,
      repos: repos.length > 0 ? repos : FALLBACK_REPOS,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {
      source: "fallback",
      profile: null,
      repos: FALLBACK_REPOS,
      fetchedAt: new Date().toISOString(),
      note: "Unable to reach GitHub API right now. Showing curated portfolio repository links.",
    };
  }
}

