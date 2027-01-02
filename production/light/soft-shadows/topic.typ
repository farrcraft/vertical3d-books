#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Light],
  title: "Soft shadows",
  accent: accent,
  intro: [
    The editor's lights have no size, so their shadows have hard edges. For a soft one, like the shadow beside a
    window, light the scene with a panel that glows.
  ],
  image("images/finished.png", width: 100%, alt: "The robot in front of a gray wall, lit from the upper left. Its shadow is dark under its body and fades away across the floor.") + v(1fr) + grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    step(image("images/panel.png", width: 100%, alt: "The robot from the side, with a square plane hanging in front of it and tilted down toward it."), [Hang a plane])[
      Choose #menu("Create", "Poly", "Plane") and put it where you'd put a light, turned to face the robot.
      A view draws only one side of it, but both sides will glow.
      #values(([Translation], [−2, 3.5, 3]), ([Rotation], [125, 146, 0]), ([Scale], [2, 1, 2]))
    ],
    step(
      annotated(
        image("images/camera-light.png", width: 100%, alt: "The render. The robot has a soft shadow, but there is a hard-edged gray shape on the wall behind it."),
        (((0.245, 0.22), (0.36, 0.15), [The panel's shadow]),),
      ),
      [Make it glow],
    )[
      Give the plane a new material, open #ui("Emission"), and type a #ui("Luminance"). The soft shadow is there, but so is
      a hard one on the wall, from a light you didn't make.
      #values(([Luminance], [45]))
    ],
    step(image("images/dark-light.png", width: 100%, alt: "The same render with nothing on the wall but the robot's soft shadow."), [Turn off the camera's light])[
      A render with none of the editor's lights in it gets one at the camera, and a glowing mesh doesn't count. Create a point light
      anywhere and turn it down to nothing.
      #values(([Intensity], [0]))
    ],
  ) + v(0.05in),
)[
  === A bigger panel is softer

  These lights all hang in the same place and are equally bright. The shadow is darkest near the robot and
  softens as it gets farther away, and a larger panel makes it soften sooner.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 1fr, 1fr),
    column-gutter: 0.14in,
    {
      image("images/size-none.png", width: 100%, alt: "The robot with a hard black shadow across the floor and up the wall. The antenna's shadow is clear.")
      caption([A point light at 180.], [Every edge is sharp, even the antenna's.])
    },
    {
      image("images/size-small.png", width: 100%, alt: "The same shadow with blurred edges. The antenna's shadow is gone.")
      caption([Half a meter, at 720.], [The antenna's shadow is gone.])
    },
    {
      image("images/size-middle.png", width: 100%, alt: "A shadow that fades out before it reaches the wall.")
      caption([2 meters, at 45.], [The shadow fades before it gets to the wall.])
    },
    {
      image("images/size-large.png", width: 100%, alt: "A short, faint shadow close to the robot.")
      caption([4 meters, at 11.], [Only the floor near the robot is dark.])
    },
  )

  #v(0.04in)
  Every part of the panel glows, so a bigger one gives more light. To swap a point light for a panel, divide
  the light's intensity by the panel's area. A panel 2 meters on a side has an area of 4, and 180 ÷ 4 is 45.

  #v(1fr)
  === A sky

  For a picture outdoors, hang a very large panel overhead and make it pale blue. This one is 20 meters across and 16 meters up, with a
  #ui("Luminance") of 3. Then add a distant light for the sun.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/sky.png", width: 100%, alt: "The robot in dim blue light, with a small dark patch on the floor under it.")
      caption([The sky alone.], [An overcast day. Only the floor right under the robot is dark.])
    },
    {
      image("images/sun-and-sky.png", width: 100%, alt: "The robot in warm light, with a hard-edged blue shadow running back across the floor.")
      caption([#right-way With a sun.], [The shadow has a hard edge again, but the sky fills it with blue.])
    },
    {
      image("images/sky-too-wide.png", width: 100%, alt: "The robot in dim blue light again, with no sunlight.")
      caption([#wrong A sky 60 meters across.], [It's a roof, and the sun can't get in under it.])
    },
  )

  #v(1fr)
  #grid(
    columns: (1fr, 2.02in),
    column-gutter: 0.22in,
    [
      === Keep it out of the picture

      Unlike the editor's lights, a panel shows up in the render. It also shines from both sides, so one that hangs
      close to a wall lights the wall as well.

      Move it straight back until it's out of the frame, and scale it up as you go. At twice the distance and twice
      the size, with the same #ui("Luminance"), its light and its shadows stay nearly the same.
    ],
    {
      image("images/in-the-frame.png", width: 100%, alt: "A glowing white panel stands beside the robot, in plain sight.")
      caption([#wrong In the frame.], [It's the brightest thing in the picture.])
    },
  )

  #v(1fr)
  #panel([Soft shadows are grainy], accent: accent)[
    The softer the shadow, the more samples it takes to come out smooth. The pictures here use 16, the most the
    render settings allow. While you're still moving things around, set #ui("Samples") to 4 and choose #ui("Denoised") from
    the #ui("Channel") box in the render view. At the default of 2 there are too few samples to denoise, and you'd see no change.
  ]
  #v(0.05in)
]
