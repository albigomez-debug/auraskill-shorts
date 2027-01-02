// Generic "dato curioso" world: several sets far apart on x, and a spec (spec.ts, frames already resolved) saying who/what is in each shot.
import * as THREE from "three";
import { Outfit, SKINS } from "./toon";
import { Base, Api, box, cyl, lamC } from "./base";
import { flatGround, tree, house, palm, sailShip, liner, ctaDraw, grassGround } from "./props";
import { villazanca } from "./villa";
import { smooth } from "./story";
import { SPEC } from "./spec";
import { DRAWS } from "./draws";

import { SETX } from "./sets";
export { SETX };
const O = (o: Partial<Outfit>): Outfit => ({ jacket: "#5a6a8a", pants: "#3a3a4a", boots: "#2a1a1a", hat: "hair", hair: "#3a2a1a", skin: SKINS[0], belt: null, ...o });
export const ROLES: Record<string, Outfit> = {
  senor: O({}), senora: O({ jacket: "#a85a8a", dress: "#a85a8a", hair: "#5a3a1a" }), nina: O({ jacket: "#e8a23a", build: "kid", dress: "#e8a23a", hair: "#8a5a2a" }),
  ingles: O({ jacket: "#c8202a", pants: "#f4f1ea", boots: "#1a1a1a", hat: "bicorne", buttons: "#e8c45a" }),
  capitan: O({ jacket: "#3a4a7a", pants: "#f4f1ea", hat: "bicorne", buttons: "#e8c45a", moustache: "#3a2a1a" }),
  espanol: O({ jacket: "#2a3a8a", pants: "#c8202a", hat: "bicorne", buttons: "#e8c45a", sash: "#c8202a" }),
  lezo: O({ jacket: "#2a3a8a", pants: "#c8202a", hat: "bicorne", buttons: "#e8c45a", sash: "#c8202a", moustache: "#5a4a3a", skin: SKINS[1] }),
  marinero: O({ jacket: "#f4f1ea", pants: "#2a3a6a", hat: "cap", cap: "#2a3a6a" }),
  lord: O({ jacket: "#2a2a2a", pants: "#2a2a2a", hat: "hair", hair: "#e8e8e8", buttons: "#e8c45a" }),
  rey: O({ jacket: "#7a2a8a", pants: "#3a2a4a", hat: "crown", hair: "#3a2a1a", cape: "#c8202a", moustache: "#3a2a1a" }),
  medico: O({ jacket: "#f4f1ea", pants: "#5a5a62", hat: "hair", hair: "#5a3a2a", moustache: "#5a3a2a" }),
  einstein: O({ jacket: "#6a6a72", pants: "#4a4a52", hat: "hair", hair: "#f0f0f0", moustache: "#e8e8e8" }),
  viejo: O({ jacket: "#5a6a4a", pants: "#3a3a30", hat: "hair", hair: "#e8e8e8", moustache: "#e8e8e8" }),
  sovietico: O({ jacket: "#5a6a4a", pants: "#4a4a3a", hat: "cap", cap: "#5a6a4a", buttons: "#e8c45a", sash: "#c8202a" }),
  ejecutivo: O({ jacket: "#2a3a5a", pants: "#2a3a5a", boots: "#1a1a1a", hat: "hair", hair: "#8a8a8a", buttons: "#f4f1ea" }),
  lotito: O({ jacket: "#e8e2d4", pants: "#3a3a4a", hat: "hair", hair: "#2a1a1a", build: "stout", moustache: "#2a1a1a" }),
  panadero: O({ jacket: "#f4f1ea", pants: "#d8c8a8", hat: "toque", moustache: "#3a2a1a" }),
  rico: O({ jacket: "#1a1a1e", pants: "#1a1a1e", hat: "tophat", buttons: "#e8c45a" }),
  rica: O({ jacket: "#c87a9a", dress: "#c87a9a", hat: "bonnet", hair: "#8a5a2a" }),
  vendedor: O({ jacket: "#8a5a2a", pants: "#3a3a30", hat: "tophat", moustache: "#2a1a1a", buttons: "#e8c45a" }),
  ciclista: O({ jacket: "#e8c45a", pants: "#1a1a1e", hat: "cap", cap: "#f4f1ea", moustache: "#2a1a1a" }),
  ciclista2: O({ jacket: "#3a8ac8", pants: "#1a1a1e", hat: "cap", cap: "#f4f1ea" }),
  fan: O({ jacket: "#8a3a2a", pants: "#3a3a30", hat: "slouch", moustache: "#2a1a1a" }),
  romano: O({ jacket: "#f4f1ea", dress: "#f4f1ea", pants: "#f4f1ea", boots: "#8a5a2a", hat: "hair", hair: "#2a1a1a", skin: SKINS[1] }),
  romana: O({ jacket: "#c8a8d8", dress: "#c8a8d8", boots: "#8a5a2a", hat: "hair", hair: "#2a1a1a", skin: SKINS[1] }),
  emperador: O({ jacket: "#7a2a8a", dress: "#7a2a8a", pants: "#7a2a8a", boots: "#8a5a2a", hat: "greek", skin: SKINS[1], cape: "#c8202a" }),
  soldado: O({ jacket: "#a8303a", pants: "#a8303a", boots: "#8a5a2a", hat: "greek", skin: SKINS[1], shield: "#c8202a" }),
  aleman: O({ jacket: "#f4f1ea", pants: "#1a1a1a", hat: "hair", hair: "#e8c45a" }),
  futbol: O({ jacket: "#c8202a", pants: "#2a3a8a", hat: "hair", hair: "#2a1a1a" }),
  presi: O({ jacket: "#2a2a32", pants: "#2a2a32", hat: "hair", hair: "#3a2a1a", buttons: "#c8202a" }),
  boticario: O({ jacket: "#3a3a42", pants: "#3a3a42", hat: "tophat", moustache: "#8a8a8a", buttons: "#e8c45a" }),
  pintor: O({ jacket: "#7a5a9a", pants: "#3a3a4a", hat: "slouch", beard: "#5a3a1a" }),
  lincoln: O({ jacket: "#2a2a2a", pants: "#2a2a2a", hat: "tophat", beard: "#2a1a1a", hair: "#2a1a1a" }),
  menelik: O({ jacket: "#2a6a3a", pants: "#f4f1ea", hat: "crown", skin: SKINS[3], beard: "#1a1a1a", cape: "#c8202a" }),
  etiope: O({ jacket: "#f4f1ea", pants: "#f4f1ea", hat: "hair", hair: "#1a1a1a", skin: SKINS[3] }),
  gemelo: O({ jacket: "#8a7a5a", pants: "#5a4a3a", hat: "hair", hair: "#8a5a2a" }),
  napoleon: O({ jacket: "#2a3a7a", pants: "#f4f1ea", boots: "#1a1a1a", hat: "bicorne", buttons: "#e8c45a", hair: "#3a2a1a" }),
  guardia: O({ jacket: "#1a1a2a", pants: "#1a1a2a", boots: "#1a1a1a", hat: "cap", cap: "#1a1a2a", buttons: "#e8c45a", sash: "#c8202a" }),
  uruguayo: O({ jacket: "#7ab8e8", pants: "#1a1a1e", hat: "hair", hair: "#2a1a1a", moustache: "#2a1a1a" }),
  argentino: O({ jacket: "#cfe6f8", pants: "#1a1a1e", hat: "hair", hair: "#2a1a1a" }),
  astronauta: O({ jacket: "#f4f1ea", pants: "#f4f1ea", boots: "#c8c8d0", hat: "hair", hair: "#5a3a1a" }),
  egipcio: O({ jacket: "#f4f1ea", pants: "#f4f1ea", boots: "#c8a060", hat: "hair", hair: "#1a1a1a", skin: SKINS[2] }),
  inca: O({ jacket: "#c8202a", pants: "#c8a060", boots: "#8a5a2a", hat: "hair", hair: "#1a1a1a", skin: SKINS[2] }),
  corredor: O({ jacket: "#f4f1ea", pants: "#1a1a22", hat: "hair", hair: "#5a3a2a", moustache: "#5a3a2a" }),
  brasileno: O({ jacket: "#f4d020", pants: "#2a5ab8", hat: "hair", hair: "#2a1a1a", skin: SKINS[2] }),
};
type Item = any;

export class World extends Base {
  constructor() {
    super();
    const R = this.root;
    grassGround(R, "#a8b87a");
    villazanca(R);
    const X = SETX;
    // mar: wooden deck in front, open sea, ships behind
    flatGround(R, 90, 70, "#3a7aa8", X.mar, -32, 0.006); flatGround(R, 14, 7, "#a8703a", X.mar, 1.5, 0.012);
    for (const dx of [-6.8, 6.8]) box(R, 0.2, 1, 7, lamC("#7a4a2a"), X.mar + dx, 0.5, 1.5); box(R, 14, 0.15, 0.15, lamC("#7a4a2a"), X.mar, 1.0, -1.9);
    sailShip(R, X.mar - 9, -34, 1.3); sailShip(R, X.mar + 8, -46, 1.2); sailShip(R, X.mar + 22, -58, 1.1);
    // titanic: deck at dusk and the liner behind
    flatGround(R, 90, 70, "#2a5a88", X.titanic, -32, 0.006); flatGround(R, 14, 7, "#c8a878", X.titanic, 1.5, 0.012);
    box(R, 14, 0.15, 0.15, lamC("#f4f1ea"), X.titanic, 1.0, -1.9); liner(R, X.titanic + 6, -30, 1.0);
    // sala: an interior (back wall, side walls, wooden floor, shelves, table, window)
    const wall = lamC("#e8d8b8");
    flatGround(R, 16, 12, "#a8703a", X.sala, 0, 0.012); box(R, 16, 6, 0.3, wall, X.sala, 3, -3.2); box(R, 0.3, 6, 12, wall, X.sala - 6, 3, 1); box(R, 0.3, 6, 12, wall, X.sala + 6, 3, 1);
    for (const y of [1.6, 2.6]) box(R, 3, 0.12, 0.5, lamC("#7a4a2a"), X.sala - 3.2, y, -2.8);
    box(R, 2.2, 0.15, 1.1, lamC("#7a4a2a"), X.sala + 2.4, 1.0, -1.6); for (const dx of [-0.9, 0.9]) box(R, 0.12, 1.0, 0.12, lamC("#5a3a20"), X.sala + 2.4 + dx, 0.5, -1.6);
    box(R, 1.8, 1.6, 0.05, lamC("#9ad0f0"), X.sala + 0.6, 3.6, -3.0); box(R, 2.0, 0.15, 0.1, lamC("#f4f1ea"), X.sala + 0.6, 2.75, -3.0);
    // campo: country road, hills, trees, a few farm houses
    flatGround(R, 120, 3, "#b8a07a", X.campo, -1.0, 0.012);
    for (let k = 0; k < 7; k++) tree(R, X.campo - 15 + k * 5, -4 - (k % 2) * 3, 1.2, "#5a9a3a");
    for (let k = 0; k < 3; k++) house(R, X.campo - 12 + k * 12, -14, 5, 4, 4, ["#e8d8c0", "#d8a87a", "#c8d8b0"][k], "#8a3a2a");
    for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 8), lamC("#8ab85a")); m.position.set(X.campo - 30 + k * 20, -9, -40); R.add(m); }
    // calle: a row of houses and a cobbled street
    flatGround(R, 40, 10, "#b8aa98", X.calle, 0, 0.012);
    for (let k = 0; k < 6; k++) house(R, X.calle - 15 + k * 6, -6, 5.4, 5 + (k % 3), 4, ["#e8c890", "#c8d8e0", "#d89a7a", "#e8e0d0", "#b8c8a0", "#e0b0a0"][k], ["#5a4a52", "#8a3a2a"][k % 2]);
    for (let k = 0; k < 4; k++) cyl(R, 0.06, 0.08, 3.2, lamC("#2a2a30"), X.calle - 6 + k * 4, 1.6, 2.6, 8);
    // acuario: dark room with a big glowing tank
    flatGround(R, 16, 12, "#3a3a48", X.acuario, 0, 0.012); box(R, 16, 6, 0.3, lamC("#2a2a3a"), X.acuario, 3, -3.4);
    box(R, 7, 3.4, 0.5, lamC("#4ab0d8"), X.acuario, 2.0, -2.9); box(R, 7.3, 0.25, 0.6, lamC("#1a1a22"), X.acuario, 0.3, -2.8);
    for (let k = 0; k < 6; k++) box(R, 0.25, 0.6 + (k % 3) * 0.4, 0.2, lamC("#3a9a5a"), X.acuario - 2.8 + k * 1.1, 0.7 + (k % 3) * 0.2, -2.6);
    // egipto: desert, pyramids, palms
    flatGround(R, 120, 90, "#e8d098", X.egipto, -20, 0.008);
    for (const [dx, z, s] of [[-12, -30, 12], [8, -40, 16], [26, -34, 9]] as [number, number, number][]) { const m = new THREE.Mesh(new THREE.ConeGeometry(s, s * 0.95, 4), lamC("#e0c078")); m.rotation.y = Math.PI / 4; m.position.set(X.egipto + dx, s * 0.47, z); R.add(m); }
    for (const dx of [-5, 5, -9]) palm(R, X.egipto + dx, -5 - Math.abs(dx) * 0.3, 1.1);
    // roma: stone plaza with a temple
    flatGround(R, 40, 20, "#e0d8c8", X.roma, -2, 0.012); box(R, 14, 0.6, 5, lamC("#e8e2d4"), X.roma, 0.3, -8);
    for (let k = 0; k < 7; k++) cyl(R, 0.35, 0.4, 5, lamC("#f4f1ea"), X.roma - 6 + k * 2, 3.1, -6.2, 14);
    box(R, 14.5, 0.8, 5.2, lamC("#e8e2d4"), X.roma, 6.0, -8); const ped = new THREE.Mesh(new THREE.CylinderGeometry(0, 7.6, 2.2, 3, 1), lamC("#e8e2d4")); ped.rotation.x = Math.PI / 2; ped.rotation.z = Math.PI / 2; ped.scale.set(1, 1, 0.9); ped.position.set(X.roma, 7.4, -8.2); R.add(ped);
    for (const dx of [-8, 8]) tree(R, X.roma + dx, -3, 1.2, "#4a7a3a");
  }

  pose(a: Api) {
    const { f, t, id, person, fx } = a;
    const sh = SPEC.shots[id - 1]; if (!sh) return;
    const cx = (SETX[sh.set] ?? 0) + (sh.cx ?? 0);
    if (sh.cta) { person("cta-p", ROLES[sh.cta] || ROLES.senor, cx, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, 1.0); const pr = smooth((f - sh.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), cx, 3.0, 0.5, 2.2, 1.1); return; }
    const dur = Math.max(1, sh.b - sh.a);
    (sh.items as Item[]).forEach((it, i) => {
      const from = it.from ?? -1e9, to = it.to ?? 1e9;
      if (f < from || f > to) return;
      const u = smooth((f - (it.from ?? sh.a)) / Math.max(1, (it.to ?? sh.b) - (it.from ?? sh.a)));
      const mv = it.mx ? it.mx * (it.mxk ? smooth((f - it.mxk) / (it.mxd ?? 20)) : smooth((f - sh.a) / dur)) : 0;
      const x = cx + (it.x ?? 0) + mv + (it.fly ? it.fly[0] * u : 0), z = it.z ?? 1;
      if (it.p) {
        const fall = it.fall !== undefined ? smooth((f - it.fall) / 8) : 0;
        const late = it.at !== undefined && f >= it.at;
        const walking = it.mx && (it.mxk ? f >= it.mxk && f < it.mxk + (it.mxd ?? 20) : true);
        person(`p${i}|${it.p}`, ROLES[it.p] || ROLES.senor, x, fall * 0.15 + (it.y ?? 0), z, {
          mode: fall > 0.2 ? "fall" : walking ? "march" : (it.mode ?? "stand"), phase: t * (it.run ? 14 : 8), expr: fall > 0.2 ? "dazed" : late ? (it.e2 ?? it.e ?? "neutral") : (it.e ?? "neutral"),
          facing: it.face ?? 0, wave: (late ? it.wave2 : it.wave) ? 0.92 + Math.sin(t * 9 + i) * 0.04 : undefined, tilt: fall > 0.2 ? fall * (it.ft ?? 1.3) : (it.tilt ?? 0) + (it.shake ? Math.sin(t * 22) * 0.06 : 0),
        } as any, 2 + i, fall < 0.2 && !it.y, it.s ?? 1.0);
        return;
      }
      const D = DRAWS[it.d]; if (!D) return;
      const args = it.a ?? [];
      let w = it.w ?? 1, h = it.h ?? w * (D[1] / D[0]);
      if (it.pop !== false && (it.d === "txt" || it.d === "bub" || it.pop)) { const k = smooth((f - (it.from ?? sh.a)) / 5); w *= 0.4 + 0.6 * k; h *= 0.4 + 0.6 * k; }
      const y = (it.y ?? 1) + (it.bob ? Math.sin(t * 5 + i) * 0.06 : 0) + (it.fly ? it.fly[1] * u : 0);
      const ph = it.anim ? Math.floor(t * 6) % 4 : 0;
      fx(`d${i}|${it.d}|${JSON.stringify(args)}|${ph}|${Math.round(w * 50)}`, D[0], D[1], D[2](...args, ...(it.anim ? [ph] : [])), x, y, z, w, h);
    });
  }
}
