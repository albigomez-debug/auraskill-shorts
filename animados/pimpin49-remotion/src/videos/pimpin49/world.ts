// Pimpín 49 · "Cordones" (narrador gritón): a man ties his shoes to each other; nobody can tie their laces except Pimpín; baker ties himself to the donkey, don Estirado trips even with velcro, the mayor uses glue; the big race vs the rival town, our runner's laces come undone; bow on the beard, tape on the mouth, lace tied to the ear; Pimpín ties a double bow, the runner flies, wins... and can't stop.
import { Pen } from "./toon";
import { Base, Api } from "./base";
import { ctaDraw, bubbleDraw, signDraw, textDraw } from "./props";
import { burstDraw } from "./beasts";
import { villazanca, PIMPIN, VEC, ALCALDESA, ESTIRADO, HOGAZA } from "./villa";
import { S, W, smooth } from "./story";

export const PIMS = 1.1;
const laceDraw = (col = "#f4f1ea") => (p: Pen) => { p.line([[10, 70], [90, 30], [170, 104], [256, 64], [340, 26], [420, 104], [502, 64]], col, 12); p.ell(256, 64, 26, 20, col, 5); };
const looseDraw = (k: number) => (p: Pen) => { const s = k ? 1 : -1; p.line([[20, 20], [60 + s * 20, 70], [40, 120], [90 + s * 20, 170], [70, 236]], "#f4f1ea", 12); p.line([[200, 20], [170 - s * 20, 80], [220, 140], [180 - s * 20, 236]], "#f4f1ea", 12); };
const bowDraw = (col = "#e2453c") => (p: Pen) => { p.ell(76, 64, 64, 42, col, 7); p.ell(180, 64, 64, 42, col, 7); p.ell(128, 64, 22, 22, col, 6); p.line([[118, 80], [90, 124]], col, 14); p.line([[138, 80], [166, 124]], col, 14); };
const earDraw = (p: Pen) => { p.line([[40, 500], [110, 400], [60, 300], [150, 200], [110, 110], [200, 30]], "#f4f1ea", 12); p.ell(200, 30, 20, 16, "#f4f1ea", 5); };
const tapeDraw = (p: Pen) => { p.poly([[10, 30], [246, 14], [250, 100], [14, 116]], "#e8dca0", 6); p.line([[40, 50], [220, 40]], "#f8f0c8", 6, false); };
const donkeyDraw = (p: Pen) => { p.ell(250, 150, 130, 70, "#8a8a92", 7); for (const x of [160, 200, 300, 340]) p.poly([[x, 190], [x + 22, 190], [x + 22, 290], [x, 290]], "#7a7a82", 5); p.poly([[360, 120], [420, 40], [470, 70], [470, 130], [390, 160]], "#8a8a92", 7); p.poly([[420, 40], [410, 0], [432, 34]], "#7a7a82", 4); p.poly([[440, 46], [446, 4], [460, 44]], "#7a7a82", 4); p.ell(448, 76, 7, 7, "#1a1010", 0); p.ell(468, 118, 14, 10, "#c8c8cc", 3); p.band([[122, 140], [96, 200]], "#5a5a62", 8, 0); };
const jarDraw = (p: Pen) => { p.poly([[60, 60], [196, 60], [210, 240], [46, 240]], "#f4f1ea", 7); p.poly([[70, 30], [186, 30], [186, 64], [70, 64]], "#c8202a", 6); p.poly([[62, 120], [194, 120], [196, 180], [60, 180]], "#3a8ac8", 4); p.g.fillStyle = "#fff"; p.g.font = "bold 40px 'Arial Black', Arial"; p.g.textAlign = "center"; p.g.fillText("PEGA", 128, 165); };
const speedDraw = (p: Pen) => { for (let j = 0; j < 5; j++) p.line([[20 + (j % 2) * 40, 30 + j * 46], [230, 30 + j * 46]], "#ffffff", 8, false); };
const CORREDOR = { ...VEC(1), jacket: "#f4f1ea", pants: "#c8202a", hat: "hair", hair: "#3a2a1a", moustache: "#3a2a1a", dress: undefined } as any;
const RIVAL = { ...VEC(3), jacket: "#3a5ab8", hat: "hair", dress: undefined } as any;
const ALGUACIL = { ...VEC(4), hat: "cap", cap: "#3a3a42" } as any;
const TENDERO = { ...VEC(2), jacket: "#3a8a6a", hat: "hair" } as any;
const SENOR = { ...VEC(0), dress: undefined } as any;

export class World extends Base {
  constructor() { super(); villazanca(this.root); }
  pose(a: Api) {
    const { f, t, id, person, fx } = a;
    const k = Math.floor(t * 6) % 2;
    const lace = (key: string, x: number, z: number, w = 0.7) => fx(key, 512, 128, laceDraw(), x, 0.12, z, w, w * 0.25);
    if (id === S.hook) {
      const trip = smooth((f - W.otro + 6) / 14);
      person("sr", SENOR, -0.2 + trip * 0.5, trip * 0.2, 1.0, { mode: trip > 0.2 ? "fall" : "stand", expr: trip > 0.2 ? "shock" : "grin", facing: 1, tilt: trip * 1.3 }, 10, trip < 0.2, 1.0);
      lace("lc", -0.2 + trip * 0.6, 1.1, 0.6);
      if (f > W.hombre - 4) fx("ph", 512, 256, bubbleDraw("¡PERO HOMBRE!", "#ffd23f"), 0.3, 2.6, 1.2, 1.7, 0.85);
      person("pim", PIMPIN, 1.4, 0, 1.6, { mode: "stand", expr: trip > 0.2 ? "shock" : "neutral", facing: -1 }, 1, true, PIMS);
    }
    if (id === S.premise) {
      for (let j = 0; j < 4; j++) { const d = smooth((f - 135 - j * 8) / 10); person(`m${j}`, VEC(j + 1), -2.4 + j * 1.3, d * 0.15, 0.4, { mode: d > 0.2 ? "fall" : "stand", expr: d > 0.2 ? "dazed" : "nervous", facing: 0, tilt: d * (j % 2 ? -1.2 : 1.2) }, 10 + j, d < 0.2, 1.0); fx(`lo${j}`, 256, 256, looseDraw(j % 2), -2.4 + j * 1.3, 0.25, 0.6, 0.5, 0.5); }
      person("pim", PIMPIN, 0.2, 0, 2.2, { mode: "stand", expr: f > W.menos ? "grin" : "smile", facing: 0, wave: f > W.menos ? 0.95 : undefined }, 1, true, PIMS);
      if (f > W.menos) fx("bw", 256, 128, bowDraw(), 0.2, 0.12, 2.4, 0.4, 0.2);
    }
    if (id === S.g1) {
      const pull = smooth((f - W.burro) / 20);
      fx("don", 512, 320, donkeyDraw, 1.2 + pull * 0.8, 0.75, 0.8, 1.7, 1.06);
      person("hg", HOGAZA, -0.6 + pull * 1.0, pull * 0.15, 1.0, { mode: pull > 0.2 ? "fall" : "stand", expr: pull > 0.2 ? "shock" : "grin", facing: 1, tilt: pull * 1.2 }, 4, pull < 0.2, 1.0);
      fx("rope", 512, 128, laceDraw("#c8a06a"), 0.0 + pull * 0.9, 0.3, 0.9, 1.0 + pull * 0.2, 0.25);
      if (f > W.nudo - 4 && f < W.burro) fx("nd", 512, 256, bubbleDraw("¡NUDO!"), -0.4, 2.6, 1.0, 1.2, 0.6);
    }
    if (id === S.g2) {
      const trip = smooth((f - W.tropieza) / 10);
      person("es", ESTIRADO, -0.2 + trip * 0.4, trip * 0.2, 1.0, { mode: trip > 0.2 ? "fall" : "stand", expr: trip > 0.2 ? "dazed" : "stern", facing: 1, tilt: trip * 1.35 }, 3, trip < 0.2, 1.0);
      fx("vc", 1024, 512, signDraw(["VELCRO"], "#f2e2b8", "#3a5ab8"), 0.2, 3.4, -0.4, 1.6, 0.8);
      if (f > W.velcro - 2 && f < W.tropieza) fx("rs", 512, 256, bubbleDraw("¡RIIIS!"), 0.6, 2.6, 1.0, 1.2, 0.6);
      if (f > W.igual - 4) fx("ig", 512, 200, textDraw("¡IGUAL!", "#ff4a3a", 110), 0.2, 2.8, 1.4, 1.6, 0.63);
    }
    if (id === S.g3) {
      const stuck = f > W.pega2 - 6;
      person("al", ALCALDESA, -0.2, 0, 1.0, { mode: "stand", expr: stuck ? "shock" : "grin", facing: 1, tilt: stuck ? Math.sin(t * 14) * 0.08 : 0 }, 3, true, 1.0);
      fx("jar", 256, 256, jarDraw, 0.55, 1.15, 1.2, 0.45, 0.45);
      if (stuck) fx("gl", 512, 128, laceDraw("#e8e0a0"), -0.2, 0.1, 1.15, 0.8, 0.2);
      if (f > W.senora - 6) fx("sn", 512, 256, bubbleDraw("¡SEÑORA!", "#ffd23f"), 0.3, 2.7, 1.2, 1.5, 0.75);
    }
    if (id === S.prob) {
      fx("cr", 1024, 512, signDraw(["GRAN", "CARRERA"], "#f2e2b8", "#c8202a"), 0.3, 3.5, -0.6, 2.0, 1.0);
      const un = f > W.desatan - 4;
      person("co", CORREDOR, -0.5, 0, 1.0, { mode: un ? "stand" : "march", phase: t * 6, expr: un ? "shock" : "grin", facing: 0, wave: un ? undefined : 0.9 }, 5, true, 1.0);
      person("rv", RIVAL, 0.9, 0, 0.6, { mode: "stand", expr: un ? "laugh" : "stern", facing: -1 }, 6, true, 1.0);
      if (un) fx(`ls|${k}`, 256, 256, looseDraw(k), -0.5, 0.25, 1.15, 0.55, 0.55);
    }
    if (id === S.tries) {
      const un = (x: number) => fx(`ls|${k}`, 256, 256, looseDraw(k), x, 0.25, 1.15, 0.55, 0.55);
      if (f < W.tendero - 6) {
        person("co", CORREDOR, 0.1, 0, 1.0, { mode: "stand", expr: f > W.barba ? "shock" : "nervous", facing: 0 }, 5, true, 1.0);
        person("ag", ALGUACIL, -1.0, 0, 1.0, { mode: "stand", expr: "grin", facing: 1, wave: 0.9 }, 7, true, 1.0);
        if (f > W.barba - 6) fx("bb", 256, 128, bowDraw(), 0.1, 1.2, 1.1, 0.26, 0.13);
        un(0.1);
      } else if (f < W.alcaldesa - 6) {
        person("co", CORREDOR, 0.1, 0, 1.0, { mode: "stand", expr: f > W.boca ? "dazed" : "nervous", facing: 0 }, 5, true, 1.0);
        person("te", TENDERO, -1.0, 0, 1.0, { mode: "stand", expr: "grin", facing: 1, wave: 0.9 }, 8, true, 1.0);
        if (f > W.boca - 6) fx("tp", 256, 128, tapeDraw, 0.1, 1.36, 1.1, 0.26, 0.12);
        if (f > W.boca + 4) fx("mm", 512, 256, bubbleDraw("¡MMMF!"), 0.7, 2.7, 1.0, 1.2, 0.6);
        un(0.1);
      } else {
        const no = f > W.no - 6;
        person("co", CORREDOR, 0.1, 0, 1.0, { mode: "stand", expr: "pained", facing: 0, tilt: f > W.oreja ? 0.35 : 0 }, 5, true, 1.0);
        person("al", ALCALDESA, -1.0, 0, 1.0, { mode: "stand", expr: no ? "nervous" : "grin", facing: 1, wave: 0.9 }, 3, true, 1.0);
        if (f > W.oreja - 6) fx("ear", 256, 512, earDraw, 0.22, 0.75, 1.1, 0.4, 0.8);
        if (no) fx("no", 512, 200, textDraw("¡A LA OREJA NO!", "#ff4a3a", 50), 0.0, 2.6, 1.4, 1.6, 0.63);
      }
    }
    if (id === S.fix) {
      const walk = smooth((f - W.llega + 20) / 24);
      const done = f > W.lazo - 4;
      const run = smooth((f - W.volando + 6) / 50);
      if (f < W.volando - 6) {
        person("co", CORREDOR, 0.3, 0, 0.8, { mode: "stand", expr: done ? "grin" : "pained", facing: 0 }, 5, true, 1.0);
        person("pim", PIMPIN, -3 + walk * 2.7, 0, 1.4, { mode: walk < 1 ? "march" : "stand", phase: t * 8, expr: f > W.zis ? "grin" : "smile", facing: walk < 1 ? 1 : 0, wave: done ? 0.95 : undefined }, 1, true, PIMS);
        if (f > W.zis - 3 && f < W.lazo) { const z = f > W.zas - 3; fx(`zz|${z ? 1 : 0}`, 512, 200, textDraw(z ? "¡ZAS!" : "¡ZIS!", "#ffd23f", 110), z ? 0.9 : -0.4, 1.0, 1.4, 1.2, 0.47); fx("st", 256, 256, burstDraw("#fff3b0"), 0.3, 0.3, 1.2, 0.5, 0.5); }
        if (done) { fx("bw", 256, 128, bowDraw(), 0.3, 0.14, 1.1, 0.5, 0.25); fx("dl", 512, 200, textDraw("¡DOBLE LAZO!", "#8ae86a", 62), 0.0, 2.6, 1.2, 1.6, 0.63); }
      } else {
        const x = -1.6 + run * 4.6 + Math.max(0, f - W.parar) * 0.06;
        person("co", CORREDOR, x, 0, 1.0, { mode: "march", phase: t * 14, expr: "laugh", facing: 1 }, 5, true, 1.0);
        fx("sp", 256, 256, speedDraw, x - 0.9, 1.2, 1.0, 0.8, 0.8);
        person("rv", RIVAL, -2.0 + run * 1.4, 0, 0.2, { mode: "march", phase: t * 9, expr: "shock", facing: 1 }, 6, true, 1.0);
        if (f > W.gana - 4 && f < W.parar - 10) fx("gn", 512, 200, textDraw("¡GANA!", "#ffd23f", 120), 0.6, 3.0, 1.0, 1.6, 0.63);
        if (f > W.parar - 2) { fx("sto", 512, 256, bubbleDraw("¡PARA, PARA!", "#ffd23f"), 0.2, 2.7, 1.2, 1.8, 0.9); person("pim", PIMPIN, -0.6, 0, 1.6, { mode: "stand", expr: "shock", facing: 1 }, 1, true, PIMS); }
      }
    }
    if (id === S.end) {
      for (let j = 0; j < 3; j++) { const d = smooth((f - 1015 - j * 9) / 10); const x = [-2.0, 1.4, 2.6][j]; person(`e${j}`, VEC(j + 2), x, d * 0.15, 0.3, { mode: d > 0.2 ? "fall" : "stand", expr: d > 0.2 ? "dazed" : "nervous", facing: 0, tilt: d * (j % 2 ? -1.2 : 1.2) }, 10 + j, d < 0.2, 1.0); fx(`le${j}`, 256, 256, looseDraw(j % 2), x, 0.25, 0.5, 0.5, 0.5); }
      person("pim", PIMPIN, 0.2, 0, 1.6, { mode: "stand", expr: "laugh", facing: 0, wave: 0.9 }, 1, true, PIMS);
      fx("bw", 256, 128, bowDraw(), 0.2, 0.12, 1.8, 0.4, 0.2);
      if (f > 1094 - 40) fx("pum", 256, 256, burstDraw("#ffd23f"), 3.0, 1.6, -1.0, 0.8, 0.8);
    }
    if (id === S.cta) { person("pim", PIMPIN, 0, 0, 1.0, { mode: "stand", expr: "smile", facing: 0, wave: 0.9 }, 1, true, PIMS); const pr = smooth((f - W.dale) / 10); fx(`cta|${Math.round(pr * 6)}`, 1024, 512, ctaDraw(pr), 0, 3.0, 0.5, 2.2, 1.1); }
  }
}
