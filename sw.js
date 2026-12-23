// Prioriza 오프라인(1205): 인터넷이 끊겨도 앱이 열리게. 할 일 기록은 원래 localStorage 라 이 파일은 "화면 파일"만 담는다.
// - 화면(주소 이동)·화면 조각(.txt): 먼저 인터넷, 안 되면 담아 둔 것 → 새 판은 늘 바로 보임
// - /_next/static·아이콘·로고·kit: 담아 둔 것 먼저(이름에 판 표시가 있어 바뀌면 새 이름)
// - 다른 주소(GA·광고 목록·글꼴 등)는 건드리지 않음
// 1206 새 버전 알림: CACHE 이름은 빌드 때 scripts/fix-export.mjs 가 판마다 바꿈 → 판마다 sw.js 가 달라져 브라우저가 새 판을 알아챔.
// 새 판은 바로 바꾸지 않고 기다림 → 화면 아래 띠 "지금 업데이트" 를 누르면 "skip" 메시지로 바꿈 [앱-원칙 3번, 기획부 1206].
const CACHE = "pz-my0mytcm";
const PAGES = ["/", "/hoje/", "/mais/", "/privacidade/"];
// 1222 [아이폰 실측]: 새 판으로 바뀐 뒤 앱 파일(js·css)이 안 담겨 인터넷이 끊기면 흰 화면 → 새 판을 받을 때 같이 담음.
// 목록은 빌드 때 scripts/fix-export.mjs 가 채움. 하나라도 못 받으면 새 판을 버리고 옛 판을 그대로 씀.
const ASSETS = ["/logo/prioriza-symbol.svg","/icons/icon-192.png","/_next/static/chunks/2lnwoynxxrq3s.css","/_next/static/chunks/1hysvzpwpcwzn.js","/_next/static/chunks/2-goglr_a1ujk.js","/_next/static/chunks/2zgynm3aaa8o1.js","/_next/static/chunks/3lc9gqxblx6eq.js","/_next/static/chunks/turbopack-3o8s1qm9qsicp.js","/_next/static/chunks/1nwnakk4h2-74.js","/_next/static/chunks/2itge5h_lund2.js","/_next/static/chunks/14uokqu620lyr.js","/_next/static/chunks/3oa95h9pen9jl.js","/kit/duriup-kit.js?v=1415","/_next/static/chunks/0cz1d0mv5g_q7.js","/_next/static/chunks/0agw3q2v8yu4x.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    // 1222 [아이폰 실측]: 배포 직후 서버 한쪽이 옛 sw.js 를 내주면 옛 판을 "새 버전"으로 다시 받음 → 더 새 판이 이미 있으면 버림(이름 = 빌드 시각이라 글자 순서 = 시간 순서)
    caches
      .keys()
      .then((ks) => {
        if (ks.some((k) => k.startsWith("pz-") && k.length === CACHE.length && k > CACHE)) throw new Error("older build");
        return caches.open(CACHE);
      })
      .then((c) => Promise.all([c.addAll(ASSETS), ...PAGES.map((u) => c.add(new Request(u, { cache: "reload" })))]))
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "skip") self.skipWaiting();
});

// 1222 공유 보드 4차 알림: 서버(prioriza-push)가 암호화해 보낸 글을 그대로 보임. {t 제목, b 글, u 열 주소, g 같은 일 묶음}
self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data.json();
  } catch {}
  e.waitUntil(
    self.registration.showNotification(d.t || "Prioriza", { body: d.b || "", tag: d.g || undefined, renotify: !!d.g, icon: "/icons/icon-192.png", badge: "/icons/badge-96.png", data: { u: d.u || "/" } }),
  );
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.u) || "/", self.location.origin);
  if (url.origin !== self.location.origin) return;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (cs) => {
      const c = cs.find((x) => x.focused) || cs[0];
      if (!c) return self.clients.openWindow(url.href);
      c.postMessage({ k: "pz-open", b: url.searchParams.get("b"), t: url.searchParams.get("t") }); // 쓰던 화면은 다시 읽지 않고 그 할 일만 엶
      return c.focus().catch(() => self.clients.openWindow(url.href));
    }),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pz-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function timeout(ms) {
  return new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms));
}

async function networkFirst(req, fallbackUrl) {
  const c = await caches.open(CACHE);
  try {
    const res = await Promise.race([fetch(req), timeout(6000)]);
    if (res && res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = (await c.match(req, { ignoreSearch: true })) || (fallbackUrl && (await c.match(fallbackUrl)));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok) c.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(networkFirst(req, "/"));
    return;
  }
  const p = url.pathname;
  if (p.startsWith("/_next/static/") || p.startsWith("/icons/") || p.startsWith("/logo/") || p.startsWith("/kit/")) {
    e.respondWith(cacheFirst(req));
    return;
  }
  if (p.endsWith(".txt")) e.respondWith(networkFirst(req));
});
