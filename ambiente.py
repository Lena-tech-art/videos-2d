# Sonido de ambiente sintetizado (sin archivos de otros): un fondo suave por escena según el lugar.
# Uso: python3 ambiente.py tiempos.json salida.wav
# tiempos.json = [{"ini": seg, "dur": seg, "amb": "lagoNoche", "golpes": [seg, ...]}, ...]
# Tipos: lagoNoche (agua + grillos + ranas), lagoDia (agua + pájaros), lagoTarde (agua + pájaros + grillos),
#        barco (olas + crujidos de madera), fuego (fuego crepitando + olas), viento, lluvia, gente, campo (pájaros e insectos),
#        palacio (corte murmurando bajito), salon (público murmurando con aplausos de vez en cuando), aplausos,
#        velas (cuarto callado con velas que chisporrotean), tictac (reloj o cuerda que hace tic tac), caballos (cascos y ruedas),
#        incendio (fuego fuerte, sin agua)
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

def aplausos(n, cada=None):
    out = np.zeros(n)
    rng2 = rng
    for _ in range(int(n / SR * 90)):
        i = int(rng2.uniform(0, n)); L = int(0.02 * SR)
        if i + L >= n: continue
        out[i:i + L] += hp(ruido(L), 0.3) * np.exp(-np.arange(L) / (0.004 * SR)) * rng2.uniform(0.4, 1)
    t = np.arange(n) / SR
    return out * (0.6 + 0.4 * np.sin(2 * np.pi * 0.2 * t))

def rafagas_aplausos(n):
    out = np.zeros(n); L = int(2.2 * SR)
    for s in np.arange(1.5, n / SR, 7.0):
        i = int(s * SR)
        if i + L >= n: break
        env = np.sin(np.linspace(0, np.pi, L)) ** 1.5
        out[i:i + L] += aplausos(L) * env * 1.6
    return out

def velas(n):
    cr = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 6))
    cr[idx] = rng.uniform(-1, 1, len(idx))
    return lp(ruido(n), 0.004) * 1.2 + hp(lp(cr, 0.4), 0.1) * 0.8

def tictac(n):
    out = np.zeros(n); L = int(0.03 * SR)
    for k, s in enumerate(np.arange(0.2, n / SR, 0.5)):
        i = int(s * SR)
        if i + L >= n: break
        tt = np.arange(L) / SR; f = 2600 if k % 2 else 2000
        out[i:i + L] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 180) * 0.9
    return out + velas(n) * 0.3

def caballos(n):
    out = np.zeros(n); L = int(0.06 * SR)
    for s in np.arange(0.1, n / SR, 0.42):
        for d in (0, 0.11):
            i = int((s + d + rng.uniform(-0.01, 0.01)) * SR)
            if i + L >= n: continue
            tt = np.arange(L) / SR
            out[i:i + L] += lp(ruido(L), 0.2) * np.exp(-tt * 60) * 1.4
    t = np.arange(n) / SR
    ruedas = lp(ruido(n), 0.01) * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t))
    return out + ruedas * 0.9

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
    'palacio': lambda n: gente(n) * 0.6 + velas(n) * 0.4,
    'salon': lambda n: gente(n) + rafagas_aplausos(n) * 0.25,
    'aplausos': lambda n: aplausos(n) + gente(n) * 0.3,
    'velas': velas, 'tictac': tictac, 'caballos': caballos,
    'incendio': lambda n: fuego(n) * 1.3,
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
