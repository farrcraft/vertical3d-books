import type { Picture } from '../scripts/lib/picture.ts';
import { BOTTLE, CHEESE, TUMBLER, lines, place, type Offset } from './workshops/still-life/pictures.ts';

/** A warm wall and floor, with a low sun from the left and a little sky to fill the shadows. */
const AFTERNOON = `Light "PxrDomeLight" "sky" "float intensity" [1.1] "color lightColor" [0.8 0.88 1]
TransformBegin
Translate -5 4.5 4.5
Rotate 131 0 1 0
Rotate 32 1 0 0
Scale 1.4 1.4 1
Light "PxrRectLight" "sun" "float intensity" [230] "color lightColor" [1 0.86 0.68]
TransformEnd
AttributeBegin
Color [0.86 0.74 0.45]
Surface "matte"
Polygon "P" [-40 0 40  40 0 40  40 0 -40  -40 0 -40]
Polygon "P" [-40 0 -5  40 0 -5  40 40 -5  -40 40 -5]
AttributeEnd`;

const paint = (faces: string, color: string): string => `transform.poly.color({ parts: ['${faces}'], color: ${color} });`;
/** Puts a thing from the still life beside the robot, at a size that suits it. */
const beside = (item: string, size: number, at: Offset, turn: Offset, scale: Offset): string =>
    place(item, at, turn, [size * scale[0], size * scale[1], size * scale[2]]);

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'cover.png',
        model: 'robot',
        // the robot among the things from the still life, which are as big as it is
        script: lines(
            BOTTLE,
            paint('Bottle.f[0:21]', '[0.02, 0.3, 0.32]'),
            beside('Bottle', 1.35, [-1.3, 0.88, -1.3], [0, 25, 0], [0.7, 1.3, 0.7]),
            TUMBLER,
            paint('Tumbler.f[0:7]', 'TRIM'),
            paint('Straw.f[0:7]', 'SHELL'),
            beside('Tumbler', 1.5, [1.35, 0.675, -0.9], [0, 0, 0], [0.7, 0.9, 0.7]),
            beside('Straw', 1.5, [1.47, 1.08, -0.9], [0, 0, -17], [0.05, 1.45, 0.05]),
            CHEESE,
            paint('Cheese.f[0:21]', '[0.9, 0.62, 0.12]'),
            beside('Cheese', 1, [0.95, 0.25, 0.75], [0, -28, 0], [1.1, 0.5, 0.75]),
            "transform.place({ items: ['ArmLeft'], translation: [0.62, 1.32, 0], rotation: [0, 180, 148] });",
        ),
        view: { eye: [0.4, 1.9, 7.2], lookAt: [0.05, 1.85, 0], fov: 34 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: { rib: AFTERNOON },
    },
];
