# How the books are made

## The page

- **Trim size 8 by 10 inches**, with 0.125 inches of bleed in the print build. Every page is designed
  for print and also read on screen.
- **One topic, one spread.** A topic starts on a left-hand page and fills exactly two pages.
- **A chapter opens on a spread too**: a full-page picture on the left, its title on the right.
- **A colored band** down the outer edge of a topic's left-hand page names the topic and the chapter.
  Each chapter has one accent color, in its `accent.typ`.
- **Pictures carry the explanation.** Show the tool and its result, the wrong way beside the right
  way, or one object under each setting, in place of a paragraph.
- **Labels and leader lines are drawn in the layout**, never in the image.

The type is Source Serif 4 for text, its display cut for titles, and Source Sans 3 for captions, labels
and panels. The opening paragraph of a topic is set large, with no drop cap, because Typst has no
built-in way to wrap text around one.

## The parts of a topic

`shared/design/book.typ` defines them:

| Part | Use |
|---|---|
| `topic` | The spread: title, introduction, an optional aside, then the left and right pages |
| `annotated` | A picture with leader lines, placed by fractions of its width and height |
| `caption` | A bold label and one to three sentences |
| `panel` | A tinted box, for tips and for something to try |
| `key`, `menu`, `ui`, `icon` | A key, a menu path, any other label in the editor, a tool's icon |
| `wrong`, `right-way` | Marks for a pair of pictures |

To add a topic, make a directory in its chapter with `topic.typ` and `pictures.ts`, and include it
from the volume's `book.typ`.

## The pictures

A topic's `pictures.ts` lists what to make. There are two kinds.

- **A capture** is the editor's own window, cropped. Use a window about 900 pixels wide: the handles are
  a fixed size in pixels, so a larger window makes them small on the page.
- **A render** builds the scene in the editor, exports it as RIB, and renders it with moya under the
  book's lights. It is cut out on white unless it names a set of its own.

Aim for 300 pixels an inch: 600 pixels for a third of the page's width. A full-page picture is made at
150 for now, because moya takes minutes on it.

The editor runs with its home directory in `out/home`, so making a picture neither reads nor changes
your own settings and projects.

### What the editor cannot do from a script

These hold for release 0.2.1. Each has a workaround in place, and is worth raising in vertical3d.

| Missing | Workaround |
|---|---|
| A command that selects items | Move one face of each item by nothing, which selects the item, then choose the Object mask |
| A command that aims a view, or switches off the grid | The view's camera is written into the release's `cameras.json` before each capture. The grid stays |
| A capture without notices | The capture waits 420 frames, until the last notice has faded |
| Hiding a group's box | Models are left ungrouped |

## Changing the release

1. Change the version, address and digest in `scripts/tools.ts`, and the paths in
   `scripts/lib/paths.ts` and `shared/models/tsconfig.json`.
2. Change the release in each volume's `book.typ`, and in the README and CLAUDE.md.
3. Make every picture, and look at each page.
4. Read the release's changelog against the text.

## Typst

The books use Typst 0.15.1. It has bleed with a PDF trim box, grids, placed content and drawing. Its
HTML output is still marked experimental, so the books are PDFs and the website stays with mdBook.
