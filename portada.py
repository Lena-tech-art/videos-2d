#!/usr/bin/env python3
"""Portada 1080x1920 para Shorts de Las Historias de Lena.
Uso: python3 portada.py datos.json salida.jpg
datos.json:
{
  "estilo": "periodico" | "expediente" | "polaroid" | "subasta" | "postal" | "pantalla",
     # pantalla: imagen a pantalla completa (1080x1920, sin textos), letras gigantes con borde negro y cinta con el año (top y cintaTop opcionales)
     # postal: tarjeta postal con borde de correo aéreo, estampilla con el año y matasellos con el pie
  "lineas": [["VIVIÓ", 150, "n"], ["18 MESES", 190, "a"], ["SIN CABEZA", 140, "n"]],
     # n = color normal, a = color de acento; tamaño en px (bajar si no cabe en una línea)
  "anio": "1945",
  "imagen": "img.png",          # cuadro del video SIN textos (recortar con ffmpeg)
  "pie": "el pollo Mike · Colorado, EE. UU.",   # periodico: línea de abajo; polaroid: texto escrito en la foto
  "titular": "SUBASTA", "etiqueta": "PRECIO",   # solo subasta (cartel): cabecera y rótulo con el dato tapado
  "sello": "REAL O LEYENDA",    # expediente (por defecto HISTORIA REAL) y periodico (por defecto REAL); en leyendas, p. ej. LEYENDA
  "acento": "#D62828",          # opcional
  "fondo": "#F2E6CC"            # opcional
}
Fuentes: npm i @fontsource/anton @fontsource/playfair-display @fontsource/permanent-marker @fontsource/special-elite
(en la carpeta donde se corre). Necesita google-chrome y ffmpeg.
"""
import json, sys, os, subprocess, shutil

d = json.load(open(sys.argv[1])); out = sys.argv[2]
work = os.path.dirname(os.path.abspath(out)) or "."
F = "node_modules/@fontsource"
fonts = {"A": f"{F}/anton/files/anton-latin-400-normal.woff2",
         "PF": f"{F}/playfair-display/files/playfair-display-latin-900-normal.woff2",
         "PM": f"{F}/permanent-marker/files/permanent-marker-latin-400-normal.woff2",
         "SE": f"{F}/special-elite/files/special-elite-latin-400-normal.woff2"}
for k, p in fonts.items():
    shutil.copy(p, os.path.join(work, k + ".woff2"))
img = os.path.basename(d["imagen"])
if os.path.abspath(d["imagen"]) != os.path.join(work, img):
    shutil.copy(d["imagen"], os.path.join(work, img))
est = d["estilo"]; anio = d.get("anio", ""); pie = d.get("pie", "")

def lineas(fam, top, gap, normal, acento, extra=""):
    gap = d.get("gap", gap)  # opcional en datos.json: más espacio entre líneas (p. ej. 1.15 si hay tildes o Ñ)
    h, y = "", top
    for txt, size, rol in d["lineas"]:
        col = acento if rol == "a" else normal
        h += f'<div class="ab" style="left:40px;right:40px;text-align:center;top:{y}px;font:{size}px {fam};color:{col};line-height:1{extra}">{txt}</div>'
        y += int(size * gap)
    return h

head = "<!DOCTYPE html><html><head><meta charset='utf-8'><style>" + "".join(
    f"@font-face{{font-family:{k};src:url({k}.woff2)}}" for k in fonts) + \
    "html,body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative}*{box-sizing:border-box}.ab{position:absolute}"

if est == "periodico":
    ac = d.get("acento", "#D62828"); bg = d.get("fondo", "#F2E6CC")
    html = head + f"""body{{background:{bg};background-image:radial-gradient(#0000000d 1.5px,transparent 1.6px);background-size:9px 9px}}</style></head><body>
<div class="ab" style="left:60px;right:60px;top:90px;border-top:8px solid #1E1E24;border-bottom:3px solid #1E1E24;padding:18px 0;text-align:center;font:52px SE;color:#1E1E24">LAS HISTORIAS DE LENA · {anio}</div>
{lineas('PF', 270, 1.05, '#1E1E24', ac)}
<img class="ab" src="{img}" style="left:90px;top:1000px;width:900px;height:760px;object-fit:cover;border:14px solid #1E1E24;transform:rotate(-2deg)">
<div class="ab" style="right:70px;top:860px;font:120px PF;color:{ac};border:12px solid {ac};padding:0 30px;transform:rotate(10deg);opacity:.92;border-radius:14px">{d.get("sello","REAL")}</div>
<div class="ab" style="left:0;right:0;bottom:60px;text-align:center;font:44px SE;color:#1E1E24">{pie}</div></body></html>"""
elif est == "expediente":
    ac = d.get("acento", "#C1121F"); bg = d.get("fondo", "#E9C77B")
    html = head + f"""body{{background:#3B2F2A}}</style></head><body>
<div class="ab" style="left:40px;top:80px;width:420px;height:100px;background:{bg};border-radius:26px 26px 0 0"></div>
<div class="ab" style="left:40px;right:40px;top:150px;bottom:60px;background:{bg};border-radius:0 26px 26px 26px;box-shadow:0 20px 0 #00000040"></div>
<div class="ab" style="left:80px;top:100px;font:54px SE;color:#3B2F2A">CASO N.º {anio}</div>
{lineas('A', 250, 1.0, '#1E1E24', ac)}
<img class="ab" src="{img}" style="left:140px;top:860px;width:800px;height:800px;object-fit:cover;border:22px solid #fff;box-shadow:12px 14px 0 #00000055;transform:rotate(3deg)">
<div class="ab" style="left:420px;top:830px;width:260px;height:70px;background:#ffffffaa;transform:rotate(-8deg)"></div>
<div class="ab" style="left:110px;top:1660px;font:70px SE;color:{ac};border:8px solid {ac};padding:6px 26px;transform:rotate(-7deg)">{d.get("sello","HISTORIA REAL")}</div></body></html>"""
elif est == "subasta":
    ac = d.get("acento", "#9E1B1B"); bg = d.get("fondo", "#F4E6C4")
    html = head + f"""body{{background:#4A2E1C;background-image:repeating-linear-gradient(90deg,#00000030 0 4px,transparent 4px 180px)}}</style></head><body>
<div class="ab" style="left:60px;top:90px;width:960px;height:1740px;background:{bg};background-image:radial-gradient(ellipse at center,transparent 55%,#8a5a2455);box-shadow:18px 22px 0 #00000055"></div>
<div class="ab" style="left:90px;top:120px;width:900px;height:1680px;border:10px double #2B1B10"></div>
<div class="ab" style="left:0;right:0;top:165px;text-align:center;font:900 140px PF;color:#2B1B10;letter-spacing:6px">{d.get("titular","SUBASTA")}</div>
<div class="ab" style="left:150px;right:150px;top:345px;border-top:5px solid #2B1B10;border-bottom:2px solid #2B1B10;padding:12px 0;text-align:center;font:46px SE;color:#2B1B10">AÑO {anio}</div>
{lineas('A', 470, 1.12, '#2B1B10', ac)}
<img class="ab" src="{img}" style="left:220px;top:975px;width:640px;height:640px;object-fit:cover;border-radius:50%;border:16px solid #2B1B10;outline:8px solid #C99A3C">
<div class="ab" style="left:240px;width:600px;top:1565px;background:{ac};color:#FFF3D6;text-align:center;font:64px SE;padding:22px 0;transform:rotate(-4deg);box-shadow:8px 10px 0 #00000050">{d.get("etiqueta","PRECIO")}: <span style="display:inline-block;width:210px;height:54px;background:#2B1B10;vertical-align:-6px"></span></div>
<div class="ab" style="left:0;right:0;top:1725px;text-align:center;font:36px SE;color:#2B1B10">{pie}</div></body></html>"""
elif est == "polaroid":
    ac = d.get("acento", "#FFD93D"); bg = d.get("fondo", "#22253A")
    html = head + f"""body{{background:{bg};background-image:radial-gradient(#ffffff10 2px,transparent 2px);background-size:40px 40px}}</style></head><body>
{lineas('PM', 150, 1.05, '#fff', ac)}
<div class="ab" style="left:120px;top:880px;width:840px;height:960px;background:#fff;padding:36px 36px 0;transform:rotate(-4deg);box-shadow:16px 18px 0 #00000070">
<img src="{img}" style="width:768px;height:768px;object-fit:cover;display:block"><div style="font:64px PM;color:#22253A;text-align:center;margin-top:24px">{pie or anio}</div></div></body></html>"""
elif est == "postal":
    ac = d.get("acento", "#D62828"); bg = d.get("fondo", "#1F3A5F")
    html = head + f"""body{{background:{bg};background-image:repeating-linear-gradient(45deg,#ffffff0a 0 30px,transparent 30px 60px)}}</style></head><body>
<div class="ab" style="left:50px;top:70px;width:980px;height:1780px;transform:rotate(-2deg);background:repeating-linear-gradient(135deg,{ac} 0 40px,#F4EFE2 40px 60px,#2C5FBF 60px 100px,#F4EFE2 100px 120px);box-shadow:20px 24px 0 #00000060"></div>
<div class="ab" style="left:80px;top:100px;width:920px;height:1720px;transform:rotate(-2deg);background:#F4EFE2"></div>
<div class="ab" style="right:110px;top:150px;width:200px;height:240px;background:#fff;border:10px dashed #F4EFE2;outline:6px solid {ac};transform:rotate(6deg);display:grid;place-items:center;font:64px A;color:{ac}">{anio}</div>
<div class="ab" style="left:110px;top:170px;width:270px;height:270px;border:8px solid #1E1E24aa;border-radius:50%;transform:rotate(-14deg);display:grid;place-items:center;text-align:center;font:34px SE;color:#1E1E24aa;line-height:1.2">{pie}</div>
{lineas('A', 470, 1.0, '#1E1E24', ac)}
<img class="ab" src="{img}" style="left:150px;top:1010px;width:780px;height:740px;object-fit:cover;border:18px solid #fff;box-shadow:10px 12px 0 #00000040;transform:rotate(2deg)"></body></html>"""
elif est == "pantalla":
    # imagen a pantalla completa (cuadro 1080x1920 del video sin textos), letras gigantes con borde negro grueso y cinta con el año
    ac = d.get("acento", "#FFD93D"); cinta = d.get("fondo", "#D62828")
    html = head + f"""body{{background:#000}}</style></head><body>
<img class="ab" src="{img}" style="left:0;top:0;width:1080px;height:1920px;object-fit:cover">
<div class="ab" style="left:0;right:0;top:0;height:760px;background:linear-gradient(#00000055,#00000000)"></div>
<div class="ab" style="left:0;right:0;top:0;transform:rotate(-3deg)">{lineas('A', d.get("top", 150), 1.0, '#FFFFFF', ac, ';-webkit-text-stroke:22px #1E1E24;paint-order:stroke fill;text-shadow:0 14px 0 #1E1E24')}</div>
<div class="ab" style="left:-20px;top:{d.get("cintaTop", 1560)}px;background:{cinta};color:#fff;font:84px A;padding:14px 60px 14px 80px;transform:rotate(-3deg);border:8px solid #1E1E24;box-shadow:10px 12px 0 #1E1E24">{anio}{(" · " + pie) if pie else ""}</div></body></html>"""
else:
    sys.exit("estilo desconocido: " + est)

page = os.path.join(work, "_portada.html"); png = os.path.join(work, "_portada.png")
open(page, "w").write(html)
subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                "--window-size=1080,1920", "--screenshot=" + png, page], stderr=subprocess.DEVNULL, check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", png, "-q:v", "2", out], check=True)
print("listo:", out)
