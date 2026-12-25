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

/// The whole volume.
#let volume(title: none, subtitle: none, body) = {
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

  page(footer: none, margin: 0.9in)[
    #v(2.2in)
    #text(font: display, size: 40pt, weight: "light", title)
    #v(0.1in)
    #text(font: sans, size: 13pt, fill: quiet, subtitle)
    #v(1fr)
    #text(font: sans, size: 9pt, fill: quiet)[For Vertical3D #release]
  ]
  body
}

/// A chapter: a full-page picture on the left, facing its title page on the right.
#let chapter(number: none, title: none, accent: ink, picture: none, body) = {
  pagebreak(weak: true, to: "even")
  page(footer: none, margin: 0in, background: picture)[]
  page(footer: none, margin: (inside: 0.9in, outside: 1.4in, y: 0.9in))[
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
      #if index == 0 { heading-block }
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

/// One of the editor's icons, as the tool shelf shows it.
#let icon(name, size: 0.24in, fill: screen) = box(
  fill: fill,
  radius: 2.5pt,
  inset: size * 0.2,
  baseline: 25%,
  image("/shared/icons/" + name + ".svg", height: size * 0.6),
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
