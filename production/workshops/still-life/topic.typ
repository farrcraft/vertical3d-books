#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let steps(columns, ..all) = grid(columns: (1fr,) * columns, column-gutter: 0.2in, row-gutter: 0.22in, ..all)

#workshop(
  chapter: [Workshops],
  title: "A still life",
  accent: accent,
  intro: [
    Build this lunch from three cubes, two cylinders, and two planes, then light it with a single low light. It uses
    only what you've seen in the first two chapters.
  ],

  // page 1
  image("images/finished.png", width: 100%, alt: "A pale still life in warm light from the left. A square bottle stands behind a wedge of cheese on a board with a handle, beside a faceted tumbler with a straw. Long shadows run off to the right.") + v(1fr) + grid(
    columns: (1fr, 3.5in),
    column-gutter: 0.25in,
    [
      === Before you start

      Start the editor with an empty scene, click the #ui("Modelling") tab, and choose #menu("File", "Save As")
      to give the project a name. Press #key("Ctrl") #key("S") after each object from then on.

      The gray boxes in the steps are values to type on the #ui("Item") tab of the properties editor. Type them
      as soon as you've added a shape. They put it in its place, clear of the last one.

      Where a step says to drag, go by the picture. It doesn't matter if your bottle
      has a longer neck than this one.
    ],
    {
      annotated(fill: ink, image("images/plan.png", alt: "The still life from above, with the bottle at the back left, the tumbler at the back right, and the board in front."), (
        ((0.18, 0.28), (0.13, 0.1), [bottle]),
        ((0.68, 0.23), (0.68, 0.1), [tumbler]),
        ((0.33, 0.8), (0.33, 0.9), [board]),
        ((0.46, 0.7), (0.5, 0.91), [cheese]),
      ))
      caption([From above.], [The tall things are at the back. The cheese stands partly in front of the bottle, so the
        two read as a group.])
    },
  ) + v(0.05in),

  // page 2
  [
    === The bottle

    The whole bottle comes out of the top of one cube. You extrude the same face four times, and it stays selected
    from one step to the next.

    #v(0.06in)
    #steps(
      2,
      step(
        image("images/bottle-block.png", width: 100%, alt: "A tall gray box with the Move handles on its top face."),
        [Start with a tall box],
        [
          Point at the Perspective view and press #key("1") for a cube.
          #values(([Translation], [−0.95, 0.65, −0.3]), ([Scale], [0.7, 1.3, 0.7]))
          Press #key("8") for the Face mask, then #key("W"), and click the top.
        ],
      ),
      step(
        image("images/bottle-shoulder.png", width: 100%, alt: "The box with a sloping shoulder on top, and the Scale handles on the small face at its peak."),
        [Slope the shoulder],
        [
          Choose #menu("Modify", "Extrude Face") and drag the green arrow up a little. Press #key("R") and drag the
          middle box left until the top is less than half as wide as the body.
        ],
      ),
      step(
        image("images/bottle-neck.png", width: 100%, alt: "The bottle with a straight neck above the shoulder."),
        [Pull up the neck],
        [
          Choose #menu("Modify", "Extrude Face") again. Press #key("W") and drag the green arrow about twice as far
          as you did for the shoulder.
        ],
      ),
      step(
        image("images/bottle-lip.png", width: 100%, alt: "The finished bottle, with a square lip wider than the neck."),
        [Add the lip],
        [
          Extrude Face once more, but don't move it. Press #key("R") and drag the middle box right, so the face
          grows a little wider than the neck. Then extrude a last time, press #key("W"), and drag up for the lip's
          height.
        ],
      ),
    )

    #v(1fr)
    #panel([If the shoulder comes out too steep], accent: accent)[
      You can fix it without undoing the neck and the lip. Press #key("6") for the Vertex mask, and in the Front view
      drag a rectangle around both of them. Then press #key("W") and drag the green arrow. They move together, and only the shoulder changes shape.
    ]
    #v(0.05in)
  ],

  // page 3
  [
    === The tumbler and the straw

    A cylinder is open at both ends, which is a nuisance for a drum and just right for a glass. Leave it flat. The
    eight sides catch the light one at a time, and that suits a scene made of plain shapes.

    #v(0.06in)
    #steps(
      3,
      step(
        image("images/tumbler-block.png", width: 100%, alt: "An open cylinder with eight sides, outlined in amber."),
        [Add a cylinder],
        [
          Press #key("5") for the Object mask, then #key("3").
          #values(([Translation], [0.95, 0.45, −0.4]), ([Scale], [0.7, 0.9, 0.7]))
          The far wall is only an outline here, but it will render.
        ],
      ),
      step(
        image("images/tumbler-taper.png", width: 100%, alt: "The cylinder narrower at the bottom, with amber boxes around its lower rim and the Scale handles at its center."),
        [Taper it],
        [
          Press #key("6"). In the Front view, drag a rectangle around the bottom rim, which picks up the corners at
          the back as well. Press #key("R") and drag the middle box left until the foot is about three quarters as
          wide as the top.
        ],
      ),
      step(
        image("images/straw.png", width: 100%, alt: "The tumbler with a thin straw leaning in it."),
        [Drop in a straw],
        [
          Press #key("5"), then #key("3") for another cylinder.
          #values(([Translation], [1.03, 0.72, −0.4]), ([Rotation], [0, 0, −17]), ([Scale], [0.05, 1.45, 0.05]))
          It leans on the rim at the right.
        ],
      ),
    )

    #v(1fr)
    #panel([When the rectangle picks up too much], accent: accent)[
      Only parts of the selected mesh can be picked, so you can drag straight across the bottle. If the whole tumbler
      shrinks when you drag the box, the mask is still Object. If the top rim shrinks along with the foot, the rectangle
      reached too high, so press #key("Ctrl") #key("Z") and draw it again.
    ]

    #v(1fr)
    === The board

    #v(0.02in)
    #steps(
      3,
      step(
        image("images/board-block.png", width: 100%, alt: "A flat slab with the Move handles on its right-hand end."),
        [Lay down a slab],
        [
          Press #key("1").
          #values(([Translation], [0, 0.04, 0.65]), ([Scale], [1.7, 0.08, 0.9]))
          Press #key("8"). Orbit with the middle mouse button until you can see the right-hand end, and click it.
        ],
      ),
      step(
        image("images/board-narrow.png", width: 100%, alt: "The slab with its right-hand end tapered to a third of the width."),
        [Narrow the end],
        [
          Extrude Face, press #key("W"), and drag the red arrow out a little. Press #key("R") and drag the blue box in
          until the end is a third as wide. The middle box would make it thinner too.
        ],
      ),
      step(
        image("images/board-handle.png", width: 100%, alt: "The board with a straight handle at its right-hand end."),
        [Pull out the handle],
        [
          Extrude Face again, press #key("W"), and drag the red arrow about three times as far as before.
        ],
      ),
    )
    #v(0.05in)
  ],

  // page 4
  [
    === The cheese

    This is the only object that needs cutting. Merge two pairs of corners to make the wedge, then split its long
    side so that there's a face for each hole.

    #v(0.06in)
    #steps(
      3,
      step(
        image("images/cheese-wedge.png", width: 100%, alt: "A wedge standing on the board, coming to an edge at the right."),
        [Make a wedge],
        [
          Press #key("5"), then #key("1").
          #values(([Translation], [−0.1, 0.33, 0.65]), ([Scale], [1.1, 0.5, 0.75]))
          Press #key("6"). In the Front view, drag a rectangle around the top right corner and press #key("J"). Do the
          same at the bottom right.
        ],
      ),
      step(
        image("images/cheese-cut.png", width: 100%, alt: "The wedge with an upright edge down the middle of its long side."),
        [Split the long side],
        [
          Press #key("7"). Click the long top edge at the front, then hold #key("Left Shift") and click the one below
          it. Choose #menu("Modify", "Split Edge"). Press #key("6"), select the two new vertices, and choose
          #menu("Modify", "Split Face").
        ],
      ),
      step(
        image("images/cheese-holes.png", width: 100%, alt: "The side with two square holes, a large one high on the left and a small one low on the right."),
        [Cut the holes],
        [
          Press #key("8"), select both halves, and press #key("I"). Shrink and move each inset as described
          below. Then select both, choose #menu("Modify", "Extrude Face"), press #key("W"), and drag the blue arrow
          back.
        ],
      ),
    )

    #v(1fr)
    #panel([Placing the holes], accent: accent)[
      Click the left inset, press #key("R"), and drag the middle box left until it's about half the size. Press
      #key("W") and drag the green arrow up. Make the right one smaller still, and drag it down.

      Use only the green arrow. The side of the wedge slants, so the red one would pull the inset out of the surface
      or push it through.
    ]

    #v(1fr)
    #grid(
      columns: (1fr, 3.6in),
      column-gutter: 0.25in,
      step(
        none,
        [Turn everything a little],
        [
          So far every edge runs straight across the view or straight into it, because that made the handles easy to
          use. Now that the modeling is done, press #key("5"), click each of these, and type a rotation for Y.
          #values(([Bottle], [25]), ([Board], [12]), ([Cheese], [−28]))
          The cheese and the board turn opposite ways. Turned together, they'd look like one block.

          Leave this until last. Once an item is turned, the Move arrows no longer line up with its sides, and
          pulling a face straight out takes two drags.
        ],
      ),
      {
        image("images/turned.png", width: 100%, alt: "The whole still life in a view, with the bottle, board, and cheese each at an angle of its own.")
        caption([Ready for the light.], [Everything sits at an angle of its own except the tumbler, which has no front.])
      },
    )
    #v(0.05in)
  ],

  // page 5
  [
    === The table, the light, and the camera

    #v(0.02in)
    #steps(
      2,
      step(
        image("images/light.png", width: 100%, alt: "The still life on a wide floor in front of a wall, with a light drawn as three parallel lines to its left."),
        [Add the table, the wall, and a light],
        [
          Press #key("2") and type the table's scale. Press it again for the wall. They're the same two planes as in "A
          first render."
          #values(([Table: Scale], [20, 1, 20]), ([Wall: Translation], [0, 0, −2]), ([Wall: Rotation], [90, 0, 0]), ([Wall: Scale], [20, 1, 20]))
          Then choose #menu("Create", "Light", "Distant").
          #values(([Rotation], [30, 112, 0]), ([Intensity], [7]), ([Green], [0.85]), ([Blue], [0.65]))
        ],
      ),
      step(
        image("images/camera.png", width: 100%, alt: "The same set with a camera, drawn as a pyramid, in front of the table."),
        [Add a camera],
        [
          Point at the Perspective view and choose #menu("Create", "Camera", "Perspective").
          #values(([Translation], [1.2, 2.1, 5.6]), ([Rotation], [12, −169, 0]), ([Field of View], [30]))
          The camera is a little above the table, so you see the tops of things and into the tumbler. A narrow field
          of view from farther back keeps the bottle's sides close to upright.

          To check the framing before you render, choose the new camera from the camera menu in the view's header. What
          falls outside the picture is dimmed.
        ],
      ),
    )

    #v(1fr)
    #panel([Reading a light's rotation], accent: accent)[
      X tips the light. At 0 it shines level, and at 90 it shines straight down. Y swings it around the scene. At 90 it
      comes from the left, and at 180 it comes from the front.
    ]

    #v(1fr)
    === Why the light is there

    With no color in the scene, the shapes show only where one side is darker than the next. The light comes from
    the left and only slightly from the front, so each object has a bright side, a gray one, and a long shadow. To
    see how much depends on that, change the light's #ui("Rotation") and render again.

    #v(0.04in)
    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.2in,
      {
        image("images/light-front.png", width: 100%, alt: "The still life lit from the front. The sides of the objects are nearly the same tone as the wall.")
        caption([#wrong From the front.], [Y at 165. The shapes go flat, and the bottle is almost the same tone as the
          wall.])
      },
      {
        image("images/light-high.png", width: 100%, alt: "The still life lit from high up, with short shadows.")
        caption([From high up.], [X at 65. The shadows are short, like noon. The tabletop is the brightest thing in the
          picture.])
      },
      {
        image("images/light-behind.png", width: 100%, alt: "The still life in near darkness.")
        caption([#wrong From behind the wall.], [Y at 60. The wall blocks nearly all of it. Moving the light doesn't help,
          because only its direction counts.])
      },
    )
    #v(0.05in)
  ],

  // page 6
  [
    === Render it

    #v(0.02in)
    #grid(
      columns: (1fr, 3.75in),
      column-gutter: 0.22in,
      step(
        none,
        [Try it small],
        [
          Click the camera in the outliner, so that it's the only thing selected. Click the #ui("Rendering") tab, then
          #ui("Render").

          The settings start at 640 by 480 with 2 samples. That's rough, but it's enough to check the framing and the
          shadows. While this workspace is open, every change you make renders again by itself.
        ],
      ),
      {
        image("images/render-view.png", width: 100%, alt: "The Rendering workspace, with a small grainy render of the still life and the render settings on the right.")
        caption([The first try.], [At 640 by 480 the picture is narrower than the finished one, so there's less room at
          the sides.])
      },
    )

    #v(1fr)
    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.25in,
      step(
        none,
        [Make the final picture],
        [
          Save the project, then change the render settings.
          #values(([Width], [1920]), ([Height], [1280]), ([Samples], [16]))
          This takes far longer than the first try. To keep the result, use #menu("Render", "Batch Render"), as "A first
          render" describes, with the timeline cut down to one frame.
        ],
      ),
      panel([If something looks wrong], accent: accent)[
        *The picture is almost black.* The light is behind the wall. Check the Y of its rotation.

        *It shows the scene from somewhere else.* The camera wasn't selected.

        *An object floats or sinks.* Compare the Y of its translation with the gray box in its step.
      ],
    )

    #v(1fr)
    === Make it yours

    #grid(
      columns: (1fr, 3.1in),
      column-gutter: 0.25in,
      [
        Try a second light first. Add another distant light, turn it to 20, −140, 0, and give it an intensity of 0.5, a
        red of 0.45, and a green of 0.65. It comes from the right and cools the brown shadows to gray. Keep it dim, because it casts
        shadows of its own.

        Then change what's on the table. For a second tumbler, select the first
        one and its straw, press #box[#key("Ctrl") #key("D")], and drag the copies clear of them. The lampshade from "Smooth,
        sharp, and creased" makes a bowl if you widen the top rim instead of narrowing it.

        Try the arrangement too. Slide the cheese to the right until you can see a gap between it and the bottle, render
        that, and compare it with the first picture.
      ],
      {
        image("images/light-fill.png", width: 100%, alt: "The still life with a second, blue light, which fills the shadows with a cool tone.")
        caption([With a second light.], [The faint shape on the wall to the left of the bottle is its second shadow.])
      },
    )
    #v(0.05in)
  ],
)
