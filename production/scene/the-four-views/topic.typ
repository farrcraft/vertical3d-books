#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let seen(name, picture, body) = {
  picture
  caption([#name.], body)
}

#topic(
  chapter: [The scene],
  title: "The four views",
  accent: accent,
  intro: [
    A perspective view can fool you about where something is. The three flat views beside it can't, so
    check them before you decide that two things touch.
  ],
  {
    image("images/four.png", width: 100%, alt: "Four views of the robot and a teal cone. In the Perspective view the cone sits on the robot's head like a hat. In the Front, Top, and Left views it floats well away from the head.")
    caption([Is the hat on the robot's head?], [Perspective, at the lower right, says yes. Top shows it more than a
      meter in front of the robot and off to one side. It lines up with the head only from where
      Perspective happens to be looking.])
  } + v(1fr) + [
    === Put the hat on

    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.18in,
      step(image("images/front-drag.png", alt: "The front of the robot, with the cone centered on top of its head."), [Line it up in Front])[
        Select the hat and press #key("W"). Drag the red arrow until the hat is centered, and the green one until
        it touches the head.
      ],
      step(image("images/left-drag.png", alt: "The side of the robot, with the cone centered on top of its head."), [Then in Left])[
        Front can't show you how near or far the hat is. In the Left view, drag the blue arrow until it's
        over the head.
      ],
      step(image("images/done.png", alt: "The robot at an angle, wearing the cone as a hat."), [Check it in Perspective])[
        Orbit with the middle mouse button. Now the hat stays on the head from every side.
      ],
    )
  ] + v(1fr) + panel([Drag the middle box instead], accent: accent)[
    The box where the arrows meet moves an item both ways at once, in the plane of the view. In Front that
    means left, right, up, and down, and never nearer or farther. That makes it quick and safe in a flat view, and
    unpredictable in Perspective.
  ] + v(0.05in),
)[
  === Six sides to choose from

  The first menu after the icon in a view's header is named for the side it shows. Open it to pick another.

  #v(0.04in)
  #grid(
    columns: (1fr,) * 6,
    column-gutter: 0.11in,
    seen([Front], image("images/front.png", alt: "The robot from the front, with its raised arm at the right of the picture."), [The robot faces you.]),
    seen([Back], image("images/back.png", alt: "The robot from behind, with its raised arm at the left of the picture."), [X runs to the left.]),
    seen([Left], image("images/left.png", alt: "The robot from the side of its lowered arm."), [The side at the left of Front.]),
    seen([Right], image("images/right.png", alt: "The robot from the side of its raised arm."), [The arm that's waving.]),
    seen([Top], image("images/top.png", alt: "The robot from above, with its raised arm at the right."), [Its front is toward the bottom.]),
    seen([Bottom], image("images/bottom.png", alt: "The robot from below, with its raised arm at the right."), [For the underside.]),
  )

  #v(0.06in)
  Left and Right are the scene's, not the robot's. A character that faces the Front view has its own left hand
  on the Right side.

  #v(1fr)
  === Getting around

  #grid(
    columns: (1fr, 1.1in),
    column-gutter: 0.3in,
    {
      set text(font: sans, size: 9pt)
      table(
        columns: (0.9fr, 1.7fr, 1.5fr),
        stroke: (x, y) => if y > 0 { (top: 0.5pt + luma(80%)) },
        inset: (x: 0pt, y: 5pt),
        column-gutter: 0.12in,
        table.header([*To*], [*Do this over the view*], [*In a flat view*]),
        [Orbit], [Drag with the middle button], [Nothing happens],
        [Move closer], [Hold #key("Left Alt") and drag right with the left button], [Zooms in],
        [Slide], [Hold #key("Left Ctrl") and drag with the left button], [The same],
        [Fill the window], [Press #key("Ctrl") #key("Space"), and again to go back], [The same],
      )
    },
    {
      image("images/gizmo.png", alt: "A small dial with a colored ball at each end of the X, Y, and Z axes.")
      caption([In Perspective only.], [Click a ball to look from that end of its axis.])
    },
  )

  #v(0.02in)
  The flat views start out showing twenty units from top to bottom, which makes a robot two units tall look
  tiny. Zoom each one in before you start work.

  #v(1fr)
  === Perspective or not

  #grid(
    columns: (1fr, 1.95in, 1.95in),
    column-gutter: 0.18in,
    [
      #key("P") turns perspective off, or on again, in the view under the cursor. With it off, the view is
      _orthographic_: things don't get smaller with distance, and edges that are parallel in the scene stay
      parallel on the screen.

      That's why the flat views can be trusted for lining things up. Switch Perspective over when you want to
      compare sizes at an angle. If everything changes size when you do, zoom until it fits.
    ],
    {
      image("images/perspective.png", alt: "Two robots, one behind the other. The one behind looks much smaller.")
      caption([Perspective.], [The robot in back looks smaller.])
    },
    {
      image("images/orthographic.png", alt: "The same two robots, now the same size.")
      caption([Orthographic.], [Both are the same size, as they are in the scene.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([When a flat view won't turn], accent: accent)[
      Orbiting does nothing in an orthographic view, and that includes Perspective after you've pressed
      #key("P"). If yours seems stuck, press #key("P") again.
    ],
    panel([Try it: a hat of your own], accent: accent)[
      Open the robot and press #key("4") for a cone. Scale it down to about half its size, and use the Front
      and Left views to set it on the head.
    ],
  )
]
