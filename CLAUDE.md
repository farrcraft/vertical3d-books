# CLAUDE.md

Illustrated books about Vertical3D, laid out with Typst. [README.md](README.md) has the commands and
the layout. Read [docs/Design.md](docs/Design.md) before writing or changing a topic.

## Rules

- **The books describe the pinned release**, not vertical3d's working tree. Check a fact against the
  release: `shared/tools.json` names it, its files are in `.tools/vertical3d/`, and its manual is
  `git show v<version>:docs/manual/...` in a vertical3d clone. The location of that clone varies, so ask.
- **Every picture is made by a script.** Never edit an image in `images/`. Change the topic's
  `pictures.ts` and make it again, which also updates the `pictures.json` beside it. Commit both.
- **Look at the page.** After a change, run `node scripts/build.ts --png` and view the pages in
  `out/pages/`. A build that succeeds can still have a clipped label or a gap.
- **A topic is exactly two pages, and a workshop an even number.** The build stops if one is not.
- **Use the `editorial` skill** (`.claude/skills/editorial/SKILL.md`) before writing or revising any
  prose in this repository, and again as a final pass over what you wrote. The books should read as if
  a person who uses the program wrote them.
- **Write American English**: center, color, modeling, and a comma before the last item of a list. The
  editor's own labels keep the editor's spelling, inside `menu()` or `ui()`.
- **Do not copy pages or pictures from other books**, including *The Art of Maya*.
- The reference film, `vertical3d-v1-reference-project`, may supply scenes once it has assets.

Run `npm run check` before a commit. It checks the spelling and stock phrases a word list can catch, looks
for pictures that are out of date, then type-checks the TypeScript. It needs `node scripts/tools.ts` to have run.
