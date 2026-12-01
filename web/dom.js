// Small DOM helpers. Everything is built with textContent and attributes;
// nothing in this app assigns HTML strings, so catalogue data cannot inject markup.

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  node.append(...children.filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

/** Returns the URL only when it is a well-formed https URL, otherwise null. */
export function safeUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}

export function externalLink(url, text, className) {
  const href = safeUrl(url);
  if (!href) return el('span', { class: className, text });
  return el('a', { href, class: className, text, rel: 'noopener noreferrer', target: '_blank' });
}

export function replaceChildren(container, ...children) {
  container.replaceChildren(...children.filter(Boolean));
}

const RELATIVE = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const UNITS = [['day', 86400], ['hour', 3600], ['minute', 60]];

export function timeAgo(isoDate) {
  const seconds = (new Date(isoDate).getTime() - Date.now()) / 1000;
  if (Number.isNaN(seconds)) return '';
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return RELATIVE.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}
