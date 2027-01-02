#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Light],
  title: "Placing and aiming a light",
  accent: accent,
  intro: [
    A new light appears at the point you're looking from, and shines the way you're looking. To aim one, stand where you
    want the lamp to be and look at what it should light.
  ],
  grid(
    columns: (1fr, 1fr),
    column-gutter: 0.22in,
    step(image("images/stand.png", width: 100%, alt: "The Perspective view from high up and close by. The robot is in the middle and a tall post stands at the left edge, clear of it."), [Look from where the light should be])[
      Orbit and dolly the Perspective view until you're up where the lamp would hang, with the robot in the middle. This
      is what the light will see. A new spot's beam is 60 degrees across, which is as tall as the Perspective view
      until you zoom it.
    ],
    step(image("images/outside.png", width: 100%, alt: "The same scene from the side. A spot light, drawn as a cone, hangs beyond the post and points at the robot."), [Make the light, then back away])[
      Choose #menu("Create", "Light", "Spot") and give it an intensity of 50. You won't see it yet, because it's exactly
      where you are. Orbit to one side and dolly out until the cone comes into view.
    ],
  ) + v(1fr) + [
    === What the camera sees

    The rim of the beam cuts across the post, and the robot's shadow lies on the part of the wall it was hiding
    in step 1.
    #v(0.03in)
  ] + image("images/finished.png", width: 100%, alt: "The robot in a pool of light in front of a dark wall, with its shadow beside it. A tall post stands at the left, half in the light.") + v(0.05in),
)[
  === What the light can't see is in shadow

  Everything hidden from the light's position stays dark. Look for anything in the way before you make the light, since
  a problem is easier to see from there than from the camera.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 0.06in, 1fr, 1fr),
    column-gutter: 0.1in,
    row-gutter: 0.09in,
    image("images/blocked-view.png", width: 100%, alt: "A view in which the post hides nearly all of the robot."),
    image("images/blocked.png", width: 100%, alt: "The render. The robot is dark except for its edges."),
    [],
    image("images/stand.png", width: 100%, alt: "A view with the post at the left and the whole robot in sight."),
    image("images/clear.png", width: 100%, alt: "The render. The whole front of the robot is lit."),
    grid.cell(colspan: 2, caption([#wrong The post is in the way.], [From the light it hides the robot, so the robot is in its shadow.])),
    [],
    grid.cell(colspan: 2, caption([#right-way A step to the right.], [The robot is in the clear, and the post still gets some light.])),
  )

  #v(1fr)
  === Move it or turn it

  Click a light's lines to select it. If a mesh gets in the way, choose #ui("Light") from the mask menu in the view's
  header, and a click can only land on a light.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/move-point.png", width: 100%, alt: "A point light beside the robot, with the three arrows of the Move tool.")
      caption([Point: move it.], [Press #key("W"). It shines in every direction, so turning it does nothing.])
    },
    {
      image("images/turn-distant.png", width: 100%, alt: "A distant light beside the robot, with the rings of the Rotate tool.")
      caption([Distant: turn it.], [Press #key("E"). Moving it changes nothing, so park it where you can reach it.])
    },
    {
      image("images/turn-spot.png", width: 100%, alt: "A spot light beside the robot, with the rings of the Rotate tool.")
      caption([Spot: both.], [Move it first. Its aim doesn't follow the robot, so you'll need to turn it again.])
    },
  )

  #v(1fr)
  === Watch the result while you turn

  #grid(
    columns: (1fr, 4.3in),
    column-gutter: 0.2in,
    [
      The #ui("Shading") workspace has two views side by side. Frame the picture in the rendered one on the right and
      leave it alone. Work on the light in the left one.

      The right view goes grainy whenever you drag and clears when you stop.
    ],
    image("images/side-by-side.png", width: 100%, alt: "Two views. On the left the light has the rings of the Rotate tool around it, and on the right is a render of the lit robot from the front."),
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([Starting over is fine], accent: accent)[
      You can't look through a light once it's made. If one is far off, find a better view, make another with the same values, and
      delete the first.
    ],
    panel([Straight down], accent: accent)[
      Point at the Top view before you make the light. It starts ten meters up, over the middle of the view, and shines
      at the floor.
    ],
  )
  #v(0.05in)
]
