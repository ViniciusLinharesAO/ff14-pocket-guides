import { useSyncExternalStore } from 'react';

/**
 * Hash routing keeps GitHub Pages happy: direct links and refreshes work on a
 * project subpath without server rewrites or a 404.html redirect hack.
 *
 *   #/                         home
 *   #/catalog?type=trial       catalog with filters
 *   #/roulette/:id             roulette listing
 *   #/duty/:id/:difficulty/:encounter?
 *   #/settings
 */
export type Route =
  | { name: 'home' }
  | { name: 'catalog'; params: URLSearchParams }
  | { name: 'roulette'; id: string }
  | { name: 'duty'; id: string; difficulty?: string; encounter?: string; mechanic?: string }
  | { name: 'settings' }
  | { name: 'review' }
  | { name: 'not-found' };

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [path = '/', query = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  const params = new URLSearchParams(query);
  if (parts.length === 0) return { name: 'home' };
  switch (parts[0]) {
    case 'catalog':
      return { name: 'catalog', params };
    case 'roulette':
      return parts[1] ? { name: 'roulette', id: parts[1] } : { name: 'not-found' };
    case 'duty':
      return parts[1]
        ? { name: 'duty', id: parts[1], difficulty: parts[2], encounter: parts[3], mechanic: params.get('m') ?? undefined }
        : { name: 'not-found' };
    case 'settings':
      return { name: 'settings' };
    case 'review':
      return { name: 'review' };
    default:
      return { name: 'not-found' };
  }
}

export const href = {
  home: () => '#/',
  catalog: (params?: Record<string, string>) => {
    const q = params ? new URLSearchParams(params).toString() : '';
    return `#/catalog${q ? `?${q}` : ''}`;
  },
  roulette: (id: string) => `#/roulette/${id}`,
  duty: (id: string, difficulty?: string, encounter?: string) =>
    `#/duty/${[id, difficulty, encounter].filter(Boolean).map((p) => encodeURIComponent(p!)).join('/')}`,
  settings: () => '#/settings',
  review: () => '#/review',
};

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => '');
}

/** Navigate. `replace` avoids polluting history for in-page state like boss switching. */
export function navigate(to: string, opts: { replace?: boolean } = {}) {
  if (opts.replace) {
    const url = `${window.location.pathname}${window.location.search}${to}`;
    window.history.replaceState(null, '', url);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = to.replace(/^#/, '');
  }
}
