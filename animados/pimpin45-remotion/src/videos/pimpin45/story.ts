import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1224;
export const W = {pies: 94, menos: 150, hierva: 232, disfruta: 305, peces: 365, palomas: 426, mueva: 506, escoba: 559, doble: 589, pita: 619, pitan: 640, espantapajaros: 689, cabeza: 746, banco: 810, migas: 851, espera: 871, fila: 957, respira: 1020, dale: 1159};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 110, keys: M(0, 110, -0.1, 1.0, 6.6, 1.4) },
  { id: 2, a: 108, b: 175, keys: WD(108, 175) },
  { id: 3, a: 173, b: 268, keys: M(173, 268, 0.1, 1.2, 6.2, 1.1) },
  { id: 4, a: 266, b: 327, keys: M(266, 327, 0.2, 0.8, 6.8, 1.3) },
  { id: 5, a: 325, b: 408, keys: M(325, 408, -0.2, 1.0, 6.4, 1.0) },
  { id: 6, a: 406, b: 523, keys: M(406, 523, 0.2, 0.4, 7.2, 1.6) },
  { id: 7, a: 521, b: 764, keys: M(521, 764, 0.2, 0.6, 7.2, 1.5) },
  { id: 8, a: 762, b: 1042, keys: [{ f: 762, pos: [0.4, 2.0, 7.4], look: [0.4, 1.3, 0.6], fov: 56 }, { f: 900, pos: [0.2, 2.0, 7.4], look: [0.2, 1.3, 0.8], fov: 56, glide: true }, { f: 975, pos: [-2.2, 2.0, 7.6], look: [-2.2, 1.3, 1.0], fov: 58, glide: true }, { f: 1042, pos: [1.6, 2.2, 6.8], look: [1.6, 1.8, -0.6], fov: 54, glide: true }] },
  { id: 9, a: 1040, b: 1134, keys: M(1040, 1134, 0.0, 0.6, 7.0, 1.5) },
  { id: 10, a: 1132, b: TOTAL, keys: [{ f: 1132, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 589, k: 0.02}, {f: 746, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡QUÉ BARBA!", sub: "esperando el autobús", col: "#ffd23f", big: true },
];
void smooth;
