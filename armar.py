# Arma render.html juntando la plantilla, el motor, mp4-muxer y la fuente Fredoka.
import base64
s = open('render.src.html', encoding='utf-8').read()
for w in ('600', '700'):
    f = f'node_modules/@fontsource/fredoka/files/fredoka-latin-{w}-normal.woff2'
    s = s.replace(f'__FONT{w}__', base64.b64encode(open(f, 'rb').read()).decode())
s = s.replace('__MUXER__', open('node_modules/mp4-muxer/build/mp4-muxer.js', encoding='utf-8').read())
s = s.replace('__MOTOR__', open('plano.js', encoding='utf-8').read() + '\n' + open('motor.js', encoding='utf-8').read())
open('render.html', 'w', encoding='utf-8').write(s)
print('render.html listo')
