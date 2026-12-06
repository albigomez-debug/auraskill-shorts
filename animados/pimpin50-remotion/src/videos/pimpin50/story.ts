import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1269;
export const W = {anos: 92, diez2: 121, nadie: 151, menos: 199, ventana: 250, cabeza: 314, melon: 360, timbre: 415, casa: 442, encerrada: 520, tarta: 563, herrero: 652, todo: 696, culo: 748, llega: 804, lee: 831, tira: 860, abre: 885, sale: 932, aplaude: 969, empujar: 1014, nadie2: 1080, dale: 1186};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 145, keys: M(0, 145, 0.1, 0.8, 6.6, 1.3) },
  { id: 2, a: 143, b: 226, keys: WD(143, 226) },
  { id: 3, a: 224, b: 285, keys: M(224, 285, 0.0, 0.5, 6.6, 1.4) },
  { id: 4, a: 283, b: 391, keys: M(283, 391, 0.3, 0.6, 6.0, 1.4) },
  { id: 5, a: 389, b: 488, keys: M(389, 488, 0.0, 0.6, 6.8, 1.4) },
  { id: 6, a: 486, b: 601, keys: WD(486, 601) },
  { id: 7, a: 599, b: 779, keys: M(599, 779, -0.2, 0.4, 7.0, 1.3) },
  { id: 8, a: 777, b: 1051, keys: [{ f: 777, pos: [-0.8, 2.0, 7.6], look: [-0.3, 1.2, 0.5], fov: 56 }, { f: 900, pos: [0.0, 1.9, 7.0], look: [0.2, 1.3, 0.5], fov: 54, glide: true }, { f: 1051, pos: [0.3, 2.0, 7.8], look: [0.2, 1.3, 0.6], fov: 58, glide: true }] },
  { id: 9, a: 1049, b: 1155, keys: [{ f: 1049, pos: [0, 2.0, 7.8], look: [0, 1.4, 0.2], fov: 60 }, { f: 1155, pos: [0.3, 1.9, 7.0], look: [0.1, 1.4, 0.2], fov: 58, glide: true }] },
  { id: 10, a: 1153, b: TOTAL, keys: [{ f: 1153, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 316, k: 0.03}, {f: 750, k: 0.03}, {f: 862, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 9].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 4, b: 75, label: "¡DICE TIRE!", sub: "y llevan 10 años empujando", col: "#ffd23f", big: true },
];
void smooth;
