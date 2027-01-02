#import "/shared/design/book.typ": *

#show: volume.with(
  title: "Making Pictures with " + brand,
  subtitle: [Modeling, light, and animation with the editor and moya],
  version: "0.2.0",
  edition: [Preview],
  cover: image(
    "images/cover.png",
    width: 100%,
    height: 100%,
    fit: "cover",
    alt: "An orange robot waves from among a teal bottle, a tumbler with an orange straw, and a wedge of yellow cheese, all as big as it is.",
  ),
  about: [
    This is a preview. It has the first five chapters, Getting started, Modeling, The scene, Materials, and
    Light, and a workshop. The later chapters, such as camera, animation, and rendering, aren't written yet. Until they
    are, the manual at #address(manual) covers those parts of the program.
  ],
)

#include "getting-started/chapter.typ"
#include "getting-started/install/topic.typ"
#include "getting-started/a-tour-of-the-window/topic.typ"
#include "getting-started/a-first-render/topic.typ"

#include "modeling/chapter.typ"
#include "modeling/primitives-and-selecting/topic.typ"
#include "modeling/move-rotate-scale/topic.typ"
#include "modeling/extrude-and-inset/topic.typ"
#include "modeling/split-and-merge/topic.typ"
#include "modeling/smooth-sharp-and-creased/topic.typ"

#include "scene/chapter.typ"
#include "scene/names-groups-and-shared-shapes/topic.typ"
#include "scene/curves/topic.typ"
#include "scene/the-four-views/topic.typ"

#include "materials/chapter.typ"
#include "materials/giving-a-mesh-a-material/topic.typ"
#include "materials/a-material-for-some-of-its-faces/topic.typ"
#include "materials/images-and-texture-sets/topic.typ"
#include "materials/building-a-pattern/topic.typ"

#include "light/chapter.typ"
#include "light/point-distant-and-spot/topic.typ"
#include "light/placing-and-aiming/topic.typ"
#include "light/key-fill-and-rim/topic.typ"
#include "light/soft-shadows/topic.typ"

#include "workshops/still-life/topic.typ"
