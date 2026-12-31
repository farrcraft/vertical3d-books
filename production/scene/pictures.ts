import type { Picture } from '../../scripts/lib/picture.ts';

/** A pale violet floor and wall, a warm key light from the left and a dim violet sky. */
const HALL = `Light "PxrDomeLight" "sky" "float intensity" [0.5] "color lightColor" [0.5 0.42 0.85]
TransformBegin
Translate -6 8 6
Rotate 135 0 1 0
Rotate 42 1 0 0
Scale 4 4 1
Light "PxrRectLight" "key" "float intensity" [55] "color lightColor" [1 0.85 0.68]
TransformEnd
AttributeBegin
Color [0.2 0.15 0.33]
Surface "matte"
Polygon "P" [-60 0 60  60 0 60  60 0 -60  -60 0 -60]
AttributeEnd`;

/** The robot as one group, and twenty-nine copies of it standing in rows. One of them waves. */
const CROWD = `create.group({ items: ['Body', 'Head', 'Antenna', 'Tip', 'ArmRight', 'ArmLeft'] });
edit.rename({ name: 'Robot' });
const names = ['Robot'];
for (let copy = 1; copy < 30; copy++) {
    edit.duplicate({ items: ['Robot'] });
    const name = \`Robot.\${String(copy).padStart(3, '0')}\`;
    names.push(name);
}
names.forEach((name, place) => {
    const row = Math.floor(place / 5);
    const column = place % 5;
    edit.set({ items: [name], path: 'translation.x', value: (column - 2) * 1.75 + (row % 2) * 0.85 });
    edit.set({ items: [name], path: 'translation.z', value: -row * 2 });
});
transform.place({ items: ['ArmLeft.002'], translation: [0.62, -0.02, 0], rotation: [0, 180, 148] });`;

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'opener.png',
        model: 'robot',
        script: CROWD,
        view: { eye: [0.4, 6.4, 8.2], lookAt: [0.3, 0.7, -2.7], fov: 27 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: { rib: HALL },
    },
];
