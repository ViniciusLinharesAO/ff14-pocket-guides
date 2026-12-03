import { addsAppear, cluster, FULL_PARTY, players, staging } from '../../diagram/templates';
import type { ArenaDef, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import type { Encounter } from '../types';

const allianceNote = 'One 8-player party of the 24-player alliance shown';
const schematicNote = allianceNote + '. Positions and sizes are illustrative.';

const bossAt = (pos: Vec = [0, 0], facing?: number): Entity => ({ kind: 'boss', id: 'boss', pos, facing });
const addAt = (id: string, label: string, pos: Vec, size?: number): Entity => ({ kind: 'add', id, label, pos, size });

/** A composed mechanic with explicit positions on each frame. */
function mhachDiagram(
  captions: string[],
  alt: string,
  entities: Entity[],
  effects: Effect[],
  frames: Record<string, Vec>[],
  arena: ArenaDef,
): DiagramDef {
  const positions = Object.fromEntries(FULL_PARTY.map(({ id }) => [id, frames.map((frame) => frame[id]!)]));
  return {
    arena,
    steps: captions.map((caption, index) => ({ caption, duration: index === 0 ? 1900 : 2400 })),
    entities: [...entities, ...players(FULL_PARTY, positions)],
    effects,
    alt,
    note: schematicNote,
    keyStep: captions.length - 1,
  };
}

const staged = staging(FULL_PARTY);

function partyAt(positions: Vec[]): Record<string, Vec> {
  return Object.fromEntries(FULL_PARTY.map(({ id }, index) => [id, positions[index]!]));
}

const corridors: Vec[] = [[-34, 0], [0, 4], [34, 0]];
const sparks: Vec = [-22, 5];
const readyPad: Vec = [20, 12];

export const forwardPortVentilator: Encounter = {
  id: 'forward-port-ventilator', name: 'Forward Port Ventilator',
  coverage: { summary: 'partial', detailed: 'partial' },
  overview: 'Spread the three groups across the room and keep the Pagan’s Knots from casting.',
  mechanics: [
    {
      id: 'ventilation', name: 'The Pagan’s Knot / Ventilation pads', categories: ['adds', 'arena', 'puddle'], severity: 'lethal', summary: true,
      tell: 'Knots appear between room sections. If Venom Burst goes off, poison fills the room.',
      action: 'Kill Knots before Venom Burst. If poison fills the room, use a ready pad and leave it when it sparks.',
      consequence: 'An electrified pad can kill anyone standing on it.',
      roles: { dps: 'Switch to Knots even while other enemies are up.' },
      details: ['The Knot becomes a Vine if its cast finishes. After a pad activates the fan, it becomes electrically hazardous for a time.'],
      diagram: mhachDiagram(
        ['Knots threaten the room with Venom Burst', 'Use a ready pad if the room fills with poison'],
        'Prioritize the Pagan’s Knots. If the air becomes poisonous, activate a ready ventilation pad and stay off pads that are sparking.',
        [addAt('knot', 'Knot', [0, -20])],
        [{ kind: 'circle', at: 'knot', r: 7, tone: 'warn', steps: [0, 0] },
          { kind: 'tower', at: readyPad, r: 8, tone: 'safe', steps: [1, 1] },
          { kind: 'circle', at: sparks, r: 9, tone: 'danger', steps: [1, 1] },
          { kind: 'arrow', from: [10, 22], to: readyPad, steps: [1, 1] }],
        [staged, partyAt([[9, -10], [25, -2], [18, 2], [13, 22], [22, 14], [28, 24], [4, 16], [34, 9]])],
        { shape: 'square' },
      ),
    },
    {
      id: 'ark-morbol', name: 'Ark Morbol', categories: ['adds', 'cone'], severity: 'moderate', summary: false,
      tell: 'Morbols join the Teredo Moths and Worms.',
      action: 'Pick up the new enemies and dodge the Morbol’s Bad Breath cone. Keep priority on the Knots.',
      roles: { tank: 'Face the Morbol away from allies working on the Knots.' },
      diagram: mhachDiagram(
        ['Ark Morbol telegraphs Bad Breath', 'Dodge the cone and keep the Knots as priority'],
        'The tank faces the Ark Morbol away from the group, then sidesteps Bad Breath as the rest of the party stays outside the cone.',
        [bossAt([0, 0], 0)],
        [{ kind: 'cone', at: 'boss', dir: 0, angle: 85, r: 40, resolve: 1 }],
        [staged, { ...staged, t1: [-15, -11] }],
        { shape: 'square' },
      ),
    },
  ],
  phases: [{ id: 'ventilator', name: 'Ventilator waves', order: 'variable', sequence: [{ mechanic: 'ventilation' }, { mechanic: 'ark-morbol' }] }],
};

export const headstone: Encounter = {
  id: 'headstone', name: 'Headstone',
  coverage: { summary: 'partial', detailed: 'partial' },
  overview: 'Split for the side rooms, then regroup inside the central shield.',
  mechanics: [
    {
      id: 'flaring-epigraph', name: 'Flaring Epigraph', categories: ['tower', 'arena', 'raidwide'], severity: 'lethal', summary: true,
      tell: 'Red buttons flash on the left, middle and right platforms.',
      action: 'Activate all three buttons, then shelter inside the shield on the middle platform.',
      consequence: 'Flaring Epigraph can kill players outside the shield.',
      details: ['A player must step on each side button before returning to the middle. The middle button also needs a player.'],
      diagram: mhachDiagram(
        ['Flaring Epigraph: three buttons flash', 'Step on the buttons to raise a shield', 'Everyone shelters on the center platform'],
        'One player presses each of the three buttons across the alliance. Then everyone shelters inside the shield in the middle.',
        [bossAt([0, -21])],
        [...corridors.map((at): Effect => ({ kind: 'tower', at, r: 6, tone: 'warn', resolve: 1, steps: [0, 1] })),
          { kind: 'raidwide', resolve: 2, steps: [2, 2] }, { kind: 'circle', at: corridors[1]!, r: 14, tone: 'safe', steps: [2, 2] }],
        [staged, { ...staged, d2: corridors[0]! }, partyAt(cluster(8, corridors[1]!, 9))],
        { shape: 'square' },
      ),
    },
    {
      id: 'void-fire', name: 'Void Fire / Parthenope', categories: ['adds', 'arena'], severity: 'high', summary: true,
      tell: 'Void Fire and Parthenope spawn in the side rooms, which begin to seal.',
      action: 'Send a party to each side room. Destroy Void Fire before Big Burst, then kill Parthenope to reopen the way.',
      roles: { dps: 'Switch to Void Fire before attacking Parthenope.' },
      diagram: addsAppear({
        bossAt: null, arena: { shape: 'square' },
        adds: [{ id: 'fire', pos: [-24, -13], label: 'Void Fire' }, { id: 'parthenope', pos: [-30, 2], label: 'Parthenope' }],
        moves: { t1: [-31, -3], d1: [-17, -11], d2: [-23, -3], d3: [-17, -20] },
        captions: ['Void Fire and Parthenope spawn in side rooms', 'Kill Void Fire first, then Parthenope'],
        alt: 'A side party kills Void Fire before Big Burst, then defeats Parthenope to reopen the corridor.',
        note: schematicNote,
      }),
    },
  ],
  phases: [{ id: 'corridor', name: 'Security Corridor', order: 'fixed', sequence: [{ mechanic: 'void-fire' }, { mechanic: 'flaring-epigraph' }] }],
};
