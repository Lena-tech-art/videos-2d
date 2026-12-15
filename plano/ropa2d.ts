// Ropa y accesorios del 2D que no existían en el 3D, con el mismo diseño (sello) y las mismas herramientas de dibujo.
import { Pen, conSello, EPOCA, SKINS, INK, ROJO, mul } from "./toon";
type P2 = [number, number];
const ORO = "#e8c45a", BLANCO = "#f6f3ea", TELA: any = [0.64, 0.66, 0.74];

const panel = (p: Pen, G: any, pts: P2[], col: string, w = 3.6) => { p.gradFill(pts, col, mul(col, TELA), G.light); p.poly(pts, null, w * G.u); };
const X = (G: any) => (G.side ? G.tcx + 0.42 * G.ta : G.tcx);
/** falda de casaca o túnica */
const falda = (p: Pen, G: any, col: string, largo: number, ancho = 1.15) => {
  const { tcx, ta, torsoBot: tb, HH, u } = G, w = G.side ? 0.75 : 1;
  panel(p, G, [[tcx - ta * 0.95 * w, tb - 26 * u], [tcx + ta * 0.95 * w, tb - 26 * u], [tcx + ta * ancho * w, tb + largo * HH], [tcx - ta * ancho * w, tb + largo * HH]], col);
};
const cinto = (p: Pen, G: any, col: string, hebilla = true) => {
  const { tcx, ta, torsoBot: tb, u } = G, w = G.side ? 0.7 : 0.97;
  p.band([[tcx - ta * w, tb - 24 * u], [tcx + ta * w, tb - 24 * u]], col, 8 * u, 2 * u);
  if (hebilla) p.poly([[X(G) - 6 * u, tb - 30 * u], [X(G) + 6 * u, tb - 30 * u], [X(G) + 6 * u, tb - 18 * u], [X(G) - 6 * u, tb - 18 * u]], ORO, 2 * u);
};
const botones = (p: Pen, G: any, ys: number[], col = ROJO, dx = 0) => { for (const y of ys) p.ell(X(G) + dx * G.u, G.chin + y * G.u, 2.8 * G.u, 2.8 * G.u, col, 1.4 * G.u); };
const pechera = (p: Pen, G: any, col: string, w0: number, largo: number, w1 = 0) => {
  const x = X(G), { chin, u } = G, k = G.side ? 0.5 : 1; p.poly([[x - w0 * k * u, chin - 3 * u], [x + w0 * k * u, chin - 3 * u], [x + w1 * k * u, chin + largo * u], [x - w1 * k * u, chin + largo * u]], col, 2.4 * u);
};
const cuello = (p: Pen, G: any, col: string) => { const x = X(G), { chin, u } = G; for (const s of [-1, 1]) p.poly([[x, chin + 3 * u], [x + s * 20 * u, chin - 4 * u], [x + s * 14 * u, chin + 14 * u]], col, 2.2 * u); };
const caña = (col: string, alto: number) => (p: Pen, q: P2, s: number, u: number, HH: number) => { p.band([[q[0] - s * 3 * u, q[1] - alto * HH], [q[0], q[1] - 2 * u]], col, 18 * u, 3 * u, "round"); };
const disco = (p: Pen, G: any, x: number, y: number, rx: number, ry: number, col: string, w = 3) => p.ell(G.hx + x * G.u, G.hc + y * G.u, rx * G.u, ry * G.u, col, w * G.u);
const forma = (p: Pen, G: any, pts: P2[], col: string, w = 3.6) => p.poly(pts.map(([x, y]) => [G.hx + x * G.u, G.hc + y * G.u] as P2), col, w * G.u);
const arco = (x0: number, x1: number, y: number, h: number, n = 12): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, y - h * Math.sin(Math.PI * t)] as P2; });
const trenza = (p: Pen, G: any, s: number, col: string, lazo: string) => {
  for (let i = 0; i < 4; i++) disco(p, G, s * (46 + i * 1.5), 20 + i * 14, 10 - i * 0.7, 9, col, 2.6);
  disco(p, G, s * 52.5, 74, 5, 4.5, lazo, 2.2);
};
const base = (extra: any) => conSello({ jacket: "#888888", pants: "#38363f", boots: "#5a3b2a", skin: SKINS[1], limpio: true, ...extra }) as any;

/** ropa del 2D -> traje con el diseño 3D. col = colorRopa del proyecto (vacío = el del 2D) */
export const ROPA2D: Record<string, (col: string) => any> = {
    papa: (c: string) => { const col = c || "#f6f3ea", capa = "#b3263a";
      return base({ jacket: col, dress: col, style: "robe", trim: ORO, sleeve: 1.6, pants: col, boots: capa, sinPanuelo: true, cape: capa,
        torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.6 : 1;
          p.poly([[x - 30 * w * u, chin - 2 * u], [x + 30 * w * u, chin - 2 * u], [x + 34 * w * u, chin + 26 * u], [x, chin + 34 * u], [x - 34 * w * u, chin + 26 * u]], capa, 2.6 * u);
          p.band([[x - 26 * w * u, chin + 8 * u], [x, chin + 30 * u], [x + 26 * w * u, chin + 8 * u]], "#ffffff", 9 * u, 2 * u);
          p.band([[x, chin + 30 * u], [x, tb + 0.32 * HH]], "#ffffff", 10 * u, 2 * u);
          for (const y of [48, 78]) { p.stroke([[x - 4 * u, chin + y * u], [x + 4 * u, chin + y * u]], 2.6 * u, INK); p.stroke([[x, chin + (y - 4) * u], [x, chin + (y + 4) * u]], 2.6 * u, INK); }
          p.band([[tcx - ta * 0.9 * w, tb - 24 * u], [tcx + ta * 0.9 * w, tb - 24 * u]], ORO, 7 * u, 1.8 * u); },
        cabeza: (p: Pen, G: any) => { const dx = G.side ? 6 : 0;
          forma(p, G, [[dx - 38, -34], [dx - 34, -96], [dx, -126], [dx + 34, -96], [dx + 38, -34]], "#f8f6f0");
          forma(p, G, [[dx - 38, -46], [dx + 38, -46], [dx + 38, -34], [dx - 38, -34]], ORO, 2.4);
          forma(p, G, [[dx - 6, -46], [dx + 6, -46], [dx + 5, -118], [dx - 5, -118]], ORO, 2.2);
          forma(p, G, [[dx - 14, -84], [dx + 14, -84], [dx + 14, -76], [dx - 14, -76]], ORO, 2); } }); },
    sotana: (c: string) => { const col = c || "#1f1d24";
      return base({ jacket: col, dress: col, style: "robe", trim: mul(col, [1.6, 1.6, 1.6]), sleeve: 1.45, pants: col, boots: "#1e1e24", sinPanuelo: true,
        torso: (p: any, G: any) => { const x = X(G), { chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.6 : 1;
          p.band([[x - 15 * w * u, chin + 1 * u], [x + 15 * w * u, chin + 1 * u]], "#1f1d24", 9 * u, 2 * u, "round");
          p.poly([[x - 6 * u, chin - 3 * u], [x + 6 * u, chin - 3 * u], [x + 6 * u, chin + 6 * u], [x - 6 * u, chin + 6 * u]], "#ffffff", 1.8 * u);
          for (let i = 0; i < 9; i++) p.ell(x, chin + (16 + i * 12) * u, 2.4 * u, 2.4 * u, "#4a4652", 1 * u);
          p.band([[G.tcx - G.ta * 0.95 * w, tb - 24 * u], [G.tcx + G.ta * 0.95 * w, tb - 24 * u]], "#3a3644", 8 * u, 2 * u); } }); },
    mangasCamisa: (c: string) => { const col = c || "#f6f3ea";
      return base({ jacket: col, pants: "#2f3340", boots: "#1e1e24", sinPanuelo: true,
        torso: (p: any, G: any) => { const x = X(G), { chin, torsoBot: tb, u } = G, k = G.side ? 0.55 : 1;
          for (const s of [-1, 1]) p.poly([[x, chin + 12 * u], [x + s * 22 * k * u, chin - 4 * u], [x + s * 16 * k * u, chin + 16 * u]], mul(col, [0.9, 0.9, 0.9]), 2.2 * u);
          p.poly([[x - 5 * u, chin + 2 * u], [x + 5 * u, chin + 2 * u], [x, chin + 16 * u]], "#e2b48e", 1.4 * u);
          for (const y of [26, 44, 62]) p.ell(x, chin + y * u, 2.4 * u, 2.4 * u, "#c9c2b4", 1.2 * u);
          p.band([[G.tcx - G.ta * 0.97 * (G.side ? 0.7 : 1), tb - 22 * u], [G.tcx + G.ta * 0.97 * (G.side ? 0.7 : 1), tb - 22 * u]], "#2b2b33", 9 * u, 2 * u); } }); },
    diacono: (c: string) => { const col = c || "#f4f1ea", est = "#c8322e";
      return base({ jacket: col, dress: col, style: "robe", trim: mul(col, [0.85, 0.85, 0.85]), sleeve: 1.5, pants: col, boots: "#5a3b2a", sinPanuelo: true,
        torso: (p: Pen, G: any) => { const { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.6 : 1;
          p.band([[tcx - ta * 0.8 * w, chin + 4 * u], [tcx + ta * 0.85 * w, tb + 0.1 * HH]], est, 11 * u, 2.2 * u);
          p.band([[tcx + ta * 0.85 * w, tb + 0.1 * HH], [tcx + ta * 0.95 * w, tb + 0.36 * HH]], est, 10 * u, 2.2 * u); } }); },
  campesino74: (c) => base({ jacket: c || "#4f6f8f", pants: "#5a4a38", boots: "#2b2830", hat: "straw", sinPanuelo: true,
    torso: (p: Pen, G: any) => { falda(p, G, c || "#4f6f8f", 0.16, 1.08); const x = X(G), { chin, torsoBot: tb, u } = G;
      p.band([[x - 15 * u, chin + 1 * u], [x + 15 * u, chin + 1 * u]], mul(c || "#4f6f8f", TELA), 7 * u, 2 * u, "round");
      p.stroke([[x, chin + 4 * u], [x, tb + 0.15 * G.HH]], 2 * u, INK);
      for (const y of [14, 32, 50]) { p.stroke([[x - 9 * u, chin + y * u], [x + 9 * u, chin + y * u]], 3.4 * u, INK); botones(p, G, [y]); }
      if (!G.side) p.poly([[x + 16 * u, tb - 14 * u], [x + 32 * u, tb - 16 * u], [x + 33 * u, tb + 1 * u], [x + 17 * u, tb + 3 * u]], "#c49a63", 2 * u); } }),
  minero: (c) => { const col = c || "#b8342c", raya = mul(col, [0.6, 0.6, 0.62]); return base({ jacket: col, pants: "#5a4632", boots: "#3a2a1e", sinPanuelo: true,
    torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G, w = G.side ? 0.7 : 0.92;
      for (const k of [-0.5, 0, 0.5]) p.stroke([[tcx + k * ta * w, chin + 4 * u], [tcx + k * ta * w, tb - 28 * u]], 2.6 * u, raya);
      for (const y of [18, 36, 54]) p.stroke([[tcx - ta * w, chin + y * u], [tcx + ta * w, chin + y * u]], 2.6 * u, raya);
      cuello(p, G, col); botones(p, G, [24, 40], INK);
      for (const s of G.side ? [0] : [-1, 1]) p.band([[x + s * 19 * u, chin - 2 * u], [x + s * 15 * u, tb - 26 * u]], "#4a3426", 6 * u, 1.6 * u);
      cinto(p, G, "#4a3426"); },
    cabeza: (p: Pen, G: any) => { const hc = "#6b5238"; forma(p, G, [[-38, -40], [-35, -88], [-13, -82], [0, -77], [13, -82], [35, -88], [38, -40]], hc);
      forma(p, G, [[-38, -50], [38, -50], [38, -41], [-38, -41]], "#2b2830", 2.4); forma(p, G, [[-66, -42], [66, -42], [72, -34], [-72, -34]], hc, 3); } }); },
  explorador: (c) => { const col = c || "#8b2e2e", osc = mul(col, [0.66, 0.66, 0.7]), calza = "#3a3f55", bota = "#4a2f20";
    return base({ jacket: col, manga: col, pants: calza, boots: bota, sinPanuelo: true, caña: caña(bota, 0.3),
    torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G, w = G.side ? 0.7 : 0.92;
      falda(p, G, col, 0.14, 1.12);
      for (const k of [-0.6, -0.2, 0.2, 0.6]) p.stroke([[tcx + k * ta * w, chin + 8 * u], [tcx + k * ta * w, tb - 28 * u]], 2.4 * u, osc);
      p.band([[x - 16 * u, chin + 1 * u], [x + 16 * u, chin + 1 * u]], BLANCO, 8 * u, 2 * u, "round");
      botones(p, G, [16, 30, 44], ORO);
      cinto(p, G, "#4a3426"); },
    cabeza: (p: Pen, G: any) => { const bc = "#2b2830", dx = G.side ? 8 : 0;
      forma(p, G, [[dx - 48, -30], ...arco(dx - 48, dx + 48, -34, 30, 14), [dx + 48, -30]], bc, 3.2);
      disco(p, G, dx, -29, 66, 11, bc, 3.2);
      forma(p, G, [[dx + 26, -44], [dx + 52, -82], [dx + 62, -80], [dx + 36, -42]], BLANCO, 2.4);
      disco(p, G, dx + 30, -44, 7, 6, ORO, 2); } }); },
  indigena: (c) => { const col = c || "#efe3c8", piel = "#b8794b", fr = "#c8322e";
    return base({ jacket: col, manga: piel, corta: true, pants: piel, boots: "#7a4f32", skin: piel, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "short",
    torso: (p: Pen, G: any) => { const { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.75 : 1;
      falda(p, G, col, 0.34, 1.16);
      const zig = (y: number, a: number) => { const pts: P2[] = []; for (let i = 0; i <= 10; i++) pts.push([tcx - ta * a * w + (2 * ta * a * w) * i / 10, y + (i % 2 ? -7 : 7) * u]); p.stroke(pts, 4 * u, fr); };
      p.band([[tcx - ta * 0.92 * w, chin + 26 * u], [tcx + ta * 0.92 * w, chin + 26 * u]], "#2b2830", 16 * u, 1.6 * u);
      zig(chin + 26 * u, 0.88);
      zig(tb + 0.27 * HH, 1.1);
      const x = X(G); for (let i = -3; i <= 3; i++) p.ell(x + i * 7 * u, chin + 4 * u + Math.abs(i) * -1.2 * u, 3.4 * u, 3.4 * u, i % 2 ? "#e8c45a" : "#3a8fd0", 1.2 * u); },
    cabeza: (p: Pen, G: any) => { p.band([[G.hx - 52 * G.u, G.hc - 30 * G.u], [G.hx + 52 * G.u, G.hc - 30 * G.u]], fr, 9 * G.u, 2 * G.u); } }); },
  caciqueDorado: (c) => { const oro = c || "#e8b52e", osc = "#b8861c", br = "#fff6c8";
    return base({ jacket: oro, manga: oro, corta: true, pants: oro, boots: osc, skin: oro, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "short",
    torso: (p: Pen, G: any) => { const { chin, tcx, ta, u } = G, w = G.side ? 0.75 : 1, x = X(G);
      falda(p, G, osc, 0.22, 1.1);
      p.poly([[x - 32 * u * w, chin + 12 * u], [x + 32 * u * w, chin + 12 * u], [x + 22 * u * w, chin + 34 * u], [x, chin + 42 * u], [x - 22 * u * w, chin + 34 * u]], "#f6cf3a", 2.4 * u);
      p.ell(x, chin + 26 * u, 6 * u, 6 * u, "#2f8f5b", 1.6 * u);
      for (const [a, b] of [[-0.55, 58], [0.45, 80], [-0.15, 104], [0.6, 40]]) p.ell(tcx + a * ta * w, chin + b * u, 3.4 * u, 3.4 * u, br, 0.8 * u); },
    cabeza: (p: Pen, G: any) => { const dx = G.side ? 8 : 0, cols = ["#d93a34", "#2f8f5b", "#3a6fd0", "#f0c94f", "#3a6fd0", "#2f8f5b", "#d93a34"];
      cols.forEach((col, i) => { const a = (i - 3) * 0.3, bx = dx + Math.sin(a) * 38, by = -46 + (1 - Math.cos(a)) * 18;
        forma(p, G, [[bx - 9, by], [bx + Math.sin(a) * 70 - 10, by - Math.cos(a) * 70], [bx + Math.sin(a) * 74 + 5, by - Math.cos(a) * 70], [bx + 9, by]], col, 2.4); });
      forma(p, G, [[dx - 52, -40], ...arco(dx - 52, dx + 52, -44, 12, 10), [dx + 52, -40], [dx + 50, -28], [dx - 50, -28]], "#f6cf3a", 3);
      disco(p, G, dx, -35, 8, 6, "#2f8f5b", 2); } }); },
  indigenaMujer: (c) => { const col = c || "#d9573f", piel = "#b8794b";
    return base({ jacket: col, dress: col, style: "robe", trim: "#f0c94f", sleeve: 1.5, manga: col, pants: col, boots: "#7a4f32", skin: piel, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "long",
    torso: (p: Pen, G: any) => { const { chin, tcx, ta, u } = G, w = G.side ? 0.7 : 1;
      for (const y of [30, 44]) { const pts: P2[] = []; for (let i = 0; i <= 10; i++) pts.push([tcx - ta * 0.85 * w + (1.7 * ta * w) * i / 10, chin + (y + (i % 2 ? -5 : 5)) * u]); p.stroke(pts, 3.6 * u, y === 30 ? "#f0c94f" : "#2b2830"); }
      const x = X(G); for (let i = -3; i <= 3; i++) p.ell(x + i * 7 * u, chin + 4 * u, 3.4 * u, 3.4 * u, i % 2 ? "#3a8fd0" : "#f6f3ea", 1.2 * u); } }); },
  moderno: (c) => base({ jacket: c || "#f08a2c", pants: "#3b5ba9", boots: "#f4f1ea", sinPanuelo: true,
    torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, u } = G; p.stroke([[x, chin + 10 * u], [x, tb - 28 * u]], 2 * u, INK); cuello(p, G, "#ffffff"); botones(p, G, [24, 40, 56]); cinto(p, G, "#5a3b2a", false); } }),
  traje: (c) => base({ jacket: c || "#5a6170", pants: c || "#5a6170", boots: "#2b2830", sinPanuelo: true,
    torso: (p: Pen, G: any) => { falda(p, G, c || "#5a6170", 0.14, 1.04); const x = X(G), { chin, u } = G;
      pechera(p, G, "#ffffff", 17, 50, 2);
      p.poly([[x - 4.5 * u, chin + 2 * u], [x + 4.5 * u, chin + 2 * u], [x + 7 * u, chin + 35 * u], [x, chin + 45 * u], [x - 7 * u, chin + 35 * u]], ROJO, 2.2 * u);
      for (const s of [-1, 1]) p.poly([[x + s * 17 * u, chin - 4 * u], [x + s * 29 * u, chin + 6 * u], [x + s * 20 * u, chin + 20 * u], [x + s * 23 * u, chin + 25 * u], [x + s * 3 * u, chin + 52 * u]], mul(c || "#5a6170", [0.85, 0.85, 0.88]), 2.4 * u);
      botones(p, G, [62], INK); } }),
  soldado: (c) => base({ jacket: c || "#8c8a55", pants: "#77744a", boots: "#4a3a2a", sinPanuelo: true, caña: caña("#4a3a2a", 0.25),
    torso: (p: Pen, G: any) => { falda(p, G, c || "#8c8a55", 0.1, 1.05); const x = X(G), { chin, u } = G;
      cuello(p, G, "#77744a"); if (!G.side) for (const s of [-1, 1]) { p.poly([[x + s * 11 * u, chin + 22 * u], [x + s * 31 * u, chin + 22 * u], [x + s * 31 * u, chin + 40 * u], [x + s * 11 * u, chin + 40 * u]], "#7e7c4c", 2 * u); p.ell(x + s * 21 * u, chin + 26 * u, 2 * u, 2 * u, ORO, u); }
      botones(p, G, [24, 40, 56], ORO); cinto(p, G, "#5a3e2b"); },
    atras: (p: Pen, G: any) => { for (const s of G.side ? [-1] : [-1, 1]) forma(p, G, [[s * 40, -22], [s * 57, 22], [s * 38, 18], [s * 34, -20]], c || "#8c8a55"); },
    cabeza: (p: Pen, G: any) => { forma(p, G, [...arco(-52, 52, -25, 36), [52, -25]], c || "#8c8a55"); forma(p, G, [[-55, -28], [58, -27], [64, -19], [-55, -21]], "#5a5a3a", 3);
      forma(p, G, Array.from({ length: 10 }, (_, i): P2 => { const r = i % 2 ? 3.5 : 8.5, a = (i * Math.PI) / 5 - Math.PI / 2; return [(G.side ? 18 : 0) + r * Math.cos(a), -44 + r * Math.sin(a)]; }), ORO, 1.8); } }),
  emperador: (c) => { const col = c || "#2c4a8c"; return base({ jacket: col, pants: "#3a3f55", boots: "#1e1e24", hat: "bicorne", bajar: 12, manga: col, sinPanuelo: true, caña: caña("#1e1e24", 0.2),
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.28, 1.18); const x = X(G), { chin, tcx, ta, u } = G;
      cuello(p, G, ORO); for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 38, 54], ORO, s * 12);
      p.band([[x - 22 * u, chin + 4 * u], [x + 22 * u, G.torsoBot - 30 * u]], ROJO, 9 * u, 2 * u); cinto(p, G, "#1e1e24");
      for (const s of G.side ? [-1] : [-1, 1]) { const ex = tcx + s * ta * 0.82; p.ell(ex, chin + 10 * u, 17 * u, 9 * u, ORO, 2.4 * u); for (const k of [-10, -4, 2, 8]) p.stroke([[ex + k * u, chin + 16 * u], [ex + (k + s) * u, chin + 29 * u]], 3.4 * u, ORO); } },
    cabeza: (p: Pen, G: any) => { forma(p, G, [[-34, -34], [-39, -86], [-12, -92], [14, -91], [39, -86], [34, -34]], "#4a3a30"); forma(p, G, [[-35, -48], [35, -48], [35, -37], [-35, -37]], ORO, 2.4); disco(p, G, 0, -33, 60, 8, "#4a3a30", 3.6);
      forma(p, G, [[24, -52], [34, -84], [52, -112], [70, -116], [62, -92], [44, -66]], "#2f9a86", 3); disco(p, G, 56, -100, 8, 9, "#3b5ba9", 2); disco(p, G, 56, -100, 3.5, 4, ORO, 1.2); disco(p, G, 24, -50, 8, 8, ROJO, 2.4); } }); },
  oficialAleman: (c) => { const col = c || "#6b7563", osc = "#3f4a3c", PL = "#cfd4da"; return base({ jacket: col, pants: col, boots: "#1b1b20", manga: col, sinPanuelo: true, hat: "bicorne", bajar: 11, caña: caña("#1b1b20", 0.34),
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.18, 1.08); const x = X(G), { chin, u } = G; cuello(p, G, osc);
      if (!G.side) { for (const s of [-1, 1]) { p.poly([[x + s * 6 * u, chin - 2 * u], [x + s * 20 * u, chin - 2 * u], [x + s * 20 * u, chin + 9 * u], [x + s * 6 * u, chin + 9 * u]], osc, 1.6 * u); p.stroke([[x + s * 9 * u, chin + 3.5 * u], [x + s * 17 * u, chin + 3.5 * u]], 2.2 * u, PL);
        p.poly([[x + s * 12 * u, chin + 24 * u], [x + s * 30 * u, chin + 24 * u], [x + s * 30 * u, chin + 38 * u], [x + s * 12 * u, chin + 38 * u]], mul(col, [0.88, 0.88, 0.88]), 2 * u); p.ell(x + s * 21 * u, chin + 27 * u, 2 * u, 2 * u, PL, u); } }
      botones(p, G, [24, 40, 56], PL); cinto(p, G, "#1b1b20"); },
    cabeza: (p: Pen, G: any) => { const dx = G.side ? 8 : 0;
      forma(p, G, [[-48, -30], [-60, -62], [-30, -76], [30, -76], [60, -62], [48, -30]], col);
      forma(p, G, [[-48, -42], [48, -42], [48, -30], [-48, -30]], osc, 2.6);
      p.stroke([[G.hx - 40 * G.u, G.hc - 44 * G.u], [G.hx + 40 * G.u, G.hc - 44 * G.u]], 2.6 * G.u, PL);
      forma(p, G, G.side ? [[30, -32], [66, -26], [62, -20], [26, -26]] : [[-42, -32], [42, -32], [34, -20], [-34, -20]], "#141418", 3);
      disco(p, G, dx, -36, 6, 6, PL, 1.6); } }); },
  policia: (c) => { const col = c || "#26324f"; return base({ jacket: col, pants: col, boots: "#1e1e24", manga: col, sinPanuelo: true, hat: "bicorne", bajar: 11,
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.2, 1.08); botones(p, G, [20, 36, 52], ORO); cinto(p, G, "#1e1e24"); if (!G.side) { const x = X(G); p.ell(x - 20 * G.u, G.chin + 24 * G.u, 8 * G.u, 9 * G.u, ORO, 2 * G.u); } },
    cabeza: (p: Pen, G: any) => { forma(p, G, [...arco(-46, 46, -32, 38), [46, -32]], col); forma(p, G, [[-50, -34], [54, -34], [62, -22], [-50, -26]], "#15151c", 3); disco(p, G, G.side ? 20 : 0, -50, 8, 9, ORO, 2); } }); },
  zar: (c) => { const col = c || "#2f6b4f"; return base({ jacket: col, pants: "#7a2530", boots: "#1e1e24", manga: col, sinPanuelo: true, hat: "bicorne", bajar: 11, caña: caña("#1e1e24", 0.32),
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.3, 1.22); const x = X(G), { chin, tcx, ta, u } = G; pechera(p, G, "#f6f3ea", 7, 24, 1);
      for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [30, 46, 62], ORO, s * 14);
      p.band([[x - 24 * u, chin + 6 * u], [x + 22 * u, G.torsoBot - 30 * u]], ROJO, 10 * u, 2 * u); cinto(p, G, ORO);
      for (const s of G.side ? [-1] : [-1, 1]) p.ell(tcx + s * ta * 0.82, chin + 10 * u, 15 * u, 8 * u, ORO, 2.4 * u); },
    cabeza: (p: Pen, G: any) => { forma(p, G, [[-46, -36], [-30, -72], [0, -62], [30, -72], [46, -36]], "#23232b"); disco(p, G, 0, -36, 58, 7, "#23232b", 3.4); disco(p, G, 24, -52, 8, 8, ORO, 2.2); } }); },
  boyardo: (c) => { const col = c || "#7b3f2a"; return base({ jacket: col, pants: "#3a3340", boots: "#4a2e1e", manga: col, sinPanuelo: true, caña: caña("#4a2e1e", 0.22),
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.44, 1.3); const x = X(G), { chin, torsoBot: tb, HH, u } = G;
      p.band([[x, chin + 8 * u], [x, tb + 0.42 * HH]], "#5a3b2a", 8 * u, 2 * u);
      for (const y of [20, 38]) { p.stroke([[x - 16 * u, chin + y * u], [x + 16 * u, chin + y * u]], 4 * u, ORO); }
      cinto(p, G, ORO, false); p.band([[x - 24 * u, chin], [x, chin + 10 * u], [x + 24 * u, chin]], "#6a4a32", 11 * u, 2.4 * u, "round"); },
    cabeza: (p: Pen, G: any) => { forma(p, G, [[-36, -38], [-40, -84], [-20, -96], [20, -96], [40, -84], [36, -38]], mul(col, [0.85, 0.85, 0.85])); forma(p, G, [[-50, -46], [50, -46], [52, -28], [-52, -28]], "#6a4a32"); } }); },
  guardiaRuso: (c) => { const col = c || "#a8342c"; return base({ jacket: col, pants: "#3a3340", boots: "#c9962f", manga: col, sinPanuelo: true, caña: caña("#c9962f", 0.24),
    torso: (p: Pen, G: any) => { falda(p, G, col, 0.36, 1.22); const x = X(G), { chin, u } = G;
      for (const y of [18, 34, 50]) { p.stroke([[x - 19 * u, chin + y * u], [x + 19 * u, chin + y * u]], 4.4 * u, ORO); } cinto(p, G, "#2b2830"); },
    cabeza: (p: Pen, G: any) => { forma(p, G, [...arco(-42, 42, -40, 44), [42, -40]], col); forma(p, G, [[-50, -46], [50, -46], [51, -29], [-51, -29]], "#4a3526"); disco(p, G, 0, -86, 7, 7, ORO, 2); } }); },
  napoleon: (c) => napo(c, false),
  imperio: (c) => napo(c, true),
  colonial: (c) => { const col = c || "#7a3b2a", cha = "#e8c86a", blanco = "#f6f3ea", peluca = "#e9e6df", som = "#26232b";
    return base({ jacket: col, pants: "#e6d6b0", boots: "#2b2830", manga: col, sinPanuelo: true, caña: caña(blanco, 0.3),
      fondo: (p: Pen, G: any) => { const { tcx, ta, torsoBot: tb, HH, u } = G; for (const s of [-1, 1]) panel(p, G, [[tcx + s * ta * 0.35, tb - 24 * u], [tcx + s * ta * 1.02, tb - 24 * u], [tcx + s * ta * 1.22, tb + 0.42 * HH], [tcx + s * ta * 0.6, tb + 0.36 * HH]], col); },
      torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, u } = G;
        pechera(p, G, cha, 14, (tb - chin) / u - 18, 14);
        botones(p, G, [24, 38, 52, 66], "#8a5a2b");
        for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 42, 62], ORO, s * 24);
        p.poly([[x - 10 * u, chin - 3 * u], [x + 10 * u, chin - 3 * u], [x + 7 * u, chin + 22 * u], [x, chin + 27 * u], [x - 7 * u, chin + 22 * u]], blanco, 2 * u); },
      atras: (p: Pen, G: any) => { for (const s of G.side ? [-1] : [-1, 1]) { disco(p, G, s * 50, -6, 11, 10, peluca, 2.4); disco(p, G, s * 51, 12, 11, 10, peluca, 2.4); } if (G.side) { disco(p, G, -60, 26, 7, 14, peluca, 2.2); disco(p, G, -60, 18, 7, 5, "#1e1e24", 1.6); } },
      cabeza: (p: Pen, G: any) => { const dx = G.side ? 6 : 0;
        forma(p, G, [...arco(dx - 38, dx + 38, -40, 40), [dx + 38, -40]], som);
        forma(p, G, [[dx - 66, -58], [dx - 44, -40], [dx, -30], [dx + 44, -40], [dx + 66, -58], [dx + 50, -30], [dx, -20], [dx - 50, -30]], som, 3.4);
        p.stroke([[G.hx + (dx - 60) * G.u, G.hc - 54 * G.u], [G.hx + (dx - 44) * G.u, G.hc - 37 * G.u], [G.hx + dx * G.u, G.hc - 27 * G.u], [G.hx + (dx + 44) * G.u, G.hc - 37 * G.u], [G.hx + (dx + 60) * G.u, G.hc - 54 * G.u]], 3 * G.u, ORO);
        disco(p, G, dx + 30, -44, 6, 6, ORO, 2); } }); },
  holandes: (c) => base({ jacket: c || "#2f2f3d", pants: c || "#2f2f3d", boots: "#2b2830", sinPanuelo: true, manga: c || "#2f2f3d", caña: caña("#f4f1ea", 0.28),
    torso: (p: Pen, G: any) => { falda(p, G, c || "#2f2f3d", 0.24, 1.2); botones(p, G, [34, 49, 64], ORO); cinto(p, G, "#8b5a2b"); gorguera(p, G); },
    cabeza: (p: Pen, G: any) => { forma(p, G, [[-31, -33], [-25, -80], [-8, -86], [14, -85], [27, -78], [32, -33]], "#26262f"); forma(p, G, [[-30, -46], [31, -46], [32, -36], [-31, -36]], "#8b5a2b", 2.4); disco(p, G, 0, -32, 68, 9, "#26262f", 3.6); } }),
  holandesa: (c) => base({ jacket: c || "#3f5f6e", dress: c || "#3f5f6e", dressStyle: "lady", trim: "#f6f3ea",
    torso: (p: Pen, G: any) => { const { tcx, chin, sole, W, HH, u } = G, y = chin + 62 * u;
      panel(p, G, [[tcx - 0.2 * W, y], [tcx + 0.2 * W, y], [tcx + 0.31 * W, sole - 0.42 * HH], [tcx - 0.31 * W, sole - 0.42 * HH]], "#f4f1ea", 3);
      p.band([[tcx - 0.28 * W, y], [tcx + 0.28 * W, y]], "#f4f1ea", 7 * u, 2 * u, "round"); gorguera(p, G); },
    atras: (p: Pen, G: any) => forma(p, G, [...arco(-62, 62, -2, 66), [57, 30], [40, 34], [-40, 34], [-57, 30]], "#f6f3ea"),
    cabeza: (p: Pen, G: any) => { forma(p, G, [...arco(-54, 54, -14, 46), ...arco(44, -44, -20, 15)], "#ffffff", 3); } }),
  barroco: (c) => base({ jacket: c || "#7b2d3a", pants: "#3a3a48", boots: "#2b2830", sinPanuelo: true, manga: c || "#7b2d3a", caña: caña("#f4f1ea", 0.34),
    torso: (p: Pen, G: any) => { falda(p, G, c || "#7b2d3a", 0.3, 1.28); const x = X(G), { chin, torsoBot: tb, tcx, ta, HH, u } = G;
      p.band([[x, chin + 24 * u], [x, tb + 0.28 * HH]], ORO, 6 * u, 1.6 * u); p.band([[tcx - ta * 1.2, tb + 0.26 * HH], [tcx + ta * 1.2, tb + 0.26 * HH]], ORO, 6 * u, 1.6 * u); botones(p, G, [38, 54, 70], ORO, 9);
      for (const s of [-1, 1]) p.poly([[x, chin - 3 * u], [x + s * 27 * u, chin - 3 * u], [x + s * 30 * u, chin + 24 * u], [x + s * 15 * u, chin + 30 * u], [x, chin + 13 * u]], "#ffffff", 2.4 * u); },
    atras: (p: Pen, G: any) => { const pelo = "#5a3e2b"; for (const [x, y] of [[-46, -14], [-56, 6], [-52, 28], [-43, 47], [46, -14], [56, 6], [52, 28], [43, 47]]) disco(p, G, x, y, 17, 16, pelo); },
    cabeza: (p: Pen, G: any) => { for (const [x, y] of [[-38, -31], [38, -31], [-22, -43], [22, -43], [0, -46]]) disco(p, G, x, y, 15, 13, "#5a3e2b", 2.8); } }),
  jinete: (c) => {
    const col = c || "#2f8f5b", cl = "#f6f3ea", bota = "#25212a";
    return base({ jacket: col, manga: col, pants: cl, boots: bota, caña: caña(bota, 0.36), sinPanuelo: true, limpio: true,
      torso: (p: Pen, G: any) => {
        const { tcx, ta, chin, u } = G, w = G.side ? 0.8 : 0.96, y = chin + 36 * u;
        p.band([[tcx - ta * w, y], [tcx + ta * w, y]], cl, 15 * u, 2.2 * u);
        cinto(p, G, "#5a3b2a", false);
      },
      cabeza: (p: Pen, G: any) => {
        const dx = G.side ? 6 : 0;
        forma(p, G, [[dx - 52, -30], ...arco(dx - 52, dx + 52, -34, 50, 14), [dx + 52, -30]], cl, 3.4);
        forma(p, G, [[dx - 8, -32], ...arco(dx - 8, dx + 8, -36, 47, 6), [dx + 8, -32]], col, 2.4);
        if (G.side) forma(p, G, [[dx + 36, -36], [dx + 80, -32], [dx + 76, -24], [dx + 34, -27]], col, 3);
        else forma(p, G, [[-46, -34], [46, -34], [36, -20], [-36, -20]], col, 3);
        disco(p, G, dx, -84, 5, 4, col, 2.2);
      }
    });
  },
  corredor: (c) => { const col = c || "#f6f3ea", short = "#2b3a67"; return base({ jacket: col, manga: col, corta: true, pants: SKINS[1], boots: "#3a2a1e", sinPanuelo: true, limpio: true,
    torso: (p: Pen, G: any) => { const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.78 : 1, x = X(G), cy = tb - 30 * u;
      const q = (s: number, k: number, y: number): P2 => [tcx + s * ta * k * w, y];
      if (G.side) panel(p, G, [q(-1, 0.9, cy), q(1, 0.9, cy), q(1, 1.06, tb + 0.2 * HH), q(-1, 1.06, tb + 0.2 * HH)], short);
      else { panel(p, G, [q(-1, 0.9, cy), q(1, 0.9, cy), q(1, 1.16, tb + 0.2 * HH), q(0.12, 1, tb + 0.2 * HH), [tcx, tb + 0.06 * HH], q(-0.12, 1, tb + 0.2 * HH), q(-1, 1.16, tb + 0.2 * HH)], short); }
      p.band([q(-1, 0.9, cy), q(1, 0.9, cy)], ROJO, 6 * u, 2 * u);
      const bw = G.side ? 15 : 22, by0 = chin + 22 * u; p.poly([[x - bw * u, by0], [x + bw * u, by0], [x + bw * u, by0 + 26 * u], [x - bw * u, by0 + 26 * u]], "#ffffff", 2.2 * u);
      p.stroke([[x - (bw - 6) * u, by0 + 9 * u], [x + (bw - 6) * u, by0 + 9 * u]], 3.2 * u, ROJO); p.stroke([[x - (bw - 9) * u, by0 + 17 * u], [x + (bw - 9) * u, by0 + 17 * u]], 3.2 * u, ROJO);
      for (const s of G.side ? [0] : [-1, 1]) p.stroke([[x + s * 13 * u, chin - 2 * u], [x + s * 16 * u, chin + 12 * u]], 2 * u, INK); } }); },
  carvajal: (c) => { const col = c || "#f4efe2", corto = "#3e3a46"; return base({ jacket: col, manga: col, pants: "#2f2b33", boots: "#3a2a1e", sinPanuelo: true, limpio: true,
    torso: (p: Pen, G: any) => { const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.78 : 1, x = X(G), cy = tb - 30 * u;
      const q = (s: number, k: number, y: number): P2 => [tcx + s * ta * k * w, y], L = 0.36;
      if (G.side) panel(p, G, [q(-1, 0.92, cy), q(1, 0.92, cy), q(1, 1.04, tb + L * HH), q(-1, 1.04, tb + L * HH)], corto);
      else panel(p, G, [q(-1, 0.92, cy), q(1, 0.92, cy), q(1, 1.14, tb + L * HH), q(0.16, 1, tb + L * HH), [tcx, tb + 0.08 * HH], q(-0.16, 1, tb + L * HH), q(-1, 1.14, tb + L * HH)], corto);
      for (const s of G.side ? [1] : [-1, 1]) for (let i = 0; i < 4; i++) { const xx = tcx + s * ta * (0.5 + 0.15 * i) * w, yy = tb + L * HH; p.stroke([[xx, yy], [xx + s * 2 * u, yy + 6 * u]], 2 * u, INK); }
      cinto(p, G, "#5a3b2a"); cuello(p, G, col); p.stroke([[x, chin + 10 * u], [x, cy - 4 * u]], 2 * u, INK); botones(p, G, [22, 38], INK); },
    cabeza: (p: Pen, G: any) => { const bc = "#2f2b38", dx = G.side ? 6 : 0;
      forma(p, G, [[dx - 50, -36], ...arco(dx - 50, dx + 52, -40, 40, 14), [dx + 52, -36], [dx + 30, -30], [dx - 34, -30]], bc, 3.4);
      disco(p, G, dx + 4, -80, 5, 5, bc, 2.4); p.stroke([[G.hx + (dx - 40) * G.u, G.hc - 40 * G.u], [G.hx + (dx + 44) * G.u, G.hc - 42 * G.u]], 2 * G.u, "#4a4556"); } }); },
  galo: (c) => base({ jacket: c || "#4e8a3e", pants: "#a0522d", boots: "#5a3b2a", sinPanuelo: true, brows: "#b5651d",
    torso: (p: Pen, G: any) => { const col = c || "#4e8a3e", { tcx, ta, chin, torsoBot: tb, HH, u } = G; falda(p, G, col, 0.2, 1.14);
      p.clip([[tcx - ta * 0.9, chin + 8 * u], [tcx + ta * 0.9, chin + 8 * u], [tcx + ta * 1.1, tb + 0.19 * HH], [tcx - ta * 1.1, tb + 0.19 * HH]], () => {
        for (let k = -3; k <= 3; k++) p.stroke([[tcx + k * 24 * u, chin], [tcx + k * 27 * u, tb + 0.25 * HH]], 4 * u, "rgba(255,230,120,0.45)");
        for (let y = chin + 18 * u; y < tb + 0.2 * HH; y += 22 * u) p.stroke([[tcx - ta * 1.2, y], [tcx + ta * 1.2, y]], 3.6 * u, "rgba(36,23,38,0.25)"); });
      cinto(p, G, "#5a3e2b"); const x = X(G); p.arc(x, chin - 2 * u, 19 * u, 13 * u, 15, 165, 8 * u); p.arc(x, chin - 2 * u, 19 * u, 13 * u, 15, 165, 4.6 * u, ORO);
      for (const s of [-1, 1]) p.ell(x + s * 17 * u, chin + 3 * u, 4 * u, 4 * u, ORO, 1.8 * u); },
    atras: (p: Pen, G: any) => disco(p, G, 0, -6, 55, 47, "#d9822b", 3.6),
    cabeza: (p: Pen, G: any) => { for (const [x, y, rx] of [[-40, -30, 15], [40, -30, 15], [-23, -43, 18], [23, -43, 18], [0, -46, 20]]) disco(p, G, x, y, rx, 13, "#d9822b", 2.8);
      for (const s of G.side ? [-1] : [-1, 1]) trenza(p, G, s, "#d9822b", ORO); } }),
};
function gorguera(p: Pen, G: any) {
  const x = X(G), { chin, u } = G;
  for (let i = 0; i <= 8; i++) { const t = i / 8; p.ell(x + (t - 0.5) * 62 * u, chin + (1 + 15 * Math.sin(Math.PI * t)) * u, 7.5 * u, 7.5 * u, "#ffffff", 1.8 * u); }
  p.poly([[x - 30 * u, chin - 4 * u], [x + 30 * u, chin - 4 * u], [x + 18 * u, chin + 10 * u], [x, chin + 15 * u], [x - 18 * u, chin + 10 * u]], "#ffffff", 0);
}
function napo(c: string, oficial: boolean) {
  const col = c || "#2c3e78";
  return base({ jacket: col, pants: "#f4f1ea", boots: "#1e1e24", hat: "bicorne", bajar: 11, manga: col, sinPanuelo: true, caña: caña("#1e1e24", 0.36),
    fondo: (p: Pen, G: any) => { const { tcx, ta, torsoBot: tb, HH, u } = G; for (const s of [-1, 1]) panel(p, G, [[tcx + s * ta * 0.4, tb - 24 * u], [tcx + s * ta * 1.02, tb - 24 * u], [tcx + s * ta * 1.25, tb + 0.48 * HH], [tcx + s * ta * 0.75, tb + 0.4 * HH]], col); },
    torso: (p: Pen, G: any) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G; pechera(p, G, "#f4f1ea", 15, (tb - chin) / u - 24, 16);
      p.band([[x - 14 * u, chin + 1 * u], [x + 14 * u, chin + 1 * u]], ROJO, 7 * u, 2 * u, "round");
      for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 40, 58], ORO, s * 24);
      cinto(p, G, oficial ? ROJO : "#f4f1ea", false);
      if (oficial) for (const s of G.side ? [-1] : [-1, 1]) { const ex = tcx + s * ta * 0.82; p.ell(ex, chin + 10 * u, 15 * u, 8 * u, ORO, 2.4 * u); for (const k of [-9, -3, 3, 9]) p.stroke([[ex + k * u, chin + 15 * u], [ex + (k + s) * u, chin + 24 * u]], 3 * u, ORO); } },
    cabeza: oficial ? (p: Pen, G: any) => forma(p, G, [[-6, -57], [-10, -73], [2, -84], [22, -86], [38, -74], [24, -76], [14, -69], [10, -57]], "#ffffff", 3) : undefined });
}

/** pelo, accesorios y piernas del proyecto, sobre cualquier traje */
export function extras(o: any, c: any) {
  // mujer: se deduce del vestido, el peinado o el accesorio (el proyecto no tiene ese dato)
  const fem = (!c.barba || c.barba === "ninguna") && (c.ropa === "vestido" || c.ropa === "holandesa" || ["melena", "mono", "trenzas", "colitas", "cola", "rizos", "cerquillo", "mediacola", "dosmonos", "panoleta"].includes(c.pelo) || ["lazo", "flor", "diadema", "sombrerito", "cofia"].includes(c.accesorio));
  if (fem) { o.fem = true; o.sinPanuelo = true; delete o.moustache; }
  let elegido = c.pelo && c.pelo !== "ninguno" ? c.pelo : null;
  if (!elegido && fem && (c.accesorio === "sombrerito" || c.accesorio === "cofia")) elegido = "melena";
  if (!elegido && !fem && (c.ropa === "moderno" || c.ropa === "traje") && c.accesorio !== "gorra" && c.accesorio !== "casco") elegido = "corto";
  const pelo = elegido, cp = c.colorPelo || "#5a3e2b", ca = c.colorAcc || (c.accesorio === "flor" ? "#ff7eb6" : ROJO), acc = c.accesorio;
  const prev = { atras: o.atras, cabeza: o.cabeza };
  if (pelo) {
    o.hair = cp;
    if (!o.hat) { o.hat = "hair"; o.fringe = 0.3; }
    if (o.hat === "hair") { o.hairStyle = pelo === "mono" ? "bun" : "short"; o.sinMecha = true; o.nucaPropia = true; }
  }
  if (acc === "casco") { o.bajar = 3; o.hat = "cap"; o.cap = c.colorAcc || "#ffc93c"; o.cabeza = undefined; prev.cabeza = undefined; }
  if (acc === "gorra") { o.bajar = 3; o.hat = "cap"; o.cap = c.colorAcc || "#3a3742"; o.cabeza = undefined; prev.cabeza = undefined; }
  o.atras = (p: Pen, G: any) => { prev.atras?.(p, G); if (fem && (pelo === "trenzas" || pelo === "colitas" || pelo === "mono")) disco(p, G, G.side ? -7 : 0, -3, 54, 48, cp, 3.6); if (pelo === "melena") forma(p, G, [...arco(-54, 54, -8, 50), [58, 22], [56, 40], [44, 50], [30, 43], [-30, 43], [-44, 50], [-56, 40], [-58, 22]], cp); if (pelo === "colitas") for (const s of G.side ? [-1] : [-1, 1]) forma(p, G, [[s * 44, -22], [s * 70, -8], [s * 72, 16], [s * 60, 34], [s * 56, 8], [s * 40, -4]], cp);
    // peinados nuevos (14 dic. 2026)
    const sd = G.side ? -1 : 1;
    if (pelo === "cola" || pelo === "dosmonos" || pelo === "panoleta") disco(p, G, G.side ? -7 : 0, -3, 54, 48, cp, 3.6);
    if (pelo === "cola") forma(p, G, [[-sd * 22, -58], [-sd * 46, -66], [-sd * 70, -56], [-sd * 84, -30], [-sd * 88, 4], [-sd * 84, 38], [-sd * 74, 62], [-sd * 62, 54], [-sd * 60, 22], [-sd * 58, -8], [-sd * 50, -30], [-sd * 30, -44]], cp);
    if (pelo === "rizos") { for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = 66; disco(p, G, Math.cos(a) * r, -10 + Math.sin(a) * r * 0.9, 20, 18, cp, 3); } disco(p, G, 0, -10, 70, 62, cp, 0); }
    if (pelo === "cerquillo" || pelo === "mediacola") forma(p, G, [...arco(-54, 54, -8, 50), [58, 22], [56, 40], [44, 50], [30, 43], [-30, 43], [-44, 50], [-56, 40], [-58, 22]], cp);
  };
  o.cabeza = (p: Pen, G: any) => {
    prev.cabeza?.(p, G);
    if (pelo === "trenzas") for (const s of G.side ? [-1] : [-1, 1]) trenza(p, G, s, cp, ca);
    if (pelo === "colitas") for (const s of G.side ? [-1] : [-1, 1]) disco(p, G, s * 47, -18, 6.5, 6.5, ca, 2.4);
    if (pelo === "mono") p.stroke([[G.hx - 13 * G.u, G.hc - 46 * G.u], [G.hx + 13 * G.u, G.hc - 46 * G.u]], 4 * G.u, ca);
    const sd2 = G.side ? -1 : 1;
    if (pelo === "cola") disco(p, G, -sd2 * 40, -50, 7.5, 7.5, ca, 2.4);
    if (pelo === "cerquillo") { forma(p, G, [[-46, -24], [-48, -36], [-38, -48], [-20, -54], [0, -56], [20, -54], [38, -48], [48, -36], [46, -24], [32, -26], [16, -23], [0, -26], [-16, -23], [-32, -26]], c.colorCerquillo || cp, 3); for (const x of [-24, -8, 8, 24]) p.stroke([[G.hx + x * G.u, G.hc - 44 * G.u], [G.hx + (x + 1) * G.u, G.hc - 30 * G.u]], 2.4 * G.u, "rgba(0,0,0,0.25)"); }
    if (pelo === "mediacola") { disco(p, G, 0, -62, 15, 11, cp, 3); p.stroke([[G.hx - 9 * G.u, G.hc - 54 * G.u], [G.hx + 9 * G.u, G.hc - 54 * G.u]], 4 * G.u, ca); }
    if (pelo === "dosmonos") for (const s of G.side ? [-1] : [-1, 1]) { disco(p, G, s * 40, -50, 18, 17, cp, 3); p.stroke([[G.hx + s * 28 * G.u, G.hc - 40 * G.u], [G.hx + s * 34 * G.u, G.hc - 36 * G.u]], 4 * G.u, ca); }
    if (pelo === "panoleta") { forma(p, G, [[-60, -6], ...arco(-58, 58, -14, 52), [60, -6], [48, -20], [0, -30], [-48, -20]], ca, 3.2);
      for (let i = 0; i < 5; i++) disco(p, G, -36 + i * 18, -40 + Math.abs(i - 2) * 4, 3.5, 3.5, "#ffffff", 0);
      forma(p, G, [[sd2 * 56, -8], [sd2 * 78, -2], [sd2 * 72, 14], [sd2 * 58, 4]], ca, 3); forma(p, G, [[sd2 * 56, -8], [sd2 * 70, 18], [sd2 * 58, 26], [sd2 * 52, 6]], ca, 3); }
    if (acc === "parche") { const dx = G.side ? 19 : G.fx, ex = dx + 14; p.stroke([[G.hx + (ex - 14) * G.u, G.hc - 12 * G.u], [G.hx - 50 * G.u, G.hc - 26 * G.u]], 3.2 * G.u, INK); p.stroke([[G.hx + (ex + 12) * G.u, G.hc - 10 * G.u], [G.hx + 52 * G.u, G.hc - 16 * G.u]], 3.2 * G.u, INK); disco(p, G, ex, 0, 12, 10.5, INK, 2); }
    if (acc === "lentes") { const dx = G.side ? 19 : G.fx, grande = c.cara === "sorpresa" || c.cara === "asustado", r = grande ? 14.5 : 12.5, sep = grande ? 15 : 14;
      for (const s of [-1, 1]) disco(p, G, dx + s * sep, 0, r, r, grande ? "rgba(255,255,255,0)" : "rgba(255,255,255,0.28)", grande ? 2.4 : 3);
      p.stroke([[G.hx + (dx - 2) * G.u, G.hc - 2 * G.u], [G.hx + (dx + 2) * G.u, G.hc - 2 * G.u]], 3 * G.u, INK); }
    if (acc === "lazo") { for (const s of [-1, 1]) forma(p, G, [[28, -42], [28 + s * 20, -55], [28 + s * 20, -29]], ca, 3); disco(p, G, 28, -42, 6, 6, ca, 2.6); }
    if (acc === "flor") { for (let a = 0; a < 5; a++) disco(p, G, 32 + 9 * Math.cos(a * 1.257), -38 + 9 * Math.sin(a * 1.257), 7, 7, ca, 2.2); disco(p, G, 32, -38, 5, 5, "#ffd93d", 2); }
    if (acc === "diadema") { p.arc(G.hx, G.hc - 4 * G.u, 48 * G.u, 43 * G.u, 215, 325, 11 * G.u); p.arc(G.hx, G.hc - 4 * G.u, 48 * G.u, 43 * G.u, 215, 325, 7 * G.u, ca); }
    if (acc === "sombrerito") { const G0 = G; G = { ...G0, hc: G0.hc + 7 * G0.u }; forma(p, G, [...arco(-34, 34, -42, 30), [34, -42]], "#f4e3b5"); forma(p, G, [[-33, -52], [33, -52], [34, -42], [-34, -42]], ca, 2.4); disco(p, G, 0, -38, 58, 9, "#f4e3b5", 3.4); disco(p, G, 30, -48, 7, 7, ca, 2.4); G = G0; }
    if (acc === "casco") { const cc = c.colorAcc || "#ffc93c"; disco(p, G, G.side ? 8 : 0, -30, 56, 8, cc, 3); disco(p, G, G.side ? 30 : G.fx || 0, -42, 9, 9, "#fff3b0", 2.4); }
    if (acc === "cofia") { forma(p, G, [...arco(-46, 46, -24, 42), ...arco(40, -40, -26, 14)], "#ffffff", 3); for (let i = 0; i <= 6; i++) disco(p, G, -36 + i * 12, -27 - 12 * Math.sin((Math.PI * i) / 6), 6, 6, "#ffffff", 1.8); }
  };
  if (fem && (c.ropa === "moderno" || c.ropa === "traje")) mujer(o, c);
  if (c.piernas === "palo") o.palo = true; if (c.piernas === "palo1") o.palo1 = true;
  return o;
}
export const BASE3D = EPOCA;
/** ropa moderna de mujer: blusa entallada con cintura y falda a la rodilla o pantalón */
function mujer(o: any, c: any) {
  const col = o.jacket, falda_ = (c.abajo || "falda") === "falda", abajo = falda_ ? (c.ropa === "traje" ? (c.colorAbajo || mul(col, [0.72, 0.72, 0.8])) : (c.colorAbajo || "#3b5ba9")) : (c.colorAbajo || o.pants); // colorAbajo (14 dic. 2026)
  o.talle = 0.84; o.manga = col; o.pants = falda_ ? o.skin : abajo;
  o.torso = (p: Pen, G: any) => {
    const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.8 : 1, x = X(G), cy = tb - 30 * u;
    const q = (s: number, k: number, y: number): P2 => [tcx + s * ta * k * w, y];
    if (falda_) panel(p, G, [q(-1, 0.82, cy), q(1, 0.82, cy), q(1, 1.18, tb + 0.04 * HH), q(1, 1.34, tb + 0.4 * HH), q(-1, 1.34, tb + 0.4 * HH), q(-1, 1.18, tb + 0.04 * HH)], abajo);
    else panel(p, G, [q(-1, 0.84, cy), q(1, 0.84, cy), q(1, 1.14, tb + 2 * u), q(-1, 1.14, tb + 2 * u)], abajo);
    p.band([q(-1, 0.84, cy), q(1, 0.84, cy)], ROJO, 7 * u, 2 * u);
    p.poly([[x - 13 * u, chin - 4 * u], [x + 13 * u, chin - 4 * u], [x, chin + 17 * u]], o.skin, 2.4 * u);
    if (c.ropa === "traje") for (const s of [-1, 1]) p.stroke([[x + s * 15 * u, chin - 3 * u], [x, chin + 30 * u], [x, cy - 4 * u]], 2.4 * u, INK);
    botones(p, G, c.ropa === "traje" ? [38, 50] : [27, 41]);
  };
}
