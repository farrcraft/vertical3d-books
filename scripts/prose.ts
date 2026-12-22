/**
 * Check the repository's writing for British spelling, em dashes, and stock phrases.
 *
 * This covers only what a word list can find. .claude/skills/editorial/SKILL.md has the rest. Text in
 * backticks and in a menu() or ui() call is skipped, because the editor's own labels are quoted as
 * they appear, British spelling included.
 *
 * Usage: node scripts/prose.ts
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import * as path from 'node:path';
import process from 'node:process';

import { ROOT } from './lib/paths.ts';

const RULES: readonly { pattern: RegExp; advice: string }[] = [
    {
        pattern:
            /\b(?:\w*colour\w*|cent(?:re[sd]?|ring)|metres?|grey\w*|licences?|modell(?:ed|er|ing)|labell(?:ed|ing)|travell(?:ed|ing)|cancell(?:ed|ing)|behaviours?|favourites?|favours?|neighbours?|catalogues?|defence|artefacts?|whilst|(?:organ|recogn|real|optim|custom|initial|visual|maxim|minim|summar|emphas)is(?:e[sd]?|ing|ation)|analys(?:e[sd]?|ing))\b/gi,
        advice: 'use the American spelling',
    },
    { pattern: /—/g, advice: 'rewrite without the em dash' },
    {
        pattern:
            /\b(?:delv(?:e|es|ing)|seamless(?:ly)?|effortless(?:ly)?|leverag(?:e|es|ing)|unleash|unlock the|elevate your|game.changer|dive into|let's explore|in today's|it's worth noting|it is important to note|more than just|not just|rich tapestry|at its core|the magic of)\b/gi,
        advice: 'cut or rewrite the stock phrase',
    },
];

/** Files that list the words to avoid, or that are not ours to edit. */
const SKIPPED = ['scripts/prose.ts', '.claude/skills/editorial/', 'shared/fonts/'];

/** The text with quoted labels and code blanked out, so that line numbers still hold. */
function readable(text: string): string {
    const blank = (found: string): string => found.replace(/[^\n]/g, ' ');
    return text.replace(/```[\s\S]*?```/g, blank).replace(/`[^`\n]*`/g, blank).replace(/#?\b(?:menu|ui)\([^)]*\)/g, blank);
}

const listed = spawnSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '*.md', '*.typ', '*.ts'], { cwd: ROOT, encoding: 'utf8' });
if (listed.status !== 0) {
    throw new Error(`git could not list the files: ${listed.stderr}`);
}
const files = listed.stdout.trim().split('\n').filter((file) => existsSync(path.join(ROOT, file)) && !SKIPPED.some((skipped) => file.startsWith(skipped)));
let findings = 0;
for (const file of files) {
    for (const [index, line] of readable(readFileSync(path.join(ROOT, file), 'utf8')).split('\n').entries()) {
        for (const { pattern, advice } of RULES) {
            for (const match of line.matchAll(pattern)) {
                console.log(`${file}:${index + 1}: "${match[0]}": ${advice}`);
                findings += 1;
            }
        }
    }
}
if (findings > 0) {
    process.exit(1);
}
