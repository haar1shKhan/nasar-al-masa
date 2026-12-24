/**
 * Camera for the lobby hero. The numbers match the Blender scene (tools/hero-lobby), so the still image, the live
 * scene and the cut-out in the headline always line up. Room axes: x right, y into the room, z up, in metres.
 * No three.js here: the hero needs this before the 3D code has loaded.
 */
type Shot = { aspect: number; vfov: number; shift: number };
const SHOTS = {
  wide: { aspect: 16 / 9, vfov: 41, shift: 0.078 },
  phone: { aspect: 1 / 2, vfov: 60, shift: 0.03 },
} satisfies Record<string, Shot>;
export type ShotName = keyof typeof SHOTS;

const EYE = { x: -0.35, y: -10.5, z: 1.5 };
const YAW = -0.032478;
const LIFT = { x: 0.12, y: -2.55 };
/** Outer corners of the lift, base outline and height */
const LIFT_BASE = [[-0.527, -3.604], [-1.097, -2.325], [1.337, -2.775], [0.767, -1.496]] as const;
const LIFT_HEIGHT = 2.72;
/** How far the viewer drifts, in metres. 0.4 m at this distance turns the view by just under 3 degrees. */
const REACH = { x: 0.4, z: 0.1 };

const aim = (x: number) => Math.atan2(x - LIFT.x, LIFT.y - EYE.y);

export type Rig = { x: number; y: number; z: number; yaw: number; vfov: number; shift: number };

/** Viewer position for a pointer at (mx, my), each -1..1. The view turns against the drift, which keeps the lift anchored. */
export function rig(mx: number, my: number, shot: ShotName = "wide"): Rig {
  const s = SHOTS[shot], x = EYE.x + mx * REACH.x, dz = my * REACH.z;
  return { x, y: EYE.y, z: EYE.z + dz, yaw: YAW + aim(x) - aim(EYE.x), vfov: s.vfov, shift: s.shift - (dz / (8 * 2 * Math.tan((s.vfov * Math.PI) / 360))) * 0.85 };
}

/** Full picture size and the window we see of it: the same crop as `object-fit: cover`. */
export function frame(w: number, h: number, shot: ShotName = "wide") {
  const { aspect } = SHOTS[shot], fullH = Math.max(h, w / aspect), fullW = fullH * aspect;
  return { fullW, fullH, left: (fullW - w) / 2, top: (fullH - h) / 2 };
}

/** Outline of the lift on screen, as a convex polygon in pixels. */
export function liftOutline(r: Rig, w: number, h: number, shot: ShotName = "wide") {
  const f = frame(w, h, shot), k = f.fullH / (2 * Math.tan((r.vfov * Math.PI) / 360));
  const cos = Math.cos(r.yaw), sin = Math.sin(r.yaw);
  const pts = LIFT_BASE.flatMap(([px, py]) =>
    [0, LIFT_HEIGHT].map((pz) => {
      const dx = px - r.x, dy = py - r.y, depth = -dx * sin + dy * cos;
      return [f.fullW / 2 + ((dx * cos + dy * sin) / depth) * k - f.left, f.fullH * (0.5 + r.shift) - ((pz - r.z) / depth) * k - f.top] as const;
    }),
  ).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: typeof pts) => {
    const out: (readonly [number, number])[] = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = [out[out.length - 2], out[out.length - 1]];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(pts), ...half([...pts].reverse())];
}
