# Sonido de ambiente sintetizado (sin archivos de otros): un fondo suave por escena según el lugar.
# Uso: python3 ambiente.py tiempos.json salida.wav
# tiempos.json = [{"ini": seg, "dur": seg, "amb": "lagoNoche", "golpes": [seg, ...]}, ...]
# Tipos: lagoNoche (agua + grillos + ranas), lagoDia (agua + pájaros), lagoTarde (agua + pájaros + grillos),
#        barco (olas + crujidos de madera), fuego (fuego crepitando + olas), viento, lluvia, gente, campo (pájaros e insectos)
# "golpes" = segundos con un trueno/golpe suave (los sacudones de la escena).
import json, sys
import numpy as np

SR = 44100
rng = np.random.default_rng(7)

def lp(x, a):  # filtro pasa bajos simple (a pequeño = más grave)
    y = np.empty_like(x); acc = 0.0
    # vectorizado por bloques con lfilter casero
    from scipy.signal import lfilter
    return lfilter([a], [1, a - 1], x)

def hp(x, a):
    return x - lp(x, a)

def ruido(n): return rng.standard_normal(n).astype(np.float64)

def agua(n, fuerza=1.0):
    t = np.arange(n) / SR
    base = lp(ruido(n), 0.02) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t + 1) * np.sin(2 * np.pi * 0.11 * t))
    lap = np.zeros(n)
    for s in np.arange(0.4, n / SR, 1.3):
        i = int((s + rng.uniform(-0.3, 0.3)) * SR); L = int(0.5 * SR)
        if i + L >= n or i < 0: continue
        env = np.sin(np.linspace(0, np.pi, L)) ** 2
        lap[i:i + L] += lp(ruido(L), 0.08) * env * rng.uniform(0.5, 1.0)
    return (base * 2.2 + lap * 1.4) * fuerza

def grillos(n):
    t = np.arange(n) / SR; out = np.zeros(n)
    for f, ph, rate in [(4400, 0, 1.1), (4900, 0.37, 0.9), (4100, 0.71, 1.3)]:
        chirp = (np.sin(2 * np.pi * 28 * t) > 0.2).astype(float) * (np.sin(2 * np.pi * rate * t + ph * 6) > 0.3)
        out += np.sin(2 * np.pi * f * t) * lp(chirp, 0.05) * 0.12
    return out

def ranas(n):
    out = np.zeros(n)
    for s in np.arange(0.3, n / SR, 0.9):
        i = int((s + rng.uniform(0, 0.6)) * SR); L = int(0.16 * SR)
        if i + L >= n: continue
        tt = np.arange(L) / SR; f = rng.uniform(260, 420)
        w = np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + np.sin(2 * np.pi * f * 2 * tt) * 0.3
        env = np.sin(np.pi * tt / tt[-1]) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * tt))
        out[i:i + L] += lp(w * env, 0.25) * rng.uniform(0.15, 0.3)
    return out

def pajaros(n, cada=1.4):
    out = np.zeros(n)
    for s in np.arange(0.5, n / SR, cada):
        i = int((s + rng.uniform(0, 0.8)) * SR)
        for k in range(rng.integers(2, 5)):
            L = int(0.09 * SR); j = i + k * int(0.13 * SR)
            if j + L >= n: break
            tt = np.arange(L) / SR; f0 = rng.uniform(2600, 3600)
            f = f0 + 1400 * np.sin(np.pi * tt / tt[-1])
            out[j:j + L] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1]) ** 2 * 0.12
    return out

def crujidos(n):
    out = np.zeros(n)
    for s in np.arange(0.8, n / SR, 2.3):
        i = int((s + rng.uniform(0, 1)) * SR); L = int(0.7 * SR)
        if i + L >= n: continue
        tt = np.arange(L) / SR; f = 140 + 90 * tt / tt[-1]
        saw = ((np.cumsum(f) / SR) % 1) * 2 - 1
        out[i:i + L] += lp(saw, 0.15) * np.sin(np.pi * tt / tt[-1]) * 0.25
    return out

def fuego(n):
    rum = lp(ruido(n), 0.01) * 2.5
    cr = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 40))
    cr[idx] = rng.uniform(-1, 1, len(idx))
    cr = hp(lp(cr, 0.5), 0.1) * 1.5
    return rum + cr

def viento(n):
    t = np.arange(n) / SR
    return lp(ruido(n), 0.008) * 3 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t))

def lluvia(n):
    return hp(lp(ruido(n), 0.35), 0.05) * 0.5

def gente(n):
    out = np.zeros(n)
    for v in range(5):
        tt = np.arange(n) / SR; f = rng.uniform(140, 260)
        sil = (lp(ruido(n), 0.0006) > 0).astype(float)
        out += lp(np.sin(2 * np.pi * f * tt + 3 * np.sin(2 * np.pi * 4 * tt)) * sil, 0.1) * 0.06
    return out + lp(ruido(n), 0.05) * 0.3

def trueno(n, i):
    L = int(1.6 * SR); out = np.zeros(n)
    if i >= n: return out
    L = min(L, n - i); tt = np.arange(L) / SR
    env = np.exp(-tt * 2.2) * (1 - np.exp(-tt * 40))
    out[i:i + L] = lp(ruido(L), 0.012) * env * 9
    return out

TIPOS = {
    'lagoNoche': lambda n: agua(n) + grillos(n) + ranas(n),
    'lagoDia': lambda n: agua(n) + pajaros(n),
    'lagoTarde': lambda n: agua(n) + pajaros(n, 2.2) + grillos(n) * 0.5,
    'barco': lambda n: agua(n, 1.3) + crujidos(n),
    'fuego': lambda n: fuego(n) + agua(n, 0.6),
    'viento': viento, 'lluvia': lluvia, 'gente': gente,
    'campo': lambda n: pajaros(n) + grillos(n) * 0.4 + viento(n) * 0.3,
}

def main(entrada, salida):
    tiempos = json.load(open(entrada))
    total = max(e['ini'] + e['dur'] for e in tiempos)
    N = int(total * SR) + SR; mix = np.zeros(N)
    F = int(0.25 * SR)  # fundido entre escenas
    for e in tiempos:
        if not e.get('amb'): continue
        i = int(e['ini'] * SR); n = int(e['dur'] * SR)
        s = TIPOS[e['amb']](n + F)
        s = s / (np.sqrt(np.mean(s ** 2)) + 1e-9)
        env = np.ones(len(s)); env[:F] = np.linspace(0, 1, F); env[-F:] = np.linspace(1, 0, F)
        j = max(0, i - F // 2); s = s[:N - j]
        mix[j:j + len(s)] += (s * env)[:N - j]
        for g in e.get('golpes', []):
            mix += trueno(N, int((e['ini'] + g) * SR)) * 0.6
    mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.9
    import wave
    w = wave.open(salida, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
