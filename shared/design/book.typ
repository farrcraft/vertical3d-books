// The design both volumes share: the page, the type, and the parts a topic is made of.
// docs/Design.md says how to use it.

#let serif = "Source Serif 4"
#let display = "Source Serif 4 Display"
#let sans = "Source Sans 3"

#let ink = rgb("#23262b")
#let quiet = rgb("#6a7078")
#let screen = rgb("#2a2b30") // the editor's own background

#let print = sys.inputs.at("print", default: "false") == "true"
#let bleed = if print { 0.125in } else { 0in }
#let band = 0.42in

/// The Vertical3D release the books describe.
#let release = json("/shared/tools.json").vertical3d.version

/// The name as the editor's window and menus show it, for a title or a cover. Running text says Vertical3D.
#let brand = "Vertical|3D"

#let repository = "https://github.com/farrcraft/vertical3d-books"
#let manual = "https://farrcraft.github.io/vertical3d/"
/// A link that shows its address, without the part a reader doesn't need to type.
#let address(url) = link(url, url.trim("https://", at: start).trim("/", at: end))

#let titles(title, subtitle, fill: quiet) = {
  // the brand never breaks at its bar, and takes "with" onto its line
  show "with " + brand: box
  block(below: 0.34in, {
    set par(leading: 0.5em)
    text(font: display, size: 40pt, weight: "light", title)
  })
  text(font: sans, size: 13pt, fill: fill, subtitle)
}

/// A picture over the whole page and its bleed, given the page's left and top margins. It goes in the page's
/// body because a PDF marks a page's background as decoration, and a screen reader would skip its alt text.
#let full-page(picture, left: 0in, top: 0in) = place(
  std.top + std.left,
  dx: -left - bleed,
  dy: -top - bleed,
  block(width: 8in + 2 * bleed, height: 10in + 2 * bleed, picture),
)

/// The back of the title page: the edition, the license, and where to report a mistake.
#let colophon(title, version, about) = page(footer: none, margin: (inside: 0.9in, outside: 1.6in, y: 0.9in), {
  set text(font: sans, size: 9pt)
  set par(leading: 0.6em, spacing: 1em)
  set heading(outlined: false)
  show heading.where(level: 1): it => block(below: 5.4pt, text(size: 10pt, weight: "bold", it.body))
  show heading.where(level: 2): it => block(above: 16.2pt, below: 6.3pt, text(size: 10pt, weight: "bold", it.body))
  v(1fr)
  [
    #heading(level: 1, title)
    Version #version, for Vertical3D #release

    #about

    == Found a mistake?

    Report it at #address(repository + "/issues"). Give the version above and the page number. If the
    program doesn't do what the book says, include the version of Vertical3D you have, because a later
    release may behave differently.

    == License

    Copyright © 2026 Joshua Farr

    The text and pictures are licensed under the Creative Commons Attribution-ShareAlike 4.0
    International license, at #address("https://creativecommons.org/licenses/by-sa/4.0/"). You may copy,
    change, and sell them if you give credit, link to the license, say what you changed, and share your
    version under the same license.

    The robot, the editor's icons, and the scripts that make the pictures are under the MIT license. They
    are at #address(repository), along with the source of the book.

    == How it was made

    The pictures were made with Vertical3D's editor and its renderer, moya. The pages were laid out with Typst
    and set in Source Serif 4 and Source Sans 3.
  ]
})

/// The table of contents, built from the marks that chapter() and spreads() leave. A topic whose chapter
/// has no opening pages yet starts a group of its own.
#let contents() = page(margin: (inside: 0.9in, outside: 1.4in, top: 0.9in, bottom: 0.7in))[
  #heading(level: 1, outlined: false, text(font: display, size: 38pt, weight: "light")[Contents])
  #v(0.2in)
  #context {
    let row(at, size, fill, weight, body) = link(at, grid(
      columns: (0.5in, 1fr),
      text(font: sans, size: size, weight: "bold", fill: fill, str(counter(page).at(at).first())),
      text(font: sans, size: size, weight: weight, body),
    ))
    let current = none
    for mark in query(<contents-entry>) {
      let entry = mark.value
      let at = mark.location()
      if entry.chapter != current {
        current = entry.chapter
        v(0.22in)
        let name = text(fill: entry.accent, current)
        if entry.title == none {
          row(at, 13pt, entry.accent, "bold", name)
        } else {
          pad(left: 0.5in, text(font: sans, size: 13pt, weight: "bold", name))
        }
        v(0.02in)
      }
      if entry.title != none { row(at, 10.5pt, quiet, "regular", entry.title) }
    }
  }
]

/// The whole volume. The screen build opens on the cover. The print build has a plain title page in its
/// place, because a printer takes the cover as a file of its own, so the page numbers are the same in both.
#let volume(title: none, subtitle: none, version: none, edition: none, cover: none, about: none, body) = {
  set document(title: title)
  set page(
    width: 8in,
    height: 10in,
    bleed: bleed,
    margin: (inside: 0.75in, outside: 0.8in, top: 0.6in, bottom: 0.7in),
    footer: context {
      set text(font: sans, size: 8pt, fill: quiet)
      let number = counter(page).get().first()
      align(if calc.even(number) { left } else { right }, str(number))
    },
  )
  set text(font: serif, size: 9.6pt, fill: ink, lang: "en", region: "US")
  set par(leading: 0.62em, spacing: 0.85em)
  set enum(numbering: n => text(font: sans, weight: "bold", str(n)), spacing: 0.7em)
  show heading.where(level: 3): it => block(above: 1.2em, below: 0.95em, text(font: sans, size: 12pt, weight: "bold", it.body))

  let made-for = [#edition for #brand #release]
  if print {
    page(footer: none, margin: 0.9in)[
      #v(2.2in)
      #titles(title, subtitle)
      #v(1fr)
      #text(font: sans, size: 9pt, fill: quiet, made-for)
    ]
  } else {
    page(footer: none, margin: (x: 0.75in, top: 0.75in, bottom: 0.6in))[
      #full-page(cover, left: 0.75in, top: 0.75in)
      #titles(title, subtitle, fill: ink)
      #v(1fr)
      #text(font: sans, size: 10pt, weight: "semibold", made-for)
    ]
  }
  colophon(title, version, about)
  contents()
  body
}

/// A chapter: a full-page picture on the left, facing its title page on the right.
#let chapter(number: none, title: none, accent: ink, picture: none, body) = {
  pagebreak(weak: true, to: "even")
  page(footer: none, margin: 0in, full-page(picture))
  page(footer: none, margin: (inside: 0.9in, outside: 1.4in, y: 0.9in))[
    #metadata((chapter: title, title: none, accent: accent)) <contents-entry>
    #v(2.4in)
    #text(font: sans, size: 11pt, weight: "bold", fill: accent)[Chapter #number]
    #v(-0.05in)
    #heading(level: 1, text(font: display, size: 38pt, weight: "light", title))
    #v(0.25in)
    #set text(size: 11pt)
    #body
  ]
}

/// The pages of a topic or a workshop: the title and introduction on the first, a left-hand page, and
/// the band that names it down the outer edge of every left-hand page. The build stops at a page whose
/// content runs over onto another.
#let spreads(kind, chapter: none, title: none, accent: ink, intro: none, aside: none, pages) = {
  let edge = context if calc.even(here().page()) {
    place(top + left, rect(width: band + bleed, height: 100%, fill: accent, stroke: none))
    place(top + left, dx: bleed, dy: bleed + 0.6in, box(width: band, align(center, rotate(-90deg, reflow: true, {
      set text(font: sans, size: 9pt, fill: white)
      [#title #h(0.9em) #text(weight: "bold", upper(chapter))]
    }))))
  }
  let heading-block = [
    #counter("step").update(0)
    #heading(level: 2, text(font: display, size: 29pt, weight: "semibold", title))
    #v(0.12in)
    #grid(
      columns: (1fr, auto),
      column-gutter: 0.3in,
      {
        set text(font: sans, size: 12pt, weight: "light")
        set par(leading: 0.6em)
        intro
      },
      aside,
    )
    #v(0.08in)
  ]
  pagebreak(weak: true, to: "even")
  for (index, body) in pages.enumerate() {
    page(background: edge)[
      #metadata(none) <page-start>
      #if index == 0 [
        #metadata((chapter: chapter, title: title, accent: accent)) <contents-entry>
        #heading-block
      ]
      #body
      #context {
        let starts = query(selector(<page-start>).before(here()))
        if starts.len() > 0 {
          let start = starts.last().location().page()
          assert(here().page() == start, message: "page " + str(index + 1) + " of the " + kind + " '" + title + "' runs over onto the next page")
        }
      }
    ]
  }
}

/// A topic: one spread.
#let topic(chapter: none, title: none, accent: ink, intro: none, aside: none, left-page, right-page) = spreads(
  "topic",
  chapter: chapter,
  title: title,
  accent: accent,
  intro: intro,
  aside: aside,
  (left-page, right-page),
)

/// A workshop: a project carried through as many spreads as it needs. Each page is an argument of its
/// own, and the build stops if they are an odd number.
#let workshop(chapter: none, title: none, accent: ink, intro: none, aside: none, ..pages) = {
  let pages = pages.pos()
  assert(
    pages.len() > 0 and calc.even(pages.len()),
    message: "the workshop '" + title + "' has " + str(pages.len()) + " pages, and needs an even number",
  )
  spreads("workshop", chapter: chapter, title: title, accent: accent, intro: intro, aside: aside, pages)
}

/// One step of a project: its picture, a title, and what to do. The steps of a topic or a workshop are
/// numbered in order, from its first page to its last.
#let step(picture, title, body) = {
  picture
  v(-0.03in)
  counter("step").step()
  text(font: sans, size: 11pt, weight: "bold")[#context counter("step").display("1")#h(0.5em)#title]
  set text(size: 9pt)
  set par(leading: 0.55em, spacing: 0.7em)
  parbreak()
  body
}

/// Values to type into the properties editor, as (field, value) pairs.
#let values(..rows) = block(width: 100%, above: 0.09in, below: 0.09in, fill: luma(94%), radius: 3pt, inset: (x: 0.09in, y: 0.08in), {
  set text(font: sans, size: 8.4pt)
  grid(
    columns: (auto, 1fr),
    column-gutter: 0.12in,
    row-gutter: 0.075in,
    ..rows.pos().map(((field, value)) => (text(weight: "semibold", field), align(right, value))).flatten(),
  )
})

/// A caption: a bold label, then one to three sentences.
#let caption(label, body) = block(above: 0.5em, {
  set text(font: sans, size: 8.4pt)
  set par(leading: 0.5em)
  [*#label* #body]
})

/// A picture with leader lines. Each note is (at, to, body): the point described and where its
/// label starts, both as fractions of the picture's width and height. End a line just short of the
/// part it describes, so the line does not cover it.
#let annotated(picture, notes, fill: white) = layout(size => {
  let shown = block(width: size.width, picture)
  let height = measure(shown).height
  block(width: size.width, height: height, clip: true, {
    place(top + left, shown)
    for (at, to, body) in notes {
      let point((x, y)) = (x * size.width, y * height)
      let (x, y) = point(to)
      place(top + left, line(start: point(at), end: (x, y), stroke: 0.6pt + fill))
      place(top + left, dx: x + 2.5pt, dy: y - 4pt, text(font: sans, size: 7.4pt, weight: "semibold", fill: fill, body))
    }
  })
})

/// A key of the keyboard.
#let key(name) = box(
  inset: (x: 3.2pt),
  outset: (y: 2.2pt),
  radius: 2pt,
  stroke: 0.6pt + quiet,
  text(font: sans, size: 0.84em, weight: "semibold", name),
)

/// A path through the menus.
#let menu(..items) = text(font: sans, weight: "semibold", size: 0.96em, items.pos().join([ #sym.gt ]))

/// Any other label the editor shows, spelled as the editor spells it.
#let ui(label) = text(font: sans, weight: "semibold", size: 0.96em, label)

/// One of the editor's icons, as the tool shelf shows it. It has no alt text, so put the tool's name beside it.
#let icon(name, size: 0.24in, fill: screen) = box(
  fill: fill,
  radius: 2.5pt,
  inset: size * 0.2,
  baseline: 25%,
  pdf.artifact(image("/shared/icons/" + name + ".svg", height: size * 0.6)),
)

#let verdict(color, mark) = {
  box(fill: color, radius: 2pt, inset: (x: 2.5pt), outset: (y: 1.5pt), text(font: sans, weight: "bold", fill: white, mark))
  h(0.35em)
}
/// Marks for a wrong way and a right way shown together.
#let wrong = verdict(rgb("#b3261e"), sym.times)
#let right-way = verdict(rgb("#1d7a4c"), sym.checkmark)

/// A box set apart from the text, such as a tip or something to try.
#let panel(title, accent: ink, body) = block(
  width: 100%,
  fill: accent.lighten(90%),
  stroke: (left: 2.5pt + accent),
  inset: (x: 0.14in, y: 0.12in),
  {
    set text(font: sans, size: 9pt)
    text(weight: "bold", size: 10.5pt, fill: accent.darken(15%), title)
    parbreak()
    body
  },
)
