import type { MechanicCategory } from '../content/types';

/** Minimal inline icon set (24×24, stroke-based) so we ship no icon dependency. */
const paths: Record<string, string> = {
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M20 20l-4.2-4.2',
  settings:
    'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z M19.4 13a7.6 7.6 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3.5h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.4 7.4 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.4z',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z',
  back: 'M15 5l-7 7 7 7',
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  play: 'M7 4.5v15l12-7.5z',
  pause: 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7 M4 4v4.5h4.5',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3 M5.5 11h13v9h-13z',
  unlock: 'M7 11V8a5 5 0 0 1 9.6-2 M5.5 11h13v9h-13z',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12 M18 6L6 18',
  eye: 'M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z',
  list: 'M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01',
  single: 'M5 4h14v16H5z M9 9h6 M9 13h6',
  info: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 11v5 M12 7.6v.4',
  alert: 'M12 3.5l9.5 16.5h-19z M12 10v4.5 M12 17.2v.3',
  roulette: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 3v18 M3 12h18 M5.6 5.6l12.8 12.8 M18.4 5.6L5.6 18.4',
  grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7v5l3.5 2',
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  // content types
  castle: 'M4 21V9l2-1V5h2v2l2-1V4h4v2l2 1V5h2v3l2 1v12z M10 21v-4a2 2 0 0 1 4 0v4 M4 12h16',
  crystal: 'M12 2l5 8-5 12-5-12z M7 10h10 M12 2v20',
  swords: 'M4 4l9 9 M4 4h4 M4 4v4 M20 4l-9 9 M20 4h-4 M20 4v4 M9 15l-4 4 M15 15l4 4 M7 13l4 4 M17 13l-4 4',
  group: 'M12 7a2.5 2.5 0 1 0 0 .1z M5 9a2 2 0 1 0 0 .1z M19 9a2 2 0 1 0 0 .1z M7.5 20c0-3 2-5 4.5-5s4.5 2 4.5 5 M1.5 19c0-2.5 1.5-4 3.5-4 M22.5 19c0-2.5-1.5-4-3.5-4',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z M5 19h14',
  scroll: 'M7 3h11a2 2 0 0 1 2 2v2h-4 M7 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7 M9 9h6 M9 13h6 M9 17h4',
  // mechanic categories
  raidwide: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9z',
  tankbuster: 'M12 3l7 2.5v5.5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V5.5z M9 9l6 6 M15 9l-6 6',
  stack: 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z M12 2.5v3.5 M12 18v3.5 M2.5 12H6 M18 12h3.5 M10 4.5l2 1.5 2-1.5 M10 19.5l2-1.5 2 1.5',
  spread: 'M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M5 5l3.5 3.5 M19 5l-3.5 3.5 M5 19l3.5-3.5 M19 19l-3.5-3.5',
  aoe: 'M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z',
  cone: 'M12 20L4 6a12 12 0 0 1 16 0z',
  line: 'M9 3h6v18H9z',
  donut: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
  cleave: 'M12 3v18 M12 3a9 9 0 0 0 0 18z',
  knockback: 'M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M12 2.5v5 M9.5 5L12 2.5 14.5 5 M21.5 12h-5 M19 9.5l2.5 2.5-2.5 2.5 M2.5 12h5 M5 9.5L2.5 12 5 14.5',
  gaze: 'M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M4 4l16 16',
  tower: 'M7 21V7l5-4 5 4v14z M7 12h10',
  tether: 'M6 6a2.5 2.5 0 1 0 0 .1z M18 18a2.5 2.5 0 1 0 0 .1z M8 8l2 1-1 2 2 1-1 2 2 1-1 2 2 1',
  adds: 'M8 8a3 3 0 1 0 0 .1z M16 8a3 3 0 1 0 0 .1z M3 20c0-3 2.5-5 5-5s5 2 5 5 M11 20c0-3 2.5-5 5-5s5 2 5 5',
  debuff: 'M12 3l2 5h5l-4 3.5 1.5 5.5L12 14l-4.5 3 1.5-5.5L5 8h5z M12 18v3',
  puddle: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  arena: 'M4 4h16v16H4z M4 4l16 16',
  enrage: 'M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5.5 1 1.5 2 2 2 3.5 1-2 1-5 1-8z',
  cleanse: 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  proximity: 'M12 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3z M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z',
};

export type IconName = keyof typeof paths | MechanicCategory;

export function Icon({ name, size = 18, title }: { name: IconName; size?: number; title?: string }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <path d={paths[name]} />
    </svg>
  );
}
