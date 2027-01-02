#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let under(title, picture, body) = grid(
  columns: (1fr, 4.05in),
  column-gutter: 0.22in,
  {
    text(font: sans, size: 12pt, weight: "bold", title)
    parbreak()
    body
  },
  picture,
)

#topic(
  chapter: [Light],
  title: "Point, distant, and spot",
  accent: accent,
  intro: [
    The editor has three kinds of light. Each one hangs in the same place in these pictures, up in front of the robot
    and a little to the left, so only the kind of light changes.
  ],
  under(
    [Distant],
    image("images/distant.png", width: 100%, alt: "The robot between two pairs of posts, all equally bright. Every shadow runs back and to the right."),
    [
      Every ray runs the same way, as sunlight does. The posts are equally bright from one end of the row to the
      other, and so is the floor.

      Use it for the sun or the moon, or when you just want to see what you've made.

      #values(([Intensity], [3]))
    ],
  ) + v(1fr) + under(
    [Point],
    image("images/point.png", width: 100%, alt: "The same row. The floor is bright in front and black behind, and the shadows spread out to both sides."),
    [
      The rays leave one place in all directions, so the shadows fan out. The light fades with distance, and the back
      of the floor is lost in the dark.

      Use it for a bare bulb or a candle.

      #values(([Intensity], [60]))
    ],
  ) + v(1fr) + under(
    [Spot],
    image("images/spot.png", width: 100%, alt: "The same row in a pool of light with a soft rim. The post at the left end is almost lost in the dark."),
    [
      This is a point light with a shade around it. Inside the cone it's as bright as the point light was, and its
      shadows fall the same way.

      Use it for a desk lamp, a flashlight, or a stage, and to keep light off things you don't want noticed.

      #values(([Intensity], [60]))
    ],
  ) + v(0.05in),
)[
  === Telling them apart in a view

  #grid(
    columns: (1fr, 3.5in),
    column-gutter: 0.22in,
    [
      A view draws each light as a few lines. The lights themselves never show in a render, so you can put one
      right in front of the camera.

      If you chose the wrong kind, there's no need to start over. Select the light and change its #ui("Type") in the
      properties editor. It keeps its place and its color, but check the intensity.
    ],
    annotated(
      image("images/drawn.png", width: 100%, alt: "Three lights in a view. The first is a star of three crossed lines, the second is three parallel lines with an arrowhead, and the third is a cone."),
      (
        ((0.113, 0.72), (0.113, 0.86), [Point]),
        ((0.50, 0.71), (0.50, 0.86), [Distant]),
        ((0.762, 0.48), (0.762, 0.86), [Spot]),
      ),
    ),
  )

  #v(1fr)
  === How bright to make it

  A distant light is as bright at a hundred meters as at one. The other two fade with the square of the distance,
  so moving one twice as far away takes four times the intensity.

  #v(0.03in)
  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/near.png", width: 100%, alt: "The robot in front of a wall, brightly lit, with a large shadow beside it.")
      caption([2 meters away, at 20.], [The shadow is much larger than the robot.])
    },
    {
      image("images/far.png", width: 100%, alt: "The same robot, much darker, with a smaller shadow.")
      caption([4 meters away, still at 20.], [The robot gets a quarter of the light.])
    },
    {
      image("images/far-brighter.png", width: 100%, alt: "The robot as bright as in the first picture, with the smaller shadow. The wall is brighter than before.")
      caption([4 meters away, at 80.], [The robot is back to where it was. The wall is brighter, and the shadow is
        closer to the robot's own size.])
    },
  )

  #v(0.04in)
  For a first guess, take the intensity you'd give a distant light and multiply it by the distance squared. The
  lights on the facing page are 4.5 meters from the robot, and 3 × 4.5 × 4.5 is about 60. Type numbers like
  that, because dragging the field adds only 5 for every hundred pixels.

  #v(1fr)
  === Shaping a spot

  #grid(
    columns: (1fr, 1fr, 1fr, 1fr),
    column-gutter: 0.14in,
    {
      image("images/cone-default.png", width: 100%, alt: "The robot in a wide circle of light with a slightly soft rim.")
      caption([Cone 0.52, Soft Edge 0.09.], [What a new spot has.])
    },
    {
      image("images/cone-narrow.png", width: 100%, alt: "A smaller circle, on the robot's head and chest.")
      caption([Cone 0.3.], [Narrower, and no brighter.])
    },
    {
      image("images/edge-none.png", width: 100%, alt: "The wide circle with a sharp rim.")
      caption([Soft Edge 0.], [A hard rim, like a theater spotlight.])
    },
    {
      image("images/edge-soft.png", width: 100%, alt: "The wide circle fading gradually from its middle to its rim.")
      caption([Soft Edge 0.5.], [It fades nearly all the way in.])
    },
  )

  #v(1fr)
  #panel([Cone and Soft Edge are in radians], accent: accent)[
    Divide degrees by 57.3 to get them. #ui("Cone") is measured from the middle of the beam to its side, so the
    default of 0.52 is 30 degrees, and the whole beam is 60 degrees across. The soft edge lies inside the cone and can't be wider
    than it. If the editor won't take a smaller cone, bring #ui("Soft Edge") down first.
  ]
  #v(0.05in)
]
