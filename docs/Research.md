# Research and starting point

What was worked out before this repository existed, on 2026-12-21, in a session in the vertical3d
repository. It is the handoff for the next session. Facts about vertical3d were read from its
working tree at `9dd6308c`, on branch `plan/materials-and-mixing`, with uncommitted changes. Check them
again before relying on them.

## The goal

User documentation for Vertical3D good enough to publish as a real book: well designed and well
organized, working as a reference, with walkthroughs, how-tos, workshop-style tutorials, and tips.

The visual inspiration the owner chose is *The Art of Maya*, for its page layout and for how many
images break up the text.

## What is settled and what is not

| Subject | State |
|---|---|
| A separate repository, `vertical3d-books` | Settled. The owner created it |
| Two volumes, Production and Games | Settled by the owner on 2026-12-21. Production is written first |
| Output | Settled by the owner: print-ready pages that are also read on screen |
| License | Settled by the owner: CC BY-SA 4.0 for text and pictures, MIT for code |
| The reference film | Settled by the owner: it is `vertical3d-v1-reference-project`, and the books may use its scenes once it has assets. It has none yet |
| Language | Settled by the owner: American English, and prose that does not read as AI-written. The `editorial` skill has the rules |
| Typst as the layout tool | Tried on the sample spread, and it does what the design needs. [Design.md](Design.md) has the details |
| Directory layout | In place, as [the README](../README.md#layout) lists it |
| A sample spread as the first step | Built: `production/modeling/move-rotate-scale/`. The owner approved its look on 2026-12-21, so new topics follow it |
| What stays in the vertical3d repository | Proposed |
| Volume titles | Proposed. *Making Pictures with Vertical3D* replaces *The Art of Vertical3D*, which is close to the Maya book's title |

## Volumes

vertical3d's `docs/roadmap/ProductionSuite.md` says the project has two halves that stand alone,
games and production. The volumes follow it.

| Volume | Reader | Runs through |
|---|---|---|
| Production | Artists using the editor and moya, the offline renderer | Workshops drawn from the reference production |
| Games | Developers writing a game with the api libraries | One small game, built chapter by chapter |

- The volumes share one design, and link where an editor asset goes to a game as glTF.
- Contributor documentation is in neither.
- Proposed directories: `production/`, `games/` and `shared/`.
- Working titles: *The Art of Vertical3D* and *Making Games with Vertical3D*. The first is close to
  the Maya book's title, so consider another before publishing.

The reference production is described in the roadmap as a short animated film in a rainy, neon-lit
street, with a cat, a hovering service robot, and a night that turns to dawn. The owner said "our
reference project already has its own repository". That was taken to mean this film, which **the
owner has not confirmed**. Its location is not recorded in vertical3d's docs. Ask.

## Possible shape of a volume

This was sketched for a single book covering the editor and moya, before the split into volumes.

1. **Getting started**: install, a tour of the window, a first render.
2. **Fundamentals**: illustrated chapters on the scene, modeling, light, materials, camera and
   animation.
3. **Workshops**: complete projects, such as a still life, a product shot in glass, and a short
   animation.
4. **Recipes**: one-page answers, such as "soften a shadow" or "get rid of fireflies".
5. **Reference**: a glossary and an index. Menus, bindings, the command line and RIB are already
   documented in vertical3d, so link to them or generate them.

## The split with the vertical3d repository

- **vertical3d keeps** the reference, the how-to guides in `docs/manual/`, and the contributor
  documents. They change in the same commit as the code, and its gates check them. They are
  published with mdBook at https://farrcraft.github.io/vertical3d/.
- **This repository holds** the illustrated volumes. They have large images and their own toolchain,
  and describe a release rather than the current tree.

The main risk is drift. To limit it:

- Pin the books to a Vertical3D release.
- Generate every picture with a script, so all can be remade for a new release.
- Link to the reference rather than repeating it.

## What The Art of Maya does

Source: https://www.slideshare.net/slideshow/art-of-maya/14124885, an 87-slide excerpt. It is
© 2007 Autodesk, so do not copy its pages or images here. Slides 14, 16, 28, 30 to 33 and 44 were
looked at, at reduced size. The contents were read as text. The other pages were not looked at.

**Structure**

- One topic, one spread. Nearly every topic in the contents starts on an even, left-hand page, and
  most run exactly two pages.
- Chapters are short, with a handful of spreads at most.
- A chapter's title page is on the right. The one facing page looked at, slide 14, is a full-page
  picture: a framed photograph on a gallery wall. The same photograph is then the thumbnail at the
  top left of that chapter's pages.

**The page**

- A colored band down the outer edge of the left-hand page names the chapter and the topic.
- A large topic title, then a short introduction with a drop cap.
- A wide text column beside a narrow one of pictures and captions. Lower on the page the grid
  loosens around the pictures.
- Body text and captions are clearly different sizes. A caption is a bold label and one to three
  sentences.

**The pictures**

- "Transformations" (pages 32 and 33) has roughly 8 to 10 images a page. Most are small, and many
  are cut out on white and show one thing.
- Comparisons replace paragraphs. One boot appears four times to show Local, Normal, Object and
  World space. One lamp appears three times for the rotate modes.
- Wrong and right are shown together: a pivot point in the wrong place, then the right one.
- Leader lines join a caption to the part of the picture it describes.
- Real objects are used, such as a scooter, boots and a chess set, rather than bare primitives.
- Windows are cropped to the part under discussion.

## Other manuals worth studying

These notes are from memory. None of these was opened during the research.

| Manual | What to take from it |
|---|---|
| The Rust Programming Language | Concept chapters alternate with project chapters. Built with mdBook and sold in print |
| Tavmjong Bah's Inkscape guide | A graphics app's manual, both website and printed book. Projects first, then reference |
| TikZ/PGF manual | Tutorials follow a person with a goal. Nearly every example has its picture beside its source, which suits RIB |
| LilyPond | Separate learning, reference and snippet volumes. Pictures generated from the source shown |
| The RenderMan Companion, Advanced RenderMan | moya's ancestors, and models for teaching rendering in chapters |
| Ableton's Making Music | Tips as a short problem and its solution |
| PostgreSQL manual | Tutorial, guide and reference in one work without mixing them |
| Blender manual | Good reference coverage, weaker as teaching |

## What vertical3d has now

- `docs/manual/` is about 39,000 words: an install page, 13 pages on the editor and 18 on moya.
  Tutorials, how-tos, reference and explanation are already separate, and the prose is clear.
- The 13 editor pages have one picture between them. `Modelling.md` explains extrude, inset, creases
  and the manipulators in words alone. moya's pages have 15 pictures, 10 of them in the gallery.
- The editor tutorial ends with a cube and a cone. Nothing goes from an empty scene to a finished
  picture.
- There is no page of tips and none for troubleshooting.
- `examples/starter` is the only example of an app that uses the api from outside. The five demos
  are pong, tetris, voxel, odyssey and diorama.

**Limits of the editor that affect what a workshop can show**

- It has no command that deletes an item.
- Its primitives are cube, plane, cylinder and cone. The cylinder and cone have no cap faces.
- The editor's document holds materials, but no menu or script makes one yet. Materials are being
  built now, so chapters on them would soon be out of date.

**How pictures are made**

`scripts/pictures.ts` in vertical3d makes two kinds:

- A render: moya renders a RIB scene.
- A capture: an app started with `--capture` writes one frame of its whole window. The editor is also
  given a TypeScript script that builds the scene.

The books need more than that: crops of part of a window, objects cut out on white, and sets of
variants of one picture. Leader lines and labels belong in the layout, not in the image.

## Layout tool

Markdown and mdBook cannot do this kind of page well. **Typst** is the first candidate:

- It has real page layout, with grids, placed content and drawing.
- It is a single binary and needs no Python. vertical3d allows no Python in its tooling.
- Its source is text, so it diffs in git.

The catch is that it is mainly for PDF, so the vertical3d site stays a separate product. This is from
memory. Check its current features, above all HTML output, before deciding.

## First step

Make one two-page spread, "Move, rotate and scale", as a PDF.

- The content exists in vertical3d's `docs/manual/editor/Modelling.md`, under "Move, rotate and
  scale".
- It is less likely to change than materials.
- It tests the layout tool, the visual style, and what picture generation is missing.

If the spread holds up, the next piece is a full workshop: a still life modeled, lit and rendered,
with a picture at each major step. Check each step against what the editor can do.

## Questions for the owner

Those asked here are answered in the table at the top, except whether the working titles are right.
[The roadmap](Roadmap.md#decisions) lists the decisions still open.
