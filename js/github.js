/* ═══════════════════════════════════════════════════
   VK PORTFOLIO — GITHUB INTEGRATION
   Fetches live data from GitHub API
═══════════════════════════════════════════════════ */

const GITHUB_USERNAME = 'vkcodes-dev';
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}`;
const GITHUB_REPOS_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;

/* Language color map */
const LANG_COLORS = {
  Python:     '#3572A5',
  JavaScript: '#f1e05a',
  Java:       '#b07219',
  HTML:       '#e34c26',
  CSS:        '#563d7c',
  TypeScript: '#2b7489',
  Shell:      '#89e051',
  Jupyter:    '#DA5B0B',
  SQL:        '#e38c00',
  Other:      '#8b949e',
};

/* Fallback descriptions for repos without a GitHub description set */
const REPO_DESCRIPTIONS = {
  'DSA-Journey': 'Daily DSA learning tracker — structured problem-solving practice across arrays, trees, graphs, DP & more, with solution notes and progress logs.',
  'API-Lens': 'A developer platform that monitors API key usage, tracks credit consumption across any REST API, and estimates remaining cost based on live usage patterns.',
};

function getRepoDescription(repo) {
  return repo.description || REPO_DESCRIPTIONS[repo.name] || null;
}

function getLangColor(lang) {
  return LANG_COLORS[lang] || LANG_COLORS.Other;
}

/* Format date as "X days/months ago" */
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1)  return 'today';
  if (days < 7)  return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

/* Render GitHub dashboard */
function renderGitHubDashboard(user, repos) {
  /* Update stat in hero / stats section */
  const ghStatEl = document.getElementById('gh-repos-stat');
  if (ghStatEl && user.public_repos) ghStatEl.textContent = user.public_repos + '+';

  const recGhEl = document.getElementById('rec-gh-repos');
  if (recGhEl && user.public_repos) recGhEl.textContent = `${user.public_repos} public repositories`;

  const dashboard = document.getElementById('githubDashboard');
  if (!dashboard) return;

  /* Compute language frequency from repos */
  const langCount = {};
  repos.forEach(r => {
    if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
  });
  const topLangs = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang]) => lang);

  /* Top repos (by stars, then recent activity) */
  const sorted = [...repos]
    .sort((a, b) => (b.stargazers_count - a.stargazers_count) || new Date(b.updated_at) - new Date(a.updated_at))
    .filter(r => !r.fork)
    .slice(0, 8);

  dashboard.innerHTML = `
    <div class="gh-profile">
      <div class="gh-avatar">${GITHUB_USERNAME.slice(0,2).toUpperCase()}</div>
      <div class="gh-info">
        <div class="gh-info-name">${user.name || GITHUB_USERNAME}</div>
        <div class="gh-info-login">@${user.login}</div>
        ${user.bio ? `<div class="gh-info-bio">${user.bio}</div>` : ''}
      </div>
    </div>
    <div class="gh-stats-row">
      <div class="gh-stat-pill"><i class="bi bi-folder2-open"></i> <strong>${user.public_repos}</strong> Repos</div>
      <div class="gh-stat-pill"><i class="bi bi-people"></i> <strong>${user.followers}</strong> Followers</div>
      <div class="gh-stat-pill"><i class="bi bi-person-check"></i> <strong>${user.following}</strong> Following</div>
    </div>
    ${topLangs.length > 0 ? `
    <div class="gh-section-label">Primary Languages</div>
    <div class="gh-langs-row">
      ${topLangs.map(lang => `
        <span class="gh-lang-badge">
          <span class="repo-lang-dot" style="background:${getLangColor(lang)}"></span>
          ${lang}
        </span>
      `).join('')}
    </div>` : ''}
    ${sorted.length > 0 ? `
    <div class="gh-section-label">Featured Repositories</div>
    <div class="gh-repos-inner">
      ${sorted.map(repo => `
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-row">
          <div class="gh-repo-info">
            <div class="gh-repo-name">
              <i class="bi bi-book"></i>
              ${repo.name}
              ${repo.fork ? '<span class="gh-fork-badge">fork</span>' : ''}
            </div>
            ${getRepoDescription(repo) ? `<div class="gh-repo-desc">${getRepoDescription(repo)}</div>` : ''}
          </div>
          <div class="gh-repo-meta">
            ${repo.language ? `
              <span class="gh-lang-badge">
                <span class="repo-lang-dot" style="background:${getLangColor(repo.language)}"></span>
                ${repo.language}
              </span>` : ''}
            ${repo.stargazers_count > 0 ? `
              <span class="gh-stat-mini"><i class="bi bi-star"></i> ${repo.stargazers_count}</span>` : ''}
            ${repo.forks_count > 0 ? `
              <span class="gh-stat-mini"><i class="bi bi-diagram-2"></i> ${repo.forks_count}</span>` : ''}
            <span class="gh-stat-mini"><i class="bi bi-clock"></i> ${timeAgo(repo.updated_at)}</span>
          </div>
        </a>
      `).join('')}
    </div>` : ''}
    <div class="gh-updated">
      <i class="bi bi-arrow-clockwise"></i>
      Live data from GitHub API · Last fetched ${new Date().toLocaleTimeString()}
    </div>
  `;

  /* Also populate the "more repos" section in Projects */
  renderMoreRepos(repos);
}

/* Render mini repo cards in the Projects section */
function renderMoreRepos(repos) {
  const grid = document.getElementById('githubReposGrid');
  if (!grid) return;

  /* Filter: exclude forks, pick repos not in featured 4 */
  const knownProjects = ['csc', 'sms', 'customer', 'news', 'flipkart'];
  const others = repos
    .filter(r => !r.fork)
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 6);

  if (others.length === 0) {
    grid.innerHTML = `<p class="text-muted" style="font-size:.85rem">No additional public repositories found.</p>`;
    return;
  }

  grid.innerHTML = others.map(repo => `
    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-mini-card" aria-label="${repo.name}">
      <div class="repo-mini-name">${repo.name}</div>
      <div class="repo-mini-desc">${getRepoDescription(repo) || 'No description provided.'}</div>
      <div class="repo-mini-meta">
        ${repo.language ? `
          <span class="repo-mini-lang">
            <span class="repo-lang-dot" style="background:${getLangColor(repo.language)}"></span>
            ${repo.language}
          </span>` : ''}
        <span class="repo-mini-stars">
          <i class="bi bi-star"></i> ${repo.stargazers_count}
        </span>
        <span class="repo-mini-stars">
          <i class="bi bi-clock"></i> ${timeAgo(repo.updated_at)}
        </span>
      </div>
    </a>
  `).join('');
}

/* Show error state */
function showGitHubError(message) {
  const dashboard = document.getElementById('githubDashboard');
  if (dashboard) {
    dashboard.innerHTML = `
      <div class="gh-error">
        <i class="bi bi-wifi-off"></i>
        <strong>Could not load GitHub data</strong>
        <p>${message}</p>
        <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-vk mt-3">
          <i class="bi bi-github me-1"></i> View Profile on GitHub
        </a>
      </div>
    `;
  }

  const grid = document.getElementById('githubReposGrid');
  if (grid) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:1rem;">
        <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-vk">
          <i class="bi bi-github me-1"></i> Explore All Repositories
        </a>
      </div>
    `;
  }
}

/* Main fetch function */
async function fetchGitHubData() {
  try {
    /* Respect tab visibility — don't fetch if hidden */
    if (document.hidden) {
      await new Promise(resolve => {
        document.addEventListener('visibilitychange', resolve, { once: true });
      });
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(GITHUB_API, { headers: { Accept: 'application/vnd.github.v3+json' } }),
      fetch(GITHUB_REPOS_API, { headers: { Accept: 'application/vnd.github.v3+json' } }),
    ]);

    /* Handle rate limits */
    if (userRes.status === 403 || reposRes.status === 403) {
      showGitHubError('GitHub API rate limit reached. Please try again later.');
      return;
    }

    if (!userRes.ok || !reposRes.ok) {
      showGitHubError(`Could not retrieve profile data (${userRes.status}).`);
      return;
    }

    const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);
    renderGitHubDashboard(user, repos);

  } catch (err) {
    console.warn('GitHub API fetch failed:', err.message);
    showGitHubError('Network error. Check your connection or visit GitHub directly.');
  }
}

/* Inject GitHub dashboard CSS inline */
(function injectGHStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .gh-section-label {
      font-size: 0.68rem;
      font-weight: 700;
      color: var(--text-muted);
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin: 1.25rem 0 0.6rem;
    }
    .gh-repos-inner {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .gh-repo-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: var(--bg-main);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      padding: 0.85rem 1rem;
      text-decoration: none;
      transition: var(--transition);
      flex-wrap: wrap;
    }
    .gh-repo-row:hover {
      border-color: var(--primary-blue);
      box-shadow: 0 4px 16px rgba(37,99,235,0.1);
      transform: translateX(4px);
    }
    .gh-repo-name {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--primary-blue);
      display: flex;
      align-items: center;
      gap: 0.4rem;
      margin-bottom: 0.2rem;
    }
    .gh-repo-desc {
      font-size: 0.75rem;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 380px;
    }
    .gh-repo-meta {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      flex-shrink: 0;
    }
    .gh-stat-mini {
      font-size: 0.7rem;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    .gh-fork-badge {
      font-size: 0.6rem;
      background: rgba(37,99,235,0.1);
      color: var(--primary-blue);
      border-radius: 50px;
      padding: 0.1rem 0.45rem;
      font-weight: 600;
    }
    @media (max-width: 600px) {
      .gh-repo-desc { max-width: 200px; }
    }
  `;
  document.head.appendChild(style);
})();

/* Run when DOM is ready */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fetchGitHubData);
} else {
  fetchGitHubData();
}
