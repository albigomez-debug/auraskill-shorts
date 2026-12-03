// Pimpín 48 · "Ahorrador": someone spends a coin before picking it up; Pimpín saves even chocolate coins, his piggy bank outweighs the mill donkey, the bank borrows from him; no money for the fireworks; hat, raffle, the mayor's piggy bank (a moth) fail; Pimpín rolls his piggy bank in and pays for a thousand rockets.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, coinDraw } from "./props";
import { burstDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA, ESTIRADO } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const piggyDraw = (cracked: boolean) => (p: Pen) => { p.ell(256, 270, 200, 150, "#f4a3b8", 9); p.ell(440, 260, 50, 44, "#e88aa2", 7); p.ell(430, 250, 8, 10, "#1a1a1e", 0); p.ell(452, 250, 8, 10, "#1a1a1e", 0); p.ell(380, 190, 12, 14, "#1a1a1e", 0); p.poly([[300, 120], [330, 80], [350, 125]], "#e88aa2", 6); for (const x of [140, 220, 300, 370]) p.band([[x, 400], [x, 470]], "#e88aa2", 40, 6); p.band([[200, 122], [290, 122]], "#3a2a2a", 14, 3); if (cracked) p.line([[180, 150], [230, 230], [200, 300], [260, 380]], "#3a2a2a", 8, false); };
const chocDraw = (p: Pen) => { p.ell(128, 128, 100, 100, "#8a5a2a", 8); p.ell(128, 128, 78, 78, null, 4); };
const mothDraw = (k: number) => (p: Pen) => { const w = k ? 70 : 40; p.ell(128 - w * 0.9, 120, w, 60, "#c8b8a0", 5); p.ell(128 + w * 0.9, 120, w, 60, "#c8b8a0", 5); p.ell(128, 130, 22, 56, "#8a7a6a", 5); p.ell(118, 86, 5, 6, "#1a1a1e", 0); p.ell(138, 86, 5, 6, "#1a1a1e", 0); };
const hatDraw = (p: Pen) => { p.ell(128, 200, 120, 30, "#3a3a42", 6); p.poly([[50, 200], [70, 60], [186, 60], [206, 200]], "#3a3a42", 6); };
const buttonDraw = (p: Pen) => { p.ell(64, 64, 50, 50, "#c84a3a", 6); for (const [x, y] of [[50, 50], [78, 50], [50, 78], [78, 78]]) p.ell(x, y, 7, 7, "#1a1a1e", 0); };
const rocketDraw = (p: Pen) => { p.poly([[128, 10], [160, 60], [160, 200], [96, 200], [96, 60]], "#e2453c", 6); p.poly([[110, 200], [146, 200], [128, 250]], "#ffc83a", 4); };
const ALGUACIL = { ...VEC(4), hat: "cap", cap: "#3a3a42" } as any;
const TENDERO = { ...VEC(2), jacket: "#3a8a6a", hat: "hair" } as any;
const BURSTC = ["#ffd23f", "#ff6a8a", "#6ad4ff", "#8ae86a", "#c88aff"];

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx } = a;
    const k = Math.floor(t * 6) % 8;
    const fireworks = (T: number, z = -2) => { for (let j = 0; j < 5; j++) { const s = T + j * 14, d = ((f - s) % 70 + 70) % 70; if (f < s) continue; const x = -2.4 + ((j * 1.3) % 4.8); if (d < 14) fx(`rk${j}`, 256, 256, rocketDraw, x, 1.5 + d * 0.18, z, 0.35, 0.35); else if (d < 40) { const r = Math.round(Math.min(1, (d - 14) / 10) * 4) / 4; fx(`fw${j}|${r}`, 256, 256, burstDraw(BURSTC[j]), x, 4.2 + (j % 2) * 0.5, z, 0.6 + r * 1.4, 0.6 + r * 1.4); } } };
    if (id === S.hook) {
      const spent = f > W.agacharse - 20;
      person("v0", VEC(2), -0.2, 0, 1.0, { mode: "stand", expr: spent ? "shock" : "grin", facing: 0, wave: spent ? undefined : 0.9 }, 10, true, 1.0);
      if (!spent) fx("co", 256, 256, coinDraw("1"), 0.5, 0.2, 1.2, 0.45, 0.45);
      else fx("gs", 512, 256, bubbleDraw("¿YA?", "#ffd23f"), -0.2, 2.4, 1.0, 1.2, 0.6);
      person("pim", PIMPIN, 1.3, 0, 1.6, { mode: "stand", expr: spent ? "laugh" : "smile", facing: -1 }, 1, true, PIMS);
    }
    if (id === S.premise) { for (let j = 0; j < 4; j++) person(`m${j}`, VEC(j + 1), -2.4 + j * 1.3, 0, 0.4, { mode: "stand", expr: "pained", facing: 0 }, 10 + j, true, 1.0); person("pim", PIMPIN, 0.2, 0, 2.2, { mode: "stand", expr: "grin", facing: 0 }, 1, true, PIMS); fx("pg", 512, 512, piggyDraw(false), 1.0, 0.45, 2.3, 0.8, 0.8); }
    if (id === S.g1) {
      person("pim", PIMPIN, -0.6, 0, 1.2, { mode: "stand", expr: "grin", facing: 1, wave: 0.95 }, 1, true, PIMS);
      fx("pg", 512, 512, piggyDraw(false), 0.6, 0.55, 1.3, 1.0, 1.0);
      const d = (f - W.chocolate + 20) % 20; fx("ch", 256, 256, chocDraw, 0.5, 1.6 - Math.max(0, d) * 0.03, 1.3, 0.25, 0.25);
    }
    if (id === S.g2) {
      const pushed = smooth((f - W.burro + 30) / 40);
      fx("pg", 512, 512, piggyDraw(false), 0.6, 0.95, 1.0, 1.9, 1.9);
      person("pim", PIMPIN, -1.0, 0, 1.2, { mode: "stand", expr: "pained", facing: 1, wave: 0.95, tilt: 0.2 }, 1, true, PIMS);
      if (pushed > 0) fx("uf", 512, 256, bubbleDraw("¡UF!"), -1.0, 2.5, 1.2, 1.2, 0.6);
    }
    if (id === S.g3) {
      fx("bn", 1024, 512, signDraw(["BANCO"], "#2a4a8a", "#f2e2b8"), 0.4, 3.5, -0.6, 2.4, 1.2);
      person("bq", ESTIRADO, 0.8, 0, 0.6, { mode: "stand", expr: "nervous", facing: -1, tilt: 0.25 }, 3, true, 1.0);
      if (f > W.banco + 10) fx("pr", 512, 256, bubbleDraw("¿ME PRESTAS?"), 1.0, 2.5, 0.6, 1.95, 0.98);
      person("pim", PIMPIN, -0.6, 0, 1.4, { mode: "stand", expr: "grin", facing: 1 }, 1, true, PIMS);
      fx("pg", 512, 512, piggyDraw(false), -1.3, 0.35, 1.5, 0.6, 0.6);
    }
    if (id === S.prob) {
      fx("fw", 1024, 512, signDraw(["FUEGOS", "0 €"], "#f2e2b8", "#c8202a"), 0.4, 3.3, -0.6, 2.0, 1.0);
      person("al", ALCALDESA, -0.4, 0, 1.0, { mode: "stand", expr: f > W.fuegos ? "pained" : "smile", facing: 0 }, 3, true, 1.0);
      for (let j = 0; j < 2; j++) person(`v${j}`, VEC(j + 1), 0.9 + j * 1.0, 0, 1.4, { mode: "stand", expr: f > W.fuegos ? "nervous" : "grin", facing: -1 }, 10 + j, true, 1.0);
    }
    if (id === S.tries) {
      if (f < W.rifa - 10) {
        person("ag", ALGUACIL, -0.4, 0, 0.9, { mode: "stand", expr: f > W.botones ? "dazed" : "grin", facing: 0, wave: 0.95 }, 5, true, 1.0);
        fx("hat", 256, 256, hatDraw, 0.2, 1.5, 1.1, 0.8, 0.8);
        if (f > W.botones - 10) for (let j = 0; j < 3; j++) { const d = Math.min(1, (f - W.botones + 10 - j * 5) / 10); if (d > 0) fx(`bt${j}`, 128, 128, buttonDraw, 0.05 + j * 0.15, 2.5 - d * 0.9, 1.15, 0.22, 0.22); }
      } else if (f < W.rompe - 10) {
        person("te", TENDERO, 0, 0, 0.9, { mode: "stand", expr: f > W.mismo ? "laugh" : "grin", facing: 0, wave: 0.9 }, 6, true, 1.0);
        fx("rf", 1024, 512, signDraw(["RIFA"], "#f2c84a", "#c8202a"), 0, 3.3, -0.4, 1.8, 0.9);
        if (f > W.mismo - 6) fx("mt", 512, 256, bubbleDraw("¡ME TOCA!", "#ffd23f"), 0.5, 2.5, 0.9, 1.65, 0.83);
      } else {
        const br = f > W.rompe - 2;
        person("al", ALCALDESA, -0.6, 0, 1.0, { mode: "stand", expr: f > W.polilla ? "shock" : "grin", facing: 1 }, 3, true, 1.0);
        fx(`ap|${br ? 1 : 0}`, 512, 512, piggyDraw(br), 0.5, 0.5, 1.2, 0.8, 0.8);
        if (f > W.polilla - 6) fx(`mo|${k % 2}`, 256, 256, mothDraw(k % 2), 0.6, 1.3 + Math.min(1, (f - W.polilla) / 30) * 0.8, 1.3, 0.4, 0.4);
      }
    }
    if (id === S.fix) {
      const roll = smooth((f - W.rodando + 30) / 30);
      fx("pg", 512, 512, piggyDraw(f > W.abre - 2), -3 + roll * 3.4, 0.95, 0.9, 1.9, 1.9);
      person("pim", PIMPIN, -4 + roll * 3.0, 0, 1.6, { mode: roll < 1 ? "march" : "stand", phase: t * 8, expr: f > W.abre ? "laugh" : "grin", facing: roll < 1 ? 1 : 0, wave: 0.95 }, 1, true, PIMS);
      if (f > W.toc - 4 && f < W.toc + 14) fx("tc", 512, 256, bubbleDraw("¡TOC!", "#ffd23f"), 0.8, 2.6, 0.9, 1.2, 0.6);
      if (f > W.monedas - 8) for (let j = 0; j < 10; j++) { const d = Math.min(1, (f - W.monedas + 8) / 20); fx(`c${j}`, 256, 256, coinDraw("1"), 0.4 + Math.cos(j) * d * 1.4, 1.2 + Math.sin(j * 1.7) * d * 0.9 + d * 0.6, 1.2, 0.22, 0.22); }
      if (f > W.cohetes - 10) fireworks(W.cohetes - 10);
      if (f > W.colores - 6) for (let j = 0; j < 3; j++) person(`v${j}`, VEC(j + 1), 1.6 + j * 0.8, 0, 0.4, { mode: "stand", expr: "laugh", facing: -1, wave: 0.9 }, 10 + j, true, 1.0);
      if (f > W.polilla2 - 6) fx(`mo|${k % 2}`, 256, 256, mothDraw(k % 2), -1.0, 2.4, 1.6, 0.6, 0.6);
    }
    if (id === S.end) {
      fireworks(0);
      person("pim", PIMPIN, -0.4, 0, 1.6, { mode: "stand", expr: "laugh", facing: 0, wave: 0.9 }, 1, true, PIMS);
      fx(`mo|${k % 2}`, 256, 256, mothDraw(k % 2), 0.5, 2.3, 1.6, 0.6, 0.6);
      fx("pg", 512, 512, piggyDraw(true), 1.2, 0.45, 1.6, 0.8, 0.8);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
