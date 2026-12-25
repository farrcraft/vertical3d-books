#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let tool(name, icon-name, letter, picture, notes, about, result, result-label, result-about) = {
  block(below: 0.07in)[
    #icon(icon-name) #h(0.05in)
    #text(font: sans, size: 13pt, weight: "bold", name) #h(1fr) #key(letter)
  ]
  annotated(picture, notes)
  caption(about.at(0), about.at(1))
  v(0.02in)
  result
  caption(result-label, result-about)
}

#topic(
  chapter: [Modeling],
  title: "Move, rotate, and scale",
  accent: accent,
  intro: [
    Pick one of these tools and it draws handles on whatever you have selected. Drag a handle to make
    the change. The colors tell you which axis you are about to use: red is X, green is Y, and blue
    is Z.
  ],
  aside: block(width: 1.65in, {
    set text(font: sans, size: 8.6pt)
    grid(
      columns: (auto, 1fr, auto),
      column-gutter: 0.09in,
      row-gutter: 0.06in,
      align: horizon,
      icon("select", size: 0.2in), [Select, no handles], key("Q"),
      icon("move", size: 0.2in), [Move], key("W"),
      icon("rotate", size: 0.2in), [Rotate], key("E"),
      icon("scale", size: 0.2in), [Scale], key("R"),
    )
  }),
  grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    tool(
      "Move", "move", "W",
      image("images/move.png", alt: "The robot's right-hand arm outlined in amber, with a red, a green, and a blue arrow meeting at a small box in its middle."),
      (((0.645, 0.545), (0.72, 0.62), [along X]), ((0.51, 0.385), (0.66, 0.29), [along Y]), ((0.505, 0.545), (0.66, 0.80), [center])),
      ([Using the arrows.], [Drag one to slide the arm along that axis. The small box in the middle moves it freely in the plane of the screen.]),
      image("images/moved.png", alt: "The robot with that arm standing clear of its body."),
      [Moved along X.], [The arm keeps its angle and size.],
    ),
    tool(
      "Rotate", "rotate", "E",
      image("images/rotate.png", alt: "The arm with a red, a green, and a blue ring around its middle."),
      (((0.645, 0.54), (0.72, 0.66), [about Y]), ((0.605, 0.42), (0.68, 0.29), [about Z])),
      ([Using the rings.], [Each ring turns the arm about one axis, and the middle box tumbles it freely. You can't grab a ring you see edge on.]),
      image("images/rotated.png", alt: "The robot with that arm pointing out to the side and slightly down."),
      [Turned about Z.], [It pivots on its own center, so the upper end swings into the body.],
    ),
    tool(
      "Scale", "scale", "R",
      image("images/scale.png", alt: "The arm with a red, a green, and a blue line from its middle, each ending in a small box. The green one runs along the arm."),
      (((0.49, 0.37), (0.66, 0.27), [its own Y]), ((0.505, 0.545), (0.66, 0.80), [all three])),
      ([Using the boxes.], [These follow the item's own axes, so the green one runs along the arm. Drag the middle one right or up to scale all three at once.]),
      image("images/scaled.png", alt: "The robot with that arm longer, reaching from its shoulder to below its body."),
      [Scaled along its Y.], [The arm gets longer at both ends and no thicker.],
    ),
  ) + v(1fr) + panel([Good to know], accent: accent, grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    [The handle under the cursor is highlighted. Check it before you press, especially where two rings
      cross.],
    [Undo works a drag at a time, however long the drag was. If you grab a handle and let go without
      moving it, there is nothing to undo.],
    [Scaling stops at 0.01. You can't mirror an item by dragging a handle past zero.],
  )) + v(0.05in),
)[
  === Rotating several items at once

  Select several items and you still get one set of handles, placed at the average of their positions.
  Everything then swings around that shared point, which is what you want for a head with an antenna
  stuck to it.

  #v(0.04in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      annotated(image("images/center.png", alt: "The robot's head and antenna outlined in amber, with one set of rings centered on the antenna's rod."), (((0.505, 0.545), (0.62, 0.30), [shared center]),))
      caption([Shared rings.], [The head, the antenna, and its tip are all selected.])
    },
    {
      image("images/head-alone.png", alt: "The head tilted to one side, while the antenna stays upright.")
      caption([#wrong The head alone.], [Rotate only the head, and the antenna stays upright.])
    },
    {
      image("images/head-together.png", alt: "The head and antenna tilted together, with the antenna still square to the top of the head.")
      caption([#right-way All three together.], [Hold #key("Left Shift") and click each part before you rotate.])
    },
  )

  #v(1fr)
  === Choosing what moves with the select mask

  #grid(
    columns: (1fr, 1.99in, 1.99in),
    column-gutter: 0.2in,
    [
      With the *Object* mask #key("5"), dragging a handle moves the whole item.

      Switch to *Vertex* #key("6"), *Edge* #key("7"), or *Face* #key("8") and you move only the parts
      you have picked. The item stays put while its shape changes, which is how you would give the
      robot longer hands.
    ],
    {
      image("images/mask-object.png", alt: "The whole arm clear of the body, with the Move handles in its middle.")
      caption([Object.], [The whole arm moves away from the body.])
    },
    {
      image("images/mask-face.png", alt: "The arm in its place with a longer hand, and the Move handles on the end of the hand.")
      caption([Face.], [Only the end of the hand moves.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 2.1in),
    column-gutter: 0.1in,
    align: horizon,
    panel([Try it: make the robot wave], accent: accent)[
      Open this book's robot, as "Install" in chapter 1 shows, then:

      + Press #key("5") for the Object mask. In the Front view, click the arm on the right.
      + Press #key("E"). Drag the blue ring until the hand points up and out.
      + Press #key("W"). Drag the green arrow to lift the arm to the shoulder.
      + If it looks wrong, #key("Ctrl") #key("Z") undoes the last drag.
    ],
    image("images/wave.png", alt: "The robot waving, with one arm raised up and out from its shoulder."),
  )
]
