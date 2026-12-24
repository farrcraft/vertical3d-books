import type { Picture, View } from '../../../scripts/lib/picture.ts';

type Offset = [number, number, number];

/** A cube, with room above it for what comes out of the top. */
const CUBE: View = { eye: [1.8, 1.9, 2.7], lookAt: [0, 0.15, 0], fov: 62 };
/** The front of a cube whose face is split into two. */
const FRONT: View = { eye: [1.5, 1.05, 2.7], lookAt: [0, -0.02, 0.1], fov: 54 };
const LONG: View = { eye: [1.1, 2.5, 2.7], lookAt: [0, 0, 0], fov: 55 };
const PLANTER: View = { eye: [1.6, 2, 2.5], lookAt: [0, -0.05, 0], fov: 30 };
const WHOLE: View = { eye: [1.9, 1.7, 4.2], lookAt: [0, 1.27, 0], fov: 29 };

const window: [number, number] = [900, 900];

const move = (part: string, offset: Offset): string => `transform.poly.move({ parts: ['${part}'], offset: [${offset.join(', ')}] });`;
const lines = (...all: string[]): string => all.join('\n');

const START = lines('create.poly.cube();', "transform.poly.color({ parts: ['Cube.f[0:5]'], color: ORANGE });");
const EXTRUDE = "transform.poly.extrude_face({ parts: ['Cube.f[2]'] });";
const INSET = "transform.poly.inset_face({ parts: ['Cube.f[2]'] });";
/** A move of nothing selects the face, which is what the handles sit on. */
const SELECT = move('Cube.f[2]', [0, 0, 0]);

/** Slides the corners of the top face, numbered from first, toward its center by x and z. */
const shrink = (first: number, x: number, z: number): string =>
    lines(
        move(`Cube.v[${first}]`, [x, 0, -z]),
        move(`Cube.v[${first + 1}]`, [x, 0, z]),
        move(`Cube.v[${first + 2}]`, [-x, 0, z]),
        move(`Cube.v[${first + 3}]`, [-x, 0, -z]),
    );

const cube = (image: string, tool: 'translate' | 'scale', ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(START, ...script, SELECT, `transform.${tool}();`),
    view: CUBE,
    window,
    crop: [200, 190, 500, 480],
});

/** The front face split into an upper and a lower half, faces 0 and 6. The cube faces -z, so it is turned around. */
const SPLIT = lines(
    START,
    "transform.poly.split_edge({ parts: ['Cube.e[0]', 'Cube.e[2]'] });",
    "transform.poly.split_face({ parts: ['Cube.v[8:9]'] });",
    "transform.place({ items: ['Cube'], rotation: [0, 180, 0] });",
);
const both = (operation: string): string => `transform.poly.${operation}({ parts: ['Cube.f[0]', 'Cube.f[6]'] });`;
const pushed = (z: number): string => `transform.poly.move({ parts: ['Cube.f[0]', 'Cube.f[6]'], offset: [0, 0, ${z}] });`;

const front = (image: string, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(SPLIT, ...script, 'transform.translate();'),
    view: FRONT,
    window,
    crop: [170, 260, 560, 450],
});

/** A box three times as long as it is deep. */
const BOX = lines(
    START,
    move('Cube.f[1]', [0.7, 0, 0]),
    move('Cube.f[3]', [-0.7, 0, 0]),
    move('Cube.f[0]', [0, 0, 0.1]),
    move('Cube.f[4]', [0, 0, -0.1]),
    move('Cube.f[2]', [0, -0.25, 0]),
    move('Cube.f[5]', [0, 0.25, 0]),
    INSET,
);
const long = (image: string, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(BOX, ...script, SELECT, 'transform.scale();'),
    view: LONG,
    window,
    crop: [130, 220, 640, 460],
});

export const pictures: readonly Picture[] = [
    cube('start.png', 'translate'),
    cube('stretched.png', 'translate', move('Cube.f[2]', [0, 0.45, 0])),
    cube('extruded.png', 'translate', EXTRUDE, move('Cube.f[2]', [0, 0.45, 0])),
    // the copies an extrude or an inset makes of the top's corners are 8 to 11
    cube('tapered.png', 'scale', EXTRUDE, move('Cube.f[2]', [0, 0.45, 0]), shrink(8, 0.2, 0.2)),
    cube('inset.png', 'translate', INSET),
    cube('inset-small.png', 'scale', INSET, shrink(8, 0.15, 0.15)),
    cube('raised.png', 'translate', INSET, EXTRUDE, move('Cube.f[2]', [0, 0.3, 0])),
    cube('sunk.png', 'translate', INSET, EXTRUDE, move('Cube.f[2]', [0, -0.3, 0])),
    { kind: 'render', image: 'robot.png', model: 'robot', script: '', view: WHOLE, size: [1200, 900] },
    front('both-extruded.png', both('extrude_face'), pushed(-0.25)),
    front('both-inset.png', both('inset_face'), both('extrude_face'), pushed(0.12)),
    front(
        'both-bordered.png',
        both('extrude_face'),
        // what scaling the two faces together to three quarters does to their six corners
        move('Cube.v[10]', [-0.125, 0, 0]),
        move('Cube.v[11]', [-0.125, -0.125, 0]),
        move('Cube.v[12]', [0.125, -0.125, 0]),
        move('Cube.v[13]', [0.125, 0, 0]),
        move('Cube.v[14]', [0.125, 0.125, 0]),
        move('Cube.v[15]', [-0.125, 0.125, 0]),
        both('extrude_face'),
        pushed(0.12),
    ),
    long('long-uneven.png'),
    long('long-even.png', shrink(8, -0.2, 0)),
    {
        kind: 'render',
        image: 'planter.png',
        model: 'empty',
        script: lines(START, INSET, EXTRUDE, move('Cube.f[2]', [0, -0.7, 0])),
        view: PLANTER,
        size: [900, 900],
    },
];
