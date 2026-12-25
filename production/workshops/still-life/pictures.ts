import type { Capture, Picture, Render, View } from '../../../scripts/lib/picture.ts';

export type Offset = readonly [number, number, number];

export const lines = (...all: string[]): string => all.join('\n');
const move = (part: string, offset: Offset): string => `transform.poly.move({ parts: ['${part}'], offset: [${offset.join(', ')}] });`;
export const place = (item: string, translation: Offset, rotation: Offset, scale: Offset): string =>
    `transform.place({ items: ['${item}'], translation: [${translation.join(', ')}], rotation: [${rotation.join(', ')}], scale: [${scale.join(', ')}] });`;
const make = (kind: 'cube' | 'plane' | 'cylinder', name: string): string => `create.poly.${kind}();\nedit.rename({ name: '${name}' });`;
const extrude = (face: string): string => `transform.poly.extrude_face({ parts: ['${face}'] });`;

/** Slides the four corners an extrude made of a top face, numbered from first, toward its center. A negative distance moves them out. */
const shrink = (item: string, first: number, by: number): string =>
    lines(
        move(`${item}.v[${first}]`, [by, 0, -by]),
        move(`${item}.v[${first + 1}]`, [by, 0, by]),
        move(`${item}.v[${first + 2}]`, [-by, 0, by]),
        move(`${item}.v[${first + 3}]`, [-by, 0, -by]),
    );

/** The same floor and wall as in "A first render". */
const TABLE = lines(make('plane', 'Table'), place('Table', [0, 0, 0], [0, 0, 0], [20, 1, 20]));
const WALL = lines(make('plane', 'Wall'), place('Wall', [0, 0, -2], [90, 0, 0], [20, 1, 20]));

const BOTTLE_BLOCK = lines(make('cube', 'Bottle'), place('Bottle', [-0.95, 0.65, -0.3], [0, 0, 0], [0.7, 1.3, 0.7]));
const SHOULDER = lines(extrude('Bottle.f[2]'), move('Bottle.f[2]', [0, 0.17, 0]), shrink('Bottle', 8, 0.3));
const NECK = lines(extrude('Bottle.f[2]'), move('Bottle.f[2]', [0, 0.32, 0]));
const LIP = lines(extrude('Bottle.f[2]'), shrink('Bottle', 16, -0.07), extrude('Bottle.f[2]'), move('Bottle.f[2]', [0, 0.09, 0]));
const TURN_BOTTLE = place('Bottle', [-0.95, 0.65, -0.3], [0, 25, 0], [0.7, 1.3, 0.7]);

/** The cylinder's lower rim, going around. */
const RIM = [0, 1, 4, 6, 8, 10, 12, 14];
const TUMBLER_BLOCK = lines(make('cylinder', 'Tumbler'), place('Tumbler', [0.95, 0.45, -0.4], [0, 0, 0], [0.7, 0.9, 0.7]));
const TAPER = lines(
    ...RIM.map((corner, side) => {
        const angle = (side * Math.PI) / 4;
        return move(`Tumbler.v[${corner}]`, [Number((-0.14 * Math.cos(angle)).toFixed(4)), 0, Number((-0.14 * Math.sin(angle)).toFixed(4))]);
    }),
);
const STRAW = lines(make('cylinder', 'Straw'), place('Straw', [1.03, 0.72, -0.4], [0, 0, -17], [0.05, 1.45, 0.05]));

const BOARD_BLOCK = lines(make('cube', 'Board'), place('Board', [0, 0.04, 0.65], [0, 0, 0], [1.7, 0.08, 0.9]));
/** The new end's corners are brought in to a third of the board's width. */
const NARROW = lines(extrude('Board.f[1]'), move('Board.f[1]', [0.1, 0, 0]), move('Board.v[8:9]', [0, 0, 0.33]), move('Board.v[10:11]', [0, 0, -0.33]));
const HANDLE = lines(extrude('Board.f[1]'), move('Board.f[1]', [0.28, 0, 0]));
const TURN_BOARD = place('Board', [0, 0.04, 0.65], [0, 12, 0], [1.7, 0.08, 0.9]);

const CHEESE_BLOCK = lines(make('cube', 'Cheese'), place('Cheese', [-0.1, 0.33, 0.65], [0, 0, 0], [1.1, 0.5, 0.75]));
const WEDGE = lines(
    "transform.poly.merge_vertices({ parts: ['Cheese.v[2]', 'Cheese.v[5]'] });",
    "transform.poly.merge_vertices({ parts: ['Cheese.v[1]', 'Cheese.v[4]'] });",
);
const CUT = lines("transform.poly.split_edge({ parts: ['Cheese.e[12]', 'Cheese.e[14]'] });", "transform.poly.split_face({ parts: ['Cheese.v[6:7]'] });");

/** Scales an inset's four corners, numbered in turn from first, about their center, and slides them up. The side they lie in slants. */
const hole = (first: number, tops: readonly number[], scale: number, up: number): string =>
    lines(
        ...[0, 1, 2, 3].map((corner) => {
            const top = tops.includes(corner);
            const right = first === 8 ? corner < 2 : corner > 1;
            const across = (right ? -1 : 1) * 0.1875 * (1 - scale);
            return move(`Cheese.v[${first + corner}]`, [across, (top ? -1 : 1) * 0.375 * (1 - scale) + up, -across / 2]);
        }),
    );
const INSET = "transform.poly.inset_face({ parts: ['Cheese.f[3]', 'Cheese.f[5]'] });";
const SIZED = lines(
    hole(8, [0, 3], 0.5, 0.12),
    hole(12, [1, 2], 0.35, -0.15),
);
const HOLES = lines(
    "transform.poly.extrude_face({ parts: ['Cheese.f[3]', 'Cheese.f[5]'] });",
    "transform.poly.move({ parts: ['Cheese.f[3]', 'Cheese.f[5]'], offset: [0, 0, -0.18] });",
);
const TURN_CHEESE = place('Cheese', [-0.1, 0.33, 0.65], [0, -28, 0], [1.1, 0.5, 0.75]);

const light = (pitch: number, yaw: number, intensity = 7): string => `create.light.distant({ translation: [-2.6, 2.6, 2.2], rotation: [${pitch}, ${yaw}, 0] });
edit.set({ items: ['Distant Light'], path: 'emission.intensity', value: ${intensity} });
edit.set({ items: ['Distant Light'], path: 'emission.green', value: 0.85 });
edit.set({ items: ['Distant Light'], path: 'emission.blue', value: 0.65 });`;
const LIGHT = light(30, 112);
/** A dim, blue light from the other side, for the shadows. */
const FILL = `create.light.distant({ translation: [3, 2.6, 3], rotation: [20, -140, 0] });
edit.set({ items: ['Distant Light.001'], path: 'emission.intensity', value: 0.5 });
edit.set({ items: ['Distant Light.001'], path: 'emission.red', value: 0.45 });
edit.set({ items: ['Distant Light.001'], path: 'emission.green', value: 0.65 });`;
/** Made after the light, so that it is the one selected and the render view looks through it. */
const CAMERA = 'create.perspective.camera({ translation: [1.2, 2.1, 5.6], rotation: [12, -169, 0], fov: 30 });';

export const BOTTLE = lines(BOTTLE_BLOCK, SHOULDER, NECK, LIP);
export const TUMBLER = lines(TUMBLER_BLOCK, TAPER, STRAW);
const BOARD = lines(BOARD_BLOCK, NARROW, HANDLE);
export const CHEESE = lines(CHEESE_BLOCK, WEDGE, CUT, INSET, SIZED, HOLES);
const TURNED = lines(TURN_BOTTLE, TURN_BOARD, TURN_CHEESE);
const THINGS = lines(BOTTLE, TUMBLER, BOARD, CHEESE, TURNED);
const SET = lines(THINGS, TABLE, WALL);

/** What the camera above sees, for a render of a scene without one. */
const SHOT: View = { eye: [1.2, 2.1, 5.6], lookAt: [0.136, 0.915, 0.127], fov: 30 };
const BOTTLE_VIEW: View = { eye: [0.9, 2.6, 3.9], lookAt: [-0.95, 1.13, -0.3], fov: 43 };
const TUMBLER_VIEW: View = { eye: [1.9, 1.75, 3], lookAt: [0.98, 0.62, -0.4], fov: 34 };
const BOARD_VIEW: View = { eye: [1.9, 1.9, 3.3], lookAt: [0.42, 0.02, 0.6], fov: 46 };
const CHEESE_VIEW: View = { eye: [0.75, 1.35, 3.1], lookAt: [-0.05, 0.28, 0.65], fov: 32 };
/** Far enough back to show the light and the camera around the set. */
const BACK: View = { eye: [6.6, 4.6, 9.6], lookAt: [0.1, 1.15, 1.9], fov: 34 };
const ABOVE: View = { eye: [0.15, 9, 0.35], lookAt: [0.15, 0, 0.1], fov: 21 };

type Tool = 'select' | 'translate' | 'scale';
/** A move of nothing selects the parts, which is where the handles go. */
const hold = (parts: string): string => `transform.poly.move({ parts: [${parts}], offset: [0, 0, 0] });`;
const step = (image: string, view: View, tool: Tool, ...script: string[]): Capture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(...script, `transform.${tool}();`),
    view,
    window: [900, 760],
    crop: [100, 110, 700, 525],
});
/** The render the reader makes. Every picture in the workshop that shows a result is one of these. */
const render = (image: string, size: [number, number], ...script: string[]): Render => ({
    kind: 'render',
    image,
    model: 'empty',
    script: lines(...script),
    view: SHOT,
    size,
    set: 'exported',
    samples: 16,
});

export const pictures: readonly Picture[] = [
    render('finished.png', [1920, 1280], SET, LIGHT),
    { ...render('plan.png', [1000, 700], SET, LIGHT), view: ABOVE },
    step('bottle-block.png', BOTTLE_VIEW, 'translate', BOTTLE_BLOCK, hold("'Bottle.f[2]'")),
    step('bottle-shoulder.png', BOTTLE_VIEW, 'scale', BOTTLE_BLOCK, SHOULDER, hold("'Bottle.f[2]'")),
    step('bottle-neck.png', BOTTLE_VIEW, 'translate', BOTTLE_BLOCK, SHOULDER, NECK, hold("'Bottle.f[2]'")),
    step('bottle-lip.png', BOTTLE_VIEW, 'translate', BOTTLE, hold("'Bottle.f[2]'")),
    step('tumbler-block.png', TUMBLER_VIEW, 'select', TUMBLER_BLOCK, 'select.mask.object();'),
    step('tumbler-taper.png', TUMBLER_VIEW, 'scale', TUMBLER_BLOCK, TAPER, hold(RIM.map((corner) => `'Tumbler.v[${corner}]'`).join(', '))),
    step('straw.png', TUMBLER_VIEW, 'select', TUMBLER, 'select.mask.object();'),
    step('board-block.png', BOARD_VIEW, 'translate', BOARD_BLOCK, hold("'Board.f[1]'")),
    step('board-narrow.png', BOARD_VIEW, 'scale', BOARD_BLOCK, NARROW, hold("'Board.f[1]'")),
    step('board-handle.png', BOARD_VIEW, 'translate', BOARD, hold("'Board.f[1]'")),
    step('cheese-wedge.png', CHEESE_VIEW, 'select', BOARD, CHEESE_BLOCK, WEDGE),
    step('cheese-cut.png', CHEESE_VIEW, 'select', BOARD, CHEESE_BLOCK, WEDGE, CUT),
    step('cheese-holes.png', CHEESE_VIEW, 'translate', BOARD, CHEESE),
    step('turned.png', { ...SHOT, fov: 36 }, 'select', THINGS, 'select.mask.object();'),
    step('light.png', BACK, 'select', SET, LIGHT),
    step('camera.png', BACK, 'select', SET, LIGHT, CAMERA),
    {
        kind: 'capture',
        image: 'render-view.png',
        model: 'empty',
        script: lines(SET, LIGHT, CAMERA, "workspace.open({ name: 'Rendering' });", 'render.view();'),
        view: BACK,
        window: [1280, 860],
        crop: [32, 30, 1248, 802],
        layout: 'shipped',
    },
    render('light-front.png', [640, 427], SET, light(30, 165)),
    render('light-high.png', [640, 427], SET, light(65, 112)),
    render('light-behind.png', [640, 427], SET, light(30, 60)),
    render('light-fill.png', [640, 427], SET, LIGHT, FILL),
];
