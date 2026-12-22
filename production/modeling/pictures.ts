import type { Picture } from '../../scripts/lib/picture.ts';

/** A dark, polished floor, a warm key light and a cool glow from the side. */
const NIGHT = `Light "PxrDomeLight" "sky" "float intensity" [0.3] "color lightColor" [0.2 0.5 0.7]
TransformBegin
Translate -2.5 4.5 3.5
Rotate 144 0 1 0
Rotate 38 1 0 0
Scale 2 2 1
Light "PxrRectLight" "key" "float intensity" [60] "color lightColor" [1 0.86 0.7]
TransformEnd
TransformBegin
Translate 4 1.6 -1.5
Rotate -70 0 1 0
Scale 1.5 3 1
Light "PxrRectLight" "glow" "float intensity" [22] "color lightColor" [0.45 0.75 1]
TransformEnd
AttributeBegin
Color [0.03 0.045 0.055]
Surface "plastic" "Ks" [0.7] "roughness" [0.12]
Polygon "P" [-40 0 40  40 0 40  40 0 -40  -40 0 -40]
AttributeEnd`;

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'opener.png',
        model: 'robot',
        script: `transform.place({ items: ['ArmLeft'], translation: [0.62, 1.32, 0], rotation: [0, 180, 148] });`,
        view: { eye: [1.7, 1.25, 5], lookAt: [0.1, 1.35, 0], fov: 29 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: { rib: NIGHT },
    },
];
