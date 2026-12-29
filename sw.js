/*
 * easy-cook Service Worker
 * 预缓存核心文件，断网/弱网也能打开；安装在主屏幕后可离线使用。
 * 发版时请同步更新 CACHE 版本号（npm run check 会核对 package.json 版本）。
 */
const VERSION = "3.0.0";
const CACHE = "easycook-v" + VERSION;
const CORE = [
  "./",
  "./index.html",
  "./data/recipes.js",
  "./data/art.js",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./404.html"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // 页面导航：网络优先，断网回退到缓存的首页
  // 只有应用外壳（scope 根 / index.html）才写入外壳缓存，避免 r/<id>/ 静态页把它覆盖掉
  if (req.mode === "navigate") {
    var scopePath = new URL("./", self.location.href).pathname;
    var isShell = url.pathname === scopePath || url.pathname === scopePath + "index.html";
    event.respondWith(
      fetch(req).then(function (res) {
        if (isShell) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put("./index.html", copy); });
        }
        return res;
      }).catch(function () {
        if (isShell) return caches.match("./index.html");
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match("./index.html");
        });
      })
    );
    return;
  }

  // 静态资源：缓存优先 + 后台更新
  event.respondWith(
    caches.match(req).then(function (hit) {
      var fetchPromise = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fetchPromise;
    })
  );
});
