#import "/shared/design/book.typ": *
#import "../accent.typ": accent

/// A number that ties a part of the picture to its note.
#let mark(n) = box(
  width: 0.17in,
  height: 0.17in,
  radius: 50%,
  fill: accent,
  stroke: 0.7pt + white,
  align(center + horizon, text(font: sans, size: 8pt, weight: "bold", fill: white, str(n))),
)

/// The editor's window with numbers on it. A number in `above` is (n, from, to), and brackets a stretch of
/// the top bar. One in `inside` is (n, x, y). All are in the picture's own pixels, 1280 by 860.
#let numbered(picture, above: (), inside: ()) = layout(size => {
  let unit = size.width / 1280
  let head = 0.27in
  let half = 0.085in
  block(width: size.width, height: head + 860 * unit, {
    place(top + left, dy: head, picture)
    for (n, from, to) in above {
      place(top + left, dx: from * unit, dy: head - 0.05in, line(length: (to - from) * unit, stroke: 1pt + accent))
      place(top + left, dx: (from + to) / 2 * unit - half, dy: 0in, mark(n))
    }
    for (n, x, y) in inside {
      place(top + left, dx: x * unit - half, dy: head + y * unit - half, mark(n))
    }
  })
})

#let note(n, label, body) = grid(
  columns: (auto, 1fr),
  column-gutter: 0.09in,
  align: top,
  mark(n),
  pad(top: 0.025in, caption(label, body)),
)

/// A button of the tool shelf, with its key if it has one.
#let button(name, label, letter: none) = align(center, {
  icon(name, size: 0.34in)
  v(-0.03in)
  text(font: sans, size: 8.4pt, weight: "semibold", label)
  if letter != none {
    v(-0.05in)
    key(letter)
  }
})

#topic(
  chapter: [Getting started],
  title: "A tour of the window",
  accent: accent,
  intro: [
    This is the #ui("Modelling") workspace with the robot open and its body selected. You'll do most of
    your building here, so it's the one to learn first.
  ],
  numbered(
    image("images/window.png", width: 100%, alt: "The editor's window. A bar of menus and tabs runs along the top and a column of tool buttons down the left. Four views of the robot fill the middle, the outliner and the properties editor are on the right, and a status bar runs along the bottom."),
    above: ((1, 6, 496), (2, 512, 878), (3, 1030, 1274)),
    inside: ((4, 15, 392), (5, 610, 545), (6, 1215, 112), (7, 1200, 314), (8, 760, 846)),
  ) + v(1fr) + grid(
    columns: (1fr, 1fr),
    column-gutter: 0.3in,
    row-gutter: 0.15in,
    note(1, [The menus.], [Where an item has a key, the menu shows it. The cube at the far left is a menu too, with
      #ui("Quit") in it.]),
    note(2, [The workspaces.], [Each tab arranges the window for a different job. The scene stays the same.]),
    note(3, [The project and the search.], [An amber dot means you have changes to save. Press #key("F3") to
      find a command by typing part of its name.]),
    note(4, [The tool shelf.], [Rest the cursor on a button to see its name. The one in use is blue.]),
    note(5, [The views.], [Front, Top, and Left are flat, with no perspective, which makes them good for lining
      things up. The fourth is the one you orbit.]),
    note(6, [The outliner.], [Every item in the scene, by name. Click a row to select the item, or click its eye to
      hide it.]),
    note(7, [The properties editor.], [The numbers behind whatever is selected. Drag across one to change it, or
      click it and type.]),
    note(8, [The status bar.], [On the left, what each mouse button does right now. On the right, what you have
      selected.]),
  ) + v(1fr) + panel([Try it: move the head, then add a cube], accent: accent)[
    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.3in,
      [
        + Click #ui("Head") in the outliner. An amber outline appears around it in all four views.
        + Drag across the #ui("Y") field under #ui("Translation"), and watch the head slide up and down.
      ],
      [
        #set enum(start: 3)
        + Press #key("Ctrl") #key("Z") to put it back.
        + Press #key("F3"), type `cube`, and press #key("Enter") to add one. #key("Ctrl") #key("Z") takes that
          back too.
      ],
    )
  ] + v(0.05in),
)[
  === Point at a view before you press a key

  #grid(
    columns: (1fr, 3.3in),
    column-gutter: 0.25in,
    [
      A key such as #key("G"), which hides the grid, acts on the view under the cursor. A blue outline shows
      which one that is. If the grid goes from the wrong view, press #key("G") again to bring it back, then
      move the cursor and try once more.

      The menus along the top use the last view you pointed at. Those in a view's own header always act on
      that view.
    ],
    {
      annotated(
        image("images/header.png", alt: "The top of the Perspective view, with the menus in its header."),
        (
          ((0.056, 0.19), (0.056, 0.45), [Editor]),
          ((0.175, 0.19), (0.175, 0.45), [Camera]),
          ((0.34, 0.19), (0.34, 0.45), [Shading]),
          ((0.48, 0.19), (0.48, 0.45), [Mask]),
          ((0.6, 0.19), (0.6, 0.45), [Overlays]),
        ),
      )
      caption([A view's header.], [Three of the menus are named for the choice you've made. The button at the
        far right fills the window with this view.])
    },
  )

  #v(0.08in)
  #grid(
    columns: (1fr,) * 5,
    column-gutter: 0.16in,
    caption([Editor], [swaps the view for something else, such as the outliner.]),
    caption([Camera], [picks the side you look from, or a camera in the scene.]),
    caption([Shading], [sets how meshes are drawn, from outlines to a live render.]),
    caption([Mask], [decides whether a click selects an item, a face, an edge, or a vertex.]),
    caption([Overlays], [hides the grid, the handles, or a whole kind of item.]),
  )

  #v(1fr)
  === The tool shelf

  #grid(
    columns: (1fr,) * 11,
    button("select", [Select], letter: "Q"),
    button("move", [Move], letter: "W"),
    button("rotate", [Rotate], letter: "E"),
    button("scale", [Scale], letter: "R"),
    button("draw-joints", [Draw Joints], letter: "D"),
    button("brush", [Paint Weights], letter: "B"),
    button("extrude", [Extrude Face]),
    button("inset", [Inset Face], letter: "I"),
    button("split-face", [Split Face]),
    button("split-edge", [Split Edge]),
    button("merge", [Merge Vertices], letter: "J"),
  )

  #v(0.04in)
  The first six stay on until you pick another. The last five change the parts of a mesh you have
  selected, once for each click. The chapter on modeling covers all of them except #ui("Draw Joints") and
  #ui("Paint Weights"), which are for bending a character.

  #v(1fr)
  === Three more workspaces

  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/animation.png", alt: "Two views of the robot side by side, with a timeline along the bottom that has four keys on it.")
      caption([Animation.], [The timeline runs along the bottom, with the graph editor and the console in tabs
        beside it.])
    },
    {
      image("images/shading.png", alt: "The robot in a shaded view and a rendered view, with a list of materials and a material's settings on the right.")
      caption([Shading.], [For making materials. The second view is rendered by moya and keeps up as you work.])
    },
    {
      image("images/rendering.png", alt: "A finished render of the robot, with the render settings on the right.")
      caption([Rendering.], [The latest render, beside the settings for its size and quality.])
    },
  )

  #v(0.04in)
  The fifth, #ui("Perspective"), is a single large view. #key("Ctrl") #key("Page Down") steps through all of
  them.

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([Making room], accent: accent)[
      Drag the gap between two areas to resize them. Double-click it to make them equal again.

      The first menu in an area's header can put a different editor there, split the area in two, or join it
      to the one beside it.
    ],
    panel([Putting it all back], accent: accent)[
      The editor remembers how you leave each workspace, even after you quit. If a panel has gone missing,
      choose #menu("Window", "Reset Workspace").

      That only resets the workspace you're looking at. It doesn't touch your scene.
    ],
  )
]
