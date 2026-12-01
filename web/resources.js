import { el, externalLink, replaceChildren } from './dom.js';

// Mirrors STAGES in scripts/sync_and_build.py. Order is the lifecycle order.
export const STAGES = Object.freeze([
  { key: 'research-and-discovery', title: 'Research & Discovery' },
  { key: 'ia-flows-and-wireframing', title: 'IA, Flows & Wireframing' },
  { key: 'visual-direction-and-assets', title: 'Visual Direction & Assets' },
  { key: 'ui-systems-and-tokens', title: 'UI Systems & Tokens' },
  { key: 'ai-component-libraries-and-mcps', title: 'AI Component Libraries & MCPs' },
  { key: 'prototyping-testing-and-qa', title: 'Prototyping, Testing & QA' },
  { key: 'foundational-ux-standards', title: 'Foundational UX Standards' },
]);

const DATA_PATHS = ['data/resources.json', '../data/resources.json'];
const PRICING = new Set(['open-source', 'free', 'freemium', 'paid']);
const SEARCH_FIELDS = ['name', 'category', 'best_for', 'caveat', 'license'];
const THOUSAND = 1000;

export async function loadResources() {
  for (const path of DATA_PATHS) {
    try {
      const response = await fetch(path, { cache: 'no-cache' });
      if (!response.ok) continue;
      const data = await response.json();
      if (Array.isArray(data)) return data.filter((entry) => entry && typeof entry === 'object');
    } catch {
      // Try the next location; a final failure is reported below.
    }
  }
  throw new Error('The catalogue data could not be loaded. Reload the page, or open data/resources.json in the repository.');
}

export function readFilters(search) {
  const params = new URLSearchParams(search);
  const stage = params.get('stage') ?? '';
  const pricing = params.get('pricing') ?? '';
  return {
    query: (params.get('q') ?? '').slice(0, 80),
    stage: STAGES.some((item) => item.key === stage) ? stage : '',
    pricing: PRICING.has(pricing) ? pricing : '',
    mcp: params.get('mcp') === '1',
  };
}

export function filtersToSearch(filters) {
  const params = new URLSearchParams();
  if (filters.query) params.set('q', filters.query);
  if (filters.stage) params.set('stage', filters.stage);
  if (filters.pricing) params.set('pricing', filters.pricing);
  if (filters.mcp) params.set('mcp', '1');
  const text = params.toString();
  return text ? `?${text}` : '';
}

export function applyFilters(resources, filters) {
  const words = filters.query.toLowerCase().split(/\s+/).filter(Boolean);
  return resources.filter((entry) => {
    if (filters.stage && entry.stage !== filters.stage) return false;
    if (filters.pricing && entry.pricing !== filters.pricing) return false;
    if (filters.mcp && !entry.mcp_support) return false;
    const haystack = SEARCH_FIELDS.map((field) => String(entry[field] ?? '')).join(' ').toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

function formatStars(stars) {
  if (typeof stars !== 'number') return 'Repository';
  return stars >= THOUSAND ? `${(stars / THOUSAND).toFixed(1)}k stars` : `${stars} stars`;
}

export function renderRuler(container, resources, activeStage, onSelect) {
  const mark = (key, number, title, count) => el(
    'button',
    { type: 'button', class: 'ruler-mark', 'aria-pressed': String(activeStage === key), onclick: () => onSelect(key) },
    el('span', { class: 'ruler-number', text: number, 'aria-hidden': 'true' }),
    el('span', { text: title }),
    el('span', { class: 'ruler-count', text: `${count} ${count === 1 ? 'resource' : 'resources'}` }),
  );
  const marks = STAGES.map((stage, index) => mark(
    stage.key, String(index + 1), stage.title,
    resources.filter((entry) => entry.stage === stage.key).length,
  ));
  replaceChildren(container, mark('', 'All', 'Every stage', resources.length), ...marks);
}

function renderTags(entry) {
  const tags = [
    entry.mcp_support && el('span', { class: 'tag tag-mcp', text: 'MCP server' }),
    entry.github_repo && externalLink(`https://github.com/${entry.github_repo}`, formatStars(entry.stars), 'tag'),
    entry.status === 'deprecated' && el('span', { class: 'tag tag-warn', text: 'Deprecated' }),
    entry.link_status === 'dead' && el('span', { class: 'tag tag-warn', text: 'Link failed its last check' }),
  ].filter(Boolean);
  return tags.length ? el('div', { class: 'entry-tags' }, ...tags) : null;
}

function renderEntry(entry) {
  const licence = String(entry.license ?? '');
  const showLicence = licence && !licence.toLowerCase().startsWith('proprietary');
  const meta = [entry.category, entry.pricing, showLicence && licence].filter(Boolean).join(', ');
  return el(
    'li',
    { class: 'entry' },
    el(
      'div',
      { class: 'entry-head' },
      el('h4', { class: 'entry-name' }, externalLink(entry.url, String(entry.name ?? 'Untitled'))),
      el('p', { class: 'entry-meta', text: meta }),
      renderTags(entry),
    ),
    el(
      'div',
      { class: 'entry-body' },
      el('p', { text: String(entry.best_for ?? '') }),
      el('p', { class: 'entry-caveat' }, el('strong', { text: 'Watch out for: ' }), String(entry.caveat ?? '')),
    ),
  );
}

function renderStage(stage, index, entries, repo) {
  const number = String(index + 1).padStart(2, '0');
  const guideUrl = repo ? `https://github.com/${repo}/blob/main/docs/${number}-${stage.key}.md` : null;
  const sorted = [...entries].sort((a, b) => String(a.name).localeCompare(String(b.name)));
  return el(
    'section',
    { class: 'stage' },
    el(
      'div',
      { class: 'stage-head' },
      el('h3', { text: `${index + 1}. ${stage.title}` }),
      guideUrl && externalLink(guideUrl, 'Read the method guide', 'stage-guide'),
    ),
    el('ul', {}, ...sorted.map(renderEntry)),
  );
}

export function renderList(container, visible, repo, onClear) {
  if (visible.length === 0) {
    replaceChildren(container, el(
      'div',
      { class: 'empty' },
      el('p', { text: 'No resource matches these filters.' }),
      el('p', {}, el('button', { type: 'button', class: 'button button-quiet', text: 'Clear filters', onclick: onClear })),
    ));
    return;
  }
  const sections = STAGES.map((stage, index) => {
    const entries = visible.filter((entry) => entry.stage === stage.key);
    return entries.length ? renderStage(stage, index, entries, repo) : null;
  });
  replaceChildren(container, ...sections);
}
