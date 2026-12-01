import { el, externalLink, replaceChildren, timeAgo } from './dom.js';

const API_ROOT = 'https://api.github.com';
const TOKEN_KEY = 'github-token';
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const RUNS_PER_PAGE = 50;
const REFRESH_AFTER_DISPATCH_MS = 6000;
const AUTOMATION_BRANCH_PREFIX = 'automation/';

class ApiError extends Error {
  constructor(status, message, resetAt) {
    super(message);
    this.status = status;
    this.resetAt = resetAt;
  }
}

/** Repository as "owner/name": from a GitHub Pages URL, else the meta fallback. */
export function detectRepo() {
  const { hostname, pathname } = window.location;
  const project = pathname.split('/').filter(Boolean)[0];
  if (hostname.endsWith('.github.io') && project) {
    return `${hostname.slice(0, -'.github.io'.length)}/${project}`;
  }
  const fallback = document.querySelector('meta[name="github-repo"]')?.content ?? '';
  return REPO_PATTERN.test(fallback) ? fallback : null;
}

function readToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? '';
  } catch {
    return '';
  }
}

function storeToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage is unavailable (private mode); the token then lasts until reload.
  }
}

async function request(repo, path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${API_ROOT}/repos/${repo}${path}`, {
      method, headers, body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'GitHub could not be reached. Check your connection and refresh.');
  }
  if (response.ok) return response.status === 204 ? null : response.json();
  const remaining = response.headers.get('x-ratelimit-remaining');
  const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
  if ((response.status === 403 || response.status === 429) && remaining === '0') {
    throw new ApiError(429, 'rate-limited', reset);
  }
  throw new ApiError(response.status, `GitHub answered with status ${response.status}.`);
}

function explain(error, hasToken) {
  if (!(error instanceof ApiError)) return 'Something unexpected went wrong while talking to GitHub.';
  if (error.status === 429) {
    const time = error.resetAt ? new Date(error.resetAt).toLocaleTimeString([], { timeStyle: 'short' }) : 'later';
    return `GitHub's hourly limit for anonymous requests is used up. Connect a token, or try again after ${time}.`;
  }
  if (error.status === 401) return 'GitHub rejected this token. It was removed; paste a valid one to continue.';
  if (error.status === 403) return 'This token cannot do that. It needs "Actions: read and write" on this repository.';
  if (error.status === 404 && !hasToken) return 'Workflow data is not public for this repository. Connect a token to load it.';
  return error.message;
}

function runSummary(run) {
  if (!run) return { tone: '', text: 'Has not run yet' };
  if (run.status !== 'completed') return { tone: 'status-running', text: `Running, started ${timeAgo(run.created_at)}` };
  const tone = run.conclusion === 'success' ? 'status-success' : run.conclusion === 'failure' ? 'status-failure' : '';
  const label = { success: 'Succeeded', failure: 'Failed', cancelled: 'Cancelled', skipped: 'Skipped' }[run.conclusion] ?? 'Finished';
  return { tone, text: `${label} ${timeAgo(run.created_at)}` };
}

export function initAutomation(repo, nodes) {
  let token = readToken();
  let busy = false;

  const setStatus = (message, isError = false) => {
    nodes.status.hidden = !message;
    nodes.status.textContent = message ?? '';
    nodes.status.classList.toggle('notice-error', isError);
  };

  const syncTokenForm = () => {
    nodes.tokenForget.hidden = !token;
    nodes.tokenConnect.textContent = token ? 'Replace token' : 'Connect token';
    nodes.tokenHeading.textContent = token ? 'Token connected for this tab' : 'Run or pause workflows from here';
  };

  const act = async (label, perform, successMessage) => {
    if (busy) return;
    busy = true;
    setStatus(`${label}…`);
    try {
      await perform();
      setStatus(successMessage);
      setTimeout(refresh, REFRESH_AFTER_DISPATCH_MS);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) forgetToken();
      setStatus(explain(error, Boolean(token)), true);
    } finally {
      busy = false;
    }
  };

  const workflowActions = (workflow, branch) => {
    const fileName = workflow.path.split('/').pop();
    const onGitHub = externalLink(`https://github.com/${repo}/actions/workflows/${fileName}`, 'Open on GitHub');
    if (!token) return el('div', { class: 'workflow-actions' }, onGitHub);
    const isActive = workflow.state === 'active';
    const run = el('button', {
      type: 'button', class: 'button', text: 'Run now',
      onclick: () => {
        if (!window.confirm(`Run "${workflow.name}" now on ${branch}?`)) return;
        act(`Starting ${workflow.name}`,
          () => request(repo, `/actions/workflows/${workflow.id}/dispatches`, { method: 'POST', body: { ref: branch }, token }),
          `${workflow.name} was started. The list refreshes in a few seconds.`);
      },
    });
    const toggle = el('button', {
      type: 'button', class: 'button button-quiet', text: isActive ? 'Pause schedule' : 'Resume schedule',
      onclick: () => act(`${isActive ? 'Pausing' : 'Resuming'} ${workflow.name}`,
        () => request(repo, `/actions/workflows/${workflow.id}/${isActive ? 'disable' : 'enable'}`, { method: 'PUT', token }),
        `${workflow.name} is now ${isActive ? 'paused' : 'active'}.`),
    });
    return el('div', { class: 'workflow-actions' }, isActive && run, toggle, onGitHub);
  };

  const renderWorkflow = (workflow, latestRun, branch) => {
    const summary = runSummary(latestRun);
    const runText = latestRun ? externalLink(latestRun.html_url, summary.text) : el('span', { text: summary.text });
    return el(
      'li',
      { class: 'workflow' },
      el('p', { class: 'workflow-name', text: workflow.state === 'active' ? workflow.name : `${workflow.name} (paused)` }),
      el('p', { class: 'workflow-run' }, el('span', { class: `status-dot ${summary.tone}`, 'aria-hidden': 'true' }), runText),
      workflowActions(workflow, branch),
    );
  };

  const renderPulls = (pulls) => {
    const automated = pulls.filter((pull) => pull.head?.ref?.startsWith(AUTOMATION_BRANCH_PREFIX)
      || pull.labels?.some((label) => label.name === 'automated'));
    const items = automated.map((pull) => el('li', {},
      externalLink(pull.html_url, `#${pull.number} ${pull.title}`),
      el('span', { class: 'muted', text: `, opened ${timeAgo(pull.created_at)}` })));
    const empty = el('li', { class: 'muted', text: 'Nothing is waiting. New pull requests appear after the next scheduled run.' });
    replaceChildren(nodes.pulls, ...(items.length ? items : [empty]));
  };

  async function refresh() {
    try {
      const [info, workflows, runs, pulls] = await Promise.all([
        request(repo, '', { token }),
        request(repo, '/actions/workflows', { token }),
        request(repo, `/actions/runs?per_page=${RUNS_PER_PAGE}`, { token }),
        request(repo, '/pulls?state=open&per_page=30', { token }),
      ]);
      const latest = new Map();
      for (const run of runs.workflow_runs ?? []) {
        if (!latest.has(run.workflow_id)) latest.set(run.workflow_id, run);
      }
      const list = (workflows.workflows ?? []).filter((workflow) => workflow.path.startsWith('.github/workflows/'));
      const empty = el('li', { class: 'muted', text: 'No workflows found. They appear once the repository has been pushed to GitHub.' });
      replaceChildren(nodes.workflows, ...(list.length
        ? list.map((workflow) => renderWorkflow(workflow, latest.get(workflow.id), info.default_branch ?? 'main'))
        : [empty]));
      renderPulls(Array.isArray(pulls) ? pulls : []);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) forgetToken();
      setStatus(explain(error, Boolean(token)), true);
    }
  }

  function forgetToken() {
    token = '';
    storeToken('');
    syncTokenForm();
  }

  nodes.tokenForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = nodes.tokenInput.value.trim();
    if (!value) {
      setStatus('Paste a token first.', true);
      nodes.tokenInput.focus();
      return;
    }
    token = value;
    storeToken(token);
    nodes.tokenInput.value = '';
    syncTokenForm();
    setStatus('Token connected. Run and pause controls are now shown on each workflow.');
    refresh();
  });
  nodes.tokenForget.addEventListener('click', () => {
    forgetToken();
    setStatus('Token forgotten.');
    refresh();
  });

  syncTokenForm();
  refresh();
}
