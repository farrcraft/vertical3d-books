#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#topic(
  chapter: [Materials],
  title: "Images and texture sets",
  accent: accent,
  intro: [
    Any value in a material can be read from an image, so it can change from one spot on the mesh to the next. The
    rivets, stripes, and worn edges on this robot are all painted.
  ],
  grid(
    columns: (3.6in, 1fr),
    column-gutter: 0.22in,
    image("images/finished.png", width: 100%, alt: "A teal robot with bare metal edges, a cream stripe around its waist and wrists, and a dark chest screen that shows a glowing ring over three bars."),
    [
      === A robot to follow along with

      This robot comes with Vertical3D. Its shape is as plain as the orange one's, but its faces have been laid out
      so that a painted image fits them.

      Choose #menu("File", "Import", "glTF") and open `robot.glb` from `data\diorama\models` in the program's
      folder. It arrives with its images already in place.

      To see how that's done, make a new material and assign it to the body and both arms. They turn plain gray. The images are in
      `data\vertical3d\scripts\examples\robot`, and there are five of them.
    ],
  ) + v(1fr) + [
    === Put an image on one value

    Every row that can take an image has a checkered button near its right end. Click it and choose a file. The row
    shows the file's name from then on, and the button lights up. The cross next to it puts the plain value back.

    #v(0.04in)
    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.25in,
      {
        image("images/row-color.png", width: 100%, alt: "Two rows of the material editor. Color reads Robot_base_color.png, and the list under it says From the File.")
        caption([An image for a color.], [The list under the row says how to read the file's colors. Leave it at #ui("From the File")
          unless you know that the file is labeled wrong.])
      },
      {
        image("images/row-number.png", width: 100%, alt: "Two rows of the material editor. Roughness reads Robot_specular_roughness.png, and Channel under it says First.")
        caption([An image for a number.], [Black is 0 and white is 1. Some programs pack three gray images into the red, green, and
          blue of one file, and #ui("Channel") is where you say which to read.])
      },
    )
  ] + v(1fr) + panel([Bumps that go the wrong way], accent: accent)[
    A normal map goes on #ui("Normal"), under #ui("Geometry"). There are two conventions for them, and nothing in the file
    says which one it follows. If the rivets look like dents, change the #ui("Green") list under the row from
    #ui("Up, as OpenGL") to #ui("Down, as DirectX").
  ] + v(0.05in),
)[
  === What each image adds

  #v(0.02in)
  #grid(
    columns: (1fr,) * 4,
    column-gutter: 0.14in,
    {
      image("images/color.png", alt: "The robot's body in teal with gray edges, looking like colored plastic.")
      caption([Color.], [The paint is there, but the bare edges look like gray plastic.])
    },
    {
      image("images/metal.png", alt: "The same body. The gray edges now shine like metal.")
      caption([Metalness and roughness.], [Now the edges are metal, and the paint isn't.])
    },
    {
      image("images/normal.png", alt: "The same body with seams and rivets that catch the light.")
      caption([Normal.], [Seams and rivets catch the light. The mesh is as flat as before.])
    },
    {
      image("images/glow.png", alt: "The same body with a glowing blue ring and three bars on its chest.")
      caption([Emission.], [The screen lights up once #ui("Luminance") is above 0.])
    },
  )

  #v(1fr)
  === Read the whole set at once

  #grid(
    columns: (1fr, 2.45in),
    column-gutter: 0.25in,
    [
      Painting programs write these images as a set, one file for each value. The editor can read the set in one go:

      + Select the body and both arms.
      + Choose #menu("File", "Import", "Texture Set").
      + Open any one image of the set. The editor finds the others by their names.

      You get a new material with every image in its place, and the meshes you selected are wearing it. It's named
      for the set, so here it's `Robot.001`, because the robot came with a `Robot`.

      The names have to follow a pattern the editor knows. It reads the ones that Substance 3D Painter exports, and the usual
      names of texture libraries. An image it has no use for, such as a height map, is left out, and a notice tells you
      so.
    ],
    image("images/set.png", width: 100%, alt: "The material editor after the import. Color, Metalness, and Roughness each show the name of an image."),
  )

  #v(1fr)
  === Why it doesn't fit every mesh

  #grid(
    columns: (1.6in, 1.6in, 1fr),
    column-gutter: 0.18in,
    {
      image("images/no-uvs.png", alt: "The first robot with patches of the image scattered over its body, cut off in odd places.")
      caption([#wrong The orange robot.], [The same image, on faces that weren't laid out for it.])
    },
    {
      image("images/color.png", alt: "The second robot's body, with the stripe and edges where they belong.")
      caption([#right-way The one from the file.], [Each face has its own part of the image.])
    },
    [
      UVs say which part of an image each face shows. A shape from the #ui("Create") menu has them, and so does most of
      what you import. Extruding doesn't make sensible new ones, so an image on a mesh you've modeled usually comes out in pieces.

      The editor has no window for laying out UVs. A script can do it with `transform.poly.project_uvs()`, but for a
      model with painted textures it's easier to lay it out in another program and import it.

      #v(0.03in)
      #panel([Don't move the images], accent: accent)[
        A material remembers where each file is and doesn't keep a copy. Put them in the project's folder first.
      ]
    ],
  )
  #v(0.05in)
]
