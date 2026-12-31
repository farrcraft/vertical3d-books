#import "/shared/design/book.typ": *
#import "../accent.typ": accent

/// One of the release's downloads: who it is for, its file, and its size.
#let download(name, system, file, size, body) = {
  block(below: 0.08in)[#text(font: sans, size: 13pt, weight: "bold", name) #h(1fr) #text(font: sans, size: 9pt, fill: quiet, system)]
  block(width: 100%, fill: screen, radius: 3pt, inset: (x: 0.1in, y: 0.11in), {
    set text(fill: white)
    set par(leading: 0.5em)
    text(size: 7.6pt, file)
    linebreak()
    text(font: sans, size: 8pt, fill: white.darken(25%), size)
  })
  caption(..body)
}

/// A folder and what is in it, as (name, what it is) pairs.
#let folder(path, ..entries) = block(width: 100%, fill: screen, radius: 3pt, inset: (x: 0.13in, y: 0.12in), {
  set text(font: sans, size: 8.4pt, fill: white)
  set par(leading: 0.5em)
  text(size: 8.6pt, raw(path))
  v(0.03in)
  grid(
    columns: (auto, 1fr),
    column-gutter: 0.14in,
    row-gutter: 0.075in,
    ..entries.pos().map(((name, body)) => (pad(left: 0.12in, text(size: 8.6pt, fill: accent.lighten(55%), raw(name))), body)).flatten(),
  )
})

/// A path that must not break across lines.
#let whole(path) = box(raw(path))

/// Lines to type at a command prompt.
#let typed(body) = block(width: 100%, fill: luma(94%), radius: 3pt, inset: (x: 0.1in, y: 0.09in), text(size: 8.2pt, body))

#topic(
  chapter: [Getting started],
  title: "Install",
  accent: accent,
  intro: [
    The editor, moya, and five small demos come in one download. Get release #release, which is the one
    this book describes, from #link("https://github.com/farrcraft/vertical3d/releases")[*github.com/farrcraft/vertical3d/releases*].
  ],
  v(0.04in) + grid(
    columns: (1fr, 1fr, 1fr),
    column-gutter: 0.2in,
    download("Installer", "Windows", raw("vertical3d-" + release + "-\nwindows-x64-setup.exe"), "126 MB",
      ([The one to get.], [It adds the editor to the Start menu, and Windows can uninstall it for you.])),
    download("Zip", "Windows", raw("vertical3d-" + release + "-\nwindows-x64.zip"), "272 MB",
      ([For a computer you don't manage.], [The same files, with nothing to install.])),
    download("Flatpak", "Linux", raw("vertical3d-" + release + "-\nlinux-x86_64.flatpak"), "242 MB",
      ([One file for any distribution.], [You need Flatpak itself first. There is no download for the Mac.])),
  ) + v(1fr) + [
    === On Windows, with the installer

    #grid(
      columns: (1fr, 2.75in),
      column-gutter: 0.25in,
      [
        + Run the file you downloaded, and say yes when Windows asks for administrator permission.
        + Step through the installer. #box[It puts everything in] #whole("C:\\Program Files\\Vertical3D").
        + Open the Start menu, find the *Vertical3D* folder, and choose *Vertical3D Editor*.

        The demos are in that folder too. You won't see moya there, because it has no window of its own.
        The editor runs it for you when you render.
      ],
      panel([If Windows says it protected your PC], accent: accent)[
        The installer isn't signed yet, so Windows doesn't know who made it. Click *More info*, and then
        *Run anyway*.

        Do that only for a file that came from the address at the top of this page.
      ],
    )
  ] + v(1fr) + [
    === On Windows, with the zip

    Unpack the whole zip into a folder of your own and run `vertical3d.exe` from there. Don't drag that one
    file out to the desktop, because it needs the `data` folder and the other files beside it. If you want
    it on the desktop, make a shortcut.
  ] + v(1fr) + [
    === On Linux

    Open a terminal in the folder that holds the download. The first line adds Flathub, which supplies the
    libraries that the editor runs on, and does nothing if you already have it.

    #typed(raw("flatpak remote-add --user --if-not-exists flathub \\\n    https://dl.flathub.org/repo/flathub.flatpakrepo\nflatpak install --user vertical3d-" + release + "-linux-x86_64.flatpak"))

    The editor then appears among your applications. It can see only your documents folder, so keep
    projects, textures, and scripts there.
  ] + v(1fr) + [
    === What goes where on Windows

    #grid(
      columns: (1fr, 1fr),
      column-gutter: 0.2in,
      {
        folder("C:\\Program Files\\Vertical3D",
          ("vertical3d.exe", [the editor]),
          ("moya.exe", [the renderer]),
          ("data\\", [menus, icons, and example scripts]))
        caption([The program.], [A newer installer replaces all of this, so don't keep anything of yours here.])
      },
      {
        folder("Documents\\Vertical3D\\robot",
          ("project.json", [the file you choose to open it]),
          ("scenes\\", [everything you've modeled]),
          ("renders\\", [pictures from a batch render]))
        caption([A project.], [Each one is a folder. To back it up, copy the whole folder.])
      },
    )
  ] + v(0.05in),
)[
  === Starting it for the first time

  #grid(
    columns: (1fr, 4.3in),
    column-gutter: 0.2in,
    [
      You get four views of an empty scene, with the outliner and the properties editor on the right.

      Click the cube at the left end of the menu bar, choose #ui("About Vertical|3D"), and check that the
      version is #release. In another release, some menus and pictures won't match this book.

      #key("Escape") closes the editor. It asks first if you have changes to save.
    ],
    {
      image("images/first-start.png", alt: "The editor's window. Four empty views, each with a grid, fill most of it. The outliner and the properties editor are on the right.")
      caption([The #ui("Modelling") workspace.], [Its tab is at the top, in case yours opens on another.])
    },
  )

  #v(1fr)
  === Opening this book's robot

  #grid(
    columns: (1fr, 1.72in, 1.72in),
    column-gutter: 0.2in,
    [
      The robot comes as a script, which builds it in the editor a piece at a time. Download
      #whole("vertical3d-production-models.zip") from
      #link("https://github.com/farrcraft/vertical3d-books/releases")[*github.com/farrcraft/vertical3d-books/releases*]
      and unpack it.

      In File Explorer, go to the folder that now holds `robot.ts`. Click the address bar, type `cmd`, and press
      #key("Enter"). Then type the line below.
    ],
    {
      image("images/robot-far.png", alt: "The Perspective view with a tiny robot at its center.")
      caption([At first.], [The robot is there, but the view starts a long way off.])
    },
    {
      image("images/robot-close.png", alt: "The same view with the robot much larger.")
      caption([Closer.], [Hold #key("Left Alt") and drag right with the left button.])
    },
  )
  #typed(raw("\"C:\\Program Files\\Vertical3D\\vertical3d.exe\" --script robot.ts"))

  If you run the editor from its zip, put the path of your own `vertical3d.exe` between the quotation marks. On Linux, put
  `robot.ts` in your documents folder, open a terminal there, and type this instead:

  #typed(raw("flatpak run com.farrcraft.Vertical3D --script robot.ts"))

  Now choose #menu("File", "Save As") and name it `robot`. From then on it's an ordinary project, and
  #menu("File", "Open") brings it back without the script.

  #v(1fr)
  #grid(
    columns: (1fr, 1fr),
    column-gutter: 0.2in,
    panel([If no window appears], accent: accent)[
      The editor needs a graphics driver that supports Vulkan 1.3. Update the driver first, from the
      website of whoever made your graphics card.

      If that doesn't help, open `v3d.log` in #whole("%APPDATA%\\Vertical3D\\Editor"). On Linux it's in
      #raw("~/.var/app/com.farrcraft.Vertical3D/data/Vertical3D/Editor"). The last lines say why the
      editor stopped. It also stops when it can't find the script you named.
    ],
    panel([Try it: look around the robot], accent: accent)[
      + Point at the Perspective view and drag with the middle button to orbit.
      + Hold #key("Left Ctrl") and drag with the left button to slide the view.
      + Press #key("Ctrl") #key("Space") to fill the window with this view, and again to go back.
      + Click the red ball marked X, in the corner, to look from the side.
    ],
  )
]
