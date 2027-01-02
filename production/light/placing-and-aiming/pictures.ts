import type { Area, Picture, View } from '../../../scripts/lib/picture.ts';
import { FLOOR, light, lines, posts, toward, wall, type Kind, type Triple } from '../set.ts';

const SET = lines(FLOOR, wall(-1.6), posts(0.32, 2.5, [-1.3, 1.3]));
const CHEST: Triple = [0, 1.15, 0];

/** The view the picture is taken from. */
const SHOT: View = { eye: [2.3, 1.9, 5.4], lookAt: [-0.25, 1.2, 0], fov: 32 };
/** Where the light is made, and a place where the post is in its way. */
const CLEAR: Triple = [-1.1, 2.7, 3.2];
const BLOCKED: Triple = [-2.6, 2.6, 2.6];

/** What the editor's Perspective view sees from a place, with the field of view it starts with. */
const from = (eye: Triple): View => ({ eye, lookAt: CHEST, fov: 60 });
const spot = (at: Triple): string => light('spot', at, toward(at, CHEST), 50);

const view = (image: string, seen: View, ...script: string[]): Picture => ({ kind: 'capture', image, model: 'robot', script: lines(...script), view: seen, window: [900, 760], crop: [100, 110, 700, 500] });
const render = (image: string, size: [number, number], ...script: string[]): Picture => ({ kind: 'render', image, model: 'robot', script: lines(...script), view: SHOT, size, set: 'exported', samples: 16 });

const OUTSIDE: View = { eye: [6.6, 4.4, 6.4], lookAt: [-0.4, 1.35, 1.1], fov: 34 };
/** The robot's script leaves the Face mask on, which hides an item's handles. A light that is made and removed leaves nothing selected. */
const OBJECTS = 'select.mask.object();';
const NOTHING = lines(OBJECTS, light('point', [0, 5, 0], [0, 0, 0], 1), 'edit.remove();', 'transform.select();');
const handles = (image: string, kind: Kind, tool: 'translate' | 'rotate'): Picture =>
    view(image, { eye: [3.6, 4.6, 6], lookAt: [-0.5, 1.45, 0.8], fov: 32 }, OBJECTS, light(kind, [-1.3, 2.3, 1.9], toward([-1.3, 2.3, 1.9], CHEST), 10), `transform.${tool}();`);

/** A view to work in beside one that renders what the picture will show. The Back view stands in for a second Perspective view, because a picture can aim each only once. */
const PAIR: Area = {
    split: 'horizontal',
    children: [{ editors: [{ kind: 'viewport', camera: 'Back', shading: 'smooth' }] }, { editors: [{ kind: 'viewport', camera: 'Perspective', shading: 'rendered' }] }],
};

export const pictures: readonly Picture[] = [
    view('stand.png', from(CLEAR), SET, NOTHING),
    view('outside.png', OUTSIDE, SET, OBJECTS, spot(CLEAR), 'transform.select();'),
    render('finished.png', [1900, 1000], SET, spot(CLEAR)),
    view('blocked-view.png', from(BLOCKED), SET, NOTHING),
    render('blocked.png', [600, 428], SET, spot(BLOCKED)),
    render('clear.png', [600, 428], SET, spot(CLEAR)),
    handles('move-point.png', 'point', 'translate'),
    handles('turn-distant.png', 'distant', 'rotate'),
    handles('turn-spot.png', 'spot', 'rotate'),
    {
        kind: 'capture',
        image: 'side-by-side.png',
        model: 'robot',
        script: lines(SET, OBJECTS, spot(CLEAR), 'transform.rotate();'),
        view: { ...SHOT, fov: 38 },
        window: [1280, 620],
        crop: [35, 62, 1242, 525],
        layout: PAIR,
        cameras: { Back: { eye: OUTSIDE.eye, lookat: [-0.5, 1.45, 1.7], fov: 36, orthographic: false } },
    },
];
