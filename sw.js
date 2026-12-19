// Prioriza 오프라인(1205): 인터넷이 끊겨도 앱이 열리게. 할 일 기록은 원래 localStorage 라 이 파일은 "화면 파일"만 담는다.
// - 화면(주소 이동)·화면 조각(.txt): 먼저 인터넷, 안 되면 담아 둔 것 → 새 판은 늘 바로 보임
// - /_next/static·아이콘·로고·kit: 담아 둔 것 먼저(이름에 판 표시가 있어 바뀌면 새 이름)
// - 다른 주소(GA·광고 목록·글꼴 등)는 건드리지 않음
// 1206 새 버전 알림: CACHE 이름은 빌드 때 scripts/fix-export.mjs 가 판마다 바꿈 → 판마다 sw.js 가 달라져 브라우저가 새 판을 알아챔.
// 새 판은 바로 바꾸지 않고 기다림 → 화면 아래 띠 "지금 업데이트" 를 누르면 "skip" 메시지로 바꿈 [앱-원칙 3번, 기획부 1206].
const CACHE = "pz-mxv2owix";
const PAGES = ["/", "/hoje/", "/mais/", "/privacidade/"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.all(PAGES.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {}))))
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "skip") self.skipWaiting();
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
