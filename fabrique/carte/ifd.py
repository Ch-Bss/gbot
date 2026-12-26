import struct, subprocess, sys, numpy as np
U = 'https://raw.githubusercontent.com/nvkelso/natural-earth-raster/master/'
def prend(ch, a, b):
    return subprocess.run(['curl', '-s', '-m', '200', '-r', f'{a}-{b}', U + ch], capture_output=True).stdout
def lire(ch, bandes, r0, r1, c0, c1):
    h = prend(ch, 0, 15); off = struct.unpack('<I', h[4:8])[0]; d = prend(ch, off, off + 600); n = struct.unpack('<H', d[:2])[0]; T = {}
    for i in range(n):
        t, ty, c, v = struct.unpack('<HHII', d[2 + 12 * i:14 + 12 * i]); T[t] = (ty, c, v if ty != 3 or c > 1 else v & 0xffff)
    W, H, comp, so, rps = T[256][2], T[257][2], T[259][2], T[273], T[278][2]
    print(ch, W, H, 'compression', comp, 'strips', so, 'rps', rps, 'planar', T.get(284), 'spp', T.get(277))
    if so[1] == 1: base = so[2]; offs = lambda r: base + r * W * bandes
    else:
        k = prend(ch, so[2], so[2] + 4 * so[1] - 1); O = struct.unpack('<%dI' % so[1], k); offs = lambda r: O[r // rps] + (r % rps) * W * bandes
    a, b = offs(r0), offs(r1); raw = prend(ch, a, b - 1); print('lu', len(raw), 'attendu', b - a)
    x = np.frombuffer(raw, np.uint8)[:(r1 - r0) * W * bandes].reshape(r1 - r0, W, bandes); return x[:, c0:c1]
if __name__ == '__main__':
    from PIL import Image
    # fenêtre : 12,5° O à 3,5° E ; 61,2° N à 48,8° N ; une minute d'arc par point
    r0, r1, c0, c1 = int((90 - 61.2) * 60), int((90 - 48.8) * 60), int((180 - 12.5) * 60), int((180 + 3.5) * 60)
    s = lire('10m_rasters/SR_HR/SR_HR.tif', 1, r0, r1, c0, c1); np.save('sr.npy', s[:, :, 0]); print(s.shape, s.min(), s.max(), s.mean())
    y = lire('10m_rasters/HYP_HR_SR/HYP_HR_SR.tif', 3, r0, r1, c0, c1); np.save('hyp.npy', y); print(y.shape)
    a = Image.fromarray(s[:, :, 0]).convert('RGB'); b = Image.fromarray(y); o = Image.new('RGB', (a.width * 2 + 10, a.height), 'white'); o.paste(a, (0, 0)); o.paste(b, (a.width + 10, 0)); o = o.resize((o.width // 2 * 1, o.height * 1), Image.LANCZOS); o.save('sr.png'); print(o.size)
