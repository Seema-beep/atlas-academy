"""Generate a crisp multi-color Windows .ico file (PNG-in-ICO) for Atlas Academy."""
import math
import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parent / "web" / "atlas.ico"


def make_png(size: int = 128) -> bytes:
    rows = []
    cx = cy = (size - 1) / 2.0
    r_pad = size * 0.04
    corner = size * 0.24
    globe_r = size * 0.28
    globe_cy = size * 0.46
    for y in range(size):
        row = bytearray([0])  # filter type 0
        for x in range(size):
            # Rounded square signed distance
            dx = max(abs(x - cx) - (size / 2 - r_pad - corner), 0.0)
            dy = max(abs(y - cy) - (size / 2 - r_pad - corner), 0.0)
            dist = math.hypot(dx, dy) - corner
            if dist > 0.7:
                row.extend((0, 0, 0, 0))
                continue
            alpha = 255 if dist < -0.5 else int(max(0, min(1, 0.7 - dist)) * 255)
            t = (x + y) / (2.0 * size)
            # Indigo (#6366f1) -> Violet (#8b5cf6) -> Cyan (#06b6d4)
            if t < 0.55:
                u = t / 0.55
                cr = 99 + (139 - 99) * u
                cg = 102 + (92 - 102) * u
                cb = 241 + (246 - 241) * u
            else:
                u = (t - 0.55) / 0.45
                cr = 139 + (6 - 139) * u
                cg = 92 + (182 - 92) * u
                cb = 246 + (212 - 246) * u

            # Subtle white globe ring + latitude + meridian
            gd = math.hypot(x - cx, y - globe_cy)
            on_ring = abs(gd - globe_r) < size * 0.025
            in_globe = gd < globe_r
            on_lat = in_globe and (
                abs(y - globe_cy) < size * 0.016
                or abs(y - (globe_cy - globe_r * 0.48)) < size * 0.014
                or abs(y - (globe_cy + globe_r * 0.48)) < size * 0.014
            )
            mx = (x - cx) / (globe_r * 0.48)
            my = (y - globe_cy) / globe_r
            on_mer = abs(math.hypot(mx, my) - 1.0) < 0.095 and in_globe

            # Little golden spark at top-right
            sd = math.hypot(x - size * 0.74, y - size * 0.22)
            # Open book wave at bottom
            bx = (x - cx) / (size * 0.28)
            book_y = size * 0.79 + (abs(bx) - 0.5) * size * 0.045
            on_book = abs(bx) < 0.92 and abs(y - book_y) < size * 0.024

            if sd < size * 0.046:
                cr, cg, cb = 253, 224, 71
            elif on_ring or on_book:
                cr, cg, cb = 255, 255, 255
            elif on_lat or on_mer:
                cr = cr * 0.25 + 255 * 0.75
                cg = cg * 0.25 + 255 * 0.75
                cb = cb * 0.25 + 255 * 0.75

            row.extend((int(cr), int(cg), int(cb), alpha))
        rows.append(bytes(row))

    raw = b"".join(rows)

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


def main() -> None:
    png = make_png(128)
    # ICO header (1 image, PNG-encoded)
    header = struct.pack("<HHH", 0, 1, 1)
    entry = struct.pack("<BBBBHHII", 128, 128, 0, 0, 1, 32, len(png), 6 + 16)
    OUT.write_bytes(header + entry + png)
    print(f"Created icon: {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
