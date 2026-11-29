import type { Source } from '../types';

export const ACCESSED = '2026-11-29';

export const wiki = (page: string, supports: string): Source => ({
  title: `Console Games Wiki — ${decodeURIComponent(page).replace(/_/g, ' ')}`,
  url: `https://ffxiv.consolegameswiki.com/wiki/${page}`,
  supports,
  accessed: ACCESSED,
});

export const xivapi: Source = {
  title: 'XIVAPI v2 — Action and Status sheets',
  url: 'https://v2.xivapi.com/api/search?sheets=Action&query=Name~%22Gaoler%27s%20Flail%22&fields=Name',
  supports: 'Exact English spelling of cast and status names (queried per name).',
  accessed: ACCESSED,
};
