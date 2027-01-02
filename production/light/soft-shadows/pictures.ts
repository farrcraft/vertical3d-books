import type { Picture, View } from '../../../scripts/lib/picture.ts';
import { material, wear } from '../../materials/studio.ts';
import { FLOOR, light, lines, wall, type Triple } from '../set.ts';

const SET = lines(FLOOR, wall(-3));
const SHOT: View = { eye: [2.6, 2.9, 6.6], lookAt: [0.62, 0.95, 0], fov: 26 };
/** Wide enough to take in a panel beside the robot, or the shadow of one on the wall. */
const WIDER: View = { ...SHOT, lookAt: [0.25, 1.05, 0], fov: 32 };

/** A square that glows. A plane faces up, so turning it a quarter turn more about X than a light aims it the same way. */
const glowing = (name: string, translation: Triple, rotation: Triple, size: number, luminance: number, color: Triple = [1, 1, 1]): string =>
    lines(
        'create.poly.plane();',
        `edit.rename({ name: '${name}' });`,
        `transform.place({ items: ['${name}'], translation: [${translation.join(', ')}], rotation: [${rotation.join(', ')}], scale: [${size}, 1, ${size}] });`,
        material(name, { emission_luminance: luminance, emission_color: color }),
        wear(name, name),
    );

/** A glowing mesh doesn't count as a light, so without this one a render adds its own at the camera. */
const DARK = light('point', [0, 5, 0], [0, 0, 0], 0);
const AT: Triple = [-2, 3.5, 3];
const panel = (size: number, luminance: number): string => glowing('Panel', AT, [125, 146, 0], size, luminance);
const SUN = light('distant', AT, [35, 146, 0], 3, "edit.set({ path: 'emission.green', value: 0.9 });", "edit.set({ path: 'emission.blue', value: 0.75 });");
/** A square overhead. The sun, 35 degrees up, gets in under one 20 meters across and not under one of 60. */
const sky = (size: number, luminance: number): string => glowing('Sky', [0, 16, 0], [0, 0, 0], size, luminance, [0.6, 0.8, 1]);

const render = (image: string, view: View, size: [number, number], ...script: string[]): Picture => ({ kind: 'render', image, model: 'robot', script: lines(SET, ...script), view, size, set: 'exported', samples: 16 });
const third: [number, number] = [600, 428];
const quarter: [number, number] = [450, 400];

export const pictures: readonly Picture[] = [
    {
        kind: 'capture',
        image: 'panel.png',
        model: 'robot',
        script: lines('select.mask.object();', 'create.poly.plane();', "edit.rename({ name: 'Panel' });", `transform.place({ items: ['Panel'], translation: [${AT.join(', ')}], rotation: [125, 146, 0], scale: [2, 1, 2] });`, 'transform.select();'),
        view: { eye: [11, 4.2, 2.4], lookAt: [-1, 1.8, 1.7], fov: 33 },
        window: [900, 760],
        crop: [100, 110, 700, 500],
    },
    render('camera-light.png', WIDER, third, panel(2, 45)),
    render('dark-light.png', WIDER, third, DARK, panel(2, 45)),
    render('size-none.png', SHOT, quarter, light('point', AT, [0, 0, 0], 180)),
    render('size-small.png', SHOT, quarter, DARK, panel(0.5, 720)),
    render('size-middle.png', SHOT, quarter, DARK, panel(2, 45)),
    render('size-large.png', SHOT, quarter, DARK, panel(4, 11)),
    render('sky.png', SHOT, third, DARK, sky(20, 3)),
    render('sun-and-sky.png', SHOT, third, SUN, sky(20, 3)),
    render('sky-too-wide.png', SHOT, third, SUN, sky(60, 0.8)),
    render('in-the-frame.png', WIDER, third, DARK, glowing('Panel', [-1.35, 1.3, 0.9], [90, 100, 0], 0.9, 20)),
    render('finished.png', SHOT, [1900, 1200], DARK, panel(2, 45)),
];
