import type { Area, Picture, View } from '../../../scripts/lib/picture.ts';

type Triple = [number, number, number];

const ROBOT: View = { eye: [1.9, 2.2, 4.6], lookAt: [0, 1.2, 0], fov: 45 };
const WIDE: View = { eye: [2.2, 2.8, 6.4], lookAt: [0.75, 1.1, 0], fov: 45 };
const PILLARS: View = { eye: [2.2, 3.4, 6.2], lookAt: [0, 1.1, 0], fov: 43 };

const window: [number, number] = [900, 900];

/** One view, with the outliner beside it. */
const BESIDE: Area = {
    split: 'horizontal',
    children: [{ share: 3, editors: [{ kind: 'viewport', camera: 'Perspective' }] }, { editors: [{ kind: 'outliner' }] }],
};

const lines = (...all: string[]): string => all.join('\n');
const place = (item: string, translation: Triple, rotation: Triple = [0, 0, 0]): string =>
    `transform.place({ items: ['${item}'], translation: [${translation.join(', ')}], rotation: [${rotation.join(', ')}] });`;

/** The mask goes back to Object, so that the handles sit on the group. */
const GROUP = lines("create.group({ items: ['Body', 'Head', 'Antenna', 'Tip', 'ArmRight', 'ArmLeft'] });", "edit.rename({ name: 'Robot' });", 'select.mask.object();');
/** A move of nothing selects the body. */
const BODY = lines("transform.poly.move({ parts: ['Body.f[0]'], offset: [0, 0, 0] });", 'select.mask.object();');
/** The group's origin, at the average of its items'. */
const MIDDLE = 1.518;

const robot = (image: string, tool: 'select' | 'translate' | 'rotate', view: View, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: lines(...script, `transform.${tool}();`),
    view,
    window,
    crop: [170, 120, 600, 660],
});

/** The outliner alone, cut from the right of the window. */
const outliner = (image: string, model: string, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model,
    script: lines(...script),
    view: ROBOT,
    window: [1000, 700],
    crop: [762, 34, 234, 288],
    layout: BESIDE,
});

/** The file that ships with the program, found from the project's directory. */
const IMPORT = "project.import_scene({ file: '../../../../stage/data/vertical3d/scripts/examples/pillars.glb' });";

/** Widens the top of the left pillar. Its corners there are the even vertices, but for 1 in place of 0. */
const FLARE = lines(
    ...[1, 2, 4, 6, 8, 10, 12, 14].map((vertex, corner) => {
        const angle = (corner * Math.PI) / 4;
        return `transform.poly.move({ parts: ['LeftPillar.v[${vertex}]'], offset: [${(0.35 * Math.sin(angle)).toFixed(3)}, 0, ${(-0.35 * Math.cos(angle)).toFixed(3)}] });`;
    }),
    "transform.poly.move({ parts: ['LeftPillar.v[1:2]', 'LeftPillar.v[4]', 'LeftPillar.v[6]', 'LeftPillar.v[8]', 'LeftPillar.v[10]', 'LeftPillar.v[12]', 'LeftPillar.v[14]'], offset: [0, 0, 0] });",
    'transform.scale();',
);

const pillars = (image: string, ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: lines(IMPORT, ...script),
    view: PILLARS,
    window: [1000, 700],
    crop: [70, 150, 600, 420],
    layout: BESIDE,
});

/** The head leans 20 degrees to its right about its own origin. */
const LEAN = place('Head', [0, 1.775, 0], [0, 180, 20]);
const leaned = (reach: number): Triple => [-reach * Math.sin(Math.PI / 9), 1.775 + reach * Math.cos(Math.PI / 9), 0];
const head = (image: string, ...script: string[]): Picture => ({
    kind: 'render',
    image,
    model: 'robot',
    script: lines(...script),
    view: { eye: [0.9, 2.1, 4.2], lookAt: [0, 1.72, 0], fov: 21 },
    size: [600, 600],
});

export const pictures: readonly Picture[] = [
    outliner('unnamed.png', 'empty', ...Array.from({ length: 5 }, () => 'create.poly.cube();'), 'create.poly.cylinder();'),
    outliner('named.png', 'robot', GROUP),
    robot('body-alone.png', 'translate', ROBOT, BODY, place('Body', [0.75, 1, 0], [0, 180, 0])),
    robot('group.png', 'translate', ROBOT, GROUP),
    robot('group-turned.png', 'rotate', ROBOT, GROUP, place('Robot', [0, MIDDLE, 0], [0, 0, 25])),
    robot('group-copy.png', 'translate', WIDE, GROUP, 'edit.duplicate();', place('Robot.001', [1.6, MIDDLE, 0])),
    head('head-alone.png', LEAN),
    head('head-parent.png', LEAN, place('Antenna', leaned(0.275), [0, 0, 20]), place('Tip', leaned(0.405), [0, 0, 20])),
    { ...outliner('shared.png', 'empty', IMPORT), window: [1200, 700], crop: [912, 34, 284, 172] } as Picture,
    pillars('pillars.png'),
    pillars('pillars-both.png', FLARE),
    pillars('pillars-one.png', "edit.make_unique({ items: ['LeftPillar'] });", FLARE),
    robot('hidden.png', 'select', ROBOT, GROUP, "edit.hide({ items: ['Body'] });"),
    robot('isolated.png', 'select', ROBOT, GROUP, "edit.isolate({ items: ['Head'] });"),
];
