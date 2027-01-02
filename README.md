# The Vertical3D books

Illustrated user documentation for [Vertical3D](https://github.com/farrcraft/vertical3d), in two
volumes that share one design.

| Volume | For | State |
|---|---|---|
| [Production](production/OUTLINE.md) | Artists using the editor and moya, the renderer | A sample: a cover and contents, five chapter openings, nineteen topics, and a workshop |
| [Games](games/OUTLINE.md) | Developers writing a game with the api libraries | An outline |

The reference manual stays in the vertical3d repository, and is published at
https://farrcraft.github.io/vertical3d/. These books teach, and link to it for the details. They
describe one release of Vertical3D, the one pinned in [shared/tools.json](shared/tools.json).

**Read it:** [the latest Production PDF](https://github.com/farrcraft/vertical3d-books/releases/latest/download/vertical3d-production.pdf).
The models it uses are on [the same release](https://github.com/farrcraft/vertical3d-books/releases/latest), and
[CHANGELOG.md](CHANGELOG.md) says what is in each version.

## Build a volume

You need Windows, Node 26, and Git LFS.

```
npm ci
node scripts/tools.ts           # fetch the pinned Typst and Vertical3D into .tools/
node scripts/build.ts           # out/production.pdf, for the screen
node scripts/build.ts --print   # out/production-print.pdf, with bleed for a printer
```

The pictures are committed, so a build does not make them. To make them again:

```
node scripts/pictures.ts                    # every picture
node scripts/pictures.ts move-rotate-scale  # those whose path contains the text
node scripts/pictures.ts --check            # make nothing, and list the pictures that are out of date
```

## Layout

| Path | Holds |
|---|---|
| `production/`, `games/` | The volumes. A chapter is a directory, and each of its topics is one inside it |
| `shared/design/` | The page design both volumes use |
| `shared/models/` | Scenes several pictures use, as editor scripts |
| `shared/fonts/`, `shared/icons/` | The only fonts a build uses, and the editor's icons |
| `shared/tools.json` | The versions of Typst and Vertical3D, and nowhere else |
| `scripts/` | Fetching the tools, making the pictures, building the PDFs |
| `docs/` | [Roadmap.md](docs/Roadmap.md), what is left to do. [Design.md](docs/Design.md), how to write a topic. [Research.md](docs/Research.md), the research behind the books. [Releasing.md](docs/Releasing.md), how to publish a volume |

## License

Text and pictures are under CC BY-SA 4.0, and code under MIT. [LICENSE](LICENSE) says which is which.
