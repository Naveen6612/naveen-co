
import { ExternalLink, Github, Star } from "lucide-react";

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

// Add or remove repository names here.
// Use the exact names from GitHub.
const FEATURED_REPOS = [
  "vercel-clone",
  "DCFUND",
  "MultisigSafe",
  "train-serving-skew",
  "web3_wallet"
];

async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/Naveen6612/repos?per_page=100",
      {
        next: { revalidate: 3600 },
        headers: {
          Accept: "application/vnd.github+json",
        },
      }
    );

    if (!res.ok) return [];

    const data: Repo[] = await res.json();

    // Only show repositories selected above,
    // in the exact order specified above.
    return FEATURED_REPOS
      .map(name => data.find(repo => repo.name === name))
      .filter((repo): repo is Repo => repo !== undefined && !repo.fork);

  } catch {
    return [];
  }
}

export async function GithubRepos() {
  const repos = await getRepos();

  return (
    <div className="repo-grid">
      {repos.length ? (
        repos.map(repo => (
          <a
            className="repo-card"
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            key={repo.name}
          >
            <div className="repo-top">
              <Github size={17} />
              <ExternalLink size={14} />
            </div>

            <h3>{repo.name.replaceAll("-", " ")}</h3>

            <p>
              {repo.description ||
                "An open-source project by Naveen."}
            </p>

            <div className="repo-meta">
              {repo.language && (
                <span>
                  <i className="language-dot" /> {repo.language}
                </span>
              )}

              <span>
                <Star size={13} /> {repo.stargazers_count}
              </span>
            </div>
          </a>
        ))
      ) : (
        <div className="api-fallback">
          <p>Featured repositories are currently unavailable.</p>
          <a
            href="https://github.com/Naveen6612"
            target="_blank"
            rel="noreferrer"
          >
            Browse all repositories ↗
          </a>
        </div>
      )}
    </div>
  );
}
