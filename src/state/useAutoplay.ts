import { useSyncExternalStore } from 'react';
import { useStore } from './store';

const query = '(prefers-reduced-motion: reduce)';

function subscribe(cb: () => void) {
  const mq = window.matchMedia?.(query);
  mq?.addEventListener('change', cb);
  return () => mq?.removeEventListener('change', cb);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => !!window.matchMedia?.(query).matches, () => false);
}

/** Diagrams autoplay unless the user chose manual playback or prefers reduced motion. */
export function useAutoplay() {
  const playback = useStore((s) => s.prefs.playback);
  const reduced = usePrefersReducedMotion();
  return playback === 'auto' && !reduced;
}
