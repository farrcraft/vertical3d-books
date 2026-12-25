#import "/shared/design/book.typ": *
#import "../accent.typ": accent

/// Values to type into the properties editor, as (field, value) pairs.
#let values(..rows) = block(width: 100%, above: 0.09in, below: 0.09in, fill: luma(94%), radius: 3pt, inset: (x: 0.09in, y: 0.08in), {
  set text(font: sans, size: 8.4pt)
  grid(
    columns: (auto, 1fr),
    column-gutter: 0.12in,
    row-gutter: 0.075in,
    ..rows.pos().map(((field, value)) => (text(weight: "semibold", field), align(right, value))).flatten(),
  )
})

/// One step of building the set: its picture, a title, and what to do.
#let step(picture, title, body) = {
  picture
  v(-0.03in)
  text(font: sans, size: 11pt, weight: "bold", title)
  set text(size: 9pt)
  set par(leading: 0.55em, spacing: 0.7em)
  parbreak()
  body
}

#topic(
  chapter: [Getting started],
  title: "A first render",
  accent: accent,
  intro: [
    A view in the editor is a working sketch. For a finished picture, put a floor and a wall around the robot, light
    it, and let moya work out where the light goes.
  ],
  image("images/finished.png", width: 100%, alt: "The orange robot hovering in front of a pale wall in warm light, with its shadow falling across the floor and up the wall.") + v(1fr) + grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    step(
      image("images/set.png", alt: "The robot on a wide floor, with a tall wall behind it."),
      [1. A floor and a wall],
      [
        Open the robot and choose #menu("Create", "Poly", "Plane"). Type these into the properties editor to
        make it a floor:
        #values(([Scale], [20, 1, 20]))
        Add a second plane for the wall:
        #values(([Translation], [0, 0, −2]), ([Rotation], [90, 0, 0]), ([Scale], [20, 1, 20]))
        Without them the robot floats in black, with nothing to catch its shadow.
      ],
    ),
    step(
      image("images/light.png", alt: "The same set with a light drawn as three parallel lines, up and to the left of the robot."),
      [2. A light],
      [
        Choose #menu("Create", "Light", "Distant"). It works like the sun, so only its direction matters, not
        where it stands.
        #values(([Rotation], [25, 150, 0]), ([Intensity], [3]), ([Green], [0.85]), ([Blue], [0.65]))
        Taking out some green and blue warms the light. A new light has an intensity of 1, which looks dull on
        this set.
      ],
    ),
    step(
      image("images/camera.png", alt: "The same set with a camera, drawn as an amber pyramid, facing the robot."),
      [3. A camera],
      [
        Point at the Perspective view, then choose #menu("Create", "Camera", "Perspective"). The camera
        starts where the view is. These values give the picture above:
        #values(([Translation], [2.2, 1.9, 4.6]), ([Rotation], [8, −158, 0]), ([Field of View], [38]))
        Or skip them, and frame the robot in the view before you make the camera.
      ],
    ),
  ) + v(0.05in),
)[
  === Render it

  #grid(
    columns: (1fr, 3.75in),
    column-gutter: 0.22in,
    [
      Leave the camera selected, because that's how the editor knows which one to use. Click the
      #ui("Rendering") tab, and then the #ui("Render") button.

      A rough picture shows up almost at once and gets cleaner as moya works. The line beside
      #ui("Channel") tells you when it's done.

      Press #key("Ctrl") #key("S") before a long render. moya runs inside the editor here, so if it fails, the
      editor closes too.
    ],
    {
      image("images/render-view.png", alt: "The Rendering workspace. The render view shows a grainy picture of the robot, and the render settings on the right hold its width, height, samples, and device.")
      caption([The first try.], [It's small and grainy because the settings start low, at 640 by 480 with 2
        samples.])
    },
  )

  #v(1fr)
  === Clean up the grain

  #grid(
    columns: (1fr, 1.75in, 1.75in),
    column-gutter: 0.2in,
    [
      Under #ui("Render Settings"), set #ui("Width") to 1280, #ui("Height") to 720, and #ui("Samples") to 8.
      The picture renders again by itself.

      #ui("Samples") counts along each side of a pixel, so 2 means 4 samples in every pixel and 8 means 64.
      That's sixteen times the work, and the larger size adds to it. Stay at 2 while you're moving things
      around, and raise it for the picture you want to keep.
    ],
    {
      image("images/samples-2.png", width: 100%, alt: "The robot's head, covered in dark and light specks.")
      caption([2 samples.], [The grain is worst in the shade.])
    },
    {
      image("images/samples-8.png", width: 100%, alt: "The same head, nearly smooth.")
      caption([8 samples.], [The large picture on the facing page used 16.])
    },
  )

  #v(1fr)
  === If it doesn't look like this

  #grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    {
      image("images/point-1.png", alt: "A render that is almost completely black.")
      caption([Almost black.], [This is a point light at an intensity of 1. Point and spot lights fade with
        distance, so they need far more than a distant light does.])
    },
    {
      image("images/point-100.png", alt: "The same scene, brightly lit.")
      caption([The same light at 100.], [It's a little over 4 meters from the robot. At twice the distance it
        would need four times the intensity.])
    },
    {
      image("images/wrong-view.png", alt: "The robot, tiny, seen straight on in front of a wall.")
      caption([The wrong view.], [The camera wasn't selected, so the render used the last view you pointed at.
        Click #ui("Perspective Camera") in the outliner and render again.])
    },
  )

  #v(1fr)
  #panel([Keep the picture], accent: accent)[
    The render view has no button to save what it shows. #ui("Batch Render") writes files, and it renders every
    frame of the timeline, so cut the timeline down to one frame first.

    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.3in,
      [
        + Click the #ui("Animation") tab. In the timeline, set both #ui("Range") fields to 1. The second one starts
          at 120.
        + Save the project with #key("Ctrl") #key("S").
      ],
      [
        #set enum(start: 3)
        + Choose #menu("Render", "Batch Render").
        + Look in the project's `renders` folder. Each camera has a folder of its own there, such as `camera10`,
          with the PNG inside.
      ],
    )
  ]
  #v(0.05in)
]
