import type { Picture, View } from '../../../scripts/lib/picture.ts';

/** Where the release puts its Perspective view, so the window looks as it does on a first start. */
const SHIPPED: View = { eye: [0, 5, 20], lookAt: [0, 0, 0], fov: 60 };
/** The same view after a drag that moves it in, which goes straight toward the center. */
const CLOSER: View = { eye: [0, 1.25, 5], lookAt: [0, 0, 0], fov: 60 };

const window: [number, number] = [1280, 860];
/** The Perspective view, without its header. */
const PERSPECTIVE: [number, number, number, number] = [532, 462, 492, 366];

export const pictures: readonly Picture[] = [
    { kind: 'capture', image: 'first-start.png', model: 'empty', script: '', view: SHIPPED, window, crop: [0, 0, 1280, 860], layout: 'shipped' },
    { kind: 'capture', image: 'robot-far.png', model: 'robot', script: '', view: SHIPPED, window, crop: PERSPECTIVE, layout: 'shipped' },
    { kind: 'capture', image: 'robot-close.png', model: 'robot', script: '', view: CLOSER, window, crop: PERSPECTIVE, layout: 'shipped' },
];
