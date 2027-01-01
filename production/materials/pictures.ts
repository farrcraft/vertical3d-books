import type { Picture } from '../../scripts/lib/picture.ts';
import { material, wear } from './studio.ts';

const PARTS = ['Body', 'Head', 'Antenna', 'Tip', 'ArmRight', 'ArmLeft'];

/**
 * A pale green floor, a warm key light from the left and a tall light at the right. The wide, dim light behind
 * the camera is there for the metal, whose flat faces would otherwise reflect nothing but the dark.
 */
const HALL = `Light "PxrDomeLight" "sky" "float intensity" [0.25] "color lightColor" [0.6 0.9 0.75]
TransformBegin
Translate -6 8 5
Rotate 130 0 1 0
Rotate 45 1 0 0
Scale 4 4 1
Light "PxrRectLight" "key" "float intensity" [26] "color lightColor" [1 0.88 0.72]
TransformEnd
TransformBegin
Translate 6 4 0
Rotate -90 0 1 0
Rotate 25 1 0 0
Scale 2 6 1
Light "PxrRectLight" "strip" "float intensity" [7]
TransformEnd
TransformBegin
Translate 1.5 3.2 12
Rotate 187 0 1 0
Scale 7 2.5 1
Light "PxrRectLight" "front" "float intensity" [2.2]
TransformEnd
AttributeBegin
Color [0.44 0.5 0.38]
Surface "matte"
Polygon "P" [-60 0 60  60 0 60  60 0 -60  -60 0 -60]
AttributeEnd`;

/** Each robot is a group. A copy of the group has copies of its parts, numbered as the group is. The first one waves. */
const LINE = `create.group({ items: [${PARTS.map((part) => `'${part}'`).join(', ')}] });
edit.rename({ name: 'Robot' });
for (let copy = 1; copy < 5; copy++) {
    edit.duplicate({ items: ['Robot'] });
}
transform.place({ items: ['ArmLeft'], translation: [0.62, -0.02, 0], rotation: [0, 180, 148] });
const places: [string, number, number, number][] = [['Robot', 0, 1.9, 8], ['Robot.001', -1.15, 0, 16], ['Robot.002', 1.15, 0, -14], ['Robot.003', -1.95, -2.1, 14], ['Robot.004', 0.35, -2.1, -4]];
for (const [name, x, z, turn] of places) {
    edit.set({ items: [name], path: 'translation.x', value: x });
    edit.set({ items: [name], path: 'translation.z', value: z });
    edit.set({ items: [name], path: 'rotation.y', value: turn });
}`;

/** Rust over teal paint, as "Building a pattern" makes it. */
const RUST = `material.add_node({ material: 'Rust', definition: 'ND_position_vector3', name: 'Place' });
material.add_node({ material: 'Rust', definition: 'ND_multiply_vector3FA', name: 'Scale' });
material.set({ material: 'Rust', node: 'Scale', input: 'in2', value: 5 });
material.link({ material: 'Rust', from: 'Place', node: 'Scale', input: 'in1' });
material.add_node({ material: 'Rust', definition: 'ND_noise3d_float', name: 'Noise' });
material.set({ material: 'Rust', node: 'Noise', input: 'amplitude', value: 0.8 });
material.set({ material: 'Rust', node: 'Noise', input: 'pivot', value: 0.5 });
material.link({ material: 'Rust', from: 'Scale', node: 'Noise', input: 'position' });
material.add_node({ material: 'Rust', definition: 'ND_mix_color3', name: 'Mix' });
material.set({ material: 'Rust', node: 'Mix', input: 'fg', color: [0.55, 0.13, 0.03] });
material.set({ material: 'Rust', node: 'Mix', input: 'bg', color: [0.02, 0.24, 0.28] });
material.link({ material: 'Rust', from: 'Noise', node: 'Mix', input: 'mix' });
material.link({ material: 'Rust', from: 'Mix', input: 'base_color' });`;

const whole = (copy: string, name: string): string => wear(name, ...PARTS.map((part) => part + copy));

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'opener.png',
        model: 'robot',
        script: [
            LINE,
            material('Gold', { base_color: [0.95, 0.6, 0.18], base_metalness: 1, specular_roughness: 0.28 }),
            material('Lacquer', { base_color: [0.65, 0.025, 0.015], specular_roughness: 0.5, coat_weight: 1 }),
            material('Glass', { transmission_weight: 1, specular_roughness: 0, transmission_color: [0.7, 0.93, 0.9], transmission_depth: 0.8 }),
            material('Porcelain', { base_color: [0.8, 0.78, 0.72], specular_roughness: 0.08 }),
            material('Rust', { specular_roughness: 0.45 }),
            RUST,
            whole('', 'Gold'),
            whole('.001', 'Lacquer'),
            whole('.002', 'Glass'),
            whole('.003', 'Rust'),
            whole('.004', 'Porcelain'),
        ].join('\n'),
        view: { eye: [0.3, 6.2, 9.4], lookAt: [-0.1, 0.62, 0], fov: 22.5 },
        // the whole page with its bleed, at 150 pixels an inch
        size: [1238, 1538],
        set: { rib: HALL },
    },
];
