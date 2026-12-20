import { CodeIcon, ExternalIcon } from "@yuktishaalaa/yuktai/icons";

// Live GitHub repos, pulled from the public REST API (no token needed, so nothing to
// configure). Revalidated every 6 hours, so new repos and star counts show up on their
// own without a redeploy. Forks and the two already featured above ("yuktai",
// "job-finder") are left out so nothing repeats.
type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
};

const GITHUB_USER = "sandeep-miriyala";
const EXCLUDE = new Set(["yuktai", "job-finder", "portfolio"]);

async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 21600 }, // 6 hours
    });
    if (!res.ok) return [];
    const repos: Repo[] = await res.json();
    return repos
      .filter((r) => !r.fork && !r.archived && !EXCLUDE.has(r.name))
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);
  } catch {
    return [];
  }
}

export default async function GitHubProjects() {
  const repos = await getRepos();
  if (repos.length === 0) return null;

  return (
    <div className="pf-gh">
      <div className="pf-head">
        <h3>More on GitHub</h3>
        <a className="pf-more" href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          All repositories<ExternalIcon size={15} aria-hidden="true" />
        </a>
      </div>
      <ul className="pf-gh-grid">
        {repos.map((r) => (
          <li key={r.name}>
            <a href={r.html_url} target="_blank" rel="noopener noreferrer">
              <CodeIcon size={18} aria-hidden="true" />
              <span>{r.name}</span>
            </a>
            {r.description && <p>{r.description}</p>}
            <p className="pf-gh-meta">
              {r.language && <span>{r.language}</span>}
              {r.stargazers_count > 0 && <span aria-label={`${r.stargazers_count} stars`}>★ {r.stargazers_count}</span>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
