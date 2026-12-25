import type { Picture } from '../../scripts/lib/picture.ts';

/** A pale room with a low sun from the left and a little sky. */
const MORNING = `Light "PxrDomeLight" "sky" "float intensity" [1.2] "color lightColor" [0.62 0.8 1]
TransformBegin
Translate -5 4.5 4
Rotate 129 0 1 0
Rotate 34 1 0 0
Scale 1.6 1.6 1
Light "PxrRectLight" "sun" "float intensity" [190] "color lightColor" [1 0.84 0.64]
TransformEnd
AttributeBegin
Color [0.3 0.5 0.6]
Surface "matte"
Polygon "P" [-40 0 40  40 0 40  40 0 -40  -40 0 -40]
Polygon "P" [-40 0 -5  40 0 -5  40 40 -5  -40 40 -5]
AttributeEnd`;

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'opener.png',
        model: 'robot',
        // the four primitives, with the robot among them
        script: `const CREAM: Color = [0.8, 0.72, 0.58];
create.poly.cube();
transform.poly.color({ parts: ['Cube.f[0:5]'], color: CREAM });
transform.place({ items: ['Cube'], translation: [-1.25, 0.6, -1.3], rotation: [0, 28, 0], scale: [1.2, 1.2, 1.2] });
create.poly.cone();
transform.poly.color({ parts: ['Cone.f[0:7]'], color: GLOW });
transform.place({ items: ['Cone'], translation: [1.35, 0.9, -1.6], scale: [1.3, 1.8, 1.3] });
create.poly.cube();
edit.rename({ name: 'Step' });
transform.poly.color({ parts: ['Step.f[0:5]'], color: SHELL });
transform.place({ items: ['Step'], translation: [1.05, 0.25, 0.35], rotation: [0, -20, 0], scale: [0.5, 0.5, 0.5] });
transform.place({ items: ['ArmLeft'], translation: [0.62, 1.32, 0], rotation: [0, 180, 148] });`,
        view: { eye: [0.5, 1.7, 6.4], lookAt: [0.05, 1.25, 0], fov: 31 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: { rib: MORNING },
    },
];
