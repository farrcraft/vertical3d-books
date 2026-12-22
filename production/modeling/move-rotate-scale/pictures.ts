import type { Picture, View } from '../../../scripts/lib/picture.ts';

/** The robot's left arm, from in front and a little above. */
const ARM: View = { eye: [1.9, 1.75, 3.1], lookAt: [0.52, 1.08, 0], fov: 32 };
const WHOLE: View = { eye: [1.9, 1.9, 4.2], lookAt: [0.14, 1.27, 0], fov: 26 };
const HEAD: View = { eye: [0.9, 2.3, 3.6], lookAt: [0, 1.95, 0], fov: 22 };

/** A move of nothing selects the item that holds the face, and the mask then drops the face. */
const select = (...items: string[]): string =>
    `transform.poly.move({ parts: [${items.map((item) => `'${item}.f[0]'`).join(', ')}], offset: [0, 0, 0] });\nselect.mask.object();\n`;

const window: [number, number] = [900, 900];
const crop: [number, number, number, number] = [170, 130, 600, 640];

/** The head, the antenna and its tip, each turned about the mean of their origins, as a drag of
 * the Rotate manipulator turns them. */
const TILT = 24;
const tilted = `{
    const heights = { Head: 1.775, Antenna: 2.05, Tip: 2.18 };
    const center = (1.775 + 2.05 + 2.18) / 3;
    const angle = (${TILT} * Math.PI) / 180;
    for (const [item, y] of Object.entries(heights)) {
        const out = y - center;
        const turn = item === 'Head' ? 180 : 0;
        transform.place({ items: [item], translation: [-Math.sin(angle) * out, center + Math.cos(angle) * out, 0], rotation: [0, turn, ${TILT}] });
    }
}`;

const wave = `transform.place({ items: ['ArmLeft'], translation: [0.62, 1.32, 0], rotation: [0, 180, 148] });`;

export const pictures: readonly Picture[] = [
    { kind: 'capture', image: 'move.png', model: 'robot', script: `${select('ArmLeft')}transform.translate();`, view: ARM, window, crop },
    { kind: 'capture', image: 'rotate.png', model: 'robot', script: `${select('ArmLeft')}transform.rotate();`, view: ARM, window, crop },
    { kind: 'capture', image: 'scale.png', model: 'robot', script: `${select('ArmLeft')}transform.scale();`, view: ARM, window, crop },
    {
        kind: 'render',
        image: 'moved.png',
        model: 'robot',
        script: `transform.place({ items: ['ArmLeft'], translation: [0.8, 1.05, 0] });`,
        view: WHOLE,
        size: [600, 640],
    },
    {
        kind: 'render',
        image: 'rotated.png',
        model: 'robot',
        script: `transform.place({ items: ['ArmLeft'], rotation: [0, 180, 80] });`,
        view: WHOLE,
        size: [600, 640],
    },
    {
        kind: 'render',
        image: 'scaled.png',
        model: 'robot',
        script: `transform.place({ items: ['ArmLeft'], scale: [1, 1.7, 1] });`,
        view: WHOLE,
        size: [600, 640],
    },
    {
        kind: 'capture',
        image: 'center.png',
        model: 'robot',
        script: `${select('Head', 'Antenna', 'Tip')}transform.rotate();`,
        view: HEAD,
        window,
        crop: [170, 130, 600, 520],
    },
    {
        kind: 'render',
        image: 'head-alone.png',
        model: 'robot',
        script: `transform.place({ items: ['Head'], rotation: [0, 180, ${TILT}] });`,
        view: HEAD,
        size: [600, 520],
    },
    { kind: 'render', image: 'head-together.png', model: 'robot', script: tilted, view: HEAD, size: [600, 520] },
    {
        kind: 'capture',
        image: 'mask-object.png',
        model: 'robot',
        script: `transform.place({ items: ['ArmLeft'], translation: [0.72, 0.95, 0] });\n${select('ArmLeft')}transform.translate();`,
        view: ARM,
        window,
        crop: [170, 170, 600, 640],
    },
    {
        kind: 'capture',
        image: 'mask-face.png',
        model: 'robot',
        script: `transform.poly.move({ parts: ['ArmLeft.f[5]'], offset: [0, -0.2, 0] });\ntransform.translate();`,
        view: ARM,
        window,
        crop: [170, 170, 600, 640],
    },
    { kind: 'render', image: 'wave.png', model: 'robot', script: wave, view: WHOLE, size: [900, 960] },
];
