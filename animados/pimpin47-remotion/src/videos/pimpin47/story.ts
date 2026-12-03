import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1164;
export const W = {gracias: 43, colorada: 77, menos: 132, perdon: 253, puerta: 265, estornuda: 308, salud: 334, cierra: 406, pan: 467, cubo: 540, grita: 580, otro: 617, medalla: 664, tercero: 690, toc: 766, espera: 790, dice: 806, abre: 879, gratis: 954, dale: 1099};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 95, keys: M(0, 95, 0.3, 1.0, 6.8, 1.6) },
  { id: 2, a: 93, b: 157, keys: WD(93, 157) },
  { id: 3, a: 155, b: 246, keys: M(155, 246, 0.2, 1.2, 6.4, 1.2) },
  { id: 4, a: 244, b: 299, keys: M(244, 299, 0.1, 1.0, 6.6, 1.3) },
  { id: 5, a: 297, b: 360, keys: M(297, 360, 0.0, 1.4, 6.2, 1.3) },
  { id: 6, a: 358, b: 483, keys: M(358, 483, 0.6, 0.6, 7.0, 1.4) },
  { id: 7, a: 481, b: 710, keys: M(481, 710, 0.4, 0.6, 7.0, 1.4) },
  { id: 8, a: 708, b: 984, keys: M(708, 984, 0.2, 0.6, 7.0, 1.4) },
  { id: 9, a: 982, b: 1074, keys: WD(982, 1074) },
  { id: 10, a: 1072, b: TOTAL, keys: [{ f: 1072, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 406, k: 0.02}, {f: 540, k: 0.02}, {f: 617, k: 0.02}, {f: 690, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡GRACIAS!", sub: "y la farola se puso colorada", col: "#ffd23f", big: true },
];
void smooth;
