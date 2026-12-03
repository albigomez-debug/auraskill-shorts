// Pimpín 44 · "Madrugador": the rooster oversleeps and crows at lunch; Pimpín greets the sun, sweeps before it gets dirty, beats the alarm clock; fair day and the town keeps snoring; horn, bell, rocket fail; Pimpín fries churros and the smell wakes everyone.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, zDraw } from "./props";
import { chickenDraw, burstDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const broomDraw = (p: Pen) => { p.band([[60, 20], [200, 380]], "#a8703a", 14, 4); p.poly([[170, 360], [250, 340], [256, 480], [190, 500]], "#e8c86a", 5); };
const sparkDraw = (k: number) => (p: Pen) => { for (let j = 0; j < 8; j++) { const x = 60 + ((j * 131 + k * 40) % 900), y = 40 + ((j * 53) % 160); p.poly([[x, y - 24], [x + 6, y - 6], [x + 24, y], [x + 6, y + 6], [x, y + 24], [x - 6, y + 6], [x - 24, y], [x - 6, y - 6]], "#fff6a8", 3); } };
const sunDraw = (p: Pen) => { for (let j = 0; j < 12; j++) { const a = (j / 12) * Math.PI * 2; p.band([[128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80], [128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118]], "#ffc83a", 12, 3); } p.ell(128, 128, 70, 70, "#ffd84a", 6); p.ell(104, 116, 7, 9, "#1a1a1e", 0); p.ell(152, 116, 7, 9, "#1a1a1e", 0); p.line([[100, 150], [128, 166], [156, 150]], "#1a1a1e", 6, false); };
const clockDraw = (ring: number) => (p: Pen) => { const s = ring ? 8 : 0; p.ell(128 + s, 140, 90, 90, "#e2453c", 8); p.ell(128 + s, 140, 70, 70, "#f4f1ea", 5); p.ell(70 + s, 50, 30, 26, "#f2c84a", 5); p.ell(186 + s, 50, 30, 26, "#f2c84a", 5); p.line([[128 + s, 140], [128 + s, 90]], "#1a1a1e", 7, false); p.line([[128 + s, 140], [160 + s, 150]], "#1a1a1e", 7, false); };
const bellDraw = (p: Pen) => { p.poly([[128, 20], [180, 60], [200, 190], [230, 220], [26, 220], [56, 190], [76, 60]], "#d8a83a", 8); p.ell(128, 236, 22, 18, "#8a6a2a", 5); };
const rocketDraw = (p: Pen) => { p.poly([[128, 10], [160, 60], [160, 200], [96, 200], [96, 60]], "#e2453c", 6); p.poly([[110, 200], [146, 200], [128, 250]], "#ffc83a", 4); };
const panDraw = (p: Pen) => { p.ell(140, 150, 110, 40, "#2a2a32", 8); p.band([[30, 150], [-60, 150]], "#2a2a32", 18, 4); for (let j = 0; j < 4; j++) p.band([[80 + j * 30, 140], [100 + j * 30, 120]], "#e8a84a", 16, 4); };
const churroDraw = (p: Pen) => { for (let j = 0; j < 5; j++) p.band([[40 + j * 40, 230], [70 + j * 40, 40]], "#d8903a", 22, 5); };
const smellDraw = (k: number) => (p: Pen) => { for (let j = 0; j < 3; j++) { const pts: [number, number][] = []; for (let y = 240; y > 10; y -= 20) pts.push([60 + j * 70 + Math.sin(y / 30 + k + j) * 16, y]); p.line(pts, "#f4f1ea", 9, false); } };
const CARRETERO = { ...VEC(5), hat: "cap", cap: "#6a4a2a" } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx, card } = a;
    const k = Math.floor(t * 6) % 8;
    const zz = (x: number, y: number, z: number, j = 0) => fx(`z${j}|${k % 4}`, 256, 256, zDraw, x + (k % 4) * 0.03, y - 0.3 + (k % 4) * 0.05, z, 0.5, 0.5);
    const sleeper = (key: string, o: any, x: number, z: number, i: number, sit = true) => { person(key, o, x, 0, z, { mode: sit ? "sit" : "stand", expr: "smile_closed", facing: 0 }, i, true, 1.0); zz(x + 0.3, sit ? 1.7 : 2.3, z, i); };
    const rooster = (x: number, z: number, awake: boolean) => card(`gallo|${awake ? Math.floor(t * 6) % 2 : 0}`, x, z, 0.5, chickenDraw(awake ? Math.floor(t * 6) % 2 * 1.6 : 0, false, "#f4ece0", awake ? "wide" : "calm"), 1, 0);
    if (id === S.hook) {
      rooster(-0.4, 1.2, f > W.comer - 6);
      if (f < W.comer - 6) zz(0.0, 1.4, 1.2);
      else fx("ki", 512, 256, bubbleDraw("¡KIKIRIKÍ!", "#ffd23f"), 0.2, 1.8, 1.2, 1.8, 0.9);
      fx("hora", 1024, 512, signDraw(["HORA DE", "COMER"], "#f2e2b8", "#c8202a"), 0.9, 2.3, -0.6, 1.8, 0.9);
      person("pim", PIMPIN, 1.4, 0, 1.6, { mode: "stand", expr: f > W.comer ? "laugh" : "grin", facing: -1 }, 1, true, PIMS);
    }
    if (id === S.premise) { for (let j = 0; j < 4; j++) sleeper(`s${j}`, VEC(j + 1), -2.4 + j * 1.3, 0.4, 10 + j, false); person("pim", PIMPIN, 0.6, 0, 2.4, { mode: "stand", expr: "grin", facing: 0, wave: f > W.menos - 4 ? 0.9 : undefined }, 1, true, PIMS); }
    if (id === S.g1) {
      const up = smooth((f - W.sol + 30) / 60);
      fx("sun", 256, 256, sunDraw, 1.2, 1.0 + up * 2.6, -3, 1.6, 1.6);
      person("pim", PIMPIN, -0.6, 0, 1.4, { mode: "stand", expr: "laugh", facing: 1, wave: 0.9 }, 1, true, PIMS);
      if (f > W.sol) fx("bd", 512, 256, bubbleDraw("¡BUENOS DÍAS!"), -0.6, 2.5, 1.4, 1.95, 0.98);
    }
    if (id === S.g2) {
      person("pim", PIMPIN, -0.2 + Math.sin(t * 5) * 0.15, 0, 1.2, { mode: "march", phase: t * 6, expr: "grin", facing: 1 }, 1, true, PIMS);
      fx("br", 256, 512, broomDraw, 0.25 + Math.sin(t * 7) * 0.08, 0.9, 1.25, 0.5, 1.0);
      if (f > W.ensucie - 10) fx(`sp|${k}`, 1024, 256, sparkDraw(k), 0, 0.3, 1.6, 3.0, 0.75);
    }
    if (id === S.g3) {
      sleeper("dor", VEC(3), 0.4, 0.6, 10);
      const ring = f > W.despertador - 4;
      fx(`clk|${ring ? k % 2 : 0}`, 256, 256, clockDraw(ring ? k % 2 : 0), 1.3, 0.6, 0.9, 0.55, 0.55);
      if (ring) fx("rr", 512, 256, bubbleDraw("¡RIIING!", "#ffd23f"), 1.5, 1.4, 0.9, 1.5, 0.75);
      const inn = smooth((f - W.paseo + 30) / 25);
      person("pim", PIMPIN, -3.2 + inn * 2.0, 0, 1.6, { mode: inn > 0 && inn < 1 ? "march" : "stand", phase: t * 8, expr: "laugh", facing: inn < 1 ? 1 : 0, wave: inn >= 1 ? 0.9 : undefined }, 1, true, PIMS);
    }
    const carts = () => { fx("fer", 1024, 512, signDraw(["FERIA"], "#f2c84a", "#c8202a"), 0, 3.6, -1.6, 2.4, 1.2); };
    if (id === S.prob) {
      carts();
      person("ct", CARRETERO, -0.9, 0, 0.2, { mode: "stand", expr: f > W.roncando - 10 ? "nervous" : "grin", facing: 1 }, 5, true, 1.0);
      for (let j = 0; j < 3; j++) sleeper(`s${j}`, VEC(j + 1), -0.2 + j * 1.2, 1.0, 10 + j);
    }
    if (id === S.tries) {
      for (let j = 0; j < 2; j++) sleeper(`s${j}`, VEC(j + 1), 0.6 + j * 1.2, 1.2, 10 + j);
      if (f < W.campana - 8) { person("ct", CARRETERO, -1.0, 0, 0.6, { mode: "stand", expr: "shout", facing: 1 }, 5, true, 1.0); if (f > W.bocina - 4) fx("pi", 512, 256, bubbleDraw("¡PI-PIII!"), -1.0, 2.5, 0.6, 1.65, 0.83); }
      else if (f < W.cohete - 8) { fx("bell", 256, 256, bellDraw, -0.6, 2.3, 0.0, 0.9, 0.9); fx("dn", 512, 256, bubbleDraw("¡DONG!", "#ffd23f"), -1.4, 3.0, 0.0, 1.35, 0.68); if (f > W.ronca - 4) zz(-0.1, 2.8, 0.1, 9); }
      else {
        const up = smooth((f - W.cohete + 4) / 16);
        if (up < 1) fx("rk", 256, 256, rocketDraw, -1.0, 1.0 + up * 3.0, 0.2, 0.5, 0.5);
        else if (f < W.cohete + 30) fx("bu", 256, 256, burstDraw("#ffd23f"), -1.0, 4.0, 0.2, 1.6, 1.6);
        sleeper("al", ALCALDESA, -0.5, 1.4, 3);
      }
    }
    if (id === S.fix) {
      person("pim", PIMPIN, -0.4, 0, 1.6, { mode: "stand", expr: f > W.despierto - 4 ? "grin" : "smile", facing: 0, wave: f > W.sarten - 4 ? 0.95 : undefined }, 1, true, PIMS);
      if (f > W.sarten - 4) fx("pan", 256, 256, panDraw, 0.3, 1.1, 1.8, 0.75, 0.75);
      if (f > W.churros - 4) { fx("ch", 256, 256, churroDraw, -1.0, 0.9, 1.9, 0.7, 0.7); fx(`sm|${k % 4}`, 256, 256, smellDraw(k % 4), 0.2, 2.4, 1.6, 0.9, 0.9); }
      const wake = (j: number) => f > W.olor + j * 8;
      for (let j = 0; j < 4; j++) { const x = 1.0 + j * 0.8; if (wake(j)) person(`s${j}`, VEC(j + 1), x, 0, 0.6, { mode: "march", phase: t * 6 + j, expr: "laugh", facing: -1 }, 10 + j, true, 1.0); else sleeper(`s${j}`, VEC(j + 1), x, 0.6, 10 + j); }
      if (f > W.gallo - 10) rooster(0.6, 1.4, true);
    }
    if (id === S.end) {
      rooster(-0.4, 1.4, true);
      fx("ch", 256, 256, churroDraw, -0.4, 1.0, 1.6, 0.5, 0.5);
      person("pim", PIMPIN, 0.8, 0, 1.6, { mode: "stand", expr: "laugh", facing: -1 }, 1, true, PIMS);
      for (let j = 0; j < 3; j++) person(`q${j}`, VEC(j + 1), -1.6 - j * 0.8, 0, 0.6, { mode: "stand", expr: "grin", facing: 1 }, 10 + j, true, 1.0);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
