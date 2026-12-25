/**
 * Lay out a volume as a PDF in out/.
 *
 * The plain build is for reading on screen, and meets PDF/UA-1, the standard for accessible PDFs, so it
 * stops at a picture without alt text. --print adds the bleed a printer trims off. --png also
 * writes each page as an image, to look at a change without a PDF viewer.
 *
 * Usage: node scripts/build.ts [volume] [--print] [--png]
 */

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';

import { OUT, ROOT, TYPST } from './lib/paths.ts';

const { values, positionals } = parseArgs({ allowPositionals: true, options: { print: { type: 'boolean' }, png: { type: 'boolean' } } });
const volume = positionals[0] ?? 'production';
const book = path.join(ROOT, volume, 'book.typ');
if (!existsSync(book)) {
    throw new Error(`${volume} has no book.typ`);
}
if (!existsSync(TYPST)) {
    throw new Error('the pinned Typst is missing; run: node scripts/tools.ts');
}

function compile(output: string, inputs: readonly string[]): void {
    // only the fonts in shared/fonts, so every machine lays out the same pages
    const fonts = ['--font-path', path.join(ROOT, 'shared', 'fonts'), '--ignore-system-fonts'];
    const run = spawnSync(TYPST, ['compile', '--root', ROOT, ...fonts, ...inputs, book, output], { stdio: 'inherit' });
    if (run.status !== 0) {
        process.exit(1);
    }
    console.log(path.relative(ROOT, output));
}

mkdirSync(OUT, { recursive: true });
const print = values.print === true;
const inputs = print ? ['--input', 'print=true'] : [];
compile(path.join(OUT, `${volume}${print ? '-print' : ''}.pdf`), print ? inputs : ['--pdf-standard', 'ua-1', ...inputs]);
if (values.png === true) {
    mkdirSync(path.join(OUT, 'pages'), { recursive: true });
    compile(path.join(OUT, 'pages', `${volume}-{0p}.png`), inputs);
}
