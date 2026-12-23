# Turns the finished renders into the site's pictures. web.py <renders folder> <img folder>
import sys, json, os, colorsys
import numpy as np
from PIL import Image, ImageFilter
O, D = sys.argv[1], sys.argv[2]
rd = lambda f: Image.open(os.path.join(O, f))
def glass_and_lights():
    L = {}
    for k, f, bb, tr in (('p', 'F_phone.png', (0, .30, .33, .70), (0, .20, .46, .72)), ('d', 'F_desktop.png', (.39, .20, .64, .68), (.52, .22, .72, .74))):
        im = rd(f).convert('RGB'); W, H = im.size; im.save(f'{D}/room-{k}.webp', quality=84, method=6)
        a = np.asarray(im).astype(np.float32); R, G, B = a[..., 0], a[..., 1], a[..., 2]
        m = (B > R * 1.22) & (B > 60) & (B > G * 1.02); Y, X = np.mgrid[0:H, 0:W]; m &= (X >= bb[0] * W) & (X <= bb[2] * W) & (Y >= bb[1] * H) & (Y <= bb[3] * H)
        g = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(1))
        z = Image.new('RGBA', (W, H), (255, 255, 255, 0)); z.putalpha(g); z.resize((W * 5 // 8, H * 5 // 8), Image.LANCZOS).save(f'{D}/glass-{k}.webp', quality=70, method=6)
        lum = a.min(2); mx = np.asarray(Image.fromarray(lum.astype('uint8')).filter(ImageFilter.MaxFilter(9))).astype(np.float32)
        p = (lum == mx) & (lum > 170) & (R > B * 1.02) & (X >= tr[0] * W) & (X <= tr[2] * W) & (Y >= tr[1] * H) & (Y <= tr[3] * H); ys, xs = np.nonzero(p)
        rg = np.random.default_rng(4); pick = rg.permutation(len(xs)); out = []; used = set()
        for i in pick:
            c = (xs[i] // 14, ys[i] // 14)
            if c in used: continue
            used.add(c); out.append([round(float(xs[i]) / W, 4), round(float(ys[i]) / H, 4), round(float(rg.uniform(.6, 1.3)), 2)])
            if len(out) >= 170: break
        L[k] = out; print(k, W, H, 'glass', round(m.mean(), 3), 'lights', len(out))
    json.dump(L, open(f'{D}/lights.json', 'w'), separators=(',', ':'))
    rd('F_floor.png').convert('RGB').save(f'{D}/floor.webp', quality=80, method=6)
def paper(rgb, m, n):
    if n == 0: return rgb
    v = rgb.max(2, keepdims=True); hi = rgb.min(2, keepdims=True); c = np.array([None, (.16, .46, .35), (1.30, 1.04, .70), (.19, .33, .66)][n], np.float32)
    k = {1: .95, 2: 1.12, 3: 1.05}[n]; new = np.clip(v * k * c + hi * (.45 if n == 2 else .75), 0, 1)
    return rgb * (1 - m) + new * m
def gifts():
    f = lambda im: np.asarray(im).astype(np.float32) / 255
    shut, opn, lid = f(rd('F_gift.png').convert('RGB')), f(rd('F_open2.png').convert('RGB')), f(rd('F_lid.png').convert('RGBA'))
    mg, mo = f(rd('M_gift.png').convert('RGBA'))[..., 3:], f(rd('M_open.png').convert('RGBA'))[..., 3:]
    ml = np.clip((.52 - lid[..., 1:2] / np.maximum(lid[..., :1], 1e-3)) / .12, 0, 1)
    for n in range(4):
        s = lambda a, name, q: Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).save(f'{D}/{name}-{n}.webp', quality=q, method=6)
        s(paper(shut, mg, n), 'gift', 84); s(paper(opn, mo, n), 'open', 84); s(np.concatenate([paper(lid[..., :3], ml, n), lid[..., 3:]], -1), 'lid', 84)
if __name__ == '__main__':
    glass_and_lights()
    if os.path.exists(os.path.join(O, 'M_open.png')): gifts()
