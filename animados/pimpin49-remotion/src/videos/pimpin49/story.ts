import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1222;
export const W = {otro: 82, hombre: 98, menos: 182, nudo: 229, burro: 247, velcro: 289, tropieza: 309, igual: 318, pegamento: 360, pega2: 383, senora: 403, carrera: 446, desatan: 513, alguacil: 553, barba: 591, tendero: 613, celo: 631, boca: 649, alcaldesa: 672, oreja: 714, no: 737, llega: 789, zis: 816, zas: 832, lazo: 850, volando: 898, gana: 909, parar: 963, dale: 1123};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 122, keys: M(0, 122, 0.4, 1.1, 6.4, 1.2) },
  { id: 2, a: 120, b: 206, keys: WD(120, 206) },
  { id: 3, a: 204, b: 264, keys: M(204, 264, 0.4, 0.9, 7.0, 1.2) },
  { id: 4, a: 262, b: 334, keys: M(262, 334, 0.2, 1.0, 6.6, 1.3) },
  { id: 5, a: 332, b: 421, keys: M(332, 421, 0.2, 1.0, 6.4, 1.3) },
  { id: 6, a: 419, b: 547, keys: WD(419, 547) },
  { id: 7, a: 545, b: 762, keys: M(545, 762, -0.3, 1.0, 6.4, 1.4) },
  { id: 8, a: 760, b: 980, keys: [{ f: 760, pos: [-0.8, 1.9, 7.4], look: [-0.2, 1.1, 1.0], fov: 56 }, { f: 880, pos: [0.0, 1.7, 6.6], look: [0.2, 1.0, 1.0], fov: 54, glide: true }, { f: 900, pos: [0.0, 2.0, 8.0], look: [0.3, 1.3, 1.0], fov: 60 }, { f: 980, pos: [1.0, 2.0, 7.6], look: [1.6, 1.3, 1.0], fov: 60, glide: true }] },
  { id: 9, a: 978, b: 1089, keys: [{ f: 978, pos: [0, 2.0, 8.2], look: [0, 1.4, 0.6], fov: 60 }, { f: 1089, pos: [0.3, 1.9, 7.4], look: [0.1, 1.4, 0.6], fov: 58, glide: true }] },
  { id: 10, a: 1087, b: TOTAL, keys: [{ f: 1087, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 88, k: 0.03}, {f: 312, k: 0.02}, {f: 740, k: 0.03}, {f: 975, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 8, 9].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 4, b: 70, label: "¡ATADOS!", sub: "el uno con el otro", col: "#ffd23f", big: true },
];
void smooth;
