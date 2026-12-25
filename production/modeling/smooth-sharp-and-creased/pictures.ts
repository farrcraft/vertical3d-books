import type { Picture, View } from '../../../scripts/lib/picture.ts';

type Offset = readonly [number, number, number];

const SHAPE: View = { eye: [1.7, 1.45, 2.6], lookAt: [0, 0, 0], fov: 38 };
/** For a cube and a drum, which are wider than the cylinder. */
const WIDE: View = { ...SHAPE, fov: 45 };
/** Turned until the smooth cylinder's black edge is at its widest. */
const RENDERED: View = { eye: [2.02, 1.45, 2.36], lookAt: [0, 0, 0], fov: 23 };
/** Straight at one side of a cylinder, so that no side is seen edge on. */
const SHADE: View = { eye: [1.15, 0.75, 2.78], lookAt: [0, 0, 0], fov: 27 };

const lines = (...all: string[]): string => all.join('\n');
const list = (parts: readonly string[]): string => parts.map((part) => `'${part}'`).join(', ');
const on = (operation: string, ...parts: string[]): string => `transform.poly.${operation}({ parts: [${list(parts)}] });`;
const move = (offset: Offset, ...parts: string[]): string => `transform.poly.move({ parts: [${list(parts)}], offset: [${offset.join(', ')}] });`;
/** A move of nothing selects the parts. */
const select = (...parts: string[]): string => move([0, 0, 0], ...parts);
const paint = (faces: string): string => `transform.poly.color({ parts: ['${faces}'], color: ORANGE });`;
/** Making an item deselects the rest, and undo takes it away again. */
const NOTHING = 'create.poly.cube();\nedit.undo();\nselect.mask.object();';

/** A cylinder has eight sides, and this is one number for each. */
const SIDES = [0, 1, 2, 3, 4, 5, 6, 7];
const next = (side: number): number => (side + 1) % SIDES.length;
/** An offset straight out from the axis, at an angle counted in sides. */
const outward = (side: number, distance: number): Offset => {
    const angle = (side * 2 * Math.PI) / SIDES.length;
    return [Number((distance * Math.cos(angle)).toFixed(4)), 0, Number((distance * Math.sin(angle)).toFixed(4))];
};

const CYLINDER = lines('create.poly.cylinder();', paint('Cylinder.f[0:7]'));
const SMOOTH_CYLINDER = on('shade_smooth', 'Cylinder.f[0:7]');

/** The middle of an edge between two corners of the eight is this far inside the circle. */
const SHORT = 0.5 * (1 - Math.cos(Math.PI / SIDES.length));
/** The cylinder with both rims split and joined, and the new corners moved out to the circle. */
const SIXTEEN = lines(
    CYLINDER,
    on('split_edge', ...SIDES.flatMap((side) => [`Cylinder.e[${4 * side + 1}]`, `Cylinder.e[${4 * side + 3}]`])),
    ...SIDES.map((side) => on('split_face', `Cylinder.v[${16 + 2 * side}]`, `Cylinder.v[${17 + 2 * side}]`)),
    ...SIDES.map((side) => move(outward(side + 0.5, SHORT), `Cylinder.v[${16 + 2 * side}:${17 + 2 * side}]`)),
);

/** The cylinder with a ring of edges around its middle, scaled out. */
const BARREL = lines(
    CYLINDER,
    on('split_edge', ...SIDES.map((side) => `Cylinder.e[${4 * side}]`)),
    ...SIDES.map((side) => on('split_face', `Cylinder.v[${16 + side}]`, `Cylinder.v[${16 + next(side)}]`)),
    ...SIDES.map((side) => move(outward(side, 0.2), `Cylinder.v[${16 + side}]`)),
    on('shade_smooth', 'Cylinder.f[0:15]'),
);
const RING = SIDES.map((side) => `Cylinder.e[${48 + 2 * side}]`);

const CUBE = lines('create.poly.cube();', paint('Cube.f[0:5]'));
/** The cube with the edges of its top and bottom split, joined and moved out, so that it has eight sides. */
const DRUM = lines(
    CUBE,
    on('split_edge', 'Cube.e[8:11]', 'Cube.e[20:23]'),
    ...[[8, 9], [10, 11], [13, 15], [12, 14]].map(([a, b]) => on('split_face', `Cube.v[${a}]`, `Cube.v[${b}]`)),
    move([0, 0, -0.2071], 'Cube.v[8:9]'),
    move([0.2071, 0, 0], 'Cube.v[10:11]'),
    move([0, 0, 0.2071], 'Cube.v[13]', 'Cube.v[15]'),
    move([-0.2071, 0, 0], 'Cube.v[12]', 'Cube.v[14]'),
);
const WALL = ['Cube.f[0:1]', 'Cube.f[3:4]', 'Cube.f[6:9]'];

/** The cylinder's upper rim, going around. */
const RIM = [3, 2, 5, 7, 9, 11, 13, 15];

const capture = (image: string, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(...script, 'transform.select();'),
    view: SHAPE,
    window: [650, 650],
    crop: [100, 140, 450, 380],
});
const render = (image: string, ...script: string[]): Picture => ({
    kind: 'render',
    image,
    model: 'empty',
    script: lines(...script),
    view: RENDERED,
    size: [500, 422],
});

export const pictures: readonly Picture[] = [
    capture('flat.png', CYLINDER, select('Cylinder.f[0:7]')),
    capture('smooth.png', CYLINDER, SMOOTH_CYLINDER),
    capture('one-face.png', CYLINDER, on('shade_smooth', 'Cylinder.f[1]')),
    render('eight-sides.png', CYLINDER, SMOOTH_CYLINDER),
    render('sixteen-sides.png', SIXTEEN, on('shade_smooth', 'Cylinder.f[0:15]')),
    { ...capture('cube-view.png', CUBE, on('shade_smooth', 'Cube.f[0:5]'), NOTHING), view: WIDE },
    { ...render('cube-render.png', CUBE, on('shade_smooth', 'Cube.f[0:5]')), view: { ...SHAPE, fov: 29 } },
    // an edge at the back is selected, so that the ring shows the color it has when it is not
    capture('barrel.png', BARREL, select('Cylinder.e[24]')),
    capture('marked.png', BARREL, on('mark_sharp', ...RING), select('Cylinder.e[24]')),
    { ...capture('drum-smooth.png', DRUM, on('shade_smooth', 'Cube.f[0:9]'), NOTHING), view: WIDE },
    { ...capture('drum-wall.png', DRUM, on('shade_smooth', ...WALL), NOTHING), view: WIDE },
    { ...capture('creased.png', CUBE, "transform.poly.crease({ parts: ['Cube.e[8:11]'], sharpness: 5 });", select('Cube.e[0]')), view: WIDE },
    {
        kind: 'render',
        image: 'lampshade.png',
        model: 'empty',
        script: lines(CYLINDER, ...RIM.map((corner, side) => move(outward(side, -0.22), `Cylinder.v[${corner}]`)), SMOOTH_CYLINDER),
        view: SHADE,
        size: [600, 600],
    },
];
