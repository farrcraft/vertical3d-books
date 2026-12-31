import type { Area, Capture, Picture, View } from '../../../scripts/lib/picture.ts';

type Triple = [number, number, number];

/** Down on a new curve, which lies flat on the grid. */
const CURVE: View = { eye: [0, 3.4, 3.2], lookAt: [0, 0, 0.05], fov: 45 };
/** The robot at the left, and the socket its cable runs to at the right. */
const CABLE: View = { eye: [2.6, 2.3, 5.6], lookAt: [1.15, 0.98, 0], fov: 29 };

const window: [number, number] = [900, 900];

const lines = (...all: string[]): string => all.join('\n');
const move = (offset: Triple, part: string): string => `transform.poly.move({ parts: ['${part}'], offset: [${offset.join(', ')}] });`;

const curve = (image: string, type: 'bezier' | 'nurbs' | 'catmull_rom' | 'poly', mask: 'vertex' | 'handle', ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(`create.curve.${type}();`, "edit.rename({ name: 'Curve' });", ...script, `select.mask.${mask}();`),
    view: CURVE,
    window,
    crop: [40, 250, 850, 520],
});

/** A new curve's four points, and where the cable has them. */
const NEW: readonly Triple[] = [[-1.5, 0, 0], [-0.5, 0, 1], [0.5, 0, -1], [1.5, 0, 0]];
const FLAT: readonly Triple[] = [[0, 0, -0.3], [0.8, 0, -0.9], [1.5, 0, 0.7], [2.45, 0, 0]];
const LAID: readonly Triple[] = [[0, 0.8, -0.3], [0.8, 0.03, -0.9], [1.5, 0.03, 0.7], [2.45, 0.2, 0]];

/** Moves the points of a cable that is to be scaled up afterwards, which scales its width too. */
const lay = (points: readonly Triple[], scale = 1): string =>
    lines(...points.map((to, index) => move(to.map((value, axis) => value / scale - (NEW[index]?.[axis] ?? 0)) as Triple, `Cable.v[${index}]`)));

const SOCKET = lines(
    'create.poly.cube();',
    "edit.rename({ name: 'Socket' });",
    "transform.poly.color({ parts: ['Socket.f[0:5]'], color: [0.03, 0.035, 0.045] });",
    "transform.place({ items: ['Socket'], translation: [2.6, 0.2, 0], scale: [0.35, 0.4, 0.35] });",
);
const NEW_CABLE = lines(SOCKET, 'create.curve.bezier();', "edit.rename({ name: 'Cable' });");

/**
 * No command ticks Ribbons, but a curve that comes in from a USD file has it on. So the cable goes out and
 * comes back, at the default width of 0.02. The scale makes it wider, as typing a larger width would.
 */
const ribbons = (scale: number): string =>
    lines(
        'create.curve.bezier();',
        "edit.rename({ name: 'Cable' });",
        lay(LAID, scale),
        "project.export_scene({ file: 'cable.usda' });",
        "edit.remove({ items: ['Cable'] });",
        "project.import_scene({ file: 'cable.usda' });",
        `transform.place({ items: ['Cable'], scale: [${scale}, ${scale}, ${scale}] });`,
    );

const TOP: Area = { editors: [{ kind: 'viewport', camera: 'Top' }] };
const step = (image: string, crop: Capture['crop'], view: Partial<Capture>, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: lines(NEW_CABLE, ...script),
    view: { ...CABLE, lookAt: [1.15, 0.95, 0], fov: 40 },
    window,
    crop,
    ...view,
});

const render = (image: string, ...script: string[]): Picture => ({
    kind: 'render',
    image,
    model: 'robot',
    script: lines(SOCKET, ...script),
    view: CABLE,
    size: [1000, 760],
});

export const pictures: readonly Picture[] = [
    curve('poly.png', 'poly', 'vertex'),
    curve('catmull-rom.png', 'catmull_rom', 'vertex'),
    curve('nurbs.png', 'nurbs', 'vertex'),
    curve('bezier.png', 'bezier', 'vertex'),
    curve('point.png', 'bezier', 'vertex', move([0, 0, -0.9], 'Curve.v[1]'), 'transform.translate();'),
    curve('handle.png', 'bezier', 'handle', move([-0.25, 0, 0.45], 'Curve.h[3]'), 'transform.translate();'),
    step('new.png', [40, 170, 850, 640], {}, 'transform.translate();'),
    step('top.png', [40, 170, 850, 640], { layout: TOP, cameras: { Top: { eye: [1.2, 10, 0], lookat: [1.2, 0, 0], zoom: 2 } } }, lay(FLAT), 'transform.translate();'),
    step('lifted.png', [40, 170, 850, 640], {}, lay(LAID), 'transform.translate();'),
    {
        kind: 'capture',
        image: 'ribbons.png',
        model: 'empty',
        script: "create.curve.bezier();\nedit.rename({ name: 'Cable' });\nproject.export_scene({ file: 'cable.usda' });\nedit.remove();\nproject.import_scene({ file: 'cable.usda' });",
        view: CURVE,
        window: [1000, 700],
        crop: [762, 309, 234, 119],
        layout: { split: 'horizontal', children: [{ share: 3, editors: [{ kind: 'viewport', camera: 'Perspective' }] }, { editors: [{ kind: 'properties' }] }] },
    },
    render('off.png', NEW_CABLE.replace(SOCKET, ''), lay(LAID)),
    render('thin.png', ribbons(1)),
    render('wide.png', ribbons(3)),
];
