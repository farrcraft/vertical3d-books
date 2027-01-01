// A smooth ball, for showing what a material's values do.
//
// The editor has no sphere, so this one is turned out of a plane. The plane's outline is split until it has
// enough sides, and its face is then extruded once for each ring of the ball, from the bottom pole to the top.
// The script keeps track of where each point is, because a command can't be asked.

type Point = [number, number, number];

const RADIUS = 1;
const SIDES = 64;
const RINGS = 32;

/** The point of a ring at an angle around the ball, both counted in steps. */
function onBall(ring: number, step: number): Point {
    // the poles are left open by a hair, so no face has all its points in one place
    const down = Math.PI * Math.max(0.004, Math.min(0.996, ring / RINGS));
    const around = (2 * Math.PI * step) / SIDES;
    return [-Math.cos(around) * Math.sin(down) * RADIUS, RADIUS - Math.cos(down) * RADIUS, -Math.sin(around) * Math.sin(down) * RADIUS];
}

create.poly.plane();
edit.rename({ name: 'Ball' });

// A new plane's points, and its edges as pairs of them. A split puts the new point at the end of the list,
// keeps the first half of the edge in its place and adds the second half at the end.
const at: Point[] = [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5]];
const sides: [number, number][] = [[3, 0], [0, 1], [1, 2], [2, 3]];
while (sides.length < SIDES) {
    const count = sides.length;
    transform.poly.split_edge({ parts: [`Ball.e[0:${count - 1}]`] });
    for (let index = 0; index < count; index++) {
        const [from, to] = sides[index] as [number, number];
        const [a, b] = [at[from] as Point, at[to] as Point];
        const middle = at.length;
        at.push([(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2]);
        sides[index] = [from, middle];
        sides.push([middle, to]);
    }
}

// the points in order around the outline, from the plane's last corner, which is how an extrude numbers its own
const next = new Map(sides);
let outline: number[] = [];
for (let point = 3; outline.length < SIDES; point = next.get(point) as number) {
    outline.push(point);
}

function move(point: number, to: Point): void {
    const from = at[point] as Point;
    transform.poly.move({ parts: [`Ball.v[${point}]`], offset: [to[0] - from[0], to[1] - from[1], to[2] - from[2]] });
    at[point] = to;
}

outline.forEach((point, step) => move(point, onBall(0, step)));
for (let ring = 1; ring <= RINGS; ring++) {
    transform.poly.extrude_face({ parts: ['Ball.f[0]'] });
    const first = at.length;
    outline = outline.map((point, step) => {
        at.push([...(at[point] as Point)]);
        return first + step;
    });
    outline.forEach((point, step) => move(point, onBall(ring, step)));
}
transform.poly.shade_smooth({ parts: [`Ball.f[0:${SIDES * RINGS}]`] });
