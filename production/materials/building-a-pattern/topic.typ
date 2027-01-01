#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Materials],
  title: "Building a pattern",
  accent: accent,
  intro: [
    A pattern is worked out by the renderer as it goes, so there's no image to paint and no pixels to see up close. You
    build one by joining nodes in the graph under the views.
  ],
  [
    === Squares on a cube

    #grid(
      columns: (4.5in, 1fr),
      column-gutter: 0.22in,
      image("images/linked.png", width: 100%, alt: "The pattern graph. A yellow line runs from the output of a node named Squares to base_color on the Surface node, which has a long list of inputs."),
      [
        The #ui("Shading") workspace has the pattern graph under its views. Values run from left to right and end at the
        surface, which has a dot for each of the material's values.

        The color of a dot says what it carries. Yellow is a color and gray is a number. This node has been named
        `Squares`.
      ],
    )

    #v(0.06in)
    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.2in,
      step(image("images/new.png", width: 100%, alt: "A cube with black and white squares, two by two on each side."), [Add and link])[
        Give a cube a new material. In the graph, click #ui("Add"), type `checkerboard` under it, and click the row that
        appears. Drag from the node's #ui("out") to `base_color`.
      ],
      step(image("images/colors.png", width: 100%, alt: "The same squares in teal and cream."), [Choose its colors])[
        Click the node, and then the #ui("Node") tab. It lists the node's own values. Change #ui("Color 1") and
        #ui("Color 2") just as you would a material's.
      ],
      step(image("images/tiled.png", width: 100%, alt: "The cube with smaller squares, four by four on each side."), [Make them smaller])[
        Set both halves of #ui("UV Tiling") to 16. Each side of a cube covers a quarter of the image, so 16 gives you
        four squares across.
      ],
    )
  ] + v(1fr) + grid(
    columns: (1fr, 1fr),
    column-gutter: 0.25in,
    [
      === Finding your way around

      Drag an empty part of the graph to move it. If the nodes get away from you, #ui("Frame All") brings them back.

      To undo a link, take hold of the end at the surface, pull it off, and let go over nothing. #key("Delete") removes the
      selected nodes, as long as the cursor is over the graph.
    ],
    panel([When a link won't take], accent: accent)[
      Two dots join only if they're the same color. While you drag, the ones that can't take your link are dimmed.
      Many nodes come in several types for this reason. If the noise you added puts out a color and you need a number,
      delete it and add the one marked `float`.
    ],
  ) + v(0.05in),
)[
  === Noise, one node at a time

  Squares are fine for a floor. For wear, stains, and anything else that shouldn't look planned, start with noise.

  #v(0.04in)
  #grid(
    columns: (1fr,) * 4,
    column-gutter: 0.14in,
    {
      image("images/raw.png", alt: "A ball covered in large, bright patches of orange, blue, and magenta.")
      caption([Straight into the color.], [`noise3d color3` on its own. You'll seldom want this.])
    },
    {
      image("images/mixed.png", alt: "The ball in teal, fading into large areas of rust.")
      caption([Mixing two colors.], [`noise3d float` picks between teal and rust.])
    },
    {
      image("images/smaller.png", alt: "The ball in teal with many small blotches of rust.")
      caption([Smaller.], [The same, with four times as many blotches in each direction.])
    },
    {
      image("images/worn.png", alt: "A gold ball whose reflections are sharp in some places and blurred in others.")
      caption([In the roughness.], [All one gold, but handled. It's the most useful of the four.])
    },
  )

  #v(1fr)
  === How the third one is built

  #image("images/chain.png", width: 100%, alt: "Five nodes in a row, joined by lines: Place, Scale, Noise, Mix, and the surface.")
  #v(-0.02in)
  #caption([Read it from the right.], [The surface gets its color from Mix, which asks Noise how much of each color to use. The
    nodes have been renamed on the #ui("Node") tab.])

  #v(0.08in)
  #grid(
    columns: (auto, auto, 1fr),
    column-gutter: 0.25in,
    row-gutter: 0.11in,
    ..([Name], [What to search for], [What to set]).map((title) => text(font: sans, size: 9pt, weight: "bold", title)),
    [Mix], [`mix color3`], [`fg` to rust and `bg` to teal. Link its #ui("out") to `base_color`.],
    [Noise], [`noise3d float`], [`amplitude` to 0.8 and `pivot` to 0.5. Link it to `mix`.],
    [Scale], [`multiply vector3FA`], [`in2` to 4, the number of times smaller. Link it to `position`.],
    [Place], [`position vector3`], [Nothing. Link it to `in1`.],
  )

  #v(0.05in)
  Noise goes a little way above and below its #ui("pivot"), and left alone that's 0. Half of it would be negative, which
  is no use as an amount, so the pivot moves the middle up to 0.5. For the gold ball, link Noise to
  `specular_roughness` in place of the mix, with an amplitude of 0.5 and a pivot of 0.4.

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([No UVs needed], accent: accent)[
      Nodes with `3d` in their names work from a point's place in space, as if the mesh were carved from a block of the
      stuff. They fit any shape, including one you've extruded. The checkerboard and the `2d` nodes follow the UVs.
    ],
    panel([Use it again], accent: accent)[
      The graph is part of its material. #ui("Duplicate") copies all of it, which is the quick way to get the same rust over
      another color.
    ],
  )
  #v(0.05in)
]
