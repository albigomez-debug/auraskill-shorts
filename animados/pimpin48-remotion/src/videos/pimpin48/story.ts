import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1142;
export const W = {agacharse: 82, menos: 140, chocolate: 232, burro: 282, banco: 320, fuegos: 447, botones: 537, rifa: 579, mismo: 610, rompe: 644, polilla: 678, rodando: 734, toc: 762, abre: 781, monedas: 805, cohetes: 829, colores: 893, polilla2: 919, dale: 1078};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [8, 9];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 103, keys: M(0, 103, 0.5, 1.0, 6.6, 1.3) },
  { id: 2, a: 101, b: 166, keys: WD(101, 166) },
  { id: 3, a: 164, b: 254, keys: M(164, 254, 0.0, 1.2, 6.2, 1.2) },
  { id: 4, a: 252, b: 310, keys: M(252, 310, 0.0, 1.0, 7.0, 1.4) },
  { id: 5, a: 308, b: 383, keys: M(308, 383, 0.1, 0.8, 6.8, 1.4) },
  { id: 6, a: 381, b: 483, keys: WD(381, 483) },
  { id: 7, a: 481, b: 697, keys: M(481, 697, 0.0, 0.9, 6.4, 1.3) },
  { id: 8, a: 695, b: 964, keys: [{ f: 695, pos: [-0.6, 2.0, 7.6], look: [-0.2, 1.3, 1.0], fov: 56 }, { f: 820, pos: [0.2, 2.0, 7.6], look: [0.4, 1.4, 1.0], fov: 56, glide: true }, { f: 964, pos: [0.2, 1.6, 8.4], look: [0.0, 3.0, -0.5], fov: 62, glide: true }] },
  { id: 9, a: 962, b: 1053, keys: [{ f: 962, pos: [0, 1.6, 8.2], look: [0, 2.6, 0], fov: 60 }, { f: 1053, pos: [0.3, 1.7, 7.6], look: [0.1, 2.7, 0], fov: 58, glide: true }] },
  { id: 10, a: 1051, b: TOTAL, keys: [{ f: 1051, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 644, k: 0.02}, {f: 762, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡ZAS!", sub: "gastada antes de agacharse", col: "#ffd23f", big: true },
];
void smooth;
