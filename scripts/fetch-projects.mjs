import { readFile, writeFile } from 'node:fs/promises';

const USER = 'Msoso38';
const LIMIT = 6;
const EXCLUDE = new Set(['msoso38.github.io']);
const OUT = new URL('../src/data/projects.generated.json', import.meta.url);

const FALLBACK = 'No description yet.';

function headers() {
  const value = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'marceaub-site-build',
  };
  if (process.env.GITHUB_TOKEN) {
    value.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return value;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
  return res.json();
}

async function fetchRepos() {
  return fetchJson(
    `https://api.github.com/users/${USER}/repos?sort=pushed&per_page=10`,
  );
}

function cleanReadme(markdown) {
  const line = markdown
    .split('\n')
    .map((raw) =>
      raw
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .find(
      (raw) =>
        raw.length >= 12 &&
        !raw.startsWith('#') &&
        !raw.startsWith('!') &&
        !raw.startsWith('[') &&
        !raw.startsWith('```') &&
        !raw.startsWith('>') &&
        !raw.startsWith('-') &&
        !raw.startsWith('|'),
    );
  if (!line) return '';
  const text = line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length < 12) return '';
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}...` : text;
}

async function readmeSummary(repo) {
  try {
    const data = await fetchJson(
      `https://api.github.com/repos/${repo.full_name}/readme`,
    );
    const markdown = Buffer.from(data.content, data.encoding).toString('utf8');
    return cleanReadme(markdown);
  } catch {
    return '';
  }
}

async function toProject(repo) {
  const year = repo.pushed_at
    ? String(new Date(repo.pushed_at).getUTCFullYear())
    : '';
  const description =
    repo.description?.trim() || (await readmeSummary(repo)) || FALLBACK;
  return {
    name: repo.name,
    description,
    kind: repo.language || repo.topics?.[0] || 'Code',
    year,
    url: repo.html_url,
  };
}

try {
  const repos = await fetchRepos();
  const picked = repos
    .filter((repo) => !repo.fork && !EXCLUDE.has(repo.name.toLowerCase()))
    .slice(0, LIMIT);
  const projects = await Promise.all(picked.map(toProject));
  if (!projects.length) throw new Error('No matching repositories');
  await writeFile(OUT, `${JSON.stringify(projects, null, 2)}\n`);
  console.log(`Wrote ${projects.length} projects to ${OUT.pathname}`);
} catch (error) {
  console.warn(`Project fetch failed: ${error.message}`);
  try {
    await readFile(OUT);
    console.warn('Keeping existing projects.generated.json');
  } catch {
    await writeFile(OUT, '[]\n');
    console.warn('No previous data; wrote empty projects list');
  }
}
