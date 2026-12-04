# Uso:
#   python3 render.py proyecto.json salida.mp4      -> renderiza el MP4 (audio pasado a AAC)
#   python3 render.py proyecto.json --revisar       -> fotos de cada escena + revision/hoja.png
import asyncio, base64, json, os, subprocess, sys
from playwright.async_api import async_playwright

AQUI = os.path.dirname(os.path.abspath(__file__))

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
        if errores:
            print('ERRORES EN LA PÁGINA:', errores)
        await b.close()

asyncio.run(main(sys.argv[1], sys.argv[2]))
