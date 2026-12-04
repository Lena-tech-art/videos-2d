#!/usr/bin/env bash
# Convierte a JavaScript el mismo código de los personajes planos del 3D. Uso: bash plano/armar_plano.sh CARPETA_cas CARPETA_videos3d
set -e
D="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"
cp "$1/templates/bridge/toon.ts" "$2/src/videos/sello/sombra.ts" "$D/plano.ts" "$D/ropa2d.ts" "$T/"
for f in toon_patch toon_epoca toon_birrete sello_patch brillo_patch; do cp "$2/$f.py" "$T/"; python3 -I "$T/$f.py" "$T/toon.ts"; done
python3 -I "$D/plano_patch.py" "$T/toon.ts"
npx --yes esbuild@0.24.0 "$T/plano.ts" --bundle --format=iife --global-name=PLANO --charset=utf8 --legal-comments=inline --outfile="$D/../plano.js" --log-level=warning
sed -i '1i // Personajes planos del 3D (motor MIT github.com/mromidev/claude-animated-shorts + parches de videos-3d). Generado: no editar a mano.' "$D/../plano.js"
