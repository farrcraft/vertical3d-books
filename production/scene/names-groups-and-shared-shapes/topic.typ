#import "/shared/design/book.typ": *
#import "../accent.typ": accent

/// Pictures in a row of equal columns, each with its caption.
#let row(..entries) = grid(
  columns: (1fr,) * entries.pos().len(),
  column-gutter: 0.16in,
  ..entries.pos().map(((picture, body)) => {
    picture
    caption(..body)
  }),
)

#topic(
  chapter: [The scene],
  title: "Names, groups, and shared shapes",
  accent: accent,
  intro: [
    Everything in a scene has a row in the outliner. A few minutes spent naming and grouping those rows
    saves you from hunting for the right cube later.
  ],
  [
    === Name things as you make them

    #grid(
      columns: (1.65in, 1.65in, 1fr),
      column-gutter: 0.18in,
      {
        image("images/unnamed.png", alt: "The outliner with rows named Cube, Cube.001 and so on up to Cube.004, then Cylinder.")
        caption([#wrong As they come.], [Which of these is the head?])
      },
      {
        image("images/named.png", alt: "The outliner with a row named Robot, and under it Body, Head, Antenna, Tip, ArmRight, and ArmLeft.")
        caption([#right-way Named and grouped.], [The same six meshes.])
      },
      [
        A new item is named for its kind, with a number when that name is taken. Double-click its row in the
        outliner, type a better name, and press #key("Enter").

        No two items can have the same name. If you call a second mesh #ui("Head"), the editor adds a number and
        you get #ui("Head.001").

        In a long list, type part of a name in the #ui("Filter") field. If rows seem to be missing later,
        look there first, because the filter stays on until you clear it. The arrow beside a group folds
        away what's in it.
      ],
    )
  ] + v(1fr) + [
    === Group what belongs together

    Select the items and choose #menu("Create", "Group"). The group appears at the average of their positions,
    already selected, and nothing moves. Click the group's row in the outliner whenever you want the whole
    thing, since a click on a mesh in a view selects only that mesh.

    A group can go inside another group. Give each robot a group, for example, and you can put a whole row of
    robots in one more to move the row.

    #v(0.04in)
    #row(
      (image("images/body-alone.png", alt: "The robot's body has moved to the right, leaving its head and one arm hanging in the air."),
        ([#wrong No group.], [The body moves and leaves the rest behind.])),
      (image("images/group.png", alt: "The whole robot with a small amber box around its neck and the Move handles inside the box."),
        ([Grouped.], [The small box marks the group. It stays the same size, whatever is in it.])),
      (image("images/group-turned.png", alt: "The whole robot leaning over to the left, with the rings of the Rotate handles at its neck."),
        ([Rotated.], [The parts turn together about the box.])),
      (image("images/group-copy.png", alt: "Two robots side by side. The one on the right has the Move handles."),
        ([Duplicated.], [#key("Ctrl") #key("D") copies the group and what's in it. The copy starts out on top of the original, so
          move it.])),
    )
  ] + v(1fr) + panel([Taking a group apart], accent: accent)[
    There's no command to ungroup. Select each item in turn and choose #ui("None") from the #ui("Parent") list on
    the #ui("Item") tab, and it comes out without moving. Do that before you delete the group, because
    #key("Ctrl") #key("Delete") on a group deletes everything in it as well.
  ] + v(0.05in),
)[
  === Make one item follow another

  #grid(
    columns: (1fr, 1.55in, 1.55in),
    column-gutter: 0.18in,
    [
      Any item can be the parent of another, not only a group. The antenna should go wherever the head
      goes, so make the head its parent:

      + Click #ui("Antenna") in the outliner.
      + In the properties editor, on the #ui("Item") tab, choose #ui("Head") from the #ui("Parent") list.
      + Do the same for #ui("Tip").

      Neither one moves when you do this. From then on they follow the head, and you can still move them on
      their own. The numbers under #ui("Transform") change, because they're now measured from the head.
    ],
    {
      image("images/head-alone.png", alt: "The robot's head leans to the left while its antenna still stands straight up, no longer in the middle of the head.")
      caption([#wrong Without a parent.], [The head leans out from under its antenna.])
    },
    {
      image("images/head-parent.png", alt: "The robot's head leans to the left and its antenna leans with it.")
      caption([#right-way With the head as parent.], [Only the head was rotated.])
    },
  )

  #v(1fr)
  === When two items share a shape

  Some files that you import place one mesh in several spots, and those items share a single shape. Move or
  scale one of them as a whole and the others stay put, but any change to its vertices, edges, or faces shows
  up in all of them. A duplicate made with #key("Ctrl") #key("D") doesn't share. It gets a shape of its own.

  #v(0.04in)
  #row(
    (image("images/pillars.png", alt: "Two gray eight-sided pillars, both outlined in amber."),
      ([Two items, one shape.], [This is `pillars.glb`, which comes with the program.])),
    (image("images/pillars-both.png", alt: "Both pillars now flare out at the top. Only the left one is selected."),
      ([The left one's top scaled.], [The right one changes too.])),
    (image("images/pillars-one.png", alt: "The left pillar flares out at the top and the right one is straight."),
      ([Made unique first.], [Now the change stays on the left.])),
  )

  #v(0.08in)
  #grid(
    columns: (1fr, 2.1in),
    column-gutter: 0.25in,
    [
      The outliner tells you which items share. To change one alone, select it and choose
      #menu("Edit", "Make Unique") before you start.

      To try it, choose #menu("File", "Import", "glTF") and open `pillars.glb` from `data\vertical3d\scripts\examples` in the
      program's folder.
    ],
    image("images/shared.png", alt: "The outliner with two rows, LeftPillar (shared by 2) and RightPillar (shared by 2)."),
  )

  #v(1fr)
  === Clear the view while you work

  #grid(
    columns: (1.25in, 1.25in, 1fr),
    column-gutter: 0.18in,
    {
      image("images/hidden.png", alt: "The robot without its body. The head and both arms hang in the air.")
      caption([Hide.], [#key("Ctrl") #key("H") hides what you've selected.])
    },
    {
      image("images/isolated.png", alt: "The robot's head by itself, with the group's box below it.")
      caption([Isolate.], [#key("Alt") #key("H") hides everything else.])
    },
    panel([Getting it back], accent: accent)[
      #key("Ctrl") #key("Shift") #key("H") shows every item again. For just one, click its eye in the outliner,
      where a hidden item is dimmed.

      Hiding is only for the views, and a render still includes whatever you hid. Clear #ui("Shown in renders") on
      the #ui("Item") tab to leave something out of the picture.
    ],
  )
]
