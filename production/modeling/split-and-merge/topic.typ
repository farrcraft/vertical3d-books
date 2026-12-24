#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let tool(name, icon-name, letter: none, body) = block(above: 0in, below: 0.1in)[
  #icon(icon-name) #h(0.05in)
  #text(font: sans, size: 13pt, weight: "bold", name)
  #if letter != none { h(0.08in); key(letter) }
  #v(-0.02in)
  #body
]

#let row(..steps) = grid(
  columns: (1fr,) * steps.pos().len(),
  column-gutter: 0.16in,
  ..steps.pos().map(((picture, words)) => {
    picture
    caption(..words)
  }),
)

#topic(
  chapter: [Modeling],
  title: "Split and merge",
  accent: accent,
  intro: [
    Splitting gives you an edge where the mesh doesn't have one, such as the ridge of a roof. Merging
    pulls corners together into a single point.
  ],
  v(0.08in) + grid(
    columns: (1fr, 1fr),
    column-gutter: 0.3in,
    tool("Split Edge", "split-edge")[
      Press #key("7") for the Edge mask, select one or more edges, and choose
      #menu("Modify", "Split Edge"). Each one gets a new vertex at its middle.
    ],
    tool("Split Face", "split-face")[
      Press #key("6") for the Vertex mask, select two vertices of the same face, and choose
      #menu("Modify", "Split Face"). A new edge joins them.
    ],
  ) + row(
    (image("images/edges.png", alt: "An orange cube with the Move handles at the center of its top."),
      ([Two edges.], [With the front and back of the top selected, the handles sit between them.])),
    (image("images/split.png", alt: "The cube with a small amber box at the middle of the front and back edges of its top."),
      ([Split.], [Press #key("6"), click the middle of one edge, then hold #key("Left Shift") and click the other.])),
    (image("images/joined.png", alt: "The cube with a new edge across its top, between the two amber boxes."),
      ([Joined.], [Split Face draws the edge, and the top is now two faces.])),
    (image("images/raised.png", alt: "The new edge raised into the ridge of a roof."),
      ([Raised.], [Both vertices are still selected, so press #key("W") and drag the green arrow up.])),
  ) + v(1fr) + [
    === Putting the cut where you want it

    #grid(
      columns: (1fr, 1fr, 1fr, 1fr),
      column-gutter: 0.16in,
      [
        A split always lands in the middle. To move the cut, drag its two vertices along the edges they
        sit on. That keeps the faces around them flat.
      ],
      {
        image("images/slid.png", alt: "The edge across the top of the cube, moved toward its right side.")
        caption([Moved along X.], [Drag the red arrow before you raise the ridge.])
      },
      {
        image("images/lopsided.png", alt: "A roof with a long shallow slope on the left and a short steep one on the right.")
        caption([Then raised.], [One slope is long and shallow, and the other is steep.])
      },
      {
        image("images/unjoined.png", alt: "A roof whose two ends are raised, with a sagging hollow where the ridge should be.")
        caption([#wrong Raised without Split Face.], [There's no ridge between the peaks, so the roof caves in.])
      },
    )
  ] + v(1fr) + grid(
    columns: (1fr, 3in),
    column-gutter: 0.2in,
    align: horizon,
    [
      === The cut across the robot's face

      The visor fills only the upper half of the head because the front was cut in two first. The
      upright edges at either side were split and their new vertices joined.

      After that, the upper face was inset and pushed in like any other. The cut is still there below
      the visor, but you won't see it in a render because the faces on both sides of it lie in the same plane.
    ],
    annotated(fill: white, image("images/head.png", alt: "The robot's head, with an edge running across its front just below the visor."), (
      ((0.665, 0.6), (0.82, 0.6), [the cut]),
    )),
  ),
)[
  #tool("Merge Vertices", "merge", letter: "J")[
    Under the Vertex mask, select the corners you want to bring together and press #key("J"). They meet at
    the average of their positions, and the vertex that's left stays selected. To put it
    somewhere else, press #key("W").
  ]
  #row(
    (image("images/two.png", alt: "The cube with amber boxes at the two front corners of its top."),
      ([Two corners.], [They share the front edge of the top.])),
    (image("images/two-merged.png", alt: "The cube with those corners brought together, which makes the front a triangle."),
      ([Merged.], [The edge is gone, and the front and top are triangles.])),
    (image("images/four-merged.png", alt: "A pyramid with an amber box at its point."),
      ([All four top corners.], [The top face goes too, which leaves a pyramid.])),
    (image("images/across.png", alt: "The cube with amber boxes at two opposite corners of its top."),
      ([#wrong Opposite corners.], [This is refused, because it would fold the face onto itself.])),
  )

  #v(1fr)
  === Cutting all the way around

  No single command cuts a ring around a mesh, so you make one a face at a time. Split all the upright
  edges together, then join the new vertices in pairs. After each Split Face, hold #key("Left Shift"),
  click the vertex you're finished with to drop it, and click the next one along. Orbit with the middle
  mouse button to reach the back.

  #v(0.04in)
  #row(
    (image("images/belt-split.png", alt: "The cube with amber boxes halfway up its upright edges."),
      ([Four edges split.], [There are four new vertices, one of them out of sight.])),
    (image("images/belt-first.png", alt: "The cube with an edge across the middle of its front."),
      ([The first face.], [Its two vertices stay selected, ready for the next one.])),
    (image("images/belt-joined.png", alt: "The cube with a line of edges around its middle."),
      ([The ring closed.], [Select its four vertices again.])),
    (image("images/belt-scaled.png", alt: "The cube with its middle pushed out wider than its top and bottom."),
      ([Scaled out.], [Press #key("R") and drag the middle box right.])),
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([When Split Face is refused], accent: accent)[
      It needs exactly two vertices, and the notice tells you how many you have. A third is easy to
      pick up with a rectangle, which also selects vertices you can't see.

      Two vertices that already have an edge between them are refused as well, since there is nothing
      to cut.
    ],
    panel([Clearing up a forgotten extrude], accent: accent)[
      An extrude you never moved leaves two vertices at each corner of the face. If it's too late to
      undo, drag a small rectangle around one corner under the Vertex mask and press #key("J"). Do the
      same at the other corners, and the extra faces are gone.
    ],
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1.25in),
    column-gutter: 0.3in,
    align: horizon,
    panel([Try it: make an obelisk], accent: accent)[
      + Press #key("1") for a cube, then #key("8") for the Face mask, and click the top.
      + Press #key("W") and drag the green arrow up until the cube is about twice as tall.
      + Choose #menu("Modify", "Extrude Face") and drag the green arrow up again, by less this time. This
        is the height of the point.
      + Press #key("6") and drag a rectangle around the four top corners.
      + Press #key("J").
    ],
    image("images/obelisk.png", alt: "A tall orange post with a pointed top."),
  )
]
