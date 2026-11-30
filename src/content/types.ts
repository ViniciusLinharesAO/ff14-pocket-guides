/**
 * Content model for FF14 Pocket Guides.
 *
 * Catalog (what exists in the game) is kept separate from Guides (what we have
 * documented). Guides reference catalog entries by stable id. Personal state
 * (unlocks, favourites, history) lives in browser storage and never in here.
 *
 * Prose is English for the MVP. Every translatable element sits on an object
 * with a stable `id`, so locale overlays can later be keyed by id without
 * touching the canonical data.
 */
import type { DiagramDef } from '../diagram/types';

export type Role = 'tank' | 'healer' | 'dps';
export const ROLES: readonly Role[] = ['tank', 'healer', 'dps'];

export type DutyType = 'dungeon' | 'trial' | 'normal-raid' | 'alliance-raid' | 'ultimate';
export type Difficulty = 'normal' | 'hard' | 'extreme' | 'savage' | 'ultimate';
export type Expansion = 'arr' | 'hw' | 'sb' | 'shb' | 'ew' | 'dt';

export type RouletteId =
  | 'leveling'
  | 'high-level-dungeons'
  | 'main-scenario'
  | 'trials'
  | 'alliance-raids'
  | 'normal-raids';

export interface Roulette {
  id: RouletteId;
  name: string;
  description: string;
}

/** One playable version of a duty (e.g. Normal vs Savage). */
export interface DutyVariant {
  difficulty: Difficulty;
  /** Official English duty name for this variant. */
  name: string;
  level: number;
  /** Item level sync, when verified. */
  itemLevel?: number;
  partySize: 4 | 8 | 24;
  patch: string;
  roulettes: RouletteId[];
  /** Short name used by the community (P1S, UWU…), searchable. */
  shortName?: string;
}

/** A catalog entry. Exists whether or not a guide has been written. */
export interface Duty {
  id: string;
  type: DutyType;
  expansion: Expansion;
  /** Variants ordered from easiest to hardest. First variant is the default. */
  variants: DutyVariant[];
  /** Boss names for search, even when no guide exists. */
  bosses?: string[];
}

export type CoverageLevel = 'none' | 'partial' | 'complete';

export type Severity = 'lethal' | 'high' | 'moderate' | 'low';

export type MechanicCategory =
  | 'raidwide'
  | 'tankbuster'
  | 'stack'
  | 'spread'
  | 'aoe'
  | 'cone'
  | 'line'
  | 'donut'
  | 'cleave'
  | 'knockback'
  | 'gaze'
  | 'tower'
  | 'tether'
  | 'adds'
  | 'debuff'
  | 'puddle'
  | 'arena'
  | 'enrage'
  | 'cleanse'
  | 'proximity';

export type RoleCues = Partial<Record<Role, string>>;

/** Strategy-dependent replacement for parts of a mechanic. */
export interface MechanicOverride {
  action?: string;
  roles?: RoleCues;
  details?: string[];
  diagram?: DiagramDef;
}

export interface Mechanic {
  id: string;
  /** Official cast or mechanic name as shown in game. */
  name: string;
  /** Visual tell, marker or cast-bar cue used to recognise the mechanic. */
  tell?: string;
  categories: MechanicCategory[];
  severity: Severity;
  /** Essential response in a short imperative sentence. Always visible. */
  action: string;
  /** What happens on failure. */
  consequence?: string;
  /** Critical role-specific cues, visible without expanding. */
  roles?: RoleCues;
  /** Execution details (expandable). */
  details?: string[];
  /** How to recover from a mistake (expandable). */
  recovery?: string;
  diagram?: DiagramDef;
  /**
   * Reason the functional visual is not available yet. Every mechanic needs
   * either a diagram or this explicit pending marker (validated).
   */
  visualPending?: string;
  /** Included in Summary depth. Non-summary mechanics appear only in Detailed. */
  summary: boolean;
  /** Overrides keyed by strategy id. */
  strategies?: Record<string, MechanicOverride>;
  /** Honest flag for points that could not be fully verified. */
  uncertain?: string;
}

/** One step in the Detailed chronological view. */
export type SequenceItem =
  | { mechanic: string; note?: string }
  | { note: string };

export interface Phase {
  id: string;
  name: string;
  /** Trigger, e.g. "At 70% HP". */
  trigger?: string;
  /** Whether the order inside this phase is fixed or variable. */
  order: 'fixed' | 'variable';
  sequence: SequenceItem[];
}

export interface Encounter {
  id: string;
  /** Boss name or phase name (for Ultimates where phases are distinct bosses). */
  name: string;
  /** Optional subtitle (e.g. "Phase 1"). */
  subtitle?: string;
  coverage: { summary: CoverageLevel; detailed: CoverageLevel };
  /** Overview shown above mechanics. */
  overview?: string;
  mechanics: Mechanic[];
  /** Chronological phases for Detailed depth. */
  phases?: Phase[];
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  /** True when this is a community convention rather than a game requirement. */
  convention: boolean;
}

export interface Source {
  title: string;
  url: string;
  /** What this source supports. */
  supports: string;
  accessed: string;
}

export type ReviewStatus = 'pending-review' | 'approved';

export interface MechanicMeta {
  id: string;
  name: string;
}

export interface EncounterMeta {
  id: string;
  name: string;
  coverage: { summary: CoverageLevel; detailed: CoverageLevel };
  mechanics: MechanicMeta[];
}

export interface GuideMeta {
  dutyId: string;
  difficulty: Difficulty;
  validationStatus: ReviewStatus;
  encounters: EncounterMeta[];
}

export interface Guide {
  dutyId: string;
  difficulty: Difficulty;
  encounters: Encounter[];
  strategies?: Strategy[];
  defaultStrategy?: string;
  sources: Source[];
  validation: {
    status: ReviewStatus;
    aiAssisted: boolean;
    /** Patch content was verified against, or null when unknown. */
    patchVerified: string | null;
    researchedOn: string;
    reviewedBy?: string;
    notes?: string;
  };
}
