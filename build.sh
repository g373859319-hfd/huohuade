#!/usr/bin/env bash
# Local build of KuroCatGlobal for Relaxin (roothide). Requires macOS + Theos.
set -euo pipefail
cd "$(dirname "$0")"

export LC_ALL=C

if [ -z "${THEOS:-}" ]; then
  echo "ERROR: set THEOS to your theos path (e.g. export THEOS=~/theos-roothide)"; exit 1
fi
if [ ! -x "$THEOS/bin/make_package" ] && [ ! -d "$THEOS/makefiles" ]; then
  echo "ERROR: THEOS=$THEOS does not look like a theos install"; exit 1
fi
export PATH="$THEOS/bin:$PATH"

echo "==> packing assets"
python3 scripts/pack_assets.py KuroAssets .theos/kcat.bin 2>/dev/null || {
  mkdir -p .theos && python3 scripts/pack_assets.py KuroAssets .theos/kcat.bin
}

echo "==> building roothide deb (arm64e)"
make clean
make package THEOS_PACKAGE_SCHEME=roothide

echo "==> result"
ls -lh packages/*.deb
echo "Install with Sileo (roothide variant), then respring."
