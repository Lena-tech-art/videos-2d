# Se corre DESPUÉS de sello_patch.py sobre toon.ts: deja que el motor 2D ponga poses y caras propias.
# No cambia nada de lo que ya dibuja el 3D (solo agrega opciones nuevas).
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
rep('| "pained" | "smile" | "smile_closed" | "lick" | "angry" | "sly" | "scared";','| "pained" | "smile" | "smile_closed" | "lick" | "angry" | "sly" | "scared" | "feliz" | "serio" | "triste" | "preocupado";')
rep('  angry: { eye: ["glare", "glare"]','''  feliz: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smileWide" },
  serio: { eye: ["dot", "dot"], brow: [2, 0], mouth: "dash" },
  triste: { eye: ["dot", "dot"], brow: [-6, 4], mouth: "frown" },
  preocupado: { eye: ["small", "small"], brow: [-7, 3], mouth: "wave" },
  angry: { eye: ["glare", "glare"]''')
# cejas parejas (sin una levantada) en las caras tristes
rep('const alza2 = ' if False else 'alza2 = expr === "angry" || expr === "scared" ? 0 :','alza2 = expr === "angry" || expr === "scared" || expr === "triste" || expr === "preocupado" ? 0 :')
rep('k = expr === "angry" ? 0 : expr === "scared" ? 2 : 4.8;','k = expr === "angry" ? 0 : expr === "scared" || expr === "triste" || expr === "preocupado" ? 2 : 4.8;')
rep('  if (expr === "nervous" || expr === "scared") p.ell(cx','  if (expr === "nervous" || expr === "scared" || expr === "preocupado") p.ell(cx')
rep('  light?: number; facing?: -1 | 0 | 1; seed?: number;\n};','  light?: number; facing?: -1 | 0 | 1; seed?: number;\n  /** poses del 2D: brazos propios, objeto en las manos y brazos por encima de la cabeza */\n  pose2d?: (G: any) => any;\n};')
rep('  const drawArm = (a: Arm) => {','''  const P2D: any = opts.pose2d ? opts.pose2d({ sh, hang, tcx, ta: T.a, chin, HH, u, torsoBot, sole }) : null;
  if (P2D && P2D.arms) { arms.length = 0; arms.push(...P2D.arms); }
  const drawArm = (a: Arm) => {''')
rep('  // in front of the body: hands holding props\n','  // in front of the body: hands holding props\n  if (P2D && P2D.objeto) P2D.objeto(p);\n')
rep('  p.rot = null;\n};\n\n// ---------------- side view' if '// ---------------- side view' in s else 'cejaCol: cejaDe(o) });\n  p.rot = null;\n};\n\nexport type SideOpts','cejaCol: cejaDe(o) });\n  if (P2D) { p.rot = A ? [rad(A), 300, hipY] : null; for (const a of (P2D.encima ?? [])) drawArm(a); if (P2D.despues) P2D.despues(p, arms, mano); }\n  p.rot = null;\n};\n\nexport type SideOpts')
# ---- ropa y accesorios del 2D: ganchos para dibujar piezas encima (solo si el Outfit las trae) ----
HK='const G2 = (hx: number, side: boolean): any => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx, hc, side, skin, light, ow });\n'
rep('const panueloVa = (o: Outfit) => !o.ermine','const panueloVa = (o: Outfit) => !(o as any).sinPanuelo && !o.ermine')
# frente
a='  p.rot = null;\n  const conPantalon = !!o.sello && !o.dress && mode !== "sit" && mode !== "fall";\n'
rep(a,a+'  const palo = !!(o as any).palo, palo1 = !!(o as any).palo1;\n')
rep('      if (conPantalon) piesP.push([fx, fy]); else p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);\n      pie([fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]);',
    '      if (conPantalon) piesP.push([fx, (palo || (palo1 && side < 0)) ? fy - 0.36 * HH : fy]); else p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);\n      if (palo || (palo1 && side < 0)) { p.band([[fx - side * 4 * u, fy - 0.42 * HH], [fx, fy + 2 * u]], "#a0703f", 6 * u, 2.4 * u, "round"); } else pie([fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]);')
rep('      piesP.forEach((q, i) => { const s = i ? 1 : -1; pie([q[0] - s * 3 * u, q[1]], [q[0] + s * 13 * u, q[1] + 0.5 * u]); });\n      p.rot = r;',
    '      if (!palo) piesP.forEach((q, i) => { if (palo1 && !i) return; const s = i ? 1 : -1; if ((o as any).caña) (o as any).caña(p, q, s, u, HH); pie([q[0] - s * 3 * u, q[1]], [q[0] + s * 13 * u, q[1] + 0.5 * u]); });\n      p.rot = r;')
rep('  if (o.sello && panueloVa(o)) panuelo(p, tcx + 2 * u * facing, chin, u);\n','  '+HK+'  if ((o as any).torso) (o as any).torso(p, G2(tcx, false));\n  if (o.sello && panueloVa(o)) panuelo(p, tcx + 2 * u * facing, chin, u);\n')
rep('  for (const a of arms) if (!a.front) drawArm(a);\n','  if ((o as any).fondo) (o as any).fondo(p, { tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hc, side: false, skin, light, ow });\n  for (const a of arms) if (!a.front) drawArm(a);\n')
rep('  hatBehind(p, o, H, 300, hc, light, thick, ow, false);\n','  if ((o as any).atras) (o as any).atras(p, G2(300, false));\n  hatBehind(p, o, H, 300, hc, light, thick, ow, false);\n')
rep('cejaCol: cejaDe(o) });\n  if (P2D)','cejaCol: cejaDe(o) });\n  if ((o as any).cabeza) (o as any).cabeza(p, G2(300, false));\n  if (P2D)')
# de lado
rep('  if (o.sello && panueloVa(o)) panuelo(p, tcx + 0.55 * T.a, chin, u * 0.8);\n  brazoS(near, armCol);\n','  const G2s = (x: number): any => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx: x, hc, side: true, skin, light, ow });\n  if ((o as any).torso) (o as any).torso(p, G2s(tcx));\n  if (o.sello && panueloVa(o)) panuelo(p, tcx + 0.55 * T.a, chin, u * 0.8);\n  brazoS(near, armCol);\n')
rep('  hatBehind(p, o, H, hx, hc, light, thick, ow, true);\n','  if ((o as any).atras) (o as any).atras(p, G2s(hx));\n  hatBehind(p, o, H, hx, hc, light, thick, ow, true);\n')
rep('cejaCol: cejaDe(o) });\n  p.rot = null;\n};\n\n/** rope','cejaCol: cejaDe(o) });\n  if ((o as any).cabeza) (o as any).cabeza(p, G2s(hx));\n  p.rot = null;\n};\n\n/** rope')
rep('    if (o.hat === "hair") {\n      const s = side ? -1 : facing || 1;','    if (o.hat === "hair" && !(o as any).limpio && !(o as any).sinMecha) {\n      const s = side ? -1 : facing || 1;')
rep('      if (!o.style && !o.camisa) for (let i = 0; i < 4; i++) {','      if (!o.style && !o.camisa && !(o as any).limpio) for (let i = 0; i < 4; i++) {')
rep('    if (!o.dress) for (let i = 0; i < (o.camisa ? 2 : 3); i++)','    if (!o.dress && !(o as any).limpio) for (let i = 0; i < (o.camisa ? 2 : 3); i++)')
# ---- ajustes pedidos: piernas de lado más gruesas, sombreros más abajo, mujeres con pestañas ----
rep('p.stroke(pl, 22 * u, INK); p.stroke(pl, 18.4 * u,','p.stroke(pl, 29 * u, INK); p.stroke(pl, 25.4 * u,')
rep('  if (!sube) return hatOn(p, q, hp, H, cx, hc, light, seed, facing, side);\n  const g = p.g, [, y0] = p.P(cx, hc), [, y1] = p.P(cx, hc - sube);','  const neto = sube - ((o as any).bajar ?? 0) * u;\n  if (!neto) return hatOn(p, q, hp, H, cx, hc, light, seed, facing, side);\n  const g = p.g, [, y0] = p.P(cx, hc), [, y1] = p.P(cx, hc - neto);')
rep('skin, light, ow });\n  if ((o as any).torso) (o as any).torso(p, G2(tcx, false));','skin, light, ow, fx: 7 * facing });\n  if ((o as any).torso) (o as any).torso(p, G2(tcx, false));') if False else None
rep('const G2 = (hx: number, side: boolean): any => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx, hc, side, skin, light, ow });','const G2 = (hx: number, side: boolean): any => ({ tcx, ta: T.a, chin, torsoBot, sole, W, HH, u, hx, hc, side, skin, light, ow, fx: 7 * facing });')
assert s.count('sello: o.sello, cejaCol: cejaDe(o) }')==2
s=s.replace('sello: o.sello, cejaCol: cejaDe(o) }','sello: o.sello, cejaCol: cejaDe(o), fem: (o as any).fem } as any')
rep('    BRILLO = !!X.sello; eye(p, kind, x, ey, u, side, picaro ? 0.8 : look, skin); BRILLO = false;\n','    BRILLO = !!X.sello; eye(p, kind, x, ey, u, side, picaro ? 0.8 : look, skin); BRILLO = false;\n    if ((X as any).fem && kind !== "happy" && kind !== "squeeze") { const g0 = kind === "shock" || kind === "shockHalf", ax = g0 ? 9 : 4, ay = g0 ? -7 : kind === "dot" || kind === "small" ? -3.5 : -1;\n      p.stroke([[x + side * ax * u, ey + ay * u], [x + side * (ax + 6) * u, ey + (ay - 4) * u]], 2.3 * u); p.stroke([[x + side * (ax + 1) * u, ey + (ay + 3) * u], [x + side * (ax + 7.5) * u, ey + (ay + 1.5) * u]], 2.3 * u); }\n')
rep('p.stroke(c, (expr === "angry" ? 6 : 5.2) * u, shade(bc, 0.74));','p.stroke(c, ((X as any).fem ? 3.2 : expr === "angry" ? 6 : 5.2) * u, shade(bc, 0.74));')
# cuerpo de mujer: torso más angosto (solo si el Outfit trae talle)
rep('  const T: Blob = { a: ((Bd.tw / 2) * W) / 1.06,','  const T: Blob = { a: (((Bd.tw / 2) * W) / 1.06) * ((o as any).talle ?? 1),')
rep('  const T: Blob = { a: (o.build === "stout" ? 0.36 : 0.31) * W,','  const T: Blob = { a: (o.build === "stout" ? 0.36 : 0.31) * W * ((o as any).talle ?? 1),')
# 2D: de lado, el pelo de atrás lo dibuja ropa2d (nucaPropia), así no tapa cejas ni ojo
rep('(side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b)','(side && o.hat === "hair" && !(o as any).nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b)')
# 2D: de frente, el mismo pelo baja por los lados de la cara (una sola pieza, sin parches)
rep('(side && o.hat === "hair" && !(o as any).nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b)','(side && o.hat === "hair" && !(o as any).nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b) || (!side && (o as any).nucaPropia && Math.abs(x - cx) > 0.62 * H.a && y < hc + ((o as any).fem ? 0.12 : -0.12) * H.b)')
rep("""    if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];""","""    if (o.hat === "hair" && !side && (o as any).nucaPropia) {
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0], s0 = Math.sign(x0 - cx) || 1, ib = 0.58 * H.a;
      arc.push([cx + s0 * (0.72 * H.a), y0 - 2 * u], [cx + s0 * ib, (cut + y0) / 2], [cx + s0 * ib, cut]);
      for (let i = 1; i < 6; i++) arc.push([cx + s0 * ib - (2 * s0 * ib * i) / 6, cut + (i % 2 ? 4 * u : 0)]);
      arc.push([cx - s0 * ib, cut], [cx - s0 * ib, (cut + y1) / 2], [cx - s0 * (0.72 * H.a), y1 - 2 * u]);
    } else if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];""")
# 2D de lado: el pelo de atrás es parte del mismo pelo (una pieza con borde), sin tapar cejas ni ojo
rep('(side && o.hat === "hair" && !(o as any).nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b)','(side && o.hat === "hair" && !(o as any).nucaPropia && x < cx - 6 * u && y < hc + 0.42 * H.b) || (side && (o as any).nucaPropia && x < cx - 0.45 * H.a && y < hc + 0.62 * H.b)')
rep("""    if (o.hat === "hair" && !side && (o as any).nucaPropia) {""","""    if (o.hat === "hair" && side && (o as any).nucaPropia) {
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0], xin = cx - 0.4 * H.a, yb = Math.max(y0, y1), xf = y0 > y1 ? x1 : x0;
      const pts: P2[] = [[xin - 4 * u, yb - 4 * u], [xin, (cut + yb) / 2], [xin, cut]];
      for (let i = 1; i < 5; i++) pts.push([xin + ((xf - xin) * i) / 5, cut + (i % 2 ? 4 * u : 0)]);
      arc.push(...(y0 > y1 ? pts : pts.reverse()));
    } else if (o.hat === "hair" && !side && (o as any).nucaPropia) {""")
# ojos redondos grandes (sorpresa, asustado): la barba y el bigote bajan para no pegarse a los ojos
rep('if (X.beard) beardFront(p, mx, cy, u, X.beard, X.beardStyle ?? "full");','const ojon = X.sello && (expr === "shock" || expr === "scared") ? 1 : 0;\n  if (X.beard) beardFront(p, mx, cy + ojon * 5 * u, u, X.beard, X.beardStyle ?? "full");')
rep('mouth(p, F.mouth, mx, my + baja * u, u,','mouth(p, F.mouth, mx, my + (baja + ojon * 3) * u, u,')
rep('bigote(p, mx, cy + (abierta ? 14 : 16.5) * u, u, moustache);','bigote(p, mx, cy + ((abierta ? 14 : 16.5) + ojon * 3) * u, u, moustache);')
# boca que habla con la voz (14 dic. 2026): globalThis.BOCA_HABLA = forma "A".."H"/"X" (de bocas_texto.py) o número 0..1 (volumen); null = cara normal
rep('  mouth(p, F.mouth, mx, my + (baja + ojon * 3) * u, u, X.sello && F.mouth === "O" ? 0.68 : X.sello && F.mouth === "laugh" ? 0.82 : 1);',
"""  const hb: any = (globalThis as any).BOCA_HABLA ?? null;
  if (typeof hb === "string") {
    const y0 = my + (moustache && X.sello ? 5 : 1) * u, full = (rx: number, ry: number, dy = 0) => { p.ell(mx, y0 + dy * u, rx * u, ry * u, MOUTH, 0); p.ell(mx, y0 + dy * u, rx * u, ry * u, null, 3 * u); };
    if (hb === "X") mouth(p, "smile", mx, my + (moustache && X.sello ? 6 : 0) * u, u, 0.9);
    else if (hb === "A") p.stroke([[mx - 8 * u, y0 + 2 * u], [mx + 8 * u, y0 + 2 * u]], 4.4 * u);
    else if (hb === "B") dmouth(p, mx, y0, 10 * u, 5.5 * u, u);
    else if (hb === "C") dmouth(p, mx, y0, 11.5 * u, 10 * u, u);
    else if (hb === "D") dmouth(p, mx, y0, 13 * u, 15 * u, u, true);
    else if (hb === "E") full(7.5, 8, 4);
    else if (hb === "F") full(5, 5.5, 4);
    else if (hb === "G") { dmouth(p, mx, y0, 9 * u, 6 * u, u); p.stroke([[mx - 7 * u, y0 + 5 * u], [mx + 7 * u, y0 + 5 * u]], 3 * u); }
    else dmouth(p, mx, y0, 10.5 * u, 11 * u, u, true);
  } else if (hb != null) { if (hb < 0.08) mouth(p, "smile", mx, my + (moustache && X.sello ? 6 : 0) * u, u, 0.9); else dmouth(p, mx, my + (moustache && X.sello ? 5 : 1) * u, (8 + 6 * hb) * u, (3.5 + 14 * hb) * u, u, hb > 0.4); }
  else mouth(p, F.mouth, mx, my + (baja + ojon * 3) * u, u, X.sello && F.mouth === "O" ? 0.68 : X.sello && F.mouth === "laugh" ? 0.82 : 1);""")
# boca de perfil que habla (14 dic. 2026)
rep('  mouth(p, F.mouth, hx + 33 * u, hy + (X.sello && moustache ? 25 : 21) * u, u, 0.62);',"""  const hbS: any = (globalThis as any).BOCA_HABLA ?? null; // boca de perfil que habla (14 dic. 2026)
  if (hbS != null) {
    const mx = hx + 33 * u, y0 = hy + (X.sello && moustache ? 24 : 20) * u, k = 0.62, full = (rx: number, ry: number, dy = 0) => { p.ell(mx, y0 + dy * u, rx * k * u, ry * k * u, MOUTH, 0); p.ell(mx, y0 + dy * u, rx * k * u, ry * k * u, null, 3 * u); };
    const v = typeof hbS === "string" ? hbS : hbS < 0.08 ? "X" : hbS < 0.3 ? "B" : hbS < 0.6 ? "C" : "D";
    if (v === "X") mouth(p, "smile", mx, hy + (X.sello && moustache ? 25 : 21) * u, u, k);
    else if (v === "A") p.stroke([[mx - 8 * k * u, y0 + 2 * u], [mx + 8 * k * u, y0 + 2 * u]], 4.4 * u);
    else if (v === "B") dmouth(p, mx, y0, 10 * k * u, 5.5 * k * u, u);
    else if (v === "C") dmouth(p, mx, y0, 11.5 * k * u, 10 * k * u, u);
    else if (v === "D") dmouth(p, mx, y0, 13 * k * u, 15 * k * u, u, true);
    else if (v === "E") full(7.5, 8, 3);
    else if (v === "F") full(5, 5.5, 3);
    else if (v === "G") { dmouth(p, mx, y0, 9 * k * u, 6 * k * u, u); p.stroke([[mx - 7 * k * u, y0 + 4 * u], [mx + 7 * k * u, y0 + 4 * u]], 3 * u); }
    else dmouth(p, mx, y0, 10.5 * k * u, 11 * k * u, u, true);
  } else mouth(p, F.mouth, hx + 33 * u, hy + (X.sello && moustache ? 25 : 21) * u, u, 0.62);""")
open(p,'w',encoding='utf-8').write(s); print('ok')

# sentado de verdad en el 2D (trono o banco): la cadera sube hasta el asiento
rep('const torsoBot = mode === "sit" ? sole - 0.2 * HH','const torsoBot = mode === "sit" ? sole - (o.asiento ?? 0.2) * HH')
