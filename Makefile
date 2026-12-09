export LC_ALL=C

VERSION = 1.0.0
BASE_PACKAGE = com.workbuddy.kurocatglobal

# Relaxin = roothide jailbreak. Build natively with roothide/theos so that
# vendor/mod/roothide applies the empty install prefix + arm64e layout.
THEOS_PACKAGE_SCHEME = roothide
ARCHS = arm64 arm64e
# Pin SDK/deployment target explicitly; the SDK comes from $(THEOS)/sdks.
TARGET = iphone:clang:16.5:15.0
# SpringBoard is a private class; silence Logos' "unknown class" warnings so
# theos' default -Werror does not abort the build.
GO_EASY_ON_ME = 1

include $(THEOS)/makefiles/common.mk

# --- embedded asset blob -----------------------------------------------------
# scripts/pack_assets.py must have produced this before make runs. Generating
# it from $(shell ...) inside make swallowed failures and produced an empty
# packages/ dir, so the workflow (and build.sh) run the packer as its own step.
KAT_BLOB = $(THEOS_PROJECT_DIR)/asset_blob/kcat.bin
$(if $(wildcard $(KAT_BLOB)),,$(error $(KAT_BLOB) missing - run: python3 scripts/pack_assets.py KuroAssets asset_blob/kcat.bin))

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
