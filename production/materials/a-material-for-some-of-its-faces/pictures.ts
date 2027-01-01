import type { Capture, Picture, View } from '../../../scripts/lib/picture.ts';
import { DRESSED, material, select, STUDIO, wear, wearFaces } from '../studio.ts';

const HEAD: View = { eye: [1.1, 2.2, 2.6], lookAt: [0, 1.78, 0], fov: 24 };
const window: [number, number] = [1280, 760];

const shading = (image: string, crop: Capture['crop'], ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'robot',
    script: ["workspace.open({ name: 'Shading' });", ...script].join('\n'),
    view: HEAD,
    window,
    crop,
    layout: 'shipped',
});
const pillars = (image: string, ...script: string[]): Picture => ({
    kind: 'render',
    image,
    model: 'empty',
    script: ["project.import_scene({ file: '../../stage/data/vertical3d/scripts/examples/pillars.glb' });", ...script].join('\n'),
    view: { eye: [2.5, 2.6, 7], lookAt: [0, 1, 0], fov: 30 },
    size: [600, 450],
    set: { rib: STUDIO },
});
const block = (image: string, ...script: string[]): Picture => ({
    kind: 'render',
    image,
    model: 'empty',
    script: ['create.poly.cube();', "edit.rename({ name: 'Block' });", "transform.place({ items: ['Block'], translation: [0, 0.5, 0], rotation: [0, 30, 0] });",
        material('Paint', { base_color: [0.75, 0.72, 0.65] }), wear('Paint', 'Block'), material('Red', { base_color: [0.6, 0.03, 0.02] }), ...script].join('\n'),
    view: { eye: [0, 2.6, 4.6], lookAt: [0, 0.62, 0], fov: 25 },
    size: [450, 450],
    set: { rib: STUDIO },
});

const ENAMEL = [material('Enamel', { base_color: [0.75, 0.72, 0.65] }), wear('Enamel', 'Head')].join('\n');
const VISOR = material('Visor', { base_color: [0.01, 0.015, 0.02], specular_roughness: 0.05 });
const INSET = "transform.poly.inset_face({ parts: ['Block.f[2]'] });";
const PULL = "transform.poly.extrude_face({ parts: ['Block.f[2]'] });\ntransform.poly.move({ parts: ['Block.f[2]'], offset: [0, 0.3, 0] });";

export const pictures: readonly Picture[] = [
    {
        kind: 'render',
        image: 'dressed.png',
        model: 'robot',
        script: DRESSED,
        view: { eye: [2, 1.55, 5], lookAt: [0.05, 1.12, 0], fov: 27 },
        size: [1100, 1160],
        set: { rib: STUDIO },
    },
    shading('head.png', [95, 76, 340, 290], ENAMEL, select('Head')),
    // only the visor's faces wear anything yet, so that its material is the one chosen
    shading('faces.png', [968, 62, 308, 150], VISOR, wearFaces('Visor', 'Head.f[0]'), "transform.poly.move({ parts: ['Head.f[0]'], offset: [0, 0, 0] });"),
    shading('visor.png', [95, 76, 340, 290], ENAMEL, VISOR, wearFaces('Visor', 'Head.f[0]'), select('Head')),
    shading('slots.png', [968, 296, 308, 200], ENAMEL, VISOR, wearFaces('Visor', 'Head.f[0]'), select('Head')),
    block('block.png', wearFaces('Red', 'Block.f[2]')),
    block('block-pulled.png', wearFaces('Red', 'Block.f[2]'), INSET, PULL),
    block('block-late.png', INSET, PULL, wearFaces('Red', 'Block.f[2]')),
    pillars('pillars.png', material('Red', { base_color: [0.6, 0.03, 0.02] }), material('Gold', { base_color: [0.9, 0.55, 0.15], base_metalness: 1, specular_roughness: 0.3 }), wear('Red', 'LeftPillar'), wear('Gold', 'RightPillar')),
];
