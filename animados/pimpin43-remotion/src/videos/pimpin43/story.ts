import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1204;
export const W = {alfiler: 52, lado: 86, menos: 147, panadero: 213, trigo: 273, granjero: 292, sabe: 390, desaparece: 448, encuentre: 501, sardina: 620, eco: 585, perro: 670, carteles: 712, viento: 743, sonrie: 843, miau: 872, tapa: 928, gata: 951, gatitos: 994, dale: 1139};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 101, keys: [{ f: 0, pos: [-0.6, 2.0, 7.4], look: [-0.2, 1.3, 1.0], fov: 54 }, { f: 80, pos: [-0.2, 2.2, 8.2], look: [0.6, 1.4, 0.0], fov: 60, glide: true }, { f: 101, pos: [0.2, 2.2, 8.0], look: [0.8, 1.4, -0.4], fov: 62, glide: true }] },
  { id: 2, a: 99, b: 171, keys: WD(99, 171) },
  { id: 3, a: 169, b: 256, keys: M(169, 256, 0.2, 0.8, 6.6, 1.4) },
  { id: 4, a: 254, b: 313, keys: M(254, 313, 0.2, 1.0, 6.4, 1.2) },
  { id: 5, a: 311, b: 406, keys: M(311, 406, 0.4, 1.0, 6.6, 1.3) },
  { id: 6, a: 404, b: 523, keys: WD(404, 523) },
  { id: 7, a: 521, b: 761, keys: WD(521, 761) },
  { id: 8, a: 759, b: 1016, keys: M(759, 1016, 0.3, 1.0, 6.4, 1.1) },
  { id: 9, a: 1014, b: 1114, keys: WD(1014, 1114) },
  { id: 10, a: 1112, b: TOTAL, keys: [{ f: 1112, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 52, k: 0.02}, {f: 928, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡CLIN!", sub: "lo oyó el pueblo de al lado", col: "#ffd23f", big: true },
];
void smooth;
