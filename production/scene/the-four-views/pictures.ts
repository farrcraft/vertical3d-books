import type { Area, FixedView, Picture, View } from '../../../scripts/lib/picture.ts';

type Triple = [number, number, number];
type Side = 'Front' | 'Back' | 'Left' | 'Right' | 'Top' | 'Bottom';

const EYE: Triple = [2.2, 2.5, 4.6];
const HAT: View = { eye: EYE, lookAt: [0, 1.3, 0], fov: 42 };
const PAIR: View = { eye: [2.2, 2.6, 5], lookAt: [0.2, 0.9, -1], fov: 42 };

const window: [number, number] = [900, 900];

const lines = (...all: string[]): string => all.join('\n');

/** A cone the size of a hat, with the antenna taken off to make room for it. */
const MAKE_HAT = lines(
    "edit.remove({ items: ['Antenna', 'Tip'] });",
    'create.poly.cone();',
    "edit.rename({ name: 'Hat' });",
    "transform.poly.color({ parts: ['Hat.f[0:7]'], color: [0.1, 0.5, 0.48] });",
    'select.mask.object();',
);
/** Where the hat belongs, on top of the head. */
const ON: Triple = [0, 2.17, 0];
/** A place on the line from the eye to the head, so that the Perspective view shows nothing wrong. */
const OFF = ON.map((value, axis) => Number(((EYE[axis] ?? 0) + (value - (EYE[axis] ?? 0)) * 0.72).toFixed(3))) as Triple;
const hat = (at: Triple): string => lines(MAKE_HAT, `transform.place({ items: ['Hat'], translation: [${at.join(', ')}], scale: [0.55, 0.45, 0.55] });`, 'transform.translate();');

/** A fixed view that looks at the middle of the robot. */
const side = (eye: Triple, zoom: number): FixedView => ({ eye, lookat: eye.map((value) => (Math.abs(value) === 10 ? 0 : value)) as Triple, zoom });
const VIEWS = (zoom: number): Record<Side, FixedView> => ({
    Front: side([0, 1.3, 10], zoom),
    Back: side([0, 1.3, -10], zoom),
    Left: side([-10, 1.3, 0], zoom),
    Right: side([10, 1.3, 0], zoom),
    Top: side([0, 10, 0], zoom),
    Bottom: side([0, -10, 0], zoom),
});
const one = (camera: string): Area => ({ editors: [{ kind: 'viewport', camera }] });
const FOUR: Area = {
    split: 'vertical',
    children: [
        { split: 'horizontal', children: [one('Front'), one('Top')] },
        { split: 'horizontal', children: [one('Left'), one('Perspective')] },
    ],
};

const step = (image: string, camera: string, at: Triple): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: hat(at),
    view: HAT,
    window,
    crop: [170, 130, 600, 390],
    layout: one(camera),
    cameras: VIEWS(2),
});

/** The robot waves with its left hand, to tell its sides apart. */
const WAVE = "transform.place({ items: ['ArmLeft'], translation: [0.62, 1.32, 0], rotation: [0, 180, 148] });\nselect.mask.object();\ntransform.select();";
const seen = (camera: Side): Picture => ({
    kind: 'capture',
    image: `${camera.toLowerCase()}.png`,
    model: 'robot',
    script: WAVE,
    view: HAT,
    window,
    crop: [205, 205, 520, 520],
    layout: one(camera),
    cameras: VIEWS(1.9),
});

const TWO = lines(
    "create.group({ items: ['Body', 'Head', 'Antenna', 'Tip', 'ArmRight', 'ArmLeft'] });",
    "edit.rename({ name: 'Robot' });",
    'edit.duplicate();',
    "transform.place({ items: ['Robot.001'], translation: [-0.6, 1.518, -4] });",
    'select.mask.object();',
    'transform.select();',
);
const pair = (image: string, cameras: { Perspective?: FixedView }): Picture => ({ kind: 'capture', image, model: 'robot', script: TWO, view: PAIR, window, crop: [120, 130, 700, 600], cameras });

export const pictures: readonly Picture[] = [
    { kind: 'capture', image: 'four.png', model: 'robot', script: hat(OFF), view: HAT, window: [1160, 700], crop: [32, 30, 1126, 642], layout: FOUR, cameras: VIEWS(1.75) },
    step('front-drag.png', 'Front', [ON[0], ON[1], OFF[2]]),
    step('left-drag.png', 'Left', ON),
    step('done.png', 'Perspective', ON),
    ...(['Front', 'Back', 'Left', 'Right', 'Top', 'Bottom'] as const).map(seen),
    pair('perspective.png', {}),
    pair('orthographic.png', { Perspective: { orthographic: true, zoom: 3 } }),
    { kind: 'capture', image: 'gizmo.png', model: 'empty', script: '', view: HAT, window, crop: [803, 60, 92, 92] },
];
