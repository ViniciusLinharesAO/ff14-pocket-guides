import { en } from './en';

/**
 * Interface strings. English only for the MVP; PT-BR is the first planned
 * locale. Add a dictionary with the same keys and select it via the
 * `language` preference. Guide prose is localised separately, keyed by
 * stable content ids.
 */
export type Locale = 'en';
export type MessageKey = keyof typeof en;

const dictionaries: Record<Locale, Record<MessageKey, string>> = { en };
let current: Locale = 'en';

export function setLocale(locale: Locale) {
  current = locale;
}

export function t(key: MessageKey, vars?: Record<string, string | number>): string {
  const template = dictionaries[current][key] ?? en[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}

/** Pluralisation helper: picks `key.one` or `key.other` style keys. */
export function tn(one: MessageKey, other: MessageKey, n: number) {
  return t(n === 1 ? one : other, { n });
}
