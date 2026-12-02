// Reads src/data/publications.bib at build time and turns it into a list of papers.
// A small parser written for the BibTeX that INSPIRE and arXiv export.

import katex from 'katex';
import raw from '../data/publications.bib?raw';
import { members } from '../data/people';

export interface Publication {
  key: string;
  type: string;
  titleHtml: string;
  titleText: string;
  authors: string[];
  collaboration?: string;
  year?: number;
  venue?: string;
  arxiv?: string;
  primaryClass?: string;
  doi?: string;
  url?: string;
  note?: string;
  selected: boolean;
}

// ---------- parsing ----------

function parseBibtex(src: string): { type: string; key: string; fields: Record<string, string> }[] {
  const entries = [];
  let i = 0;
  while ((i = src.indexOf('@', i)) !== -1) {
    // Ignore an "@" that sits on a comment line.
    const lineStart = src.lastIndexOf('\n', i) + 1;
    if (src.slice(lineStart, i).includes('%')) {
      i++;
      continue;
    }
    const head = /^@(\w+)\s*\{\s*([^,\s]+)\s*,/.exec(src.slice(i));
    if (!head || ['comment', 'string', 'preamble'].includes(head[1].toLowerCase())) {
      i++;
      continue;
    }
    i += head[0].length;
    const fields: Record<string, string> = {};
    while (i < src.length) {
      while (/[\s,]/.test(src[i] ?? '')) i++;
      if (src[i] === '}' || i >= src.length) {
        i++;
        break;
      }
      const name = /^([\w-]+)\s*=\s*/.exec(src.slice(i));
      if (!name) break;
      i += name[0].length;
      let value = '';
      if (src[i] === '{' || src[i] === '"') {
        const quoted = src[i] === '"';
        let depth = 0;
        const start = ++i;
        for (; i < src.length; i++) {
          const c = src[i];
          if (c === '\\') i++;
          else if (c === '{') depth++;
          else if (c === '}') {
            if (!quoted && depth === 0) break;
            depth--;
          } else if (c === '"' && quoted && depth === 0) break;
        }
        value = src.slice(start, i);
        i++;
      } else {
        const bare = /^[^,}\s]+/.exec(src.slice(i));
        value = bare ? bare[0] : '';
        i += value.length;
      }
      fields[name[1].toLowerCase()] = value.replace(/\s+/g, ' ').trim();
    }
    entries.push({ type: head[1].toLowerCase(), key: head[2], fields });
  }
  return entries;
}

// ---------- cleaning LaTeX ----------

const ACCENTS: Record<string, string> = {
  '"': '̈', "'": '́', '`': '̀', '^': '̂', '~': '̃',
  c: '̧', v: '̌', u: '̆', '=': '̄', '.': '̇', H: '̋', k: '̨', r: '̊',
};
const SYMBOLS: Record<string, string> = {
  ss: 'ß', o: 'ø', O: 'Ø', l: 'ł', L: 'Ł', ae: 'æ', AE: 'Æ', aa: 'å', AA: 'Å', i: 'ı', '&': '&', '%': '%', _: '_', '#': '#',
};

/** Plain-text LaTeX (outside math) to Unicode. */
function detex(s: string): string {
  return s
    .replace(/\\([\"'`^~=.])\s*\{?\\?([a-zA-Z])\}?/g, (_, a, ch) => (ch + ACCENTS[a]).normalize('NFC'))
    .replace(/\\([cvuHkr])\s*\{\\?([a-zA-Z])\}/g, (_, a, ch) => (ch + ACCENTS[a]).normalize('NFC'))
    .replace(/\\(ss|ae|AE|aa|AA|[oOlLi&%_#])(?![a-zA-Z])\s*/g, (_, n) => SYMBOLS[n])
    .replace(/\\(?:emph|textit|textbf|textrm|text|mathrm)\s*\{([^{}]*)\}/g, '$1')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/~/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Split a title on $...$ and typeset the math with KaTeX. */
function renderTitle(title: string): { html: string; text: string } {
  const parts = title.split(/(\$[^$]+\$)/g);
  let html = '';
  let text = '';
  for (const part of parts) {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const tex = part.slice(1, -1);
      html += katex.renderToString(tex, { throwOnError: false, strict: false });
      text += tex;
    } else {
      const clean = detex(part);
      // Keep the spaces that sat next to the math.
      const lead = /^\s/.test(part) && html ? ' ' : '';
      const trail = /\s$/.test(part) ? ' ' : '';
      html += lead + escapeHtml(clean) + trail;
      text += lead + clean + trail;
    }
  }
  return { html: html.trim(), text: text.trim() };
}

function parseAuthors(field = ''): string[] {
  return field
    .split(/\s+and\s+/i)
    .map((a) => a.trim())
    .filter(Boolean)
    .map((a) => {
      if (a.toLowerCase() === 'others') return 'et al.';
      const [last, ...first] = a.split(',').map((p) => p.trim());
      return detex(first.length ? `${first.join(' ')} ${last}` : last);
    });
}

function venue(f: Record<string, string>): string | undefined {
  const where = f.journal || f.booktitle || f.school || f.publisher;
  if (!where) return undefined;
  let out = detex(where);
  if (f.volume) out += ` ${detex(f.volume)}`;
  if (f.year && f.journal) out += ` (${f.year})`;
  if (f.pages) out += ` ${detex(f.pages)}`;
  return out;
}

// ---------- public API ----------

export const publications: Publication[] = parseBibtex(raw)
  .map(({ type, key, fields: f }) => {
    const title = renderTitle(f.title ?? 'Untitled');
    return {
      key,
      type,
      titleHtml: title.html,
      titleText: title.text,
      authors: parseAuthors(f.author),
      collaboration: f.collaboration ? detex(f.collaboration) : undefined,
      year: f.year ? Number(f.year) : undefined,
      venue: venue(f),
      arxiv: f.eprint || undefined,
      primaryClass: f.primaryclass || undefined,
      doi: f.doi || undefined,
      url: f.url || undefined,
      note: f.note ? detex(f.note) : undefined,
      selected: /^(true|yes|1)$/i.test(f.selected ?? ''),
    };
  })
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || (b.arxiv ?? '').localeCompare(a.arxiv ?? ''));

export const selectedPublications = publications.filter((p) => p.selected);

/** Papers grouped by year, newest first. */
export function byYear(list: Publication[] = publications): [string, Publication[]][] {
  const groups = new Map<string, Publication[]>();
  for (const p of list) {
    const y = p.year ? String(p.year) : 'Undated';
    groups.set(y, [...(groups.get(y) ?? []), p]);
  }
  return [...groups.entries()];
}

/** True when an author-list entry is a present or former member of the group
 *  (matched on surname + first initial). */
export function isMember(author: string): boolean {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z\s]/g, '').trim().split(/\s+/);
  const them = norm(author);
  if (!them.length || !them[0]) return false;
  return members.some((name) => {
    const m = norm(name);
    return m.at(-1) === them.at(-1) && m[0][0] === them[0][0];
  });
}

/** Papers by arXiv number, for the research page. */
export function papersByArxiv(ids: string[]): Publication[] {
  return ids.map((id) => publications.find((p) => p.arxiv === id)).filter((p): p is Publication => Boolean(p));
}
