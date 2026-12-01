import { loadResources, STAGES } from './resources.js';
import { detectRepo } from './workflows.js';

const COPIED_LABEL_MS = 1800;

function wireCopyButtons() {
  for (const button of document.querySelectorAll('button[data-copy]')) {
    const source = document.getElementById(button.dataset.copy);
    if (!source) continue;
    const idleLabel = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        button.textContent = 'Copied';
      } catch {
        // Clipboard access can be refused; select the text so it can be copied by hand.
        window.getSelection()?.selectAllChildren(source);
        button.textContent = 'Press Ctrl or Cmd + C';
      }
      setTimeout(() => { button.textContent = idleLabel; }, COPIED_LABEL_MS);
    });
  }
}

/** Rewrites links that point at the default repository when the page is served from a fork. */
function wireRepoLinks() {
  const repo = detectRepo();
  const fallback = document.querySelector('meta[name="github-repo"]')?.content;
  if (!repo || !fallback || repo === fallback) return;
  for (const link of document.querySelectorAll(`a[href*="github.com/${fallback}"]`)) {
    link.href = link.href.replace(`github.com/${fallback}`, `github.com/${repo}`);
  }
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

async function fillCatalogueStats() {
  try {
    const resources = await loadResources();
    const synced = resources.map((entry) => String(entry.last_verified ?? '')).sort().pop();
    setText('stat-total', String(resources.length));
    setText('stat-stages', String(STAGES.length));
    setText('stat-mcp', String(resources.filter((entry) => entry.mcp_support).length));
    setText('stat-open', String(resources.filter((entry) => entry.pricing === 'open-source').length));
    if (synced) {
      const date = new Date(`${synced}T00:00:00Z`).toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' });
      setText('stat-synced', `Links last checked on ${date}.`);
    }
  } catch {
    setText('stat-synced', 'Catalogue numbers could not be loaded. Open the catalogue page to browse it.');
  }
}

wireCopyButtons();
wireRepoLinks();
fillCatalogueStats();
