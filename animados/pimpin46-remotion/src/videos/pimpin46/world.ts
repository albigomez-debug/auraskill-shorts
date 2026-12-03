// Pimpín 46 · "Silbador": one whistle and all the valley birds answer; the dog brings slippers, the kettle shuts up, the shower gets an encore; the farm pigs invade the market; chase, fence, decree fail; Pimpín whistles and they march home and shut the gate.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, noteDraw, docDraw, smokeDraw } from "./props";
import { dogDraw, pigDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const birdsDraw = (k: number) => (p: Pen) => { for (let j = 0; j < 14; j++) { const x = 60 + ((j * 211) % 900), y = 60 + ((j * 97) % 380), w = 34 + (j % 3) * 8, fl = (k + j) % 2 ? 18 : -10; p.line([[x - w, y - fl], [x, y], [x + w, y - fl]], "#2a2a32", 9, false); } };
const slipDraw = (p: Pen) => { p.ell(80, 150, 60, 34, "#c84a7a", 6); p.ell(180, 150, 60, 34, "#c84a7a", 6); };
const kettleDraw = (blush: boolean) => (p: Pen) => { p.ell(128, 160, 96, 76, blush ? "#e86a6a" : "#9aa2b4", 8); p.poly([[200, 140], [250, 90], [256, 110], [214, 170]], blush ? "#e86a6a" : "#9aa2b4", 6); p.ell(128, 84, 30, 14, "#3a3a42", 5); if (blush) { p.ell(96, 170, 18, 10, "#c8202a", 0); p.ell(160, 170, 18, 10, "#c8202a", 0); } };
const showerDraw = (p: Pen) => { p.poly([[40, 40], [472, 40], [472, 600], [40, 600]], "#9ad4ff", 8); for (let j = 0; j < 5; j++) p.line([[80 + j * 90, 60], [80 + j * 90, 590]], "#6aaad8", 5, false); p.band([[20, 30], [492, 30]], "#c8c8d0", 16, 4); };
const tomDraw = (p: Pen) => { p.ell(64, 70, 50, 44, "#e2302a", 6); p.poly([[50, 30], [64, 14], [78, 30]], "#3a8a3a", 3); };
const fenceDraw = (p: Pen) => { for (let j = 0; j < 6; j++) p.poly([[20 + j * 165, 60], [70 + j * 165, 30], [120 + j * 165, 60], [120 + j * 165, 250], [20 + j * 165, 250]], "#c8a06a", 6); p.band([[0, 110], [1024, 110]], "#a8703a", 18, 4); p.band([[0, 200], [1024, 200]], "#a8703a", 18, 4); };
const gateDraw = (shut: number) => (p: Pen) => { p.poly([[20, 20], [236, 20], [236, 490], [20, 490]], "#8a5a2a", 8); p.poly([[40, 40], [40 + 176 * shut, 40], [40 + 176 * shut, 470], [40, 470]], "#c8a06a", 6); };
const GRANJERO = { ...VEC(5), hat: "cap", cap: "#c8a84a" } as any;
const CARNICERO = { ...VEC(0), jacket: "#f4f1ea", hat: "toque" } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx, card } = a;
    const k = Math.floor(t * 6) % 8;
    const notes = (x: number, y: number, z: number, n = 2) => { for (let j = 0; j < n; j++) fx(`no${j}|${(k + j) % 2}`, 256, 256, noteDraw(k + j), x + j * 0.35, y + ((t + j * 0.4) % 1) * 0.3, z, 0.35, 0.35); };
    const pig = (key: string, x: number, z: number, mode: "walk" | "stand" | "eat", dir: number, y = 0, s = 0.6) => card(`pig${key}|${mode === "walk" ? k % 2 : 0}`, x, z, s, pigDraw(mode === "walk" ? (k % 2) * 1.6 : 0, mode), dir, 0, y);
    const whistler = (x: number, z: number, on: boolean, i = 1) => { person("pim", PIMPIN, x, 0, z, { mode: "stand", expr: on ? "whistle" : "grin", facing: 0, wave: on ? 0.95 : undefined }, i, true, PIMS); if (on) notes(x + 0.3, 2.2, z); };
    if (id === S.hook || id === S.end) {
      whistler(0.2, 1.4, true);
      const T = id === S.hook ? W.valle - 10 : 0;
      if (f > T) fx(`bi|${k % 2}`, 1024, 512, birdsDraw(k % 2), 0, 3.8 - Math.min(1, (f - T) / 30) * 0.6, -1.5, 4.4, 2.2);
      if (id === S.hook && f > W.valle) fx("pio", 512, 256, bubbleDraw("¡PÍO PÍO!", "#ffd23f"), -1.2, 3.2, -1.0, 1.65, 0.83);
      if (id === S.end) for (let j = 0; j < 3; j++) pig(`e${j}`, -1.6 - j * 0.8, 0.6, "stand", 1);
    }
    if (id === S.premise) {
      for (let j = 0; j < 4; j++) { person(`m${j}`, VEC(j + 1), -2.4 + j * 1.3, 0, 0.4, { mode: "stand", expr: "whistle", facing: 0 }, 10 + j, true, 1.0); fx(`pf${j}`, 512, 256, bubbleDraw("pfff..."), -2.4 + j * 1.3, 2.3 + (j % 2) * 0.25, 0.4, 1.05, 0.52); }
      whistler(0.6, 2.4, f > W.menos - 6);
    }
    if (id === S.g1) {
      whistler(-0.8, 1.2, f < W.zapatillas + 20);
      const go = smooth((f - W.perro + 10) / 30);
      card(`dog|${go < 1 ? k % 2 : 0}`, 2.6 - go * 2.4, 1.3, 0.45, dogDraw(t * 6, go < 1 ? "walk" : "sit", "akita"), -1, 0);
      if (f > W.zapatillas - 30) fx("sl", 256, 256, slipDraw, 2.6 - go * 2.4 - 0.2, 0.35, 1.5, 0.4, 0.4);
    }
    if (id === S.g2) {
      const shy = f > W.verguenza - 6;
      fx(`kt|${shy ? 1 : 0}`, 256, 256, kettleDraw(shy), 0.7, 0.9, 1.0, 0.7, 0.7);
      if (!shy) { fx(`st|${k % 4}`, 256, 256, smokeDraw(k % 4), 1.2, 1.5, 1.0, 0.6, 0.6, true); fx("fi", 512, 256, bubbleDraw("¡FIUUU!"), 1.3, 2.0, 1.0, 1.5, 0.75); }
      whistler(-0.6, 1.4, f > W.tetera - 20);
    }
    if (id === S.g3) {
      fx("sh", 512, 640, showerDraw, -0.1, 1.4, 0.6, 1.4, 1.75);
      notes(-0.3, 2.5, 0.8, 3);
      if (f > W.otra - 30) for (let j = 0; j < 3; j++) { person(`f${j}`, VEC(j + 2), 0.8 + j * 0.7, 0, 1.6, { mode: "stand", expr: "laugh", facing: -1, wave: 0.9 }, 10 + j, true, 1.0); }
      if (f > W.otra - 6) fx("otra", 512, 256, bubbleDraw("¡OTRA!", "#ffd23f"), 1.7, 2.5, 1.4, 1.65, 0.83);
    }
    if (id === S.prob) {
      fx("mk", 1024, 512, signDraw(["MERCADO"], "#f2c84a", "#c8202a"), 0, 3.4, -1.2, 2.4, 1.2);
      const run = (f - W.cerdos) * 0.05;
      for (let j = 0; j < 4; j++) if (f > W.cerdos - 10) pig(`r${j}`, -3 + ((run + j * 1.4) % 6), 0.6 + (j % 2) * 0.7, "walk", 1);
      for (let j = 0; j < 4; j++) fx(`tm${j}`, 128, 128, tomDraw, -1.4 + j * 0.9, 0.12, 1.9, 0.25, 0.25);
    }
    if (id === S.tries) {
      if (f < W.valla - 10) {
        const fall = f > W.tomate - 4;
        person("gr", GRANJERO, fall ? 0.4 : -2 + (f - W.corre) * 0.03, 0, 1.0, { mode: fall ? "fall" : "march", phase: t * 10, expr: fall ? "shock" : "shout", facing: 1 }, 4, true, 1.0);
        fx("tm", 128, 128, tomDraw, 0.4, 0.12, 1.4, 0.3, 0.3);
        pig("a", 1.6 + (f - W.corre) * 0.02, 0.6, "walk", 1);
      } else if (f < W.bando - 10) {
        fx("fe", 1024, 256, fenceDraw, 0.2, 0.45, 0.8, 2.6, 0.65);
        person("cn", CARNICERO, -0.9, 0, 1.4, { mode: "stand", expr: f > W.saltan ? "shock" : "grin", facing: 1 }, 5, true, 1.0);
        for (let j = 0; j < 2; j++) { const hop = smooth((f - W.saltan + 10 - j * 6) / 16); pig(`j${j}`, -0.8 + hop * 2.2 + j * 0.3, 0.4 - j * 0.3, "walk", 1, Math.sin(hop * Math.PI) * 0.9); }
      } else {
        person("al", ALCALDESA, -0.6, 0, 1.0, { mode: "stand", expr: f > W.comen ? "shock" : "stern", facing: 1 }, 3, true, 1.0);
        const eaten = f > W.comen + 4;
        if (!eaten) fx("doc", 512, 640, docDraw("BANDO", "", "NO SE ENTRA"), 0.1, 1.6, 1.3, 0.9, 1.1);
        pig("b", 0.8, 1.1, f > W.comen - 10 ? "eat" : "stand", -1);
      }
    }
    if (id === S.fix) {
      const on = f > W.silba - 4;
      person("pim", PIMPIN, -1.1, 0, 1.6, { mode: "stand", expr: on ? "whistle" : f > W.aire - 4 ? "relief_open" : "grin", facing: 0, wave: f > W.dedos - 4 ? 0.95 : undefined }, 1, true, PIMS);
      if (on) { notes(-0.8, 2.3, 1.6, 3); fx("fiu", 512, 256, bubbleDraw("¡FIIIU!", "#ffd23f"), -0.4, 2.9, 1.6, 1.65, 0.83); }
      const march = smooth((f - W.soldados + 30) / 60);
      fx(`gt|${f > W.puerta - 4 ? 1 : 0}`, 256, 512, gateDraw(f > W.puerta - 4 ? 1 : 0), 3.6, 0.9, -0.6, 0.9, 1.8);
      for (let j = 0; j < 4; j++) {
        const stopped = f > W.paran - 4, lined = f > W.fila - 6;
        const x = lined ? 0.2 + j * 0.8 + march * 3.2 : -0.4 + ((j * 1.7) % 3), z = lined ? 0.4 : 0.2 + (j % 2) * 0.8;
        if (march < 1 || j === 3) pig(`m${j}`, Math.min(x, 3.4), z, !stopped || (lined && march > 0 && march < 1) ? "walk" : "stand", 1);
      }
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
