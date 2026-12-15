// Personajes planos del 3D (motor MIT github.com/mromidev/claude-animated-shorts + parches de videos-3d). Generado: no editar a mano.
var PLANO = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../tmp/tmp.fSd0P6XhWS/plano.ts
  var plano_exports = {};
  __export(plano_exports, {
    dibujar: () => dibujar,
    soporta: () => soporta
  });

  // ../../tmp/tmp.fSd0P6XhWS/toon.ts
  var INK = "#241726";
  var SKIN = "#ffe2c2";
  var WHITE = "#ffffff";
  var MOUTH = "#5a1e28";
  var TONGUE = "#e86e78";
  var SH_SKIN = [0.96, 0.86, 0.84];
  var SH_CLOTH = [0.64, 0.66, 0.74];
  var SH_FELT = [0.62, 0.62, 0.7];
  var ROJO = "#d93a34";
  var conSello = (o) => ({ ...o, sello: true, buttons: ROJO, cuff: ROJO });
  var rad = (d) => d * Math.PI / 180;
  var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  var mul = (c, m) => {
    const n = parseInt(c.slice(1), 16);
    const ch = (v, k) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
    return `#${ch(n >> 16 & 255, m[0])}${ch(n >> 8 & 255, m[1])}${ch(n & 255, m[2])}`;
  };
  var shade = (c, k) => mul(c, [k, k, k]);
  var mix = (a, b, t) => {
    const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
    const ch = (s) => Math.round((A >> s & 255) * (1 - t) + (B >> s & 255) * t).toString(16).padStart(2, "0");
    return `#${ch(16)}${ch(8)}${ch(0)}`;
  };
  var rnd = (seed, k) => {
    const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  var rotPts = (pts, a, cx, cy) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
  var rotAbout = (q, a, c) => rotPts([q], a, c[0], c[1])[0];
  var lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  var curve = (a, k, b, n = 10) => {
    const c = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, s = 1 - t;
      out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
    }
    return out;
  };
  var RIFLEMAN = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
  var OFFICER = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
  var SKINS = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067"];
  var EPOCA = {
    chino: { jacket: "#2f6f8f", dress: "#2f6f8f", pants: "#2a2a33", boots: INK, style: "robe", trim: "#e8c45a", sash: "#c8322e", sleeve: 1.9, hat: "futou", beard: "#2a2428", beardStyle: "long", moustache: "#2a2428" },
    china: { jacket: "#d24f6a", dress: "#d24f6a", pants: "#2a2a33", boots: INK, style: "robe", trim: "#f0c94f", sash: "#3a6fb0", sleeve: 1.9, hat: "hair", hair: "#1f1b24", hairStyle: "bun" },
    kimono: { jacket: "#4b6fb0", dress: "#4b6fb0", pants: "#2a2a33", boots: "#f1efe6", style: "kimono", trim: "#f1efe6", sash: "#e8c45a", pattern: "#f2a7c0", sleeve: 2.1, hat: "hair", hair: "#1f1b24", hairStyle: "bun" },
    samurai: { jacket: "#8e2a2a", pants: "#2a2a33", boots: INK, style: "samurai", trim: "#f0c94f", hat: "kabuto", sword: true, moustache: "#1f1b24", brows: "#1f1b24" },
    rey: { jacket: "#3a5ab0", pants: "#2c2f3a", boots: "#5a3b2a", hat: "crown", hair: "#8a5a34", cape: "#b3263a", ermine: true, beard: "#8a5a34", moustache: "#8a5a34", build: "stout", buttons: "#e8c45a" },
    reina: { jacket: "#7a2a7a", dress: "#7a2a7a", pants: "#2c2f3a", boots: "#5a3b2a", dressStyle: "queen", trim: "#b74fb7", hat: "crown", hair: "#c98a4a", hairStyle: "long", cape: "#b3263a", ermine: true },
    romano: { jacket: "#c9a24a", pants: "#7a4b2a", boots: "#7a4b2a", style: "roman", trim: "#c8322e", hat: "galea", cape: "#c8322e", spear: true, shield: "roman" },
    medieval: { jacket: "#aeb5bd", pants: "#6f767e", boots: "#4a3426", style: "knight", trim: "#2f4a86", pattern: "#f1efe6", hat: "helm", sword: true, shield: "knight" },
    dama1800: { jacket: "#8fb4d9", dress: "#8fb4d9", pants: "#2c2f3a", boots: "#5a3b2a", dressStyle: "lady", trim: "#e8f0fa", hat: "hair", hair: "#6b4a2b", hairStyle: "bun" },
    princesa: { jacket: "#5aa36b", dress: "#5aa36b", pants: "#2c2f3a", boots: "#5a3b2a", dressStyle: "princess", trim: "#f0c94f", sleeve: 1.6, hat: "tiara", hair: "#e3b55a", hairStyle: "long" },
    campesino: { jacket: "#a0784a", pants: "#6b5a3a", boots: "#4a3426", style: "peasant", hat: "straw", trim: "#c49a63", beard: "#5a3b2a", beardStyle: "full" },
    campesina: { jacket: "#c46a4a", dress: "#8a6a40", pants: "#2c2f3a", boots: "#4a3426", hat: "bonnet" },
    caballero1800: { jacket: "#2c3550", pants: "#c9b48a", boots: INK, style: "frock", vest: "#b8963a", hat: "tophat", moustache: "#4a3020" },
    noble1700: { jacket: "#3a7a8a", pants: "#f1efe6", boots: INK, style: "noble", trim: "#f0c94f", vest: "#f2e3b5", cuff: "#f2e3b5", hat: "hair", hair: "#f4f1ea", hairStyle: "wig" }
  };
  var Pen = class {
    g;
    ol = 12;
    /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
    rot = null;
    constructor(g) {
      this.g = g;
    }
    P(x, y) {
      if (!this.rot) return [x, y];
      const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
      return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
    }
    path(pts, close) {
      const g = this.g;
      g.beginPath();
      pts.forEach((p, i) => {
        const [x, y] = this.P(p[0], p[1]);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      });
      if (close) g.closePath();
    }
    /** filled shape with an ink outline; fill=null draws the outline only */
    poly(pts, fill, ol) {
      const g = this.g, w = ol ?? this.ol;
      this.path(pts, true);
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (w) {
        g.lineWidth = w;
        g.strokeStyle = INK;
        g.lineJoin = "round";
        g.stroke();
      }
    }
    ell(cx, cy, rx, ry, fill, ol, a0 = 0, a1 = 360, rot = 0) {
      this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
    }
    /** thick round-capped limb with an ink rim (effects, rope) */
    line(pts, fill, w, ink = true) {
      const g = this.g;
      g.lineCap = "round";
      g.lineJoin = "round";
      if (ink) {
        this.path(pts, false);
        g.strokeStyle = INK;
        g.lineWidth = w + 2 * this.ol * 0.9;
        g.stroke();
      }
      this.path(pts, false);
      g.strokeStyle = fill;
      g.lineWidth = w;
      g.stroke();
    }
    stroke(pts, w, fill = INK) {
      const g = this.g;
      g.lineCap = "round";
      g.lineJoin = "round";
      this.path(pts, false);
      g.strokeStyle = fill;
      g.lineWidth = w;
      g.stroke();
    }
    arc(cx, cy, rx, ry, a0, a1, w, fill = INK) {
      const pts = [];
      for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + (a1 - a0) * i / 24)), cy + ry * Math.sin(rad(a0 + (a1 - a0) * i / 24))]);
      this.stroke(pts, w, fill);
    }
    dot(cx, cy, r, fill = INK) {
      const [x, y] = this.P(cx, cy);
      this.g.beginPath();
      this.g.arc(x, y, r, 0, Math.PI * 2);
      this.g.fillStyle = fill;
      this.g.fill();
    }
    /** draw with a closed shape as clip */
    clip(pts, fn) {
      const g = this.g;
      g.save();
      this.path(pts, true);
      g.clip();
      fn();
      g.restore();
    }
    /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
     *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
    shadedFill(pts, base2, shadow, light, R, shift = 0.45, r0 = 1.05, r1 = 1.25) {
      const g = this.g, n = pts.length;
      let cx = 0, cy = 0;
      for (const [x, y] of pts) {
        cx += x / n;
        cy += y / n;
      }
      const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
      const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
      gr.addColorStop(0, base2);
      gr.addColorStop(r0 / r1, base2);
      gr.addColorStop(1, shadow);
      this.path(pts, true);
      g.fillStyle = gr;
      g.fill();
    }
    /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
    gradFill(pts, base2, shadow, light, flat = 0.22) {
      const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
      let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
      for (const [x, y] of pts) {
        cx += x / n;
        cy += y / n;
        const d = x * dx + y * dy;
        lo = Math.min(lo, d);
        hi = Math.max(hi, d);
      }
      const dc = cx * dx + cy * dy;
      const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
      const gr = g.createLinearGradient(ax, ay, bx, by);
      gr.addColorStop(0, base2);
      gr.addColorStop(flat, base2);
      gr.addColorStop(1, shadow);
      this.path(pts, true);
      g.fillStyle = gr;
      g.fill();
    }
    /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
    inkRing(pts, w0, thick, k = 0.45, col = INK) {
      const n = pts.length;
      let cx = 0, cy = 0;
      for (const [x, y] of pts) {
        cx += x / n;
        cy += y / n;
      }
      const out = [], inn = [];
      pts.forEach((q, i) => {
        const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
        let nx = b[1] - a[1], ny = a[0] - b[0];
        const l = Math.hypot(nx, ny) || 1;
        nx /= l;
        ny /= l;
        const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
        out.push([q[0] + nx * h, q[1] + ny * h]);
        inn.push([q[0] - nx * h, q[1] - ny * h]);
      });
      const g = this.g;
      const trace = (r) => {
        r.forEach(([x0, y0], i) => {
          const [x, y] = this.P(x0, y0);
          if (i) g.lineTo(x, y);
          else g.moveTo(x, y);
        });
        g.closePath();
      };
      g.beginPath();
      trace(out);
      trace(inn.reverse());
      g.fillStyle = col;
      g.fill("evenodd");
    }
    /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
    band(pts, fill, w, rim, cap = "butt") {
      const g = this.g;
      g.lineCap = cap;
      g.lineJoin = "round";
      this.path(pts, false);
      g.strokeStyle = INK;
      g.lineWidth = w + 2 * rim;
      g.stroke();
      this.path(pts, false);
      g.strokeStyle = fill;
      g.lineWidth = w;
      g.stroke();
      g.lineCap = "round";
    }
  };
  var ellPts = (cx, cy, rx, ry, a0 = 0, a1 = 360, rot = 0, n = 48) => {
    const r = rad(rot), pts = [];
    for (let i = 0; i <= n; i++) {
      const a = rad(a0 + (a1 - a0) * i / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
      pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
    }
    return pts;
  };
  var rrect = (x0, y0, x1, y1, r, n = 8) => {
    const pts = [];
    for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
      for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + 90 * i / n)), cy + r * Math.sin(rad(a + 90 * i / n))]);
    return pts;
  };
  var taper = (p, a, b, wa, wb, col = INK) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    p.poly([
      [a[0] + nx * wa / 2, a[1] + ny * wa / 2],
      [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
      [b[0] - nx * wb / 2, b[1] - ny * wb / 2],
      [a[0] - nx * wa / 2, a[1] - ny * wa / 2]
    ], col, 0);
    p.dot(a[0], a[1], wa / 2, col);
    p.dot(b[0], b[1], wb / 2, col);
  };
  var blobPts = (cx, cy, B, n = 72) => {
    const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
      let X2 = Math.sign(c) * Math.abs(c) ** e;
      const Y = Math.sign(s) * Math.abs(s) ** e;
      X2 *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X2));
      const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
      const x = B.a * X2 * r, y = B.b * Y * r;
      pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
    }
    return pts;
  };
  var headBlob = (seed, a = 118, facing = 0) => ({
    a,
    b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
    nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5),
    nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
    egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
    asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
    rot: rad(8 * (rnd(seed, 7) - 0.5)),
    noise: 8e-3,
    seed
  });
  var thickAngle = (light) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
  var DEF_LIGHT = rad(-120);
  var FACE = {
    feliz: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smileWide" },
    serio: { eye: ["dot", "dot"], brow: [2, 0], mouth: "dash" },
    triste: { eye: ["dot", "dot"], brow: [-6, 4], mouth: "frown" },
    preocupado: { eye: ["small", "small"], brow: [-7, 3], mouth: "wave" },
    angry: { eye: ["glare", "glare"], brow: [9, -5], mouth: "teeth" },
    sly: { eye: ["slit", "lid"], brow: [6, 3], brow2: [-2, -4], mouth: "smirk" },
    scared: { eye: ["shock", "shock"], brow: [-10, 1], mouth: "wave" },
    neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
    stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
    grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
    laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
    whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
    nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
    shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
    relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
    relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
    dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
    pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
    smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
    smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
    lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" }
  };
  var halfLid = (k) => k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k;
  var eyeKind = (k, lid) => lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
  var lidOf = (b) => b === true ? 1 : Number(b) || 0;
  var BRILLO = false;
  var eye = (p, kind, x, ey, u, side, look, skin) => {
    const lx = x + look * 3 * u, lw = 3.8 * u;
    switch (kind) {
      case "dot":
        p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0);
        if (BRILLO) p.ell(lx - 1.2 * u, ey - 2.2 * u, 1.5 * u, 1.7 * u, WHITE, 0);
        break;
      case "glare":
        p.ell(lx, ey + u, 4.4 * u, 6 * u, INK, 0);
        p.poly([[x + side * 11 * u, ey - 7.5 * u], [x - side * 11 * u, ey - 7.5 * u], [x - side * 11 * u, ey - 0.5 * u], [x + side * 11 * u, ey - 6 * u]], skin, 0);
        p.stroke([[x + side * 9 * u, ey - 6 * u], [x - side * 8 * u, ey - 1 * u]], 3.4 * u);
        break;
      case "small":
        p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0);
        break;
      case "lid":
        p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180);
        p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw);
        break;
      case "slit":
        p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180);
        p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw);
        break;
      case "happy":
        p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw);
        break;
      case "dash":
        p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw);
        break;
      case "squeeze":
        p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw);
        break;
      case "shock":
      case "shockHalf":
        p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u);
        p.dot(lx - side * 1.5 * u, ey + 1.5 * u, (BRILLO ? 4.6 : 3) * u);
        if (BRILLO) p.ell(lx - side * 1.5 * u - 1.5 * u, ey - 0.2 * u, 1.8 * u, 1.8 * u, WHITE, 0);
        if (kind === "shockHalf") {
          p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360);
          p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u);
        }
        break;
      default: {
        const s = [];
        for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
        p.stroke(s, 2.4 * u);
      }
    }
  };
  var dmouth = (p, mx, y, rx, ry, u, tongue = false) => {
    p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
    p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
    if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
    p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
  };
  var mouth = (p, kind, mx, my, u, k = 1) => {
    const mw = 4 * u;
    switch (kind) {
      case "dash":
        p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw);
        break;
      case "frown":
        p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw);
        break;
      case "smirk":
        p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw);
        break;
      case "smile":
        p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
        break;
      case "smileWide":
        p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw);
        break;
      case "grin":
        dmouth(p, mx, my - u, 12 * u * k, 8 * u, u);
        break;
      case "laugh":
        dmouth(p, mx, my, 16 * u * k, 11 * u, u, true);
        break;
      case "o":
        p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u);
        break;
      case "O":
        p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u);
        break;
      case "wave": {
        const s = [];
        for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]);
        p.stroke(s, 3 * u);
        break;
      }
      case "teeth":
        p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
        for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
        break;
      case "lick":
        p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
        p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u);
        break;
    }
  };
  var cejaDe = (o) => o.brows ?? o.hair ?? o.moustache ?? "#4a3020";
  var panueloVa = (o) => !o.sinPanuelo && !o.ermine && !esMujer(o) && !["knight", "roman", "samurai"].includes(o.style ?? "");
  var panuelo = (p, x, chin, u) => {
    p.poly([[x - 24 * u, chin + 1 * u], [x + 24 * u, chin + 1 * u], [x, chin + 29 * u]], ROJO, 3.4 * u);
    p.ell(x, chin + 5 * u, 6 * u, 5 * u, ROJO, 3 * u);
  };
  var suela = (p, a, b, w, u) => {
    const d = w * 0.43;
    p.band([[a[0], a[1] + d], [b[0], b[1] + d]], ROJO, 3.2 * u, 1.8 * u, "round");
  };
  var bigote = (p, mx, y, u, col) => {
    for (const s of [-1, 1]) {
      const fin = [mx + s * 23 * u, y + 5 * u];
      const pts = curve([mx, y], [mx + s * 10 * u, y - 0.6 * u], fin).concat(curve(fin, [mx + s * 11 * u, y + 4.8 * u], [mx, y + 2.8 * u]));
      p.poly(pts, col, 1.5 * u);
    }
  };
  var esMujer = (o) => !!o.dressStyle || !!o.dress && !o.moustache && !o.beard;
  var brazoSello = (p, o, c, w, col, skin, u) => {
    p.ell(c[0][0], c[0][1] + 1 * u, w * 0.72, w * 0.72, col, 2 * u);
    p.stroke(c, w + 3.6 * u, INK);
    p.stroke(c, w, col);
    if (o.corta) {
      const q = c.slice(5);
      p.stroke(q, w - 0.6 * u + 3.6 * u, INK);
      p.stroke(q, w - 0.6 * u, skin);
      const [x, y] = c[5], [x2, y2] = c[6], l = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / l, ny = (x2 - x) / l, h = w / 2 + 1.4 * u;
      p.stroke([[x + nx * h, y + ny * h], [x - nx * h, y - ny * h]], 2.4 * u, INK);
    }
    p.ell(c[0][0], c[0][1] + 1 * u, w * 0.5, w * 0.5, col, 0);
  };
  var pantalon = (p, o, tcx, torsoBot, hw, pies, u) => {
    const top = torsoBot - 26 * u, cr = torsoBot + 17 * u, [L, R] = pies, w = 12.5 * u;
    const lado = (f, s) => {
      const alto = Math.max(0, 971 - f[1]), ky = (cr + f[1]) / 2 - alto * 0.1, kx = (f[0] + tcx + s * 22 * u) / 2 + s * alto * 0.16;
      return { k: [kx, ky], alto,
        fuera: curve([tcx + s * hw, torsoBot + 2 * u], [kx + s * 17 * u, ky - 12 * u], [f[0] + s * w, f[1] - 4 * u], 12),
        dentro: curve([f[0] - s * w * 0.9, f[1] - 4 * u], [tcx + s * 8 * u, ky], [tcx + s * 6.5 * u, cr + 11 * u], 12)
      };
    };
    const a = lado(L, -1), b = lado(R, 1);
    const pts = [
      [tcx - hw * 0.98, top],
      ...curve([tcx - hw * 0.98, top], [tcx - hw * 1.03, top + 14 * u], a.fuera[0]),
      ...a.fuera,
      ...a.dentro,
      ...Array.from({ length: 17 }, (_, i) => [tcx - 6.5 * u * Math.cos(i / 16 * Math.PI), cr + 11 * u - 11 * u * Math.sin(i / 16 * Math.PI)]),
      ...[...b.dentro].reverse(),
      ...[...b.fuera].reverse(),
      ...curve(b.fuera[0], [tcx + hw * 1.03, top + 14 * u], [tcx + hw * 0.98, top])
    ];
    p.poly(pts, o.pants, 3.6 * u);
    p.stroke([[tcx - hw * 0.98, top + 7.5 * u], [tcx + hw * 0.98, top + 7.5 * u]], 1.6 * u);
    if (o.espalda) for (const [q, s] of [[a, -1], [b, 1]]) { const [kx, ky] = q.k, kx2 = kx - s * 3 * u, dobla = Math.min(1, q.alto / (40 * u));
      if (dobla > 0.2) p.ell(kx2, ky + 3 * u, 9 * u, (4 + 5 * dobla) * u, mul(o.pants, 0.72), 0);
      p.stroke(curve([kx2 - 8 * u, ky], [kx2, ky + (3 + 5 * dobla) * u], [kx2 + 8 * u, ky], 8), 1.5 * u, "rgba(30,30,36,0.55)"); }
    if (o.espalda) { for (const s of [-1, 1]) p.poly([[tcx + s * 0.18 * hw, top + 13 * u], [tcx + s * 0.78 * hw, top + 13 * u], [tcx + s * 0.74 * hw, top + 30 * u], [tcx + s * 0.22 * hw, top + 30 * u]], null, 1.4 * u); p.stroke([[tcx, top + 8 * u], [tcx, cr + 6 * u]], 1.3 * u); }
    else p.stroke([[tcx, top + 8 * u], [tcx, top + 22 * u]], 1.3 * u);
  };
  var capaAtras = (p, o, tcx, chin, torsoBot, sole, W, HH, u, light) => {
    const short = o.style === "roman", cy0 = chin + 0.04 * HH, cyb = short ? torsoBot + 0.5 * HH : sole - 0.1 * HH, cw = short ? 0.5 * W : 0.72 * W;
    const cp = [[tcx - 0.42 * W, cy0], [tcx + 0.42 * W, cy0], [tcx + cw, cyb]];
    for (let i = 1; i < 8; i++) cp.push([tcx + cw - 2 * cw * i / 8, cyb + (i % 2 ? 6 : 0) * u]);
    cp.push([tcx - cw, cyb]);
    p.gradFill(cp, o.cape, mul(o.cape, SH_CLOTH), light);
    if (o.ermine) p.clip(cp, () => {
      p.band([[tcx - cw - 10 * u, cyb - 0.06 * HH], [tcx + cw + 10 * u, cyb - 0.06 * HH]], "#f6f3ea", 0.13 * HH, 0);
      for (let i = -6; i <= 6; i++) p.ell(tcx + i * 0.12 * W, cyb - 0.06 * HH, 1.6 * u, 3.4 * u, INK, 0);
    });
    p.inkRing(cp, 5 * u, thickAngle(light));
  };
  var tunicaReal = (p, o, tcx, torsoBot, hw, u, light) => {
    const top = torsoBot - 26 * u, fin = torsoBot + 44 * u, col = o.jacket, oro = "#f0c94f";
    const f = [[tcx - hw * 0.98, top], [tcx + hw * 0.98, top], [tcx + hw * 1.22, fin], [tcx - hw * 1.22, fin]];
    p.gradFill(f, col, mul(col, SH_CLOTH), light);
    p.clip(f, () => {
      p.band([[tcx - hw * 1.4, fin - 5 * u], [tcx + hw * 1.4, fin - 5 * u]], oro, 10 * u, 1.6 * u);
      p.band([[tcx, top], [tcx, fin - 10 * u]], oro, 8 * u, 1.6 * u);
      for (const k of [18, 34, 50]) p.ell(tcx, top + k * u, 2.6 * u, 2.6 * u, ROJO, 1.2 * u);
    });
    p.poly(f, null, 3.8 * u);
    p.band([[tcx - hw, top + 2 * u], [tcx + hw, top + 2 * u]], oro, 9 * u, 2 * u);
    p.ell(tcx, top + 2 * u, 7.5 * u, 7.5 * u, ROJO, 2.4 * u);
  };
  var sombrero = (p, o, hp, H, cx, hc, light, seed, facing, side, u) => {
    if (!o.sello) return hatOn(p, o, hp, H, cx, hc, light, seed, facing, side);
    const q = { ...o, fringe: Math.min(o.fringe ?? 0.42, 0.19) };
    const sube = ["tophat", "straw", "helm", "shako", "shako_tall", "bicorne", "mortarboard", "galea", "kabuto", "futou"].includes(o.hat ?? "") ? (o.hat === "helm" ? 15 : 10) * u : 0;
    const neto = sube - (o.bajar ?? 0) * u;
    if (!neto) return hatOn(p, q, hp, H, cx, hc, light, seed, facing, side);
    const g = p.g, [, y0] = p.P(cx, hc), [, y1] = p.P(cx, hc - neto);
    g.save();
    g.translate(0, y1 - y0);
    hatOn(p, q, hp, H, cx, hc, light, seed, facing, side);
    g.restore();
  };
  var faceFront = (p, cx, cy, W, expr, facing, look, lid, brim, skin, moustache, stout = false, X2 = {}) => {
    const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
    const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
    for (const side of [-1, 1]) {
      const x = fx + side * ex;
      const picaro = X2.sello && expr === "sly";
      const kind = eyeKind(picaro ? "lid" : F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
      BRILLO = !!X2.sello;
      eye(p, kind, x, ey, u, side, picaro ? 0.8 : look, skin);
      BRILLO = false;
      if (X2.fem && kind !== "happy" && kind !== "squeeze") {
        const g0 = kind === "shock" || kind === "shockHalf", ax = g0 ? 9 : 4, ay = g0 ? -7 : kind === "dot" || kind === "small" ? -3.5 : -1;
        p.stroke([[x + side * ax * u, ey + ay * u], [x + side * (ax + 6) * u, ey + (ay - 4) * u]], 2.3 * u);
        p.stroke([[x + side * (ax + 1) * u, ey + (ay + 3) * u], [x + side * (ax + 7.5) * u, ey + (ay + 1.5) * u]], 2.3 * u);
      }
      const [dI, dO] = F.brow2 && side === (facing || 1) ? F.brow2 : F.brow, by = ey - (brim ? 17 : 20) * u;
      const bw = X2.sello ? 8.5 : X2.brows ? 8 : expr === "angry" ? 6.5 : 5, bc = X2.sello ? X2.cejaCol : X2.brows ?? INK;
      const alza = X2.sello && side === (facing || 1) && expr !== "angry" && expr !== "scared" ? -5 * u : 0;
      if ((kind === "shock" || kind === "shockHalf") && expr !== "scared" && !X2.sello) p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
      else if (X2.sello) {
        const dentro = side === -1 ? 3 : 3.5, alza2 = expr === "angry" || expr === "scared" || expr === "triste" || expr === "preocupado" ? 0 : side === (facing || 1) ? -5 : 0;
        const k = expr === "angry" ? 0 : expr === "scared" || expr === "triste" || expr === "preocupado" ? 2 : 4.8;
        let yi = -10.5 + dI * 0.8 + alza2 + (expr === "scared" ? -5 : 0), yo = -9.5 + dO * 0.8 + alza2 + (expr === "scared" ? -2 : 0);
        const baja2 = Math.max(0, -17 - Math.min(yi, yo));
        yi += baja2;
        yo += baja2;
        const A = [x - side * 9 * u, ey + yi * u], B = [x + side * 11 * u, ey + yo * u];
        const c = curve(A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - k * u], B, 14);
        p.stroke(c, (X2.fem ? 3.2 : expr === "angry" ? 6 : 5.2) * u, shade(bc, 0.74));
      } else {
        const sube = expr === "scared" ? -6 * u : 0, y0 = by + alza + dI * u + sube, y1 = by + alza + dO * u + sube;
        const baja2 = X2.sello ? Math.max(0, ey - 26 * u - Math.min(y0, y1)) : 0;
        taper(p, [x - side * 8.5 * u, y0 + baja2], [x + side * 9.5 * u, y1 + baja2], bw * u, bw / 2 * u, bc);
      }
    }
    const mx = cx + 8 * u * facing, my = cy + 20 * u;
    const ojon = X2.sello && (expr === "shock" || expr === "scared") ? 1 : 0;
    if (X2.beard) beardFront(p, mx, cy + ojon * 5 * u, u, X2.beard, X2.beardStyle ?? "full");
    const abierta = F.mouth === "O" || F.mouth === "laugh";
    const baja = !X2.sello ? 0 : F.mouth === "O" ? moustache ? 4.5 : 4 : F.mouth === "laugh" ? moustache ? 4 : -1 : moustache ? 6 : 0;
    const hb = typeof globalThis !== "undefined" && globalThis.BOCA_HABLA != null ? globalThis.BOCA_HABLA : null; // boca que se mueve con la voz (0 cerrada .. 1 abierta)
    if (typeof hb === "string") { // formas de boca de Rhubarb Lip Sync (A..H, X), 14 dic. 2026
      const y0 = my + (moustache && X2.sello ? 5 : 1) * u, full = (rx, ry, dy = 0) => { p.ell(mx, y0 + dy * u, rx * u, ry * u, MOUTH, 0); p.ell(mx, y0 + dy * u, rx * u, ry * u, null, 3 * u); };
      if (hb === "X") mouth(p, "smile", mx, my + (moustache && X2.sello ? 6 : 0) * u, u, 0.9);
      else if (hb === "A") p.stroke([[mx - 8 * u, y0 + 2 * u], [mx + 8 * u, y0 + 2 * u]], 4.4 * u);
      else if (hb === "B") dmouth(p, mx, y0, 10 * u, 5.5 * u, u);
      else if (hb === "C") dmouth(p, mx, y0, 11.5 * u, 10 * u, u);
      else if (hb === "D") dmouth(p, mx, y0, 13 * u, 15 * u, u, true);
      else if (hb === "E") full(7.5, 8, 4);
      else if (hb === "F") full(5, 5.5, 4);
      else if (hb === "G") { dmouth(p, mx, y0, 9 * u, 6 * u, u); p.stroke([[mx - 7 * u, y0 + 5 * u], [mx + 7 * u, y0 + 5 * u]], 3 * u); }
      else dmouth(p, mx, y0, 10.5 * u, 11 * u, u, true);
    } else if (hb != null) { if (hb < 0.08) mouth(p, "smile", mx, my + (moustache && X2.sello ? 6 : 0) * u, u, 0.9); else dmouth(p, mx, my + (moustache && X2.sello ? 5 : 1) * u, (8 + 6 * hb) * u, (3.5 + 14 * hb) * u, u, hb > 0.4); }
    else mouth(p, F.mouth, mx, my + (baja + ojon * 3) * u, u, X2.sello && F.mouth === "O" ? 0.68 : X2.sello && F.mouth === "laugh" ? 0.82 : 1);
    if (moustache && X2.sello) bigote(p, mx, cy + ((abierta ? 14 : 16.5) + ojon * 3) * u, u, moustache);
    else if (moustache) for (const s of [-1, 1])
      taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous" || expr === "scared" || expr === "preocupado") p.ell(cx + (X2.sello ? 36 : 40) * u * (facing || 1), cy + (X2.sello ? 3 : -22) * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
    if (expr === "scared") {
      p.ell(cx - (X2.sello ? 36 : 42) * u * (facing || 1), cy + (X2.sello ? 7 : -12) * u, 2.6 * u, 4.4 * u, "#9fd4ff", 2 * u);
      for (const s of [-1, 1]) for (const k of [0, 1]) p.arc(cx + s * (58 + 7 * k) * u, cy - 4 * u, 4 * u, 9 * u, s > 0 ? -60 : 120, s > 0 ? 60 : 240, 2.2 * u);
    }
    if (expr === "angry") for (const k of [0, 1, 2]) {
      const vx = cx + (X2.sello ? 36 : 30) * u * (facing || 1), vy = cy - (X2.sello ? 9 : 40) * u;
      p.stroke([[vx - 6 * u + k * 6 * u, vy - 4 * u], [vx - 3 * u + k * 6 * u, vy + 4 * u]], 2.4 * u, "#d2453b");
    }
  };
  var beardFront = (p, mx, cy, u, col, st) => {
    const pts = [];
    if (st === "full") {
      for (let i = 0; i <= 20; i++) {
        const th = i / 20 * Math.PI, r = 1 + (i % 2 ? 0.05 : 0);
        pts.push([mx + 43 * u * Math.cos(th) * r, cy + 6 * u + 46 * u * Math.sin(th) * r]);
      }
      pts.push([mx - 30 * u, cy + 8 * u], [mx - 10 * u, cy + 13 * u], [mx + 10 * u, cy + 13 * u], [mx + 30 * u, cy + 8 * u]);
    } else if (st === "goatee") {
      pts.push([mx - 10 * u, cy + 27 * u], [mx + 10 * u, cy + 27 * u], [mx + 3 * u, cy + 46 * u], [mx - 3 * u, cy + 46 * u]);
    } else {
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, w = 18 * u * Math.sin(Math.PI * (0.15 + 0.85 * t)) * (1 - 0.55 * t);
        pts.push([mx + w, cy + 26 * u + 70 * u * t]);
      }
      for (let i = 16; i >= 0; i--) {
        const t = i / 16, w = 18 * u * Math.sin(Math.PI * (0.15 + 0.85 * t)) * (1 - 0.55 * t);
        pts.push([mx - w, cy + 26 * u + 70 * u * t]);
      }
    }
    p.poly(pts, col, 2.8 * u);
    if (st !== "goatee") for (const k of [-1, 0, 1]) p.stroke([[mx + k * 9 * u, cy + 34 * u], [mx + k * 7 * u, cy + (st === "long" ? 60 : 42) * u]], 1.4 * u, shade(col, 0.7));
  };
  var faceSide = (p, hx, hy, W, expr, lid, brim, skin, moustache, stout = false, X2 = {}) => {
    if (X2.sello) return faceFront(p, hx + 12 * W / 100, hy, W, expr, 1, 0.4, lid, brim, skin, moustache, stout, X2);
    const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
    const kind = eyeKind(F.eye[1], lid);
    eye(p, kind, ex, ey, u, 1, 0.6, skin);
    const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
    if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else if (X2.sello) p.stroke(curve([ex - 12 * u, ey - 12 * u + dO * 0.8 * u], [ex - 2 * u, ey - 16.5 * u + (dI + dO) * 0.4 * u], [ex + 9 * u, ey - 12 * u + dI * 0.8 * u], 14), 5.2 * u, shade(X2.cejaCol, 0.74));
    else taper(p, [ex + 8 * u, by + dI * u + (X2.sello ? 4 * u : 0)], [ex - 7 * u, by - u + dO * u + (X2.sello ? 4 * u : 0)], (X2.sello ? 8.5 : 5) * u, (X2.sello ? 4.2 : 2.5) * u, X2.sello ? X2.cejaCol : INK);
    if (!X2.sello) p.stroke([[hx + 44 * u, hy + 4 * u], [hx + 47.5 * u, hy + 9 * u], [hx + 43 * u, hy + 10 * u]], 3 * u);
    if (X2.beard) p.poly(X2.beardStyle === "long" ? [[hx + 20 * u, hy + 22 * u], [hx + 42 * u, hy + 24 * u], [hx + 30 * u, hy + 90 * u]] : X2.beardStyle === "goatee" ? [[hx + 28 * u, hy + 27 * u], [hx + 40 * u, hy + 27 * u], [hx + 34 * u, hy + 44 * u]] : [[hx - 5 * u, hy + 6 * u], [hx + 44 * u, hy + 18 * u], [hx + 36 * u, hy + 50 * u], [hx + 5 * u, hy + 44 * u]], X2.beard, 2.8 * u);
    const hbS = globalThis.BOCA_HABLA ?? null; // boca de perfil que habla (14 dic. 2026)
    if (hbS != null) {
      const mx = hx + 33 * u, y0 = hy + (X2.sello && moustache ? 24 : 20) * u, k = 0.62, full = (rx, ry, dy = 0) => { p.ell(mx, y0 + dy * u, rx * k * u, ry * k * u, MOUTH, 0); p.ell(mx, y0 + dy * u, rx * k * u, ry * k * u, null, 3 * u); };
      const v = typeof hbS === "string" ? hbS : hbS < 0.08 ? "X" : hbS < 0.3 ? "B" : hbS < 0.6 ? "C" : "D";
      if (v === "X") mouth(p, "smile", mx, hy + (X2.sello && moustache ? 25 : 21) * u, u, k);
      else if (v === "A") p.stroke([[mx - 8 * k * u, y0 + 2 * u], [mx + 8 * k * u, y0 + 2 * u]], 4.4 * u);
      else if (v === "B") dmouth(p, mx, y0, 10 * k * u, 5.5 * k * u, u);
      else if (v === "C") dmouth(p, mx, y0, 11.5 * k * u, 10 * k * u, u);
      else if (v === "D") dmouth(p, mx, y0, 13 * k * u, 15 * k * u, u, true);
      else if (v === "E") full(7.5, 8, 3);
      else if (v === "F") full(5, 5.5, 3);
      else if (v === "G") { dmouth(p, mx, y0, 9 * k * u, 6 * k * u, u); p.stroke([[mx - 7 * k * u, y0 + 4 * u], [mx + 7 * k * u, y0 + 4 * u]], 3 * u); }
      else dmouth(p, mx, y0, 10.5 * k * u, 11 * k * u, u, true);
    } else mouth(p, F.mouth, hx + 33 * u, hy + (X2.sello && moustache ? 25 : 21) * u, u, 0.62);
    if (moustache && X2.sello) p.poly(curve([hx + 44 * u, hy + 16 * u], [hx + 34 * u, hy + 12.5 * u], [hx + 22 * u, hy + 21 * u]).concat(curve([hx + 22 * u, hy + 21 * u], [hx + 34 * u, hy + 19 * u], [hx + 44 * u, hy + 18.5 * u])), moustache, 1.1 * u);
    else if (moustache) taper(p, [hx + 41 * u, hy + 13.5 * u], [hx + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
  };
  var BONNET = "#e9cf8f";
  var BONNET_BRIM = "#d6b46a";
  var hatBehind = (p, o, H, cx, hc, light, thick, ow, side) => {
    if (o.hair && o.hairStyle === "long" && o.hat !== "helm") {
      const u = H.a / 50, top = hc - H.b * 0.9, bot = hc + H.b * 1.55;
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const th = Math.PI + i / 14 * Math.PI;
        pts.push([cx + H.a * 1.08 * Math.cos(th), hc + H.b * 0.95 * Math.sin(th)]);
      }
      pts.push([cx + H.a * 1.12, bot - 10 * u]);
      for (let i = 0; i <= 6; i++) pts.push([cx + H.a * 1.12 - i / 6 * 2.24 * H.a, bot + (i % 2 ? 8 : 0) * u]);
      p.shadedFill(pts, o.hair, mul(o.hair, SH_FELT), light, H.a * 1.1);
      p.inkRing(pts, ow * 0.85, thick);
    }
    if (o.hat === "helm") {
      const bb2 = blobPts(cx, hc + 0.12 * H.b, { ...H, a: H.a * 1.16, b: H.b * 1.18, asym: 0, egg: -0.1, seed: H.seed + 5 });
      p.shadedFill(bb2, "#a4abb3", mul("#a4abb3", SH_CLOTH), light, H.a * 1.16);
      p.clip(bb2, () => {
        for (let y = -1.3; y < 1.4; y += 0.11) for (let x = -1.3; x < 1.3; x += 0.1)
          p.arc(cx + x * H.a + Math.round(y / 0.11) % 2 * 0.05 * H.a, hc + y * H.b, 0.04 * H.a, 0.03 * H.b, 0, 180, 0.012 * H.a, "#6f767e");
      });
      p.inkRing(bb2, ow * 0.85, thick);
      return;
    }
    if (o.hat !== "bonnet") return;
    const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
    p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
    p.inkRing(bb, ow * 0.85, thick);
  };
  var hatOn = (p, o, hp, H, cx, hc, light, seed, facing, side) => {
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
    const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5));
    if (o.hair && o.hat && !["hair", "cap", "bonnet", "galea", "helm", "kabuto", "futou", "tophat", "shako", "shako_tall", "bicorne", "mortarboard"].includes(o.hat))
      hatOn(p, { ...o, hat: "hair" }, hp, H, cx, hc, light, seed, facing, side);
    const R = (pts) => rotPts(pts, a, cx, hc);
    const sag = (yb, wb) => {
      const base2 = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        base2.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]);
      }
      return base2;
    };
    if (o.hat === "shako" || o.hat === "shako_tall") {
      const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
      const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
      p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
      if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
      p.poly(body, null, ow);
      const deg = a * 180 / Math.PI;
      if (side) {
        p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
        const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
        p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
      } else {
        const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
        p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg);
        const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
        p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg);
        p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
        const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
        p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
      }
    } else if (o.hat === "cap" && o.sello) {
      const yb = hc - 29 * u, col = o.cap, wb = 52 * u, top = Math.min(crown - 9 * u, yb - 30 * u);
      const dome = [];
      for (let i = 0; i <= 24; i++) {
        const th = Math.PI + i / 24 * Math.PI;
        dome.push([cx + wb * Math.cos(th), yb - 5 * u + (yb - 5 * u - top) * Math.sin(th)]);
      }
      p.shadedFill(R(dome), col, mul(col, SH_FELT), light, wb, 0.35);
      p.poly(R(dome), null, ow);
      p.poly(R(rrect(cx - wb - 3 * u, yb - 8 * u, cx + wb + 2 * u, yb + 4 * u, 4 * u)), ROJO, ow);
      const vis = curve([cx + 18 * u, yb - 5 * u], [cx + 52 * u, yb - 10 * u], [cx + 82 * u, yb - 1 * u]).concat(curve([cx + 82 * u, yb - 1 * u], [cx + 52 * u, yb + 5 * u], [cx + 18 * u, yb - 1 * u]));
      p.poly(R(vis), col, ow * 0.85);
    } else if (o.hat === "cap" || o.hat === "hair") {
      const cut = crown + (o.hat === "cap" ? 0.3 : o.fringe ?? 0.42) * HH;
      const keep = (x, y) => y < cut || side && o.hat === "hair" && !o.nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b || side && o.nucaPropia && x < cx - 0.45 * H.a && y < hc + 0.62 * H.b || !side && o.nucaPropia && Math.abs(x - cx) > 0.62 * H.a && y < hc + (o.fem ? 0.12 : -0.12) * H.b;
      const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
      const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y)).map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]);
      if (arc.length < 3) return;
      if (o.hat === "hair" && side && o.nucaPropia) {
        const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0], xin = cx - 0.4 * H.a, yb = Math.max(y0, y1), xf = y0 > y1 ? x1 : x0;
        const pts = [[xin - 4 * u, yb - 4 * u], [xin, (cut + yb) / 2], [xin, cut]];
        for (let i = 1; i < 5; i++) pts.push([xin + (xf - xin) * i / 5, cut + (i % 2 ? 4 * u : 0)]);
        arc.push(...y0 > y1 ? pts : pts.reverse());
      } else if (o.hat === "hair" && !side && o.nucaPropia) {
        const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0], s0 = Math.sign(x0 - cx) || 1, ib = 0.58 * H.a;
        arc.push([cx + s0 * (0.72 * H.a), y0 - 2 * u], [cx + s0 * ib, (cut + y0) / 2], [cx + s0 * ib, cut]);
        for (let i = 1; i < 6; i++) arc.push([cx + s0 * ib - 2 * s0 * ib * i / 6, cut + (i % 2 ? 4 * u : 0)]);
        arc.push([cx - s0 * ib, cut], [cx - s0 * ib, (cut + y1) / 2], [cx - s0 * (0.72 * H.a), y1 - 2 * u]);
      } else if (o.hat === "hair") {
        const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
        for (let i = 1; i < 6; i++) arc.push([x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6 + (i % 2 ? 4 * u : 0)]);
      }
      const col = o.hat === "cap" ? o.cap : o.hair;
      p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
      p.poly(arc, null, ow);
      if (o.hat === "hair" && o.hairStyle === "bun") {
        const [bx, by] = R([[cx, crown - 0.04 * HH]])[0];
        p.ell(bx, by, 0.17 * W, 0.11 * HH, col, ow * 0.85);
      }
      if (o.hat === "hair" && o.hairStyle === "knot") {
        p.band(R([[cx - 0.02 * W, crown + 0.02 * HH], [cx + 0.02 * W, crown - 0.1 * HH]]), col, 0.08 * W, 1.6 * u, "round");
      }
      if (o.hat === "hair" && o.hairStyle === "wig") for (const sd of [-1, 1]) for (const k of [0, 1]) {
        const [rx, ry] = R([[cx + sd * 0.5 * W, hc - 0.06 * HH + k * 0.13 * HH]])[0];
        p.ell(rx, ry, 0.09 * W, 0.065 * HH, col, ow * 0.75);
      }
      if (o.hat === "hair" && !o.limpio && !o.sinMecha) {
        const s = side ? -1 : facing || 1;
        p.stroke([[cx + s * 10 * u, cut - 30 * u], [cx + s * 2 * u, cut - 12 * u]], 1.2 * u);
      }
      if (o.hat === "cap") {
        const deg = a * 180 / Math.PI;
        if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
        else {
          const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
          p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
        }
      }
    } else if (o.hat === "bicorne") {
      const yb = crown + 0.26 * HH, wb = 0.66 * W, pk = 0.6 * HH, col = "#1d1b2a";
      const top = [], bot = [];
      for (let i = 0; i <= 24; i++) {
        const th = i / 24 * Math.PI, c = Math.cos(th);
        top.push([cx + wb * Math.sign(c) * Math.abs(c) ** 0.75, yb - pk * Math.sin(th) ** 1.15]);
      }
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        bot.push([cx - wb + 2 * wb * t, yb - 0.1 * HH * (1 - (2 * t - 1) ** 2)]);
      }
      const body = R([...top, ...bot]);
      p.shadedFill(body, col, mul(col, SH_FELT), light, wb, 0.4);
      const lace = top.map(([x, y]) => [cx + (x - cx) * 0.93, yb + (y - yb) * 0.9 - 0.02 * HH]);
      p.stroke(R(lace.slice(2, 23)), 3.2 * u, "#e8c45a");
      p.poly(body, null, ow);
      const [kx, ky] = R([[cx + 0.12 * W, yb - 0.3 * HH]])[0];
      p.ell(kx, ky, 0.09 * W, 0.11 * HH, "#e8c45a", ow * 0.7);
      p.ell(kx, ky, 0.04 * W, 0.05 * HH, "#1d1b2a", 0);
    } else if (o.hat === "crown" || o.hat === "tiara") {
      const big = o.hat === "crown", yb = crown + (big ? 0.15 : 0.17) * HH, wb = (big ? 0.36 : 0.22) * W, ht = (big ? 0.3 : 0.14) * HH, n = big ? 5 : 3;
      const pts = [[cx - wb, yb]];
      for (let i = 0; i <= 2 * n; i++) {
        const t = i / (2 * n);
        pts.push([cx - wb + 2 * wb * t, yb - ht * (i % 2 ? 0.5 : 1) - (big ? 0 : ht * 0.6 * Math.sin(Math.PI * t))]);
      }
      pts.push([cx + wb, yb]);
      const body = R(pts);
      p.shadedFill(body, "#f0c94f", "#b8902f", light, wb, 0.4);
      p.poly(body, null, ow * 0.85);
      for (let i = 0; i <= 2 * n; i += 2) {
        const [tx, ty] = R([pts[i + 1]])[0];
        p.ell(tx, ty, 3.4 * u, 3.4 * u, "#fff3b0", 1.6 * u);
      }
      const gems = big ? [-0.6, 0, 0.6] : [0];
      for (const g of gems) {
        const [gx, gy] = R([[cx + g * wb, yb - 0.08 * HH]])[0];
        p.ell(gx, gy, 4.5 * u, 5 * u, g ? "#3f7fd6" : "#d2453b", 1.6 * u);
      }
    } else if (o.hat === "futou") {
      const yb = crown + 0.3 * HH, col = "#24222c";
      for (const sd of [-1, 1]) p.band(R([[cx + sd * 0.3 * W, yb - 0.3 * HH], [cx + sd * 1 * W, yb - 0.34 * HH]]), col, 0.06 * HH, 1.6 * u, "round");
      const back = R([[cx - 0.26 * W, yb - 0.3 * HH], [cx - 0.22 * W, yb - 0.62 * HH], [cx + 0.22 * W, yb - 0.62 * HH], [cx + 0.26 * W, yb - 0.3 * HH]]);
      p.shadedFill(back, col, mul(col, SH_FELT), light, 0.3 * W, 0.4);
      p.poly(back, null, ow * 0.8);
      const dome = [];
      for (let i = 0; i <= 16; i++) {
        const th = i / 16 * Math.PI;
        dome.push([cx - 0.53 * W * Math.cos(th), yb - 0.42 * HH * Math.sin(th)]);
      }
      const d = R(dome);
      p.shadedFill(d, col, mul(col, SH_FELT), light, 0.53 * W, 0.4);
      p.poly(d, null, ow);
    } else if (o.hat === "conical" || o.hat === "straw") {
      const yb = crown + 0.22 * HH, col = "#dcb86a", dk = "#b48c45";
      if (o.hat === "conical") {
        const pts = [[cx, crown - 0.3 * HH]];
        for (let i = 0; i <= 12; i++) {
          const t = i / 12;
          pts.push([cx + 0.86 * W - 1.72 * W * t, yb + 0.03 * HH * Math.sin(Math.PI * t)]);
        }
        const b = R(pts);
        p.shadedFill(b, col, dk, light, 0.86 * W, 0.4);
        p.clip(b, () => {
          for (let k = -4; k <= 4; k++) p.stroke(R([[cx, crown - 0.3 * HH], [cx + k * 0.2 * W, yb + 0.05 * HH]]), 1.2 * u, dk);
        });
        p.poly(b, null, ow);
      } else {
        const [bx, by] = R([[cx, yb]])[0];
        p.ell(bx, by, 0.66 * W, 0.08 * HH, col, ow, 0, 360, a * 180 / Math.PI);
        const top = R([[cx - 0.33 * W, yb], [cx - 0.27 * W, yb - 0.3 * HH], [cx + 0.27 * W, yb - 0.3 * HH], [cx + 0.33 * W, yb]]);
        p.shadedFill(top, col, dk, light, 0.33 * W, 0.4);
        p.band(R([[cx - 0.33 * W, yb - 0.07 * HH], [cx + 0.33 * W, yb - 0.07 * HH]]), "#8a5a34", 0.07 * HH, 0.8 * u);
        p.poly(top, null, ow);
      }
    } else if (o.hat === "galea" || o.hat === "helm" || o.hat === "kabuto") {
      const yb = crown + 0.31 * HH;
      const col = o.hat === "galea" ? "#c9a24a" : o.hat === "helm" ? "#aeb5bd" : "#2b2a35";
      if (o.hat === "galea") {
        const cr = [];
        for (let i = 0; i <= 16; i++) {
          const th = i / 16 * Math.PI;
          cr.push([cx - 0.4 * W * Math.cos(th), yb - 0.34 * HH - 0.34 * HH * Math.sin(th)]);
        }
        const c = R(cr);
        p.shadedFill(c, "#c8322e", "#8e1f1f", light, 0.4 * W, 0.4);
        p.clip(c, () => {
          for (let k = -6; k <= 6; k++) p.stroke(R([[cx + k * 0.06 * W, yb - 0.3 * HH], [cx + k * 0.075 * W, yb - 0.72 * HH]]), 1.3 * u, "#8e1f1f");
        });
        p.poly(c, null, ow * 0.8);
      }
      if (o.hat === "kabuto") {
        for (const sd of [-1, 1]) {
          const w = R([[cx + sd * 0.42 * W, yb - 0.14 * HH], [cx + sd * 0.78 * W, yb + 0.12 * HH], [cx + sd * 0.66 * W, yb + 0.26 * HH], [cx + sd * 0.46 * W, yb + 0.06 * HH]]);
          p.shadedFill(w, "#3a3950", "#24232f", light, 0.3 * W, 0.4);
          p.clip(w, () => {
            for (let k = 1; k < 4; k++) p.stroke(R([[cx + sd * 0.4 * W, yb - 0.12 * HH + k * 0.07 * HH], [cx + sd * 0.8 * W, yb + 0.12 * HH + k * 0.07 * HH]]), 1.6 * u, "#c8322e");
          });
          p.poly(w, null, ow * 0.8);
        }
      }
      const dome = [];
      for (let i = 0; i <= 16; i++) {
        const th = i / 16 * Math.PI;
        dome.push([cx - 0.54 * W * Math.cos(th), yb - 0.4 * HH * Math.sin(th)]);
      }
      const d = R(dome);
      p.shadedFill(d, col, mul(col, SH_FELT), light, 0.54 * W, 0.4);
      if (o.hat === "helm") p.clip(d, () => p.band(R([[cx, yb - 0.42 * HH], [cx, yb]]), "#c9ced4", 0.06 * W, 0.8 * u));
      p.poly(d, null, ow);
      p.band(R([[cx - 0.55 * W, yb], [cx + 0.55 * W, yb]]), shade(col, 0.85), 0.05 * HH, 0.8 * u, "round");
      if (o.hat === "galea") for (const sd of [-1, 1]) {
        const g = R([[cx + sd * 0.42 * W, yb], [cx + sd * 0.56 * W, yb], [cx + sd * 0.53 * W, yb + 0.3 * HH], [cx + sd * 0.44 * W, yb + 0.26 * HH]]);
        p.shadedFill(g, col, mul(col, SH_FELT), light, 0.1 * W, 0.4);
        p.poly(g, null, ow * 0.7);
      }
      if (o.hat === "helm") p.band(R([[cx + 7 * u * facing, yb], [cx + 7 * u * facing, yb + 0.17 * HH]]), col, 0.055 * W, 1.4 * u, "round");
      if (o.hat === "kabuto") {
        for (const sd of [-1, 1]) p.band(R([[cx + sd * 0.05 * W, yb - 0.08 * HH], [cx + sd * 0.34 * W, yb - 0.66 * HH]]), "#f0c94f", 0.05 * W, 1.4 * u, "round");
        const [gx, gy] = R([[cx, yb - 0.06 * HH]])[0];
        p.ell(gx, gy, 6 * u, 6 * u, "#f0c94f", 1.6 * u);
      }
    } else if (o.hat === "mortarboard") {
      const yb = crown + 0.24 * HH, col = "#1d1b22";
      const cap = R([...sag(yb, 0.4 * W).reverse(), [cx - 0.36 * W, yb - 0.22 * HH], [cx + 0.36 * W, yb - 0.22 * HH]]);
      p.shadedFill(cap, col, mul(col, SH_FELT), light, 0.36 * W, 0.4);
      p.poly(cap, null, ow);
      const ty = yb - 0.24 * HH, bw = 0.62 * W, bd = 0.14 * HH;
      const board = R([[cx - bw, ty], [cx, ty - bd], [cx + bw, ty], [cx, ty + bd]]);
      p.shadedFill(board, "#2a2732", "#121018", light, bw, 0.4);
      p.poly(board, null, ow);
      const [tx, tyy] = R([[cx, ty]])[0];
      p.ell(tx, tyy, 4 * u, 4 * u, "#1d1b22", 1.4 * u);
      p.stroke(R([[cx, ty], [cx + 0.42 * W, ty + 0.04 * HH], [cx + 0.46 * W, ty + 0.3 * HH]]), 3 * u, "#1d1b22");
      const [qx, qy] = R([[cx + 0.46 * W, ty + 0.34 * HH]])[0];
      p.ell(qx, qy, 4.5 * u, 8 * u, "#1d1b22", 1.2 * u);
    } else if (o.hat === "tophat") {
      const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
      const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
      p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
      p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
      p.poly(body, null, ow);
      const [bx, by] = R([[cx, yb + 1 * u]])[0];
      p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, a * 180 / Math.PI);
    } else if (o.hat === "bonnet") {
      const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
      p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
      p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
      const cy = hc + H.b * 0.98;
      p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
    }
  };
  var longDress = (p, o, dp, sp, tcx, chin, sole, W, HH, u, facing) => {
    const trim = o.trim ?? shade(o.dress, 0.7), all = [...dp];
    const waist = chin + (o.dressStyle === "lady" ? 0.32 : 0.52) * HH;
    if (o.style === "robe" || o.style === "kimono") {
      const cl = (pts) => {
        p.stroke(pts, 9 * u, INK);
        p.stroke(pts, 6.5 * u, trim);
      };
      cl([[tcx + 0.13 * W, chin - 0.02 * HH], [tcx - 0.02 * W, waist]]);
      cl([[tcx - 0.13 * W, chin - 0.02 * HH], [tcx + 0.12 * W, waist]]);
      if (o.pattern) p.clip(all, () => {
        for (let y = waist + 0.15 * HH; y < sole; y += 0.2 * HH) for (let x = -0.6; x <= 0.6; x += 0.2) {
          const xx = tcx + (x + Math.round(y / (0.2 * HH)) % 2 * 0.1) * W;
          p.ell(xx, y, 3.4 * u, 3.4 * u, o.pattern, 0);
          p.ell(xx, y, 1.4 * u, 1.4 * u, "#fff3b0", 0);
        }
      });
      const ob = o.style === "kimono" ? 0.17 : 0.09;
      p.clip(all, () => {
        p.band([[tcx - W, waist], [tcx + W, waist]], o.sash ?? trim, ob * HH, 1.8 * u);
        p.band([[tcx - W, sole - 0.4 * HH], [tcx + W, sole - 0.4 * HH]], trim, 0.07 * HH, 0);
      });
      p.clip(sp, () => p.band([[tcx - W, waist], [tcx + W, waist]], o.sash ?? trim, ob * HH, 1.8 * u));
      if (o.style === "kimono") p.poly([[tcx + 0.06 * W * (facing || 1), waist - 0.04 * HH], [tcx + 0.2 * W * (facing || 1), waist + 0.02 * HH], [tcx + 0.06 * W * (facing || 1), waist + 0.08 * HH]], o.sash ?? trim, 1.6 * u);
      else p.stroke([[tcx, waist], [tcx + 2 * u, waist + 0.35 * HH]], 3 * u, o.sash ?? trim);
      return;
    }
    if (!o.dressStyle) return;
    if (o.dressStyle === "lady") {
      p.clip(all, () => p.band([[tcx - W, waist], [tcx + W, waist]], trim, 0.06 * HH, 1.4 * u));
      p.clip(sp, () => p.band([[tcx - W, waist], [tcx + W, waist]], trim, 0.06 * HH, 1.4 * u));
      for (const sd of [-1, 1]) p.ell(tcx + sd * 9 * u, waist, 8 * u, 5 * u, trim, 1.6 * u);
      p.ell(tcx, waist, 3.5 * u, 3.5 * u, shade(trim, 0.8), 1.4 * u);
      const hem = sole - 0.36 * HH;
      for (let i = -6; i <= 6; i++) p.arc(tcx + i * 0.075 * W, hem - 1.5 * u, 3.8 * u, 3.4 * u, 0, 180, 2 * u, "#ffffff");
      if (!o.sello) for (const sd of [-1, 1]) {
        const [px, py] = sp[0];
        p.ell(tcx + sd * 0.36 * W, chin + 0.08 * HH, 0.1 * W, 0.07 * HH, o.jacket, 1.8 * u);
      }
    } else if (o.dressStyle === "princess") {
      p.poly([[tcx - 0.14 * W, chin + 0.02 * HH], [tcx + 0.14 * W, chin + 0.02 * HH], [tcx + 0.14 * W, chin + 0.12 * HH], [tcx - 0.14 * W, chin + 0.12 * HH]], o.skin ?? SKIN, 0);
      p.stroke([[tcx - 0.16 * W, chin + 0.02 * HH], [tcx - 0.16 * W, chin + 0.13 * HH], [tcx + 0.16 * W, chin + 0.13 * HH], [tcx + 0.16 * W, chin + 0.02 * HH]], 3.4 * u, trim);
      const gy = chin + 0.6 * HH;
      p.stroke([[tcx - 0.34 * W, gy - 0.06 * HH], [tcx, gy + 0.04 * HH], [tcx + 0.34 * W, gy - 0.06 * HH]], 4 * u, "#e8c45a");
      p.stroke([[tcx, gy + 0.04 * HH], [tcx + u, gy + 0.36 * HH]], 3 * u, "#e8c45a");
      p.clip(all, () => p.band([[tcx - W, sole - 0.41 * HH], [tcx + W, sole - 0.41 * HH]], trim, 0.06 * HH, 0));
    } else {
      p.clip(all, () => {
        p.band([[tcx, chin + 0.3 * HH], [tcx, sole]], trim, 0.22 * W, 1.6 * u);
        for (let y = chin + 0.45 * HH; y < sole - 0.4 * HH; y += 0.16 * HH) p.ell(tcx, y, 4 * u, 4 * u, "#e8c45a", 1.2 * u);
        p.band([[tcx - W, sole - 0.4 * HH], [tcx + W, sole - 0.4 * HH]], "#e8c45a", 0.07 * HH, 1.4 * u);
      });
      p.clip(sp, () => p.band([[tcx - W, chin + 0.02 * HH], [tcx + W, chin + 0.02 * HH]], "#e8c45a", 0.04 * HH, 0));
    }
  };
  var torsoStyle = (p, o, tcx, chin, tb, Ta, W, HH, u, facing) => {
    const trim = o.trim ?? shade(o.jacket, 0.7), f = facing;
    switch (o.style) {
      case "samurai":
        for (let i = 0; i < 6; i++) {
          const y = chin + 0.12 * HH + i * 0.17 * HH;
          p.band([[tcx - 1.4 * Ta, y], [tcx + 1.4 * Ta, y]], shade(o.jacket, i % 2 ? 0.86 : 1), 0.15 * HH, 1.4 * u);
          for (let k = -4; k <= 4; k++) p.stroke([[tcx + k * 0.1 * W, y - 0.05 * HH], [tcx + k * 0.1 * W, y + 0.05 * HH]], 1.4 * u, trim);
        }
        break;
      case "roman":
        for (const sd of [-1, 1]) p.arc(tcx + sd * 0.16 * W + f * 3 * u, chin + 0.3 * HH, 0.15 * W, 0.08 * HH, 10, 170, 2 * u, shade(o.jacket, 0.65));
        p.stroke([[tcx + f * 3 * u, chin + 0.38 * HH], [tcx + f * 3 * u, tb - 0.15 * HH]], 1.8 * u, shade(o.jacket, 0.65));
        for (let k = 0; k < 2; k++) p.stroke([[tcx - 0.1 * W, chin + (0.55 + 0.15 * k) * HH], [tcx + 0.1 * W, chin + (0.55 + 0.15 * k) * HH]], 1.6 * u, shade(o.jacket, 0.7));
        p.band([[tcx - 1.4 * Ta, tb - 0.12 * HH], [tcx + 1.4 * Ta, tb - 0.12 * HH]], "#8a5a34", 0.07 * HH, 1.2 * u);
        break;
      case "knight":
        for (let y = chin; y < tb; y += 0.035 * HH) for (let x = -1.2; x <= 1.2; x += 0.05)
          p.arc(tcx + x * Ta + Math.round(y / (0.035 * HH)) % 2 * 0.025 * Ta, y, 0.022 * Ta * 2, 0.012 * HH, 0, 180, 0.9 * u, "#6f767e");
        p.band([[tcx + f * 2 * u, chin - 0.05 * HH], [tcx + f * 2 * u, tb + 0.1 * HH]], trim, 0.5 * W, 1.8 * u);
        if (o.pattern) {
          p.band([[tcx + f * 2 * u, chin + 0.12 * HH], [tcx + f * 2 * u, tb - 0.1 * HH]], o.pattern, 0.07 * W, 0);
          p.band([[tcx - 0.18 * W, chin + 0.38 * HH], [tcx + 0.18 * W, chin + 0.38 * HH]], o.pattern, 0.07 * HH, 0);
        }
        p.band([[tcx - 1.4 * Ta, tb - 0.2 * HH], [tcx + 1.4 * Ta, tb - 0.2 * HH]], "#5a3b2a", 0.05 * HH, 1 * u);
        break;
      case "peasant":
        p.poly([[tcx - 0.08 * W, chin - 0.02 * HH], [tcx + 0.08 * W, chin - 0.02 * HH], [tcx, chin + 0.22 * HH]], o.skin ?? SKIN, 1.6 * u);
        for (let k = 0; k < 3; k++) p.stroke([[tcx - 0.05 * W, chin + (0.04 + 0.06 * k) * HH], [tcx + 0.05 * W, chin + (0.07 + 0.06 * k) * HH]], 1.3 * u, "#8a6a40");
        p.poly([[tcx + 0.12 * W, tb - 0.55 * HH], [tcx + 0.3 * W, tb - 0.57 * HH], [tcx + 0.31 * W, tb - 0.4 * HH], [tcx + 0.13 * W, tb - 0.38 * HH]], o.trim ?? shade(o.jacket, 1.25), 1.4 * u);
        p.band([[tcx - 1.4 * Ta, tb - 0.24 * HH], [tcx + 1.4 * Ta, tb - 0.24 * HH]], "#c8a46a", 0.045 * HH, 1.2 * u);
        break;
      case "frock":
      case "noble": {
        const vw = o.style === "noble" ? 0.2 : 0.17;
        p.band([[tcx + f * 2 * u, chin - 0.05 * HH], [tcx + f * 2 * u, tb]], o.vest ?? "#e9d8a6", vw * W * 2, 1.4 * u);
        for (let i = 0; i < 4; i++) p.dot(tcx + f * 2 * u, chin + 0.3 * HH + i * 0.15 * HH, 2.4 * u, o.buttons ?? "#e8c45a");
        if (o.style === "frock") for (const sd of [-1, 1])
          p.poly([[tcx + sd * 0.17 * W, chin - 0.02 * HH], [tcx + sd * 0.36 * W, chin + 0.05 * HH], [tcx + sd * 0.18 * W, chin + 0.45 * HH]], shade(o.jacket, 0.82), 1.6 * u);
        else for (const sd of [-1, 1]) {
          p.band([[tcx + sd * 0.21 * W, chin], [tcx + sd * 0.23 * W, tb]], trim, 0.035 * W, 0);
          for (let i = 0; i < 4; i++) p.stroke([[tcx + sd * 0.25 * W, chin + (0.25 + i * 0.18) * HH], [tcx + sd * 0.33 * W, chin + (0.25 + i * 0.18) * HH]], 2.4 * u, trim);
        }
        p.poly([[tcx - 0.1 * W, chin - 0.03 * HH], [tcx + 0.1 * W, chin - 0.03 * HH], [tcx, chin + 0.2 * HH]], "#ffffff", 1.4 * u);
        break;
      }
      default:
        break;
    }
  };
  var torsoOver = (p, o, tcx, chin, tb, Ta, W, HH, u, light, ow) => {
    const trim = o.trim ?? shade(o.jacket, 0.7);
    const panel2 = (pts, col) => {
      p.gradFill(pts, col, mul(col, SH_CLOTH), light);
      p.poly(pts, null, ow * 0.8);
    };
    switch (o.style) {
      case "samurai":
        for (const k of [-1, 0, 1]) {
          const x = tcx + k * 0.22 * W, pts = [[x - 0.12 * W, tb - 0.06 * HH], [x + 0.12 * W, tb - 0.06 * HH], [x + 0.13 * W + k * 3 * u, tb + 0.42 * HH], [x - 0.13 * W + k * 3 * u, tb + 0.42 * HH]];
          panel2(pts, o.jacket);
          p.clip(pts, () => {
            for (let j = 1; j < 4; j++) p.stroke([[x - 0.2 * W, tb + (j * 0.11 - 0.06) * HH], [x + 0.2 * W, tb + (j * 0.11 - 0.06) * HH]], 1.6 * u, trim);
          });
        }
        for (const sd of [-1, 1]) {
          const x = tcx + sd * 0.48 * W, pts = [[x - 0.13 * W, chin + 0.02 * HH], [x + 0.13 * W, chin + 0.02 * HH], [x + 0.15 * W + sd * 4 * u, chin + 0.42 * HH], [x - 0.11 * W + sd * 4 * u, chin + 0.42 * HH]];
          panel2(pts, o.jacket);
          p.clip(pts, () => {
            for (let j = 1; j < 4; j++) p.stroke([[x - 0.3 * W, chin + j * 0.1 * HH], [x + 0.3 * W, chin + j * 0.1 * HH]], 1.6 * u, trim);
          });
        }
        break;
      case "roman": {
        const sk = [[tcx - 0.36 * W, tb - 0.08 * HH], [tcx + 0.36 * W, tb - 0.08 * HH], [tcx + 0.42 * W, tb + 0.34 * HH], [tcx - 0.42 * W, tb + 0.34 * HH]];
        panel2(sk, trim);
        for (let k = -3; k <= 3; k++) {
          const x = tcx + k * 0.105 * W;
          const st = [[x - 0.045 * W, tb - 0.06 * HH], [x + 0.045 * W, tb - 0.06 * HH], [x + 0.05 * W + k * u, tb + 0.24 * HH], [x - 0.04 * W + k * u, tb + 0.24 * HH]];
          p.poly(st, "#8a5a34", 1.6 * u);
          p.stroke([[x - 0.035 * W + k * u, tb + 0.22 * HH], [x + 0.04 * W + k * u, tb + 0.22 * HH]], 2.6 * u, "#e8c45a");
        }
        break;
      }
      case "knight": {
        for (const sd of [-1, 1]) panel2([[tcx + sd * 0.02 * W, tb - 0.1 * HH], [tcx + sd * 0.36 * W, tb - 0.1 * HH], [tcx + sd * 0.42 * W, tb + 0.45 * HH], [tcx + sd * 0.05 * W, tb + 0.45 * HH]], trim);
        break;
      }
      case "peasant":
        panel2([[tcx - 0.36 * W, tb - 0.08 * HH], [tcx + 0.36 * W, tb - 0.08 * HH], [tcx + 0.4 * W, tb + 0.18 * HH], [tcx - 0.4 * W, tb + 0.18 * HH]], o.jacket);
        p.stroke([[tcx + 0.1 * W, tb - 0.24 * HH], [tcx + 0.13 * W, tb + 0.05 * HH]], 1.8 * u, "#c8a46a");
        break;
      case "frock":
        for (const sd of [-1, 1]) panel2([[tcx + sd * 0.12 * W, tb - 0.12 * HH], [tcx + sd * 0.38 * W, tb - 0.12 * HH], [tcx + sd * 0.42 * W, tb + 0.55 * HH], [tcx + sd * 0.2 * W, tb + 0.55 * HH]], o.jacket);
        for (const sd of [-1, 1]) p.ell(tcx + sd * 6 * u, chin + 0.03 * HH, 7 * u, 4.5 * u, "#ffffff", 1.6 * u);
        break;
      case "noble":
        for (const sd of [-1, 1]) {
          const pts = [[tcx + sd * 0.15 * W, tb - 0.12 * HH], [tcx + sd * 0.4 * W, tb - 0.12 * HH], [tcx + sd * 0.5 * W, tb + 0.5 * HH], [tcx + sd * 0.17 * W, tb + 0.5 * HH]];
          panel2(pts, o.jacket);
          p.clip(pts, () => {
            p.band([[tcx + sd * 0.17 * W, tb - 0.2 * HH], [tcx + sd * 0.19 * W, tb + 0.6 * HH]], trim, 0.06 * W, 0);
            p.band([[tcx - W, tb + 0.47 * HH], [tcx + W, tb + 0.47 * HH]], trim, 0.05 * HH, 0);
            p.stroke([[tcx + sd * 0.26 * W, tb + 0.12 * HH], [tcx + sd * 0.4 * W, tb + 0.12 * HH]], 3 * u, trim);
          });
        }
        for (let k = 0; k < 3; k++) {
          const y = chin + (0.01 + 0.06 * k) * HH, w = (0.09 - 0.015 * k) * W;
          const pts = [];
          for (let i = 0; i <= 8; i++) pts.push([tcx - w + 2 * w * i / 8, y + (i % 2 ? 3 : 0) * u]);
          pts.push([tcx + w * 0.7, y + 0.06 * HH], [tcx - w * 0.7, y + 0.06 * HH]);
          p.poly(pts, "#ffffff", 1.4 * u);
        }
        break;
      default:
        break;
    }
  };
  var BUILD = {
    adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
    stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
    kid: { a: 112, torso: 0.85, legs: 1, tw: 0.72 }
  };
  var footStroke = (p, a, b, w, col) => {
    if (col !== INK) p.stroke([a, b], w + 3, INK);
    p.stroke([a, b], w, col);
  };
  var bodyFront = (p, o, opts) => {
    const {
      phase = 0,
      expr = "neutral",
      mode = "march",
      look = 0,
      blink = false,
      lift = 60,
      prop = null,
      tilt = 0,
      headTilt = 0,
      wave,
      light = DEF_LIGHT,
      facing = 0,
      seed = 1
    } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
    const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
    const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
    const torsoBot = mode === "sit" ? (o.asientoY ?? sole - (o.asiento ?? 0.2) * HH) : sole - Bd.legs * HH + bob;
    const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
    const thick = thickAngle(light), ow = 5 * u;
    const legCol = mix(o.pants, INK, 0.55), armCol = o.armCol || mix(o.jacket, INK, 0.5), footCol = o.boots;
    const legW = (o.sello ? 12 : 5.8) * u, footW = (o.sello ? 13 : 7.5) * u, armW = (o.sello ? 11 : 5.2) * u;
    const mano = (x, y) => {
      if (o.sello) p.ell(x, y, 7.6 * u, 7.6 * u, skin, 3.6 * u);
      else p.dot(x, y, 5.5 * u);
    };
    const pie = (a, b) => {
      footStroke(p, a, b, footW, footCol);
      if (o.sello) suela(p, a, b, footW, u);
    };
    p.rot = null;
    const conPantalon = !!o.sello && !o.dress && mode !== "sit" && mode !== "fall";
    const palo = !!o.palo, palo1 = !!o.palo1;
    const piesP = [];
    if (o.sello && o.cape && mode !== "sit") capaAtras(p, o, 300 + 3 * u * facing, chin, torsoBot, sole, W, HH, u, light);
    const soleS = mode === "sit" && o.pieY != null ? o.pieY : sole, kDrop = o.kneeDrop ?? 0.1 * HH;
    let lapDraw = null;
    if (mode === "sit") {
      // sentado de frente, como en un trono: muslos que salen hacia los lados, rodillas abiertas y canillas rectas al piso
      const kY = torsoBot + kDrop, kX = (o.sello ? 32 : 29) * u, tw = (o.sello ? 16 : 13) * u;
      if (o.dress) {
        // mujer con vestido sentada: falda larga sobre las rodillas hasta los tobillos, se asoman los zapatos
        for (const side of [-1, 1]) pie([300 + side * 14 * u, soleS - 6 * u], [300 + side * 26 * u, soleS - 5 * u]);
        lapDraw = () => {
          const t0 = torsoBot - 0.12 * HH, hem = soleS - 12 * u;
          const pts = [[300 - 30 * u, t0], [300 + 30 * u, t0], [300 + 44 * u, kY], [300 + 47 * u, hem], [300 - 47 * u, hem], [300 - 44 * u, kY]];
          p.poly(pts, o.dress, 2.6 * u);
          p.stroke([[300 - 40 * u, kY + 0.02 * HH], [300 - 20 * u, kY - 0.02 * HH], [300, kY + 0.01 * HH], [300 + 20 * u, kY - 0.02 * HH], [300 + 40 * u, kY + 0.02 * HH]], 1.8 * u, "rgba(0,0,0,0.28)");
          p.stroke([[300 - 8 * u, kY + 0.04 * HH], [300 - 10 * u, hem - 2 * u]], 1.8 * u, "rgba(0,0,0,0.22)");
          p.stroke([[300 + 8 * u, kY + 0.04 * HH], [300 + 10 * u, hem - 2 * u]], 1.8 * u, "rgba(0,0,0,0.22)");
          if (o.trim) p.band([[300 - 46 * u, hem - 3 * u], [300 + 46 * u, hem - 3 * u]], o.trim, 5 * u, 1.6 * u, "round");
        };
      } else {
      for (const side of [-1, 1]) {
        const fx = 300 + side * (kX + 2 * u), fy = soleS - 6 * u;
        p.stroke([[300 + side * kX, kY], [fx, fy]], legW, legCol);
        pie([fx - side * 2 * u, fy], [fx + side * 12 * u, fy + u]);
      }
      lapDraw = () => {
        const col = o.dress ? o.jacket : o.pants;
        for (const side of [-1, 1]) p.band([[300 + side * 8 * u, torsoBot - 0.03 * HH], [300 + side * kX, kY]], col, tw, 2.6 * u, "round");
      };
      }
    } else if (mode === "fall") {
      const legs = [
        [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
        [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]]
      ];
      legs.forEach(([h, k, f], i) => {
        p.stroke(curve(h, k, f), legW, legCol);
        pie(f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u]);
      });
    } else if (o.dress) {
      for (const side of [-1, 1]) {
        const fx = 300 + side * 12 * u, fy = sole - 4 * u;
        p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
        pie([fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u]);
      }
    } else {
      const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * (o.espalda ? 2.1 : 0.55) : 0;
      for (const [side, ph] of [[-1, 0], [1, 0.5]]) {
        const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
        const hx = 300 + side * 15 * u, fx = 300 + side * (o.sello ? 24 : 22) * u, fy = sole - 4 * u - up;
        const k = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
        if (conPantalon) piesP.push([fx, (palo || (palo1 && side < 0)) ? fy - 0.36 * HH : fy]);
        else p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
        if (palo || (palo1 && side < 0)) {
          p.band([[fx - side * 4 * u, fy - 0.42 * HH], [fx, fy + 2 * u]], "#a0703f", 6 * u, 2.4 * u, "round");
        } else if (o.espalda) pie([fx - side * 5 * u, fy], [fx + side * 5 * u, fy]); else pie([fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]);
      }
    }
    const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1 * Math.sin(two * phase) : 0;
    const A = tilt + sway;
    p.rot = A ? [rad(A), 300, hipY] : null;
    const dress = !!o.dress && mode !== "sit" && mode !== "fall";
    const T = {
      a: Bd.tw / 2 * W / 1.06 * (o.talle ?? 1),
      b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
      nTop: 2.2,
      nBot: 2.6,
      egg: o.build === "stout" ? 0.17 : 0.12,
      asym: 0.04 * facing,
      rot: 0,
      noise: 6e-3,
      seed: seed + 7
    };
    const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const sh = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
    const hang = (side, fwd) => {
      const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
      const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
      return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
    };
    const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
    const R0 = [300 + 47 * u, torsoBot + 0.12 * HH], R1 = [300 + 64 * u, crown - 0.32 * HH];
    const rifle = !!(o.rifle || o.spear) && (mode === "march" || mode === "stand" || mode === "stroll");
    const arms = [];
    if (mode === "sit") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.08 * T.a + 2 * u), sh(side)[1] + 0.42 * HH], [tcx + side * (o.dress ? 22 : 29) * u, (o.dress ? torsoBot + 0.1 * HH : torsoBot + kDrop - 0.03 * HH)]], front: true });
    else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
    else {
      const hangE = (side, fwd) => { const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u), f = Math.max(0, fwd), bk = Math.max(0, -fwd);
        return [S, [ex + side * 3 * u * bk, S[1] + 0.46 * HH - f * 0.05 * HH], [ex - side * 7 * u * f + side * 5 * u * bk, chin + 1.04 * HH - f * 0.24 * HH + bk * 0.04 * HH]]; };
      if (o.espalda && !rifle && wave === void 0 && !prop) { arms.push({ pts: hangE(-1, -sw), front: false }); arms.push({ pts: hangE(1, sw), front: false }); }
      else {
      arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
      if (rifle) {
        const G = lerp2(R0, R1, 0.1);
        arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
      } else if (wave !== void 0) {
        const S = sh(1);
        arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
      } else if (prop === "icecream" || prop === "dropper" || prop === "money" || prop === "scepter" || prop === "scroll" || prop === "lantern") {
        const S = sh(1);
        arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
      } else if (Array.isArray(prop)) {
        const S = sh(1), k = clamp(prop[1], 0, 1);
        const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
        const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
        arms.push({ pts: [S, E, Hd], front: true });
      } else arms.push({ pts: hang(1, sw), front: false });
      }
    }
    const P2D = opts.pose2d ? opts.pose2d({ sh, hang, tcx, ta: T.a, chin, HH, u, torsoBot, sole, skin }) : null;
    if (P2D && P2D.arms) {
      arms.length = 0;
      arms.push(...P2D.arms);
    }
    const drawArm = (a) => {
      const lado = a.pts[0][0] < tcx ? -1 : 1;
      const c = curve(o.sello ? [a.pts[0][0] - lado * 1.5 * u, a.pts[0][1] + 5 * u] : a.pts[0], o.sello ? [a.pts[1][0] + lado * 2 * u, a.pts[1][1]] : a.pts[1], a.pts[2]);
      if (o.sleeve) {
        const w = Math.max(5.2 * u * o.sleeve, armW);
        p.stroke(c.slice(0, 9), w + 3.4 * u, INK);
        p.stroke(c.slice(0, 9), w, o.jacket);
        if (!o.sello) {
          p.stroke(c.slice(7), 3.6 * u, skin);
          p.stroke(c.slice(7), 1.2 * u);
        }
      } else if (o.sello) brazoSello(p, o, c, armW, o.manga ?? armCol, skin, u);
      else p.stroke(c, armW, armCol);
      if (o.cuff && !(o.espalda && conPantalon)) {
        const q0 = lerp2(a.pts[1], a.pts[2], 0.7), q1 = lerp2(a.pts[1], a.pts[2], 0.9);
        p.stroke([q0, q1], o.sello ? 15.5 * u : 9.5 * u, INK);
        p.stroke([q0, q1], o.sello ? 12.5 * u : 7 * u, o.cuff);
      }
      if (!(o.espalda && conPantalon)) mano(a.pts[2][0], a.pts[2][1]);
    };
    if (rifle && o.spear) {
      const T0 = lerp2(R0, R1, 0.86);
      p.band([[R0[0], R0[1] - 0.1 * HH], T0], "#8a5a34", 4 * u, 1.4 * u, "round");
      const nx = R1[0] - T0[0], ny = R1[1] - T0[1], l = Math.hypot(nx, ny), px = -ny / l, py = nx / l;
      p.poly([[T0[0] + px * 6 * u, T0[1] + py * 6 * u], R1, [T0[0] - px * 6 * u, T0[1] - py * 6 * u]], "#b9c0c8", 1.8 * u);
    } else if (rifle) {
      p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
      p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    if (o.cape && mode !== "sit" && !o.sello) {
      const short = o.style === "roman", cy0 = chin + 0.04 * HH, cyb = short ? torsoBot + 0.5 * HH : sole - 0.1 * HH, cw = short ? 0.5 * W : 0.8 * W;
      const cp = [[tcx - 0.42 * W, cy0], [tcx + 0.42 * W, cy0], [tcx + cw, cyb]];
      for (let i = 1; i < 8; i++) cp.push([tcx + cw - 2 * cw * i / 8, cyb + (i % 2 ? 6 : 0) * u]);
      cp.push([tcx - cw, cyb]);
      p.gradFill(cp, o.cape, mul(o.cape, SH_CLOTH), light);
      if (o.ermine) p.clip(cp, () => {
        p.band([[tcx - cw - 10 * u, cyb - 0.06 * HH], [tcx + cw + 10 * u, cyb - 0.06 * HH]], "#f6f3ea", 0.13 * HH, 0);
        for (let i = -6; i <= 6; i++) p.ell(tcx + i * 0.12 * W, cyb - 0.06 * HH, 1.6 * u, 3.4 * u, INK, 0);
      });
      p.inkRing(cp, ow, thick);
    }
    if (o.sword && mode !== "sit") {
      const s0 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
      p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
    }
    if (o.fondo) o.fondo(p, { tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hc, side: false, skin, light, ow });
    for (const a of arms) if (!a.front) drawArm(a);
    if (dress) {
      const D = { a: 0.5 * W * 0.98, b: 0.5 * (sole - 0.35 * HH - (chin - 0.2 * HH)), nTop: 2, nBot: 3, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 6e-3, seed: seed + 9 };
      const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
      p.gradFill(dp, o.dress, mul(o.dress, SH_CLOTH), light);
      p.inkRing(dp, ow, thick);
      const Sw = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 6e-3, seed: seed + 8 };
      const sp = blobPts(300, chin + 0.12 * HH, Sw);
      p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
      p.inkRing(sp, ow * 0.9, thick);
      longDress(p, o, dp, sp, tcx, chin, sole, W, HH, u, facing);
    } else {
      p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
      p.clip(tp, () => {
        if (o.belt) {
          for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt, 5.5 * u, 1.8 * u);
          const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
          p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
        }
        if (o.style && !o.espalda) torsoStyle(p, o, tcx, chin, torsoBot, T.a, W, HH, u, facing);
        if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
        if (o.camisa) {
          const cam = [[tcx - 17 * u, chin - 8 * u], [tcx + 17 * u, chin - 8 * u], [tcx + 10 * u, torsoBot + 4 * u], [tcx - 10 * u, torsoBot + 4 * u]];
          p.poly(cam, o.camisa, 2.6 * u);
          for (const k of [30, 43, 56]) p.ell(tcx + 1 * u * facing, chin + k * u, 2.6 * u, 2.6 * u, ROJO, 1.2 * u);
        }
        if (!o.style && !o.camisa && !o.limpio) for (let i = 0; i < 4; i++) {
          const y = chin + 0.12 * HH + i * 0.2 * HH;
          if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
          p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK);
          p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
        }
      });
      if (o.sash) {
        const s = facing || 1;
        p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u);
      }
      p.inkRing(tp, ow, thick);
      if (conPantalon && piesP.length === 2) {
        const r = p.rot;
        p.rot = null;
        pantalon(p, o, tcx, torsoBot, T.a * 0.96, piesP, u);
        if (!palo) piesP.forEach((q, i) => {
          if (palo1 && !i) return;
          const s = i ? 1 : -1;
          if (o.caña) o.caña(p, q, s, u, HH);
          if (o.espalda) pie([q[0] - s * 5 * u, q[1]], [q[0] + s * 5 * u, q[1]]); else pie([q[0] - s * 3 * u, q[1]], [q[0] + s * 13 * u, q[1] + 0.5 * u]);
        });
        p.rot = r;
        if (o.real) tunicaReal(p, o, tcx, torsoBot, T.a * 0.96, u, light);
        if (o.sash) p.band([[tcx - T.a, torsoBot - 24 * u], [tcx + T.a, torsoBot - 24 * u]], o.sash, 0.11 * HH, 1.8 * u);
      }
      if (o.style && !o.espalda) torsoOver(p, o, tcx, chin, torsoBot, T.a, W, HH, u, light, ow);
    }
    const G2 = (hx, side) => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx, hc, side, skin, light, ow, fx: 7 * facing });
    if (o.torso && !o.espalda) o.torso(p, G2(tcx, false));
    if (o.espalda) { p.stroke([[tcx, chin + 0.06 * HH], [tcx, torsoBot - 0.06 * HH]], 1.4 * u, "rgba(30,30,36,0.35)"); p.stroke([[tcx - 0.7 * T.a, chin + 0.2 * HH], [tcx, chin + 0.26 * HH], [tcx + 0.7 * T.a, chin + 0.2 * HH]], 1.4 * u, "rgba(30,30,36,0.35)"); }
    if (o.sello && panueloVa(o) && !o.espalda) panuelo(p, tcx + 2 * u * facing, chin, u);
    if (conPantalon) {
      for (const a of arms) if (!a.front) {
        const [, e, h] = a.pts, q0 = lerp2(e, h, 0.7), q1 = lerp2(e, h, 0.9);
        if (o.espalda) { const sd = h[0] < tcx ? -1 : 1, hx = h[0] - sd * 1.5 * u, hy = h[1] + 3 * u;
          p.ell(hx, hy, 5.2 * u, 8.6 * u, mul(skin, 0.9), 3.2 * u);
          p.stroke(curve([hx - 4 * u, hy + 2 * u], [hx, hy + 3.5 * u], [hx + 4 * u, hy + 2 * u], 6), 1.1 * u, "rgba(30,30,36,0.4)");
          continue; }
        if (o.cuff) {
          p.stroke([q0, q1], 15.5 * u, INK);
          p.stroke([q0, q1], 12.5 * u, o.cuff);
        }
        mano(h[0], h[1]);
      }
    }
    if (o.ermine && mode !== "sit") {
      const ep = [];
      for (let i = 0; i <= 12; i++) {
        const th = i / 12 * Math.PI;
        ep.push([tcx - 0.5 * W * Math.cos(th), chin + 0.06 * HH + 0.1 * HH * Math.sin(th)]);
      }
      for (let i = 12; i >= 0; i--) {
        const th = i / 12 * Math.PI;
        ep.push([tcx - 0.42 * W * Math.cos(th), chin - 0.02 * HH + 0.02 * HH * Math.sin(th)]);
      }
      p.poly(ep, "#f6f3ea", ow * 0.8);
      for (let i = -3; i <= 3; i++) p.ell(tcx + i * 0.12 * W, chin + 0.08 * HH + 0.04 * HH * (1 - Math.abs(i) / 3), 1.6 * u, 3.4 * u, INK, 0);
    }
    if (o.shield && mode !== "sit" && mode !== "fall") {
      const [sx0, sy0] = arms[0].pts[2], sx = sx0 + 0.08 * W, sy = sy0 - 0.12 * HH, col = o.trim ?? "#c8322e";
      if (o.shield === "roman") {
        const sp = [[sx - 0.23 * W, sy - 0.48 * HH], [sx + 0.23 * W, sy - 0.48 * HH], [sx + 0.25 * W, sy + 0.42 * HH], [sx - 0.25 * W, sy + 0.42 * HH]];
        p.gradFill(sp, col, mul(col, SH_CLOTH), light);
        p.clip(sp, () => {
          p.band([[sx - 0.3 * W, sy - 0.03 * HH], [sx + 0.3 * W, sy - 0.03 * HH]], "#e8c45a", 0.04 * HH, 0);
          p.band([[sx, sy - 0.5 * HH], [sx, sy + 0.45 * HH]], "#e8c45a", 0.035 * W, 0);
        });
        p.poly(sp, null, ow);
        p.poly(sp.map(([x, y]) => [sx + (x - sx) * 0.9, sy + (y - sy) * 0.93]), null, 1.6 * u);
        p.ell(sx, sy - 0.03 * HH, 0.08 * W, 0.08 * W, "#e8c45a", ow * 0.7);
      } else {
        const sp = [[sx - 0.24 * W, sy - 0.36 * HH], [sx + 0.24 * W, sy - 0.36 * HH], [sx + 0.23 * W, sy + 0.02 * HH], [sx, sy + 0.42 * HH], [sx - 0.23 * W, sy + 0.02 * HH]];
        p.gradFill(sp, col, mul(col, SH_CLOTH), light);
        p.clip(sp, () => {
          const c2 = o.pattern ?? "#f1efe6";
          p.band([[sx, sy - 0.4 * HH], [sx, sy + 0.45 * HH]], c2, 0.08 * W, 0);
          p.band([[sx - 0.3 * W, sy - 0.12 * HH], [sx + 0.3 * W, sy - 0.12 * HH]], c2, 0.07 * HH, 0);
        });
        p.poly(sp, null, ow);
      }
    }
    if (P2D && P2D.objeto) P2D.objeto(p);
    if (lapDraw) lapDraw();
    for (const a of arms) if (a.front) {
      drawArm(a);
      const [hx, hy] = a.pts[2];
      if (prop === "icecream") {
        p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
        p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
        mano(hx, hy);
      } else if (prop === "scepter") {
        p.band([[hx, hy + 14 * u], [hx + 4 * u, hy - 52 * u]], "#e8c45a", 4.5 * u, 1.4 * u, "round");
        p.ell(hx + 4.5 * u, hy - 58 * u, 8 * u, 8 * u, "#d2453b", 2 * u);
        p.ell(hx + 4.5 * u, hy - 68 * u, 3 * u, 3 * u, "#e8c45a", 1.4 * u);
        mano(hx, hy);
      } else if (prop === "scroll") {
        p.poly([[hx - 20 * u, hy - 14 * u], [hx + 20 * u, hy - 14 * u], [hx + 20 * u, hy + 6 * u], [hx - 20 * u, hy + 6 * u]], "#f1e2b8", 1.8 * u);
        for (const sd of [-1, 1]) p.ell(hx + sd * 21 * u, hy - 4 * u, 4 * u, 12 * u, "#e2cc94", 1.8 * u);
        for (const k of [0, 1]) p.stroke([[hx - 13 * u, hy - 8 * u + k * 7 * u], [hx + 12 * u, hy - 8 * u + k * 7 * u]], 1.2 * u, "#8a6a40");
        mano(hx, hy);
      } else if (prop === "lantern") {
        p.stroke([[hx, hy], [hx, hy + 12 * u]], 1.6 * u);
        p.ell(hx, hy + 30 * u, 26 * u, 26 * u, "rgba(255,214,110,0.28)", 0);
        p.poly([[hx - 9 * u, hy + 14 * u], [hx + 9 * u, hy + 14 * u], [hx + 11 * u, hy + 42 * u], [hx - 11 * u, hy + 42 * u]], "#ffd66e", 2 * u);
        p.ell(hx, hy + 29 * u, 4 * u, 7 * u, "#fff3b0", 0);
        p.poly([[hx - 11 * u, hy + 11 * u], [hx + 11 * u, hy + 11 * u], [hx + 8 * u, hy + 15 * u], [hx - 8 * u, hy + 15 * u]], "#3a3340", 1.4 * u);
        mano(hx, hy);
      } else if (prop === "dropper") {
        p.band([[hx - 2 * u, hy - 6 * u], [hx + 26 * u, hy - 22 * u]], "#dfeef5", 4.5 * u, 1.4 * u, "round");
        p.band([[hx - 2 * u, hy - 6 * u], [hx - 9 * u, hy - 2 * u]], "#d2453b", 7 * u, 1.6 * u, "round");
        mano(hx, hy);
      } else if (prop === "money") {
        for (const [a2, c] of [[-0.5, "#7fb26a"], [-0.15, "#8cc076"], [0.2, "#79ab63"]]) {
          const R = (pts) => rotPts(pts, a2, hx, hy);
          p.poly(R([[hx - 9 * u, hy - 30 * u], [hx + 9 * u, hy - 30 * u], [hx + 9 * u, hy + 2 * u], [hx - 9 * u, hy + 2 * u]]), c, 1.6 * u);
          const [ox, oy] = R([[hx, hy - 14 * u]])[0];
          p.ell(ox, oy, 4 * u, 5 * u, "#5e8f4c", 1.2 * u);
        }
        mano(hx, hy);
      } else if (Array.isArray(prop)) {
        const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
        const Rh = (pts) => rotPts(pts, ang, hx, hy);
        p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
        if (prop[0] === "axe") p.poly(Rh([[hx - 3 * u, hy - 60 * u], [hx + 24 * u, hy - 66 * u], [hx + 20 * u, hy - 50 * u], [hx + 24 * u, hy - 34 * u], [hx - 3 * u, hy - 40 * u]]), "#9aa2ab", 2.2 * u);
        else p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
        mano(hx, hy);
      }
    }
    if (prop === "shako") {
      const [hx, hy] = arms[0].pts[2];
      p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
      p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
      mano(hx, hy);
    }
    const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
    p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
    if (o.atras) o.atras(p, G2(300, false));
    hatBehind(p, o, H, 300, hc, light, thick, ow, false);
    const hp = blobPts(300, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    if (o.espalda) { const hcol = o.hair || "#3b2a1e"; p.shadedFill(hp, hcol, mul(hcol, SH_SKIN), light, H.a); }
    p.inkRing(hp, ow, thick);
    if (o.sello && !o.espalda) {
      const g = p.g, [bx, by] = p.P(300 - 27 * u, hc - 13 * u), r = 17 * u, gr = g.createRadialGradient(bx, by, 0, bx, by, r);
      gr.addColorStop(0, "rgba(255,255,255,0.85)");
      gr.addColorStop(0.35, "rgba(255,255,255,0.5)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr;
      g.fillRect(bx - r, by - r, 2 * r, 2 * r);
    }
    sombrero(p, o, hp, H, 300, hc, light, seed, facing, false, u);
    const brim = !!o.hat && !["hair", "bonnet", "cap", "crown", "tiara", "conical", "straw"].includes(o.hat);
    if (!o.espalda) faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout", { beard: o.beard, beardStyle: o.beardStyle, brows: o.brows, sello: o.sello, cejaCol: cejaDe(o), fem: o.fem });
    if (o.cabeza) o.cabeza(p, G2(300, false));
    if (P2D) {
      p.rot = A ? [rad(A), 300, hipY] : null;
      for (const a of P2D.encima ?? []) drawArm(a);
      if (P2D.despues) P2D.despues(p, arms, mano);
    }
    p.rot = null;
  };
  var ik = (hip, ank, l1, l2) => {
    const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
    const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
    return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
  };
  var SWING_HIP = 733;
  var bodySide = (p, o, opts) => {
    const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd(seed, 7) - 0.5)) };
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
    const thick = thickAngle(light), ow = 5 * u;
    const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
    const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
    const legs = [];
    let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
    if (mode === "march") {
      const S2 = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
      const st = (ph) => {
        const c = ((phase + ph) % 1 + 1) % 1;
        if (c < 0.5) {
          const s2 = c / 0.5;
          return { x: S2 / 2 - S2 * s2, h: 0, stance: true, s: s2 };
        }
        const s = (c - 0.5) / 0.5;
        return { x: -S2 / 2 + S2 * s - S2 / Math.PI * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: false, s };
      };
      const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
      const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
      hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
      for (const [L, near2] of [[fL, false], [nL, true]])
        legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near: near2 });
      lean = 4 + 3 * Math.cos(2 * two * phase);
      nearFwd = nL.x / (S2 / 2);
    } else if (mode === "push") {
      hipY = ankY - 0.87 * legLen;
      legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: false }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: true });
      lean = 14 * pose;
    } else if (mode === "swing") {
      hipY = SWING_HIP;
      const a = rad(60 * pose);
      for (const [dx, near2] of [[-6, false], [0, true]]) {
        const knee = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
        legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near: near2 });
      }
    } else if (mode === "sitSide") {
      hipY = ankY - l2 * 0.97;
      legs.push({ ank: [300 + l1 * 0.92 - 7 * u, ankY], pitch: 0, near: false }, { ank: [300 + l1 * 0.92, ankY], pitch: 0, near: true });
      lean = 7;
      const st = (pts, w, col) => { p.stroke(pts, w + 4 * u, INK); p.stroke(pts, w, col); };
      const sy = hipY + 0.13 * HH;
      st([[300 - 30 * u, sy + 6 * u], [300 - 34 * u, sole]], 7 * u, "#5a3a22");
      st([[300 + 26 * u, sy + 6 * u], [300 + 30 * u, sole]], 7 * u, "#6b4528");
      st([[300 - 44 * u, sy], [300 + 40 * u, sy]], 11 * u, "#8a5a32");
    } else {
      legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: false }, { ank: [300 + 4 * u, ankY], pitch: 0, near: true });
    }
    const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip = [300, hipY];
    p.rot = null;
    const conPantalon = !!o.sello && !o.dress;
    if (o.sello && o.cape) capaAtras(p, o, 292, chin, torsoBot, sole, W * 0.75, HH, u, light);
    for (const L of legs) {
      const knee = mode === "swing" ? [300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u] : ik(hip, L.ank, l1, l2);
      const hp0 = [300 + (L.near ? 0 : -5 * u), hipY];
      if (conPantalon) {
        const pl = [hp0, knee, [L.ank[0], L.ank[1] - 3 * u]];
        p.stroke(pl, 29 * u, INK);
        p.stroke(pl, 25.4 * u, L.near ? o.pants : shade(o.pants, 0.8));
      } else p.stroke([hp0, knee, L.ank], (o.sello ? 12 : 5.8) * u, L.near ? nearCol : farCol);
      const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
      const fa = [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], fb = [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u], fw = (o.sello ? 13 : 7.5) * u;
      footStroke(p, fa, fb, fw, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
      if (o.sello) suela(p, fa, fb, fw, u);
    }
    p.rot = lean ? [rad(lean), 300, hipY] : null;
    const T = {
      a: (o.build === "stout" ? 0.36 : 0.31) * W * (o.talle ?? 1),
      b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
      nTop: 2.2,
      nBot: 2.5,
      egg: 0.1,
      asym: 0.06,
      rot: 0,
      noise: 6e-3,
      seed: seed + 7
    };
    const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const armCol = o.armCol || mix(o.jacket, INK, 0.5), farArm = o.armCol ? mix(o.armCol, INK, 0.2) : mix(o.jacket, INK, 0.68);
    const S = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH;
    const swingArm = (ang) => {
      const e = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16) * Math.sign(ang || 1);
      return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
    };
    const armW = (o.sello ? 11 : 5.2) * u;
    const brazoS = (a, col) => {
      if (o.sello) brazoSello(p, o, curve(a[0], a[1], a[2]), armW, o.manga ? col === armCol ? o.manga : shade(o.manga, 0.85) : col, skin, u);
      else p.stroke(curve(a[0], a[1], a[2]), armW, col);
      if (o.sello) {
        const q0 = lerp2(a[1], a[2], 0.7), q1 = lerp2(a[1], a[2], 0.9);
        p.stroke([q0, q1], 15.5 * u, INK);
        p.stroke([q0, q1], 12.5 * u, ROJO);
        p.ell(a[2][0], a[2][1], 7.6 * u, 7.6 * u, skin, 3.6 * u);
      } else p.dot(a[2][0], a[2][1], 5.5 * u);
    };
    const rifle = !!o.rifle && (mode === "march" || mode === "stand");
    const B0 = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1 = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH];
    let near, far;
    if (mode === "swing") {
      near = [S, [S[0] + 12 * u, S[1] - 0.16 * HH], [300 + 6 * u, chin - 0.3 * HH]];
      far = [S, [S[0] + 8 * u, S[1] - 0.18 * HH], [300 + 2 * u, chin - 0.36 * HH]];
    } else if (mode === "push" || mode === "sitSide") {
      const reach = 0.55 * HH + 0.45 * HH * pose;
      let hN = [S[0] + reach, S[1] + (mode === "sitSide" ? -0.1 : 0.06) * HH];
      if (opts.hand) {
        const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
        const tg = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
        hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
      }
      near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN];
      far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 - 0.02 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]];
    } else if (rifle) {
      near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0];
      far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0);
    } else {
      near = swingArm(rad(-30) * nearFwd);
      far = mode === "march" ? swingArm(rad(30) * nearFwd) : null;
    }
    if (far) brazoS(far, farArm);
    const cintura = torsoBot - 26 * u;
    const dibujaTorso = () => {
      p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
      p.clip(tp, () => {
        if (o.belt) p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt, 5.5 * u, 1.8 * u);
        if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
        if (o.camisa) p.band([[tcx + 0.82 * T.a, chin - 8 * u], [tcx + 0.9 * T.a, torsoBot]], o.camisa, 0.5 * T.a, 2.4 * u);
        if (!o.dress && !o.limpio) for (let i = 0; i < (o.camisa ? 2 : 3); i++) {
          const y = chin + 0.16 * HH + i * 0.24 * HH;
          p.dot(tcx + 0.8 * T.a, y, 3 * u, INK);
          p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
        }
      });
      p.inkRing(tp, ow, thick);
    };
    if (!conPantalon) dibujaTorso();
    else {
      p.clip([[0, -400], [600, -400], [600, cintura], [0, cintura]], dibujaTorso);
      const xs = [];
      tp.forEach((q, i) => {
        const r = tp[(i + 1) % tp.length];
        if ((q[1] - cintura) * (r[1] - cintura) <= 0 && q[1] !== r[1]) xs.push(q[0] + (r[0] - q[0]) * (cintura - q[1]) / (r[1] - q[1]));
      });
      const xl = Math.min(...xs) + 2 * u, xr = Math.max(...xs) - 2 * u, yb = hipY + 8 * u, bl = 300 - 11 * u, br = 300 + 11 * u;
      const der = curve([xr, cintura], [(xr + br) / 2 + 1.5 * u, (cintura + yb) / 2], [br, yb]), izq = curve([bl, yb], [(xl + bl) / 2 - 1.5 * u, (cintura + yb) / 2], [xl, cintura]);
      p.poly([...der, ...izq], o.pants, 0);
      p.stroke(der, 3.6 * u);
      p.stroke(izq, 3.6 * u);
      p.stroke([[xl, cintura], [xr, cintura]], 3.6 * u);
      p.stroke([[xl + 2.5 * u, cintura + 7.5 * u], [xr - 2.5 * u, cintura + 7.5 * u]], 1.6 * u);
    }
    if (rifle) {
      p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round");
      p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    const G2s = (x) => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx: x, hc, side: true, skin, light, ow });
    if (o.torso) o.torso(p, G2s(tcx));
    if (o.sello && panueloVa(o)) panuelo(p, tcx + 0.55 * T.a, chin, u * 0.8);
    brazoS(near, armCol);
    const hx = 300 + 4 * u;
    if (o.atras) o.atras(p, G2s(hx));
    hatBehind(p, o, H, hx, hc, light, thick, ow, true);
    const hp = blobPts(hx, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    p.inkRing(hp, ow, thick);
    if (o.sello) {
      const g = p.g, [bx, by] = p.P(hx - 27 * u, hc - 13 * u), r = 17 * u, gr = g.createRadialGradient(bx, by, 0, bx, by, r);
      gr.addColorStop(0, "rgba(255,255,255,0.85)");
      gr.addColorStop(0.35, "rgba(255,255,255,0.5)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr;
      g.fillRect(bx - r, by - r, 2 * r, 2 * r);
    }
    sombrero(p, o, hp, H, hx, hc, light, seed, 1, true, u);
    const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
    faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout", { beard: o.beard, beardStyle: o.beardStyle, brows: o.brows, sello: o.sello, cejaCol: cejaDe(o), fem: o.fem });
    if (o.cabeza) o.cabeza(p, G2s(hx));
    p.rot = null;
  };

  // ../../tmp/tmp.fSd0P6XhWS/sombra.ts
  var SOMBRA = (x) => {
    const c = x.canvas, W = c.width, H = c.height, m = x.getTransform(), u = Math.hypot(m.a, m.b);
    const mk = () => {
      const t = document.createElement("canvas");
      t.width = W;
      t.height = H;
      return t;
    };
    const sil = mk();
    sil.getContext("2d").drawImage(c, 0, 0);
    const borde = (dx, dy, blur, color) => {
      const t = mk(), g = t.getContext("2d");
      g.drawImage(sil, 0, 0);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = color;
      g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "destination-out";
      g.filter = `blur(${blur * u}px)`;
      g.drawImage(sil, dx * u, dy * u);
      return t;
    };
    const sh = borde(-24, -14, 9, "#241238"), hl = borde(18, 14, 7, "#fff6df");
    x.save();
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = "source-atop";
    x.globalAlpha = 0.4;
    x.drawImage(sh, 0, 0);
    x.globalAlpha = 0.15;
    x.drawImage(hl, 0, 0);
    x.globalAlpha = 1;
    x.setTransform(m);
    x.translate(300, 440);
    x.scale(1, 0.38);
    const r = x.createRadialGradient(0, 0, 0, 0, 0, 105);
    r.addColorStop(0, "rgba(36,18,56,0.2)");
    r.addColorStop(0.6, "rgba(36,18,56,0.1)");
    r.addColorStop(1, "rgba(36,18,56,0)");
    x.fillStyle = r;
    x.fillRect(-110, -110, 220, 220);
    x.restore();
  };

  // ../../tmp/tmp.fSd0P6XhWS/ropa2d.ts
  var ORO = "#e8c45a";
  var BLANCO = "#f6f3ea";
  var TELA = [0.64, 0.66, 0.74];
  var panel = (p, G, pts, col, w = 3.6) => {
    p.gradFill(pts, col, mul(col, TELA), G.light);
    p.poly(pts, null, w * G.u);
  };
  var X = (G) => G.side ? G.tcx + 0.42 * G.ta : G.tcx;
  var falda = (p, G, col, largo, ancho = 1.15) => {
    const { tcx, ta, torsoBot: tb, HH, u } = G, w = G.side ? 0.75 : 1;
    panel(p, G, [[tcx - ta * 0.95 * w, tb - 26 * u], [tcx + ta * 0.95 * w, tb - 26 * u], [tcx + ta * ancho * w, tb + largo * HH], [tcx - ta * ancho * w, tb + largo * HH]], col);
  };
  var cinto = (p, G, col, hebilla = true) => {
    const { tcx, ta, torsoBot: tb, u } = G, w = G.side ? 0.7 : 0.97;
    p.band([[tcx - ta * w, tb - 24 * u], [tcx + ta * w, tb - 24 * u]], col, 8 * u, 2 * u);
    if (hebilla) p.poly([[X(G) - 6 * u, tb - 30 * u], [X(G) + 6 * u, tb - 30 * u], [X(G) + 6 * u, tb - 18 * u], [X(G) - 6 * u, tb - 18 * u]], ORO, 2 * u);
  };
  var botones = (p, G, ys, col = ROJO, dx = 0) => {
    for (const y of ys) p.ell(X(G) + dx * G.u, G.chin + y * G.u, 2.8 * G.u, 2.8 * G.u, col, 1.4 * G.u);
  };
  var pechera = (p, G, col, w0, largo, w1 = 0) => {
    const x = X(G), { chin, u } = G, k = G.side ? 0.5 : 1;
    p.poly([[x - w0 * k * u, chin - 3 * u], [x + w0 * k * u, chin - 3 * u], [x + w1 * k * u, chin + largo * u], [x - w1 * k * u, chin + largo * u]], col, 2.4 * u);
  };
  var cuello = (p, G, col) => {
    const x = X(G), { chin, u } = G;
    for (const s of [-1, 1]) p.poly([[x, chin + 3 * u], [x + s * 20 * u, chin - 4 * u], [x + s * 14 * u, chin + 14 * u]], col, 2.2 * u);
  };
  var caña = (col, alto) => (p, q, s, u, HH) => {
    p.band([[q[0] - s * 3 * u, q[1] - alto * HH], [q[0], q[1] - 2 * u]], col, 18 * u, 3 * u, "round");
  };
  var disco = (p, G, x, y, rx, ry, col, w = 3) => p.ell(G.hx + x * G.u, G.hc + y * G.u, rx * G.u, ry * G.u, col, w * G.u);
  var forma = (p, G, pts, col, w = 3.6) => p.poly(pts.map(([x, y]) => [G.hx + x * G.u, G.hc + y * G.u]), col, w * G.u);
  var arco = (x0, x1, y, h, n = 12) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [x0 + (x1 - x0) * t, y - h * Math.sin(Math.PI * t)];
  });
  var trenza = (p, G, s, col, lazo) => {
    for (let i = 0; i < 4; i++) disco(p, G, s * (46 + i * 1.5), 20 + i * 14, 10 - i * 0.7, 9, col, 2.6);
    disco(p, G, s * 52.5, 74, 5, 4.5, lazo, 2.2);
  };
  var base = (extra) => conSello({ jacket: "#888888", pants: "#38363f", boots: "#5a3b2a", skin: SKINS[1], limpio: true, ...extra });
  var ROPA2D = {
    papa: (c) => { const col = c || "#f6f3ea", capa = "#b3263a";
      return base({ jacket: col, dress: col, style: "robe", trim: ORO, sleeve: 1.6, pants: col, boots: capa, sinPanuelo: true, cape: capa,
        torso: (p, G) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.6 : 1;
          p.poly([[x - 30 * w * u, chin - 2 * u], [x + 30 * w * u, chin - 2 * u], [x + 34 * w * u, chin + 26 * u], [x, chin + 34 * u], [x - 34 * w * u, chin + 26 * u]], capa, 2.6 * u);
          p.band([[x - 26 * w * u, chin + 8 * u], [x, chin + 30 * u], [x + 26 * w * u, chin + 8 * u]], "#ffffff", 9 * u, 2 * u);
          p.band([[x, chin + 30 * u], [x, tb + 0.32 * HH]], "#ffffff", 10 * u, 2 * u);
          for (const y of [48, 78]) { p.stroke([[x - 4 * u, chin + y * u], [x + 4 * u, chin + y * u]], 2.6 * u, INK); p.stroke([[x, chin + (y - 4) * u], [x, chin + (y + 4) * u]], 2.6 * u, INK); }
          p.band([[tcx - ta * 0.9 * w, tb - 24 * u], [tcx + ta * 0.9 * w, tb - 24 * u]], ORO, 7 * u, 1.8 * u); },
        cabeza: (p, G) => { const dx = G.side ? 6 : 0;
          forma(p, G, [[dx - 38, -34], [dx - 34, -96], [dx, -126], [dx + 34, -96], [dx + 38, -34]], "#f8f6f0");
          forma(p, G, [[dx - 38, -46], [dx + 38, -46], [dx + 38, -34], [dx - 38, -34]], ORO, 2.4);
          forma(p, G, [[dx - 6, -46], [dx + 6, -46], [dx + 5, -118], [dx - 5, -118]], ORO, 2.2);
          forma(p, G, [[dx - 14, -84], [dx + 14, -84], [dx + 14, -76], [dx - 14, -76]], ORO, 2); } }); },
    sotana: (c) => { const col = c || "#1f1d24";
      return base({ jacket: col, dress: col, style: "robe", trim: mul(col, [1.6, 1.6, 1.6]), sleeve: 1.45, pants: col, boots: "#1e1e24", sinPanuelo: true,
        torso: (p, G) => { const x = X(G), { chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.6 : 1;
          p.band([[x - 15 * w * u, chin + 1 * u], [x + 15 * w * u, chin + 1 * u]], "#1f1d24", 9 * u, 2 * u, "round");
          p.poly([[x - 6 * u, chin - 3 * u], [x + 6 * u, chin - 3 * u], [x + 6 * u, chin + 6 * u], [x - 6 * u, chin + 6 * u]], "#ffffff", 1.8 * u);
          for (let i = 0; i < 9; i++) p.ell(x, chin + (16 + i * 12) * u, 2.4 * u, 2.4 * u, "#4a4652", 1 * u);
          p.band([[G.tcx - G.ta * 0.95 * w, tb - 24 * u], [G.tcx + G.ta * 0.95 * w, tb - 24 * u]], "#3a3644", 8 * u, 2 * u); } }); },
    mangasCamisa: (c) => { const col = c || "#f6f3ea";
      return base({ jacket: col, pants: "#2f3340", boots: "#1e1e24", sinPanuelo: true,
        torso: (p, G) => { const x = X(G), { chin, torsoBot: tb, u } = G, k = G.side ? 0.55 : 1;
          for (const s of [-1, 1]) p.poly([[x, chin + 12 * u], [x + s * 22 * k * u, chin - 4 * u], [x + s * 16 * k * u, chin + 16 * u]], mul(col, [0.9, 0.9, 0.9]), 2.2 * u);
          p.poly([[x - 5 * u, chin + 2 * u], [x + 5 * u, chin + 2 * u], [x, chin + 16 * u]], "#e2b48e", 1.4 * u);
          for (const y of [26, 44, 62]) p.ell(x, chin + y * u, 2.4 * u, 2.4 * u, "#c9c2b4", 1.2 * u);
          p.band([[G.tcx - G.ta * 0.97 * (G.side ? 0.7 : 1), tb - 22 * u], [G.tcx + G.ta * 0.97 * (G.side ? 0.7 : 1), tb - 22 * u]], "#2b2b33", 9 * u, 2 * u); } }); },
    mimo: (c) => { const col = c || "#f7f5ef", raya = "#1e1e24";
      return base({ jacket: col, manga: col, pants: "#1e1e24", boots: "#141418", skin: "#f7f5ef", sinPanuelo: true,
        torso: (p, G) => { const { chin, torsoBot: tb, tcx, ta, u } = G, w = G.side ? 0.7 : 0.95, x = X(G);
          for (let y = 12; y < (tb - chin) / u - 26; y += 16) p.stroke([[tcx - ta * w, chin + y * u], [tcx + ta * w, chin + y * u]], 6.5 * u, raya);
          for (const s of G.side ? [0] : [-1, 1]) p.band([[x + s * 20 * u, chin - 2 * u], [x + s * 16 * u, tb - 22 * u]], "#d93a34", 7 * u, 1.8 * u);
          cinto(p, G, raya, false); },
        cabeza: (p, G) => { const bc = "#1e1e24", dx = G.side ? 6 : 0;
          forma(p, G, [[dx - 52, -20], ...arco(dx - 52, dx + 54, -24, 40, 14), [dx + 54, -20], [dx + 32, -12], [dx - 36, -12]], bc, 3.4);
          disco(p, G, dx + 4, -64, 5, 5, bc, 2.4); } }); },
    transito: (c) => { const col = c || "#a9cdea", osc = "#1f2f55", bl = "#f4f4f0";
      return base({ jacket: col, manga: col, pants: osc, boots: "#141418", sinPanuelo: true, hat: "bicorne", bajar: 11,
        torso: (p, G) => { const x = X(G), { chin, u } = G; cuello(p, G, col);
          p.poly([[x - 4.5 * u, chin + 2 * u], [x + 4.5 * u, chin + 2 * u], [x + 7 * u, chin + 35 * u], [x, chin + 45 * u], [x - 7 * u, chin + 35 * u]], osc, 2.2 * u);
          if (!G.side) { p.ell(x - 22 * u, chin + 26 * u, 7 * u, 8 * u, ORO, 1.8 * u); p.poly([[x + 12 * u, chin + 20 * u], [x + 30 * u, chin + 20 * u], [x + 30 * u, chin + 34 * u], [x + 12 * u, chin + 34 * u]], mul(col, [0.88, 0.88, 0.9]), 2 * u); }
          cinto(p, G, bl); },
        cabeza: (p, G) => { const dx = G.side ? 8 : 0;
          forma(p, G, [[-48, -30], [-60, -62], [-30, -76], [30, -76], [60, -62], [48, -30]], osc);
          forma(p, G, [[-48, -42], [48, -42], [48, -30], [-48, -30]], bl, 2.6);
          forma(p, G, G.side ? [[30, -32], [66, -26], [62, -20], [26, -26]] : [[-42, -32], [42, -32], [34, -20], [-34, -20]], "#141418", 3);
          disco(p, G, dx, -56, 9, 9, ORO, 2); } }); },
    diacono: (c) => { const col = c || "#f4f1ea", est = "#c8322e";
      return base({ jacket: col, dress: col, style: "robe", trim: mul(col, [0.85, 0.85, 0.85]), sleeve: 1.5, pants: col, boots: "#5a3b2a", sinPanuelo: true,
        torso: (p, G) => { const { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.6 : 1;
          p.band([[tcx - ta * 0.8 * w, chin + 4 * u], [tcx + ta * 0.85 * w, tb + 0.1 * HH]], est, 11 * u, 2.2 * u);
          p.band([[tcx + ta * 0.85 * w, tb + 0.1 * HH], [tcx + ta * 0.95 * w, tb + 0.36 * HH]], est, 10 * u, 2.2 * u); } }); },
    campesino74: (c) => base({
      jacket: c || "#4f6f8f",
      pants: "#5a4a38",
      boots: "#2b2830",
      hat: "straw",
      sinPanuelo: true,
      torso: (p, G) => {
        falda(p, G, c || "#4f6f8f", 0.16, 1.08);
        const x = X(G), { chin, torsoBot: tb, u } = G;
        p.band([[x - 15 * u, chin + 1 * u], [x + 15 * u, chin + 1 * u]], mul(c || "#4f6f8f", TELA), 7 * u, 2 * u, "round");
        p.stroke([[x, chin + 4 * u], [x, tb + 0.15 * G.HH]], 2 * u, INK);
        for (const y of [14, 32, 50]) {
          p.stroke([[x - 9 * u, chin + y * u], [x + 9 * u, chin + y * u]], 3.4 * u, INK);
          botones(p, G, [y]);
        }
        if (!G.side) p.poly([[x + 16 * u, tb - 14 * u], [x + 32 * u, tb - 16 * u], [x + 33 * u, tb + 1 * u], [x + 17 * u, tb + 3 * u]], "#c49a63", 2 * u);
      }
    }),
    minero: (c) => {
      const col = c || "#b8342c", raya = mul(col, [0.6, 0.6, 0.62]);
      return base({
        jacket: col,
        pants: "#5a4632",
        boots: "#3a2a1e",
        sinPanuelo: true,
        torso: (p, G) => {
          const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G, w = G.side ? 0.7 : 0.92;
          for (const k of [-0.5, 0, 0.5]) p.stroke([[tcx + k * ta * w, chin + 4 * u], [tcx + k * ta * w, tb - 28 * u]], 2.6 * u, raya);
          for (const y of [18, 36, 54]) p.stroke([[tcx - ta * w, chin + y * u], [tcx + ta * w, chin + y * u]], 2.6 * u, raya);
          cuello(p, G, col);
          botones(p, G, [24, 40], INK);
          for (const s of G.side ? [0] : [-1, 1]) p.band([[x + s * 19 * u, chin - 2 * u], [x + s * 15 * u, tb - 26 * u]], "#4a3426", 6 * u, 1.6 * u);
          cinto(p, G, "#4a3426");
        },
        cabeza: (p, G) => {
          const hc = "#6b5238";
          forma(p, G, [[-38, -40], [-35, -88], [-13, -82], [0, -77], [13, -82], [35, -88], [38, -40]], hc);
          forma(p, G, [[-38, -50], [38, -50], [38, -41], [-38, -41]], "#2b2830", 2.4);
          forma(p, G, [[-66, -42], [66, -42], [72, -34], [-72, -34]], hc, 3);
        }
      });
    },
  explorador: (c) => { const col = c || "#8b2e2e", osc = mul(col, [0.66, 0.66, 0.7]), calza = "#3a3f55", bota = "#4a2f20";
    return base({ jacket: col, manga: col, pants: calza, boots: bota, sinPanuelo: true, caña: caña(bota, 0.3),
    torso: (p, G) => { const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G, w = G.side ? 0.7 : 0.92;
      falda(p, G, col, 0.14, 1.12);
      for (const k of [-0.6, -0.2, 0.2, 0.6]) p.stroke([[tcx + k * ta * w, chin + 8 * u], [tcx + k * ta * w, tb - 28 * u]], 2.4 * u, osc);
      p.band([[x - 16 * u, chin + 1 * u], [x + 16 * u, chin + 1 * u]], BLANCO, 8 * u, 2 * u, "round");
      botones(p, G, [16, 30, 44], ORO);
      cinto(p, G, "#4a3426"); },
    cabeza: (p, G) => { const bc = "#2b2830", dx = G.side ? 8 : 0;
      forma(p, G, [[dx - 48, -30], ...arco(dx - 48, dx + 48, -34, 30, 14), [dx + 48, -30]], bc, 3.2);
      disco(p, G, dx, -29, 66, 11, bc, 3.2);
      forma(p, G, [[dx + 26, -44], [dx + 52, -82], [dx + 62, -80], [dx + 36, -42]], BLANCO, 2.4);
      disco(p, G, dx + 30, -44, 7, 6, ORO, 2); } }); },
  indigena: (c) => { const col = c || "#efe3c8", piel = "#b8794b", fr = "#c8322e";
    return base({ jacket: col, manga: piel, corta: true, pants: piel, boots: "#7a4f32", skin: piel, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "short",
    torso: (p, G) => { const { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.75 : 1;
      falda(p, G, col, 0.34, 1.16);
      const zig = (y, a) => { const pts = []; for (let i = 0; i <= 10; i++) pts.push([tcx - ta * a * w + (2 * ta * a * w) * i / 10, y + (i % 2 ? -7 : 7) * u]); p.stroke(pts, 4 * u, fr); };
      p.band([[tcx - ta * 0.92 * w, chin + 26 * u], [tcx + ta * 0.92 * w, chin + 26 * u]], "#2b2830", 16 * u, 1.6 * u);
      zig(chin + 26 * u, 0.88);
      zig(tb + 0.27 * HH, 1.1);
      const x = X(G); for (let i = -3; i <= 3; i++) p.ell(x + i * 7 * u, chin + 4 * u + Math.abs(i) * -1.2 * u, 3.4 * u, 3.4 * u, i % 2 ? "#e8c45a" : "#3a8fd0", 1.2 * u); },
    cabeza: (p, G) => { p.band([[G.hx - 52 * G.u, G.hc - 30 * G.u], [G.hx + 52 * G.u, G.hc - 30 * G.u]], fr, 9 * G.u, 2 * G.u); } }); },
  caciqueDorado: (c) => { const oro = c || "#e8b52e", osc = "#b8861c", br = "#fff6c8";
    return base({ jacket: oro, manga: oro, corta: true, pants: oro, boots: osc, skin: oro, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "short",
    torso: (p, G) => { const { chin, tcx, ta, u } = G, w = G.side ? 0.75 : 1, x = X(G);
      falda(p, G, osc, 0.22, 1.1);
      p.poly([[x - 32 * u * w, chin + 12 * u], [x + 32 * u * w, chin + 12 * u], [x + 22 * u * w, chin + 34 * u], [x, chin + 42 * u], [x - 22 * u * w, chin + 34 * u]], "#f6cf3a", 2.4 * u);
      p.ell(x, chin + 26 * u, 6 * u, 6 * u, "#2f8f5b", 1.6 * u);
      for (const [a, b] of [[-0.55, 58], [0.45, 80], [-0.15, 104], [0.6, 40]]) p.ell(tcx + a * ta * w, chin + b * u, 3.4 * u, 3.4 * u, br, 0.8 * u); },
    cabeza: (p, G) => { const dx = G.side ? 8 : 0, cols = ["#d93a34", "#2f8f5b", "#3a6fd0", "#f0c94f", "#3a6fd0", "#2f8f5b", "#d93a34"];
      cols.forEach((col, i) => { const a = (i - 3) * 0.3, bx = dx + Math.sin(a) * 38, by = -46 + (1 - Math.cos(a)) * 18;
        forma(p, G, [[bx - 9, by], [bx + Math.sin(a) * 70 - 10, by - Math.cos(a) * 70], [bx + Math.sin(a) * 74 + 5, by - Math.cos(a) * 70], [bx + 9, by]], col, 2.4); });
      forma(p, G, [[dx - 52, -40], ...arco(dx - 52, dx + 52, -44, 12, 10), [dx + 52, -40], [dx + 50, -28], [dx - 50, -28]], "#f6cf3a", 3);
      disco(p, G, dx, -35, 8, 6, "#2f8f5b", 2); } }); },
  kogui: (c) => { const col = c || "#f4f2ea", piel = "#b8794b";
    return base({ jacket: col, manga: col, pants: col, boots: "#7a4f32", skin: piel, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "long",
    torso: (p, G) => { const { chin, torsoBot: tb, tcx, ta, HH, u } = G, w = G.side ? 0.75 : 1;
      falda(p, G, col, 0.42, 1.12);
      p.stroke([[tcx - ta * 0.85 * w, chin + 4 * u], [tcx + ta * 0.75 * w, tb + 0.12 * HH]], 6 * u, "#7a4f32");
      const bx = tcx + ta * 0.55 * w, by = tb + 0.06 * HH, bw = ta * 0.62 * w, bh = 0.42 * HH;
      p.poly([[bx, by], [bx + bw, by], [bx + bw * 0.95, by + bh], [bx + bw * 0.05, by + bh]], "#c9a272", 2 * u);
      for (const f of [0.3, 0.55, 0.8]) p.stroke([[bx + bw * 0.03, by + bh * f], [bx + bw * 0.97, by + bh * f]], 3 * u, f === 0.55 ? "#7a4f32" : "#2b2830"); },
    cabeza: (p, G) => { const dx = G.side ? 8 : 0;
      forma(p, G, [[dx - 50, -36], [dx - 24, -82], [dx - 6, -104], [dx + 6, -104], [dx + 24, -82], [dx + 50, -36], [dx, -30]], "#f7f5ee", 3); } }); },
  indigenaMujer: (c) => { const col = c || "#d9573f", piel = "#b8794b";
    return base({ jacket: col, dress: col, style: "robe", trim: "#f0c94f", sleeve: 1.5, manga: col, pants: col, boots: "#7a4f32", skin: piel, sinPanuelo: true, hat: "hair", hair: "#1f1b24", hairStyle: "long",
    torso: (p, G) => { const { chin, tcx, ta, u } = G, w = G.side ? 0.7 : 1;
      for (const y of [30, 44]) { const pts = []; for (let i = 0; i <= 10; i++) pts.push([tcx - ta * 0.85 * w + (1.7 * ta * w) * i / 10, chin + (y + (i % 2 ? -5 : 5)) * u]); p.stroke(pts, 3.6 * u, y === 30 ? "#f0c94f" : "#2b2830"); }
      const x = X(G); for (let i = -3; i <= 3; i++) p.ell(x + i * 7 * u, chin + 4 * u, 3.4 * u, 3.4 * u, i % 2 ? "#3a8fd0" : "#f6f3ea", 1.2 * u); } }); },
    moderno: (c) => base({
      jacket: c || "#f08a2c",
      pants: "#3b5ba9",
      boots: "#f4f1ea",
      sinPanuelo: true,
      torso: (p, G) => {
        const x = X(G), { chin, torsoBot: tb, u } = G;
        p.stroke([[x, chin + 10 * u], [x, tb - 28 * u]], 2 * u, INK);
        cuello(p, G, "#ffffff");
        botones(p, G, [24, 40, 56]);
        cinto(p, G, "#5a3b2a", false);
      }
    }),
    traje: (c) => base({
      jacket: c || "#5a6170",
      pants: c || "#5a6170",
      boots: "#2b2830",
      sinPanuelo: true,
      torso: (p, G) => {
        falda(p, G, c || "#5a6170", 0.14, 1.04);
        const x = X(G), { chin, u } = G;
        pechera(p, G, "#ffffff", 17, 50, 2);
        p.poly([[x - 4.5 * u, chin + 2 * u], [x + 4.5 * u, chin + 2 * u], [x + 7 * u, chin + 35 * u], [x, chin + 45 * u], [x - 7 * u, chin + 35 * u]], ROJO, 2.2 * u);
        for (const s of [-1, 1]) p.poly([[x + s * 17 * u, chin - 4 * u], [x + s * 29 * u, chin + 6 * u], [x + s * 20 * u, chin + 20 * u], [x + s * 23 * u, chin + 25 * u], [x + s * 3 * u, chin + 52 * u]], mul(c || "#5a6170", [0.85, 0.85, 0.88]), 2.4 * u);
        botones(p, G, [62], INK);
      }
    }),
    bata: (c) => base({
      jacket: c || "#f7f7f2",
      armCol: "#e4e7ea",
      manga: "#eceef0",
      pants: "#2b2b33",
      boots: "#2b2830",
      sinPanuelo: true,
      torso: (p, G) => {
        { const { torsoBot: tb, HH, u, tcx, ta, chin } = G, xx = X(G), ww = G.side ? 0.75 : 1, col = c || "#f7f7f2", Q = [[tcx - ta * 0.98 * ww, chin + 16 * u], [tcx + ta * 0.98 * ww, chin + 16 * u], [tcx + ta * 1.12 * ww, tb + 0.85 * HH], [tcx - ta * 1.12 * ww, tb + 0.85 * HH]]; p.gradFill(Q, col, mul(col, TELA), G.light); p.stroke([Q[0], Q[3], Q[2], Q[1]], 3.6 * u, INK); p.stroke([[xx, tb - 60 * u], [xx, tb + 0.85 * HH]], 2 * u, "#b9bec4"); for (const k of [0.15, 0.4]) p.ell(xx, tb + k * HH, 2.8 * u, 2.8 * u, INK, 1.4 * u); p.poly([[xx - 34 * u, tb + 0.1 * HH], [xx - 18 * u, tb + 0.1 * HH], [xx - 18 * u, tb + 0.24 * HH], [xx - 34 * u, tb + 0.24 * HH]], "#eef0f1", 2 * u); }
        const x = X(G), { chin, u } = G;
        pechera(p, G, "#ffffff", 17, 50, 2);
        p.poly([[x - 4.5 * u, chin + 2 * u], [x + 4.5 * u, chin + 2 * u], [x + 7 * u, chin + 35 * u], [x, chin + 45 * u], [x - 7 * u, chin + 35 * u]], "#2b2b33", 2.2 * u);
        for (const s of [-1, 1]) p.poly([[x + s * 17 * u, chin - 4 * u], [x + s * 29 * u, chin + 6 * u], [x + s * 20 * u, chin + 20 * u], [x + s * 23 * u, chin + 25 * u], [x + s * 3 * u, chin + 52 * u]], "#dfe3e6", 2.4 * u);
        p.poly([[x + 16 * u, chin + 30 * u], [x + 30 * u, chin + 30 * u], [x + 30 * u, chin + 42 * u], [x + 16 * u, chin + 42 * u]], "#eef0f1", 2 * u);
        botones(p, G, [62, 78], INK);
      }
    }),
    soldado: (c) => base({
      jacket: c || "#8c8a55",
      pants: "#77744a",
      boots: "#4a3a2a",
      sinPanuelo: true,
      caña: caña("#4a3a2a", 0.25),
      torso: (p, G) => {
        falda(p, G, c || "#8c8a55", 0.1, 1.05);
        const x = X(G), { chin, u } = G;
        cuello(p, G, "#77744a");
        if (!G.side) for (const s of [-1, 1]) {
          p.poly([[x + s * 11 * u, chin + 22 * u], [x + s * 31 * u, chin + 22 * u], [x + s * 31 * u, chin + 40 * u], [x + s * 11 * u, chin + 40 * u]], "#7e7c4c", 2 * u);
          p.ell(x + s * 21 * u, chin + 26 * u, 2 * u, 2 * u, ORO, u);
        }
        botones(p, G, [24, 40, 56], ORO);
        cinto(p, G, "#5a3e2b");
      },
      atras: (p, G) => {
        for (const s of G.side ? [-1] : [-1, 1]) forma(p, G, [[s * 40, -22], [s * 57, 22], [s * 38, 18], [s * 34, -20]], c || "#8c8a55");
      },
      cabeza: (p, G) => {
        forma(p, G, [...arco(-52, 52, -25, 36), [52, -25]], c || "#8c8a55");
        forma(p, G, [[-55, -28], [58, -27], [64, -19], [-55, -21]], "#5a5a3a", 3);
        forma(p, G, Array.from({ length: 10 }, (_, i) => {
          const r = i % 2 ? 3.5 : 8.5, a = i * Math.PI / 5 - Math.PI / 2;
          return [(G.side ? 18 : 0) + r * Math.cos(a), -44 + r * Math.sin(a)];
        }), ORO, 1.8);
      }
    }),
    emperador: (c) => {
      const col = c || "#2c4a8c";
      return base({
        jacket: col,
        pants: "#3a3f55",
        boots: "#1e1e24",
        hat: "bicorne",
        bajar: 12,
        manga: col,
        sinPanuelo: true,
        caña: caña("#1e1e24", 0.2),
        torso: (p, G) => {
          falda(p, G, col, 0.28, 1.18);
          const x = X(G), { chin, tcx, ta, u } = G;
          cuello(p, G, ORO);
          for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 38, 54], ORO, s * 12);
          p.band([[x - 22 * u, chin + 4 * u], [x + 22 * u, G.torsoBot - 30 * u]], ROJO, 9 * u, 2 * u);
          cinto(p, G, "#1e1e24");
          for (const s of G.side ? [-1] : [-1, 1]) {
            const ex = tcx + s * ta * 0.82;
            p.ell(ex, chin + 10 * u, 17 * u, 9 * u, ORO, 2.4 * u);
            for (const k of [-10, -4, 2, 8]) p.stroke([[ex + k * u, chin + 16 * u], [ex + (k + s) * u, chin + 29 * u]], 3.4 * u, ORO);
          }
        },
        cabeza: (p, G) => {
          forma(p, G, [[-34, -34], [-39, -86], [-12, -92], [14, -91], [39, -86], [34, -34]], "#4a3a30");
          forma(p, G, [[-35, -48], [35, -48], [35, -37], [-35, -37]], ORO, 2.4);
          disco(p, G, 0, -33, 60, 8, "#4a3a30", 3.6);
          forma(p, G, [[24, -52], [34, -84], [52, -112], [70, -116], [62, -92], [44, -66]], "#2f9a86", 3);
          disco(p, G, 56, -100, 8, 9, "#3b5ba9", 2);
          disco(p, G, 56, -100, 3.5, 4, ORO, 1.2);
          disco(p, G, 24, -50, 8, 8, ROJO, 2.4);
        }
      });
    },
  oficialAleman: (c) => { const col = c || "#6b7563", osc = "#3f4a3c", PL = "#cfd4da"; return base({ jacket: col, pants: col, boots: "#1b1b20", manga: col, sinPanuelo: true, hat: "bicorne", bajar: 11, caña: caña("#1b1b20", 0.34),
    torso: (p, G) => { falda(p, G, col, 0.18, 1.08); const x = X(G), { chin, u } = G; cuello(p, G, osc);
      if (!G.side) { for (const s of [-1, 1]) { p.poly([[x + s * 6 * u, chin - 2 * u], [x + s * 20 * u, chin - 2 * u], [x + s * 20 * u, chin + 9 * u], [x + s * 6 * u, chin + 9 * u]], osc, 1.6 * u); p.stroke([[x + s * 9 * u, chin + 3.5 * u], [x + s * 17 * u, chin + 3.5 * u]], 2.2 * u, PL);
        p.poly([[x + s * 12 * u, chin + 24 * u], [x + s * 30 * u, chin + 24 * u], [x + s * 30 * u, chin + 38 * u], [x + s * 12 * u, chin + 38 * u]], mul(col, [0.88, 0.88, 0.88]), 2 * u); p.ell(x + s * 21 * u, chin + 27 * u, 2 * u, 2 * u, PL, u); } }
      botones(p, G, [24, 40, 56], PL); cinto(p, G, "#1b1b20"); },
    cabeza: (p, G) => { const dx = G.side ? 8 : 0;
      forma(p, G, [[-48, -30], [-60, -62], [-30, -76], [30, -76], [60, -62], [48, -30]], col);
      forma(p, G, [[-48, -42], [48, -42], [48, -30], [-48, -30]], osc, 2.6);
      p.stroke([[G.hx - 40 * G.u, G.hc - 44 * G.u], [G.hx + 40 * G.u, G.hc - 44 * G.u]], 2.6 * G.u, PL);
      forma(p, G, G.side ? [[30, -32], [66, -26], [62, -20], [26, -26]] : [[-42, -32], [42, -32], [34, -20], [-34, -20]], "#141418", 3);
      disco(p, G, dx, -36, 6, 6, PL, 1.6); } }); },
    policia: (c) => {
      const col = c || "#26324f";
      return base({
        jacket: col,
        pants: col,
        boots: "#1e1e24",
        manga: col,
        sinPanuelo: true,
        hat: "bicorne",
        bajar: 11,
        torso: (p, G) => {
          falda(p, G, col, 0.2, 1.08);
          botones(p, G, [20, 36, 52], ORO);
          cinto(p, G, "#1e1e24");
          if (!G.side) {
            const x = X(G);
            p.ell(x - 20 * G.u, G.chin + 24 * G.u, 8 * G.u, 9 * G.u, ORO, 2 * G.u);
          }
        },
        cabeza: (p, G) => {
          forma(p, G, [...arco(-46, 46, -32, 38), [46, -32]], col);
          forma(p, G, [[-50, -34], [54, -34], [62, -22], [-50, -26]], "#15151c", 3);
          disco(p, G, G.side ? 20 : 0, -50, 8, 9, ORO, 2);
        }
      });
    },
    zar: (c) => {
      const col = c || "#2f6b4f";
      return base({
        jacket: col,
        pants: "#7a2530",
        boots: "#1e1e24",
        manga: col,
        sinPanuelo: true,
        hat: "bicorne",
        bajar: 11,
        caña: caña("#1e1e24", 0.32),
        torso: (p, G) => {
          falda(p, G, col, 0.3, 1.22);
          const x = X(G), { chin, tcx, ta, u } = G;
          pechera(p, G, "#f6f3ea", 7, 24, 1);
          for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [30, 46, 62], ORO, s * 14);
          p.band([[x - 24 * u, chin + 6 * u], [x + 22 * u, G.torsoBot - 30 * u]], ROJO, 10 * u, 2 * u);
          cinto(p, G, ORO);
          for (const s of G.side ? [-1] : [-1, 1]) p.ell(tcx + s * ta * 0.82, chin + 10 * u, 15 * u, 8 * u, ORO, 2.4 * u);
        },
        cabeza: (p, G) => {
          forma(p, G, [[-46, -36], [-30, -72], [0, -62], [30, -72], [46, -36]], "#23232b");
          disco(p, G, 0, -36, 58, 7, "#23232b", 3.4);
          disco(p, G, 24, -52, 8, 8, ORO, 2.2);
        }
      });
    },
    boyardo: (c) => {
      const col = c || "#7b3f2a";
      return base({
        jacket: col,
        pants: "#3a3340",
        boots: "#4a2e1e",
        manga: col,
        sinPanuelo: true,
        caña: caña("#4a2e1e", 0.22),
        torso: (p, G) => {
          falda(p, G, col, 0.44, 1.3);
          const x = X(G), { chin, torsoBot: tb, HH, u } = G;
          p.band([[x, chin + 8 * u], [x, tb + 0.42 * HH]], "#5a3b2a", 8 * u, 2 * u);
          for (const y of [20, 38]) {
            p.stroke([[x - 16 * u, chin + y * u], [x + 16 * u, chin + y * u]], 4 * u, ORO);
          }
          cinto(p, G, ORO, false);
          p.band([[x - 24 * u, chin], [x, chin + 10 * u], [x + 24 * u, chin]], "#6a4a32", 11 * u, 2.4 * u, "round");
        },
        cabeza: (p, G) => {
          forma(p, G, [[-36, -38], [-40, -84], [-20, -96], [20, -96], [40, -84], [36, -38]], mul(col, [0.85, 0.85, 0.85]));
          forma(p, G, [[-50, -46], [50, -46], [52, -28], [-52, -28]], "#6a4a32");
        }
      });
    },
    guardiaRuso: (c) => {
      const col = c || "#a8342c";
      return base({
        jacket: col,
        pants: "#3a3340",
        boots: "#c9962f",
        manga: col,
        sinPanuelo: true,
        caña: caña("#c9962f", 0.24),
        torso: (p, G) => {
          falda(p, G, col, 0.36, 1.22);
          const x = X(G), { chin, u } = G;
          for (const y of [18, 34, 50]) {
            p.stroke([[x - 19 * u, chin + y * u], [x + 19 * u, chin + y * u]], 4.4 * u, ORO);
          }
          cinto(p, G, "#2b2830");
        },
        cabeza: (p, G) => {
          forma(p, G, [...arco(-42, 42, -40, 44), [42, -40]], col);
          forma(p, G, [[-50, -46], [50, -46], [51, -29], [-51, -29]], "#4a3526");
          disco(p, G, 0, -86, 7, 7, ORO, 2);
        }
      });
    },
    napoleon: (c) => napo(c, false),
    imperio: (c) => napo(c, true),
  colonial: (c) => { const col = c || "#7a3b2a", cha = "#e8c86a", blanco = "#f6f3ea", peluca = "#e9e6df", som = "#26232b";
    return base({ jacket: col, pants: "#e6d6b0", boots: "#2b2830", manga: col, sinPanuelo: true, caña: caña(blanco, 0.3),
      fondo: (p, G) => { const { tcx, ta, torsoBot: tb, HH, u } = G; for (const s of [-1, 1]) panel(p, G, [[tcx + s * ta * 0.35, tb - 24 * u], [tcx + s * ta * 1.02, tb - 24 * u], [tcx + s * ta * 1.22, tb + 0.42 * HH], [tcx + s * ta * 0.6, tb + 0.36 * HH]], col); },
      torso: (p, G) => { const x = X(G), { chin, torsoBot: tb, u } = G;
        pechera(p, G, cha, 14, (tb - chin) / u - 18, 14);
        botones(p, G, [24, 38, 52, 66], "#8a5a2b");
        for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 42, 62], ORO, s * 24);
        p.poly([[x - 10 * u, chin - 3 * u], [x + 10 * u, chin - 3 * u], [x + 7 * u, chin + 22 * u], [x, chin + 27 * u], [x - 7 * u, chin + 22 * u]], blanco, 2 * u); },
      atras: (p, G) => { for (const s of G.side ? [-1] : [-1, 1]) { disco(p, G, s * 50, -6, 11, 10, peluca, 2.4); disco(p, G, s * 51, 12, 11, 10, peluca, 2.4); } if (G.side) { disco(p, G, -60, 26, 7, 14, peluca, 2.2); disco(p, G, -60, 18, 7, 5, "#1e1e24", 1.6); } },
      cabeza: (p, G) => { const dx = G.side ? 6 : 0;
        forma(p, G, [...arco(dx - 38, dx + 38, -40, 40), [dx + 38, -40]], som);
        forma(p, G, [[dx - 66, -58], [dx - 44, -40], [dx, -30], [dx + 44, -40], [dx + 66, -58], [dx + 50, -30], [dx, -20], [dx - 50, -30]], som, 3.4);
        p.stroke([[G.hx + (dx - 60) * G.u, G.hc - 54 * G.u], [G.hx + (dx - 44) * G.u, G.hc - 37 * G.u], [G.hx + dx * G.u, G.hc - 27 * G.u], [G.hx + (dx + 44) * G.u, G.hc - 37 * G.u], [G.hx + (dx + 60) * G.u, G.hc - 54 * G.u]], 3 * G.u, ORO);
        disco(p, G, dx + 30, -44, 6, 6, ORO, 2); } }); },
    holandes: (c) => base({
      jacket: c || "#2f2f3d",
      pants: c || "#2f2f3d",
      boots: "#2b2830",
      sinPanuelo: true,
      manga: c || "#2f2f3d",
      caña: caña("#f4f1ea", 0.28),
      torso: (p, G) => {
        falda(p, G, c || "#2f2f3d", 0.24, 1.2);
        botones(p, G, [34, 49, 64], ORO);
        cinto(p, G, "#8b5a2b");
        gorguera(p, G);
      },
      cabeza: (p, G) => {
        forma(p, G, [[-31, -33], [-25, -80], [-8, -86], [14, -85], [27, -78], [32, -33]], "#26262f");
        forma(p, G, [[-30, -46], [31, -46], [32, -36], [-31, -36]], "#8b5a2b", 2.4);
        disco(p, G, 0, -32, 68, 9, "#26262f", 3.6);
      }
    }),
    holandesa: (c) => base({
      jacket: c || "#3f5f6e",
      dress: c || "#3f5f6e",
      dressStyle: "lady",
      trim: "#f6f3ea",
      torso: (p, G) => {
        const { tcx, chin, sole, W, HH, u } = G, y = chin + 62 * u;
        panel(p, G, [[tcx - 0.2 * W, y], [tcx + 0.2 * W, y], [tcx + 0.31 * W, sole - 0.42 * HH], [tcx - 0.31 * W, sole - 0.42 * HH]], "#f4f1ea", 3);
        p.band([[tcx - 0.28 * W, y], [tcx + 0.28 * W, y]], "#f4f1ea", 7 * u, 2 * u, "round");
        gorguera(p, G);
      },
      atras: (p, G) => forma(p, G, [...arco(-62, 62, -2, 66), [57, 30], [40, 34], [-40, 34], [-57, 30]], "#f6f3ea"),
      cabeza: (p, G) => {
        forma(p, G, [...arco(-54, 54, -14, 46), ...arco(44, -44, -20, 15)], "#ffffff", 3);
      }
    }),
    barroco: (c) => base({
      jacket: c || "#7b2d3a",
      pants: "#3a3a48",
      boots: "#2b2830",
      sinPanuelo: true,
      manga: c || "#7b2d3a",
      caña: caña("#f4f1ea", 0.34),
      torso: (p, G) => {
        falda(p, G, c || "#7b2d3a", 0.3, 1.28);
        const x = X(G), { chin, torsoBot: tb, tcx, ta, HH, u } = G;
        p.band([[x, chin + 24 * u], [x, tb + 0.28 * HH]], ORO, 6 * u, 1.6 * u);
        p.band([[tcx - ta * 1.2, tb + 0.26 * HH], [tcx + ta * 1.2, tb + 0.26 * HH]], ORO, 6 * u, 1.6 * u);
        botones(p, G, [38, 54, 70], ORO, 9);
        for (const s of [-1, 1]) p.poly([[x, chin - 3 * u], [x + s * 27 * u, chin - 3 * u], [x + s * 30 * u, chin + 24 * u], [x + s * 15 * u, chin + 30 * u], [x, chin + 13 * u]], "#ffffff", 2.4 * u);
      },
      atras: (p, G) => {
        const pelo = "#5a3e2b";
        for (const [x, y] of [[-46, -14], [-56, 6], [-52, 28], [-43, 47], [46, -14], [56, 6], [52, 28], [43, 47]]) disco(p, G, x, y, 17, 16, pelo);
      },
      cabeza: (p, G) => {
        for (const [x, y] of [[-38, -31], [38, -31], [-22, -43], [22, -43], [0, -46]]) disco(p, G, x, y, 15, 13, "#5a3e2b", 2.8);
      }
    }),
    jinete: (c) => {
      const col = c || "#2f8f5b", cl = "#f6f3ea", bota = "#25212a";
      return base({ jacket: col, manga: col, pants: cl, boots: bota, caña: caña(bota, 0.36), sinPanuelo: true, limpio: true,
        torso: (p, G) => {
          const { tcx, ta, chin, u } = G, w = G.side ? 0.8 : 0.96, y = chin + 36 * u;
          p.band([[tcx - ta * w, y], [tcx + ta * w, y]], cl, 15 * u, 2.2 * u);
          cinto(p, G, "#5a3b2a", false);
        },
        cabeza: (p, G) => {
          const dx = G.side ? 6 : 0;
          forma(p, G, [[dx - 52, -30], ...arco(dx - 52, dx + 52, -34, 50, 14), [dx + 52, -30]], cl, 3.4);
          forma(p, G, [[dx - 8, -32], ...arco(dx - 8, dx + 8, -36, 47, 6), [dx + 8, -32]], col, 2.4);
          if (G.side) forma(p, G, [[dx + 36, -36], [dx + 80, -32], [dx + 76, -24], [dx + 34, -27]], col, 3);
          else forma(p, G, [[-46, -34], [46, -34], [36, -20], [-36, -20]], col, 3);
          disco(p, G, dx, -84, 5, 4, col, 2.2);
        }
      });
    },
    corredor: (c) => {
      const col = c || "#f6f3ea", short = "#2b3a67";
      return base({
        jacket: col,
        manga: col,
        corta: true,
        pants: SKINS[1],
        boots: "#3a2a1e",
        sinPanuelo: true,
        limpio: true,
        torso: (p, G) => {
          const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.78 : 1, x = X(G), cy = tb - 30 * u;
          const q = (s, k, y) => [tcx + s * ta * k * w, y];
          if (G.side) panel(p, G, [q(-1, 0.9, cy), q(1, 0.9, cy), q(1, 1.06, tb + 0.2 * HH), q(-1, 1.06, tb + 0.2 * HH)], short);
          else {
            panel(p, G, [q(-1, 0.9, cy), q(1, 0.9, cy), q(1, 1.16, tb + 0.2 * HH), q(0.12, 1, tb + 0.2 * HH), [tcx, tb + 0.06 * HH], q(-0.12, 1, tb + 0.2 * HH), q(-1, 1.16, tb + 0.2 * HH)], short);
          }
          p.band([q(-1, 0.9, cy), q(1, 0.9, cy)], ROJO, 6 * u, 2 * u);
          const bw = G.side ? 15 : 22, by0 = chin + 22 * u;
          p.poly([[x - bw * u, by0], [x + bw * u, by0], [x + bw * u, by0 + 26 * u], [x - bw * u, by0 + 26 * u]], "#ffffff", 2.2 * u);
          p.stroke([[x - (bw - 6) * u, by0 + 9 * u], [x + (bw - 6) * u, by0 + 9 * u]], 3.2 * u, ROJO);
          p.stroke([[x - (bw - 9) * u, by0 + 17 * u], [x + (bw - 9) * u, by0 + 17 * u]], 3.2 * u, ROJO);
          for (const s of G.side ? [0] : [-1, 1]) p.stroke([[x + s * 13 * u, chin - 2 * u], [x + s * 16 * u, chin + 12 * u]], 2 * u, INK);
        }
      });
    },
    carvajal: (c) => {
      const col = c || "#f4efe2", corto = "#3e3a46";
      return base({
        jacket: col,
        manga: col,
        pants: "#2f2b33",
        boots: "#3a2a1e",
        sinPanuelo: true,
        limpio: true,
        torso: (p, G) => {
          const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.78 : 1, x = X(G), cy = tb - 30 * u;
          const q = (s, k, y) => [tcx + s * ta * k * w, y], L = 0.36;
          if (G.side) panel(p, G, [q(-1, 0.92, cy), q(1, 0.92, cy), q(1, 1.04, tb + L * HH), q(-1, 1.04, tb + L * HH)], corto);
          else panel(p, G, [q(-1, 0.92, cy), q(1, 0.92, cy), q(1, 1.14, tb + L * HH), q(0.16, 1, tb + L * HH), [tcx, tb + 0.08 * HH], q(-0.16, 1, tb + L * HH), q(-1, 1.14, tb + L * HH)], corto);
          for (const s of G.side ? [1] : [-1, 1]) for (let i = 0; i < 4; i++) {
            const xx = tcx + s * ta * (0.5 + 0.15 * i) * w, yy = tb + L * HH;
            p.stroke([[xx, yy], [xx + s * 2 * u, yy + 6 * u]], 2 * u, INK);
          }
          cinto(p, G, "#5a3b2a");
          cuello(p, G, col);
          p.stroke([[x, chin + 10 * u], [x, cy - 4 * u]], 2 * u, INK);
          botones(p, G, [22, 38], INK);
        },
        cabeza: (p, G) => {
          const bc = "#2f2b38", dx = G.side ? 6 : 0;
          forma(p, G, [[dx - 50, -36], ...arco(dx - 50, dx + 52, -40, 40, 14), [dx + 52, -36], [dx + 30, -30], [dx - 34, -30]], bc, 3.4);
          disco(p, G, dx + 4, -80, 5, 5, bc, 2.4);
          p.stroke([[G.hx + (dx - 40) * G.u, G.hc - 40 * G.u], [G.hx + (dx + 44) * G.u, G.hc - 42 * G.u]], 2 * G.u, "#4a4556");
        }
      });
    },
    galo: (c) => base({
      jacket: c || "#4e8a3e",
      pants: "#a0522d",
      boots: "#5a3b2a",
      sinPanuelo: true,
      brows: "#b5651d",
      torso: (p, G) => {
        const col = c || "#4e8a3e", { tcx, ta, chin, torsoBot: tb, HH, u } = G;
        falda(p, G, col, 0.2, 1.14);
        p.clip([[tcx - ta * 0.9, chin + 8 * u], [tcx + ta * 0.9, chin + 8 * u], [tcx + ta * 1.1, tb + 0.19 * HH], [tcx - ta * 1.1, tb + 0.19 * HH]], () => {
          for (let k = -3; k <= 3; k++) p.stroke([[tcx + k * 24 * u, chin], [tcx + k * 27 * u, tb + 0.25 * HH]], 4 * u, "rgba(255,230,120,0.45)");
          for (let y = chin + 18 * u; y < tb + 0.2 * HH; y += 22 * u) p.stroke([[tcx - ta * 1.2, y], [tcx + ta * 1.2, y]], 3.6 * u, "rgba(36,23,38,0.25)");
        });
        cinto(p, G, "#5a3e2b");
        const x = X(G);
        p.arc(x, chin - 2 * u, 19 * u, 13 * u, 15, 165, 8 * u);
        p.arc(x, chin - 2 * u, 19 * u, 13 * u, 15, 165, 4.6 * u, ORO);
        for (const s of [-1, 1]) p.ell(x + s * 17 * u, chin + 3 * u, 4 * u, 4 * u, ORO, 1.8 * u);
      },
      atras: (p, G) => disco(p, G, 0, -6, 55, 47, "#d9822b", 3.6),
      cabeza: (p, G) => {
        for (const [x, y, rx] of [[-40, -30, 15], [40, -30, 15], [-23, -43, 18], [23, -43, 18], [0, -46, 20]]) disco(p, G, x, y, rx, 13, "#d9822b", 2.8);
        for (const s of G.side ? [-1] : [-1, 1]) trenza(p, G, s, "#d9822b", ORO);
      }
    })
  };
  function gorguera(p, G) {
    const x = X(G), { chin, u } = G;
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      p.ell(x + (t - 0.5) * 62 * u, chin + (1 + 15 * Math.sin(Math.PI * t)) * u, 7.5 * u, 7.5 * u, "#ffffff", 1.8 * u);
    }
    p.poly([[x - 30 * u, chin - 4 * u], [x + 30 * u, chin - 4 * u], [x + 18 * u, chin + 10 * u], [x, chin + 15 * u], [x - 18 * u, chin + 10 * u]], "#ffffff", 0);
  }
  function napo(c, oficial) {
    const col = c || "#2c3e78";
    return base({
      jacket: col,
      pants: "#f4f1ea",
      boots: "#1e1e24",
      hat: "bicorne",
      bajar: 11,
      manga: col,
      sinPanuelo: true,
      caña: caña("#1e1e24", 0.36),
      fondo: (p, G) => {
        const { tcx, ta, torsoBot: tb, HH, u } = G;
        for (const s of [-1, 1]) panel(p, G, [[tcx + s * ta * 0.4, tb - 24 * u], [tcx + s * ta * 1.02, tb - 24 * u], [tcx + s * ta * 1.25, tb + 0.48 * HH], [tcx + s * ta * 0.75, tb + 0.4 * HH]], col);
      },
      torso: (p, G) => {
        const x = X(G), { chin, torsoBot: tb, tcx, ta, u } = G;
        pechera(p, G, "#f4f1ea", 15, (tb - chin) / u - 24, 16);
        p.band([[x - 14 * u, chin + 1 * u], [x + 14 * u, chin + 1 * u]], ROJO, 7 * u, 2 * u, "round");
        for (const s of G.side ? [0] : [-1, 1]) botones(p, G, [22, 40, 58], ORO, s * 24);
        cinto(p, G, oficial ? ROJO : "#f4f1ea", false);
        if (oficial) for (const s of G.side ? [-1] : [-1, 1]) {
          const ex = tcx + s * ta * 0.82;
          p.ell(ex, chin + 10 * u, 15 * u, 8 * u, ORO, 2.4 * u);
          for (const k of [-9, -3, 3, 9]) p.stroke([[ex + k * u, chin + 15 * u], [ex + (k + s) * u, chin + 24 * u]], 3 * u, ORO);
        }
      },
      cabeza: oficial ? (p, G) => forma(p, G, [[-6, -57], [-10, -73], [2, -84], [22, -86], [38, -74], [24, -76], [14, -69], [10, -57]], "#ffffff", 3) : void 0
    });
  }
  function extras(o, c) {
    const fem = (!c.barba || c.barba === "ninguna") && (c.ropa === "vestido" || c.ropa === "holandesa" || ["melena", "mono", "trenzas", "colitas", "cola", "rizos", "cerquillo", "mediacola", "dosmonos", "panoleta"].includes(c.pelo) || ["lazo", "flor", "diadema", "sombrerito", "cofia"].includes(c.accesorio));
    if (fem) {
      o.fem = true;
      o.sinPanuelo = true;
      delete o.moustache;
    }
    let elegido = c.pelo && c.pelo !== "ninguno" ? c.pelo : null;
    if (!elegido && fem && (c.accesorio === "sombrerito" || c.accesorio === "cofia")) elegido = "melena";
    if (!elegido && !fem && (c.ropa === "moderno" || c.ropa === "traje" || c.ropa === "bata") && c.accesorio !== "gorra" && c.accesorio !== "casco") elegido = "corto";
    const pelo = elegido, cp = c.colorPelo || "#5a3e2b", ca = c.colorAcc || (c.accesorio === "flor" ? "#ff7eb6" : ROJO), acc = c.accesorio;
    const prev = { atras: o.atras, cabeza: o.cabeza };
    if (pelo) {
      o.hair = cp;
      if (!o.hat) {
        o.hat = "hair";
        o.fringe = 0.3;
      }
      if (o.hat === "hair") {
        o.hairStyle = pelo === "mono" ? "bun" : "short";
        o.sinMecha = true;
        o.nucaPropia = true;
      }
    }
    if (acc === "casco") {
      o.bajar = 3;
      o.hat = "cap";
      o.cap = c.colorAcc || "#ffc93c";
      o.cabeza = void 0;
      prev.cabeza = void 0;
    }
    if (acc === "gorra") {
      o.bajar = 3;
      o.hat = "cap";
      o.cap = c.colorAcc || "#3a3742";
      o.cabeza = void 0;
      prev.cabeza = void 0;
    }
    o.atras = (p, G) => {
      prev.atras?.(p, G);
      if (fem && (pelo === "trenzas" || pelo === "colitas" || pelo === "mono")) disco(p, G, G.side ? -7 : 0, -3, 54, 48, cp, 3.6);
      if (pelo === "melena") forma(p, G, [...arco(-54, 54, -8, 50), [58, 22], [56, 40], [44, 50], [30, 43], [-30, 43], [-44, 50], [-56, 40], [-58, 22]], cp);
      if (pelo === "colitas") for (const s of G.side ? [-1] : [-1, 1]) forma(p, G, [[s * 44, -22], [s * 70, -8], [s * 72, 16], [s * 60, 34], [s * 56, 8], [s * 40, -4]], cp);
      // peinados nuevos (14 dic. 2026)
      const sd = G.side ? -1 : 1;
      if (pelo === "cola" || pelo === "dosmonos" || pelo === "panoleta") disco(p, G, G.side ? -7 : 0, -3, 54, 48, cp, 3.6);
      if (pelo === "cola") forma(p, G, [[-sd * 22, -58], [-sd * 46, -66], [-sd * 70, -56], [-sd * 84, -30], [-sd * 88, 4], [-sd * 84, 38], [-sd * 74, 62], [-sd * 62, 54], [-sd * 60, 22], [-sd * 58, -8], [-sd * 50, -30], [-sd * 30, -44]], cp);
      if (pelo === "rizos") { for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = 66; disco(p, G, Math.cos(a) * r, -10 + Math.sin(a) * r * 0.9, 20, 18, cp, 3); } disco(p, G, 0, -10, 70, 62, cp, 0); }
      if (pelo === "cerquillo" || pelo === "mediacola") forma(p, G, [...arco(-54, 54, -8, 50), [58, 22], [56, 40], [44, 50], [30, 43], [-30, 43], [-44, 50], [-56, 40], [-58, 22]], cp);
    };
    o.cabeza = (p, G) => {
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
      if (acc === "parche") {
        const dx = G.side ? 19 : G.fx, ex = dx + 14;
        p.stroke([[G.hx + (ex - 14) * G.u, G.hc - 12 * G.u], [G.hx - 50 * G.u, G.hc - 26 * G.u]], 3.2 * G.u, INK);
        p.stroke([[G.hx + (ex + 12) * G.u, G.hc - 10 * G.u], [G.hx + 52 * G.u, G.hc - 16 * G.u]], 3.2 * G.u, INK);
        disco(p, G, ex, 0, 12, 10.5, INK, 2);
      }
      if (acc === "lentes") {
        const dx = G.side ? 19 : G.fx, grande = c.cara === "sorpresa" || c.cara === "asustado", r = grande ? 14.5 : 12.5, sep = grande ? 15 : 14;
        for (const s of [-1, 1]) disco(p, G, dx + s * sep, 0, r, r, grande ? "rgba(255,255,255,0)" : "rgba(255,255,255,0.28)", grande ? 2.4 : 3);
        p.stroke([[G.hx + (dx - 2) * G.u, G.hc - 2 * G.u], [G.hx + (dx + 2) * G.u, G.hc - 2 * G.u]], 3 * G.u, INK);
      }
      if (acc === "lazo") {
        for (const s of [-1, 1]) forma(p, G, [[28, -42], [28 + s * 20, -55], [28 + s * 20, -29]], ca, 3);
        disco(p, G, 28, -42, 6, 6, ca, 2.6);
      }
      if (acc === "flor") {
        for (let a = 0; a < 5; a++) disco(p, G, 32 + 9 * Math.cos(a * 1.257), -38 + 9 * Math.sin(a * 1.257), 7, 7, ca, 2.2);
        disco(p, G, 32, -38, 5, 5, "#ffd93d", 2);
      }
      if (acc === "diadema") {
        p.arc(G.hx, G.hc - 4 * G.u, 48 * G.u, 43 * G.u, 215, 325, 11 * G.u);
        p.arc(G.hx, G.hc - 4 * G.u, 48 * G.u, 43 * G.u, 215, 325, 7 * G.u, ca);
      }
      if (acc === "sombrerito") {
        const G0 = G;
        G = { ...G0, hc: G0.hc + 7 * G0.u };
        forma(p, G, [...arco(-34, 34, -42, 30), [34, -42]], "#f4e3b5");
        forma(p, G, [[-33, -52], [33, -52], [34, -42], [-34, -42]], ca, 2.4);
        disco(p, G, 0, -38, 58, 9, "#f4e3b5", 3.4);
        disco(p, G, 30, -48, 7, 7, ca, 2.4);
        G = G0;
      }
      if (acc === "casco") {
        const cc = c.colorAcc || "#ffc93c";
        disco(p, G, G.side ? 8 : 0, -30, 56, 8, cc, 3);
        disco(p, G, G.side ? 30 : G.fx || 0, -42, 9, 9, "#fff3b0", 2.4);
      }
      if (acc === "cofia") {
        forma(p, G, [...arco(-46, 46, -24, 42), ...arco(40, -40, -26, 14)], "#ffffff", 3);
        for (let i = 0; i <= 6; i++) disco(p, G, -36 + i * 12, -27 - 12 * Math.sin(Math.PI * i / 6), 6, 6, "#ffffff", 1.8);
      }
    };
    if (fem && (c.ropa === "moderno" || c.ropa === "traje")) mujer(o, c);
    if (c.piernas === "palo") o.palo = true; if (c.piernas === "palo1") o.palo1 = true;
    return o;
  }
  function mujer(o, c) {
    const col = o.jacket, falda_ = (c.abajo || "falda") === "falda", abajo = falda_ ? c.ropa === "traje" ? (c.colorAbajo || mul(col, [0.72, 0.72, 0.8])) : (c.colorAbajo || "#3b5ba9") : (c.colorAbajo || o.pants); // colorAbajo: color de la falda o el pantalón (14 dic. 2026)
    o.talle = 0.84;
    o.manga = col;
    o.pants = falda_ ? o.skin : abajo;
    o.torso = (p, G) => {
      const { tcx, ta, chin, torsoBot: tb, HH, u } = G, w = G.side ? 0.8 : 1, x = X(G), cy = tb - 30 * u;
      const q = (s, k, y) => [tcx + s * ta * k * w, y];
      if (falda_) panel(p, G, [q(-1, 0.82, cy), q(1, 0.82, cy), q(1, 1.18, tb + 0.04 * HH), q(1, 1.34, tb + 0.4 * HH), q(-1, 1.34, tb + 0.4 * HH), q(-1, 1.18, tb + 0.04 * HH)], abajo);
      else panel(p, G, [q(-1, 0.84, cy), q(1, 0.84, cy), q(1, 1.14, tb + 2 * u), q(-1, 1.14, tb + 2 * u)], abajo);
      p.band([q(-1, 0.84, cy), q(1, 0.84, cy)], ROJO, 7 * u, 2 * u);
      p.poly([[x - 13 * u, chin - 4 * u], [x + 13 * u, chin - 4 * u], [x, chin + 17 * u]], o.skin, 2.4 * u);
      if (c.ropa === "traje") for (const s of [-1, 1]) p.stroke([[x + s * 15 * u, chin - 3 * u], [x, chin + 30 * u], [x, cy - 4 * u]], 2.4 * u, INK);
      botones(p, G, c.ropa === "traje" ? [38, 50] : [27, 41]);
    };
  }

  // ../../tmp/tmp.fSd0P6XhWS/plano.ts
  var ROPA = { china: "chino", kimono: "kimono", samurai: "samurai", rey: "rey", romano: "romano", medieval: "medieval", vestido: "dama1800", reina: "reina", campesino: "campesino", formal: "caballero1800" };
  var CARA = { feliz: "feliz", sorpresa: "shock", serio: "serio", triste: "triste", enojado: "angry", picaro: "sly", asustado: "scared", preocupado: "preocupado", mareado: "dazed", dormido: "serio" };
  function traje(c) {
    const nueva = ROPA2D[c.ropa];
    const o = nueva ? nueva(c.colorRopa || "") : conSello({ ...EPOCA[ROPA[c.ropa]], skin: SKINS[1] });
    if (!nueva && c.colorRopa) {
      o.jacket = c.colorRopa;
      if (o.dress) o.dress = c.colorRopa;
    }
    const barbaCol = c.colorBarba || (c.barba === "barbaLarga" ? "#d9d4cc" : "#4a3020");
    delete o.beard;
    delete o.beardStyle;
    delete o.moustache;
    if (c.barba && c.barba !== "ninguna") o.moustache = barbaCol;
    if (c.barba === "barba") {
      o.beard = barbaCol;
      o.beardStyle = "full";
    }
    if (c.barba === "barbaLarga") {
      o.beard = barbaCol;
      o.beardStyle = "long";
    }
    return extras(o, c);
  }
  function poses(pose, t) {
    const sw = Math.sin(t * 8);
    return (G) => {
      const { sh, hang, tcx, ta, chin, HH, u, torsoBot, sole } = G;
      const brazo = (s, e, h, front = false) => ({ pts: [sh(s), e, h], front });
      const abajo = (s) => ({ pts: hang(s, 0), front: false });
      if (pose === "saluda") {
        const w = Math.sin(t * 8);
        return { arms: [abajo(-1), brazo(1, [tcx + ta + 40 * u + 3 * u * w, chin + 0.1 * HH], [tcx + ta + 54 * u + 10 * u * w, chin - 0.34 * HH])] };
      }
      if (pose === "celebra") {
        const m = (s) => brazo(s, [tcx + s * (ta + 36 * u), chin + 0.04 * HH], [tcx + s * (ta + 56 * u + 4 * u * sw), chin - 0.42 * HH]);
        return { arms: [m(-1), m(1)] };
      }
      if (pose === "señala") {
        const h = [tcx + ta + 66 * u, chin + 0.2 * HH];
        return {
          arms: [abajo(-1), brazo(1, [tcx + ta + 28 * u, chin + 0.36 * HH], h)],
          despues: (p, _a, mano) => {
            p.stroke([[h[0] + 4 * u, h[1] - 2 * u], [h[0] + 17 * u, h[1] - 5 * u]], 9.4 * u, INK);
            p.stroke([[h[0] + 4 * u, h[1] - 2 * u], [h[0] + 17 * u, h[1] - 5 * u]], 4.2 * u, SKINS[1]);
            mano(h[0], h[1]);
          }
        };
      }
      if (pose === "piensa") {
        return {
          arms: [abajo(-1)],
          encima: [brazo(1, [tcx + ta + 24 * u, chin + 0.5 * HH], [tcx + 25 * u, chin + 3 * u])],
          despues: (p) => {
            [[63, -100, 5.5], [76, -119, 9]].forEach(([x, y, r]) => p.ell(tcx + x * u, chin + y * u, r * u, r * u, "#ffffff", 2.4 * u));
          }
        };
      }
      if (pose === "triste") {
        const m = (s) => brazo(s, [tcx + s * (ta + 2 * u), chin + 0.62 * HH], [tcx + s * (ta - 4 * u), chin + 1.14 * HH]);
        return { arms: [m(-1), m(1)] };
      }
      if (pose === "tijeras") {
        const h = [tcx + ta + 40 * u, chin + 0.3 * HH], a = 9 + 8 * Math.abs(Math.sin(t * 7));
        return {
          arms: [abajo(-1), brazo(1, [tcx + ta + 16 * u, chin + 0.56 * HH], h, true)],
          despues: (p, _a, mano) => {
            const x = h[0] + 8 * u, y = h[1] - 8 * u;
            for (const s of [-1, 1]) {
              const r = s * a * Math.PI / 180 - 0.5;
              const e = [x + 52 * u * Math.cos(r), y + 52 * u * Math.sin(r)];
              p.band([[x, y], e], "#c9d1d8", 6 * u, 2.4 * u, "round");
              const q = [x - 15 * u * Math.cos(r), y - 15 * u * Math.sin(r) + s * 3 * u];
              p.ell(q[0], q[1], 9 * u, 9 * u, null, 8 * u);
              p.ell(q[0], q[1], 9 * u, 9 * u, null, 3.6 * u);
            }
            p.ell(x, y, 3 * u, 3 * u, "#5a5f66", 1.4 * u);
            mano(h[0] - 4 * u, h[1] + 4 * u);
          }
        };
      }
      if (pose === "empuja") {
        const o = Math.sin(t * 2.6) * 7 * u, h1 = [tcx + ta + 70 * u + o, chin + 0.2 * HH], h2 = [tcx + ta + 66 * u + o, chin + 0.48 * HH];
        return {
          arms: [brazo(-1, [tcx + 18 * u, chin + 0.3 * HH], h1, true), brazo(1, [tcx + ta + 30 * u, chin + 0.42 * HH], h2, true)],
          despues: (p) => { for (const [dy, l] of [[-30, 26], [0, 34], [30, 26]]) p.stroke([[h1[0] + 26 * u, chin + 0.34 * HH + dy * u], [h1[0] + (26 + l) * u, chin + 0.34 * HH + dy * u]], 4 * u, INK); }
        };
      }
      if (pose === "timon") {
        const a = Math.sin(t * 3) * 0.6, cy0 = chin + 0.4 * HH, r = 36 * u;
        const h1 = [tcx + Math.cos(Math.PI + a) * r, cy0 + Math.sin(Math.PI + a) * r], h2 = [tcx + Math.cos(a) * r, cy0 + Math.sin(a) * r];
        return { arms: [brazo(-1, [tcx - ta - 12 * u, chin + 0.56 * HH], h1, true), brazo(1, [tcx + ta + 12 * u, chin + 0.56 * HH], h2, true)] };
      }
      if (pose === "silencio") {
        const h = [tcx + 6 * u, chin - 16 * u];
        return {
          arms: [abajo(-1)],
          encima: [brazo(1, [tcx + ta + 22 * u, chin + 0.46 * HH], h)],
          despues: (p, _a, mano) => { p.stroke([[h[0], h[1] - 4 * u], [h[0], h[1] - 26 * u]], 9.4 * u, INK); p.stroke([[h[0], h[1] - 4 * u], [h[0], h[1] - 26 * u]], 4.6 * u, G.skin || "#f7f5ef"); mano(h[0], h[1]); }
        };
      }
      if (pose === "soborno") {
        const h = [tcx + ta + 34 * u, chin + 0.58 * HH + 1.5 * u * Math.sin(t * 3)];
        return {
          arms: [abajo(-1), brazo(1, [tcx + ta + 12 * u, chin + 0.7 * HH], h, true)],
          despues: (p, _a, mano) => {
            const x = h[0] - 4 * u, y = h[1] - 14 * u;
            p.poly([[x, y], [x + 44 * u, y - 4 * u], [x + 46 * u, y + 20 * u], [x + 2 * u, y + 24 * u]], "#8fc98a", 2.4 * u);
            p.ell(x + 23 * u, y + 10 * u, 7 * u, 7 * u, "#5e9e5a", 1.4 * u);
            mano(h[0], h[1]);
          }
        };
      }
      if (pose === "entrega") {
        const h = [tcx + ta + 34 * u, chin + 0.58 * HH + 1.5 * u * Math.sin(t * 3)];
        return {
          arms: [abajo(-1), brazo(1, [tcx + ta + 12 * u, chin + 0.7 * HH], h, true)],
          despues: (p, _a, mano) => {
            const x = h[0] - 2 * u, y = h[1] - 18 * u;
            p.poly([[x, y], [x + 28 * u, y - 3 * u], [x + 31 * u, y + 30 * u], [x + 3 * u, y + 33 * u]], "#FBF0D0", 2.4 * u);
            for (const k of [7, 13, 19]) p.stroke([[x + 6 * u, y + k * u], [x + 24 * u, y + (k - 2) * u]], 1.5 * u);
            p.ell(x + 21 * u, y + 25 * u, 3.6 * u, 3.6 * u, "#d93a34", 1.2 * u);
            mano(h[0], h[1]);
          }
        };
      }
      if (pose === "cava") {
        const dg = -Math.abs(Math.sin(t * 3.2)) * 24 * u;
        const A = [tcx - 42 * u, chin + 0.3 * HH + dg], B = [tcx + 52 * u, sole - 34 * u + dg];
        const en = (k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
        const h1 = en(0.13), h2 = en(0.46);
        return {
          arms: [brazo(-1, [tcx - ta - 14 * u, chin + 0.58 * HH + dg * 0.5], h1, true), brazo(1, [tcx + ta + 18 * u, chin + 0.62 * HH + dg * 0.5], h2, true)],
          despues: (p, _a, mano) => {
            p.band([A, B], "#A0703F", 5.5 * u, 2.4 * u, "round");
            const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), ax = dx / l, ay = dy / l;
            const R = (a, b) => [B[0] + ax * a * u - ay * b * u, B[1] + ay * a * u + ax * b * u];
            p.band([R(-l / u, -9), R(-l / u, 9)], "#A0703F", 5 * u, 2.2 * u, "round");
            p.poly([R(-4, -15), R(18, -15), R(31, 0), R(18, 15), R(-4, 15)], "#8E979F", 3 * u);
            p.stroke([R(2, -7), R(18, -7)], 2 * u, "#d5dade");
            mano(h1[0], h1[1]);
            mano(h2[0], h2[1]);
          }
        };
      }
      if (pose === "cerdo") {
        const cxp = tcx, cyp = chin + 0.4 * HH + 26 * u, rx = 68 * u, ry = 38 * u, sw = Math.sin(t * 9) * 3 * u;
        const h1 = [cxp - rx + 12 * u, cyp + 8 * u], h2 = [cxp + rx - 30 * u, cyp + 14 * u];
        return {
          arms: [brazo(-1, [tcx - ta - 20 * u, chin + 0.4 * HH + 20 * u], h1, true), brazo(1, [tcx + ta + 20 * u, chin + 0.4 * HH + 20 * u], h2, true)],
          despues: (p, _a, mano) => {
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
        const h1 = [x0 + 1 * u, y1 - 14 * u], h2 = [x1 - 1 * u, y1 - 14 * u];
        return {
          arms: [brazo(-1, [tcx - ta - 20 * u, y0 + 20 * u], h1, true), brazo(1, [tcx + ta + 20 * u, y0 + 20 * u], h2, true)],
          despues: (p, _a, mano) => {
            p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], "#B07A45", 3.4 * u);
            for (const k of [19, 35]) p.stroke([[x0 + 3 * u, y0 + k * u], [x1 - 3 * u, y0 + k * u]], 1.5 * u);
            p.poly([[x0 - 3 * u, y0 - 6 * u], [x1 + 3 * u, y0 - 6 * u], [x1 + 3 * u, y0 + 5 * u], [x0 - 3 * u, y0 + 5 * u]], "#7A4A28", 3 * u);
            p.poly([[tcx - 24 * u, y0 + 21 * u], [tcx + 10 * u, y0 + 21 * u], [tcx + 24 * u, y0 + 28 * u], [tcx + 10 * u, y0 + 35 * u], [tcx - 24 * u, y0 + 35 * u]], "#e8c45a", 2 * u);
            mano(h1[0], h1[1]);
            mano(h2[0], h2[1]);
          }
        };
      }
      if (pose === "escopeta") {
        const A = [tcx - 44 * u, torsoBot + 2 * u], B = [tcx + 86 * u, chin - 22 * u];
        const en = (k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
        const h1 = en(0.26), h2 = en(0.55);
        return {
          arms: [brazo(-1, [tcx - ta - 14 * u, chin + 0.72 * HH], h1, true), brazo(1, [tcx + ta + 20 * u, chin + 0.62 * HH], h2, true)],
          despues: (p, _a, mano) => {
            p.band([en(0.45), B], "#8d949c", 4.5 * u, 2.2 * u, "round");
            p.band([A, en(0.5)], "#8B5A2B", 8.5 * u, 2.4 * u, "round");
            const g = en(0.36);
            p.ell(g[0] + 3 * u, g[1] + 5 * u, 3 * u, 3 * u, "#e8c45a", 1.4 * u);
            mano(h1[0], h1[1]);
            mano(h2[0], h2[1]);
          }
        };
      }
      return null;
    };
  }
  var CARD = null;
  var MX = 250;
  var MY = 150;
  var CW = 1100;
  var CH = 1200;
  function dibujar(ctx, c, cx, by, alto, lf, sombraPiso) {
    by += 26;
    const t = lf / 30, pose = c.pose, k = alto / 300 * 0.34, dir = c.mirar === -1 ? -1 : 1;
    const expr = CARA[c.cara] || "feliz", blink = !!c.dormido || c.cara === "dormido" || lf % 90 < 4, o = traje(c);
    if (c.espalda) { o.espalda = true; o.limpio = true; }
    if (pose === "sentado") { o.asiento = 1.05; const as = c.asiento || "trono", sa = { trono: [0.49, 0.105, 0.185], banco: [0.206, 0.04, 0], cama: [0.3, 0.02, 0.1] }[as]; o.asientoY = sa ? 975 + (-26 - sa[0] * alto) / k : undefined; o.kneeDrop = sa ? sa[1] * alto / k : undefined; o.pieY = sa && sa[2] ? 975 - sa[2] * alto / k : undefined; }
    const w = Math.ceil(CW * k), h = Math.ceil(CH * k);
    if (!CARD) CARD = document.createElement("canvas");
    if (CARD.width !== w || CARD.height !== h) {
      CARD.width = w;
      CARD.height = h;
    }
    const g = CARD.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, w, h);
    g.setTransform(k, 0, 0, k, 0, 0);
    g.translate(MX, MY);
    if (dir < 0) {
      g.translate(600, 0);
      g.scale(-1, 1);
    }
    const light = dir < 0 ? -60 * Math.PI / 180 : -120 * Math.PI / 180;
    const pen = new Pen(g);
    if (c.dormido && !o.palo && !o.dress) {
      bodySide(pen, o, { mode: "march", phase: 0.25, expr, blink: true, light, lift: 60 });
    } else if (pose === "corre" && !o.palo && !o.dress) {
      g.save();
      g.translate(300, 975);
      g.rotate(8 * Math.PI / 180);
      g.translate(-300, -975);
      bodySide(pen, o, { mode: "march", phase: t * 1.7 % 1, expr, blink, light, stride: 1.15 });
      g.restore();
    } else if (pose === "juega" && !o.palo && !o.dress) bodySide(pen, o, { mode: "sitSide", pose: 0.95 + 0.3 * Math.max(0, Math.sin(t * 1.3)), expr, blink, light });
    else if (pose === "camina" && !o.palo && !o.dress && !c.espalda) bodySide(pen, o, { mode: "march", phase: t * 0.9 % 1, expr, blink, light, stride: 0.7 });
    else {
      const andando = pose === "carga" || pose === "escopeta" || pose === "camina" || pose === "corre";
      bodyFront(pen, o, {
        mode: pose === "sentado" ? "sit" : andando ? "stroll" : "stand",
        phase: andando ? t * 0.9 % 1 : 0,
        expr,
        blink,
        light,
        facing: pose === "señala" || pose === "entrega" || pose === "tijeras" || pose === "empuja" || pose === "soborno" ? 1 : 0,
        headTilt: pose === "triste" ? 7 : pose === "piensa" ? -4 : 0,
        tilt: pose === "cava" ? 3 : 0,
        pose2d: poses(pose, t)
      });
    }
    SOMBRA(g);
    const salto = c.espalda && pose === "camina" ? -Math.abs(Math.sin(t * Math.PI * 1.8)) * 14 : pose === "celebra" ? -Math.abs(Math.sin(t * 6)) * 20 : pose === "corre" ? -Math.abs(Math.sin(t * Math.PI * 3.4)) * 10 : 0, resp = Math.sin(t * 3) * 4, tiembla = c.cara === "asustado" ? Math.sin(t * 45) * 1.5 : c.cara === "mareado" ? Math.sin(t * 2.6) * 7 : 0, s = alto / 300;
    if (sombraPiso !== null) {
      const x = cx + sombraPiso * s, gr = ctx.createRadialGradient(x, by - 2 * s, 0, x, by - 2 * s, 85 * s);
      gr.addColorStop(0, "rgba(0,0,0,0.38)");
      gr.addColorStop(0.55, "rgba(0,0,0,0.18)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      ctx.save();
      ctx.translate(x, by - 2 * s);
      ctx.scale(1, 0.18);
      ctx.translate(-x, -(by - 2 * s));
      ctx.fillStyle = gr;
      ctx.fillRect(x - 90 * s, by - 92 * s, 180 * s, 180 * s);
      ctx.restore();
    }
    ctx.drawImage(CARD, 0, 0, w, h, cx + tiembla * s - (MX + 300) * k, by + (salto + resp * 0.3) * s - (MY + 975) * k, w, h);
  }
  var soporta = (c) => !/^oso/.test(c.especie || "") && (!!ROPA[c.ropa] || !!ROPA2D[c.ropa]);
  return __toCommonJS(plano_exports);
})();
