#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let shape(name, letter, picture, body) = {
  block(below: 0.07in)[#text(font: sans, size: 13pt, weight: "bold", name) #h(1fr) #key(letter)]
  picture
  caption(..body)
}

#let mask(name, letter, picture, body) = {
  block(below: 0.07in)[#text(font: sans, size: 11pt, weight: "bold", name) #h(1fr) #key(letter)]
  picture
  caption(..body)
}

/// A picture with the rectangle a drag draws over it. The corners are fractions of the picture.
#let dragged(picture, from, to) = layout(size => {
  let shown = block(width: size.width, picture)
  let height = measure(shown).height
  let (x0, y0) = from
  let (x1, y1) = to
  block(width: size.width, height: height, clip: true, {
    place(top + left, shown)
    place(
      top + left,
      dx: x0 * size.width,
      dy: y0 * height,
      rect(width: (x1 - x0) * size.width, height: (y1 - y0) * height, stroke: 0.9pt + white, fill: white.transparentize(88%)),
    )
  })
})

#topic(
  chapter: [Modeling],
  title: "Primitives and selecting",
  accent: accent,
  intro: [
    Press #key("1"), #key("2"), #key("3"), or #key("4") and a new mesh appears at the center of the scene,
    one unit across and already selected. The same four are under #menu("Create", "Poly").
  ],
  grid(
    columns: (1fr, 1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    shape("Cube", "1", image("images/cube.png", alt: "An orange cube."),
      ([Six faces.], [Reach for this one first. The robot is five of these and a cylinder.])),
    shape("Plane", "2", image("images/plane.png", alt: "A flat orange square lying on the ground."),
      ([One face, looking up.], [Good for a floor or a tabletop.])),
    shape("Cylinder", "3", image("images/cylinder.png", alt: "An orange cylinder with eight flat sides, open at the top."),
      ([Eight flat sides.], [Both ends are open.])),
    shape("Cone", "4", image("images/cone.png", alt: "An orange cone with eight flat sides."),
      ([Eight sides and a point.], [There is nothing across the bottom.])),
  ) + v(1fr) + [
    === Looking inside an open shape

    #grid(
      columns: (1fr, 1.95in, 1.95in),
      column-gutter: 0.2in,
      [
        A view leaves out the back of every face, so when you look into a cylinder its far wall is only an
        outline. The wall is still there, and a render shows it.

        A plane does the same thing if you look at it from below. To see both sides while you work, choose
        #menu("View", "Shading", "Cull", "None").
      ],
      {
        image("images/open-view.png", alt: "Looking down into the cylinder in a view. The near sides are solid and the far sides are only lines.")
        caption([In a view.], [You see the grid through the far side.])
      },
      {
        image("images/open-render.png", alt: "The same cylinder rendered, with its far wall solid.")
        caption([Rendered.], [The far wall is solid.])
      },
    )
  ] + v(1fr) + [
    === Move each one before you add the next

    #grid(
      columns: (1fr, 1.95in, 1.95in),
      column-gutter: 0.2in,
      [
        Everything you add lands in the same place. Press #key("1") and then #key("4"), and the cone is
        inside the cube where you can't see it. It's selected, though, so press #key("W") and drag it out
        by an arrow. A copy made with #box[#key("Ctrl") #key("D")] starts on top of its original in the same way.
      ],
      {
        image("images/stacked.png", alt: "A gray cube with the Move handles at its center. No cone can be seen.")
        caption([#wrong Cube, then cone.], [The handles belong to the hidden cone.])
      },
      {
        image("images/apart.png", alt: "The cone standing beside the cube, outlined in amber.")
        caption([#right-way Dragged along X.], [Now you can click either one.])
      },
    )
  ] + v(0.05in),
)[
  === Choosing what a click selects

  The select mask decides whether a click picks up a whole item or one part of it. To work on parts,
  select the item first with #key("5"), then change the mask and click the part you want.

  #v(0.04in)
  #grid(
    columns: (1fr, 1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    mask("Object", "5", image("images/mask-object.png", alt: "A cube outlined in amber, with the Move handles at its center."),
      ([The whole cube.], [Its handles sit in the middle.])),
    mask("Vertex", "6", image("images/mask-vertex.png", alt: "The same cube with a small amber box and the handles at its nearest corner."),
      ([One corner.], [A small amber box marks it.])),
    mask("Edge", "7", image("images/mask-edge.png", alt: "The same cube with the handles halfway along its nearest edge."),
      ([The nearest edge.], [Click within 5 pixels of the line.])),
    mask("Face", "8", image("images/mask-face.png", alt: "The same cube with the handles at the center of its front face."),
      ([The front face.], [Click anywhere on it.])),
  )

  #v(0.06in)
  The whole cube stays outlined in amber while you pick its parts, so the outline won't tell you which
  face or edge you have. Turn on Move with #key("W") and look at where the handles are.

  #v(1fr)
  === Selecting more than one

  #grid(
    columns: (1fr, 1.95in, 1.95in),
    column-gutter: 0.2in,
    [
      Hold #key("Left Shift") and click to add to the selection. Clicking something that is already
      selected takes it out again.

      For a group of things, start in empty space and drag a rectangle around them. It also picks up
      vertices, edges, and faces you can't see, such as the ones on the back of a cube.
    ],
    {
      dragged(image("images/band-none.png", alt: "The robot with a rectangle drawn over part of one arm. Nothing is selected."), (0.6, 0.31), (0.83, 0.62))
      caption([#wrong Across the arm.], [An item that is only partly inside is left alone.])
    },
    {
      dragged(image("images/band-arm.png", alt: "The robot with a rectangle drawn around the whole arm. The arm is selected."), (0.5, 0.31), (0.83, 0.82))
      caption([#right-way All the way around.], [The arm is selected. The body isn't, because part of it is outside.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([When a click selects nothing], accent: accent)[
      Look at the mask, which is named in the view's header. Under Vertex, Edge, or Face, only parts of
      an item you've already selected can be clicked. Press #key("5"), click the item, and go back to
      the mask you wanted.

      The #menu("Select") menu also has masks for one kind of item. Light is the useful one, because it
      lets you click a light that is behind a mesh.
    ],
    panel([Getting rid of a mesh], accent: accent)[
      Select it and press #key("Ctrl") #key("Delete"). The whole mesh goes, even if you've picked only
      one of its faces. #key("Delete") alone is for the keys of an animation.

      To leave a mesh out for now, clear #ui("Shown in renders") on the #ui("Item") tab of the
      properties editor, and press #box[#key("Ctrl") #key("H")] to hide it in the views. Hiding alone isn't
      enough, because a hidden mesh still renders.
    ],
  )
]
