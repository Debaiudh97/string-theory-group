// The site is served from a sub-folder (/string-theory-group/), so every internal
// link goes through this helper instead of being written out by hand.

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** href('/people/') -> '/string-theory-group/people/' */
export function href(path: string): string {
  return base + (path.startsWith('/') ? path : '/' + path);
}

/** True when `path` is the page being shown (or, for sections, one of its sub-pages). */
export function isCurrent(path: string, current: string): boolean {
  const target = href(path);
  return target === href('/') ? current === target : current.startsWith(target);
}
