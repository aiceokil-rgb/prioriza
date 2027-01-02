// Prioriza 오프라인(1205) + 꽂힌 판(1227, 공용 dk-sw.js 와 같은 방식).
// - 설치 때 이 판의 화면 파일 전부(HTML·.txt·_next/static 조각 모두·kit·아이콘)를 판 캐시에 받음. 하나라도 못 받으면 설치를 버림.
// - 화면·.txt·파일은 늘 "꽂힌 판(pin)" 캐시 먼저. 새 워커가 와도·앱을 닫았다 열어 새 워커가 저절로 맡아도 pin 은 그대로 → 누르기 전에는 옛 화면.
// - 업데이트 창의 [업데이트] 만 "pz-pin" 으로 pin 을 새 캐시에 옮김. "skip"(알림 켜기의 freshWorker 도 씀)은 워커만 바꾸고 pin 은 안 옮김.
// - 다른 주소(GA·광고 목록·글꼴 등)·novidades.json·sw.js 는 건드리지 않음
// CACHE·APP·ASSETS 는 빌드 때 scripts/fix-export.mjs 가 채움. 할 일 기록은 localStorage 라 여기와 무관.
const CACHE = "pz-myeh156y";
const APP = "0.2.21"; // 앱 판(package.json version) — 업데이트 창의 "지금 → 새 판"
const ASSETS = ["/favicon.ico","/file.svg","/globe.svg","/hoje/","/hoje/index.txt","/hoje/__next.hoje/__PAGE__.txt","/hoje/__next.hoje.__PAGE__.txt","/hoje/__next._full.txt","/hoje/__next._index.txt","/hoje/__next._tree.txt","/icons/apple-touch-icon.png","/icons/badge-96.png","/icons/icon-192.png","/icons/icon-512.png","/icons/qr-prioriza.svg","/","/index.txt","/kit/dk-copia.js","/logo/prioriza-symbol-dark.svg","/logo/prioriza-symbol.svg","/mais/","/mais/index.txt","/mais/__next.mais/__PAGE__.txt","/mais/__next.mais.__PAGE__.txt","/mais/__next._full.txt","/mais/__next._index.txt","/mais/__next._tree.txt","/manifest.webmanifest","/next.svg","/privacidade/","/privacidade/index.txt","/privacidade/__next.privacidade/__PAGE__.txt","/privacidade/__next.privacidade.__PAGE__.txt","/privacidade/__next._full.txt","/privacidade/__next._index.txt","/privacidade/__next._tree.txt","/projects/","/projects/index.txt","/projects/__next.projects/__PAGE__.txt","/projects/__next.projects.__PAGE__.txt","/projects/__next._full.txt","/projects/__next._index.txt","/projects/__next._tree.txt","/vercel.svg","/window.svg","/_next/static/chunks/043-bawr0fe9r.js","/_next/static/chunks/0cwumk125_unf.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/_next/static/chunks/1dcfxva__6evv.js","/_next/static/chunks/1hi35b1y_tfli.js","/_next/static/chunks/1hysvzpwpcwzn.js","/_next/static/chunks/1jm83zy9g_kyq.css","/_next/static/chunks/1nwnakk4h2-74.js","/_next/static/chunks/2-goglr_a1ujk.js","/_next/static/chunks/21ydw9bfmxhzh.js","/_next/static/chunks/2c-mpfr1nyji8.js","/_next/static/chunks/2zgynm3aaa8o1.js","/_next/static/chunks/323euk12-vagp.js","/_next/static/chunks/3lc9gqxblx6eq.js","/_next/static/chunks/turbopack-3o8s1qm9qsicp.js","/_next/static/EfnYFaanM3qbI3jrAfML-/_buildManifest.js","/_next/static/EfnYFaanM3qbI3jrAfML-/_clientMiddlewareManifest.js","/_next/static/EfnYFaanM3qbI3jrAfML-/_ssgManifest.js","/_next/static/media/favicon.0r3f9k78kt9h4.ico","/__next._full.txt","/__next._index.txt","/__next._tree.txt","/__next.__PAGE__.txt","/kit/dk-antes.js?v=1760","/kit/duriup-kit.js?v=1800"];
const META = "pz-meta";
const PIN = "/__pz_pin";

async function getPin() {
  const r = await (await caches.open(META)).match(PIN);
  const p = r ? await r.json() : null; // { c: 캐시 이름, v: 앱 판 }
  return p && (await caches.has(p.c)) ? p : null;
}
async function setPin() {
  await (await caches.open(META)).put(PIN, new Response(JSON.stringify({ c: CACHE, v: APP })));
}
// 이 판보다 옛 캐시만 지움(이름 = 빌드 시각). 꽂힌 판과, 받는 중인 더 새 판은 남김
async function sweep() {
  const p = await getPin();
  const ks = await caches.keys();
  await Promise.all(ks.filter((k) => k.startsWith("pz-") && k !== META && k < CACHE && !(p && p.c === k)).map((k) => caches.delete(k)));
}

async function put(c, url) {
  const r = await fetch(new Request(url, { cache: "reload" }));
  if (!r.ok) throw new Error(url + " " + r.status);
  // 1222: 배포 직후 서버 한쪽이 옛 화면을 내주면 조각 이름이 안 맞음 → 그런 화면이면 설치를 버림
  if (url.endsWith("/")) for (const m of (await r.clone().text()).match(/\/_next\/static\/[^"'\\\s?]+\.(?:js|css)/g) || []) if (!ASSETS.includes(m)) throw new Error("stale " + url);
  await c.put(url, r.redirected ? new Response(await r.blob(), { headers: r.headers }) : r);
}

self.addEventListener("install", (e) => {
  e.waitUntil(
    (async () => {
      // 1222 [아이폰 실측]: 배포 직후 옛 sw.js 를 다시 받으면 "새 버전"으로 착각 → 더 새 판이 이미 있으면 버림
      if ((await caches.keys()).some((k) => k.startsWith("pz-") && k.length === CACHE.length && k > CACHE)) throw new Error("older build");
      const c = await caches.open(CACHE);
      await Promise.all(ASSETS.map((u) => put(c, u)));
    })(),
  );
});

self.addEventListener("message", (e) => {
  const port = e.ports && e.ports[0];
  if (e.data === "skip") self.skipWaiting();
  else if (e.data === "pz-ver" && port) e.waitUntil(getPin().then((p) => port.postMessage({ v: p ? p.v : APP, app: APP, moved: !p || p.c === CACHE })));
  else if (e.data === "pz-pin" && port)
    e.waitUntil(
      (async () => {
        if (!(await caches.has(CACHE))) return port.postMessage({ ok: false });
        await setPin();
        await sweep();
        port.postMessage({ ok: true, v: APP });
      })().catch(() => port.postMessage({ ok: false })),
    );
});

// 1223 아침 한 줄: 서버는 "지금"만 알리고, 글은 앱이 이 기기에 적어 둔 목록(lib/morning.ts)으로 여기서 만듦 — 할 일 글이 기기 밖으로 나가지 않음
const AM = {
  pt: { one: "Hoje só tem uma coisa", many: "Hoje: {n} coisas", yest: "Ficou de ontem", old: "Ficou para trás", olds: "Ficaram {n} coisas para trás", first: "Comece por: {t}", q: "{t}. Faz hoje ou muda o dia?", none: "Tudo em dia", noneB: "Nada marcado para hoje." },
  es: { one: "Hoy solo hay una cosa", many: "Hoy: {n} cosas", yest: "Quedó de ayer", old: "Quedó pendiente", olds: "Quedaron {n} cosas pendientes", first: "Empieza por: {t}", q: "{t}. ¿Lo haces hoy o cambias el día?", none: "Todo al día", noneB: "Nada marcado para hoy." },
  en: { one: "Just one thing today", many: "Today: {n} things", yest: "Left from yesterday", old: "Left behind", olds: "{n} things left behind", first: "Start with: {t}", q: "{t}. Do it today or move the day?", none: "All caught up", noneB: "Nothing set for today." },
  ko: { one: "오늘은 한 가지만", many: "오늘 할 일 {n}가지", yest: "어제 남은 일", old: "밀린 일", olds: "밀린 일 {n}가지", first: "먼저: {t}", q: "{t} — 오늘 할까요, 날을 바꿀까요?", none: "밀린 일 없음", noneB: "오늘로 정한 일이 없어요." },
  zh: { one: "今天只有一件事", many: "今天有 {n} 件事", yest: "昨天留下的事", old: "还没做的事", olds: "有 {n} 件事还没做", first: "先做：{t}", q: "{t}。今天做，还是改个日子？", none: "都做完了", noneB: "今天没有安排。" },
};
async function amData() {
  try {
    const r = await (await caches.open("prioriza-am")).match("/am.json");
    return r ? await r.json() : null;
  } catch {
    return null;
  }
}
function amText(x, now) {
  const L = AM[(x && x.lang) || "pt"] || AM.pt;
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = ymd(now);
  const yest = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  const all = ((x && x.items) || []).filter((i) => i.d <= today).sort((a, b) => (a.p < b.p ? -1 : a.p > b.p ? 1 : a.d < b.d ? -1 : a.d > b.d ? 1 : (a.h || "99") < (b.h || "99") ? -1 : 1));
  if (!all.length) return [L.none, L.noneB];
  const f = all[0];
  const t = (f.h && f.d === today ? f.h + " " : "") + f.t;
  const fill = (s) => s.replace("{n}", all.length).replace("{t}", () => t);
  const late = all.every((i) => i.d < today);
  if (all.length === 1) return late ? [f.d === yest ? L.yest : L.old, fill(L.q)] : [L.one, t];
  return [fill(late ? L.olds : L.many), fill(L.first)];
}

// 1222 공유 보드 4차 알림: 서버(prioriza-push)가 암호화해 보낸 글을 그대로 보임. {t 제목, b 글, u 열 주소, g 같은 일 묶음}
self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data.json();
  } catch {}
  if (d.k === "am") {
    e.waitUntil(
      amData().then((x) => {
        const [t, b] = amText(x, new Date());
        return self.registration.showNotification(t, { body: b, tag: "am", renotify: true, icon: "/icons/icon-192.png", badge: "/icons/badge-96.png", data: { u: "/hoje/?src=push-am" } });
      }),
    );
    return;
  }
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
      c.postMessage({ k: "pz-open", b: url.searchParams.get("b"), t: url.searchParams.get("t"), tab: url.pathname.startsWith("/hoje") ? "today" : "" }); // 쓰던 화면은 다시 읽지 않고 그 할 일만 엶
      return c.focus().catch(() => self.clients.openWindow(url.href));
    }),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      // pin 이 없으면(첫 설치·1.5 전 공개판에서 넘어옴) 이 판에 꽂음. 판 번호가 같은 다시 빌드는 누를 창이 없으니 그대로 넘어감
      const p = await getPin();
      if (!p || p.v === APP) await setPin();
      await sweep();
      await self.clients.claim();
    })(),
  );
});

async function pinned(req, url) {
  const p = await getPin();
  const c = await caches.open(p ? p.c : CACHE);
  const nav = req.mode === "navigate";
  const opt = { ignoreSearch: true, ignoreVary: true }; // 캐시가 판마다 따로라 ?src=·?_rsc= 는 무시해도 됨
  const hit = (await c.match(url.pathname, opt)) || (nav ? await c.match(url.pathname + "/", opt) : null);
  if (hit) return hit;
  try {
    return await fetch(req);
  } catch (err) {
    const home = nav ? await c.match("/", opt) : null;
    if (home) return home;
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname === "/sw.js" || url.pathname === "/novidades.json") return;
  e.respondWith(pinned(req, url));
});
