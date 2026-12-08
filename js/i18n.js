// The page's language. index.html picks it before anything is drawn and leaves it in <html lang>.
import en from './lang/en.js';
import es from './lang/es.js';
import pt from './lang/pt.js';

const code = document.documentElement.lang.slice(0, 2);
export const L = { en, es, pt }[code] || en;
// Dates and numbers follow the reader's own region when it speaks this language (es-MX, pt-BR), otherwise the language's default.
export const LOCALE = (navigator.languages || [navigator.language]).find((l) => l && l.toLowerCase().startsWith(code)) || L.locale;

// Swap the English in index.html for the same phrase in L.ui. Anything missing there stays in English.
export function translatePage() {
  if (!L.ui) return;
  const tr = (s) => { const k = s.trim().replace(/\s+/g, ' '); return k in L.ui ? s.replace(s.trim(), L.ui[k]) : null; };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const s = tr(walk.currentNode.data); if (s !== null) walk.currentNode.data = s; }
  for (const e of document.querySelectorAll('[aria-label]')) { const s = tr(e.getAttribute('aria-label')); if (s !== null) e.setAttribute('aria-label', s); }
  for (const e of document.querySelectorAll('meta[name=description], meta[name=apple-mobile-web-app-title]')) { const s = tr(e.content); if (s !== null) e.content = s; }
}
