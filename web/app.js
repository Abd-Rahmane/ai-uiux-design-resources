import { el, replaceChildren } from './dom.js';
import { applyFilters, filtersToSearch, loadResources, readFilters, renderList, renderRuler } from './resources.js';
import { detectRepo, initAutomation } from './workflows.js';

const SEARCH_DEBOUNCE_MS = 120;
const byId = (id) => document.getElementById(id);

function describeCatalogue(resources) {
  const mcp = resources.filter((entry) => entry.mcp_support).length;
  const synced = resources.map((entry) => String(entry.last_verified ?? '')).sort().pop();
  const date = synced ? new Date(`${synced}T00:00:00Z`).toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' }) : '';
  return `${resources.length} tools, libraries, MCP servers and standards for every stage of UI/UX work, `
    + `${mcp} of them with an MCP server. Each entry says what it is best for and what to watch out for.`
    + (date ? ` Links were last checked on ${date}.` : '');
}

function startCatalogue(resources, repo) {
  const nodes = {
    ruler: byId('stage-ruler'), list: byId('resource-list'), count: byId('result-count'),
    form: byId('filters'), query: byId('filter-query'), pricing: byId('filter-pricing'), mcp: byId('filter-mcp'),
  };
  let filters = readFilters(window.location.search);

  const render = () => {
    const visible = applyFilters(resources, filters);
    nodes.query.value = filters.query;
    nodes.pricing.value = filters.pricing;
    nodes.mcp.checked = filters.mcp;
    nodes.count.textContent = visible.length === resources.length
      ? `Showing all ${resources.length} resources`
      : `Showing ${visible.length} of ${resources.length} resources`;
    renderRuler(nodes.ruler, resources, filters.stage, (stage) => update({ stage }));
    renderList(nodes.list, visible, repo, () => update({ query: '', stage: '', pricing: '', mcp: false }));
  };

  function update(change) {
    filters = { ...filters, ...change };
    window.history.replaceState(null, '', `${window.location.pathname}${filtersToSearch(filters)}`);
    render();
  }

  let debounce;
  nodes.query.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => update({ query: nodes.query.value.trim() }), SEARCH_DEBOUNCE_MS);
  });
  nodes.pricing.addEventListener('change', () => update({ pricing: nodes.pricing.value }));
  nodes.mcp.addEventListener('change', () => update({ mcp: nodes.mcp.checked }));
  nodes.form.addEventListener('submit', (event) => event.preventDefault());

  byId('lede').textContent = describeCatalogue(resources);
  render();
}

function startAutomation(repo) {
  const status = byId('automation-status');
  if (!repo) {
    status.hidden = false;
    status.textContent = 'This page is not linked to a GitHub repository, so workflow status is unavailable.';
    return;
  }
  byId('repo-link').href = `https://github.com/${repo}`;
  byId('submit-link').href = `https://github.com/${repo}/issues/new?template=submit-resource.yml`;
  initAutomation(repo, {
    status, workflows: byId('workflow-list'), pulls: byId('pr-list'),
    tokenForm: byId('token-form'), tokenInput: byId('token-input'), tokenHeading: byId('token-heading'),
    tokenConnect: byId('token-connect'), tokenForget: byId('token-forget'),
  });
}

async function main() {
  const repo = detectRepo();
  startAutomation(repo);
  try {
    startCatalogue(await loadResources(), repo);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'The catalogue could not be loaded.';
    replaceChildren(byId('resource-list'), el('p', { class: 'notice notice-error', role: 'alert', text: message }));
  }
}

main();
