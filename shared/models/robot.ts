// A hovering service robot: the figure the books' pictures use.
//
// Adapted from scripts/examples/robot.ts, which ships with Vertical3D under the MIT license. It is
// painted, and has no keys, camera or lights: each picture adds what it needs after this file.
//
// Each part is modeled facing -z and placed with half a turn, so the robot faces +z, as the Front
// view looks. Its left is at +x. The parts are not grouped, because a view draws a box around a group.
// A cube's faces are numbered -z, +x, +y, -x, +z and -y.

type Color = [number, number, number];

const SHELL: Color = [0.85, 0.32, 0.05];
const TRIM: Color = [0.75, 0.72, 0.65];
const DARK: Color = [0.03, 0.035, 0.045];
const GLOW: Color = [0.1, 0.75, 0.7];

/** Make a cube and name it, so every later line can name it too. */
function cube(name: string): void {
    create.poly.cube();
    edit.rename({ name });
}

/** Pull a face out of its item along an offset, on a ring of new faces. */
function pull(face: string, offset: [number, number, number]): void {
    transform.poly.extrude_face({ parts: [face] });
    transform.poly.move({ parts: [face], offset });
}

// the body, with a neck on top, a hollow thruster underneath and a panel set into the chest
cube('Body');
transform.poly.move({ parts: ['Body.f[1]'], offset: [-0.1, 0, 0] });
transform.poly.move({ parts: ['Body.f[3]'], offset: [0.1, 0, 0] });
transform.poly.move({ parts: ['Body.f[0]'], offset: [0, 0, 0.2] });
transform.poly.move({ parts: ['Body.f[4]'], offset: [0, 0, -0.2] });
transform.poly.color({ parts: ['Body.f[0:5]'], color: SHELL });
transform.poly.inset_face({ parts: ['Body.f[2]'] });
pull('Body.f[2]', [0, 0.1, 0]);
transform.poly.inset_face({ parts: ['Body.f[5]'] });
pull('Body.f[5]', [0, -0.15, 0]);
transform.poly.inset_face({ parts: ['Body.f[5]'] });
pull('Body.f[5]', [0, 0.1, 0]);
transform.poly.color({ parts: ['Body.f[5]'], color: GLOW });
transform.poly.inset_face({ parts: ['Body.f[0]'] });
pull('Body.f[0]', [0, 0, 0.04]);
transform.poly.color({ parts: ['Body.f[0]'], color: TRIM });
transform.place({ items: ['Body'], translation: [0, 1, 0], rotation: [0, 180, 0] });

// the head, with a visor set into the upper half of its front
cube('Head');
transform.poly.move({ parts: ['Head.f[1]'], offset: [-0.25, 0, 0] });
transform.poly.move({ parts: ['Head.f[3]'], offset: [0.25, 0, 0] });
transform.poly.move({ parts: ['Head.f[2]'], offset: [0, -0.325, 0] });
transform.poly.move({ parts: ['Head.f[5]'], offset: [0, 0.325, 0] });
transform.poly.move({ parts: ['Head.f[0]'], offset: [0, 0, 0.3] });
transform.poly.move({ parts: ['Head.f[4]'], offset: [0, 0, -0.3] });
transform.poly.color({ parts: ['Head.f[0:5]'], color: TRIM });
transform.poly.split_edge({ parts: ['Head.e[0]', 'Head.e[2]'] });
transform.poly.split_face({ parts: ['Head.v[8:9]'] });
transform.poly.inset_face({ parts: ['Head.f[0]'] });
pull('Head.f[0]', [0, 0, 0.03]);
transform.poly.color({ parts: ['Head.f[0]'], color: DARK });
transform.place({ items: ['Head'], translation: [0, 1.775, 0], rotation: [0, 180, 0] });

// an antenna on the head, with a lit tip
create.poly.cylinder();
edit.rename({ name: 'Antenna' });
transform.place({ items: ['Antenna'], translation: [0, 2.05, 0], scale: [0.03, 0.2, 0.03] });
cube('Tip');
transform.poly.color({ parts: ['Tip.f[0:5]'], color: GLOW });
transform.place({ items: ['Tip'], translation: [0, 2.18, 0], scale: [0.06, 0.06, 0.06] });

/** An arm with a narrower hand pulled from its end. */
function arm(name: string, x: number, tilt: number): void {
    cube(name);
    transform.poly.move({ parts: [`${name}.f[1]`], offset: [-0.4, 0, 0] });
    transform.poly.move({ parts: [`${name}.f[3]`], offset: [0.4, 0, 0] });
    transform.poly.move({ parts: [`${name}.f[0]`], offset: [0, 0, 0.4] });
    transform.poly.move({ parts: [`${name}.f[4]`], offset: [0, 0, -0.4] });
    transform.poly.move({ parts: [`${name}.f[2]`], offset: [0, -0.2, 0] });
    transform.poly.move({ parts: [`${name}.f[5]`], offset: [0, 0.2, 0] });
    transform.poly.color({ parts: [`${name}.f[0:5]`], color: SHELL });
    transform.poly.inset_face({ parts: [`${name}.f[5]`] });
    pull(`${name}.f[5]`, [0, -0.12, 0]);
    transform.poly.color({ parts: [`${name}.f[5:13]`], color: DARK });
    transform.place({ items: [name], translation: [x, 1.05, 0], rotation: [0, 180, tilt] });
}
arm('ArmRight', -0.52, -10);
arm('ArmLeft', 0.52, 10);
