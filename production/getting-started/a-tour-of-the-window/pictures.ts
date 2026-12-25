import type { Picture, View } from '../../../scripts/lib/picture.ts';

/** Near enough to fill the Perspective view with the robot, looking down on it a little. */
const NEAR: View = { eye: [2.4, 2.6, 4.2], lookAt: [0, 1, 0], fov: 45 };

const window: [number, number] = [1280, 860];

/** A move of nothing selects the body, so that the outliner and the properties editor have something to show. */
const BODY = "transform.poly.move({ parts: ['Body.f[0]'], offset: [0, 0, 0] });\nselect.mask.object();\ntransform.translate();";
/** Keys that make the robot's body rise and sink, for the timeline. */
const KEYS = [1, 40, 80, 120].map((frame) => `timeline.set({ items: ['Body'], frame: ${frame} });`).join('\n');
const PAINT = "material.create({ name: 'Paint' });\nmaterial.set({ material: 'Paint', input: 'base_color', color: [0.85, 0.32, 0.05] });\nmaterial.assign({ items: ['Body', 'ArmLeft', 'ArmRight'], material: 'Paint' });";

/** Making a camera selects it, and the render view renders from the camera that is selected. */
const CAMERA = 'create.perspective.camera({ translation: [2.4, 2.4, 4.2], rotation: [16.1, -150.3, 0], fov: 38 });';

/** Another workspace, without the bar and the tool shelf that every workspace has. */
const workspace = (name: string, script: string): Picture => ({
    kind: 'capture',
    image: `${name.toLowerCase()}.png`,
    model: 'robot',
    script: `${script}\nworkspace.open({ name: '${name}' });`,
    view: NEAR,
    window,
    crop: [32, 30, 1248, 802],
    layout: 'shipped',
});

export const pictures: readonly Picture[] = [
    { kind: 'capture', image: 'window.png', model: 'robot', script: BODY, view: NEAR, window, crop: [0, 0, 1280, 860], layout: 'shipped' },
    { kind: 'capture', image: 'header.png', model: 'robot', script: BODY, view: NEAR, window, crop: [531, 433, 496, 140], layout: 'shipped' },
    workspace('Animation', `${BODY}\n${KEYS}`),
    workspace('Shading', `${PAINT}\n${BODY}`),
    { ...workspace('Rendering', CAMERA), script: `${CAMERA}\nworkspace.open({ name: 'Rendering' });\nrender.view();` },
];
