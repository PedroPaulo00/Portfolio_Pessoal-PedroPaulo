"""Corta um MP3 (MPEG Layer III) copiando os quadros, sem reencodar (sem perda).
Usado para gerar src/assets/audio/som-fundo-loop.mp3 (veja docs/GUIA.md, "Som de fundo").

  python -I scripts/cut-mp3.py info <arquivo.mp3>
  python -I scripts/cut-mp3.py cut <original.mp3> <saida.mp3> <inicio_s> <fim_s>

O corte cai no quadro mais próximo (~26 ms): use o "inicio_real" impresso para
calcular o `loop` em portfolio.ts (loop = ponto no original - inicio_real)."""
import sys
BR = {1: [0,32,40,48,56,64,80,96,112,128,160,192,224,256,320], 2: [0,8,16,24,32,40,48,56,64,80,96,112,128,144,160]}
SR = {3: [44100,48000,32000], 2: [22050,24000,16000], 0: [11025,12000,8000]}
def frames(d):
    i = 0
    if d[:3] == b'ID3':
        i = 10 + ((d[6]&127)<<21 | (d[7]&127)<<14 | (d[8]&127)<<7 | (d[9]&127))
    out = []
    while i + 4 <= len(d):
        h = int.from_bytes(d[i:i+4], 'big')
        if (h >> 21) & 0x7FF != 0x7FF: i += 1; continue
        ver = (h >> 19) & 3; layer = (h >> 17) & 3; bri = (h >> 12) & 15; sri = (h >> 10) & 3; pad = (h >> 9) & 1
        if ver == 1 or layer != 1 or bri in (0, 15) or sri == 3: i += 1; continue
        sr = SR[ver][sri]; br = BR[1 if ver == 3 else 2][bri] * 1000
        n = (144 if ver == 3 else 72) * br // sr + pad
        spf = 1152 if ver == 3 else 576
        ch = 1 if ((h >> 6) & 3) == 3 else 2
        out.append((i, n, sr, spf, br, ch)); i += n
    return out
d = open(sys.argv[2], 'rb').read(); fs = frames(d)
sr, spf, ch = fs[1][2], fs[1][3], fs[1][5]
if sys.argv[1] == 'info':
    brs = {f[4] for f in fs}
    print(f'quadros={len(fs)} sr={sr} canais={ch} duracao={len(fs)*spf/sr:.3f}s bitrates={sorted(brs)}')
else:
    a, b = float(sys.argv[4]), float(sys.argv[5]); fd = spf / sr
    i0, i1 = int(a / fd), int(b / fd) + 1
    sel = fs[i0:i1]
    open(sys.argv[3], 'wb').write(b''.join(d[o:o+n] for o, n, *_ in sel))
    print(f'inicio_real={i0*fd:.6f}s quadros={len(sel)} duracao={len(sel)*fd:.6f}s')
