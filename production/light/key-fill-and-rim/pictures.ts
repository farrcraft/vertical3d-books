import type { Area, Picture, View } from '../../../scripts/lib/picture.ts';
import { FLOOR, light, lines, wall, type Triple } from '../set.ts';

const SET = lines(FLOOR, wall(-5));
const EYE: Triple = [1.5, 2.5, 4.4];
const SHOT: View = { eye: EYE, lookAt: [0.05, 1.42, 0], fov: 25 };

const tint = (...color: Triple): string => lines(...['red', 'green', 'blue'].map((name, index) => `edit.set({ path: 'emission.${name}', value: ${color[index]} });`));
const name = (to: string): string => `edit.rename({ name: '${to}' });`;
const KEY = light('spot', [-3, 3, 2.4], [24, 129, 0], 60, tint(1, 0.85, 0.65), name('Key'));
/** A distant light shines the same wherever it stands, so a picture can put it where it shows. */
const fill = (intensity: number, yaw = -162, at: Triple = EYE): string => light('distant', at, [13, yaw, 0], intensity, tint(0.5, 0.7, 1), name('Fill'));
const RIM = light('spot', [1.6, 3.2, -2.2], [30, -36, 0], 250, "edit.set({ path: 'emission.cone', value: 0.3 });", "edit.set({ path: 'emission.delta', value: 0.15 });", tint(0.8, 0.9, 1), name('Rim'));

const render = (image: string, size: [number, number], ...script: string[]): Picture => ({ kind: 'render', image, model: 'robot', script: lines(SET, ...script), view: SHOT, size, set: 'exported', samples: 16 });
const alone: [number, number] = [600, 400];
const wide: [number, number] = [600, 338];

const BESIDE: Area = {
    split: 'horizontal',
    children: [{ editors: [{ kind: 'viewport', camera: 'Perspective' }] }, { editors: [{ kind: 'properties' }] }],
};

export const pictures: readonly Picture[] = [
    render('finished.png', [1900, 1160], KEY, fill(0.4), RIM),
    render('key.png', alone, KEY),
    render('fill.png', alone, fill(0.4)),
    render('rim.png', alone, RIM),
    {
        kind: 'capture',
        image: 'plan.png',
        model: 'robot',
        script: lines('select.mask.object();', KEY, fill(0.4, -162, [2.3, 2.5, 4.1]), RIM, `create.perspective.camera({ translation: [${EYE.join(', ')}], rotation: [13, -162, 0], fov: 25 });`, 'transform.select();'),
        view: SHOT,
        window: [900, 760],
        crop: [100, 110, 700, 560],
        layout: { editors: [{ kind: 'viewport', camera: 'Top' }] },
        cameras: { Top: { eye: [0, 10, 0.85], lookat: [0, 0, 0.85], zoom: 4.5 } },
    },
    render('fill-low.png', wide, KEY, fill(0.1), RIM),
    render('fill-middle.png', wide, KEY, fill(0.5), RIM),
    render('fill-high.png', wide, KEY, fill(2), RIM),
    render('shadow-side.png', wide, KEY, fill(0.5, -145), RIM),
    {
        kind: 'capture',
        image: 'shown.png',
        model: 'robot',
        script: lines('select.mask.object();', KEY, fill(0.4), RIM),
        view: SHOT,
        window: [1000, 860],
        crop: [517, 316, 480, 356],
        layout: BESIDE,
    },
];
