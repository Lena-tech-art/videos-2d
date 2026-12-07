// Personajes planos del 3D (mismo toon.ts + parches + sombra.ts) dentro del motor 2D.
import { Pen, bodyFront, bodySide, conSello, EPOCA, SKINS, INK, Outfit } from "./toon";
import { SOMBRA } from "./sombra";
import { ROPA2D, extras } from "./ropa2d";
type P2 = [number, number];

const ROPA: Record<string, string> = { china: "chino", kimono: "kimono", samurai: "samurai", rey: "rey", romano: "romano", medieval: "medieval", vestido: "dama1800", campesino: "campesino", formal: "caballero1800" };
const CARA: Record<string, string> = { feliz: "feliz", sorpresa: "shock", serio: "serio", triste: "triste", enojado: "angry", picaro: "sly", asustado: "scared", preocupado: "preocupado", mareado: "dazed", dormido: "serio" };

function traje(c: any): Outfit {
  const nueva = ROPA2D[c.ropa];
  const o: any = nueva ? nueva(c.colorRopa || "") : conSello({ ...EPOCA[ROPA[c.ropa]], skin: SKINS[1] });
  if (!nueva && c.colorRopa) { o.jacket = c.colorRopa; if (o.dress) o.dress = c.colorRopa; }
  // barba y bigote: manda lo que diga el proyecto
  const barbaCol = c.colorBarba || (c.barba === "barbaLarga" ? "#d9d4cc" : "#4a3020");
  delete o.beard; delete o.beardStyle; delete o.moustache;
  if (c.barba && c.barba !== "ninguna") o.moustache = barbaCol;
  if (c.barba === "barba") { o.beard = barbaCol; o.beardStyle = "full"; }
  if (c.barba === "barbaLarga") { o.beard = barbaCol; o.beardStyle = "long"; }
  return extras(o, c);
}

function poses(pose: string, t: number) {
  const sw = Math.sin(t * 8);
  return (G: any) => {
    const { sh, hang, tcx, ta, chin, HH, u, torsoBot, sole } = G;
    const brazo = (s: number, e: P2, h: P2, front = false) => ({ pts: [sh(s), e, h] as [P2, P2, P2], front });
    const abajo = (s: number) => ({ pts: hang(s, 0), front: false });
    if (pose === "saluda") {
      const w = Math.sin(t * 8);
      return { arms: [abajo(-1), brazo(1, [tcx + ta + 40 * u + 3 * u * w, chin + 0.1 * HH], [tcx + ta + 54 * u + 10 * u * w, chin - 0.34 * HH])] };
    }
    if (pose === "celebra") {
      const m = (s: number) => brazo(s, [tcx + s * (ta + 36 * u), chin + 0.04 * HH], [tcx + s * (ta + 56 * u + 4 * u * sw), chin - 0.42 * HH]);
      return { arms: [m(-1), m(1)] };
    }
    if (pose === "señala") {
      const h: P2 = [tcx + ta + 66 * u, chin + 0.2 * HH];
      return { arms: [abajo(-1), brazo(1, [tcx + ta + 28 * u, chin + 0.36 * HH], h)],
        despues: (p: any, _a: any, mano: any) => { p.stroke([[h[0] + 4 * u, h[1] - 2 * u], [h[0] + 17 * u, h[1] - 5 * u]], 9.4 * u, INK); p.stroke([[h[0] + 4 * u, h[1] - 2 * u], [h[0] + 17 * u, h[1] - 5 * u]], 4.2 * u, SKINS[1]); mano(h[0], h[1]); } };
    }
    if (pose === "piensa") {
      return { arms: [abajo(-1)], encima: [brazo(1, [tcx + ta + 24 * u, chin + 0.5 * HH], [tcx + 25 * u, chin + 3 * u])],
        despues: (p: any) => { [[63, -100, 5.5], [76, -119, 9]].forEach(([x, y, r]) => p.ell(tcx + x * u, chin + y * u, r * u, r * u, "#ffffff", 2.4 * u)); } };
    }
    if (pose === "triste") {
      const m = (s: number) => brazo(s, [tcx + s * (ta + 2 * u), chin + 0.62 * HH], [tcx + s * (ta - 4 * u), chin + 1.14 * HH]);
      return { arms: [m(-1), m(1)] };
    }
    if (pose === "tijeras") {
      const h: P2 = [tcx + ta + 40 * u, chin + 0.3 * HH], a = 9 + 8 * Math.abs(Math.sin(t * 7));
      return { arms: [abajo(-1), brazo(1, [tcx + ta + 16 * u, chin + 0.56 * HH], h, true)],
        despues: (p: any, _a: any, mano: any) => { const x = h[0] + 8 * u, y = h[1] - 8 * u;
          for (const s of [-1, 1]) { const r = (s * a * Math.PI) / 180 - 0.5; const e: P2 = [x + 52 * u * Math.cos(r), y + 52 * u * Math.sin(r)];
            p.band([[x, y], e], "#c9d1d8", 6 * u, 2.4 * u, "round"); const q: P2 = [x - 15 * u * Math.cos(r), y - 15 * u * Math.sin(r) + s * 3 * u]; p.ell(q[0], q[1], 9 * u, 9 * u, null as any, 8 * u); p.ell(q[0], q[1], 9 * u, 9 * u, null as any, 3.6 * u); }
          p.ell(x, y, 3 * u, 3 * u, "#5a5f66", 1.4 * u); mano(h[0] - 4 * u, h[1] + 4 * u); } };
    }
    if (pose === "entrega") {
      const h: P2 = [tcx + ta + 34 * u, chin + 0.58 * HH + 1.5 * u * Math.sin(t * 3)];
      return { arms: [abajo(-1), brazo(1, [tcx + ta + 12 * u, chin + 0.7 * HH], h, true)],
        despues: (p: any, _a: any, mano: any) => { const x = h[0] - 2 * u, y = h[1] - 18 * u;
          p.poly([[x, y], [x + 28 * u, y - 3 * u], [x + 31 * u, y + 30 * u], [x + 3 * u, y + 33 * u]], "#FBF0D0", 2.4 * u);
          for (const k of [7, 13, 19]) p.stroke([[x + 6 * u, y + k * u], [x + 24 * u, y + (k - 2) * u]], 1.5 * u);
          p.ell(x + 21 * u, y + 25 * u, 3.6 * u, 3.6 * u, "#d93a34", 1.2 * u); mano(h[0], h[1]); } };
    }
    if (pose === "cava") {
      const dg = -Math.abs(Math.sin(t * 3.2)) * 24 * u;
      const A: P2 = [tcx - 42 * u, chin + 0.3 * HH + dg], B: P2 = [tcx + 52 * u, sole - 34 * u + dg];
      const en = (k: number): P2 => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
      const h1 = en(0.13), h2 = en(0.46);
      return { arms: [brazo(-1, [tcx - ta - 14 * u, chin + 0.58 * HH + dg * 0.5], h1, true), brazo(1, [tcx + ta + 18 * u, chin + 0.62 * HH + dg * 0.5], h2, true)],
        despues: (p: any, _a: any, mano: any) => {
          p.band([A, B], "#A0703F", 5.5 * u, 2.4 * u, "round");
          const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), ax = dx / l, ay = dy / l;
          const R = (a: number, b: number): P2 => [B[0] + ax * a * u - ay * b * u, B[1] + ay * a * u + ax * b * u];
          p.band([R(-l / u, -9), R(-l / u, 9)], "#A0703F", 5 * u, 2.2 * u, "round");
          p.poly([R(-4, -15), R(18, -15), R(31, 0), R(18, 15), R(-4, 15)], "#8E979F", 3 * u);
          p.stroke([R(2, -7), R(18, -7)], 2 * u, "#d5dade"); mano(h1[0], h1[1]); mano(h2[0], h2[1]); } };
    }
    if (pose === "cerdo") {
      const cxp = tcx, cyp = chin + 0.4 * HH + 26 * u, rx = 68 * u, ry = 38 * u, sw = Math.sin(t * 9) * 3 * u;
      const h1 = [cxp - rx + 12 * u, cyp + 8 * u], h2 = [cxp + rx - 30 * u, cyp + 14 * u];
      return {
        arms: [brazo(-1, [tcx - ta - 20 * u, chin + 0.4 * HH + 20 * u], h1, true), brazo(1, [tcx + ta + 20 * u, chin + 0.4 * HH + 20 * u], h2, true)],
        despues: (p: any, _a: any, mano: any) => {
          const R = "#F2A3B3", O = "#E07F95";
          for (const [lx, d] of [[-42, 1], [-20, -1], [16, -1], [38, 1]]) {
            const x = cxp + lx * u + d * sw;
            p.poly([[x - 7 * u, cyp + 24 * u], [x + 7 * u, cyp + 24 * u], [x + 6 * u, cyp + 52 * u], [x - 6 * u, cyp + 52 * u]], O, 2.6 * u);
          }
          p.stroke([[cxp - rx + 4 * u, cyp - 8 * u], [cxp - rx - 10 * u, cyp - 14 * u + sw], [cxp - rx - 6 * u, cyp - 26 * u + sw], [cxp - rx - 16 * u, cyp - 28 * u + sw]], 3 * u);
          p.ell(cxp, cyp, rx, ry, R, 3.2 * u);
          const hx = cxp + rx - 4 * u, hy = cyp - 16 * u;
          p.poly([[hx - 8 * u, hy - 20 * u], [hx - 2 * u, hy - 46 * u], [hx + 14 * u, hy - 24 * u]], O, 2.6 * u);
          p.ell(hx, hy, 29 * u, 26 * u, R, 3.2 * u);
          p.ell(hx + 26 * u, hy + 6 * u, 12 * u, 10 * u, O, 2.6 * u);
          p.ell(hx + 22 * u, hy + 6 * u, 2.2 * u, 3.4 * u, INK, 0);
          p.ell(hx + 30 * u, hy + 6 * u, 2.2 * u, 3.4 * u, INK, 0);
          p.ell(hx + 8 * u, hy - 6 * u, 3.6 * u, 5 * u, INK, 0);
          mano(h1[0], h1[1]);
          mano(h2[0], h2[1]);
        }
      };
    }
    if (pose === "carga") {
      const x0 = tcx - 46 * u, x1 = tcx + 46 * u, y0 = chin + 0.4 * HH, y1 = y0 + 50 * u;
      const h1: P2 = [x0 + 1 * u, y1 - 14 * u], h2: P2 = [x1 - 1 * u, y1 - 14 * u];
      return { arms: [brazo(-1, [tcx - ta - 20 * u, y0 + 20 * u], h1, true), brazo(1, [tcx + ta + 20 * u, y0 + 20 * u], h2, true)],
        despues: (p: any, _a: any, mano: any) => {
          p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], "#B07A45", 3.4 * u);
          for (const k of [19, 35]) p.stroke([[x0 + 3 * u, y0 + k * u], [x1 - 3 * u, y0 + k * u]], 1.5 * u);
          p.poly([[x0 - 3 * u, y0 - 6 * u], [x1 + 3 * u, y0 - 6 * u], [x1 + 3 * u, y0 + 5 * u], [x0 - 3 * u, y0 + 5 * u]], "#7A4A28", 3 * u);
          p.poly([[tcx - 24 * u, y0 + 21 * u], [tcx + 10 * u, y0 + 21 * u], [tcx + 24 * u, y0 + 28 * u], [tcx + 10 * u, y0 + 35 * u], [tcx - 24 * u, y0 + 35 * u]], "#e8c45a", 2 * u);
          mano(h1[0], h1[1]); mano(h2[0], h2[1]); } };
    }
    if (pose === "escopeta") {
      const A: P2 = [tcx - 44 * u, torsoBot + 2 * u], B: P2 = [tcx + 86 * u, chin - 22 * u];
      const en = (k: number): P2 => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
      const h1 = en(0.26), h2 = en(0.55);
      return { arms: [brazo(-1, [tcx - ta - 14 * u, chin + 0.72 * HH], h1, true), brazo(1, [tcx + ta + 20 * u, chin + 0.62 * HH], h2, true)],
        despues: (p: any, _a: any, mano: any) => {
          p.band([en(0.45), B], "#8d949c", 4.5 * u, 2.2 * u, "round");
          p.band([A, en(0.5)], "#8B5A2B", 8.5 * u, 2.4 * u, "round");
          const g = en(0.36); p.ell(g[0] + 3 * u, g[1] + 5 * u, 3 * u, 3 * u, "#e8c45a", 1.4 * u);
          mano(h1[0], h1[1]); mano(h2[0], h2[1]); } };
    }
    return null;
  };
}

let CARD: HTMLCanvasElement | null = null;
const MX = 250, MY = 150, CW = 1100, CH = 1200;
/** mismas medidas de entrada que dibPersonaje del 2D: (cx, by) = pies, alto = alto del muñeco de 300 unidades */
function dibujar(ctx: CanvasRenderingContext2D, c: any, cx: number, by: number, alto: number, lf: number, sombraPiso: number | null) {
  by += 26; // un poco más abajo, para que pise el piso del escenario
  const t = lf / 30, pose = c.pose, k = (alto / 300) * 0.34, dir = c.mirar === -1 ? -1 : 1;
  const expr: any = CARA[c.cara] || "feliz", blink = !!c.dormido || c.cara === "dormido" || lf % 90 < 4, o = traje(c);
  if (pose === "sentado") o.asiento = 1.05;
  const w = Math.ceil(CW * k), h = Math.ceil(CH * k);
  if (!CARD) CARD = document.createElement("canvas");
  if (CARD.width !== w || CARD.height !== h) { CARD.width = w; CARD.height = h; }
  const g = CARD.getContext("2d")!;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.setTransform(k, 0, 0, k, 0, 0); g.translate(MX, MY);
  if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const light = dir < 0 ? (-60 * Math.PI) / 180 : (-120 * Math.PI) / 180;
  const pen = new Pen(g);
  if (c.dormido && !o.palo && !o.dress) {
    bodySide(pen, o, { mode: "march", phase: 0.25, expr, blink: true, light, lift: 60 });
  } else if (pose === "corre" && !o.palo && !o.dress) {
    g.save(); g.translate(300, 975); g.rotate((8 * Math.PI) / 180); g.translate(-300, -975);
    bodySide(pen, o, { mode: "march", phase: (t * 1.7) % 1, expr, blink, light, stride: 1.15 });
    g.restore();
  } else if (pose === "camina" && !o.palo && !o.dress) bodySide(pen, o, { mode: "march", phase: (t * 0.9) % 1, expr, blink, light, stride: 0.7 });
  else {
    const andando = pose === "carga" || pose === "escopeta" || pose === "camina" || pose === "corre";
    bodyFront(pen, o, { mode: pose === "sentado" ? "sit" : andando ? "stroll" : "stand", phase: andando ? (t * 0.9) % 1 : 0, expr, blink, light, facing: pose === "señala" || pose === "entrega" || pose === "tijeras" ? 1 : 0,
      headTilt: pose === "triste" ? 7 : pose === "piensa" ? -4 : 0, tilt: pose === "cava" ? 3 : 0,
      pose2d: poses(pose, t) });
  }
  SOMBRA(g);
  const salto = pose === "celebra" ? -Math.abs(Math.sin(t * 6)) * 20 : pose === "corre" ? -Math.abs(Math.sin(t * Math.PI * 3.4)) * 10 : 0, resp = Math.sin(t * 3) * 4, tiembla = c.cara === "asustado" ? Math.sin(t * 45) * 1.5 : c.cara === "mareado" ? Math.sin(t * 2.6) * 7 : 0, s = alto / 300;
  if (sombraPiso !== null) {
    const x = cx + sombraPiso * s, gr = ctx.createRadialGradient(x, by - 2 * s, 0, x, by - 2 * s, 85 * s);
    gr.addColorStop(0, "rgba(0,0,0,0.38)"); gr.addColorStop(0.55, "rgba(0,0,0,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.translate(x, by - 2 * s); ctx.scale(1, 0.18); ctx.translate(-x, -(by - 2 * s)); ctx.fillStyle = gr; ctx.fillRect(x - 90 * s, by - 92 * s, 180 * s, 180 * s); ctx.restore();
  }
  ctx.drawImage(CARD, 0, 0, w, h, cx + tiembla * s - (MX + 300) * k, by + (salto + resp * 0.3) * s - (MY + 975) * k, w, h);
}
export const soporta = (c: any) => !/^oso/.test(c.especie || "") && (!!ROPA[c.ropa] || !!ROPA2D[c.ropa]);
export { dibujar };
