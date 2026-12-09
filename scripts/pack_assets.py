#!/usr/bin/env python3
"""Pack the KuroCat web assets directory into a single binary blob.

Blob format (all integers are little-endian uint32):
  [magic 'KCAT'][count]
  for each file:
      [path_len][path bytes utf-8][data_len][data bytes]

The blob is linked into the dylib as a Mach-O section (__DATA,__kcat)
so the tweak is fully self-contained when injected by TrollFools
(which injects only the dylib, not sibling resource files).
"""
import os
import struct
import sys


def main():
    if len(sys.argv) != 3:
        print(f"usage: {sys.argv[0]} <assets_dir> <output_blob>", file=sys.stderr)
        sys.exit(2)

    assets_dir = sys.argv[1]
    out_path = sys.argv[2]

    out_dir = os.path.dirname(os.path.abspath(out_path))
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)

    entries = []
    for root, _dirs, files in os.walk(assets_dir):
        for name in sorted(files):
            full = os.path.join(root, name)
            rel = os.path.relpath(full, assets_dir).replace(os.sep, "/")
            with open(full, "rb") as fh:
                data = fh.read()
            entries.append((rel, data))

    # deterministic order
    entries.sort(key=lambda e: e[0])

    with open(out_path, "wb") as out:
        out.write(b"KCAT")
        out.write(struct.pack("<I", len(entries)))
        for rel, data in entries:
            rb = rel.encode("utf-8")
            out.write(struct.pack("<I", len(rb)))
            out.write(rb)
            out.write(struct.pack("<I", len(data)))
            out.write(data)

    total = sum(len(d) for _, d in entries)
    print(f"packed {len(entries)} files ({total} bytes) -> {out_path}")


if __name__ == "__main__":
    main()
