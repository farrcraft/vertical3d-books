#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Materials],
  title: "A material for some of its faces",
  accent: accent,
  intro: [
    One mesh can wear several materials. That's how the robot gets a glossy black visor without the visor having
    to be a mesh of its own.
  ],
  grid(
    columns: (1fr, 2.35in),
    column-gutter: 0.22in,
    image("images/dressed.png", width: 100%, alt: "The robot in a studio, with a teal shell, an off-white head and chest, a black visor, and steel hands. The tip of its antenna glows orange, and so does its thruster, which lights the floor."),
    [
      #v(0.03in)
      #caption([Five materials, six meshes.], [Steel is on the antenna and the hands. Lamp is on the antenna's tip and under the thruster.
        Any value not listed is as a new material has it.])
      #v(0.04in)
      #set text(size: 9pt)
      #let look(name, ..rows) = {
        text(font: sans, size: 9pt, weight: "bold", name)
        v(-0.07in)
        values(..rows)
      }
      #look([Shell], ([Color], [dark teal]), ([Roughness], [0.25]))
      #look([Enamel], ([Color], [off-white]), ([Roughness], [0.4]))
      #look([Steel], ([Color], [mid gray]), ([Metalness], [1]))
      #look([Visor], ([Color], [nearly black]), ([Roughness], [0.05]))
      #look([Lamp], ([Color], [black]), ([Emission Luminance], [4]), ([Emission Color], [orange]))
    ],
  ) + v(1fr) + [
    === Put in the visor

    #v(0.03in)
    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.2in,
      step(image("images/head.png", width: 100%, alt: "The robot's head, all one off-white, with the recess of the visor hardly visible."), [Do the whole head first])[
        Give the head `Enamel` with #ui("Assign to Items"). It covers the visor too, but only until the next step.
      ],
      step(
        block(width: 100%, height: 1.72in, fill: screen, align(horizon, image("images/faces.png", width: 100%, alt: "The materials panel with Visor chosen in the list and the Assign to Faces button available."))),
        [Select the face],
      )[
        Press #key("8") for the Face mask and click the back of the recess. Make a material called `Visor`, and click
        #ui("Assign to Faces").
      ],
      step(image("images/visor.png", width: 100%, alt: "The same head with a black visor."), [Set its values])[
        Nearly black, with a #ui("Roughness") of 0.05. The left view shows the color. Look at the right one for the shine.
      ],
    )
  ] + v(1fr) + [
    Work in that order, from the whole mesh down to its details. #ui("Assign to Items") replaces everything the mesh
    wears, so clicking it at the end would paint over the visor. If that happens, press #key("Ctrl") #key("Z").
  ] + v(0.05in),
)[
  === Slots

  #grid(
    columns: (1fr, 2.7in),
    column-gutter: 0.25in,
    [
      The faces that share a material make up a slot. Select the head by itself, and the top of the material
      editor lists its slots, with the slot's name first and then the material in it.

      Click a slot to see that material's values. It's the quickest way to find out what a mesh is wearing, and
      to get at a material when the list in the panel has grown long.

      Once you've clicked one, you can type a new name for the slot. The cross beside the name removes it, and
      its faces go back to having no material.
    ],
    image("images/slots.png", width: 100%, alt: "The top of the material editor. Under Head are two rows, Enamel - Enamel and Visor - Visor, and under those are the values of Enamel."),
  )

  #v(1fr)
  === New faces take after the old ones

  When you extrude or inset a face, the faces around it get the same material as the one you started with. That
  makes the order you work in matter.

  #v(0.04in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.18in,
    {
      image("images/block.png", alt: "An off-white cube with a red top.")
      caption([One red face.], [An off-white cube, with `Red` assigned to its top.])
    },
    {
      image("images/block-pulled.png", alt: "The cube with a smaller block raised from its top. The raised block and the ledge around it are all red.")
      caption([Inset and extruded afterward.], [The ledge and all four new sides came out red.])
    },
    {
      image("images/block-late.png", alt: "The same shape, with only the topmost face red.")
      caption([Shaped first.], [Finish the shape, assign the material last, and only the top is red.])
    },
  )

  #v(1fr)
  === One shape, different materials

  #grid(
    columns: (2.7in, 1fr),
    column-gutter: 0.25in,
    {
      image("images/pillars.png", alt: "Two eight-sided pillars. The left one is red and the right one is gold.")
      caption([Two pillars, one shape.], [These are the ones from "Names, groups, and shared shapes."])
    },
    [
      Two items that share a shape have to agree about their vertices, edges, and faces, and about which faces are in
      which slot. What goes in each slot is up to the item, so one pillar can be red and the other gold.

      Select a pillar as a whole and use #ui("Assign to Items"). The other pillar keeps what it has.

      #v(0.04in)
      #panel([Copy before you change], accent: accent)[
        A material is shared as well. Darken `Steel` for the antenna, and the hands get darker with it. To change
        just one, click #ui("Duplicate"), assign the copy, and edit that.
      ]
    ],
  )
  #v(0.05in)
]
