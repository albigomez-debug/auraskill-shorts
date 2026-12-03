import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1166;
export const W = {valle: 94, menos: 147, perro: 225, zapatillas: 245, tetera: 282, verguenza: 302, otra: 385, cerdos: 419, corre: 507, tomate: 555, valla: 605, saltan: 624, bando: 672, comen: 691, dedos: 761, aire: 795, silba: 812, paran: 845, fila: 870, soldados: 918, puerta: 958, dale: 1101};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 110, keys: M(0, 110, 0.2, 1.0, 6.8, 1.6) },
  { id: 2, a: 108, b: 172, keys: WD(108, 172) },
  { id: 3, a: 170, b: 268, keys: M(170, 268, 0.4, 1.2, 6.6, 1.2) },
  { id: 4, a: 266, b: 324, keys: M(266, 324, 0.2, 1.2, 6.4, 1.2) },
  { id: 5, a: 322, b: 401, keys: [{ f: 322, pos: [0.0, 2.0, 7.6], look: [0.3, 1.4, 1.0], fov: 56 }, { f: 401, pos: [0.6, 2.0, 7.2], look: [0.6, 1.4, 1.0], fov: 54, glide: true }] },
  { id: 6, a: 399, b: 492, keys: WD(399, 492) },
  { id: 7, a: 490, b: 718, keys: WD(490, 718) },
  { id: 8, a: 716, b: 987, keys: [{ f: 716, pos: [-0.8, 2.0, 7.4], look: [-0.6, 1.3, 1.0], fov: 56 }, { f: 860, pos: [0.0, 2.1, 7.8], look: [0.2, 1.3, 0.6], fov: 58, glide: true }, { f: 987, pos: [2.6, 2.0, 7.0], look: [2.8, 1.3, 0.2], fov: 56, glide: true }] },
  { id: 9, a: 985, b: 1077, keys: M(985, 1077, 0.0, 1.0, 6.8, 1.5) },
  { id: 10, a: 1075, b: TOTAL, keys: [{ f: 1075, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 555, k: 0.02}, {f: 958, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡FIUUU!", sub: "y contestó todo el valle", col: "#ffd23f", big: true },
];
void smooth;
