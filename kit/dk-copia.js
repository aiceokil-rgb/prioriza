/* dk-copia 1.0.1 — 폰 안 자료 사본 [KIL 0102 "사본 ok"]
 * 반드시 앱 코드보다 먼저 돈다(<head> 맨 앞, defer·async 없이. 묶음 도구를 쓰면 이 글을 그대로 script 태그 안에 넣는다).
 * (script 태그) src="kit/dk-copia.js?v=100"
 *   data-app="prioriza"                         앱 이름(사본 저장 자리 dk-copia:{app})
 *   data-v="0.2.20"                             앱 판 번호. 바뀌면 앱이 자료를 읽기 전에 사본을 남김
 *   data-ls="prioriza:guest:v1,prioriza:memo"   localStorage 에서 남길 이름(내 것만. 함께 쓰는 서버 자료는 넣지 않음)
 *   data-idb="orcapix:docs|clients|kv"          IndexedDB 에서 남길 DB:저장칸. 여러 DB 는 ; 로. 사진처럼 한 번 쓰고 안 고치는 칸은 끝에 :add
 *   data-n="prioriza:guest:v1#ws.tasks"         셈("23개")과 '갑자기 줄었다' 판단에 쓸 자리. LS이름#속.길, DB/저장칸(기록 수), DB/저장칸/열쇠#속.길, 여러 개는 ,
 * (태그 끝. 이 설명에 닫는 태그 글자를 적지 않는다 — 통째로 넣을 때 거기서 끊긴다)
 * 사본은 폰 밖으로 보내지 않는다. 저장이 안 되면 조용히 그만두고 앱은 그대로 돈다.
 */
(function () {
  'use strict';
  var W = window, D = document, me = D.currentScript;
  if (W.DuriupCopia || !me) return;
  function at(n) { return (me.getAttribute('data-' + n) || '').trim(); }
  var APP = at('app'), VER = at('v');
  if (!APP) return;
  var LSK = at('ls').split(',').map(trim).filter(Boolean);
  var IDB = at('idb').split(';').map(trim).filter(Boolean).map(function (s) {
    var p = s.split(':');
    return { db: p[0], stores: (p[1] || '').split('|').filter(Boolean), add: p[2] === 'add' };
  });
  var NP = at('n').split(',').map(trim).filter(Boolean);
  var NAME = 'dk-copia:' + APP, STAMP = NAME, GO = NAME + ':go', DONE = NAME + ':done', SIG = NAME + ':r';
  var KEEP = { day: 7, ver: 3, undo: 2 }, MAXB = 30 * 1048576, POOLB = 30 * 1048576;
  function trim(s) { return s.trim(); }
  function day() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function stamp() { try { return JSON.parse(lsGet(STAMP)) || {}; } catch (e) { return {}; } }
  function mark() { lsSet(STAMP, JSON.stringify({ v: VER, day: day() })); }

  /* ---------- IndexedDB 도구 ---------- */
  function done(t) { return new Promise(function (res, rej) { t.oncomplete = function () { res(); }; t.onerror = t.onabort = function () { rej(t.error || new Error('abort')); }; }); }
  function mine() { // 사본 DB
    return new Promise(function (res, rej) {
      var r = indexedDB.open(NAME, 1);
      r.onupgradeneeded = function () {
        r.result.createObjectStore('s', { keyPath: 'id', autoIncrement: true });
        r.result.createObjectStore('p');
      };
      r.onsuccess = function () { var d = r.result; d.onversionchange = function () { d.close(); }; res(d); };
      r.onerror = function () { rej(r.error); };
    });
  }
  // 앱 DB: 없으면 만들지 않는다(빈 DB 를 만들면 앱의 처음 만들기가 깨짐). 열기 요청을 앱보다 먼저 줄 세워, 읽기 거래가 앱의 첫 쓰기보다 앞선다.
  function theirs(name, fn) {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(name), none = false;
      r.onupgradeneeded = function (e) { if (e.oldVersion === 0) { none = true; r.transaction.abort(); } };
      r.onerror = function (e) { if (none) { e.preventDefault(); res(null); } else rej(r.error); };
      r.onsuccess = function () {
        var d = r.result, p;
        d.onversionchange = function () { d.close(); };
        try { p = fn(d); } catch (e) { d.close(); rej(e); return; }
        p.then(function (x) { d.close(); res(x); }, function (e) { d.close(); rej(e); });
      };
    });
  }
  function readDb(c) {
    return theirs(c.db, function (d) {
      var names = c.stores.filter(function (s) { return d.objectStoreNames.contains(s); });
      if (!names.length) return Promise.resolve({});
      var t = d.transaction(names, 'readonly'), out = {};
      names.forEach(function (n) {
        var s = t.objectStore(n), rows = out[n] = { add: c.add, keys: [], vals: [] };
        var k = s.getAllKeys(); k.onsuccess = function () { rows.keys = k.result; };
        var v = s.getAll(); v.onsuccess = function () { rows.vals = v.result; };
      });
      return done(t).then(function () { return out; });
    });
  }

  /* ---------- 지금 상태 읽기 ---------- */
  function readNow() {
    var ls = {};
    LSK.forEach(function (k) { ls[k] = lsGet(k); }); // 여기까지는 바로(동기) — 앱보다 먼저
    var jobs = IDB.map(function (c) { return readDb(c).then(function (x) { return { db: c.db, st: x }; }); });
    return Promise.all(jobs).then(function (a) {
      var idb = {};
      a.forEach(function (x) { if (x.st) idb[x.db] = x.st; });
      return { ls: ls, idb: idb };
    });
  }
  function empty(data) {
    for (var k in data.ls) if (data.ls[k] !== null) return false;
    for (var d in data.idb) for (var s in data.idb[d]) if (data.idb[d][s].keys.length) return false;
    return true;
  }
  function text(data) { // 같은지·크기 재기
    var blob = 0;
    var t = JSON.stringify(data, function (k, v) {
      if (typeof Blob !== 'undefined' && v instanceof Blob) { blob += v.size; return 'blob:' + v.size + ':' + v.type; }
      if (v instanceof ArrayBuffer) { blob += v.byteLength; return 'buf:' + v.byteLength; }
      return v;
    });
    var h = 5381;
    for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
    return { hash: h + ':' + t.length + ':' + blob, bytes: t.length + blob };
  }
  function count(data) {
    function len(x) { return Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.keys(x).length : x ? 1 : 0; }
    var n = 0, seen = false;
    NP.forEach(function (p) {
      var i = p.indexOf('#');
      if (i > 0) {
        var src = p.slice(0, i), o, r = src.split('/');
        try {
          if (r.length === 3) { // DB/저장칸/열쇠#속.길 — 자료를 한 기록에 통째로 담는 앱
            var box = data.idb[r[0]] && data.idb[r[0]][r[1]], at = box ? box.keys.indexOf(r[2]) : -1;
            if (at < 0) return;
            o = box.vals[at];
          } else {
            var raw = data.ls[src];
            if (raw === undefined || raw === null) return;
            o = JSON.parse(raw);
          }
          p.slice(i + 1).split('.').forEach(function (k) { if (k) o = o[k]; }); n += len(o); seen = true;
        } catch (e) {}
      } else {
        var q = p.split('/'), st = data.idb[q[0]] && data.idb[q[0]][q[1]];
        if (st) { n += st.keys.length; seen = true; }
      }
    });
    return seen ? n : null;
  }

  /* ---------- 사본 남기기 ---------- */
  function all(db) {
    var t = db.transaction('s', 'readonly'), r = t.objectStore('s').getAll();
    return done(t).then(function () { return r.result; });
  }
  function pool(db, data) { // add 칸(사진)은 한 장을 한 번만 따로 담고, 사본에는 넣지 않음
    var rows = [];
    for (var d in data.idb) for (var s in data.idb[d]) {
      var st = data.idb[d][s];
      if (!st.add) continue;
      for (var i = 0; i < st.keys.length; i++) rows.push({ k: d + '/' + s + '/' + JSON.stringify(st.keys[i]), key: st.keys[i], db: d, s: s, v: st.vals[i] });
      data.idb[d][s] = { add: true, keys: [], vals: [] };
    }
    if (!rows.length) return Promise.resolve();
    var t = db.transaction('p', 'readwrite'), p = t.objectStore('p'), k = p.getAllKeys();
    k.onsuccess = function () {
      var have = {};
      k.result.forEach(function (x) { have[x] = 1; });
      var c = p.getAll();
      c.onsuccess = function () {
        var size = 0;
        c.result.forEach(function (x) { size += x.b || 0; });
        rows.forEach(function (r) {
          if (have[r.k]) return;
          var b = text(r.v).bytes;
          if (size + b > POOLB) return;
          size += b;
          p.put({ db: r.db, s: r.s, key: r.key, v: r.v, b: b }, r.k);
        });
      };
    };
    return done(t);
  }
  function drop(list) { // 버릴 id 들
    var out = [], by = { day: [], ver: [], undo: [] }, kept = 0, total = 0;
    list.slice().sort(function (a, b) { return b.id - a.id; }).forEach(function (x, i) {
      var g = by[x.why] || by.day;
      g.push(x);
      var protect = x.big && ++kept <= 2; // 자료가 갑자기 줄기 전 사본
      total += x.bytes;
      if (i === 0 || protect) return;
      if (g.length > KEEP[x.why] || (total > MAXB && i > 1)) { out.push(x.id); total -= x.bytes; }
    });
    return out;
  }
  function put(db, rec) {
    var t = db.transaction('s', 'readwrite'), s = t.objectStore('s');
    s.put(rec);
    return done(t);
  }
  function del(db, ids) {
    if (!ids.length) return Promise.resolve();
    var t = db.transaction('s', 'readwrite'), s = t.objectStore('s');
    ids.forEach(function (i) { s['delete'](i); });
    return done(t);
  }
  var gone = false; // [모두 지우기] 뒤에는 이 화면에서 더 남기지 않음
  function save(why, from, got) {
    return got.then(function (data) {
      if (gone) return null;
      if (empty(data)) return null;
      return mine().then(function (db) {
        return pool(db, data).then(function () { return all(db); }).then(function (list) {
          var last = list[list.length - 1], t = text(data), n = count(data);
          if (last && last.hash === t.hash) {
            if (why === 'ver' && last.why === 'day') { last.why = 'ver'; last.from = from; last.ver = VER; return put(db, last).then(function () { return last.id; }); }
            return null;
          }
          var big = [];
          if (last && last.n !== null && n !== null && last.n - n >= 3 && n < last.n * 0.7) { last.big = true; big.push(put(db, last)); }
          var rec = { at: Date.now(), why: why, from: from || '', ver: VER, n: n, bytes: t.bytes, hash: t.hash, data: data };
          function write(tries) {
            return put(db, rec)['catch'](function (e) { // 자리 모자람: 오래된 것부터 버리고 다시, 그래도 안 되면 포기
              var old = list.filter(function (x) { return !x.big; })[0];
              if (!old || tries > 5 || !e || e.name !== 'QuotaExceededError') throw e; // 다른 까닭이면 옛 사본을 건드리지 않음
              list.splice(list.indexOf(old), 1);
              delete rec.id;
              return del(db, [old.id]).then(function () { return write(tries + 1); });
            });
          }
          return Promise.all(big).then(function () { return write(0); }).then(function () { return all(db); }).then(function (l) { return del(db, drop(l)); }).then(function () { return true; });
        }).then(function (x) { db.close(); return x; }, function (e) { db.close(); throw e; });
      });
    });
  }
  function auto() {
    if (gone) return Promise.resolve();
    var s = stamp(), why = s.v !== VER ? 'ver' : s.day !== day() ? 'day' : '';
    if (!why || !W.indexedDB) return Promise.resolve();
    return save(why, s.v || '', readNow()).then(mark, function () {});
  }

  /* ---------- 되돌리기 ---------- */
  function writeDb(name, stores, extra) {
    return theirs(name, function (d) {
      var names = Object.keys(stores).filter(function (s) { return d.objectStoreNames.contains(s); });
      if (!names.length) return Promise.resolve();
      var t = d.transaction(names, 'readwrite');
      names.forEach(function (n) {
        var s = t.objectStore(n), rows = stores[n];
        function one(v, k, add) {
          var r = s.keyPath === null ? s[add ? 'add' : 'put'](v, k) : s[add ? 'add' : 'put'](v);
          if (add) r.onerror = function (e) { e.preventDefault(); e.stopPropagation(); }; // 이미 있으면 그대로
        }
        if (rows.add) extra.forEach(function (x) { if (x.db === name && x.s === n) one(x.v, x.key, true); });
        else { s.clear(); for (var i = 0; i < rows.keys.length; i++) one(rows.vals[i], rows.keys[i]); }
      });
      return done(t);
    });
  }
  function apply(id) {
    return mine().then(function (db) {
      var t = db.transaction(['s', 'p'], 'readonly'), a = t.objectStore('s').get(id), b = t.objectStore('p').getAll();
      return done(t).then(function () {
        db.close();
        var rec = a.result;
        if (!rec) throw new Error('no copy');
        var jobs = Object.keys(rec.data.idb).map(function (n) { return writeDb(n, rec.data.idb[n], b.result); });
        return Promise.all(jobs).then(function () {
          Object.keys(rec.data.ls).forEach(function (k) {
            if (LSK.indexOf(k) < 0) return;
            if (rec.data.ls[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, rec.data.ls[k]);
          });
        });
      });
    });
  }

  var api = W.DuriupCopia = {
    version: '1.0.1',
    on: !!(W.indexedDB && (LSK.length || IDB.length)),
    restored: false, // 되돌린 바로 다음 화면에서 true (로그인 동기화가 있는 앱은 이때 '이 폰 것이 새것'으로 표시)
    list: function () {
      return mine().then(function (db) {
        return all(db).then(function (l) {
          db.close();
          return l.reverse().map(function (x) { return { id: x.id, at: x.at, why: x.why, ver: x.ver, from: x.from, n: x.n, bytes: x.bytes, big: !!x.big }; });
        });
      });
    },
    restore: function (id) { // 지금 상태를 먼저 남기고, 앱 코드가 돌기 전에 바꿔 넣도록 다시 연다
      return save('undo', '', readNow()).then(function () {
        sessionStorage.setItem(GO, String(id));
        location.reload();
      });
    },
    wipe: function () { // 앱의 [모두 지우기]에서 확인을 받은 뒤 부른다
      gone = true;
      try { localStorage.removeItem(STAMP); } catch (e) {}
      return new Promise(function (res) {
        if (!W.indexedDB) return res();
        mine().then(function (db) {
          var t = db.transaction(['s', 'p'], 'readwrite');
          t.objectStore('s').clear(); t.objectStore('p').clear();
          done(t).then(function () { db.close(); res(); }, function () { db.close(); res(); });
        }, function () { res(); });
      });
    }
  };

  var go = null;
  try { go = sessionStorage.getItem(GO); if (go) sessionStorage.removeItem(GO); if (sessionStorage.getItem(DONE)) { sessionStorage.removeItem(DONE); api.restored = true; } } catch (e) {}

  if (go && api.on) {
    // 앱 코드가 돌지 않게 여기서 멈추고, 바꿔 넣은 뒤 다시 연다
    try { W.stop(); } catch (e) {}
    var root = D.documentElement;
    var wait = D.createElement('div');
    wait.setAttribute('style', 'position:fixed;inset:0;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;font:600 20px system-ui,sans-serif');
    wait.textContent = '⏳';
    root.appendChild(wait);
    apply(+go).then(function () {
      mark();
      sessionStorage.setItem(DONE, '1');
      lsSet(SIG, String(Date.now()));
    }, function () {}).then(function () { location.reload(); });
    api.ready = new Promise(function () {});
    return;
  }

  api.ready = auto();
  D.addEventListener('visibilitychange', function () { if (D.visibilityState === 'visible') auto(); }); // 며칠 안 닫은 앱
  W.addEventListener('storage', function (e) { if (e.key === SIG && e.newValue) location.reload(); }); // 다른 창에서 되돌렸으면 옛 화면이 덮어쓰지 않게
})();
