import type { Capture, Picture, View } from '../../../scripts/lib/picture.ts';
import { material, select, STUDIO } from '../studio.ts';

/** The release's files, from the project of a render and from the one a capture starts with. */
const FROM_RENDER = '../../stage/data';
const FROM_CAPTURE = '../../../../stage/data';
const SET = 'vertical3d/scripts/examples/robot';
const ROBOT = (data: string): string => `project.import_scene({ file: '${data}/diorama/models/robot.glb' });`;

const WHOLE: View = { eye: [2, 1.75, 5], lookAt: [0.03, 1.02, 0], fov: 25 };
/** Close on the chest, so that the smooth arms, whose outer edges render dark without a normal map, are left out. */
const CHEST: View = { eye: [1.1, 1.5, 3.4], lookAt: [0.06, 0.92, 0], fov: 17 };

/** The images of the set, by the input each one feeds. */
const texture = (data: string, input: string, more = ''): string => `material.set_texture({ material: 'Skin', input: '${input}', file: '${data}/${SET}/Robot_${input}.png'${more} });`;
const WEAR = "material.assign({ items: ['Body', 'ArmLeft', 'ArmRight'], material: 'Skin' });";

const render = (image: string, view: View, size: [number, number], ...script: string[]): Picture => ({ kind: 'render', image, model: 'empty', script: [ROBOT(FROM_RENDER), ...script].join('\n'), view, size, set: { rib: STUDIO } });
const built = (image: string, ...inputs: string[]): Picture => render(image, CHEST, [450, 450], material('Skin'), ...inputs.map((input) => texture(FROM_RENDER, input)), WEAR);
const shading = (image: string, crop: Capture['crop'], ...script: string[]): Picture => ({
    kind: 'capture',
    image,
    model: 'empty',
    script: ["workspace.open({ name: 'Shading' });", ROBOT(FROM_CAPTURE), ...script].join('\n'),
    view: WHOLE,
    window: [1280, 900],
    crop,
    layout: 'shipped',
});

const ONE_BY_ONE = [material('Skin'), texture(FROM_CAPTURE, 'base_color'), texture(FROM_CAPTURE, 'specular_roughness'), WEAR, select('Body')].join('\n');

export const pictures: readonly Picture[] = [
    render('finished.png', WHOLE, [1000, 1000]),
    built('color.png', 'base_color'),
    built('metal.png', 'base_color', 'base_metalness', 'specular_roughness'),
    built('normal.png', 'base_color', 'base_metalness', 'specular_roughness', 'geometry_normal'),
    render('glow.png', CHEST, [450, 450], material('Skin', { emission_luminance: 1 }), ...['base_color', 'base_metalness', 'specular_roughness', 'geometry_normal', 'emission_color'].map((input) => texture(FROM_RENDER, input)), WEAR),
    shading('row-color.png', [968, 491, 296, 54], ONE_BY_ONE),
    shading('row-number.png', [968, 675, 296, 54], ONE_BY_ONE),
    shading('set.png', [968, 438, 296, 318], `material.read_textures({ file: '${FROM_CAPTURE}/${SET}', items: ['Body', 'ArmLeft', 'ArmRight'] });`, select('Body')),
    {
        kind: 'render',
        image: 'no-uvs.png',
        model: 'robot',
        script: [material('Skin'), texture(FROM_RENDER, 'base_color'), "material.assign({ items: ['Body', 'ArmLeft', 'ArmRight'], material: 'Skin' });"].join('\n'),
        view: CHEST,
        size: [450, 450],
        set: { rib: STUDIO },
    },
];
