#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Light],
  title: "Key, fill, and rim",
  accent: accent,
  intro: [
    The usual setup for a portrait has three lights. One does the real work, one keeps its shadows from going black, and one behind the
    subject draws a bright edge.
  ],
  image("images/finished.png", width: 100%, alt: "The robot from the chest up. Warm light falls on its front, its shaded side is dim and cool, and a pale edge runs along its head, shoulder, and arm against a dark wall.") + v(1fr) + grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    step(image("images/key.png", width: 100%, alt: "The key light alone. The robot's front is lit in a warm tone and its side is black."), [Key])[
      Put a spot up and to one side, so that the front of the robot is bright and its side falls into shadow.
      #values(([Translation], [−3, 3, 2.4]), ([Rotation], [24, 129, 0]), ([Intensity], [60]), ([Green], [0.85]), ([Blue], [0.65]))
    ],
    step(image("images/fill.png", width: 100%, alt: "The fill light alone. The whole robot is dim and blue."), [Fill])[
      Add a weak distant light from where the camera is. Alone it's barely visible, but it reaches every surface you can see.
      #values(([Rotation], [13, −162, 0]), ([Intensity], [0.4]), ([Red], [0.5]), ([Green], [0.7]))
    ],
    step(image("images/rim.png", width: 100%, alt: "The rim light alone. Only the top of the head and the right edges of the robot are lit."), [Rim])[
      Hang a second spot behind the robot, on the side away from the key.
      #values(([Translation], [1.6, 3.2, −2.2]), ([Rotation], [30, −36, 0]), ([Intensity], [250]), ([Red], [0.8]), ([Green], [0.9]), ([Cone], [0.3]), ([Soft Edge], [0.15]))
    ],
  ) + v(0.05in),
)[
  === Where they stand

  #grid(
    columns: (1fr, 2.75in),
    column-gutter: 0.22in,
    [
      Start with the robot on a floor, and a wall five meters behind it. A wall that's close catches the key's circle
      of light and pulls your eye away from the robot.

      Make the camera first: 1.5, 2.5, 4.4, turned to 13, −162, 0, with a field of view of 25. Then add the lights in
      order, and get each one right before you go on to the next.

      The rim needs a high intensity because it only grazes the surfaces you see. It can hang inside the picture,
      since lights don't render, but keep its beam narrow or it will spill onto the floor in front.

      Name the lights as you make them, because #ui("Spot Light") and #ui("Spot Light.001") are no help in the outliner.
    ],
    annotated(
      image("images/plan.png", width: 100%, alt: "The set from above. The key is at the lower left and the camera and fill are at the lower right, all pointing at the robot. The rim is behind the robot at the upper right."),
      (
        ((0.20, 0.68), (0.20, 0.78), [Key]),
        ((0.82, 0.78), (0.86, 0.70), [Fill]),
        ((0.66, 0.81), (0.62, 0.70), [Camera]),
        ((0.70, 0.10), (0.78, 0.14), [Rim]),
      ),
    ),
  )

  #v(1fr)
  === How much fill

  The fill sets the mood. Change its intensity and leave the other two lights alone. It's blue here and the key is
  warm, which makes it easy to see where each one reaches.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/fill-low.png", width: 100%, alt: "The robot against near black, with deep shadows.")
      caption([0.1.], [Night, or trouble. The wall is gone.])
    },
    {
      image("images/fill-middle.png", width: 100%, alt: "The same robot with a dim blue wall behind it and detail in the shadows.")
      caption([0.5.], [The shadows are dark, but you can see into them.])
    },
    {
      image("images/fill-high.png", width: 100%, alt: "The robot evenly lit in front of a clear blue wall.")
      caption([2.], [Friendly and flat. The key hardly matters now.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 2.02in, 2.02in),
    column-gutter: 0.2in,
    [
      === Hide the fill's shadow

      A second shadow on the wall looks like a mistake. Look through the camera and make the fill from there,
      and its shadow falls behind the robot, out of sight.
    ],
    {
      image("images/shadow-side.png", width: 100%, alt: "The robot with a hard, dark copy of its outline on the wall to its left.")
      caption([#wrong Turned 17 degrees away.], [The fill's shadow is on the wall.])
    },
    {
      image("images/fill-middle.png", width: 100%, alt: "The same picture with nothing on the wall.")
      caption([#right-way Made from the camera.], [The robot hides it.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 2.05in),
    column-gutter: 0.22in,
    panel([See one light at a time], accent: accent)[
      Select each of the other lights and clear #ui("Shown in renders"), at the bottom of the properties editor. Closing
      a light's eye in the outliner hides its lines and nothing else, so the light still shines.

      Leave at least one light on. With none, the render puts a light of its own at the camera.
    ],
    image("images/shown.png", width: 100%, alt: "The properties editor for a light named Rim. Below its intensity, color, cone, soft edge, and type are its name, its parent, and a checked box labeled Shown in renders."),
  )
  #v(0.05in)
]
