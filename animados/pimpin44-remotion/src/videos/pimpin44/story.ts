import { kit, ShotDef, Mark, V3 } from "./kit";
import { smooth } from "./kit";
export { FPS, smooth, clamp01, XFADE } from "./kit";
export type { V3 };
export const TOTAL = 1257;
export const W = {comer: 81, menos: 145, sol: 239, ensucie: 315, despertador: 353, paseo: 401, roncando: 534, bocina: 581, campana: 638, ronca: 669, cohete: 718, despierto: 831, sarten: 863, churros: 916, olor: 954, gallo: 1021, dale: 1192};
export const S = { hook: 1, premise: 2, g1: 3, g2: 4, g3: 5, prob: 6, tries: 7, fix: 8, end: 9, cta: 10 };
export const GOLD: number[] = [];
const M = (a: number, b: number, x: number, z: number, d = 6.5, y = 1.2): ShotDef["keys"] => [{ f: a, pos: [x - 0.4, y + 0.8, z + d], look: [x, y, z], fov: 54 }, { f: b, pos: [x + 0.3, y + 0.6, z + d - 1.0], look: [x, y, z], fov: 51, glide: true }];
const WD = (a: number, b: number): ShotDef["keys"] => [{ f: a, pos: [-0.4, 2.0, 7.6], look: [0, 1.3, 0.4], fov: 58 }, { f: b, pos: [0.4, 2.0, 7.0], look: [0.3, 1.4, 0.4], fov: 56, glide: true }];
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 98, keys: M(0, 98, 0.4, 1.0, 6.6, 1.3) },
  { id: 2, a: 96, b: 169, keys: WD(96, 169) },
  { id: 3, a: 167, b: 279, keys: M(167, 279, 0.2, 1.0, 6.6, 1.6) },
  { id: 4, a: 277, b: 335, keys: M(277, 335, 0.1, 1.2, 6.2, 1.1) },
  { id: 5, a: 333, b: 420, keys: [{ f: 333, pos: [-1.0, 2.0, 7.6], look: [-0.6, 1.3, 1.2], fov: 56 }, { f: 420, pos: [0.6, 2.0, 7.2], look: [0.7, 1.2, 1.0], fov: 54, glide: true }] },
  { id: 6, a: 418, b: 557, keys: WD(418, 557) },
  { id: 7, a: 555, b: 793, keys: WD(555, 793) },
  { id: 8, a: 791, b: 1069, keys: WD(791, 1069) },
  { id: 9, a: 1067, b: 1168, keys: M(1067, 1168, -0.4, 1.0, 6.8, 1.3) },
  { id: 10, a: 1166, b: TOTAL, keys: [{ f: 1166, pos: [0.3, 2.4, 6.4], look: [0, 2.2, 0], fov: 50 }, { f: TOTAL, pos: [0.2, 2.3, 5.4], look: [0, 2.2, 0], fov: 48, glide: true }] },
];
const K = kit(SHOTS, [{f: 81, k: 0.02}, {f: 718, k: 0.02}]);
export const camAt = K.camAt, layersAt = K.layersAt;
export const dofAt = (id: number, f: number): { cInf: number; focus?: V3 } => { void f; return { cInf: [2, 6, 7, 8].includes(id) ? 0 : 10 }; };
export const MARKS: Mark[] = [
  { a: 8, b: 60, label: "¡KIKIRIKÍ!", sub: "a la hora de comer", col: "#ffd23f", big: true },
];
void smooth;
