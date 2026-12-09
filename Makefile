export LC_ALL=C

VERSION = 1.0.0
BASE_PACKAGE = com.workbuddy.kurocatglobal

# Relaxin = roothide jailbreak. Build natively with roothide/theos so that
# vendor/mod/roothide applies the empty install prefix + arm64e layout.
THEOS_PACKAGE_SCHEME = roothide
ARCHS = arm64 arm64e
# SpringBoard is a private class; silence Logos' "unknown class" warnings so
# theos' default -Werror does not abort the build.
GO_EASY_ON_ME = 1

# NOTE: THEOS_PROJECT_DIR is defined by common.mk, so the asset blob must be
# generated AFTER that include. Do not move these lines above it.
include $(THEOS)/makefiles/common.mk

# --- generate the embedded asset blob (after common.mk defines paths) ---
KAT_BLOB = $(THEOS_PROJECT_DIR)/asset_blob/kcat.bin
$(shell mkdir -p $(THEOS_PROJECT_DIR)/asset_blob)
$(shell python3 $(THEOS_PROJECT_DIR)/scripts/pack_assets.py $(THEOS_PROJECT_DIR)/KuroAssets $(KAT_BLOB) >&2)

TWEAK_NAME = KuroCatGlobal
KuroCatGlobal_FILES = Tweak/Tweak.xm
KuroCatGlobal_FRAMEWORKS = UIKit WebKit
KuroCatGlobal_CFLAGS = -fobjc-arc

# Embed 4.4M web assets into __DATA,__kcat: the deb carries no external files.
KuroCatGlobal_LDFLAGS += -Wl,-sectcreate,__DATA,__kcat,$(KAT_BLOB)

# roothide: substrate lives in the jailbreak bootstrap (ElleKit). The dylib is
# loaded from DynamicLibraries, so @rpath must resolve through .jbroot.
KuroCatGlobal_LDFLAGS += -Wl,-rpath,@loader_path/.jbroot/Library/Frameworks
KuroCatGlobal_LDFLAGS += -Wl,-rpath,@loader_path/.jbroot/usr/lib

include $(THEOS_MAKE_PATH)/tweak.mk

after-install::
	install.exec "killall -9 SpringBoard || true"

before-package::
	@sed -i '' 's/^Version: .*/Version: $(VERSION)/' "$(THEOS_STAGING_DIR)/DEBIAN/control" 2>/dev/null || true
	@# roothide package name must be self-consistent with the repo variant
	@sed -i '' 's/^Package: .*/Package: $(BASE_PACKAGE).roothide/' "$(THEOS_STAGING_DIR)/DEBIAN/control" 2>/dev/null || true
