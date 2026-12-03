// Pimpín 45 · "Paciente": a man waits for the bus till his beard reaches his feet; Pimpín watches water boil, enjoys a 3h queue, outlasts the fish; pigeons take over the statue; broom, whistle, scarecrow fail; Pimpín waits on a bench with crumbs and leads them out of town.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, zDraw, smokeDraw } from "./props";
import { pigeonDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA, ESTIRADO } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const pedDraw = (p: Pen) => { p.poly([[40, 40], [216, 40], [216, 250], [40, 250]], "#a8a49a", 7); p.poly([[20, 20], [236, 20], [236, 50], [20, 50]], "#bcb8ae", 6); };
const beardDraw = (L: number) => (p: Pen) => { p.poly([[70, 0], [186, 0], [150 + L * 10, 40 + L * 470], [128, 60 + L * 450], [106 - L * 10, 40 + L * 470]], "#e8e8e8", 6); };
const broomDraw = (p: Pen) => { p.band([[60, 20], [200, 380]], "#a8703a", 14, 4); p.poly([[170, 360], [250, 340], [256, 480], [190, 500]], "#e8c86a", 5); };
const potDraw = (p: Pen) => { p.poly([[40, 80], [216, 80], [200, 230], [56, 230]], "#5a5a62", 7); p.band([[20, 90], [236, 90]], "#3a3a42", 14, 4); };
const rodDraw = (p: Pen) => { p.band([[20, 480], [480, 40]], "#8a5a2a", 10, 3); p.line([[480, 40], [470, 400]], "#e8e8f0", 3, false); };
const waterDraw = (p: Pen) => { p.poly([[0, 0], [1024, 0], [1024, 256], [0, 256]], "#4a8ac8", 0); for (let j = 0; j < 6; j++) p.line([[60 + j * 160, 80 + (j % 2) * 60], [140 + j * 160, 80 + (j % 2) * 60]], "#9ad4ff", 6, false); };
const fishDraw = (p: Pen) => { p.poly([[30, 128], [120, 80], [200, 128], [120, 176]], "#e8a84a", 6); p.poly([[200, 128], [240, 90], [240, 166]], "#e8a84a", 6); p.ell(80, 120, 8, 8, "#1a1a1e", 0); };
const scareDraw = (p: Pen) => { p.band([[128, 500], [128, 120]], "#8a5a2a", 14, 4); p.band([[20, 200], [236, 200]], "#8a5a2a", 14, 4); p.poly([[70, 180], [186, 180], [176, 360], [80, 360]], "#c84a3a", 6); p.ell(128, 110, 56, 56, "#e8c45a", 6); p.poly([[50, 70], [206, 70], [128, 10]], "#8a6a2a", 6); };
const benchDraw = (p: Pen) => { p.poly([[20, 100], [492, 100], [492, 140], [20, 140]], "#a8703a", 6); p.band([[60, 140], [60, 250]], "#5a3a2a", 16, 4); p.band([[452, 140], [452, 250]], "#5a3a2a", 16, 4); p.poly([[20, 20], [492, 20], [492, 60], [20, 60]], "#a8703a", 6); };
const bagDraw = (p: Pen) => { p.poly([[60, 60], [196, 60], [216, 230], [40, 230]], "#e8d8b0", 7); for (let j = 0; j < 5; j++) p.ell(80 + j * 25, 250, 8, 6, "#c8a06a", 0); };
const STATUE = { ...VEC(0), jacket: "#9a9aa2", pants: "#8a8a92", boots: "#8a8a92", skin: "#b8b8c0", hat: "hair", hair: "#9a9aa2", belt: null, buttons: "#9a9aa2" } as any;
const BARRENDERO = { ...VEC(5), jacket: "#e8902a", hat: "cap", cap: "#e8902a" } as any;
const GUARDIA = { ...VEC(0), jacket: "#2a3a6a", pants: "#2a3a6a", hat: "cap", cap: "#2a3a6a" } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx, card } = a;
    const k = Math.floor(t * 6) % 8;
    const pg = (key: string, x: number, z: number, y: number, j: number, dir = 1) => card(`pg${key}|${(k + j) % 3}`, x, z, 0.22, pigeonDraw(((k + j) % 3) / 3), dir, 0, y);
    const statue = (x: number, z: number, n: number, sigh = false) => { fx("ped", 256, 256, pedDraw, x, 0.55, z + 0.05, 1.1, 1.1); person("sta", STATUE, x, 0.86, z, { mode: "stand", expr: sigh ? "relief" : n ? "pained" : "neutral", facing: 0 }, 20, false, 1.0); for (let j = 0; j < n; j++) pg(`s${j}`, x - 0.5 + (j % 4) * 0.33, z + 0.15, 1.0 + Math.floor(j / 4) * 0.55 + (j % 2) * 0.1, j, j % 2 ? 1 : -1); };
    if (id === S.hook) {
      fx("par", 1024, 512, signDraw(["PARADA"], "#3a5ab8", "#ffffff"), -1.4, 2.8, 0.2, 1.4, 0.7);
      person("ab", ESTIRADO, -0.6, 0, 1.0, { mode: "stand", expr: f > W.pies ? "dazed" : "neutral", facing: 0 }, 3, true, 1.0);
      const L = Math.round(smooth((f - 20) / (W.pies - 20)) * 10) / 10;
      fx(`bd|${L}`, 256, 512, beardDraw(L), -0.6, 1.45 - 0.62, 1.05, 0.45, 0.9);
      person("pim", PIMPIN, 0.9, 0, 1.6, { mode: "stand", expr: "smile", facing: -1 }, 1, true, PIMS);
    }
    if (id === S.premise) { for (let j = 0; j < 4; j++) person(`m${j}`, VEC(j + 1), -2.4 + j * 1.3, Math.abs(Math.sin(t * 9 + j)) * 0.05, 0.4, { mode: "stand", expr: "stern", facing: 0, wave: 0.9 }, 10 + j, true, 1.0); person("pim", PIMPIN, 0.6, 0, 2.2, { mode: "stand", expr: "smile_closed", facing: 0 }, 1, true, PIMS); }
    if (id === S.g1) {
      fx("pot", 256, 256, potDraw, 0.6, 0.9, 1.2, 0.6, 0.6);
      if (f > W.hierva - 6) fx(`st|${k % 4}`, 256, 256, smokeDraw(k % 4), 0.6, 1.5, 1.2, 0.7, 0.7, true);
      person("pim", PIMPIN, -0.4, 0, 1.4, { mode: "sit", expr: f > W.hierva ? "laugh" : "smile", facing: 1 }, 1, true, PIMS);
    }
    if (id === S.g2) {
      fx("cola", 1024, 512, signDraw(["COLA:", "3 HORAS"]), 0.6, 3.2, -0.8, 1.8, 0.9);
      for (let j = 0; j < 4; j++) person(`q${j}`, VEC(j + 1), -2.4 + j * 0.8, 0, 0.4, { mode: "stand", expr: "stern", facing: -1 }, 10 + j, true, 1.0);
      person("pim", PIMPIN, 1.2, 0, 0.9, { mode: "stand", expr: f > W.disfruta - 6 ? "laugh" : "smile", facing: -1, wave: f > W.disfruta - 6 ? 0.9 : undefined }, 1, true, PIMS);
    }
    if (id === S.g3) {
      person("pim", PIMPIN, -0.8, 0, 0.6, { mode: "sit", expr: "smile", facing: 1 }, 1, true, PIMS);
      fx("rod", 512, 512, rodDraw, 0.2, 1.3, 0.7, 1.2, 1.2);
      fx("wa", 1024, 256, waterDraw, 0, 0.25, 1.6, 4.4, 1.1);
      if (f > W.peces - 10) { fx("fi", 256, 256, fishDraw, 0.6, 0.55, 1.7, 0.5, 0.5); fx(`zz|${k % 4}`, 256, 256, zDraw, 0.9 + (k % 4) * 0.03, 0.9 + (k % 4) * 0.05, 1.7, 0.3, 0.3); }
    }
    if (id === S.prob) { statue(0.2, 0.4, f > W.palomas ? 10 : 0); if (f > W.mueva - 20) person("v", VEC(2), -1.6, 0, 1.4, { mode: "stand", expr: "nervous", facing: 1 }, 10, true, 1.0); }
    if (id === S.tries) {
      if (f < W.pita - 10) {
        const gone = f > W.escoba + 4 && f < W.doble - 4;
        statue(0.6, 0.0, gone ? 0 : f > W.doble - 4 ? 12 : 8);
        if (gone) for (let j = 0; j < 4; j++) pg(`f${j}`, 0.4 + j * 0.4, 0.2, 2.4 + (f - W.escoba) * 0.04 + j * 0.2, j);
        person("ba", BARRENDERO, -1.0, 0, 1.2, { mode: "stand", expr: f > W.doble ? "shock" : "stern", facing: 1, wave: 0.9 }, 5, true, 1.0);
        fx("br", 256, 512, broomDraw, -0.7 + Math.sin(t * 9) * 0.1, 1.1, 1.3, 0.5, 1.0);
      } else if (f < W.espantapajaros - 10) {
        statue(0.6, 0.0, 8);
        person("gu", GUARDIA, -1.0, 0, 1.2, { mode: "stand", expr: f > W.pitan ? "shock" : "shout", facing: 1 }, 6, true, 1.0);
        fx("pr", 512, 256, bubbleDraw("¡PRIIIT!"), -1.0, 2.5, 1.2, 2.25, 1.12);
        if (f > W.pitan - 4) fx("pr2", 512, 256, bubbleDraw("¡PRIIIT!", "#ffd23f"), 1.0, 2.9, 0.2, 2.25, 1.12);
      } else {
        fx("sc", 256, 512, scareDraw, 0.5, 1.2, 0.8, 1.0, 2.0);
        person("al", ALCALDESA, -1.0, 0, 1.2, { mode: "stand", expr: f > W.cabeza ? "shock" : "grin", facing: 1 }, 3, true, 1.0);
        if (f > W.cabeza - 8) for (let j = 0; j < 3; j++) pg(`h${j}`, 0.3 + j * 0.22, 0.9, 2.05 + (j === 1 ? 0.25 : 0), j, j ? 1 : -1);
      }
    }
    if (id === S.fix) {
      const walk = smooth((f - W.fila + 30) / 70);
      if (walk <= 0) {
        fx("bench", 512, 256, benchDraw, -0.4, 0.5, 1.0, 1.6, 0.8);
        person("pim", PIMPIN, -0.4, 0.05, 1.2, { mode: "sit", expr: f > W.espera - 4 ? "smile_closed" : "smile", facing: 0 }, 1, true, PIMS);
        if (f > W.migas - 6) fx("bag", 256, 256, bagDraw, 0.2, 0.9, 1.4, 0.4, 0.4);
        statue(1.6, -0.6, 8);
        if (f > W.espera + 10) for (let j = 0; j < 3; j++) pg(`g${j}`, 0.5 + j * 0.4, 1.6, 0, j, -1);
      } else {
        const px = -0.4 - walk * 4;
        statue(1.6, -0.6, Math.max(0, 8 - Math.round(walk * 12)), f > W.respira - 6);
        if (f > W.respira - 6) fx("ah", 512, 256, bubbleDraw("¡AAAH!"), 1.5, 3.0, -0.6, 2.03, 1.02);
        person("pim", PIMPIN, px, 0, 1.2, { mode: "march", phase: t * 6, expr: "laugh", facing: -1 }, 1, true, PIMS);
        for (let j = 0; j < 6; j++) pg(`w${j}`, px + 0.7 + j * 0.45, 1.3, 0, j, -1);
      }
    }
    if (id === S.end) { statue(0.3, 0.2, 0, true); person("pim", PIMPIN, -1.0, 0, 1.4, { mode: "stand", expr: "smile", facing: 1 }, 1, true, PIMS); }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
