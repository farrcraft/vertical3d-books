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
  title: "Extrude and inset",
  accent: accent,
  intro: [
    Moving a face only stretches the shape you have, while extrude and inset add new faces to it. For
    either one, select the mesh and press #key("8") for the Face mask.
  ],
  v(0.08in) + tool("Extrude Face", "extrude")[
    Click a face and choose #menu("Modify", "Extrude Face"), or use the button on the tool shelf. Nothing
    seems to happen, because the new faces have no height until you move the one you selected. Press
    #key("W") and drag it out.
  ] + row(
    (image("images/start.png", alt: "An orange cube with the Move handles on its top face."),
      ([The top face.], [It's selected, so the handles sit on it.])),
    (image("images/stretched.png", alt: "The cube stretched into a taller box, with no new edges."),
      ([#wrong Only moved.], [The cube is taller, and still has six faces.])),
    (image("images/extruded.png", alt: "The taller box with a line of edges around it where the top of the cube was."),
      ([#right-way Extruded, then moved.], [Four new faces join it to the old outline.])),
    (image("images/tapered.png", alt: "The extruded top scaled down, so that the new sides slope inward."),
      ([Scaled as well.], [Press #key("R") and drag the middle box to slope the new sides.])),
  ) + v(1fr) + tool("Inset Face", "inset", letter: "I")[
    An inset puts a smaller face inside the one you picked, with a border of new faces around it. The
    border is flat, and the smaller face stays selected, ready to extrude.
  ] + row(
    (image("images/inset.png", alt: "The cube with a smaller square inside its top face."),
      ([Inset.], [Each corner moves a quarter of the way to the center.])),
    (image("images/inset-small.png", alt: "The same cube with a much smaller square inside its top face, and the Scale handles on it."),
      ([Scaled down.], [For a wider border, press #key("R") and drag the middle box left.])),
    (image("images/raised.png", alt: "The inset square raised into a block on top of the cube."),
      ([Extruded up.], [The border becomes a ledge.])),
    (image("images/sunk.png", alt: "The inset square pushed down, leaving a hollow with a rim."),
      ([Extruded down.], [Now it's a rim around a hollow.])),
  ) + v(1fr) + grid(
    columns: (1fr, 3in),
    column-gutter: 0.2in,
    align: horizon,
    [
      === Finding them on the robot

      Most of the robot's detail is an inset followed by an extrude. The visor and the chest panel were
      pushed in, and the neck and hands were pulled out.

      The neck shows why the inset comes first. Without it, the neck would be as wide as the body, and
      you'd have a taller body with a line around it.
    ],
    annotated(fill: ink, image("images/robot.png", alt: "The robot, with its visor, neck, and one hand labeled."), (
      ((0.535, 0.245), (0.74, 0.15), [visor, pushed in]),
      ((0.618, 0.385), (0.74, 0.33), [neck, pulled out]),
      ((0.705, 0.79), (0.735, 0.87), [hand, pulled out]),
    )),
  ),
)[
  === Several faces at once

  Hold #key("Left Shift") and click each face you want. Faces that share an edge extrude as one piece,
  but an inset gives each of them its own border. The front of this cube has been split into two faces
  to show the difference.

  #v(0.04in)
  #row(
    (image("images/both-extruded.png", alt: "Both halves of the cube's front pulled forward as one block."),
      ([Extruded together.], [They come out as one block, with no wall between them.])),
    (image("images/both-inset.png", alt: "The cube's front with two separate hollows, one above the other."),
      ([Inset, then pushed in.], [You get two openings with a rail between them, like a set of shelves.])),
    (image("images/both-bordered.png", alt: "The cube's front with a single large hollow and one border around it."),
      ([One border around both.], [Extrude them, scale them down with #key("R"), then extrude again and push in.])),
  )

  #v(1fr)
  === Evening out the border on a long face

  #grid(
    columns: (1fr, 2.05in, 2.05in),
    column-gutter: 0.18in,
    [
      Because an inset goes a quarter of the way to the center, a long face gets a wide border at its
      ends and a thin one along its sides.

      Fix it right away, while the smaller face is still selected. Press #key("R") and drag the box
      that points along the face.
    ],
    {
      image("images/long-uneven.png", alt: "A long box whose top has an inset with wide ends and thin sides.")
      caption([#wrong Right after the inset.], [The ends are three times as wide as the sides.])
    },
    {
      image("images/long-even.png", alt: "The same box with a border of equal width all the way around.")
      caption([#right-way Scaled along X.], [Dragging the red box out makes the border even.])
    },
  )

  #v(1fr)
  #panel([When you extrude by mistake], accent: accent)[
    An extrude you haven't moved can't be seen, so it's easy to leave one behind or to choose the command
    twice. The extra faces are still in the mesh, lying flat along the edges. If you aren't sure, press
    #key("Ctrl") #key("Z") and read the notice, which names what was undone. If it was something you
    wanted, #key("Ctrl") #key("Y") brings it back. The extrude and the drag after it are separate steps,
    so getting rid of both takes two undos.
  ]

  #v(1fr)
  #grid(
    columns: (1fr, 2.1in),
    column-gutter: 0.15in,
    align: horizon,
    panel([Try it: make a planter], accent: accent)[
      + Press #key("1") for a cube, then #key("8") for the Face mask, and click the top.
      + Press #key("I"). The border is the thickness of the planter's walls.
      + Choose #menu("Modify", "Extrude Face").
      + Press #key("W") and drag the green arrow down until the hollow is most of the way to the bottom.
        If you go too far, the floor comes out underneath.
    ],
    image("images/planter.png", alt: "A square orange planter with thick walls and a deep hollow."),
  )
]
