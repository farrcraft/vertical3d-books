import type { Picture, View } from '../../../scripts/lib/picture.ts';

/** A primitive at the center of the scene. */
const SINGLE: View = { eye: [1.7, 1.45, 2.6], lookAt: [0, 0, 0], fov: 29 };
/** Down into the open end of a cylinder. */
const INTO: View = { eye: [1.1, 2.3, 1.9], lookAt: [0, 0, 0], fov: 27 };
const CUBE: View = { eye: [1.7, 1.45, 2.6], lookAt: [0, 0, 0], fov: 50 };
const CROWD: View = { eye: [2.2, 1.9, 3.4], lookAt: [0.55, 0, 0], fov: 50 };
/** The robot's left arm, from in front and a little above. */
const ARM: View = { eye: [1.9, 1.75, 3.1], lookAt: [0.3, 1.1, 0], fov: 46 };

const window: [number, number] = [900, 900];

/**
 * Selects parts and shows the Move handles, which sit on whatever is selected. A move of nothing
 * selects the parts and the item they belong to.
 */
const parts = (...names: string[]): string =>
    `transform.poly.move({ parts: [${names.map((name) => `'${name}'`).join(', ')}], offset: [0, 0, 0] });\ntransform.translate();`;
const item = (name: string): string => `${parts(`${name}.f[0]`)}\nselect.mask.object();`;
/** Making an item deselects the rest, and undo takes it away again. */
const nothing = 'create.poly.cube();\nedit.undo();\nselect.mask.object();\ntransform.translate();';

const primitive = (kind: string, faces: string): Picture => ({
    kind: 'render',
    image: `${kind}.png`,
    model: 'empty',
    script: `create.poly.${kind}();\ntransform.poly.color({ parts: ['${kind[0]?.toUpperCase()}${kind.slice(1)}.f[${faces}]'], color: ORANGE });`,
    view: SINGLE,
    size: [480, 480],
});

const mask = (image: string, script: string): Picture => ({ kind: 'capture', image, model: 'empty', script: `create.poly.cube();\n${script}`, view: CUBE, window, crop: [200, 200, 500, 500] });

export const pictures: readonly Picture[] = [
    primitive('cube', '0:5'),
    primitive('plane', '0'),
    primitive('cylinder', '0:7'),
    primitive('cone', '0:7'),
    {
        kind: 'capture',
        image: 'open-view.png',
        model: 'empty',
        script: `create.poly.cylinder();\ntransform.poly.color({ parts: ['Cylinder.f[0:7]'], color: ORANGE });\n${nothing}`,
        view: { ...INTO, fov: 41 },
        window,
        crop: [150, 150, 600, 600],
    },
    {
        kind: 'render',
        image: 'open-render.png',
        model: 'empty',
        script: "create.poly.cylinder();\ntransform.poly.color({ parts: ['Cylinder.f[0:7]'], color: ORANGE });",
        view: INTO,
        size: [600, 600],
    },
    {
        kind: 'capture',
        image: 'stacked.png',
        model: 'empty',
        script: 'create.poly.cube();\ncreate.poly.cone();\nselect.mask.object();\ntransform.translate();',
        view: CROWD,
        window,
        crop: [150, 200, 600, 500],
    },
    {
        kind: 'capture',
        image: 'apart.png',
        model: 'empty',
        script: "create.poly.cube();\ncreate.poly.cone();\ntransform.place({ items: ['Cone'], translation: [1.2, 0, 0] });\nselect.mask.object();\ntransform.translate();",
        view: CROWD,
        window,
        crop: [150, 200, 600, 500],
    },
    mask('mask-object.png', item('Cube')),
    mask('mask-face.png', parts('Cube.f[4]')),
    mask('mask-edge.png', parts('Cube.e[6]')),
    mask('mask-vertex.png', parts('Cube.v[5]')),
    { kind: 'capture', image: 'band-none.png', model: 'robot', script: nothing, view: ARM, window, crop: [150, 150, 600, 600] },
    { kind: 'capture', image: 'band-arm.png', model: 'robot', script: item('ArmLeft'), view: ARM, window, crop: [150, 150, 600, 600] },
];
