# Roadmap

What is left to do, in the order to do it. There are no dates. The topics themselves are listed in each
volume's outline, [Production](../production/OUTLINE.md) and [Games](../games/OUTLINE.md), and this file
says when to write them.

Delete an item when it is done. When a decision is made, record it where it applies, such as
[Design.md](Design.md), and take it out of the table.

## Decisions

| Decision | Holds up | Suggestion |
|---|---|---|
| How is a topic longer than one spread laid out? | Workshops | Let a workshop run to any even number of pages, and keep the two-page rule for topics |
| What goes in the first release? | Milestone 3 | Getting started, Modeling, and the still life, published as a preview |
| How are books versioned? | Milestone 3 | A version for each volume, tagged `production-v0.1.0`. The cover names the Vertical3D release |
| Are the working titles right? | Milestone 3 | Settle them before the first PDF is public |
| Is there a printed edition to buy, and from which printer? | Milestone 5 | Wait until the volume is nearly complete |
| Which game runs through Games? | Milestone 6 | Wait for Production's first release |

## 1. A repository that checks itself

- [ ] Push `main`. The GitHub repository exists and is empty.
- [ ] Add a `check` workflow, on pull requests and on pushes to `main`: `npm ci`, `npm run check`, then
      both builds of Production. Upload the PDFs as artifacts so a reviewer can open them.
  - Use a Windows runner, because `scripts/tools.ts` fetches Windows programs.
  - Check out with LFS, or the build gets pointer files in place of pictures. Look up the LFS bandwidth
    allowance first, since every run downloads the pictures.
  - Cache `.tools/`. The Vertical3D archive is about 300 MB, and the type check needs only
    `editor.d.ts` from it.
- [ ] Pin actions to a commit and add Dependabot for actions and npm, as vertical3d does.
- [ ] Protect `main` once the workflow passes.
- [ ] Keep the Vertical3D version in one place. It is now repeated in `scripts/tools.ts`,
      `scripts/lib/paths.ts`, `shared/models/tsconfig.json`, `production/book.typ`, the README,
      CLAUDE.md, and the docs. Until then, have `npm run check` compare them.
- [ ] Detect stale pictures. Record what each picture was made from (its entry in `pictures.ts`, its
      model, and the release), and fail the check when that no longer matches. Making the pictures stays
      a local job, because a capture opens the editor's window.

## 2. One complete path for a reader

The aim is that someone who has never opened the editor can finish a picture with this book alone.

- [ ] Finish **Modeling**: primitives and selecting, extrude and inset, split and merge, and smooth, sharp,
      and creased.
- [ ] Add painting a color to the Modeling outline. Release 0.2.1 has it, and with no materials in the
      editor it is the only way to color a mesh there.
- [ ] Write **Getting started**: install, a tour of the window, a first render.
- [ ] Design the workshop layout, then write the **still life** workshop, with a picture at each major
      step.
- [ ] Give readers the files the text mentions. "Move, rotate, and scale" tells them to start the editor
      with this book's `robot.ts`, and nothing says where to get it.

## 3. The first release

**The book needs**

- [ ] A cover, a copyright and license page, and a table of contents. The volume now goes from a plain
      title page straight to chapter 2.
- [ ] Alt text on every picture and icon. Typst's `--pdf-standard ua-1` build fails without it. Once it
      passes, make it the screen build's standard so that a missing one stops the build.
- [ ] A line saying where to report a mistake, and an issue template to receive it.

**The process needs**

- [ ] `CHANGELOG.md`, with a section for each volume's versions.
- [ ] A `release` workflow, started by a tag such as `production-v0.1.0`. It runs the checks, builds the
      screen PDF, and creates a GitHub release with the PDF, a zip of the volume's models, and the
      changelog section as its notes. vertical3d's `release.yml` is the pattern, including its
      attestation of the files.
- [ ] The print PDF stays out of releases until milestone 5, so nobody prints from an unchecked file.
- [ ] `docs/Releasing.md`: look at every page, read the text against the pinned manual, tag, then download
      the published PDF and open it.
- [ ] A link to the latest PDF from the README and from the vertical3d site.

## 4. The rest of Production

- [ ] **The scene**, **Light**, **Camera**, **Animation**, and **Rendering**, in that order. Light and
      Camera have no topics in the outline yet.
- [ ] Add moving work in and out to the outline: importing glTF and USD, and exporting glTF, USD, and RIB.
      Release 0.2.1 exports all three, and Games needs the glTF topic.
- [ ] The short animation workshop.
- [ ] **Recipes**, collected while writing the chapters.
- [ ] A glossary and an index. Mark index terms from the first chapter on, since adding them to finished
      pages means reading the whole book again.

These wait for something outside this repository:

| Topic | Waits for |
|---|---|
| Materials, and the glass workshop if it is not written in RIB | A release whose editor has materials |
| Scenes from the reference film | `vertical3d-v1-reference-project` having assets |
| Simpler capture scripts | The gaps listed in [Design.md](Design.md#what-the-editor-cannot-do-from-a-script). File them as vertical3d issues now |

A new Vertical3D release is its own pull request, following
[Changing the release](Design.md#changing-the-release). Do it between chapters, never during one.

## 5. Print

- [ ] Get the printer's specification before changing anything: bleed on facing pages, inside margin for
      the page count, color space, and PDF standard.
- [ ] Make the full-page pictures at 300 pixels an inch. They are at 150 now.
- [ ] Add a preflight script that checks each picture's resolution at its printed size, the page count, and
      the trim and bleed boxes.
- [ ] A cover file with a spine, and an ISBN if the printer or shop needs one.
- [ ] Order a proof and read it on paper before selling a copy.

## 6. Games

- [ ] Choose the game, then outline the chapters around building it.
- [ ] Decide where its source lives and how CI compiles it against the pinned release, so that code on the
      page is code that builds.
- [ ] Add the design part this volume lacks, a code listing with notes, and test it on one sample spread.
