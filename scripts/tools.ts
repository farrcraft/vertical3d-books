/**
 * Fetch the programs the books are built with into .tools/, each at the version shared/tools.json pins.
 *
 * Typst lays the pages out, and a Vertical3D release makes the pictures. Each archive is checked
 * against its SHA-256 before it is unpacked. A tool already unpacked at its pinned version is left
 * alone, and one at another version is replaced. docs/Design.md says how to move the books to a new
 * release.
 *
 * Usage: node scripts/tools.ts [typst] [vertical3d]
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

import { PINNED, ROOT, TOOLS } from './lib/paths.ts';
import type { Tool } from './lib/paths.ts';

async function digest(file: string): Promise<string> {
    const hash = createHash('sha256');
    await pipeline(createReadStream(file), hash);
    return hash.digest('hex');
}

async function fetchTool(name: string, tool: Tool): Promise<void> {
    // the directory's name has no version, so nothing else has to know it; the file beside it does
    const directory = path.join(TOOLS, name);
    const marker = `${directory}.sha256`;
    if (existsSync(directory) && existsSync(marker) && readFileSync(marker, 'utf8') === tool.sha256) {
        console.log(`${name} ${tool.version} is in place`);
        return;
    }
    const url = tool.url.replaceAll('{version}', tool.version);
    mkdirSync(TOOLS, { recursive: true });
    const archive = `${directory}.zip`;
    console.log(`fetching ${name} ${tool.version}`);
    const response = await fetch(url);
    if (!response.ok || response.body === null) {
        throw new Error(`${url} answered ${response.status}`);
    }
    await pipeline(Readable.fromWeb(response.body), createWriteStream(archive));
    const found = await digest(archive);
    if (found !== tool.sha256) {
        rmSync(archive);
        throw new Error(`${name} has the digest ${found}, not the pinned ${tool.sha256}`);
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
    rmSync(marker, { force: true });
    rmSync(directory, { recursive: true, force: true });
    renameSync(partial, directory);
    writeFileSync(marker, tool.sha256);
    rmSync(archive);
    console.log(`${name} ${tool.version} is in ${path.relative(ROOT, directory)}`);
}

const wanted = process.argv.slice(2);
const unknown = wanted.filter((name) => !Object.hasOwn(PINNED, name));
if (unknown.length > 0) {
    throw new Error(`no tool is named ${unknown.join(', ')}`);
}
for (const [name, tool] of Object.entries(PINNED)) {
    if (wanted.length === 0 || wanted.includes(name)) {
        await fetchTool(name, tool);
    }
}
