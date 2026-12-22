/**
 * Fetch the programs the books are built with into .tools/, each at a pinned version.
 *
 * Typst lays the pages out, and a Vertical3D release makes the pictures. Each archive is checked
 * against its SHA-256 before it is unpacked. A tool already unpacked at its pinned version is left
 * alone. To move the books to a new release, change its version, url and digest here, then make
 * every picture again.
 *
 * Usage: node scripts/tools.ts [typst] [vertical3d]
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream, existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

import { ROOT, TOOLS } from './lib/paths.ts';

interface Tool {
    name: string;
    version: string;
    url: string;
    sha256: string;
    /** How many leading directories of the archive's paths to drop. */
    strip: number;
}

const PINNED: readonly Tool[] = [
    {
        name: 'typst',
        version: '0.15.1',
        url: 'https://github.com/typst/typst/releases/download/v0.15.1/typst-x86_64-pc-windows-msvc.zip',
        sha256: '19ce3551153c2fe7ee9fa2f95208310c8f4d3209fedb699e0333faf8913f6736',
        strip: 1,
    },
    {
        name: 'vertical3d',
        version: '0.2.1',
        url: 'https://github.com/farrcraft/vertical3d/releases/download/v0.2.1/vertical3d-0.2.1-windows-x64.zip',
        sha256: '808a7dcfd6198d2d3a29dd0c84b0d93fcfb41e06ecf16acf72e764f68710ca13',
        strip: 0,
    },
];

async function digest(file: string): Promise<string> {
    const hash = createHash('sha256');
    await pipeline(createReadStream(file), hash);
    return hash.digest('hex');
}

async function fetchTool(tool: Tool): Promise<void> {
    const directory = path.join(TOOLS, `${tool.name}-${tool.version}`);
    if (existsSync(directory)) {
        console.log(`${tool.name} ${tool.version} is in place`);
        return;
    }
    mkdirSync(TOOLS, { recursive: true });
    const archive = `${directory}.zip`;
    console.log(`fetching ${tool.name} ${tool.version}`);
    const response = await fetch(tool.url);
    if (!response.ok || response.body === null) {
        throw new Error(`${tool.url} answered ${response.status}`);
    }
    await pipeline(Readable.fromWeb(response.body), createWriteStream(archive));
    const found = await digest(archive);
    if (found !== tool.sha256) {
        rmSync(archive);
        throw new Error(`${tool.name} has the digest ${found}, not the pinned ${tool.sha256}`);
    }
    // unpacked under another name first, so an interrupted run never leaves half a tool in place
    const partial = `${directory}.partial`;
    rmSync(partial, { recursive: true, force: true });
    mkdirSync(partial);
    // the tar that Windows ships reads zip files; the one in Git Bash does not
    const tar = path.join(process.env['SystemRoot'] ?? 'C:\\Windows', 'System32', 'tar.exe');
    const run = spawnSync(tar, ['-xf', archive, '-C', partial, '--strip-components', String(tool.strip)], { stdio: 'inherit' });
    if (run.status !== 0) {
        throw new Error(`${archive} did not unpack`);
    }
    renameSync(partial, directory);
    rmSync(archive);
    console.log(`${tool.name} ${tool.version} is in ${path.relative(ROOT, directory)}`);
}

const wanted = process.argv.slice(2);
const unknown = wanted.filter((name) => !PINNED.some((tool) => tool.name === name));
if (unknown.length > 0) {
    throw new Error(`no tool is named ${unknown.join(', ')}`);
}
for (const tool of PINNED) {
    if (wanted.length === 0 || wanted.includes(tool.name)) {
        await fetchTool(tool);
    }
}
