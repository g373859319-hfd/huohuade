# KuroCat Global — 所有 App 之上的全局悬浮猫

把 [KuroCat](https://github.com/qianyiai/KuroCat) 做成注入 **SpringBoard** 的越狱插件。装好后，无论在主屏幕还是任意 App 里，右上角都浮着一只可拖动的小猫。这是你要的"全局效果"。

## 直接下载安装（已编译好）

iPhone Safari 打开：

```
https://github.com/g373859319-hfd/huohuade/releases/latest/download/KuroCatGlobal.roothide.deb
```

弹出下载后选 **用 Sileo 打开** → 安装 → 注销（respring）。装完右上角就有猫，按住顶部深色条可以拖，点 ✕ 收起。

> 前提：Sileo 里已装 **ElleKit**（Relaxin 自带）。没装 ElleKit 的话插件加载时会因为找不到 `libsubstrate.dylib` 而失败。

## 三个方案的区别（你现在拿到的是第 3 个）

| 方案 | 注入目标 | 效果 | 安装方式 |
|---|---|---|---|
| KuroCatApp | 无（独立 App） | 只在 App 内 | TrollStore |
| KuroCatTweak | 某个普通 App | 只在那一个 App 内 | TrollFools |
| **KuroCatGlobal（本工程）** | **SpringBoard** | **所有 App 之上** | **Sileo（roothide deb）** |

## 环境要求

- Relaxin（roothide 无根越狱，你已在用）
- Sileo 里已装 **ElleKit**（提供 CydiaSubstrate，hook 依赖它）+ **PreferenceLoader**
- iOS 15+ / A12+（Relaxin 支持范围）

## 一、编译 deb（二选一）

### 方式 A：GitHub Actions 云编译（推荐，无需 Mac）

1. 新建 GitHub 仓库，把本 `KuroCatGlobal` 目录内容推上去（含 `.github/`、`Tweak/`、`scripts/`、`KuroAssets/`、`Makefile`、`control`、`*.plist`）。
2. 仓库 → **Actions** → **Build KuroCat Global (roothide deb)** → 跑一次（push 也会自动触发）。
3. 跑完两种取法：
   - **Release 资产**（公开直链，iPhone 可直接下载）：`releases/tag/latest-build` 里的 `KuroCatGlobal.roothide.deb`
   - **Actions artifact**：`KuroCatGlobal-roothide-deb`，需登录 GitHub 才能下

编译失败时，工作流会把 `build.log` 的错误行自动发到该 commit 的评论里（GitHub 的 job log 匿名读不了，commit comment 是公开的）。

### 方式 B：Mac 本地编译

需要装好 theos 和 iOS SDK：

```bash
export THEOS=~/theos          # 或 ~/theos-roothide
chmod +x build.sh
THEOS_PACKAGE_SCHEME=roothide ./build.sh
```

产出在 `packages/`。

> **必须用 roothide 原生编译**（`THEOS_PACKAGE_SCHEME=roothide`、架构 `iphoneos-arm64e`）。千万别把 rootless 包标成 arm64e 靠 Patcher 转，那样插件不生效甚至重启异常。

## 二、安装

1. 把 deb 传到手机，用 **Sileo** 打开安装（roothide 变体）。
2. 装完 **respring**（插件 `after-install` 会自动 kill SpringBoard；没自动就手动：Relaxin → 高级选项 → 回光返照/注销）。
3. 桌面右上角出现小猫，点顶部栏可拖动，点 ✕ 关闭（本次注销内关闭，respring 后恢复）。

**移除**：Sileo 里卸载 `KuroCat Global`，respring。

## 三、功能与实现要点

- **全局浮窗**：SpringBoard 里建 `UIWindow`，`windowLevel = UIWindowLevelAlert + 2`，浮在所有 App 之上。
- **点击穿透**：自定义 `KuroPassthroughWindow`，`hitTest` 只在猫卡片矩形内接收触摸，其余区域穿透给下层 App——不会挡住你正常操作 App。
- **零外部资源**：4.4M Web 资源用 `ld -sectcreate` 编进 dylib 的 `__DATA,__kcat` 段，运行时解包到 `/var/mobile/Library/Caches/kurocat_global`。deb 里不依赖任何外部文件。
- **安全加载**：`%group` + 门控 `%ctor`（只注入 SpringBoard），重活推迟到 `applicationDidFinishLaunching` 后 2 秒，避免 SpringBoard 无限安全模式。
- **roothide rpath**：Makefile 手动补了两条 rpath，避免弱符号 CydiaSubstrate 解析成 NULL 导致启动崩溃。

## 四、已知风险（如实说明）

1. **SpringBoard 里跑 WKWebView 是本方案最大的不确定点**。SpringBoard 不是常规 App，WKWebView 需要 WebContent 进程。多数越狱机上可用，但个别环境可能：猫不显示 / 显示空白 / respring 后 SpringBoard 重启进安全模式。遇到这些，先看控制台日志 `grep KuroCatGlobal`。
2. **锁屏 / 控制中心可能也显示猫**：`windowLevel` 高于 `UIWindowLevelAlert`，这些系统界面可能盖不住。如果不想在锁屏显示，可把 `windowLevel` 调成 `UIWindowLevelStatusBar + 1`（会低于部分系统弹窗，但仍在普通 App 之上）。改 `Tweak.xm` 一行即可。
3. **音效默认关闭**：SpringBoard 里放音会和系统的通知音、媒体音抢 AudioSession，所以 `audioMuted: YES`。要开声音改 `applySettings` 里的 `soundEnabled/audioMuted`，但可能有冲突。
4. **App 内视频/游戏全屏**：极少数全屏 App 用自己的 window 盖过 `UIWindowLevelAlert`，猫会被盖住。
5. **未经真机验证**：本机是 Windows，无法编译 iOS tweak，deb 由云编译产出，首次安装需你实测。可能要根据你的 iOS 版本微调 hook 方法名或 windowLevel。

### 已离线校验的产物事实（v1.0.0）

| 项 | 结果 |
|---|---|
| deb 包名 / 版本 | `com.workbuddy.kurocatglobal.roothide` / `1.0.0` |
| 架构 | `iphoneos-arm64e`；dylib 含 arm64 + arm64e 双切（cpusub `0x80000002`） |
| 签名 | 两个切都含 `LC_CODE_SIGNATURE` |
| `__DATA,__kcat` | 4,265,295 字节，恰好解出 121 个文件，字节数对上 |
| 依赖 | `@loader_path/.jbroot/usr/lib/libsubstrate.dylib` |

## 五、出问题怎么排查

连上 NewTerm / SSH，看插件到底有没有加载：

```sh
# 1) dpkg 里是否装上了
dpkg -l | grep kurocat

# 2) 文件在不在（roothide 实际路径带 /var/jb 前缀）
ls -l /var/jb/Library/MobileSubstrate/DynamicLibraries/ | grep KuroCat

# 3) 实时日志（会在 SpringBoard 启动时打印 [KuroCatGlobal] 开头的行）
log stream --predicate 'eventMessage CONTAINS "KuroCatGlobal"' --level debug

# 4) 资源是否解包成功（应该是 121 个左右的文件 + .extracted 标记）
ls /var/mobile/Library/Caches/kurocat_global | head
cat /var/mobile/Library/Caches/kurocat_global/.extracted
```

日志里期望看到：`hooks installed in SpringBoard` → `extracted 121/121 assets` → `floating cat shown`。
哪一步断了就定位到哪一层。
- SpringBoard 反复重启（安全模式）→ 大概率 `%ctor` 门控或 rpath 问题，进安全模式卸载本插件。
- 猫显示但点不了 → 检查 `KuroPassthroughWindow hitTest`，确认 `catCard` 已赋值。
- 卡在"加载中" → Web 资源没解包成功，看 `KuroAssetsRoot()` 路径是否可写。

---

基于 KuroCat v5.2.2（MIT）移植，Web 资源版权归原作者 [qianyiai](https://github.com/qianyiai/KuroCat)。
