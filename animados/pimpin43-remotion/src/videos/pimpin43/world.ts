// Pimpín 43 · "Oído fino": a dropped pin heard in the next town; hears the baker think, the wheat grow, the mayor's secret; the mayor's cat vanishes; Pimpín listens and finds it in a barrel with three kittens.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, barrelDraw } from "./props";
import { dogDraw, catDraw, meatDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA, HOGAZA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const pinDraw = (p: Pen) => { p.band([[40, 216], [216, 40]], "#c8c8d0", 10, 4); p.ell(216, 40, 22, 22, "#e2453c", 5); };
const wheatDraw = (h: number) => (p: Pen) => { for (let j = 0; j < 6; j++) { const x = 40 + j * 36, top = 250 - h * 210; p.band([[x, 256], [x, top]], "#c8a84a", 7, 3); p.ell(x, top, 12, 26, "#e8c45a", 4); } };
const fishDraw = (p: Pen) => { p.poly([[30, 128], [120, 80], [200, 128], [120, 176]], "#9aa8b8", 6); p.poly([[200, 128], [240, 90], [240, 166]], "#9aa8b8", 6); p.ell(80, 120, 8, 8, "#1a1a1e", 0); };
const CARTERO = { ...VEC(3), hat: "cap", cap: "#3a5ab8" } as any;
const GUARDIA = { ...VEC(0), jacket: "#2a3a6a", pants: "#2a3a6a", hat: "cap", cap: "#2a3a6a" } as any;
const GRANJERO = { ...VEC(5), hat: "cap", cap: "#c8a84a" } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx, card } = a;
    const k = Math.floor(t * 6) % 8;
    const deaf = (n: number, z: number, show: boolean) => { for (let j = 0; j < n; j++) { person(`d${j}`, VEC(j + 1), -2.2 + j * 1.1, 0, z, { mode: "stand", expr: show ? "dazed" : "neutral", facing: 0 }, 10 + j, true, 1.0); if (show) fx(`q${j}`, 512, 256, bubbleDraw("¿QUÉ?"), -2.2 + j * 1.1, 2.3 + (j % 2) * 0.25, z, 1.05, 0.52); } };
    if (id === S.hook || id === S.end) {
      const T = id === S.hook ? W.alfiler : 1e9;
      person("pim", PIMPIN, 0.2, 0, 1.6, { mode: "stand", expr: id === S.end ? "grin" : f > W.alfiler ? "shock" : "smile", facing: 0 }, 1, true, PIMS);
      if (id === S.hook) {
        person("v0", VEC(2), -1.4, 0, 0.6, { mode: "stand", expr: f > T ? "nervous" : "neutral", facing: 1 }, 10, true, 1.0);
        const fall = smooth((f - T + 14) / 12);
        fx("pin", 256, 256, pinDraw, -1.0, 1.2 - fall * 1.0, 1.0, 0.45, 0.45);
        if (f > T - 2 && f < T + 30) fx("clin", 512, 256, bubbleDraw("¡CLIN!", "#ffd23f"), -1.0, 2.5, 0.8, 1.5, 0.75);
        if (f > W.lado - 4) for (let j = 0; j < 3; j++) person(`far${j}`, VEC(j + 3), 3 + j * 1.6, 0, -6, { mode: "stand", expr: "shock", facing: 0, wave: 0.9 }, 12 + j, true, 1.0);
      } else deaf(3, 0.4, true);
    }
    if (id === S.premise) { deaf(5, 0.6, f > W.menos - 30); person("pim", PIMPIN, 0.3, 0, 2.4, { mode: "stand", expr: "grin", facing: 0 }, 1, true, PIMS); }
    if (id === S.g1) {
      fx("pan", 1024, 512, signDraw(["PANADERÍA"]), 0.5, 3.4, -0.8, 2.6, 1.3);
      person("bk", HOGAZA, 0.9, 0, 0.2, { mode: "stand", expr: "neutral", facing: 0 }, 3, true, 1.0);
      fx("th", 512, 256, bubbleDraw("..."), 1.3, 2.4, 0.2, 1.2, 0.6);
      person("pim", PIMPIN, -0.9, 0, 1.0, { mode: "stand", expr: "grin", facing: 1, wave: f > W.panadero + 20 ? 0.9 : undefined }, 1, true, PIMS);
      if (f > W.panadero + 20) fx("int", 512, 256, bubbleDraw("¡DE PUEBLO!"), -1.0, 2.5, 1.0, 1.8, 0.9);
    }
    if (id === S.g2) {
      const h = Math.round((0.3 + 0.7 * smooth((f - W.trigo + 20) / 50)) * 10) / 10;
      fx(`wh|${h}`, 256, 256, wheatDraw(h), 0.3, 0.5, 0.8, 1.6, 1.0);
      person("pim", PIMPIN, -1.0, 0, 1.4, { mode: "stand", expr: "grin", facing: 1, wave: f > W.granjero - 4 ? 0.9 : undefined }, 1, true, PIMS);
      person("gr", GRANJERO, 1.4, 0, 0.8, { mode: "stand", expr: f > W.granjero ? "shock" : "neutral", facing: -1 }, 4, true, 1.0);
      if (f > W.granjero - 4) fx("ya", 512, 256, bubbleDraw("¡YA CRECE!"), -0.5, 2.5, 1.4, 1.8, 0.9);
    }
    if (id === S.g3) {
      person("al", ALCALDESA, -0.6, 0, 0.8, { mode: "stand", expr: "whistle", facing: 1 }, 3, true, 1.0);
      person("v1", VEC(1), 0.3, 0, 0.8, { mode: "stand", expr: "nervous", facing: -1 }, 10, true, 1.0);
      fx("ss", 512, 256, bubbleDraw("psss...", "#ffffff"), -0.2, 2.4, 0.8, 1.2, 0.6);
      if (f > W.sabe - 30) { person("pim", PIMPIN, 1.6, 0, 1.6, { mode: "stand", expr: "grin", facing: -1, wave: 0.9 }, 1, true, PIMS); fx("ok", 512, 256, bubbleDraw("¡YA LO SÉ!", "#ffd23f"), 1.7, 2.4, 1.6, 1.8, 0.9); }
    }
    if (id === S.prob) {
      person("al", ALCALDESA, -0.4, 0, 1.0, { mode: "stand", expr: f > W.desaparece ? "pained" : "smile", facing: 0 }, 3, true, 1.0);
      if (f < W.desaparece) card("cat", 0.4, 1.1, 0.4, catDraw(t * 3, "sit", false, "#e8a050"), 1, 0);
      else fx("q", 512, 256, bubbleDraw("¿MICHI?"), 0.4, 2.2, 1.0, 1.5, 0.75);
      if (f > W.encuentre - 30) for (let j = 0; j < 3; j++) person(`s${j}`, VEC(j + 2), -2.2 + j * 2.2, 0, -0.6, { mode: "march", phase: t * 6, expr: "nervous", facing: j === 1 ? 1 : -1 }, 11 + j, true, 1.0);
    }
    if (id === S.tries) {
      if (f < W.sardina - 10) {
        person("ca", CARTERO, -0.3, 0, 0.9, { mode: "stand", expr: "shout", facing: 0, wave: 0.9 }, 5, true, 1.0);
        fx("gr", 512, 256, bubbleDraw("¡MICHIII!"), -0.3, 2.5, 0.9, 1.8, 0.9);
        if (f > W.eco - 4) fx("eco", 512, 256, bubbleDraw("...chiii", "#e8e8f0"), 1.6, 3.2, -2.0, 1.35, 0.68);
      } else if (f < W.carteles - 10) {
        person("gu", GUARDIA, -0.9, 0, 0.9, { mode: "stand", expr: f > W.perro ? "shock" : "grin", facing: 1 }, 6, true, 1.0);
        if (f < W.perro + 6) fx("fi", 256, 256, fishDraw, 0.3, 0.12, 1.2, 0.5, 0.5);
        const go = smooth((f - W.perro + 24) / 20);
        card(`dog|${Math.floor(t * 6) % 2}`, 2.4 - go * 2.1, 1.1, 0.45, dogDraw(t * 6, go < 1 ? "walk" : "bite", "stubby"), -1, 0);
      } else {
        person("al", ALCALDESA, -0.6, 0, 0.9, { mode: "stand", expr: f > W.viento ? "shock" : "stern", facing: 1 }, 3, true, 1.0);
        const fly = smooth((f - W.viento + 6) / 24);
        fx("se", 1024, 512, signDraw(["SE BUSCA", "GATA"]), 0.6 + fly * 3, 1.7 + fly * 2.5, 0.8, 1.6 - fly * 0.4, 0.8 - fly * 0.2);
      }
    }
    if (id === S.fix) {
      const open = f > W.tapa - 2;
      fx(`bar|${open ? 1 : 0}`, 256, 384, barrelDraw(open), 1.0, 0.55, 0.9, 0.75, 1.1);
      person("pim", PIMPIN, -0.6, 0, 1.4, { mode: "stand", expr: f < W.sonrie - 4 ? "smile_closed" : f < W.gata - 4 ? "grin" : "laugh", facing: f > W.miau ? 1 : 0, wave: f > W.tapa - 6 ? 0.9 : undefined }, 1, true, PIMS);
      if (f > W.miau - 2 && f < W.tapa) fx("miau", 512, 256, bubbleDraw("miau", "#ffffff"), 1.3, 1.7, 1.0, 1.05, 0.52);
      if (f > W.gata - 6) card("cat", 1.0, 1.3, 0.4, catDraw(t * 3, "sit", false, "#e8a050"), -1, 0, 0.75);
      if (f > W.gatitos - 6) for (let j = 0; j < 3; j++) card(`kit${j}`, 0.55 + j * 0.45, 1.35, 0.2, catDraw(t * 3 + j, "sit", false, ["#e8a050", "#9a9aa2", "#f4f1ea"][j]), -1, 0, 0.62 + (j % 2) * 0.12);
      if (f > W.gatitos + 10) person("al", ALCALDESA, 2.6, 0, 0.2, { mode: "stand", expr: "laugh", facing: -1, wave: 0.9 }, 3, true, 1.0);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
    void k; void meatDraw;
  }
}
