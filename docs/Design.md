# How the books are made

## The page

- **Trim size 8 by 10 inches**, with 0.125 inches of bleed in the print build. Every page is designed
  for print and also read on screen.
- **One topic, one spread.** A topic starts on a left-hand page and fills exactly two pages.
- **A workshop takes as many spreads as its project needs.** It also starts on a left-hand page, and its
  number of pages is even. The first page shows the finished picture, and every major step has a picture
  of its own.
- **A volume opens with three pages**: the cover, a copyright page, and the contents. The print build has a
  plain title page where the cover goes, because a printer takes the cover as a separate file, so a page
  has the same number in both builds.
- **The name is Vertical|3D on a cover, in a volume's title, and in the editor's own labels.** Everywhere
  else it is Vertical3D, as in vertical3d's manual. `brand` in `shared/design/book.typ` holds the first form.
- **A chapter opens on a spread too**: a full-page picture on the left, its title on the right.
- **A colored band** down the outer edge of a left-hand page names the topic or workshop and its chapter.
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
| `volume` | The whole book: its title, its version, the cover picture, and a note for the copyright page |
| `topic` | The spread: title, introduction, an optional aside, then the left and right pages |
| `workshop` | The same for a workshop, with each of its pages as an argument of its own |
| `step` | One step of a project: a picture, a title, and what to do. Steps are numbered from the first page of a topic or workshop to its last |
| `values` | Fields of the properties editor and what to type into them |
| `annotated` | A picture with leader lines, placed by fractions of its width and height |
| `caption` | A bold label and one to three sentences |
| `panel` | A tinted box, for tips and for something to try |
| `key`, `menu`, `ui`, `icon` | A key, a menu path, any other label in the editor, a tool's icon |
| `wrong`, `right-way` | Marks for a pair of pictures |

The build stops at a page that runs over onto the next one, and names it. It also stops if a workshop has
an odd number of pages.

The screen build meets PDF/UA-1, the standard for accessible PDFs, so it also stops at a picture without alt
text and at a heading that skips a level. Write alt text that says what the picture shows, for someone who
can't see it, and leave the explaining to the caption. An `icon` has none, because the tool's name is always
beside it. Don't put a picture in a page's background, which a screen reader skips. Use `full-page`.

The build fills in the contents page from the chapters, topics, and workshops in `book.typ`.

To add a topic or a workshop, make a directory in its chapter with `topic.typ` and `pictures.ts`, and include it
from the volume's `book.typ`.

## Versions

Each volume has a version of its own, set in its `book.typ` and tagged with the volume's name, such as
`production-v0.1.0`. The cover names the Vertical3D release the volume describes. [Releasing.md](Releasing.md)
says how a version is published.

## The pictures

A topic's `pictures.ts` lists what to make. There are two kinds.

- **A capture** is the editor's own window, cropped. Use a window about 900 pixels wide: the handles are
  a fixed size in pixels, so a larger window makes them small on the page. It shows one view, unless it
  sets `layout: 'shipped'` for the whole window as a new user sees it, or lists areas of its own there, such as a
  view beside the outliner. `cameras` aims and zooms the flat views.
- **A render** builds the scene in the editor, exports it as RIB, and renders it with moya under the
  book's lights. It is cut out on white unless it names a set of its own. Anything without a material
  gets the book's slightly glossy surface. With `set: 'exported'` it keeps the scene's own lights and
  surfaces instead, for a picture that has to match what the reader's own render will show. A mesh that
  wears a material of the editor's keeps it in every set. White all around washes out metal and glass, so
  the pictures of materials stand in the set in `production/materials/studio.ts`.

A picture can use a file that ships with the release, such as an example's images. A render's script reads
it from `../../stage/data`, and a capture's from `../../../../stage/data`, because a relative path starts at the
project's directory.

Aim for 300 pixels an inch: 600 pixels for a third of the page's width. A full-page picture is made at
150 for now, because moya takes minutes on it.

The editor runs with its home directory in `out/home`, so making a picture neither reads nor changes
your own settings and projects.

`pictures.json`, beside each `pictures.ts`, records what every picture was made from. `npm run check`
fails when the release, the model, the picture's entry, or the book's lights have changed since, or when
an image was edited by hand. The script writes the file, so commit it with the images. Changing a model
in `shared/models/` makes every picture that uses it out of date. A change to how `scripts/pictures.ts`
runs the programs isn't noticed, so make the pictures again after one.

### What the editor cannot do from a script

These hold for release 0.4.0. Each has a workaround in place, and is worth raising in vertical3d.

| Missing | Workaround |
|---|---|
| A command that selects items | Move one face of each item by nothing, which selects the item, then choose the Object mask |
| A command that aims a view, or switches off the grid | The view's camera is written into the release's `cameras.json` before each capture. The grid stays |
| A capture without notices | The capture waits 420 frames, until the last notice has faded |
| A command that sets an item's parent | The items are placed where the parent would have carried them |
| A command that checks a curve's Ribbons, or sets its Width | The curve is exported as USD and imported again, which turns Ribbons on. Its scale makes it wider |
| A command that chooses a material or a pattern node | Selecting an item chooses the material in its first slot. A node can't be chosen, so its Node tab stays empty |
| A command that moves the pattern graph, or opens its Add tab | The nodes are placed around the middle, and the area is made wide enough for them |
| A command that clears **Shown in renders** | The picture's script leaves the item out |
| Hiding a group's box | Models are left ungrouped, unless the picture is about groups |

## Changing the release

1. Change the version and digest in `shared/tools.json`, and run `node scripts/tools.ts`.
2. Export a scene as RIB from both releases and compare the files. `relight()` in `scripts/pictures.ts`
   edits the export, and 0.3.0 changed the line that sets the surface.
3. Make every picture, and look at each page. `npm run check` fails until they are all made.
4. Read the release's changelog against the text, and against the limits listed here and in the outlines.

## Typst

The books use Typst, tried at 0.15.1. It has bleed with a PDF trim box, grids, placed content and drawing. Its
HTML output is still marked experimental, so the books are PDFs and the website stays with mdBook.
