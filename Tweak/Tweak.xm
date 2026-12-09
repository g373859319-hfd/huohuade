//
//  KuroCatGlobal — SpringBoard tweak: a floating KuroCat on top of every app.
//
//  Target: com.apple.springboard (Relaxin / roothide, iOS 15+)
//  Creates a high-level UIWindow in SpringBoard so the cat stays visible on
//  the Home Screen and inside every app. Web assets are embedded into the
//  dylib's __DATA,__kcat section and extracted to disk at runtime.
//
//  Safety rules baked in (see packaging notes):
//   - %group + single gated %ctor (no unconditional _logosLocalInit)
//   - heavy work deferred to applicationDidFinishLaunching + dispatch_after
//   - CydiaSubstrate weak-linked; all hooks are classic MSHookMessageEx
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <QuartzCore/QuartzCore.h>
#import <mach-o/getsect.h>
#import <mach-o/dyld.h>
#import <dlfcn.h>

#define KLOG(fmt, ...) NSLog(@"[KuroCatGlobal] " fmt, ##__VA_ARGS__)

#pragma mark - Embedded assets

static NSData *KuroEmbeddedBlob(void) {
    // .xm is compiled as Objective-C++, so every pointer conversion must be
    // explicit: getsectiondata() returns uint8_t*, and the iOS SDK only ships
    // the mach_header_64 overload.
    unsigned long size = 0;
    uint8_t *start = NULL;
    Dl_info info;
    if (dladdr((void *)KuroEmbeddedBlob, &info) && info.dli_fbase != NULL) {
        const struct mach_header_64 *mh = (const struct mach_header_64 *)info.dli_fbase;
        start = getsectiondata(mh, "__DATA", "__kcat", &size);
    }
    if (start == NULL || size == 0) {
        KLOG(@"ERROR: __DATA,__kcat section not found");
        return nil;
    }
    return [NSData dataWithBytes:(const void *)start length:(NSUInteger)size];
}

static NSString *KuroAssetsRoot(void) {
    // SpringBoard's container: /var/mobile/Library/Caches/kurocat_global
    NSString *home = NSHomeDirectory();
    return [home stringByAppendingPathComponent:@"Library/Caches/kurocat_global"];
}

static BOOL KuroExtractAssetsIfNeeded(void) {
    NSFileManager *fm = [NSFileManager defaultManager];
    NSString *root = KuroAssetsRoot();
    NSString *marker = [root stringByAppendingPathComponent:@".extracted"];

    NSData *blob = KuroEmbeddedBlob();
    if (!blob) return NO;

    BOOL need = ![fm fileExistsAtPath:marker];
    if (!need) {
        NSDictionary *attrs = [fm attributesOfItemAtPath:marker error:nil];
        NSNumber *saved = attrs[NSFileSize];
        need = (saved == nil || saved.unsignedLongLongValue != blob.length);
    }
    if (!need) return YES;

    [fm removeItemAtPath:root error:nil];
    [fm createDirectoryAtPath:root withIntermediateDirectories:YES attributes:nil error:nil];

    const uint8_t *p = (const uint8_t *)blob.bytes;
    const uint8_t *end = p + blob.length;
    if (end - p < 8 || memcmp(p, "KCAT", 4) != 0) return NO;
    p += 4;
    uint32_t count = 0;
    memcpy(&count, p, 4); p += 4;

    uint32_t written = 0;
    for (uint32_t i = 0; i < count; i++) {
        if (end - p < 4) return NO;
        uint32_t pathLen = 0; memcpy(&pathLen, p, 4); p += 4;
        if (end - p < pathLen) return NO;
        NSString *rel = [[NSString alloc] initWithBytes:p length:pathLen encoding:NSUTF8StringEncoding];
        p += pathLen;
        if (!rel) continue;
        if (end - p < 4) return NO;
        uint32_t dataLen = 0; memcpy(&dataLen, p, 4); p += 4;
        if (end - p < dataLen) return NO;
        NSData *data = [NSData dataWithBytes:p length:dataLen];
        p += dataLen;

        NSString *full = [root stringByAppendingPathComponent:rel];
        [fm createDirectoryAtPath:[full stringByDeletingLastPathComponent]
               withIntermediateDirectories:YES attributes:nil error:nil];
        if ([data writeToFile:full atomically:YES]) written++;
    }
    [[NSString stringWithFormat:@"%lu", (unsigned long)blob.length]
        writeToFile:marker atomically:YES encoding:NSUTF8StringEncoding error:nil];
    KLOG(@"extracted %u/%u assets", written, count);
    return written == count;
}

#pragma mark - kurocat:// scheme

@interface KuroSchemeHandler : NSObject <WKURLSchemeHandler>
@end
@implementation KuroSchemeHandler
- (NSString *)mimeForPath:(NSString *)path {
    NSString *ext = path.pathExtension.lowercaseString;
    NSDictionary *m = @{
        @"html":@"text/html; charset=utf-8", @"js":@"application/javascript; charset=utf-8",
        @"css":@"text/css; charset=utf-8", @"json":@"application/json; charset=utf-8",
        @"webp":@"image/webp", @"png":@"image/png", @"jpg":@"image/jpeg", @"jpeg":@"image/jpeg",
        @"gif":@"image/gif", @"mp3":@"audio/mpeg", @"wav":@"audio/wav",
        @"glb":@"model/gltf-binary", @"svg":@"image/svg+xml",
        @"woff":@"font/woff", @"woff2":@"font/woff2",
    };
    return m[ext] ?: @"application/octet-stream";
}
- (void)webView:(WKWebView *)webView startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURL *url = task.request.URL;
    NSString *path = url.path ?: @"/";
    if ([path isEqualToString:@"/"] || path.length == 0) path = @"/android-web.html";
    NSString *rel = [path hasPrefix:@"/"] ? [path substringFromIndex:1] : path;
    NSString *full = [KuroAssetsRoot() stringByAppendingPathComponent:rel];
    NSData *data = [NSData dataWithContentsOfFile:full];
    NSInteger status = data ? 200 : 404;
    if (!data) data = [@"not found" dataUsingEncoding:NSUTF8StringEncoding];
    NSHTTPURLResponse *resp = [[NSHTTPURLResponse alloc] initWithURL:url statusCode:status
        HTTPVersion:@"HTTP/1.1" headerFields:@{
            @"Content-Type":[self mimeForPath:full],
            @"Content-Length":@(data.length).stringValue,
            @"Cache-Control":@"no-store",
            @"Access-Control-Allow-Origin":@"*",
        }];
    [task didReceiveResponse:resp];
    [task didReceiveData:data];
    [task didFinish];
}
- (void)webView:(WKWebView *)webView stopURLSchemeTask:(id<WKURLSchemeTask>)task {}
@end

#pragma mark - Passthrough window (only the cat card intercepts touches)

@interface KuroPassthroughWindow : UIWindow
@property (nonatomic, weak) UIView *catCard;
@end
@implementation KuroPassthroughWindow
- (UIView *)hitTest:(CGPoint)point withEvent:(UIEvent *)event {
    UIView *hit = [super hitTest:point withEvent:event];
    if (!self.catCard) return nil;
    CGPoint p = [self convertPoint:point toView:self.catCard];
    if (CGRectContainsPoint(self.catCard.bounds, p)) return hit;
    return nil; // let touches fall through to the app underneath
}
@end

#pragma mark - Floating controller

@interface KuroGlobalController : NSObject <WKScriptMessageHandler>
@property (nonatomic, strong) KuroPassthroughWindow *window;
@property (nonatomic, strong) WKWebView *webView;
@property (nonatomic, strong) UIView *catCard;
@property (nonatomic, strong) UILabel *status;
// Declared here because %ctor calls -show from outside this @implementation.
- (void)show;
- (void)hide;
@end

@implementation KuroGlobalController

+ (instancetype)shared {
    static KuroGlobalController *inst = nil;
    static dispatch_once_t once;
    dispatch_once(&once, ^{ inst = [[self alloc] init]; });
    return inst;
}

- (void)buildIfNeeded {
    if (self.window) return;

    CGRect sc = [UIScreen mainScreen].bounds;
    CGFloat w = 190.0, h = 250.0;
    CGRect cardFrame = CGRectMake(CGRectGetWidth(sc) - w - 12, 90, w, h);

    KuroPassthroughWindow *win = [[KuroPassthroughWindow alloc] initWithFrame:sc];
    win.windowLevel = UIWindowLevelAlert + 2; // above every app
    win.backgroundColor = [UIColor clearColor];
    win.hidden = YES;

    UIView *card = [[UIView alloc] initWithFrame:cardFrame];
    card.backgroundColor = [UIColor colorWithWhite:0.05 alpha:0.5];
    card.layer.cornerRadius = 12;
    card.layer.masksToBounds = YES;
    card.layer.borderColor = [UIColor colorWithRed:0.83 green:0.94 blue:0.27 alpha:0.55].CGColor;
    card.layer.borderWidth = 1.0;
    [win addSubview:card];
    self.catCard = card;
    win.catCard = card;

    UIView *bar = [[UIView alloc] initWithFrame:CGRectMake(0, 0, w, 26)];
    bar.backgroundColor = [UIColor colorWithWhite:0.1 alpha:0.85];
    [card addSubview:bar];
    UIPanGestureRecognizer *pan = [[UIPanGestureRecognizer alloc] initWithTarget:self action:@selector(onPan:)];
    [bar addGestureRecognizer:pan];

    UIButton *close = [UIButton buttonWithType:UIButtonTypeSystem];
    close.frame = CGRectMake(w - 28, 2, 24, 22);
    [close setTitle:@"✕" forState:UIControlStateNormal];
    [close setTitleColor:[UIColor whiteColor] forState:UIControlStateNormal];
    close.titleLabel.font = [UIFont systemFontOfSize:14 weight:UIFontWeightBold];
    [close addTarget:self action:@selector(hide) forControlEvents:UIControlEventTouchUpInside];
    [bar addSubview:close];

    WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];
    [cfg setURLSchemeHandler:[[KuroSchemeHandler alloc] init] forURLScheme:@"kurocat"];
    cfg.mediaTypesRequiringUserActionForPlayback = WKAudiovisualMediaTypeNone;
    cfg.allowsInlineMediaPlayback = YES;
    NSString *stub = @"window.KuroAndroidHost={"
        "onTreatEnded:function(){},onTreatEndedWithSession:function(){},onTreatSyncActive:function(){},"
        "onFishingStateChanged:function(){},onKnittingStateChanged:function(){},"
        "onSantaBubbleVisible:function(){},onMemoryTrimHint:function(){},"
        "getFishingStateJson:function(){return '{}';},getKnittingStateJson:function(){return '{}';}};";
    [cfg.userContentController addUserScript:[[WKUserScript alloc] initWithSource:stub
        injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
    [cfg.userContentController addScriptMessageHandler:self name:@"kuroHost"];

    WKWebView *web = [[WKWebView alloc] initWithFrame:CGRectMake(0, 26, w, h - 26) configuration:cfg];
    web.opaque = NO;
    web.backgroundColor = [UIColor clearColor];
    web.scrollView.scrollEnabled = NO;
    web.scrollView.bounces = NO;
    web.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    [card addSubview:web];
    self.webView = web;

    UITapGestureRecognizer *tap = [[UITapGestureRecognizer alloc] initWithTarget:self action:@selector(onTap:)];
    [web addGestureRecognizer:tap];

    self.window = win;
    [web loadRequest:[NSURLRequest requestWithURL:[NSURL URLWithString:@"kurocat://local/android-web.html"]]];
    [self pollBridge:0];
}

- (void)pollBridge:(NSInteger)attempt {
    __weak typeof(self) ws = self;
    [self.webView evaluateJavaScript:@"typeof window.KuroAndroid!=='undefined'" completionHandler:^(id r, NSError *e) {
        if ([r isKindOfClass:[NSNumber class]] && [r boolValue]) {
            [ws applySettings];
        } else if (attempt < 50) {
            dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(0.12*NSEC_PER_SEC)),
                           dispatch_get_main_queue(), ^{ [ws pollBridge:attempt+1]; });
        }
    }];
}

- (void)applySettings {
    NSDictionary *s = @{
        @"hostRole":@"preview", @"catBreed":@"black", @"renderMode":@"2d",
        @"language":@"zh-CN", @"resolvedLocale":@"zh-CN",
        @"soundEnabled":@NO, @"typingSoundEnabled":@NO, @"audioMuted":@YES,
        @"opacity":@1, @"keyboardLayout":@"65", @"showKeyBubbles":@YES, @"countTypingKeys":@YES,
    };
    NSData *jd = [NSJSONSerialization dataWithJSONObject:s options:0 error:nil];
    NSString *json = [[NSString alloc] initWithData:jd encoding:NSUTF8StringEncoding];
    NSString *esc = [[json stringByReplacingOccurrencesOfString:@"\\" withString:@"\\\\"]
                              stringByReplacingOccurrencesOfString:@"\"" withString:@"\\\""];
    [self.webView evaluateJavaScript:[NSString stringWithFormat:@"window.KuroAndroid.setSettings(\"%@\");", esc]
                   completionHandler:nil];
}

- (void)onPan:(UIPanGestureRecognizer *)g {
    CGPoint t = [g translationInView:self.window];
    CGRect f = self.catCard.frame;
    f.origin.x += t.x; f.origin.y += t.y;
    CGRect sc = self.window.bounds;
    f.origin.x = MAX(0, MIN(f.origin.x, CGRectGetWidth(sc)-CGRectGetWidth(f)));
    f.origin.y = MAX(20, MIN(f.origin.y, CGRectGetHeight(sc)-CGRectGetHeight(f)));
    self.catCard.frame = f;
    [g setTranslation:CGPointZero inView:self.window];
}

- (void)onTap:(UITapGestureRecognizer *)g {
    CGPoint p = [g locationInView:self.webView];
    CGFloat nx = p.x / self.webView.bounds.size.width;
    CGFloat ny = p.y / self.webView.bounds.size.height;
    [self.webView evaluateJavaScript:[NSString stringWithFormat:
        @"window.KuroAndroid&&window.KuroAndroid.tapAt(%.3f,%.3f);", nx, ny] completionHandler:nil];
}

- (void)show {
    [self buildIfNeeded];
    self.window.hidden = NO;
}
- (void)hide {
    self.window.hidden = YES;
}
- (void)userContentController:(WKUserContentController *)uc didReceiveScriptMessage:(WKScriptMessage *)m {}
@end

#pragma mark - Hook (gated group)

%group KuroHooks
%hook SpringBoard
- (void)applicationDidFinishLaunching:(id)application {
    %orig;
    // Never do file I/O inside the launch callout: extract + build the window
    // 2s later on the main queue so SpringBoard finishes launching first.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(2.0*NSEC_PER_SEC)),
                   dispatch_get_main_queue(), ^{
        if (!KuroExtractAssetsIfNeeded()) {
            KLOG(@"asset extraction failed");
            return;
        }
        [[KuroGlobalController shared] show];
        KLOG(@"floating cat shown");
    });
}
%end
%end

%ctor {
    // Only install in SpringBoard; never touch other processes.
    NSString *bid = [NSBundle mainBundle].bundleIdentifier ?: @"";
    if (![bid isEqualToString:@"com.apple.springboard"]) return;

    // CydiaSubstrate must be present (ElleKit on Relaxin provides it).
    if (dlsym(RTLD_DEFAULT, "MSHookMessageEx") != NULL) {
        %init(KuroHooks);
        KLOG(@"hooks installed in SpringBoard");
    } else {
        KLOG(@"CydiaSubstrate absent; relying on fallback timer");
    }

    // Fallback: some SpringBoard builds don't call the delegate method we hook,
    // so also try to show after the UI has settled. All heavy work (asset
    // extraction, window creation) is deferred out of the dyld init window.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(3.0*NSEC_PER_SEC)),
                   dispatch_get_main_queue(), ^{
        if (KuroExtractAssetsIfNeeded()) {
            [[KuroGlobalController shared] show];
            KLOG(@"fallback show");
        }
    });
}
