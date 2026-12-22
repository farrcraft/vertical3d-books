import { readFileSync } from 'node:fs';
import * as path from 'node:path';

/** The repository's root. */
export const ROOT = path.resolve(import.meta.dirname, '..', '..');

/** Where scripts/tools.ts puts the pinned programs. Git ignores it. */
export const TOOLS = path.join(ROOT, '.tools');

/** Where every built file goes. Git ignores it. */
export const OUT = path.join(ROOT, 'out');

export const TYPST = path.join(TOOLS, 'typst', 'typst.exe');
export const VERTICAL3D = path.join(TOOLS, 'vertical3d');

export interface Tool {
    version: string;
    /** The archive's address, with {version} where the version goes. */
    url: string;
    sha256: string;
    /** How many leading directories of the archive's paths to drop. */
    strip: number;
}

/** The only place a version is pinned. The page design reads the same file for the title page. */
export const PINNED = JSON.parse(readFileSync(path.join(ROOT, 'shared', 'tools.json'), 'utf8')) as { typst: Tool; vertical3d: Tool };
