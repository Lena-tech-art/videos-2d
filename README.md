# videos-2d

Motor de los videos 2D animados de **Las Historias de Lena** (monitos de palitos con ropa de época, escenarios con profundidad, sombreado y paneo). Es el mismo motor de dibujo del **Editor de videos 2D**, así que un `proyecto.json` sale igual en el editor y en el MP4.

## Archivos

| Archivo | Qué hace |
|---|---|
| `motor.js` | Dibuja todo: personajes, ropa, caras, escenarios, fondos con profundidad (`ESC_FX`), sombreado, paneo, títulos y subtítulos. Debe ser igual al del editor. |
| `render.src.html` | Plantilla de la página que renderiza (exporta el MP4 con WebCodecs). |
| `armar.py` | Junta plantilla + motor + mp4-muxer + fuente Fredoka en `render.html`. |
| `render.py` | Renderiza un proyecto a MP4 o saca la hoja de revisión. |
| `portada.py` | Portada 1080x1920 para YouTube (estilos `periodico`, `expediente`, `polaroid`). |
| `montar.sh` | Instala todo y arma `render.html`. |
| `prueba.json` | Video corto de prueba (3 escenas, sin audio). |

## Uso

```bash
git clone --depth 1 https://github.com/Lena-tech-art/videos-2d.git ~/video2d
cd ~/video2d && bash montar.sh
python3 render.py proyecto.json --revisar      # fotos de cada escena + revision/hoja.png
python3 render.py proyecto.json salida.mp4     # MP4 1080x1920, 30 fps
python3 portada.py datos.json portada.jpg      # portada (ver instrucciones dentro del archivo)
```

Necesita Node, Python 3 con Playwright, Chrome (`/usr/bin/google-chrome` o el Chromium de Playwright) y ffmpeg.

Si se cambia `motor.js`, hay que poner el mismo código en el editor y subir aquí la versión nueva.
