import * as path from 'node:path';

/** The repository's root. */
export const ROOT = path.resolve(import.meta.dirname, '..', '..');

/** Where scripts/tools.ts puts the pinned programs. Git ignores it. */
export const TOOLS = path.join(ROOT, '.tools');

/** Where every built file goes. Git ignores it. */
export const OUT = path.join(ROOT, 'out');

export const TYPST = path.join(TOOLS, 'typst-0.15.1', 'typst.exe');
export const VERTICAL3D = path.join(TOOLS, 'vertical3d-0.2.1');
