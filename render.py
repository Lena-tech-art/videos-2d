# Uso:
#   python3 render.py proyecto.json salida.mp4      -> renderiza el MP4 (audio pasado a AAC)
#   python3 render.py proyecto.json --revisar       -> fotos de cada escena + revision/hoja.png
import asyncio, base64, json, os, subprocess, sys
from playwright.async_api import async_playwright

AQUI = os.path.dirname(os.path.abspath(__file__))
PROY = {}

async def main(proy, salida):
    txt = open(proy, encoding='utf-8').read()
    async with async_playwright() as p:
        chrome = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
        b = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
        pg = await b.new_page()
        errores = []
        pg.on('pageerror', lambda e: errores.append(str(e)))
        await pg.goto('file://' + os.path.join(AQUI, 'render.html'))
        info = await pg.evaluate('t => cargar(t)', txt)
        if salida == '--revisar':
            os.makedirs('revision', exist_ok=True)
            fotos = []
            for e in info['escenas']:
                lf = int(e['frames'] * 0.7)
                if lf % 90 < 4: lf += 5  # que la foto no caiga en un parpadeo
                f = e['inicio'] + lf
                png = await pg.evaluate('f => foto(f)', f)
                ruta = f"revision/escena{e['n']}.png"
                open(ruta, 'wb').write(base64.b64decode(png.split(',')[1]))
                fotos.append(ruta)
            cols = min(5, len(fotos))
            ent = sum([['-i', f] for f in fotos], [])
            z = {'normal': (220, 420, 80, 80), 'todas': (288, 672, 120, 192), 'todasCentro': (288, 672, 192, 192), 'meta': (269, 672, 65, 65)}.get(json.loads(txt).get('proyecto', {}).get('zona') or 'normal', (220, 420, 80, 80))
            caja = f'x={z[2]//3}:y={z[0]//3}:w={(1080-z[2]-z[3])//3}:h={(1920-z[0]-z[1])//3}'
            esc = ';'.join(f'[{i}:v]scale=360:640,drawbox={caja}:color=red@0.6:t=2[v{i}]' for i in range(len(fotos)))
            lay = '|'.join(f'{(i % cols) * 360}_{(i // cols) * 640}' for i in range(len(fotos)))
            ids = ''.join(f'[v{i}]' for i in range(len(fotos)))
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ent, '-filter_complex',
                            f'{esc};{ids}xstack=inputs={len(fotos)}:layout={lay}:fill=black[o]', '-map', '[o]', 'revision/hoja.png'], check=True)
            print('Listo: revision/hoja.png', [(e['n'], e['segundos']) for e in info['escenas']])
        else:
            r = await pg.evaluate('exportar()')
            tmp = salida + '.tmp.mp4'
            open(tmp, 'wb').write(base64.b64decode(r['b64']))
            if r['audio'] and r['audio'] != 'aac':
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', salida], check=True)
                os.remove(tmp)
            else:
                os.replace(tmp, salida)
            print(f"Listo: {salida} ({r['frames']} cuadros, audio: {'aac' if r['audio'] else 'sin audio'})")
            global PROY
            PROY = json.loads(txt).get('proyecto', {})
            esc = PROY.get('escenas', [])
            if any(x.get('ambiente') for x in esc) or P_efectos(json.loads(txt)):
                mezclar_ambiente(salida, info, esc)
        if errores:
            print('ERRORES EN LA PÁGINA:', errores)
        await b.close()

def P_efectos(d):
    return d.get('proyecto', {}).get('efectos', True) is not False

def lista_efectos(info, esc):
    # efectos de sonido automáticos según lo que pasa en cada escena, más los que la escena pida en "efectos": [{"t": s, "s": nombre, "v": vol}]
    L = []
    for i, (e, x) in enumerate(zip(info['escenas'], esc)):
        t0 = e['inicio'] / 30; dur = e['frames'] / 30
        add = lambda t, n, v=1.0: L.append([round(t0 + t, 3), n, v]) if 0 <= t < dur else None
        if i > 0:
            tr = x.get('transicion') or ['iris', 'rasgado', 'cortina', 'quemado', 'destello', 'humo', 'pagina', 'barrido', 'tinta', 'onda'][i % 10]
            add(0, {'iris': 'whoosh', 'cortina': 'swish', 'destello': 'brillo', 'pagina': 'papel', 'rasgado': 'papel', 'quemado': 'llamarada', 'humo': 'whoosh', 'barrido': 'swish', 'tinta': 'pop', 'onda': 'magia'}.get(tr, 'whoosh'), 0.45)
        import re as _re
        if _re.search(r'\b1[0-9]{3}\b', x.get('titulo', '')): add(0.15, 'ding', 0.4)
        for c in x.get('personajes', []) or []:
            cara, pose = c.get('cara'), c.get('pose')
            if cara in ('sorpresa', 'asustado'): add(0.25, 'sorpresa', 0.5)
            elif pose == 'piensa' or cara == 'preocupado': add(0.25, 'duda', 0.45)
            elif cara == 'enojado': add(0.25, 'enojo', 0.45)
            elif pose == 'celebra': add(0.25, 'brillo', 0.45)
            if pose in ('sentado', 'juega'): add(0.08, 'asiento', 0.4)
        if x.get('escenario') == 'mar':
            k = 0
            while k * 1.3 + 0.5 < dur: add(k * 1.3 + 0.5, 'salpica', 0.5); k += 1
        if (x.get('grafico') or {}).get('icono') == 'libro': add(0.3, 'papel', 0.5)
        if x.get('entrada') == 'pop': add(0.05, 'pop', 0.35)
        if x.get('mov') == 'golpe': add(x.get('movEn', 0.6), 'golpe', 1.0)
        if isinstance(x.get('sacudon'), list):
            for t in x['sacudon']:
                if not (x.get('mov') == 'golpe' and abs(t - x.get('movEn', 0.6)) < 0.15): add(t, 'golpe', 0.9)
        g = x.get('grafico') or {}
        if g.get('tipo') == 'icono' and g.get('icono') == 'turco':
            b = g.get('brazo', 'mueve')
            if b == 'mueve':
                t = 0.15 * 2
                k = 0
                while k * 2 + 1.7 < dur:
                    add(k * 2 + 0.3, 'pieza', 0.35); add(k * 2 + 1.7, 'pieza', 0.8); k += 1
            elif b == 'come': add(0.18, 'pieza', 0.8)
            elif b == 'barre': add(0.6, 'piezas', 1.0)
            if g.get('puertas') == 'abre': add(0.2, 'puerta', 0.8)
            if g.get('llave'):
                k = 0
                while k * 1.8 < dur - 0.5: add(k * 1.8 + 0.1, 'cuerda', 0.6); k += 1
            if g.get('gira'): add(0.0, 'engranajes', 0.5)
            if g.get('desliza'):
                k = 0
                while k * 2.4 < dur - 1: add(k * 2.4 + 0.3, 'engranajes', 0.35); k += 1
        if x.get('ambiente') == 'incendio' and i > 0 and esc[i - 1].get('ambiente') != 'incendio': add(0.1, 'llamarada', 1.0)
        for f in x.get('efectos', []) or []:
            add(f.get('t', 0), f['s'], f.get('v', 1.0))
    return L

def mezclar_ambiente(salida, info, esc):
    global PROY
    # sonido de ambiente por escena ("ambiente" en la escena), siempre por debajo de la voz (-18 dB)
    import numpy as np
    tiempos = [{'ini': e['inicio'] / 30, 'dur': e['frames'] / 30, 'amb': x.get('ambiente'),
                'golpes': x.get('sacudon') if isinstance(x.get('sacudon'), list) else []} for e, x in zip(info['escenas'], esc)]
    json.dump(tiempos, open('ambiente_tiempos.json', 'w'))
    subprocess.run([sys.executable, os.path.join(AQUI, 'ambiente.py'), 'ambiente_tiempos.json', 'ambiente.wav'], check=True)
    efx = lista_efectos(info, esc) if P_efectos({'proyecto': PROY}) else []
    json.dump(efx, open('efectos.json', 'w'))
    if efx: subprocess.run([sys.executable, os.path.join(AQUI, 'ambiente.py'), 'efectos.json', 'efectos.wav', '--efectos'], check=True)
    def rms(f, args=[]):
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, *args, '-f', 's16le', '-ac', '1', '-ar', '22050', '-'], capture_output=True).stdout
        a = np.frombuffer(raw, np.int16).astype(float)
        if len(a) == 0: return 0
        a = a[np.abs(a) > 300] if np.any(np.abs(a) > 300) else a
        return float(np.sqrt(np.mean(a ** 2)))
    import shutil
    if not os.path.exists(salida + '.solovoz.mp4'): shutil.copy(salida, salida + '.solovoz.mp4')  # copia sin fondo para volver a mezclar rápido
    rv, ra = rms(salida), rms('ambiente.wav')
    # ambiente a unos -22 dB bajo la voz (a -14 dB ella lo oyó muy fuerte; -20 dB todavía fuerte); efectos a unos -8 dB
    g = 0.075 * rv / ra if rv and ra else 0.03
    ge = (0.4 * rv / rms('efectos.wav') if rv else 0.3) if efx else 0
    tmp = salida + '.amb.mp4'
    tiene = rv > 0
    ent = ['-i', salida, '-i', 'ambiente.wav'] + (['-i', 'efectos.wav'] if efx else [])
    if tiene:
        fc = f'[1:a]volume={g:.4f}[b];' + (f'[2:a]volume={ge:.4f}[c];[0:a][b][c]amix=inputs=3' if efx else '[0:a][b]amix=inputs=2') + ':duration=first:normalize=0[o]'
    else:
        fc = '[1:a]volume=0.25[b];' + ('[2:a]volume=0.5[c];[b][c]amix=inputs=2:duration=first:normalize=0[o]' if efx else '[b]anull[o]')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ent, '-filter_complex', fc,
                    '-map', '0:v', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', tmp], check=True)
    os.replace(tmp, salida)
    print(f'Efectos: {len(efx)} (volumen {ge:.3f})')
    print(f'Ambiente mezclado (volumen {g:.3f})')


asyncio.run(main(sys.argv[1], sys.argv[2]))
