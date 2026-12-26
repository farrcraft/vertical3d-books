/**
 * Put together what a volume's release publishes: the screen PDF and a zip of the models its readers
 * open, in out/release/, and the notes in out/notes.md.
 *
 * It stops if the changelog has no section for the version in the volume's book.typ, or if it is given
 * a tag that names another version. The check workflow runs it on every pull request, so a release
 * has nothing left to find out. docs/Releasing.md says how a release is made.
 *
 * Usage: node scripts/release.ts <volume or tag>, such as production or production-v0.1.0
 */

import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';

import { OUT, ROOT } from './lib/paths.ts';

/** The files in shared/models that each volume sends its readers to. The others only serve the pictures. */
const MODELS: Readonly<Record<string, readonly string[]>> = { production: ['robot.ts'] };

function run(program: string, args: readonly string[]): void {
    if (spawnSync(program, args, { stdio: 'inherit' }).status !== 0) {
        process.exit(1);
    }
}

/**
 * The lines under a version's heading in the changelog, up to the next version's. A release's page shows
 * every line break, so the lines of a paragraph or a list item are joined into one. The changelog has no
 * code blocks, which this would join too.
 */
function notes(heading: string): string {
    const lines = readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8').split(/\r?\n/);
    const start = lines.indexOf(heading);
    if (start === -1) {
        throw new Error(`CHANGELOG.md has no "${heading}"`);
    }
    const rest = lines.slice(start + 1);
    const end = rest.findIndex((line) => line.startsWith('## '));
    const section = rest.slice(0, end === -1 ? undefined : end).join('\n').trim();
    if (section === '') {
        throw new Error(`CHANGELOG.md has nothing under "${heading}"`);
    }
    const joined = section.replace(/(?<=\S)\n[ \t]*(?=[^\s#|>])(?![-*+] |\d+\. )/g, ' ');
    return `${joined}\n`;
}

const target = /^([a-z]+)(?:-v(\d+\.\d+\.\d+)(?:-rc\.\d+)?)?$/.exec(process.argv[2] ?? '');
const volume = target?.[1] ?? '';
const models = Object.hasOwn(MODELS, volume) ? MODELS[volume] : undefined;
if (models === undefined) {
    throw new Error('give a volume or its tag, such as production, production-v0.1.0, or production-v0.1.0-rc.1');
}

// the build comes first, so a pull request with a mistake in its changelog still has pages to look at
run(process.execPath, [path.join(ROOT, 'scripts', 'build.ts'), volume]);

const version = /^\s*version: "([^"]+)"/m.exec(readFileSync(path.join(ROOT, volume, 'book.typ'), 'utf8'))?.[1];
if (version === undefined) {
    throw new Error(`${volume}/book.typ sets no version`);
}
const tagged = target?.[2];
if (tagged !== undefined && tagged !== version) {
    throw new Error(`the tag is for ${tagged}, but ${volume}/book.typ says ${version}`);
}
writeFileSync(path.join(OUT, 'notes.md'), notes(`## ${volume.charAt(0).toUpperCase()}${volume.slice(1)} ${version}`));

const release = path.join(OUT, 'release');
rmSync(release, { recursive: true, force: true });
mkdirSync(release, { recursive: true });
// no version in the names, so a link to the latest release's files keeps working
copyFileSync(path.join(OUT, `${volume}.pdf`), path.join(release, `vertical3d-${volume}.pdf`));
// the tar that Windows ships writes zip files; the one in Git Bash does not
const tar = path.join(process.env['SystemRoot'] ?? 'C:\\Windows', 'System32', 'tar.exe');
const zip = path.join(release, `vertical3d-${volume}-models.zip`);
run(tar, ['-a', '-cf', zip, '-C', path.join(ROOT, 'shared', 'models'), ...models, '-C', ROOT, 'LICENSE']);
console.log(`${volume} ${version} is in ${path.relative(ROOT, release)}`);
