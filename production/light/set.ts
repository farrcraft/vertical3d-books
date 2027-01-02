import { material, wear } from '../materials/studio.ts';

export type Triple = [number, number, number];

export const lines = (...all: string[]): string => all.join('\n');
const made = (kind: 'plane' | 'cube', name: string, translation: Triple, rotation: Triple, scale: Triple): string =>
    lines(
        `create.poly.${kind}();`,
        `edit.rename({ name: '${name}' });`,
        `transform.place({ items: ['${name}'], translation: [${translation.join(', ')}], rotation: [${rotation.join(', ')}], scale: [${scale.join(', ')}] });`,
    );

/** A wide slate floor, and the material a wall of the same slate wears. */
export const FLOOR = lines(made('plane', 'Floor', [0, 0, 0], [0, 0, 0], [120, 1, 120]), material('Slate', { base_color: [0.3, 0.36, 0.42], specular_weight: 0 }), wear('Slate', 'Floor'));
export const wall = (z: number): string => lines(made('plane', 'Wall', [0, 0, z], [90, 0, 0], [120, 1, 120]), wear('Slate', 'Wall'));

/** Square posts of pale chalk, standing on the floor. */
export const posts = (width: number, height: number, ...at: [number, number][]): string => {
    const names = at.map((_, index) => `Post${index + 1}`);
    return lines(...at.map(([x, z], index) => made('cube', names[index] as string, [x, height / 2, z], [0, 0, 0], [width, height, width])), material('Chalk', { base_color: [0.75, 0.7, 0.6], specular_weight: 0 }), wear('Chalk', ...names));
};

export type Kind = 'point' | 'distant' | 'spot';
/** Makes a light, which leaves it selected, and sets its intensity. */
export const light = (kind: Kind, translation: Triple, rotation: Triple, intensity: number, ...more: string[]): string =>
    lines(`create.light.${kind}({ translation: [${translation.join(', ')}], rotation: [${rotation.join(', ')}] });`, `edit.set({ path: 'emission.intensity', value: ${intensity} });`, ...more);

/** The rotation that turns a light at one point toward another. */
export const toward = (from: Triple, to: Triple): Triple => {
    const [x, y, z] = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
    const degrees = (radians: number): number => Number(((radians * 180) / Math.PI).toFixed(2));
    return [degrees(Math.atan2(-y, Math.hypot(x, z))), degrees(Math.atan2(x, z)), 0];
};
