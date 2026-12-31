#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let kind(name, picture, body) = {
  block(below: 0.07in, text(font: sans, size: 11pt, weight: "bold", name))
  picture
  caption(..body)
}

#topic(
  chapter: [The scene],
  title: "Curves",
  accent: accent,
  intro: [
    A curve is a line through space, shaped by a few points. Use one for a cable, a string, or a wire, which
    would be tedious to build out of faces.
  ],
  [
    === Four kinds, from the same four points

    Choose one from #menu("Create", "Curve"). It arrives as an S three units long, lying flat on the grid, so in
    the Front view it looks like a straight line. The Top view shows its shape.

    #v(0.05in)
    #grid(
      columns: (1fr,) * 4,
      column-gutter: 0.16in,
      kind("Bezier", image("images/bezier.png", alt: "An S-shaped curve through four white boxes. Yellow lines run from each box to smaller yellow boxes on either side."),
        ([Start with this one.], [It passes through its points, and the yellow handles set how it bends on the way.])),
      kind("Catmull-Rom", image("images/catmull-rom.png", alt: "A smooth S-shaped curve through four white boxes."),
        ([Smooth, with nothing to adjust.], [It also passes through every point, but it has no handles.])),
      kind("NURBS", image("images/nurbs.png", alt: "A shallow S-shaped curve that starts and ends at boxes but passes well inside the two in the middle."),
        ([The gentlest.], [The two points in the middle pull on the curve without touching it.])),
      kind("Poly", image("images/poly.png", alt: "Three straight lines that join four white boxes in a zigzag."),
        ([Straight lines.], [Good for a wire that's stretched tight between posts.])),
    )
  ] + v(1fr) + [
    === Shaping a Bezier curve

    Select the curve first, because only a selected curve shows its points. The handles you haven't touched
    are placed for you, and they adjust as you move the points around them. Once you've moved a handle yourself, it
    keeps the angle and length you gave it.

    So get the points where you want them before you touch any handles. You may find that you don't need to.

    #v(0.04in)

    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.2in,
      {
        image("images/point.png", alt: "The curve with its second point moved up near the middle of the picture. The Move handles are on the point.")
        caption([Move a point.], [Press #key("6"), click one of the white boxes, and press #key("W"). The point takes
          its two handles along.])
      },
      {
        image("images/handle.png", alt: "The original curve with one yellow handle pulled down and to the left. The curve leaves the point at a new angle.")
        caption([Move a handle.], [Choose #menu("Select", "Handle") first, and then click a yellow box. The handle across from
          it turns to stay in line, which keeps the bend smooth.])
      },
    )
  ] + v(1fr) + panel([If there are no yellow boxes], accent: accent)[
    Press #key("H") with the cursor over the view. That key hides a curve's handles and the arrows of the Move
    tool together, so it's easy to turn off by accident. Only a Bezier curve has handles to show.
  ] + v(0.05in),
)[
  === Plug in the robot

  Open the robot. Press #key("1") for a cube to use as the socket, name it `Socket`, and give it a
  #ui("Translation") of #box[2.6, 0.2, 0] and a #ui("Scale") of #box[0.35, 0.4, 0.35].

  #v(0.05in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.18in,
    step(image("images/new.png", alt: "The robot, with a black box on the floor to its right. A curve lies on the floor, running through the space under the robot."), [Add the curve])[
      Choose #menu("Create", "Curve", "Bezier") and name it `Cable`. It starts at the center of the scene, under
      the robot.
    ],
    step(image("images/top.png", alt: "The robot, the box, and the curve from above. The curve runs from the robot's back, bends twice, and ends at the box."), [Lay it out from above])[
      In the Top view, press #key("6") and then #key("W"). Drag one end to the robot's back and the other to
      the socket, and bend the middle.
    ],
    step(image("images/lifted.png", alt: "The robot and the box again. The curve comes down from behind the robot to the floor and rises to the box."), [Raise the ends])[
      Everything is still on the floor. In the Front view, drag the green arrow at each end up to where the
      cable plugs in.
    ],
  )

  #v(1fr)
  === Make it show up in a render

  #grid(
    columns: (1fr, 1.9in),
    column-gutter: 0.25in,
    [
      A curve is only a guide until you say otherwise, and a render leaves it out. Press #key("5"), click the
      cable, and check #ui("Ribbons") on the #ui("Item") tab of the properties editor. #ui("Width") is how thick it
      renders. The line in the views stays thin whatever you type.

      The width grows with the item's scale, so if you scale the whole curve up, the cable gets fatter too.
    ],
    image("images/ribbons.png", alt: "Part of the properties editor. Under Curve, Ribbons is checked and Width is 0.02."),
  )

  #v(0.04in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.18in,
    {
      image("images/off.png", alt: "A render of the robot and the box with nothing between them.")
      caption([#ui("Ribbons") off.], [There's no cable at all.])
    },
    {
      image("images/thin.png", alt: "A render with a very thin line running from the robot to the box.")
      caption([A width of 0.02.], [This is what you get if you leave it alone. It suits a thread.])
    },
    {
      image("images/wide.png", alt: "A render with a thicker gray cable running from the robot to the box.")
      caption([A width of 0.06.], [Thick enough to look like a power cable.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([Four points is all you get], accent: accent)[
      The editor can't add a point to a curve. For a longer cable, use a second curve and start it where the first
      one ends. Line up the handles on either side of the join, or you'll see a kink there.
    ],
    panel([A curve has no color], accent: accent)[
      It renders in plain white, shaded by your lights, because colors and materials are for meshes. If the
      cable has to be red, build it from a stretched cylinder or two.
    ],
  )
]
