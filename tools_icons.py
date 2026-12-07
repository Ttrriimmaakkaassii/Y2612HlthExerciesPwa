import zlib, struct, math

def png(path, w, h, px):
    raw = b''.join(b'\x00' + bytes(v for x in range(w) for v in px[y*w*4+4*x: y*w*4+4*x+4]) for y in range(h))
    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    data = (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))
    open(path, 'wb').write(data)

def make(size, pad):
    W = H = size
    px = [0] * (W*H*4)
    def blend(x, y, col, a=1.0):
        if 0 <= x < W and 0 <= y < H:
            i = (y*W + x)*4
            for k in range(3):
                px[i+k] = int(px[i+k]*(1-a) + col[k]*a)
            px[i+3] = 255
    def rrect(x0, y0, x1, y1, r, col):
        for y in range(int(y0), int(y1)):
            for x in range(int(x0), int(x1)):
                dx = min(max(x0+r-x, 0, x-(x1-r)), 0) if x < x0+r or x > x1-r else 0
                dy = min(max(y0+r-y, 0, y-(y1-r)), 0) if y < y0+r or y > y1-r else 0
                if dx*dx + dy*dy <= r*r:
                    blend(x, y, col)
    def circle(cx, cy, r, col, a=1.0):
        for y in range(int(cy-r), int(cy+r)+1):
            for x in range(int(cx-r), int(cx+r)+1):
                if (x-cx)**2 + (y-cy)**2 <= r*r:
                    blend(x, y, col, a)
    def capsule(x0, y0, x1, y1, r, col):
        steps = int(math.hypot(x1-x0, y1-y0)) + 1
        for s in range(steps+1):
            t = s/steps
            circle(x0+(x1-x0)*t, y0+(y1-y0)*t, r, col)

    scale = size/512.0
    S = lambda v: v*scale
    bg = (11, 18, 32); body = (176, 106, 96); hi = (217, 59, 47)
    org = (232, 137, 43); blu = (47, 134, 216); bone = (233, 226, 205)

    inset = pad*size
    rrect(inset, inset, W-inset, H-inset, S(96), bg)
    # subtle glow behind the figure
    circle(S(256), S(250), S(170), (24, 36, 55))

    cx = 256
    # head + neck
    circle(S(cx), S(116), S(34), body)
    capsule(S(cx), S(146), S(cx), S(170), S(15), body)
    # torso
    capsule(S(cx), S(206), S(cx), S(300), S(58), body)
    # arms
    for s in (-1, 1):
        capsule(S(cx+s*74), S(196), S(cx+s*104), S(272), S(19), body)
        capsule(S(cx+s*104), S(272), S(cx+s*112), S(330), S(15), body)
    # legs
    for s in (-1, 1):
        capsule(S(cx+s*29), S(322), S(cx+s*38), S(430), S(27), body)
        capsule(S(cx+s*38), S(430), S(cx+s*40), S(482), S(19), body)
    # red prime muscles: chest, quads
    circle(S(cx-26), S(226), S(26), hi); circle(S(cx+26), S(226), S(26), hi)
    capsule(S(cx-29), S(346), S(cx-33), S(414), S(17), hi)
    capsule(S(cx+29), S(346), S(cx+33), S(414), S(17), hi)
    # orange helpers on the arms
    capsule(S(cx-86), S(214), S(cx-104), S(262), S(9), org)
    capsule(S(cx+86), S(214), S(cx+104), S(262), S(9), org)
    # blue stabiliser core band
    capsule(S(cx), S(250), S(cx), S(300), S(13), blu)
    # spine + ribs hint
    capsule(S(cx), S(196), S(cx), S(300), S(2.4), bone, )
    for y in (224, 244, 264):
        capsule(S(cx-30), S(y), S(cx+30), S(y), S(1.8), bone)
    # pelvis line
    capsule(S(cx-34), S(312), S(cx+34), S(312), S(2.2), bone)
    return px

if __name__ == '__main__':
    import sys
    png('icons/icon-192.png', 192, 192, make(192, 0.02))
    png('icons/icon-512.png', 512, 512, make(512, 0.02))
    png('icons/icon-maskable-512.png', 512, 512, make(512, 0.12))
    print('icons written')
