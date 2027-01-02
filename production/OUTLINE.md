# Production: outline

For artists using the editor and moya. The title is *Making Pictures with Vertical|3D*.

Each line under a chapter is one topic, and so one spread. A workshop can take several. Only what is marked **drafted** exists.

1. **Getting started** (opening drafted)
   - Install: **drafted**
   - A tour of the window: **drafted**
   - A first render: **drafted**
2. **Modeling** (opening drafted)
   - Primitives and selecting: **drafted**
   - Move, rotate and scale: **drafted**
   - Extrude and inset: **drafted**
   - Split and merge: **drafted**
   - Smooth, sharp and creased: **drafted**
3. **The scene** (opening drafted)
   - Names, groups and shared shapes: **drafted**
   - Curves: **drafted**
   - The four views: **drafted**
4. **Materials** (opening drafted)
   - Giving a mesh a material: **drafted**
   - A material for some of its faces: **drafted**
   - Images and texture sets: **drafted**
   - Building a pattern: **drafted**
5. **Light** (opening drafted)
   - Point, distant, and spot: **drafted**
   - Placing and aiming a light: **drafted**
   - Key, fill, and rim: **drafted**
   - Soft shadows: **drafted**
6. **Camera**
7. **Animation**: keys and the timeline; the graph editor
8. **Characters**: joints and skins; painting weights; blend shapes and lattices; cut-out figures
9. **Rendering**: quality and time; batches
10. **Workshops**
    - A still life: **drafted**, and placed after Modeling until the chapters between are written
    - A product shot in glass
    - A short animation
11. **Recipes**: one-page answers, such as softening a shadow or removing fireflies
12. **Glossary and index**

## Limits to plan around

These hold for release 0.4.0.

- The cylinder and cone have no end caps.
- A shaded view shows only a material's base color, so pictures of materials have to be renders or
  captures of a rendered view.
- A smooth mesh with few sides renders with black slivers or patches where its faces turn away from the
  camera. A view doesn't show them. Add sides, or leave the mesh flat.
- A curve made in the editor has four points and no way to add more. It renders white, and can't wear a material.
- Colors can be painted on faces only from the console, and UVs laid out only from a script.
- The editor's three lights all cast hard-edged shadows, and it has no area light or sky. A mesh that wears a
  glowing material gives soft ones. It lights from both sides, and the camera sees it if it's in the frame.
- A panel gives as much light as a point light whose intensity is the panel's luminance times its area. One hung
  overhead as a sky blocks a distant light, unless it's small enough for the light to get in under it.
- A glowing mesh doesn't count as a light, so a scene with no other light still gets the one at the camera. Add
  a light with an intensity of 0 to be rid of it.
- Hiding a light doesn't change a render. Clear **Shown in renders** in the properties editor to switch it off.
  If that leaves no light in the scene, the one at the camera comes back.
- A spot's cone and soft edge are in radians. The cone is measured from its middle to its side.
- Creases have no effect in a view or a render, because nothing in the editor subdivides a mesh.

## Next

[The roadmap](../docs/Roadmap.md) has the order to write these in.
