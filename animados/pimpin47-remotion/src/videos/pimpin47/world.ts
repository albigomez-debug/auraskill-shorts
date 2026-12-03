// Pimpín 47 · "Educado": someone says thanks and the lamp post blushes; Pimpín greets the broom, apologises to the door, says bless-you to himself; the angry baker shuts the bakery; banging, shouting, a medal all get a bucket of water; Pimpín knocks softly, says please and thanks, and the baker opens in tears.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, medalDraw, tearDraw } from "./props";
import { villazanca, PIMPIN, VEC, ALCALDESA, HOGAZA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const lampDraw = (red: boolean) => (p: Pen) => { p.band([[128, 980], [128, 120]], "#3a3a42", 22, 5); p.poly([[70, 40], [186, 40], [206, 140], [50, 140]], red ? "#ff6a6a" : "#f2e8a8", 8); p.band([[60, 140], [196, 140]], "#3a3a42", 14, 4); if (red) { p.ell(96, 100, 16, 10, "#c8202a", 0); p.ell(160, 100, 16, 10, "#c8202a", 0); } };
const broomDraw = (p: Pen) => { p.band([[60, 20], [200, 380]], "#a8703a", 14, 4); p.poly([[170, 360], [250, 340], [256, 480], [190, 500]], "#e8c86a", 5); };
const doorDraw = (open: number, sign = "") => (p: Pen) => { p.poly([[10, 10], [502, 10], [502, 1014], [10, 1014]], "#5a3a2a", 10); p.poly([[30, 30], [482 - 400 * open, 30], [482 - 400 * open, 1000], [30, 1000]], "#a8703a", 8); if (open < 0.5) p.ell(420, 520, 24, 24, "#f2c84a", 5); if (sign && open < 0.5) { p.poly([[100, 300], [412, 300], [412, 440], [100, 440]], "#f4f1ea", 6); p.g.fillStyle = "#c8202a"; p.g.font = "bold 70px Arial"; p.g.textAlign = "center"; p.g.fillText(sign, 256, 395); } };
const bucketDraw = (tip: number) => (p: Pen) => { p.g.save(); p.g.translate(128, 128); p.g.rotate(tip * 2.4); p.g.translate(-128, -128); p.poly([[60, 60], [196, 60], [180, 220], [76, 220]], "#8a9aa8", 7); p.g.restore(); };
const splashDraw = (p: Pen) => { for (let j = 0; j < 14; j++) p.poly([[40 + j * 32, 20 + (j % 3) * 60], [54 + j * 32, 60 + (j % 3) * 60], [40 + j * 32, 84 + (j % 3) * 60], [26 + j * 32, 60 + (j % 3) * 60]], "#6ab4e8", 3); p.ell(256, 440, 220, 50, "#6ab4e8", 5); };
const breadDraw = (p: Pen) => { p.ell(128, 128, 110, 60, "#d8903a", 7); for (let j = 0; j < 3; j++) p.line([[70 + j * 50, 100], [90 + j * 50, 150]], "#a8602a", 6, false); };
const CARTERO = { ...VEC(3), hat: "cap", cap: "#3a5ab8" } as any;
const GUARDIA = { ...VEC(0), jacket: "#2a3a6a", pants: "#2a3a6a", hat: "cap", cap: "#2a3a6a" } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx } = a;
    const k = Math.floor(t * 6) % 8;
    const bakery = (open: number, sign = "") => { fx("pn", 1024, 512, signDraw(["PANADERÍA"]), 0.6, 3.5, -0.4, 2.6, 1.3); fx(`dr|${Math.round(open * 4)}|${sign}`, 512, 1024, doorDraw(Math.round(open * 4) / 4, sign), 0.6, 1.2, -0.3, 1.2, 2.4); };
    const wet = (T: number, x: number, z: number) => { const d = f - T; if (d > -24 && d < 0) fx(`bk|${Math.round((d + 24) / 8)}`, 256, 256, bucketDraw(Math.round((d + 24) / 8) / 3), x, 3.2, z, 0.6, 0.6); if (d >= 0 && d < 40) fx("spl", 512, 512, splashDraw, x, 1.4, z + 0.1, 1.2, 1.2); };
    if (id === S.hook) {
      const red = f > W.colorada - 6;
      fx(`lp|${red ? 1 : 0}`, 256, 1024, lampDraw(red), 0.9, 1.6, 0.6, 0.8, 3.2);
      person("pim", PIMPIN, -0.4, 0, 1.4, { mode: "stand", expr: "laugh", facing: 1, wave: 0.9 }, 1, true, PIMS);
      if (f > W.gracias - 8) fx("gr", 512, 256, bubbleDraw("¡GRACIAS!"), -0.4, 2.5, 1.4, 1.8, 0.9);
    }
    if (id === S.premise) { for (let j = 0; j < 4; j++) person(`m${j}`, VEC(j + 1), -2.4 + j * 1.3, 0, 0.4, { mode: "stand", expr: "stern", facing: 0 }, 10 + j, true, 1.0); person("pim", PIMPIN, 0.6, 0, 2.2, { mode: "stand", expr: "smile_closed", facing: 0, tilt: f > W.menos - 6 ? 0.25 : 0 }, 1, true, PIMS); }
    if (id === S.g1) {
      fx("br", 256, 512, broomDraw, 0.8, 0.9, 1.0, 0.6, 1.2);
      person("pim", PIMPIN, -0.4, 0, 1.4, { mode: "stand", expr: "laugh", facing: 1, wave: 0.9 }, 1, true, PIMS);
      fx("bd", 512, 256, bubbleDraw("¡BUENOS DÍAS!"), -0.2, 2.5, 1.4, 1.95, 0.98);
    }
    if (id === S.g2) {
      const shut = smooth((f - W.puerta + 20) / 10);
      fx(`dr|${Math.round((1 - shut) * 4)}`, 512, 1024, doorDraw(Math.round((1 - shut) * 4) / 4), 0.7, 1.2, 0.2, 1.2, 2.4);
      person("pim", PIMPIN, -0.6, 0, 1.4, { mode: "stand", expr: f > W.perdon - 4 ? "nervous" : "grin", facing: 1 }, 1, true, PIMS);
      if (f > W.perdon - 6) fx("pd", 512, 256, bubbleDraw("¡PERDÓN!"), -0.6, 2.5, 1.4, 1.65, 0.83);
    }
    if (id === S.g3) {
      person("pim", PIMPIN, 0, 0, 1.4, { mode: "stand", expr: f > W.estornuda - 4 && f < W.salud - 6 ? "shout" : "grin", facing: 0, tilt: f > W.estornuda - 4 && f < W.estornuda + 8 ? -0.2 : 0 }, 1, true, PIMS);
      if (f > W.estornuda - 4 && f < W.salud - 6) fx("ach", 512, 256, bubbleDraw("¡ACHÍS!", "#ffd23f"), -0.5, 2.5, 1.4, 1.65, 0.83);
      if (f > W.salud - 6) fx("sal", 512, 256, bubbleDraw("¡SALUD!"), 0.5, 2.5, 1.4, 1.65, 0.83);
    }
    if (id === S.prob) {
      const shut = f > W.cierra - 4;
      bakery(shut ? 0 : 1, shut ? "CERRADO" : "");
      if (!shut) person("bk", HOGAZA, 0.6, 0, 0.2, { mode: "stand", expr: "stern", facing: 0 }, 3, true, 1.0);
      if (f > W.pan - 30) for (let j = 0; j < 3; j++) person(`v${j}`, VEC(j + 1), -1.6 + j * 1.6, 0, 1.8, { mode: "stand", expr: "pained", facing: 0 }, 10 + j, true, 1.0);
    }
    if (id === S.tries) {
      bakery(0, "CERRADO");
      if (f < W.grita - 10) { person("ca", CARTERO, 0.2, 0, 0.8, { mode: "stand", expr: f > W.cubo ? "shock" : "shout", facing: 0, wave: 0.95 }, 5, true, 1.0); if (f < W.cubo - 4) fx("pum", 512, 256, bubbleDraw("¡PUM PUM!"), -0.6, 2.4, 0.8, 1.5, 0.75); wet(W.cubo, 0.2, 0.8); }
      else if (f < W.medalla - 10) { person("gu", GUARDIA, 0.2, 0, 0.8, { mode: "stand", expr: f > W.otro ? "shock" : "shout", facing: 0 }, 6, true, 1.0); if (f < W.otro - 4) fx("ab", 512, 256, bubbleDraw("¡ABRA!"), -0.6, 2.4, 0.8, 1.35, 0.68); wet(W.otro, 0.2, 0.8); }
      else { person("al", ALCALDESA, 0.2, 0, 0.8, { mode: "stand", expr: f > W.tercero ? "shock" : "grin", facing: 0, wave: f < W.tercero ? 0.9 : undefined }, 3, true, 1.0); if (f < W.tercero) fx("md", 256, 256, medalDraw("1"), -0.3, 1.6, 1.0, 0.45, 0.45); wet(W.tercero, 0.2, 0.8); }
    }
    if (id === S.fix) {
      const open = smooth((f - W.abre + 6) / 14);
      bakery(open, open < 0.5 ? "CERRADO" : "");
      person("pim", PIMPIN, -0.6, 0, 1.0, { mode: "stand", expr: f > W.abre ? "laugh" : "smile", facing: 1, wave: (f > W.toc - 4 && f < W.toc + 20) ? 0.95 : undefined }, 1, true, PIMS);
      if (f > W.toc - 4 && f < W.espera - 4) fx("toc", 512, 256, bubbleDraw("toc, toc"), 0.0, 2.4, 0.9, 1.35, 0.68);
      if (f > W.dice - 4 && f < W.abre + 10) fx("pf", 512, 256, bubbleDraw("¡POR FAVOR!"), -0.6, 2.5, 1.0, 1.8, 0.9);
      if (open > 0.6) { person("bk", HOGAZA, 0.7, 0, 0.2, { mode: "stand", expr: "relief_open", facing: -1 }, 3, true, 1.0); fx(`te|${k % 2}`, 256, 256, tearDraw, 0.95, 1.45 + (k % 2) * -0.1, 0.4, 0.16, 0.16); }
      if (f > W.gratis - 30) { fx("gt", 1024, 512, signDraw(["PAN GRATIS"], "#f2c84a", "#c8202a"), 0.6, 3.5, -0.3, 2.6, 1.3); for (let j = 0; j < 3; j++) fx(`b${j}`, 256, 256, breadDraw, 0.0 + j * 0.45, 0.25, 1.6, 0.4, 0.4); }
    }
    if (id === S.end) {
      fx("gt", 1024, 512, signDraw(["PAN GRATIS"], "#f2c84a", "#c8202a"), 0.4, 3.4, -0.6, 2.6, 1.3);
      person("bk", HOGAZA, 0.6, 0, -0.2, { mode: "stand", expr: "laugh", facing: 0 }, 3, true, 1.0);
      for (let j = 0; j < 3; j++) { person(`v${j}`, VEC(j + 1), -2.0 + j * 1.0, 0, 1.0, { mode: "stand", expr: "laugh", facing: 0, wave: 0.9 }, 10 + j, true, 1.0); fx(`b${j}`, 256, 256, breadDraw, -1.8 + j * 1.0, 1.4, 1.2, 0.35, 0.35); }
      person("pim", PIMPIN, 1.6, 0, 1.6, { mode: "stand", expr: "smile_closed", facing: 0 }, 1, true, PIMS);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
