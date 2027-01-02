/**
 * Make the books' pictures from scenes, with the pinned Vertical3D release.
 *
 * Each topic lists its pictures in a pictures.ts beside its text. A capture runs the editor on a
 * script and writes one frame of its window. A render builds the scene in the headless editor,
 * exports it as RIB, puts the book's lights in place of the export's, and renders it with moya.
 *
 * The editor runs from a copy of the release in out/stage, whose window, layout and camera files
 * are written for each picture. Its home directory is out/home, so a run neither reads nor changes
 * the settings and projects of whoever runs it. A capture opens a window for a few seconds.
 *
 * A pictures.json beside each pictures.ts records what every picture was made from and the file that
 * came out. --check compares them without making anything, and fails if a picture is out of date, was
 * edited by hand, is missing, or is no longer listed.
 *
 * Usage: node scripts/pictures.ts [part of a path, such as move-rotate-scale/images/wave] [--check]
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, existsSync, globSync, linkSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

import { OUT, PINNED, ROOT, VERTICAL3D } from './lib/paths.ts';
import type { Area, Capture, Picture, Render, View } from './lib/picture.ts';

const STAGE = path.join(OUT, 'stage');
const HOME = path.join(OUT, 'home');
const WORK = path.join(OUT, 'work');

/** The frame a capture writes. By then the notice of the last command has faded. */
const SETTLED = 420;

/** Bright enough that moya's view transform writes it as pure white. */
const WHITE = 'Imager "background" "background" [100 100 100]';

/** A dim dome, and a large soft light above the camera's left shoulder. */
const LIGHTS = `Light "PxrDomeLight" "fill" "float intensity" [1.1]
TransformBegin
Translate -2.5 4.5 3.5
Rotate 144 0 1 0
Rotate 38 1 0 0
Scale 3 3 1
Light "PxrRectLight" "key" "float intensity" [9]
TransformEnd`;

/** The export's line that gives every item no material, which moya follows in place of any Surface. */
const NO_MATERIAL = /^Attribute "moya" "uniform string materials" \[ "" \]$/m;

/** The book's surface, for items that wear no material of their own. */
const SURFACE = 'Surface "plastic" "Ks" [0.35] "roughness" [0.25]';

/** Makes out/stage: links to the release's files, and a data directory that can be changed. */
function prepare(): void {
    if (!existsSync(VERTICAL3D)) {
        throw new Error('the pinned Vertical3D is missing; run: node scripts/tools.ts');
    }
    rmSync(STAGE, { recursive: true, force: true });
    mkdirSync(STAGE, { recursive: true });
    for (const entry of readdirSync(VERTICAL3D, { withFileTypes: true })) {
        const from = path.join(VERTICAL3D, entry.name);
        const to = path.join(STAGE, entry.name);
        if (entry.name === 'data') {
            cpSync(from, to, { recursive: true });
        } else if (entry.isDirectory()) {
            symlinkSync(from, to, 'junction');
        } else {
            linkSync(from, to);
        }
    }
}

/** Runs a program of the release, and throws unless it wrote the file it was asked for. */
function run(program: string, args: readonly string[], wrote: string): void {
    rmSync(wrote, { force: true });
    const result = spawnSync(path.join(STAGE, program), args, {
        cwd: STAGE,
        encoding: 'utf8',
        // the headless editor prints every command it runs, and a model can take thousands
        maxBuffer: 64 * 1024 * 1024,
        env: { ...process.env, USERPROFILE: HOME, APPDATA: path.join(HOME, 'AppData', 'Roaming') },
    });
    if (result.error !== undefined || result.status !== 0 || !existsSync(wrote)) {
        const log = path.join(HOME, 'AppData', 'Roaming', 'Vertical3D', 'Editor', 'v3d.log');
        const tail = existsSync(log) ? readFileSync(log, 'utf8').trimEnd().split('\n').slice(-8).join('\n') : '';
        throw new Error(`${program} did not write ${wrote}\n${result.stdout}${result.stderr}\n${tail}`);
    }
}

function writeJson(file: string, value: unknown): void {
    writeFileSync(file, JSON.stringify(value, null, 2));
}

/** The script the editor runs: the model, the picture's own commands, and for a render its export. */
function sceneScript(picture: Picture): string {
    const model = readFileSync(path.join(ROOT, 'shared', 'models', `${picture.model}.ts`), 'utf8');
    let last = '';
    if (picture.kind === 'render') {
        const { eye, fov } = picture.view;
        const camera = { translation: eye, rotation: aim(picture.view), fov, extent: 5, near: 0.1, far: 100 };
        last = `create.perspective.camera(${JSON.stringify(camera)});\nproject.export_scene({ file: 'scene.rib' });`;
    }
    return `${model}\n${picture.script}\n${last}\n`;
}

function writeScript(picture: Picture): string {
    const file = path.join(WORK, 'scene.ts');
    writeFileSync(file, sceneScript(picture));
    return file;
}

function capture(picture: Capture, image: string): void {
    const data = path.join(STAGE, 'data', 'vertical3d');
    const [width, height] = picture.window;
    writeJson(path.join(data, 'window.json'), { window: { width, height, icon: 'icon.svg' } });
    const layout = path.join(data, 'layout.json');
    if (picture.layout === 'shipped') {
        copyFileSync(path.join(VERTICAL3D, 'data', 'vertical3d', 'layout.json'), layout);
    } else {
        const root: Area = typeof picture.layout === 'object' ? picture.layout : { editors: [{ kind: 'viewport', camera: 'Perspective' }] };
        writeJson(layout, { workspaces: [{ name: 'Perspective', root }] });
    }
    const shipped = JSON.parse(readFileSync(path.join(VERTICAL3D, 'data', 'vertical3d', 'cameras.json'), 'utf8')) as {
        cameras: Record<string, unknown>[];
    };
    const { eye, lookAt, fov } = picture.view;
    writeJson(path.join(data, 'cameras.json'), {
        cameras: shipped.cameras.map((camera) => ({
            ...camera,
            ...(camera['name'] === 'Perspective' ? { eye, lookat: lookAt, fov } : {}),
            ...picture.cameras?.[camera['name'] as keyof NonNullable<Capture['cameras']>],
        })),
    });
    // the editor keeps the last arrangement of a project, which would replace the layout above
    rmSync(HOME, { recursive: true, force: true });
    mkdirSync(path.join(HOME, 'AppData', 'Roaming'), { recursive: true });
    mkdirSync(path.join(HOME, 'Documents'), { recursive: true });

    const whole = path.join(WORK, 'window.png');
    run('vertical3d.exe', ['--script', writeScript(picture), '--capture', whole, '--capture-after', String(SETTLED)], whole);
    run('imagetool.exe', ['--silent', '--file', whole, '--outfile', image, '--crop', picture.crop.join(',')], image);
}

/** The rotation in degrees that aims a camera, which faces +z when it has none. */
function aim({ eye, lookAt }: View): [number, number, number] {
    const [x, y, z] = [lookAt[0] - eye[0], lookAt[1] - eye[1], lookAt[2] - eye[2]];
    const degrees = (radians: number): number => (radians * 180) / Math.PI;
    return [degrees(Math.atan2(-y, Math.hypot(x, z))), degrees(Math.atan2(x, z)), 0];
}

/** The editor's export with the book's size, sampling, lights and surface in place of its own. */
function relight(exported: string, picture: Render): string {
    const camera = /^Transform .*$/m.exec(exported)?.[0];
    const [, world] = exported.split(/^WorldBegin$/m);
    if (camera === undefined || world === undefined) {
        throw new Error(`the export for ${picture.image} has no camera or no world`);
    }
    if (!NO_MATERIAL.test(world)) {
        throw new Error(`the export for ${picture.image} has no line to put the book's surface in place of`);
    }
    const set = picture.set ?? 'cut-out';
    if (set === 'exported') {
        const samples = picture.samples ?? 16;
        return exported
            .replace(/^Format .*$/m, `Format ${picture.size[0]} ${picture.size[1]} 1`)
            .replace(/^PixelSamples .*$/m, `PixelSamples ${samples} ${samples}`)
            .replace(/^ScreenWindow .*\r?\n/m, '');
    }
    const objects = world.replace(/^LightSource .*$/gm, '').replace(NO_MATERIAL, SURFACE);
    return [
        'version 3.03',
        `Format ${picture.size[0]} ${picture.size[1]} 1`,
        'PixelSamples 16 16',
        'PixelVariance 0.01',
        `Projection "perspective" "fov" [${picture.view.fov}]`,
        'Clipping 0.1 100',
        'Display "picture.png" "file" "rgb"',
        ...(set === 'cut-out' ? [WHITE] : []),
        camera,
        'WorldBegin',
        set === 'cut-out' ? LIGHTS : set.rib,
        objects,
    ].join('\n');
}

function render(picture: Render, image: string): void {
    const project = path.join(WORK, 'project');
    rmSync(project, { recursive: true, force: true });
    mkdirSync(project, { recursive: true });
    const exported = path.join(project, 'scene.rib');
    const script = writeScript(picture);
    run('vertical3d-headless.exe', ['--script', script, '--project', project], exported);
    const scene = path.join(WORK, 'scene.rib');
    writeFileSync(scene, relight(readFileSync(exported, 'utf8'), picture));
    const made = path.join(WORK, 'picture.png');
    run('moya.exe', ['--file', scene, '--output', made, '--silent'], made);
    copyFileSync(made, image);
}

/** What a pictures.json holds for each image. */
interface Made {
    /** The digest of everything that went into the picture. */
    from: string;
    /** The digest of the image itself. */
    image: string;
}

/** An export with the lines relight() changes, so that a digest covers the book's lights and sampling. */
const SAMPLE = 'Format 1\nPixelSamples 1\nTransform [1]\nWorldBegin\nLightSource "sample"\nAttribute "moya" "uniform string materials" [ "" ]\n';

function sha256(data: string | Uint8Array): string {
    return createHash('sha256').update(data).digest('hex');
}

/** Changes when the release, the model, the picture's entry, or the book's own lighting does. */
function madeFrom(picture: Picture): string {
    const settings = picture.kind === 'capture' ? [picture.window, picture.crop, picture.view, SETTLED, ...(picture.layout === undefined ? [] : [picture.layout]), ...(picture.cameras === undefined ? [] : [picture.cameras])] : relight(SAMPLE, picture);
    return sha256(JSON.stringify([PINNED.vertical3d.version, picture.kind, sceneScript(picture), settings]));
}

function readRecord(file: string): Record<string, Made> {
    return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Record<string, Made>) : {};
}

const { values, positionals } = parseArgs({ allowPositionals: true, options: { check: { type: 'boolean' } } });
const filter = (positionals[0] ?? '').split(path.sep).join('/');
const chosen: { picture: Picture; image: string; record: string }[] = [];
const problems: string[] = [];
for (const list of globSync('{production,games}/**/pictures.ts', { cwd: ROOT }).toSorted()) {
    const { pictures } = (await import(pathToFileURL(path.join(ROOT, list)).href)) as { pictures: readonly Picture[] };
    const directory = path.dirname(list);
    const record = path.join(ROOT, directory, 'pictures.json');
    for (const picture of pictures) {
        const image = path.join(directory, 'images', picture.image);
        if (image.split(path.sep).join('/').includes(filter)) {
            chosen.push({ picture, image, record });
        }
    }
    const listed = new Set(pictures.map((picture) => picture.image));
    const onDisk = globSync('*', { cwd: path.join(ROOT, directory, 'images') });
    for (const name of new Set([...onDisk, ...Object.keys(readRecord(record))])) {
        if (!listed.has(name)) {
            problems.push(`${path.join(directory, 'images', name)}: not in pictures.ts; delete it and its entry in pictures.json`);
        }
    }
}
if (chosen.length === 0) {
    throw new Error(`no picture's path contains "${filter}"`);
}

if (values.check === true) {
    for (const { picture, image, record } of chosen) {
        const made = readRecord(record)[picture.image];
        const file = path.join(ROOT, image);
        if (!existsSync(file)) {
            problems.push(`${image}: missing`);
        } else if (made?.from !== madeFrom(picture)) {
            problems.push(`${image}: out of date`);
        } else if (made.image !== sha256(readFileSync(file))) {
            problems.push(`${image}: not the file the script made`);
        }
    }
    if (problems.length > 0) {
        console.log(`${problems.join('\n')}\nMake a picture again with: node scripts/pictures.ts <part of its path>`);
        process.exit(1);
    }
} else {
    prepare();
    mkdirSync(WORK, { recursive: true });
    mkdirSync(HOME, { recursive: true });
    for (const { picture, image, record } of chosen) {
        const target = path.join(ROOT, image);
        mkdirSync(path.dirname(target), { recursive: true });
        // taken first, so an edit made while a slow render runs still shows as out of date
        const from = madeFrom(picture);
        if (picture.kind === 'capture') {
            capture(picture, target);
        } else {
            render(picture, target);
        }
        const entries = { ...readRecord(record), [picture.image]: { from, image: sha256(readFileSync(target)) } };
        writeJson(record, Object.fromEntries(Object.entries(entries).toSorted(([a], [b]) => (a < b ? -1 : 1))));
        console.log(image);
    }
}
