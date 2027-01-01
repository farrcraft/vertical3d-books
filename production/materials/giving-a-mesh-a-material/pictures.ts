import type { Capture, Picture, View } from '../../../scripts/lib/picture.ts';
import { ball, material, select, wear } from '../studio.ts';

const ROBOT: View = { eye: [1.7, 1.9, 4.4], lookAt: [0, 1.15, 0], fov: 38 };
const SUN = `create.light.distant({ translation: [-3, 3.5, 5], rotation: [25, 150, 0] });
edit.set({ path: 'emission.intensity', value: 3 });`;
const SHADING = "workspace.open({ name: 'Shading' });";
const SHELL = material('Shell', { base_color: [0.02, 0.2, 0.22] });

const window: [number, number] = [1280, 760];
const shading = (image: string, crop: Capture['crop'], ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: [SHADING, SUN, ...script].join('\n'),
    view: ROBOT,
    window,
    crop,
    layout: 'shipped',
});

const RED: [number, number, number] = [0.7, 0.06, 0.03];
const GOLD: [number, number, number] = [0.9, 0.55, 0.15];
const plain = (image: string, roughness: number): Picture => ball(image, { base_color: RED, specular_roughness: roughness });
const metal = (image: string, roughness: number): Picture => ball(image, { base_color: GOLD, base_metalness: 1, specular_roughness: roughness });

export const pictures: readonly Picture[] = [
    shading('workspace.png', [32, 30, 1248, 540], SHELL, wear('Shell', 'Body'), select('Body')),
    // the smooth view, and the materials panel with the new material chosen, as New leaves it
    shading('select.png', [95, 92, 340, 262], select('Body')),
    shading('new.png', [968, 62, 308, 150], material('Shell'), wear('Shell', 'Body'), select('Body')),
    shading('assigned.png', [95, 92, 340, 262], SHELL, wear('Shell', 'Body'), select('Body')),
    plain('plain-shiny.png', 0.05),
    plain('plain-middle.png', 0.3),
    plain('plain-dull.png', 0.7),
    metal('metal-shiny.png', 0.05),
    metal('metal-middle.png', 0.3),
    metal('metal-dull.png', 0.7),
    ball('glass.png', { transmission_weight: 1, specular_roughness: 0 }),
    ball('coat.png', { base_color: RED, specular_roughness: 0.6, coat_weight: 1 }),
    ball('fuzz.png', { base_color: [0.1, 0.03, 0.18], specular_roughness: 0.8, fuzz_weight: 1, fuzz_color: [0.8, 0.6, 0.95] }),
    ball('glow.png', { base_color: [0.02, 0.02, 0.02], emission_luminance: 1, emission_color: [1, 0.35, 0.08] }),
];
