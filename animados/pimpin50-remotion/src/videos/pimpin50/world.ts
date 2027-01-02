// Pimpín 50 · "Puertas" (narrador gritón con tacos): the town-hall door says PULL and they've pushed for ten years; nobody can open a door except Pimpín; baker climbs in the window, don Estirado headbutts the door (bump like a melon), the bailiff rings his own house's bell; the mayor is locked in the bakery with the party cake; shopkeeper, smith with donkey, whole town push and fall on their backsides; Pimpín reads the sign, pulls, it opens.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, textDraw } from "./props";
import { burstDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA, ESTIRADO, HOGAZA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
/** door 512x1024 with a sign; open 0..1 swings the leaf towards the viewer (narrower) and shows the dark inside */
const doorDraw = (open: number, sign: string, top = "") => (p: Pen) => {
  p.poly([[20, 1020], [20, 60], [492, 60], [492, 1020]], "#5a3a22", 8);
  p.poly([[60, 1020], [60, 110], [452, 110], [452, 1020]], "#1e1410", 4);
  if (top) { p.poly([[40, 4], [472, 4], [472, 70], [40, 70]], "#f2e2b8", 6); p.g.fillStyle = "#8a1e26"; p.g.textAlign = "center"; p.g.font = `bold ${top.length > 10 ? 40 : 50}px 'Arial Black', Arial`; p.g.fillText(top, 256, 56); }
  const w = 392 * (1 - open * 0.8), x0 = 60;
  p.poly([[x0, 1020], [x0, 110], [x0 + w, 110 - open * 40], [x0 + w, 1020 + open * 40]], "#a8683a", 6);
  if (w > 120) {
    const cx = x0 + w / 2;
    p.poly([[cx - 110 * (w / 392), 300], [cx + 110 * (w / 392), 300], [cx + 110 * (w / 392), 420], [cx - 110 * (w / 392), 420]], "#f2e2b8", 5);
    p.g.fillStyle = "#c8202a"; p.g.textAlign = "center"; p.g.font = `bold ${Math.round(80 * (w / 392))}px 'Arial Black', Arial`; p.g.fillText(sign, cx, 390);
    p.ell(x0 + w - 40 * (w / 392), 600, 18, 18, "#e8c45a", 5);
  }
};
const windowDraw = (p: Pen) => { p.poly([[10, 10], [246, 10], [246, 246], [10, 246]], "#5a3a22", 8); p.poly([[30, 30], [226, 30], [226, 226], [30, 226]], "#9ad0f0", 4); p.line([[128, 30], [128, 226]], "#5a3a22", 10); };
const bumpDraw = (p: Pen) => { p.ell(128, 150, 100, 80, "#f08a8a", 8); p.ell(100, 120, 26, 18, "#ffd0d0", 0); };
const cakeDraw = (p: Pen) => { p.poly([[40, 240], [216, 240], [216, 150], [40, 150]], "#f4d8e8", 7); p.poly([[64, 150], [192, 150], [192, 80], [64, 80]], "#f4f1ea", 7); for (const x of [90, 128, 166]) { p.poly([[x - 6, 80], [x + 6, 80], [x + 6, 40], [x - 6, 40]], "#3a8ac8", 3); p.ell(x, 30, 8, 12, "#ffc83a", 3); } p.line([[40, 190], [216, 190]], "#e2453c", 10, false); };
const donkeyDraw = (p: Pen) => { p.ell(250, 150, 130, 70, "#8a8a92", 7); for (const x of [160, 200, 300, 340]) p.poly([[x, 190], [x + 22, 190], [x + 22, 290], [x, 290]], "#7a7a82", 5); p.poly([[360, 120], [420, 40], [470, 70], [470, 130], [390, 160]], "#8a8a92", 7); p.poly([[420, 40], [410, 0], [432, 34]], "#7a7a82", 4); p.poly([[440, 46], [446, 4], [460, 44]], "#7a7a82", 4); p.ell(448, 76, 7, 7, "#1a1010", 0); p.ell(468, 118, 14, 10, "#c8c8cc", 3); };
const webDraw = (p: Pen) => { for (let k = 0; k < 6; k++) p.line([[0, 0], [Math.cos(k * 0.3) * 250, Math.sin(k * 0.3) * 250]], "#e8e8f0", 3, false); for (let r = 1; r < 5; r++) p.line(Array.from({ length: 6 }, (_, k) => [Math.cos(k * 0.3) * r * 55, Math.sin(k * 0.3) * r * 55] as [number, number]), "#e8e8f0", 3, false); };
const ALGUACIL = { ...VEC(4), hat: "cap", cap: "#3a3a42" } as any;
const TENDERO = { ...VEC(2), jacket: "#3a8a6a", hat: "hair" } as any;
const HERRERO = { ...VEC(5), jacket: "#4a4a52", hat: "hair", hair: "#1a1a1a", moustache: "#1a1a1a", dress: undefined } as any;
const VECINO = { ...VEC(0), dress: undefined } as any;
const DOOR = (key: string, open: number, sign: string, top: string, x = 0.6, z = 0.4) => (a: Api) => a.fx(`${key}|${Math.round(open * 10)}`, 512, 1024, doorDraw(open, sign, top), x, 1.25, z, 1.25, 2.5);

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx } = a;
    const push = (f: number) => 0.25 + Math.sin(f * 0.5) * 0.06;
    if (id === S.hook) {
      DOOR("ay", 0, "TIRE", "AYUNTAMIENTO")(a);
      person("vc", VECINO, -0.05, 0, 0.7, { mode: "stand", expr: "pained", facing: 1, tilt: push(f) }, 10, true, 1.0);
      fx("web", 256, 256, webDraw, -0.35, 1.5, 0.75, 0.5, 0.5);
      if (f > W.diez2 - 4) fx("dz", 512, 200, textDraw("¡10 AÑOS!", "#ff4a3a", 100), 0.4, 2.85, 1.2, 1.6, 0.63);
      person("pim", PIMPIN, -0.9, 0, 1.5, { mode: "stand", expr: f > W.anos ? "shock" : "neutral", facing: 1 }, 1, true, PIMS);
    }
    if (id === S.premise) {
      DOOR("ay", 0, "TIRE", "", 0, -0.2)(a);
      for (let j = 0; j < 4; j++) { const bonk = Math.max(0, Math.sin((f - W.nadie - j * 6) * 0.35)); person(`m${j}`, VEC(j + 1), -2.0 + j * 1.3, 0, 0.5, { mode: "stand", expr: bonk > 0.5 ? "dazed" : "pained", facing: j < 2 ? 1 : -1, tilt: (j < 2 ? 1 : -1) * bonk * 0.3 }, 10 + j, true, 1.0); }
      person("pim", PIMPIN, 0.2, 0, 2.2, { mode: "stand", expr: f > W.menos ? "grin" : "smile", facing: 0, wave: f > W.menos ? 0.95 : undefined }, 1, true, PIMS);
    }
    if (id === S.g1) {
      const up = smooth((f - W.ventana + 20) / 24);
      fx("win", 256, 256, windowDraw, 0.3, 1.6, 0.2, 1.0, 1.0);
      DOOR("pd", 0, "TIRE", "", -0.9, 0.2)(a);
      person("hg", HOGAZA, 0.3, up * 0.9, 0.6, { mode: "stand", expr: up > 0.5 ? "pained" : "grin", facing: 0, tilt: up * 0.4 }, 4, up < 0.1, 1.0);
    }
    if (id === S.g2) {
      const hit = f > W.cabeza - 2;
      DOOR("ay", 0, "TIRE", "", 0.7, 0.2)(a);
      person("es", ESTIRADO, 0.2 - (hit ? 0.15 : 0), 0, 0.8, { mode: "stand", expr: hit ? "dazed" : "stern", facing: 1, tilt: hit ? -0.15 : 0.35 }, 3, true, 1.0);
      if (hit && f < W.cabeza + 10) fx("bk", 256, 256, burstDraw("#fff3b0"), 0.55, 1.6, 1.0, 0.5, 0.5);
      if (f > W.melon - 6) { const g = smooth((f - W.melon + 6) / 8); fx("bump", 256, 256, bumpDraw, 0.1, 1.72 + g * 0.08, 1.0, 0.1 + g * 0.3, 0.08 + g * 0.24); }
    }
    if (id === S.g3) {
      DOOR("cs", 0, "TIRE", "CASA DEL ALGUACIL", 0.4, 0.2)(a);
      person("ag", ALGUACIL, -0.6, 0, 0.9, { mode: "stand", expr: f > W.casa ? "shock" : "grin", facing: 1, wave: 0.95 }, 5, true, 1.0);
      if (f > W.timbre - 4) fx("din", 512, 256, bubbleDraw("¡DING DONG!", "#ffd23f"), 0.5, 2.8, 0.8, 1.5, 0.75);
      if (f > W.casa) fx("mc", 512, 200, textDraw("¡ES SU CASA!", "#ff4a3a", 72), -0.2, 2.2, 1.3, 1.6, 0.63);
    }
    if (id === S.prob) {
      DOOR("pd", 0, "TIRE", "PANADERÍA", 0.2, 0.0)(a);
      if (f > W.encerrada - 4) fx("so", 512, 256, bubbleDraw("¡SACADME!", "#ffffff"), 0.6, 2.9, 0.4, 1.4, 0.7);
      if (f > W.tarta - 6) fx("ck", 256, 256, cakeDraw, 0.2, 1.3, 0.1, 0.6, 0.6);
      for (let j = 0; j < 2; j++) person(`v${j}`, VEC(j + 1), -1.4 + j * 2.9, 0, 1.0, { mode: "stand", expr: f > W.encerrada ? "shock" : "grin", facing: j ? -1 : 1 }, 10 + j, true, 1.0);
    }
    if (id === S.tries) {
      DOOR("pd", 0, "TIRE", "PANADERÍA", 0.6, 0.0)(a);
      if (f < W.herrero - 6) {
        person("te", TENDERO, -0.05, 0, 0.5, { mode: "stand", expr: "pained", facing: 1, tilt: push(f) }, 6, true, 1.0);
      } else if (f < W.todo - 6) {
        person("hr", HERRERO, 0.0, 0, 0.5, { mode: "stand", expr: "pained", facing: 1, tilt: push(f) }, 7, true, 1.0);
        fx("don", 512, 320, donkeyDraw, -1.2, 0.75, 0.6, 1.5, 0.94);
      } else {
        const fall = smooth((f - W.culo + 6) / 8);
        for (let j = 0; j < 4; j++) person(`c${j}`, VEC(j), -0.1 - j * 0.6 - fall * 0.4, fall * 0.1, 0.4 + j * 0.25, { mode: fall > 0.2 ? "fall" : "stand", expr: fall > 0.2 ? "dazed" : "pained", facing: 1, tilt: fall > 0.2 ? -1.2 * fall : push(f + j * 3) }, 10 + j, fall < 0.2, 1.0);
        if (f > W.culo - 2) fx("pf", 512, 256, bubbleDraw("¡PLOF!", "#ffd23f"), -0.8, 2.4, 1.3, 1.2, 0.6);
      }
    }
    if (id === S.fix) {
      const walk = smooth((f - W.llega + 20) / 24);
      const open = smooth((f - W.tira) / 14) * (f > W.empujar - 4 ? 1 - smooth((f - W.empujar + 4) / 6) : 1);
      DOOR("pd", open, "TIRE", "PANADERÍA", 0.6, 0.0)(a);
      person("pim", PIMPIN, -2.6 + walk * 2.3, 0, 0.9, { mode: walk < 1 ? "march" : "stand", phase: t * 8, expr: f > W.abre ? "laugh" : f > W.lee ? "neutral" : "smile", facing: walk < 1 ? 1 : 0, look: f > W.lee && f < W.tira ? 1 : 0, wave: f > W.abre ? 0.95 : undefined }, 1, true, PIMS);
      if (f > W.lee - 4 && f < W.tira) fx("rd", 256, 256, burstDraw("#fff3b0"), 0.6, 1.45, 0.3, 0.9, 0.9);
      if (f > W.abre - 4 && f < W.sale) fx("ab", 512, 200, textDraw("¡SE ABRE!", "#8ae86a", 100), 0.1, 2.8, 1.2, 1.6, 0.63);
      if (f > W.sale - 6) { const out = smooth((f - W.sale + 6) / 14); person("al", ALCALDESA, 0.6 + out * 0.4, 0, 0.3 + out * 0.6, { mode: "stand", expr: "laugh", facing: 0 }, 3, true, 1.0); fx("ck", 256, 256, cakeDraw, 0.6 + out * 0.4, 1.15, 0.6 + out * 0.6, 0.5, 0.5); }
      if (f > W.aplaude - 6) for (let j = 0; j < 2; j++) person(`v${j}`, VEC(j + 1), -1.6 + j * 3.6, 0, 1.4, { mode: "stand", expr: f > W.empujar ? "pained" : "laugh", facing: j ? -1 : 1, wave: f > W.empujar ? undefined : 0.9, tilt: f > W.empujar ? (j ? -0.3 : 0.3) : 0 }, 10 + j, true, 1.0);
      if (f > W.empujar) fx("ti", 512, 200, textDraw("¡QUE ES TIRE!", "#ff4a3a", 64), 0.2, 2.8, 1.2, 1.6, 0.63);
    }
    if (id === S.end) {
      DOOR("ay", 0, "TIRE", "AYUNTAMIENTO", 0.0, -0.4)(a);
      for (let j = 0; j < 3; j++) { const x = [-1.5, -0.95, 1.5][j]; person(`e${j}`, VEC(j + 2), x, 0, 0.0, { mode: "stand", expr: "pained", facing: j < 2 ? 1 : -1, tilt: (j < 2 ? 1 : -1) * push(f + j * 4) }, 10 + j, true, 1.0); }
      person("pim", PIMPIN, 0.3, 0, 1.6, { mode: "stand", expr: "laugh", facing: 0, wave: 0.9 }, 1, true, PIMS);
      if (f > W.nadie2) fx("pu", 512, 200, textDraw("¡TIRE!", "#ffd23f", 120), 0.0, 3.0, 0.6, 1.4, 0.55);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
