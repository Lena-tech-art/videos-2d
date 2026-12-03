#!/usr/bin/env bash
# Monta el renderizador: instala dependencias y arma render.html.
# Uso (desde la carpeta del repositorio):  bash montar.sh
set -e
cd "$(dirname "$0")"
npm install --no-audit --no-fund --loglevel=error
python3 -c "import playwright" 2>/dev/null || pip install playwright --break-system-packages
python3 armar.py
