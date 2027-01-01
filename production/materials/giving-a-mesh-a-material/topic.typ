#import "/shared/design/book.typ": *
#import "../accent.typ": accent

#let balls(..entries) = grid(
  columns: (1fr,) * entries.pos().len(),
  column-gutter: 0.14in,
  ..entries.pos().map(((picture, body)) => {
    picture
    caption(..body)
  }),
)

#topic(
  chapter: [Materials],
  title: "Giving a mesh a material",
  accent: accent,
  intro: [
    A material says how a surface looks when light hits it. You make one, choose its values, and hand it to as
    many meshes as you like. Change it later, and all of them change.
  ],
  [
    === The Shading workspace

    Click the #ui("Shading") tab at the top of the window. Everything in this chapter happens here.

    #v(0.03in)
    #image("images/workspace.png", width: 100%, alt: "The Shading workspace. Two views of the robot sit side by side, with its body teal in both. The pattern graph is under them, and the lists and sliders of a material are down the right side.")
    #v(-0.02in)
    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.2in,
      caption([Left view.], [Smooth shading. It's quick, but the only part of a material it shows is the base color.]),
      caption([Right view.], [Rendered by moya as you work, so judge a material here. An unlit scene gets a light at the camera.]),
      caption([Right side.], [The materials panel lists what you've made. The values of the one you choose are below it.]),
    )
  ] + v(1fr) + [
    === A new shell for the robot

    #v(0.03in)
    #grid(
      columns: (1fr, 1fr, 1fr),
      column-gutter: 0.2in,
      step(image("images/select.png", width: 100%, alt: "The orange robot with its body outlined in amber."), [Select the body])[
        Open the robot and add a distant light. Then press #key("5") for the Object mask and click the body.
      ],
      step(
        block(width: 100%, height: 1.55in, fill: screen, align(horizon, image("images/new.png", width: 100%, alt: "The materials panel. Its buttons are New, Duplicate, Delete, Assign to Items, and Assign to Faces. The Name field says Shell, and Shell is chosen in the list."))),
        [Make the material],
      )[
        Click #ui("New"), type `Shell` in the #ui("Name") field, and press #key("Enter"). Nothing wears it yet, so
        click #ui("Assign to Items").
      ],
      step(image("images/assigned.png", width: 100%, alt: "The robot with a teal body and orange arms."), [Pick a color])[
        Under #ui("Base"), click the swatch beside #ui("Color") and choose a dark teal. Both views follow while you
        drag.
      ],
    )
  ] + v(1fr) + [
    The gray panel on the chest turned teal as well. A material covers any colors painted on the faces that wear
    it, and #ui("Assign to Items") gives it to every face. The next topic puts the chest back.

    To take a material off, choose #ui("No Material") in the list and assign that.
  ] + v(0.05in),
)[
  === Start with three values

  #grid(
    columns: (1.5in, 1fr),
    column-gutter: 0.22in,
    row-gutter: 0.14in,
    [
      #ui("Color"), #ui("Metalness"), and #ui("Roughness") decide most of what you see. Set them first, and leave the
      rest alone until you know what's missing.

      These red balls differ only in their roughness. A new material starts at 0.3.
    ],
    balls(
      (image("images/plain-shiny.png", alt: "A red ball with sharp white reflections of two lights."), ([0.05.], [Glazed china, or wet paint.])),
      (image("images/plain-middle.png", alt: "The same red ball with soft, blurred reflections."), ([0.3.], [Most plastic.])),
      (image("images/plain-dull.png", alt: "The same red ball with no clear reflections."), ([0.7.], [Unglazed clay.])),
    ),
    [
      Here the color is gold, #ui("Metalness") is 1, and the roughness is the same as above.

      Keep #ui("Metalness") at 0 or 1, since few real surfaces are in between. If a shiny metal renders nearly black,
      give it something to reflect.
    ],
    balls(
      (image("images/metal-shiny.png", alt: "A polished gold ball that mirrors the lights, the dark room, and the floor."), ([0.05.], [Polished. You mostly see the room.])),
      (image("images/metal-middle.png", alt: "A gold ball with blurred bright spots."), ([0.3.], [Brushed, and the easiest to light.])),
      (image("images/metal-dull.png", alt: "A gold ball with a wide, faint glow in place of reflections."), ([0.7.], [It hardly looks like metal.])),
    ),
  )

  #v(1fr)
  === When three aren't enough

  The other headings start out folded. Click one to open it.

  #v(0.04in)
  #balls(
    (image("images/glass.png", alt: "A clear ball. The floor and wall show through it, and it throws a bright patch of light on the floor."), ([Glass.], [Under #ui("Transmission"), set #ui("Weight") to 1. Bring #ui("Roughness") down to 0.])),
    (image("images/coat.png", alt: "A deep red ball with sharp reflections over a soft surface."), ([Car paint.], [A dull red with a #ui("Coat") #ui("Weight") of 1, like varnish over it.])),
    (image("images/fuzz.png", alt: "A purple ball with a pale, soft edge."), ([Velvet.], [#ui("Fuzz") #ui("Weight") brightens the edges, as short fibers do.])),
    (image("images/glow.png", alt: "An orange ball that glows evenly and tints the floor under it."), ([A lamp.], [Raise #ui("Luminance") under #ui("Emission"), and choose its #ui("Color").])),
  )

  #v(1fr)
  #panel([Keeping painted colors], accent: accent)[
    The robot's own colors are painted on its faces, and the only way to paint more is from the console. Select
    some faces, press #key("Shift") #key("F4") with the cursor over a view, and run the first line below. The numbers are
    red, green, and blue, from 0 to 1. The second line makes a material show the paint in place of its own color.

    #v(0.02in)
    #set text(size: 8pt)
    `transform.poly.color({ color: [0.85, 0.32, 0.05] })` \
    `material.set({ material: "Shell", input: "base_color", attribute: "color" })`
  ]
  #v(0.05in)
]
