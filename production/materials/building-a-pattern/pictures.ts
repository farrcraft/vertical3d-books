import type { Capture, Picture, Render } from '../../../scripts/lib/picture.ts';
import { ball, material, select, STUDIO } from '../studio.ts';

const CUBE = "create.poly.cube();\nedit.rename({ name: 'Crate' });\ntransform.place({ items: ['Crate'], translation: [0, 0.5, 0], rotation: [0, 30, 0] });";
const WEAR = "material.assign({ items: ['Crate'], material: 'Tiles' });";
const add = (name: string, definition: string, to: string): string => `material.add_node({ material: '${to}', definition: 'ND_${definition}', name: '${name}' });`;
const link = (from: string, input: string, on: string): string => `material.link({ material: '${on}', from: '${from}', input: '${input}' });`;

const NEW = [CUBE, material('Tiles'), add('Squares', 'checkerboard_color3', 'Tiles')].join('\n');
const LINKED = link('Squares', 'base_color', 'Tiles');
const COLORS = "material.set({ material: 'Tiles', node: 'Squares', input: 'color1', color: [0.02, 0.2, 0.22] });\nmaterial.set({ material: 'Tiles', node: 'Squares', input: 'color2', color: [0.8, 0.75, 0.65] });";
const tiling = (u: number, v: number): string => `material.set({ material: 'Tiles', node: 'Squares', input: 'uvtiling', vector: [${u}, ${v}] });`;

const crate = (image: string, ...script: string[]): Render => ({
    kind: 'render',
    image,
    model: 'empty',
    script: [NEW, LINKED, ...script, WEAR].join('\n'),
    view: { eye: [0, 2.3, 4.6], lookAt: [0, 0.5, 0], fov: 21 },
    size: [500, 500],
    set: { rib: STUDIO },
});
const GRAPH: Capture['layout'] = { split: 'horizontal', children: [{ share: 9, editors: [{ kind: 'patterns' }] }, { editors: [{ kind: 'material' }] }] };
/** The pattern graph by itself. The material editor beside it is what chooses the material, and is cropped away. */
const graph = (image: string, window: [number, number], crop: Capture['crop'], ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: [CUBE, ...script, WEAR, select('Crate')].join('\n'),
    view: { eye: [2.4, 2.2, 4], lookAt: [0, 0.5, 0], fov: 30 },
    window,
    crop,
    layout: GRAPH,
});
const at = (node: string, x: number, y: number): string => `material.move_node({ material: 'Tiles', node: '${node}', position: [${x}, ${y}] });`;
const SURFACE = "material.move_node({ material: 'Tiles', terminal: 'surface', position: [0, 0] });";

const set = (on: string, node: string, input: string, value: string): string => `material.set({ material: '${on}', node: '${node}', input: '${input}', ${value} });`;
const into = (on: string, from: string, node: string, input: string): string => `material.link({ material: '${on}', from: '${from}', node: '${node}', input: '${input}' });`;
/** Noise from about 0 to 1, or about another middle. Its own values are about 0, and seldom come near 1. */
const noise = (on: string, amplitude = 0.8, pivot = 0.5): string => [add('Noise', 'noise3d_float', on), set(on, 'Noise', 'amplitude', `value: ${amplitude}`), set(on, 'Noise', 'pivot', `value: ${pivot}`)].join('\n');
const mixed = (on: string): string =>
    [noise(on), add('Mix', 'mix_color3', on), set(on, 'Mix', 'fg', 'color: [0.55, 0.13, 0.03]'), set(on, 'Mix', 'bg', 'color: [0.02, 0.2, 0.22]'), into(on, 'Noise', 'Mix', 'mix'), link('Mix', 'base_color', on)].join('\n');
/** Four times as many blobs along each axis. */
const smaller = (on: string): string => [add('Place', 'position_vector3', on), add('Scale', 'multiply_vector3FA', on), set(on, 'Scale', 'in2', 'value: 4'), into(on, 'Place', 'Scale', 'in1'), into(on, 'Scale', 'Noise', 'position')].join('\n');

export const pictures: readonly Picture[] = [
    graph('linked.png', [1000, 560], [40, 92, 468, 196], material('Tiles'), add('Squares', 'checkerboard_color3', 'Tiles'), LINKED, SURFACE, at('Squares', -1.1, 0.2)),
    crate('new.png'),
    crate('colors.png', COLORS),
    crate('tiled.png', COLORS, tiling(16, 16)),
    ball('raw.png', { specular_roughness: 0.3 }, add('Noise', 'noise3d_color3', 'Ball'), link('Noise', 'base_color', 'Ball')),
    ball('mixed.png', { specular_roughness: 0.3 }, mixed('Ball')),
    ball('smaller.png', { specular_roughness: 0.3 }, mixed('Ball'), smaller('Ball')),
    ball('worn.png', { base_color: [0.9, 0.55, 0.15], base_metalness: 1 }, noise('Ball', 0.5, 0.4), smaller('Ball'), link('Noise', 'specular_roughness', 'Ball')),
    graph('chain.png', [1600, 560], [40, 92, 1008, 176], material('Tiles'), mixed('Tiles'), smaller('Tiles'), SURFACE, at('Mix', -1, 0.1), at('Noise', -2, 0.3), at('Scale', -3, 0.4), at('Place', -4, 0.4)),
];
