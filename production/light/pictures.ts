import type { Picture } from '../../scripts/lib/picture.ts';
import { material, wear } from '../materials/studio.ts';
import { FLOOR, light, lines, toward, type Kind, type Triple } from './set.ts';

const PARTS = ['Body', 'Head', 'Antenna', 'Tip', 'ArmRight', 'ArmLeft'];

/** Each robot is a group, and a copy of a group has copies of its parts. */
const ROBOTS = `create.group({ items: [${PARTS.map((part) => `'${part}'`).join(', ')}] });
edit.rename({ name: 'Robot' });
edit.duplicate({ items: ['Robot'] });
edit.duplicate({ items: ['Robot'] });
const places: [string, number, number, number][] = [['Robot', 0.3, 2, -8], ['Robot.001', -0.85, -1, -38], ['Robot.002', 1.45, -2, 10]];
for (const [name, x, z, turn] of places) {
    edit.set({ items: [name], path: 'translation.x', value: x });
    edit.set({ items: [name], path: 'translation.z', value: z });
    edit.set({ items: [name], path: 'rotation.y', value: turn });
}`;

const aimed = (kind: Kind, from: Triple, to: Triple, intensity: number, color: Triple, ...more: string[]): string =>
    light(kind, from, toward(from, to), intensity, ...['red', 'green', 'blue'].map((name, index) => `edit.set({ path: 'emission.${name}', value: ${color[index]} });`), ...more);
const NARROW = lines("edit.set({ path: 'emission.cone', value: 0.3 });", "edit.set({ path: 'emission.delta', value: 0.08 });");

/** One robot has a spot in front, one a glowing panel beside it, and one a spot behind. */
const LIGHTS = lines(
    aimed('spot', [-1.7, 4.8, 4.4], [0.3, 0.8, 2], 170, [1, 0.8, 0.55], NARROW),
    'create.poly.plane();',
    "edit.rename({ name: 'Panel' });",
    "transform.place({ items: ['Panel'], translation: [-2.05, 1.05, -0.35], rotation: [90, 90, 0], scale: [1, 1, 1.8] });",
    material('Panel', { emission_luminance: 9, emission_color: [0.1, 0.75, 0.8] }),
    wear('Panel', 'Panel'),
    aimed('spot', [2.3, 5.2, -4.2], [1.45, 0.9, -2], 300, [1, 0.4, 0.55], NARROW),
    aimed('distant', [0, 8, 8], [0, 0, 0], 0.3, [0.5, 0.7, 1]),
);

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'opener.png',
        model: 'robot',
        script: lines(FLOOR, ROBOTS, LIGHTS),
        view: { eye: [0.3, 6.2, 9.4], lookAt: [0, 0.65, 0], fov: 27 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: 'exported',
        samples: 16,
    },
];
