import type { Capture, Picture, Render, View } from '../../../scripts/lib/picture.ts';

/** The view the reader makes a camera from. */
const SHOT: View = { eye: [2.2, 1.9, 4.6], lookAt: [0.35, 1.2, 0], fov: 38 };
/** The same place, looking hard at the head, so that the grain shows. */
const HEAD: View = { eye: SHOT.eye, lookAt: [0.1, 1.72, 0], fov: 11 };
/** Far enough back to show the whole set. */
const BACK: View = { eye: [6.5, 4.4, 10], lookAt: [-0.2, 1.7, 1.6], fov: 40 };

/** The floor and the wall, as the text has the reader type them. */
const SET = `create.poly.plane();
edit.rename({ name: 'Floor' });
transform.place({ items: ['Floor'], scale: [20, 1, 20] });
create.poly.plane();
edit.rename({ name: 'Wall' });
transform.place({ items: ['Wall'], translation: [0, 0, -2], rotation: [90, 0, 0], scale: [20, 1, 20] });`;

/** A distant light shines the same wherever it stands. This place puts it where a view can show it. */
const light = (intensity: number): string => `create.light.distant({ translation: [-3, 3.5, 5], rotation: [25, 150, 0] });
edit.set({ items: ['Distant Light'], path: 'emission.intensity', value: ${intensity} });`;
const WARM = `edit.set({ items: ['Distant Light'], path: 'emission.green', value: 0.85 });
edit.set({ items: ['Distant Light'], path: 'emission.blue', value: 0.65 });`;
const LIT = `${SET}\n${light(3)}\n${WARM}`;

const point = (intensity: number): string => `create.light.point({ translation: [-2, 3.5, 3], rotation: [0, 0, 0] });
edit.set({ items: ['Point Light'], path: 'emission.intensity', value: ${intensity} });`;

/** Making a camera selects it, and the render view renders from the camera that is selected. A light made after it takes the selection. */
const CAMERA = 'create.perspective.camera({ translation: [2.2, 1.9, 4.6], rotation: [8.0, -158.1, 0], fov: 38 });';

const window: [number, number] = [1280, 860];

/** The set from outside, as one step after another is added to it. */
const step = (image: string, script: string): Picture => ({ kind: 'capture', image, model: 'robot', script, view: BACK, window: [900, 700], crop: [70, 115, 560, 420] });

/** The Rendering workspace after a render, while the view that built the scene looks from BACK. */
const rendered = (image: string, script: string, crop: Capture['crop']): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: `${script}\nworkspace.open({ name: 'Rendering' });\nrender.view();`,
    view: BACK,
    window,
    crop,
    layout: 'shipped',
});

/** A render as the editor makes it, for a third of the page's width. */
const small = (image: string, script: string, view: View, samples: number, size: [number, number]): Render => ({
    kind: 'render',
    image,
    model: 'robot',
    script,
    view,
    size,
    set: 'exported',
    samples,
});

export const pictures: readonly Picture[] = [
    small('finished.png', LIT, SHOT, 16, [1920, 1080]),
    step('set.png', SET),
    step('light.png', LIT),
    step('camera.png', `${LIT}\n${CAMERA}`),
    rendered('render-view.png', `${LIT}\n${CAMERA}`, [32, 30, 1248, 802]),
    small('samples-2.png', LIT, HEAD, 2, [300, 225]),
    small('samples-8.png', LIT, HEAD, 8, [300, 225]),
    small('point-1.png', `${SET}\n${point(1)}`, SHOT, 16, [600, 338]),
    small('point-100.png', `${SET}\n${point(100)}`, SHOT, 16, [600, 338]),
    rendered('wrong-view.png', `${SET}\n${CAMERA}\n${light(3)}\n${WARM}`, [40, 180, 918, 517]),
];
