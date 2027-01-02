import type { Picture, View } from '../../../scripts/lib/picture.ts';
import { material, wear } from '../../materials/studio.ts';
import { FLOOR, light, lines, wall, type Kind, type Triple } from '../set.ts';

const post = (index: number, x: number): string =>
    lines('create.poly.cube();', `edit.rename({ name: 'Post${index}' });`, `transform.place({ items: ['Post${index}'], translation: [${x}, 0.8, 0], scale: [0.3, 1.6, 0.3] });`);

const WALL = wall(-1.2);
/** The robot in a row of posts, whose shadows show whether the light's rays are parallel. */
const ROW = lines(FLOOR, ...[-3.2, -1.7, 1.7, 3.2].map((x, index) => post(index + 1, x)), material('Chalk', { base_color: [0.75, 0.7, 0.6], specular_weight: 0 }), wear('Chalk', 'Post1', 'Post2', 'Post3', 'Post4'));

const cone = (angle: number, edge: number): string[] => [`edit.set({ path: 'emission.cone', value: ${angle} });`, `edit.set({ path: 'emission.delta', value: ${edge} });`];

const ABOVE: View = { eye: [0, 5.2, 8.6], lookAt: [0, 0.45, -0.7], fov: 39 };
const FRONT: View = { eye: [1.6, 2.2, 8], lookAt: [0, 1.5, 0], fov: 32 };
const CLOSE: View = { eye: [1.6, 2.2, 8], lookAt: [0.24, 1.5, 0], fov: 26 };

const render = (image: string, view: View, size: [number, number], ...script: string[]): Picture => ({ kind: 'render', image, model: 'robot', script: lines(...script), view, size, set: 'exported', samples: 16 });

/** All three stand in the same place, 4.5 meters from the robot, and are turned the same way. */
const AT: Triple = [-1.5, 3.4, 3.5];
const AIM: Triple = [32, 157, 0];
const row = (kind: Kind, intensity: number): Picture => render(`${kind}.png`, ABOVE, [1200, 720], ROW, light(kind, AT, AIM, intensity));

/** A point light straight out from the robot's chest, so that its distance is easy to read. */
const away = (image: string, distance: number, intensity: number): Picture =>
    render(image, FRONT, [600, 450], FLOOR, WALL, light('point', [Number((-0.6 * distance).toFixed(3)), Number((1 + 0.4 * distance).toFixed(3)), Number((0.693 * distance).toFixed(3))], [0, 0, 0], intensity));

const beam = (image: string, angle: number, edge: number): Picture => render(image, CLOSE, [450, 450], FLOOR, WALL, light('spot', [-0.8, 2.2, 2.6], [14, 168, 0], 30, ...cone(angle, edge)));

export const pictures: readonly Picture[] = [
    row('distant', 3),
    row('point', 60),
    row('spot', 60),
    {
        kind: 'capture',
        image: 'drawn.png',
        model: 'empty',
        script: lines(light('point', [-1.9, 0.9, 0], [0, 0, 0], 1), light('distant', [-0.5, 1.2, 0], [25, 60, 0], 1), light('spot', [1.3, 1.2, 0], [25, 60, 0], 1)),
        view: { eye: [0, 2.2, 6.5], lookAt: [0, 0.9, 0], fov: 38 },
        window: [900, 760],
        crop: [90, 210, 760, 300],
    },
    away('near.png', 2, 20),
    away('far.png', 4, 20),
    away('far-brighter.png', 4, 80),
    beam('cone-default.png', 0.52, 0.09),
    beam('cone-narrow.png', 0.3, 0.09),
    beam('edge-none.png', 0.52, 0),
    beam('edge-soft.png', 0.52, 0.5),
];
