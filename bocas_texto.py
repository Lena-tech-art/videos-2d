# Bocas sincronizadas para voces en español: usa el texto del guion (vocales de cada sílaba) y el audio (pausas y golpes de voz).
# Uso: python3 bocas_texto.py audio.mp3 "texto exacto del audio, con [laughs] si hay risa" salida.json [adelanto_cuadros=2]
# Salida: lista [[segundo, forma], ...] para la escena ("bocas"); formas A..H, X (A cerrada m/b/p, B dientes/i, C e, D a, E o, F u, G f/v, X en reposo)
import json, re, sys, unicodedata
import numpy as np, wave, subprocess, os, tempfile

FPS = 100
FORMA = {'a': 'D', 'e': 'C', 'i': 'B', 'o': 'E', 'u': 'F'}
FUERTE = set('aeoáéó')

def base(c):
    return unicodedata.normalize('NFD', c)[0].lower()

def silabas(palabra):
    """lista de (consonante_antes, vocal_principal) por sílaba"""
    w = palabra.lower()
    w = re.sub(r'([qg])u([eéií])', r'\1\2', w)  # que, gui: la u no suena
    w = re.sub(r'y$', 'i', w)
    w = re.sub(r'h', '', w)
    out, i, cons = [], 0, ''
    while i < len(w):
        ch = w[i]
        if base(ch) in 'aeiou':
            grupo = ch; j = i + 1
            while j < len(w) and base(w[j]) in 'aeiou':
                a, b = grupo[-1], w[j]
                hiato = (a in FUERTE and b in FUERTE) or b in 'íú' or a in 'íú'
                if hiato: break
                grupo += b; j += 1
            fuertes = [c for c in grupo if c in FUERTE or c in 'íú']
            v = base(fuertes[0] if fuertes else grupo[-1])
            out.append((cons[-1:] if cons else '', v)); cons = ''; i = j
        else:
            if ch.isalpha(): cons += ch
            i += 1
    return out

def tokens(texto):
    """palabras con sus sílabas; [risa]/[laughs] es un token aparte; otras etiquetas se ignoran"""
    T = []
    for m in re.finditer(r'\[([^\]]+)\]|([\wáéíóúüñÁÉÍÓÚÜÑ]+)([^\w\[]*)', texto):
        if m.group(1):
            if m.group(1).lower() in ('laughs', 'risa', 'laugh', 'laughing'): T.append({'risa': True, 'sil': [], 'pausa': True})
            continue
        s = silabas(m.group(2)); punt = m.group(3) or ''
        T.append({'p': m.group(2), 'sil': s, 'pausa': bool(re.search(r'[.,;:!?¡¿…]', punt))})
    return T

def leer(audio):
    tmp = tempfile.mktemp(suffix='.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', audio, '-ar', '16000', '-ac', '1', tmp], check=True)
    w = wave.open(tmp); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768; os.remove(tmp)
    hop = sr // FPS; n = len(x) // hop
    env = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
    return env / (np.percentile(env, 97) + 1e-9)

def tramos(env, umbral=0.06, pausa=18, minimo=8):
    v = env > umbral; n = len(env); ch = []; i = 0
    while i < n:
        if v[i]:
            j = i
            while j < n and (v[j] or v[j:j + pausa].any()): j += 1
            if j - i >= minimo: ch.append([i, j])
            i = j
        else: i += 1
    return ch

def repartir(T, ch):
    """grupos de palabras seguidas -> tramos de voz, minimizando diferencia de duración (DP)"""
    K, N = len(ch), len(T)
    dur = [b - a for a, b in ch]
    nsil = [len(t['sil']) for t in T]
    total = sum(nsil); voz = sum(d for d, t in zip(dur, range(K)))
    risa_dur = 100
    rate = (voz - risa_dur * sum(1 for t in T if t.get('risa'))) / max(1, total)
    INF = 1e18; D = [[INF] * (N + 1) for _ in range(K + 1)]; P = [[0] * (N + 1) for _ in range(K + 1)]; D[0][0] = 0
    for k in range(1, K + 1):
        for j in range(1, N + 1):
            for i in range(j):
                if D[k - 1][i] >= INF: continue
                g = T[i:j]; risas = [t for t in g if t.get('risa')]
                if risas and len(g) > 1: continue
                esp = risa_dur if risas else sum(nsil[i:j]) * rate
                c = (dur[k - 1] - esp) ** 2 / max(esp, 20)
                if i > 0 and not T[i - 1]['pausa']: c += 40  # cortar donde no hay signo cuesta un poco
                if D[k - 1][i] + c < D[k][j]: D[k][j] = D[k - 1][i] + c; P[k][j] = i
    res = []; j = N
    for k in range(K, 0, -1):
        i = P[k][j]; res.append((ch[k - 1], T[i:j])); j = i
    return res[::-1]

def picos(env, a, b):
    s = np.convolve(env[a:b], np.ones(5) / 5, 'same')
    return [a + i for i in range(2, len(s) - 2) if s[i] >= s[i - 2:i + 3].max() and s[i] > 0.15]

def generar(audio, texto, adelanto=2):
    env = leer(audio); ch = tramos(env); T = tokens(texto)
    ev = []  # (centésima, forma)
    for (a, b), g in repartir(T, ch):
        if any(t.get('risa') for t in g):
            for t0 in range(a, b, 9): ev.append((t0, 'D' if env[t0] > 0.3 else 'C')); ev.append((t0 + 5, 'B'))
            ev.append((b, 'X')); continue
        S = [s for t in g for s in t['sil']]
        if not S: continue
        pk = picos(env, a, b)
        # onsets repartidos parejo y luego acercados al golpe de voz más cercano (±7 centésimas)
        on = [a + (b - a) * k / len(S) for k in range(len(S))]
        on = [min(pk, key=lambda p: abs(p - o)) if pk and min(abs(p - o) for p in pk) < 7 else o for o in on]
        on = [int(o) for o in on]
        for k, ((c, v), t0) in enumerate(zip(S, on)):
            if c in 'mbp': ev.append((t0 - 4, 'A'))
            elif c in 'fv': ev.append((t0 - 4, 'G'))
            ev.append((t0, FORMA[v]))
        ev.append((b, 'X'))
    ev.sort()
    # quitar cambios más rápidos que 2 cuadros, adelantar y pasar a segundos
    out = []
    for t, f in ev:
        t = max(0, t / FPS - adelanto / 30)
        if out and t - out[-1][0] < 0.066: out[-1][1] = f; continue
        if out and out[-1][1] == f: continue
        out.append([round(t, 3), f])
    return out


def combinar(audio, texto, adelanto=2):
    """forma = vocal del guion; abrir/cerrar y cuánto = volumen de la voz; boca adelantada 'adelanto' cuadros"""
    base_ev = generar(audio, texto, 0)
    env = leer(audio); n = len(env) * 30 // FPS
    e30 = np.array([env[min(len(env) - 1, int(i * FPS / 30))] for i in range(n)])
    forma_en = lambda t: next((f for tt, f in reversed(base_ev) if tt <= t), 'X')
    chica = {'D': 'C', 'C': 'B', 'B': 'B', 'E': 'F', 'F': 'F', 'G': 'G', 'A': 'A', 'X': 'X'}
    L = []; prev = None
    for i in range(n):
        e = e30[i]; f = forma_en(i / 30)
        if e < 0.07: v = 'X' if e30[max(0, i - 6):i + 1].max() < 0.07 else 'A'
        elif f in ('A', 'G'): v = f
        elif f == 'X': v = 'B' if e < 0.4 else 'C'
        elif e < 0.3: v = chica[f]
        else: v = f
        t = max(0, round(i / 30 - adelanto / 30, 3))
        if L and t - L[-1][0] < 0.066: L[-1][1] = v if (len(L) < 2 or L[-2][1] != v) else L[-1][1]; prev = L[-1][1]; continue
        if v != prev: L.append([t, v]); prev = v
    return L

if __name__ == '__main__':
    r = combinar(sys.argv[1], sys.argv[2], int(sys.argv[4]) if len(sys.argv) > 4 else 2)
    json.dump(r, open(sys.argv[3], 'w'))
    print(len(r), 'cambios de boca')
