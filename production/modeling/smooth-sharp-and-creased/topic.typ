#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let tool(name, body) = block(above: 0in, below: 0.1in)[
  #text(font: sans, size: 13pt, weight: "bold", name)
  #v(-0.02in)
  #body
]

#topic(
  chapter: [Modeling],
  title: "Smooth, sharp, and creased",
  accent: accent,
  intro: [
    A cylinder has only eight sides, but it can be lit as if it were round. Shading changes how light
    falls across the faces and leaves the shape alone.
  ],
  v(0.16in) + tool("Shade Smooth and Shade Flat")[
    A new mesh is flat, so every face shows. To smooth one, select it and press #key("8") for the Face
    mask. Start a drag in empty space and draw a rectangle around the whole mesh, which picks up the faces
    at the back too. Then choose #menu("Modify", "Shade Smooth"). #menu("Modify", "Shade Flat") undoes
    it. Neither one has a key, but you can press #key("F3") and type its name.
  ] + v(0.04in) + grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/flat.png", alt: "An orange cylinder with eight sides, each a different shade.")
      caption([Flat.], [Each side is one even tone, and the light changes at the edges.])
    },
    {
      image("images/smooth.png", alt: "The same cylinder with the light blending from one side to the next.")
      caption([Smooth.], [The tone runs across the edges. The lines you see are the wireframe, which isn't rendered.])
    },
    {
      image("images/one-face.png", alt: "The cylinder looking as flat as it did at first.")
      caption([#wrong One face smoothed.], [It has no smooth face beside it to blend with, so it looks the same as before.])
    },
  ) + v(1fr) + [
    === Adding sides when the outline shows

    #grid(
      columns: (1fr, 1.55in, 1.55in),
      column-gutter: 0.2in,
      [
        Smoothing can't hide the corners around the rim, and a render may show thin black edges down
        the sides. More sides help with both.

        Press #key("7") and drag a rectangle around the top rim, then hold #key("Left Shift") and do the
        same at the bottom. Choose #menu("Modify", "Split Edge"), and join each new vertex to the one below
        it with #menu("Modify", "Split Face"). Select all the new vertices, press #key("R"), and drag the
        red box and then the blue one until the rim is even.
      ],
      {
        image("images/eight-sides.png", alt: "A render of the smooth cylinder. Its rim has eight corners, and there are black slivers down both sides.")
        caption([Eight sides.], [The wall looks round, but the rim doesn't. Its black edges are easy to spot.])
      },
      {
        image("images/sixteen-sides.png", alt: "The cylinder with sixteen sides and a much rounder rim.")
        caption([Sixteen.], [The new faces are smooth already, because they copy the ones they were cut from.])
      },
    )
  ] + v(1fr) + [
    === Leaving boxes flat

    #grid(
      columns: (1fr, 1.55in, 1.55in),
      column-gutter: 0.2in,
      [
        Smooth faces that meet at a shallow angle. Where they meet at a right angle, as on a cube, they
        are lit as if they pointed somewhere quite different, and parts of a render turn black.

        A view shows only darker corners, so render once before you decide a mesh is finished. The robot is flat all over, which suits something made of boxes.
      ],
      {
        image("images/cube-view.png", alt: "A smooth cube in a view, darker toward its corners.")
        caption([#wrong A smooth cube in a view.], [It looks soft, like a cushion.])
      },
      {
        image("images/cube-render.png", alt: "The same cube rendered, with large black patches along its far edges.")
        caption([#wrong The same cube rendered.], [The black patches are on faces the light does reach.])
      },
    )
  ],
)[
  #tool("Mark Sharp and Clear Sharp")[
    A sharp edge stops the light from blending across it, so you can keep a crisp line in the middle of a
    smooth shape. Press #key("7") for the Edge mask, select the edges, and choose
    #menu("Modify", "Mark Sharp"). #menu("Modify", "Clear Sharp") takes the mark off.
  ]
  #v(0.04in)
  #grid(
    columns: (1fr, 1.65in, 1.65in),
    column-gutter: 0.2in,
    [
      This barrel is a cylinder with a ring cut around its middle and scaled out. All of its faces are
      smooth.

      To pick the ring, drag a rectangle that takes in the ring and stops short of both rims. An edge
      has to be entirely inside, so the upright ones are left out.
    ],
    {
      image("images/barrel.png", alt: "A smooth barrel. The light runs over its widest part without a break.")
      caption([All smooth.], [The light rolls over the widest part.])
    },
    {
      image("images/marked.png", alt: "The barrel with a cyan line around its middle and a clear change of tone there.")
      caption([The ring marked sharp.], [The two halves separate. Under the Edge mask, a sharp edge is cyan.])
    },
  )

  #v(1fr)
  === Where a wall meets a flat top

  #grid(
    columns: (1fr, 1.65in, 1.65in),
    column-gutter: 0.2in,
    [
      You don't need to mark the edge here. Light never blends between a smooth face and a flat one, so
      smooth the wall and leave the top alone.

      If you've already smoothed the whole mesh, click the top and choose #menu("Modify", "Shade Flat").
      Do the bottom as well if it will be seen.
    ],
    {
      image("images/drum-smooth.png", alt: "An eight-sided drum with every face smooth. A dark smear runs across its top.")
      caption([#wrong Smooth all over.], [The top looks domed and smeared.])
    },
    {
      image("images/drum-wall.png", alt: "The same drum with an even top and a wall that looks round.")
      caption([#right-way Flat top, smooth wall.], [The rim is crisp with no edges marked.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([What a crease is for], accent: accent)[
      #grid(
        columns: (1fr, 0.95in),
        column-gutter: 0.1in,
        [
          #ui("Crease"), on the #ui("Mesh") tab of the properties editor, won't sharpen anything you
          see here. An edge that has one is magenta under the Edge mask, and renders the same as before.
        ],
        image("images/creased.png", alt: "A cube with magenta lines around its top."),
      )
      A crease tells programs that can subdivide a mesh how hard to keep that edge, from 0 to 10. The editor
      can't subdivide. If you plan to do that elsewhere, export as USD, because glTF leaves creases out,
      and turn on subdivision in the other program.
    ],
    panel([When nothing seems to change], accent: accent)[
      Look at the shading menu in the view's header. If it says #ui("Flat"), the view lights every face
      evenly no matter how the mesh is shaded, so choose #ui("Smooth").

      Marking an edge sharp shows only when the faces on both sides are smooth. Between flat faces the
      line is already there.    ],
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1.5in),
    column-gutter: 0.3in,
    align: horizon,
    panel([Try it: make a lampshade], accent: accent)[
      + Press #key("3") for a cylinder. Its open ends are what you want this time.
      + Press #key("6") and drag a rectangle around the top rim.
      + Press #key("R") and drag the middle box left until the top is about half as wide as the bottom.
      + Press #key("8") and drag a rectangle around the whole mesh.
      + Choose #menu("Modify", "Shade Smooth").
    ],
    image("images/lampshade.png", alt: "An orange lampshade, narrower at the top, with a smooth wall."),
  )
]
