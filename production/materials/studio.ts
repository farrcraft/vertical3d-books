import type { Render, View } from '../../scripts/lib/picture.ts';

/**
 * The set the chapter's renders stand in: a gray-green floor and wall, a square light up at the left and a
 * tall one at the right. White all around, as in the other chapters, would wash out a metal or a glass.
 */
export const STUDIO = `Light "PxrDomeLight" "sky" "float intensity" [0.35]
TransformBegin
Translate -3.5 4.5 3
Rotate 131 0 1 0
Rotate 42 1 0 0
Scale 2.6 2.6 1
Light "PxrRectLight" "key" "float intensity" [14]
TransformEnd
TransformBegin
Translate 4 2.4 0.5
Rotate -97 0 1 0
Rotate 14 1 0 0
Scale 0.8 3.6 1
Light "PxrRectLight" "strip" "float intensity" [8]
TransformEnd
AttributeBegin
Color [0.36 0.42 0.38]
Surface "matte"
Polygon "P" [-40 0 40  40 0 40  40 0 -4  -40 0 -4]
Polygon "P" [-40 0 -4  40 0 -4  40 30 -4  -40 30 -4]
AttributeEnd`;

/** The ball, sitting on the floor. */
export const BALL: View = { eye: [0, 2.1, 6], lookAt: [0, 0.98, 0], fov: 25 };

/** What a material's input is given: a number, a color, or a switch. */
export type Value = number | [number, number, number] | boolean;

const given = (value: Value): string => (Array.isArray(value) ? `color: [${value.join(', ')}]` : typeof value === 'boolean' ? `on: ${value}` : `value: ${value}`);

/** Makes a material and sets some of its inputs. */
export const material = (name: string, inputs: Readonly<Record<string, Value>> = {}): string =>
    [`material.create({ name: '${name}' });`, ...Object.entries(inputs).map(([input, value]) => `material.set({ material: '${name}', input: '${input}', ${given(value)} });`)].join('\n');

export const wear = (name: string, ...items: string[]): string => `material.assign({ items: [${items.map((item) => `'${item}'`).join(', ')}], material: '${name}' });`;
export const wearFaces = (name: string, ...parts: string[]): string => `material.assign_faces({ parts: [${parts.map((part) => `'${part}'`).join(', ')}], material: '${name}' });`;

/** Selects an item, by moving one of its faces by nothing. */
export const select = (item: string): string => `transform.poly.move({ parts: ['${item}.f[0]'], offset: [0, 0, 0] });\nselect.mask.object();`;

/** The ball in the studio, wearing a material called Ball. */
export const ball = (image: string, inputs: Readonly<Record<string, Value>>, ...script: string[]): Render => ({
    kind: 'render',
    image,
    model: 'ball',
    script: [material('Ball', inputs), ...script, wear('Ball', 'Ball')].join('\n'),
    view: BALL,
    size: [420, 420],
    set: { rib: STUDIO },
});

/** The robot's materials, as "A material for some of its faces" makes them. */
export const DRESSED = [
    material('Shell', { base_color: [0.02, 0.2, 0.22], specular_roughness: 0.25 }),
    wear('Shell', 'Body', 'ArmRight', 'ArmLeft'),
    material('Enamel', { base_color: [0.75, 0.72, 0.65], specular_roughness: 0.4 }),
    wear('Enamel', 'Head'),
    material('Steel', { base_color: [0.55, 0.56, 0.58], base_metalness: 1, specular_roughness: 0.3 }),
    wear('Steel', 'Antenna'),
    wearFaces('Steel', 'ArmRight.f[5:13]', 'ArmLeft.f[5:13]'),
    material('Visor', { base_color: [0.01, 0.015, 0.02], specular_roughness: 0.05 }),
    wearFaces('Visor', 'Head.f[0]'),
    wearFaces('Enamel', 'Body.f[0]'),
    material('Lamp', { base_color: [0.02, 0.02, 0.02], emission_luminance: 4, emission_color: [1, 0.4, 0.08] }),
    wear('Lamp', 'Tip'),
    wearFaces('Lamp', 'Body.f[5]'),
].join('\n');
