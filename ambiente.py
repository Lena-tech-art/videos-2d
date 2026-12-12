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

# ---------- efectos de sonido (cortos, en segundos fijos) ----------
def _env(L, ataque=0.004, caida=8.0):
    tt = np.arange(L) / SR
    return (1 - np.exp(-tt / max(ataque, 1e-4))) * np.exp(-tt * caida), tt

def fx_whoosh(L=None, fuerte=1.0):
    L = int(0.45 * SR); tt = np.arange(L) / SR
    env = np.sin(np.pi * tt / tt[-1]) ** 2
    x = ruido(L); y = np.zeros(L); B = 512
    for k in range(0, L, B):  # pasa bajos que se abre y se cierra (barrido)
        aa = 0.02 + 0.22 * np.sin(np.pi * k / L) ** 2
        y[k:k + B] = lp(x[k:k + B], aa)
    return hp(y, 0.02) * env * 2.2 * fuerte

def fx_golpe():
    L = int(0.9 * SR); env, tt = _env(L, 0.002, 5.5)
    f = 55 + 90 * np.exp(-tt * 18)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 1.6
    click = lp(ruido(L), 0.3) * np.exp(-tt * 60) * 0.8
    return boom + click

def fx_pieza():  # pieza de madera que se apoya en el tablero
    L = int(0.12 * SR); env, tt = _env(L, 0.0008, 55)
    return (np.sin(2 * np.pi * 900 * tt) * 0.6 + np.sin(2 * np.pi * 1730 * tt) * 0.35 + lp(ruido(L), 0.4) * 0.4) * env * 1.3

def fx_piezas():  # muchas piezas que caen y ruedan
    L = int(1.4 * SR); out = np.zeros(L)
    w = fx_whoosh(); out[:len(w)] += w * 0.6
    for k in range(14):
        i = int(rng.uniform(0.15, 1.1) * SR); p = fx_pieza() * rng.uniform(0.5, 1.0)
        out[i:i + len(p)] += p[:L - i]
    return out

def fx_puerta():  # puerta de madera que cruje
    L = int(1.1 * SR); tt = np.arange(L) / SR
    f = 180 + 120 * np.sin(np.pi * tt / tt[-1]) + 25 * np.sin(2 * np.pi * 7 * tt)
    saw = ((np.cumsum(f) / SR) % 1) * 2 - 1
    gr = (np.sin(2 * np.pi * 38 * tt) > 0.6).astype(float)
    return lp(saw * (0.5 + 0.5 * lp(gr, 0.05)), 0.18) * np.sin(np.pi * tt / tt[-1]) * 0.9

def fx_cuerda(dur=1.6):  # llave dando cuerda: tric-tric-tric
    L = int(dur * SR); out = np.zeros(L); M = int(0.02 * SR)
    for s in np.arange(0.05, dur - 0.05, 0.085):
        i = int(s * SR); env, tt = _env(M, 0.0005, 160)
        out[i:i + M] += (np.sin(2 * np.pi * 3100 * tt) + lp(ruido(M), 0.5)) * env * 0.5
    return out

def fx_engranajes(dur=1.2):
    L = int(dur * SR); tt = np.arange(L) / SR
    zumbido = np.sin(2 * np.pi * 110 * tt) * 0.15 + lp(ruido(L), 0.03) * 0.4
    return (zumbido + fx_cuerda(dur) * 0.5) * np.sin(np.pi * tt / tt[-1])

def fx_pop():
    L = int(0.1 * SR); env, tt = _env(L, 0.001, 40)
    f = 500 + 700 * np.exp(-tt * 50)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 0.8

def fx_ding():
    L = int(1.2 * SR); env, tt = _env(L, 0.001, 3.2)
    return (np.sin(2 * np.pi * 1320 * tt) + 0.5 * np.sin(2 * np.pi * 2640 * tt) + 0.25 * np.sin(2 * np.pi * 3960 * tt)) * env * 0.6

def fx_aplausos():
    L = int(2.6 * SR); tt = np.arange(L) / SR
    return aplausos(L) * np.sin(np.pi * tt / tt[-1]) ** 0.7 * 2.0

def fx_llamarada():
    L = int(1.0 * SR); tt = np.arange(L) / SR
    return lp(ruido(L), 0.05) * np.sin(np.pi * tt / tt[-1]) ** 0.5 * np.exp(-tt * 1.5) * 3 + fuego(L)[:L] * 0.4


def fx_disparo():  # escopeta a lo lejos en la selva: estallido seco y eco
    L = int(1.6 * SR); env, tt = _env(L, 0.0005, 30)
    crack = hp(ruido(L), 0.15) * np.exp(-tt * 45) * 1.6
    boom = lp(ruido(L), 0.04) * np.exp(-tt * 9) * 2.4
    eco = np.zeros(L); d = int(0.32 * SR); eco[d:] = (crack + boom)[:L - d] * 0.35
    return crack + boom + eco

def fx_aleteo():  # pájaro grande que pasa aleteando
    L = int(1.1 * SR); tt = np.arange(L) / SR
    alas = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * tt))) * np.exp(-((tt - 0.5) / 0.32) ** 2)
    return lp(ruido(L), 0.12) * alas * 2.2

EFX = {'whoosh': fx_whoosh, 'golpe': fx_golpe, 'pieza': fx_pieza, 'piezas': fx_piezas, 'puerta': fx_puerta,
       'cuerda': fx_cuerda, 'engranajes': fx_engranajes, 'pop': fx_pop, 'ding': fx_ding, 'aplausos': fx_aplausos,
       'llamarada': fx_llamarada, 'disparo': fx_disparo, 'aleteo': fx_aleteo}

def fx_sorpresa():
    L = int(0.4 * SR); tt = np.arange(L) / SR
    f = 380 + 900 * (tt / tt[-1]) ** 1.5 + 25 * np.sin(2 * np.pi * 18 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1]) * 0.9

def fx_duda():
    out = []
    for f0, d in [(720, 0.14), (520, 0.22)]:
        L = int(d * SR); tt = np.arange(L) / SR
        out.append((np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2 * tt)) * np.sin(np.pi * tt / tt[-1]) * 0.8)
    return np.concatenate(out)

def fx_enojo():
    L = int(0.45 * SR); tt = np.arange(L) / SR
    saw = ((110 * tt) % 1) * 2 - 1
    return lp(saw, 0.2) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * tt)) * np.sin(np.pi * tt / tt[-1]) * 1.4

def fx_brillo():
    L = int(0.9 * SR); out = np.zeros(L)
    for k in range(7):
        i = int(k * 0.06 * SR); M = L - i; tt = np.arange(M) / SR
        out[i:] += np.sin(2 * np.pi * rng.uniform(2200, 4200) * tt) * np.exp(-tt * 7) * 0.25
    return out

def fx_papel():
    L = int(0.35 * SR); tt = np.arange(L) / SR
    return hp(lp(ruido(L), 0.45), 0.08) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 22 * tt))) * np.sin(np.pi * tt / tt[-1]) ** 0.6 * 1.5

def fx_swish():
    w = fx_whoosh(); return w[: int(0.28 * SR)] * np.linspace(1, 0.2, int(0.28 * SR))

def fx_redoble(dur=2.6):
    L = int(dur * SR); out = np.zeros(L); M = int(0.05 * SR); s = 0.0
    while s < dur - 0.06:
        i = int(s * SR); tt = np.arange(M) / SR
        out[i:i + M] += lp(ruido(M), 0.25) * np.exp(-tt * 70) * (0.35 + 0.65 * s / dur)
        s += 0.045 + rng.uniform(-0.005, 0.005)
    return out * 1.6

def fx_tun():
    L = int(1.3 * SR); env, tt = _env(L, 0.003, 2.6)
    return (np.sin(2 * np.pi * 58 * tt) + 0.5 * np.sin(2 * np.pi * 116 * tt)) * env * 1.4

def fx_tictacRapido(dur=3.0):
    L = int(dur * SR); out = np.zeros(L); M = int(0.03 * SR); s = 0.05; k = 0; paso = 0.5
    while s < dur - 0.05:
        i = int(s * SR); tt = np.arange(M) / SR
        out[i:i + M] += np.sin(2 * np.pi * (2600 if k % 2 else 2000) * tt) * np.exp(-tt * 180)
        s += paso; paso = max(0.12, paso * 0.86); k += 1
    return out

def fx_salpica():
    L = int(0.5 * SR); env, tt = _env(L, 0.004, 7)
    return hp(lp(ruido(L), 0.5), 0.15) * env * 1.3

def fx_asiento():
    L = int(0.25 * SR); env, tt = _env(L, 0.002, 22)
    return (lp(ruido(L), 0.03) * 2 + np.sin(2 * np.pi * 90 * tt)) * env

EFX.update({'sorpresa': fx_sorpresa, 'duda': fx_duda, 'enojo': fx_enojo, 'brillo': fx_brillo, 'papel': fx_papel,
            'swish': fx_swish, 'redoble': fx_redoble, 'tun': fx_tun, 'tictacRapido': fx_tictacRapido,
            'salpica': fx_salpica, 'asiento': fx_asiento})

def fx_vidrio():  # botella de vidrio que se rompe
    L = int(0.7 * SR); out = np.zeros(L); tt0 = np.arange(L) / SR
    out += hp(ruido(L), 0.6) * np.exp(-tt0 * 14) * 1.2
    for i in range(14):
        a = int(rng.uniform(0, 0.35) * SR); M = int(0.06 * SR); tt = np.arange(M) / SR
        f = rng.uniform(2500, 6000); out[a:a + M] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 70) * rng.uniform(0.3, 0.8)
    return out

def fx_magia():  # hechizo: notas que suben con brillo
    out = np.zeros(int(1.1 * SR))
    for k, f0 in enumerate([880, 1109, 1319, 1760, 2217]):
        a = int(k * 0.08 * SR); L = int(0.6 * SR); env, tt = _env(L, 0.003, 6)
        out[a:a + L] += (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2 * tt)) * env * 0.45
    return out

EFX.update({'vidrio': fx_vidrio, 'magia': fx_magia})


def trafico(n):  # ciudad: rumor de motores y un pito de vez en cuando
    tt = np.arange(n) / SR
    out = lp(ruido(n), 0.004) * 4 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.1 * tt))
    for i in range(int(n / SR / 3.5) + 1):
        a = int((1.2 + i * 3.5 + rng.uniform(-0.8, 0.8)) * SR); L = int(rng.uniform(0.18, 0.35) * SR)
        if a + L >= n: break
        t2 = np.arange(L) / SR; f = rng.choice([380, 440, 520])
        out[a:a + L] += (np.sign(np.sin(2 * np.pi * f * t2)) * 0.5 + np.sin(2 * np.pi * f * 1.26 * t2)) * np.sin(np.pi * t2 / t2[-1]) ** 0.3 * 0.05
    return out

def fx_frenazo():  # llantas que chillan al frenar
    L = int(0.9 * SR); tt = np.arange(L) / SR
    f = 1500 + 300 * np.sin(2 * np.pi * 9 * tt) - 400 * tt
    chillido = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - np.exp(-tt * 40)) * np.exp(-tt * 2.2)
    return (chillido * 0.8 + hp(lp(ruido(L), 0.4), 0.1) * np.exp(-tt * 3) * 0.5) * 1.2

def fx_motor():  # carro que llega acelerando
    L = int(0.7 * SR); tt = np.arange(L) / SR
    f = 70 + 60 * tt / tt[-1]
    m = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.3
    return lp(m, 0.08) * np.sin(np.pi * tt / tt[-1]) ** 0.5 * 2

def fx_risas():  # risitas de vecinos
    out = np.zeros(int(1.8 * SR))
    for v in range(3):
        f0 = rng.uniform(220, 380); a0 = int(rng.uniform(0, 0.4) * SR)
        for k in range(5):
            a = a0 + int(k * 0.18 * SR); L = int(0.12 * SR); env, tt = _env(L, 0.01, 18)
            if a + L >= len(out): break
            out[a:a + L] += lp(np.sin(2 * np.pi * f0 * (1 - 0.05 * k) * tt) + 0.3 * ruido(L), 0.2) * env * 0.4
    return out

EFX.update({'frenazo': fx_frenazo, 'motor': fx_motor, 'risas': fx_risas})

def efectos(entrada, salida):
    lista = json.load(open(entrada))  # [[segundo, nombre, volumen], ...]
    total = max([t for t, *_ in lista] + [1]) + 3
    N = int(total * SR); mix = np.zeros(N)
    for t, nom, *v in lista:
        x = EFX[nom](); x = x / (np.sqrt(np.mean(x[np.abs(x) > 1e-3] ** 2)) + 1e-9) if np.any(np.abs(x) > 1e-3) else x
        x = x * (v[0] if v else 1.0); i = int(t * SR)
        if i >= N: continue
        mix[i:i + len(x)] += x[:N - i]
    import wave
    w = wave.open(salida, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix / (np.max(np.abs(mix)) + 1e-9) * 0.9, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()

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
    'ciudad': lambda n: trafico(n) + gente(n) * 0.4,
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
    if len(sys.argv) > 3 and sys.argv[3] == '--efectos': efectos(sys.argv[1], sys.argv[2])
    else: main(sys.argv[1], sys.argv[2])
