import type { Picture, View } from '../../../scripts/lib/picture.ts';

type Offset = [number, number, number];

/** A cube, with room above it for a roof. */
const CUBE: View = { eye: [1.8, 1.9, 2.7], lookAt: [0, 0.15, 0], fov: 62 };
/** Across the top of the cube, where a roof with no ridge sags. */
const ROOF: View = { eye: [2.5, 2.15, 1.75], lookAt: [0, 0.15, 0], fov: 62 };
const HEAD: View = { eye: [0.95, 2.35, 2.1], lookAt: [0, 1.8, 0], fov: 40 };
const POST: View = { eye: [2.2, 1.9, 3.6], lookAt: [0, 0.55, 0], fov: 33 };

const window: [number, number] = [900, 900];

const lines = (...all: string[]): string => all.join('\n');
const on = (operation: string, ...parts: string[]): string => `transform.poly.${operation}({ parts: [${parts.map((part) => `'Cube.${part}'`).join(', ')}] });`;
const move = (offset: Offset, ...parts: string[]): string =>
    `transform.poly.move({ parts: [${parts.map((part) => `'Cube.${part}'`).join(', ')}], offset: [${offset.join(', ')}] });`;
/** A move of nothing selects the parts, which is where the handles sit. */
const select = (...parts: string[]): string => move([0, 0, 0], ...parts);

const START = lines('create.poly.cube();', "transform.poly.color({ parts: ['Cube.f[0:5]'], color: ORANGE });");

const cube = (image: string, tool: 'select' | 'translate' | 'scale', ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(START, ...script, `transform.${tool}();`),
    view: CUBE,
    window,
    crop: [200, 190, 500, 480],
});

// The cube's corners are 0 to 3 around the back, then 4 to 7. The front of the top runs from 5 to 6.
const TOP_EDGES = ['e[9]', 'e[11]'];
/** The new vertices at the middle of the top's back and front edges. */
const RIDGE = ['v[8]', 'v[9]'];
const SPLIT = on('split_edge', ...TOP_EDGES);
const JOIN = on('split_face', ...RIDGE);

/** The same, without the room above. */
const low = (...entry: Parameters<typeof cube>): Picture => ({ ...cube(...entry), crop: [200, 290, 500, 380] }) as Picture;

/** The four upright edges, whose new vertices are 8 to 11, going around. */
const UPRIGHTS = on('split_edge', 'e[0]', 'e[2]', 'e[6]', 'e[12]');
const BELT = lines(on('split_face', 'v[8]', 'v[9]'), on('split_face', 'v[9]', 'v[10]'), on('split_face', 'v[10]', 'v[11]'), on('split_face', 'v[11]', 'v[8]'));

export const pictures: readonly Picture[] = [
    cube('edges.png', 'translate', select(...TOP_EDGES)),
    cube('split.png', 'select', SPLIT, select(...RIDGE)),
    cube('joined.png', 'select', SPLIT, JOIN),
    cube('raised.png', 'translate', SPLIT, JOIN, move([0, 0.4, 0], ...RIDGE)),
    { ...cube('unjoined.png', 'select', SPLIT, move([0, 0.4, 0], ...RIDGE)), view: ROOF },
    cube('slid.png', 'translate', SPLIT, JOIN, move([0.25, 0, 0], ...RIDGE)),
    cube('lopsided.png', 'translate', SPLIT, JOIN, move([0.25, 0.4, 0], ...RIDGE)),
    {
        kind: 'capture',
        image: 'head.png',
        model: 'robot',
        script: "transform.poly.move({ parts: ['Head.v[8:9]'], offset: [0, 0, 0] });\ntransform.select();",
        view: HEAD,
        window,
        crop: [100, 200, 700, 500],
    },
    low('two.png', 'select', select('v[5]', 'v[6]')),
    low('two-merged.png', 'select', on('merge_vertices', 'v[5]', 'v[6]')),
    low('four-merged.png', 'select', on('merge_vertices', 'v[2]', 'v[3]', 'v[5]', 'v[6]')),
    low('across.png', 'select', select('v[3]', 'v[5]')),
    low('belt-split.png', 'select', UPRIGHTS, select('v[8:11]')),
    low('belt-first.png', 'select', UPRIGHTS, on('split_face', 'v[10]', 'v[11]')),
    low('belt-joined.png', 'select', UPRIGHTS, BELT, select('v[8:11]')),
    low(
        'belt-scaled.png',
        'scale',
        UPRIGHTS,
        BELT,
        move([-0.2, 0, -0.2], 'v[8]'),
        move([0.2, 0, -0.2], 'v[9]'),
        move([0.2, 0, 0.2], 'v[10]'),
        move([-0.2, 0, 0.2], 'v[11]'),
        select('v[8:11]'),
    ),
    {
        kind: 'render',
        image: 'obelisk.png',
        model: 'empty',
        script: lines(
            START,
            move([0, 1, 0], 'f[2]'),
            on('extrude_face', 'f[2]'),
            move([0, 0.45, 0], 'f[2]'),
            on('merge_vertices', 'v[8:11]'),
        ),
        view: POST,
        size: [700, 1000],
    },
];
