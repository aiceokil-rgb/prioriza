/* Duriup 웹앱 공용 부품 v1.5.9 [SorteMax 1127·1128, 기획부 1127 웹배포 공동지시, 1207 설치 부품·더 보기 줄 목록]
 * 한 파일로 여섯 가지를 붙인다 (5개 언어 pt·es·en·ko·zh, 바깥 라이브러리 없음):
 *  1) 서로 광고 띠  — 공용 자체광고.json 목록에서 자기 앱을 뺀 live 항목을 한 줄 띠로 돌려 보임 + "우리 앱 더 보기" 화면
 *  2) 의견 보내기    — 짧은 폼(Formspree 같은 JSON POST 주소) / WhatsApp 링크 / 이메일 중 있는 것만
 *  3) 설치(1.4) — 첫 화면 띠(installMount) + 더 보기 맨 위 줄. 크롬 신호→설치 창 / 인앱·유튜브→크롬으로 열기·주소 복사 / 아이폰 안내. installMount 가 없으면 옛 아이폰 안내만
 *     1.4.1 [1208]: "설치됨" 판별(아이콘 열기 표시 appStart·playPackage, 크롬 신호면 지움) · install:false · storeUrl:{android} → Play 스토어 · 설치 직후 "설치 중" 안내
 *     1.4.3 [1208]: 처음 주소(?src·?dkenv)를 이 탭에 남김(appStart·src()·시험) · 창 hidden 속성도 뒤로 가기로 닫힘 · 스토어 주소 없으면 웹 설치 안내 · 누르는 칸 44px · 더 보기에서 fbMount·hideOnMais 숨김
 *     1.4.4 [1208]: 아이폰 안내를 브라우저·판마다(사파리 26 은 ⋯→공유, 크롬·엣지·파이어폭스 iOS 는 그 자리, 앱 안만 "사파리로") · 아이폰 단추 "홈 화면에 추가" · 안내 끝 "아이콘으로 여세요" + 본 뒤 띠 7일 쉼 · 새 ?src 가 오면 src() 도 그 값
 *     1.4.5 [기획부 1210, Xapp 실기기]: kit 가 만드는 단추·칸의 속성 이름을 모두 data-dk-* 로(옛 data-go·data-x·data-copy·data-k·data-i·data-set·data-l·data-m-*) — 앱이 [data-go] 같은 흔한 이름을 잡아 설치 때 화면이 비던 충돌. 앱 쪽 설정·API 는 그대로
 *     1.4.6 [기획부·KIL 1210]: 안드로이드에서 설치 안내("설치 중" 창·크롬 메뉴 안내)에 "아이콘이 안 보이면 앱 목록에서" 한 줄 — 안드로이드 10 은 홈 화면에 아이콘이 저절로 안 생김
 *     1.4.7 [KIL 1211]: 의견 보내기 창 닫기 단추를 맨 아래 한 곳(가로 전체폭, Mais apps 창과 같은 모양) · "Mais apps" 목록에서 유튜브 채널(id yt-*) 뺌 — "Nossos canais" 와 겹침. 광고 띠는 그대로
 *     1.4.8 [기획부 1212, OrcaPix 아이폰 QR 시험]: 앱 안 브라우저(QR 읽기 앱·인스타 등) — 복사가 막히면 "복사했어요" 대신 글 상자(길게 눌러 복사) · kit 의 새 창 링크(다른 앱·채널·초대 WhatsApp)는 앱 안이면 같은 탭으로 · 아이폰 17 이상 앱 안 설치 안내에 "사파리로 열기"(x-safari-) 단추
 *     1.4.9 [KIL 1213]: 더 보기 '이 앱' — 언어 창은 kit 가 그림(언어만, 고르면 바로 적용·닫힘, SorteMax 방식) `lang:{set:fn}` · 테마 줄 = 그 자리 켜고 끄기 스위치(창 없음, Prioriza 방식) `theme:{get:fn,set:fn}` · 도움말 '사용법' 줄 + 넘겨 보기 화면(큰 그림 + 짧은 글) `howto:{steps:[…]}`. 옛 `onClick`·`guide` 도 그대로 됨
 *            + 머리줄 단추 `mountHead({mount,help})` = (?) 도움말 · 테마(☀️/🌙 두 가지, 시스템 없음) · 🌐 언어 — 모든 앱 같은 모양 [KIL 1213]
 *     1.4.10 [기획부 1213, Quantinho 실측]: 색 바탕 위 글(초록 '앱 설치' 줄·Instalar·복사 단추·사용법 다음)을 kit 가 바탕 밝기를 재서 흰 글/짙은 글 중 대비 큰 쪽으로 — 어두운 화면 설치 줄 1.7→4.5 이상. 테마가 바뀌어도 다시 잼
 *     1.4.12 [KIL·본부 1216]: 시험 방문(localhost·127.0.0.1·file:·*.pages.dev·?dkenv=·src=test)은 GA 로 보내지 않음 — stats() 가 GA 스크립트를 안 읽고 window.DK_GA_OFF=true
 *     1.4.13 [KIL·기획부 1218]: 더 보기 맨 아래(바닥 위)에 두 줄 — "{by} — do bolso ao negócio."(표어는 어느 언어든 포어 그대로) · "{oth}" → duriup.com.br/apps/ (새 창, utm). 글 T2·링크 T1 밑줄
 *     1.4.14 [기획부·KIL 1219, 검증실 1219]: 더 보기 맨 아래 둘째 줄("다른 무료 앱 보기") 뺌 — "Mais apps da Duriup" 줄과 뜻 겹침. 대신 앱 목록 창 맨 아래(닫기 위)에 "Ver todos no site ›"(5개 언어) → duriup.com.br/apps/ (utm_campaign=mais_lema 그대로, 통계 mais_row row=site_apps 그대로). 표어 줄은 그대로. ko 표기 Duriup 으로 하나(moreTitle·by)
 *     1.4.15 [KIL 1219·1222]: 나가기 쉽게 — ① init nav.home: 어디서든 뒤로 가기 많아야 두 번(다른 탭 → 첫 화면 → 나감) ② 머리줄 = (?) · Sair 두 개(테마·언어는 더 보기 줄로) ③ Sair = "Sair do app?" Sim/Não → 앱은 닫고, 못 닫는 곳(브라우저)은 닫는 법 그림 (GA exit_tap) ④ 더 보기 표어 아래 "Parcerias e criadores" 메일·인스타 (GA partner_tap)
 *     1.4.22 [1226 Cambio 실측·기획부]: 창 높이 vh→dvh(삼성 인터넷에서 창 윗줄이 잘림) · 갈 곳이 없으면 ‹ › 숨김 · 설치 띠 한국어는 낱말 단위로 줄 바꿈
 *     1.4.21 [1226 검증실]: 삼성 인터넷은 CloseWatcher 가 뒤로 단추에 안 옴 → 기록 칸 방식(cwOK) · 설치되면 안내 창을 닫음 · 손님 설치 안내 3번→4번 · ‹ › 가 탭 줄 위에 뜬 막대도 비킴 · ‹ › 빈 자리는 늘 맨 아래 · 주소가 바뀌면 kit 창을 닫음 · 바로 나가기가 문지기 칸도 셈
 *     1.4.20 [KIL 1225]: 다른 우리 앱에서 온 손님이 "지금 업데이트"로 다시 열면(앞 주소 = 자기 자신) "설치됨"으로 보고 띠를 숨기던 것 고침. 그때 잘못 남은 표시(pwa2)도 안 믿음.
 *     1.4.19 [KIL 1225]: 뒤로 가기 = 바로 전에 보던 화면, 첫 화면에서는 "한 번 더 누르면 나가요" 뒤 2.5초 안에 한 번 더 누를 때만 나감. ‹ › 단추는 화면 아래 왼쪽(띠가 아래 붙은 앱은 띠 안). 앞 앱으로 돌아가기 줄.
 *             nav.home+direct 인 앱은 저절로, 나머지는 nav.hist:true. 앱이 만든 창은 layer·layerOff, 주소로 화면을 옮기는 앱은 navReplace(이름, 밑에 깔 화면).
 *     1.4.18 [KIL 1225 급함]: 설치 띠 — 설치한 우리 앱(Play·웹앱) 안에서 다른 우리 앱을 열면 standalone 이 참이라 "이미 설치됨"으로 보고 표시까지 남기던 것을 고침(guest). 잘못 남은 옛 표시는 저절로 지움
 *     1.4.17 [KIL 1225]: 글자 150%(폭 340 이하)에서만 — 설치 카드는 이름·설명·단추를 줄로 나눔 · 더 보기 줄 설명 글이 줄을 바꿈 · 머리줄 단추를 조금 작게, 그래도 앱 이름을 가리면 단추를 아랫줄로(headFit). 폭 341 부터는 그대로 [Turno·Quantinho 방]
 *     1.4.16 [KIL 1224]: ① 나가기 — 안내 창에 까닭 + "나가기" 단추, 누르면 바로 나감(leaveTab, Prioriza 방) · "나갈까요?" 창에서 뒤로 = 창만 닫힘(CloseWatcher 있는 크롬) ② 창을 닫자마자 다른 탭으로 옮겨도 첫 화면으로 안 돌아감 — 앱이 부른 history.back() 이 끝난 뒤 칸을 맞춤(Xapp 방) ③ 새 소식 이메일 칸 늘 16px 이상 ④ 아이폰 홈 화면 앱 머리줄이 빈 채 남는 것(Quantinho 방) ⑤ 꼬리표 kwai-·ig-·fb-·tiktok- = social, v- = video
 *     1.4.11 [KIL 1214]: 의견 창은 폼 주소가 없어도 늘 글 칸 — WhatsApp·이메일은 글을 써야 열림(비면 '먼저 의견을 써 주세요'), 보내는 글 = [앱 이름] + 쓴 글
 *     (옛) 아이폰 설치 안내 — iPhone·iPad Safari 에서 아직 설치 안 했으면 "공유 → 홈 화면에 추가" 그림 안내(7일에 한 번)
 *  4) Mais(더보기) 탭 틀 — 모든 앱 같은 칸·순서·모양 (DuriupKit.mountMais) [1128]
 *  5) 방문 통계 + 꼬리표 ?src= (DuriupKit.stats 또는 init 의 stats:true) [1128], 처음 꼬리표 읽기 DuriupKit.src() [1206]
 *  6) 뒤로 가기 = 바로 전 단계(창 닫기 → 전 탭), 앱이 바로 닫히지 않게 (init 의 nav) [1130]
 *     1.7.1: 탭 이름이 낱말 가운데서 끊기지 않게 · 뒤흐림 두 곳 뺌(값싼 폰에서 무거움).
 *     1.7.2 [KIL 1231]: 더 보기 아래 표어를 새 표어로 · 탭 칸 안쪽 여백을 빼고 폭을 재서 한글 탭("물어보기")이 안 끊기게.
 *     1.7.4 [KIL 1231 급함]: 크롬이 아닌 안드로이드 브라우저(삼성 인터넷·오페라·엣지·파이어폭스 등)는 설치 창 대신 "크롬에서 열어 설치해요" · 초대 링크용 dk-antes.js 새로.
 *     1.7.5 [KIL 0101]: 처음 온 사람에게 "이번에 바뀐 것" 안 띄움 · 크롬으로 넘길 때 언어(dkl) · 지운 직후 크롬 탭에 "설치 방법"(⋮) · 아이폰 추가 전에 "적어 둔 것은 안 따라가요"
 *     1.7.6 [KIL 0101 Turno]: dk-antes 로 넘길 때도 언어(dkl) · 아이폰 "아이콘으로 안 따라가요" 줄 끄기 avisoIcone:false
 *     1.7.3 [KIL 1231]: ‹ › 가 더 보기 줄·탭 없는 앱의 단추를 덮지 않게 · init adsExclude:[id] · 글자 크기 물음의 초록 단추는 다른 초록 단추와 같은 글자색(--onAccent, 없으면 흰색).
 *     1.7.0 [KIL 1230, 글자 크게]: 더 보기에 보통·크게·아주 크게(화면 폭을 좁게 알림, DuriupKit.textSize). 폰 글자를 키운 사람에게 한 번 물음.
 *     1.6.0 [KIL 1230, 큰 글씨·큰 화면]: 업데이트 알림은 떠 있지 않고 화면 맨 위에 자리 차지(updates.barMount 로 자리 지정) · ‹ › 는 밑에 누를 것·숫자가 있으면 비킴, 화면에 data-dk-noarrows 가 있거나 DuriupKit.arrows(false) 면 숨김 · 아래 탭·띠는 높이를 고정하지 않음(이름 두 줄, 글씨 상한 탭 1.3배·띠 1.2배) · --dk-tabh·--dk-bottom 은 잰 높이
 *     1.5.0 [KIL 1227]: kit 가 자리·크기·모양까지 정함 — 아래 탭 56px(tabs) · 홍보 띠는 탭 바로 위 고정 46px · ‹ › 는 띠 위 왼쪽 작은 한 쌍 · 설치 띠 새 모양(✕ 뒤에도 작은 설치 단추) · 업데이트 창(updates, dk-sw.js) · '돌아가기' 없앰 · 1.5.1: 다른 우리 앱 여는 링크는 그대로 둠 — 설치한 앱에선 덮개 창(쓰던 앱은 남음). intent 는 새 탭이 안 되고 온 곳(referrer)을 지워 설치 단추가 숨음 [회사폰 1227]
 * 쓰는 법: README.md. 원본은 AppDev\_공용\웹부품\ — 앱에는 복사해 쓰고, 고칠 것은 원본에 고쳐 다시 복사.
 */
(function(){
'use strict';
var T={
 pt:{how:'Ver como',more:'Mais apps',moreTitle:'Mais apps da Duriup',site:'Ver todos no site ›',open:'Abrir',close:'Fechar',fb:'Enviar opinião',fbTitle:'Sua opinião',fbSub:'O que achou fácil, difícil ou o que faltou? Uma frase já ajuda muito.',fbPh:'Escreva aqui…',fbSend:'Enviar',fbOk:'Obrigado! Recebemos sua opinião.',fbFail:'Não deu para enviar agora. Tente pelo WhatsApp ou e-mail.',fbFirst:'Escreva sua opinião primeiro.',fbEmpty:'Escreva pelo menos algumas palavras.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'ou',insTitle:'Instale no iPhone',insSub:'Use como app, direto da tela de início:',ins1:'Toque em Compartilhar',ins1b:'(o quadrado com a seta, embaixo ou no topo do Safari)',ins2:'Escolha "Adicionar à Tela de Início"',ins2b:'(role a lista para baixo se não aparecer)',ins3:'Toque em "Adicionar"',ins3b:'O ícone aparece na tela de início.',later:'Agora não',ok:'Entendi',insSafari:'No iPhone, abra este site no Safari para instalar.'},
 es:{how:'Ver cómo',more:'Más apps',moreTitle:'Más apps de Duriup',site:'Ver todas en el sitio ›',open:'Abrir',close:'Cerrar',fb:'Enviar opinión',fbTitle:'Tu opinión',fbSub:'¿Qué te pareció fácil, difícil o qué faltó? Una frase ya ayuda mucho.',fbPh:'Escribe aquí…',fbSend:'Enviar',fbOk:'¡Gracias! Recibimos tu opinión.',fbFail:'No se pudo enviar ahora. Prueba por WhatsApp o e-mail.',fbFirst:'Escribe tu opinión primero.',fbEmpty:'Escribe al menos unas palabras.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'o',insTitle:'Instala en el iPhone',insSub:'Úsala como app, desde la pantalla de inicio:',ins1:'Toca Compartir',ins1b:'(el cuadrado con la flecha, abajo o arriba en Safari)',ins2:'Elige "Agregar a inicio"',ins2b:'(desliza la lista hacia abajo si no aparece)',ins3:'Toca "Agregar"',ins3b:'El ícono aparece en la pantalla de inicio.',later:'Ahora no',ok:'Entendido',insSafari:'En el iPhone, abre este sitio en Safari para instalar.'},
 en:{how:'Show me',more:'More apps',moreTitle:'More Duriup apps',site:'See all on the website ›',open:'Open',close:'Close',fb:'Send feedback',fbTitle:'Your feedback',fbSub:'What was easy, hard or missing? One sentence already helps a lot.',fbPh:'Write here…',fbSend:'Send',fbOk:'Thank you! We got your feedback.',fbFail:'Could not send right now. Try WhatsApp or e-mail.',fbFirst:'Write your feedback first.',fbEmpty:'Please write at least a few words.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'or',insTitle:'Install on iPhone',insSub:'Use it like an app, right from your home screen:',ins1:'Tap Share',ins1b:'(the square with the arrow, at the bottom or top of Safari)',ins2:'Choose "Add to Home Screen"',ins2b:'(scroll the list down if you don\'t see it)',ins3:'Tap "Add"',ins3b:'The icon appears on your home screen.',later:'Not now',ok:'Got it',insSafari:'On iPhone, open this site in Safari to install.'},
 ko:{how:'방법 보기',more:'앱 더 보기',moreTitle:'Duriup 앱 더 보기',site:'사이트에서 모두 보기 ›',open:'열기',close:'닫기',fb:'의견 보내기',fbTitle:'의견 보내기',fbSub:'쉬웠던 것, 어려웠던 것, 있었으면 하는 것 — 한 줄이면 충분해요.',fbPh:'여기에 적어 주세요…',fbSend:'보내기',fbOk:'고맙습니다! 의견을 받았어요.',fbFail:'지금은 보내지 못했어요. WhatsApp 이나 이메일로 보내 주세요.',fbFirst:'먼저 의견을 써 주세요.',fbEmpty:'몇 글자라도 적어 주세요.',fbWa:'WhatsApp',fbMail:'이메일',fbOr:'또는',insTitle:'아이폰에 설치하기',insSub:'홈 화면에서 앱처럼 바로 열 수 있어요:',ins1:'공유 버튼을 누르세요',ins1b:'(Safari 아래나 위의 네모에 화살표)',ins2:'"홈 화면에 추가"를 고르세요',ins2b:'(안 보이면 목록을 아래로 내리세요)',ins3:'"추가"를 누르세요',ins3b:'홈 화면에 아이콘이 생겨요.',later:'나중에',ok:'알겠어요',insSafari:'아이폰에서는 Safari 로 이 사이트를 열어야 설치할 수 있어요.'},
 zh:{how:'查看方法',more:'更多应用',moreTitle:'Duriup 的更多应用',site:'在网站上查看全部 ›',open:'打开',close:'关闭',fb:'发送意见',fbTitle:'您的意见',fbSub:'哪里好用、哪里难用、还缺什么?一句话就很有帮助。',fbPh:'在这里写…',fbSend:'发送',fbOk:'谢谢!我们收到了您的意见。',fbFail:'暂时无法发送。请通过 WhatsApp 或电子邮件发送。',fbFirst:'请先写下您的意见。',fbEmpty:'请至少写几个字。',fbWa:'WhatsApp',fbMail:'电子邮件',fbOr:'或',insTitle:'在 iPhone 上安装',insSub:'像应用一样从主屏幕直接打开:',ins1:'点"分享"',ins1b:'(Safari 底部或顶部带箭头的方框)',ins2:'选择"添加到主屏幕"',ins2b:'(看不到就把列表往下滑)',ins3:'点"添加"',ins3b:'图标会出现在主屏幕上。',later:'以后再说',ok:'知道了',insSafari:'在 iPhone 上请用 Safari 打开本网站来安装。'}
};
var C={app:'',appName:'',lang:function(){return (document.documentElement.lang||'pt').slice(0,2).toLowerCase();}, /* 1.7.8: init 없이 stats 만 부르는 쪽은 <html lang> */track:function(){},houseUrl:'',houseFallback:null,formUrl:'',whatsapp:'5511955994522',email:'',stripMount:null,fbMount:null,iosGuide:true,rotateMs:6000,storePrefix:'dk_'};
var ADS=[],idx=0,timer=null;
function L(){var l=(C.lang&&C.lang())||'pt';return T[l]?l:'pt';}
function t(k){return T[L()][k]||T.pt[k]||k;}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(C.storePrefix+k);localStorage.setItem(C.storePrefix+k,v);}catch(e){return null;}}
function tr(ev,p){try{C.track(ev,p||{});}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function line(a){return (a.line&&(a.line[L()]||a.line.pt))||'';}
/* 보내기(POST JSON) — 시간 제한 [기획부 1130]: 망이 멈춰도 TIMEOUT 뒤 실패로 끝나 버튼이 다시 눌림 */
var TIMEOUT=12000;
function postJ(url,body){var ac=null,tm=null;try{ac=new AbortController();}catch(e){}
 var p=fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body),signal:ac?ac.signal:undefined});
 var to=new Promise(function(_,rej){tm=setTimeout(function(){var er=new Error('timeout');er.timeout=true;rej(er);try{ac&&ac.abort();}catch(e){}},C.sendTimeout||TIMEOUT);});
 return Promise.race([p,to]).then(function(r){clearTimeout(tm);if(!r.ok)throw new Error(r.status);return r;},function(e){clearTimeout(tm);throw e;});}
function okUrl(u){return typeof u==='string'&&/^https:\/\//.test(u);}

/* ── 모양: 앱의 색 변수가 있으면 따르고, 없으면 기본값 ── */
function css(){
 if(document.getElementById('dk-css'))return;
 var s=document.createElement('style');s.id='dk-css';
 s.textContent=
 '.dk-strip{display:flex;align-items:center;gap:8px;margin:14px 0 6px;padding:8px 10px;border:1px solid var(--bd,rgba(127,127,127,.22));border-radius:14px;background:var(--surf2,rgba(127,127,127,.06));font-size:13px;line-height:1.3}'+
 '.dk-ad{flex:1;min-width:0;min-height:44px;display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none}'+
 '.dk-ad img{width:30px;height:30px;border-radius:8px;flex:none;object-fit:cover;background:var(--surf3,rgba(127,127,127,.12))}'+
 '.dk-ad b{display:block;font-weight:700;line-height:1.25;word-break:keep-all;overflow-wrap:anywhere}'+
 '.dk-ad span{display:block;color:var(--t2,inherit);opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}'+
 '.dk-ad div{min-width:0;transition:opacity .25s}.dk-ad.fade div,.dk-ad.fade img{opacity:0}'+
 '.dk-btn{flex:none;border:1px solid var(--bd2,rgba(127,127,127,.3));background:transparent;color:inherit;border-radius:10px;padding:7px 10px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;min-height:44px}'+
 '.dk-fbbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--greenB,var(--bd2,rgba(127,127,127,.3)));background:var(--greenT,transparent);color:inherit;border-radius:12px;padding:10px 14px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}'+
 '.dk-ov,.dk-ovn{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px}'+
 '@media(min-width:600px){.dk-ov,.dk-ovn{align-items:center}}'+
 '.dk-sh{width:100%;max-width:440px;max-height:86vh;max-height:86dvh;overflow:auto;background:var(--bg2,var(--surf,#fff));color:var(--t1,#111);border-radius:20px;padding:18px 16px 16px;box-shadow:0 10px 40px rgba(0,0,0,.3);font-size:14px;line-height:1.45}'+
 '.dk-sh h3{margin:0 0 4px;font-size:18px}.dk-sh p.dk-sub{margin:0 0 12px;color:var(--t2,inherit);opacity:.9}'+
 '.dk-sh textarea{width:100%;box-sizing:border-box;min-height:110px;border:1px solid var(--dk-fi-bd,rgba(128,128,128,.55));border-radius:12px;padding:10px;font:inherit;font-size:16px;background:var(--surf2,transparent);color:inherit;resize:vertical}'+
 '.dk-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}'+
 '.dk-p{flex:1;min-height:44px;border:0;border-radius:12px;background:var(--green,#00a85a);color:var(--onAccent,#fff);font:inherit;font-weight:700;cursor:pointer;padding:0 14px;text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}'+
 '.dk-s{min-height:44px;border:1px solid var(--bd2,rgba(127,127,127,.35));border-radius:12px;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:0 14px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}'+
 '.dk-msg{margin-top:10px;font-weight:600}.dk-or{opacity:.7;font-size:12px;margin:12px 0 0}'+
 '.dk-list{display:flex;flex-direction:column;gap:8px}'+
 '.dk-site{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:8px;color:inherit;font-weight:600;text-decoration:underline}'+
 '.dk-item{display:flex;align-items:center;gap:12px;padding:10px;border:1px solid var(--bd,rgba(127,127,127,.22));border-radius:14px;color:inherit;text-decoration:none}'+
 '.dk-item img{width:44px;height:44px;border-radius:11px;flex:none;object-fit:cover}'+
 '.dk-item div{flex:1;min-width:0}.dk-item b{display:block}.dk-item span{display:block;font-size:12px;opacity:.8}'+
 '.dk-item em{font-style:normal;font-size:12px;font-weight:700;color:var(--green,#00a85a);flex:none}'+
 '.dk-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}'+
 '.dk-steps li{display:flex;gap:12px;align-items:flex-start}'+
 '.dk-ic{flex:none;width:48px;height:48px;border-radius:12px;background:var(--surf2,rgba(127,127,127,.08));border:1px solid var(--bd,rgba(127,127,127,.22));display:flex;align-items:center;justify-content:center;color:#0a84ff}'+
 '.dk-steps b{display:block}.dk-steps small{display:block;opacity:.75;font-size:12px}'+
 '.dk-ios{position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;max-width:440px;margin:0 auto;background:var(--bg2,var(--surf,#fff));color:var(--t1,#111);border:1px solid var(--bd2,rgba(127,127,127,.3));border-radius:16px;padding:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;font-size:13px}'+
 '.dk-ios div{flex:1}.dk-ios b{display:block;font-size:14px}';
 document.head.appendChild(s);
}
var IC_SHARE='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
var IC_ADD='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
var IC_OK='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

/* ── 띄우는 화면(시트) 하나 ── */
function sheet(html,onOpen,noNav,onClose){ // noNav(1.4.15): 뒤로 가기 칸을 남기지 않는 창 — 나가는 법 안내(여기서 뒤로 = 그대로 나감)
 var ov=document.createElement('div');ov.className=noNav?'dk-ovn':'dk-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
 ov.innerHTML='<div class="dk-sh">'+html+'</div>';
 function close(){if(!ov.parentNode)return;ov.parentNode.removeChild(ov);document.removeEventListener('keydown',key);if(!noNav)ovClosed(ov);if(onClose)onClose();}
 function key(e){if(e.key==='Escape'&&(noNav||!NAV.cw))close();}
 ov.addEventListener('click',function(e){if(e.target===ov||e.target.hasAttribute('data-dk-close'))close();});
 document.addEventListener('keydown',key);
 document.body.appendChild(ov);if(!noNav)ovOpened(ov,close); // 뒤로 가기 = 이 창만 닫기
 if(onOpen)onOpen(ov.firstChild,close);
 return close;
}

/* 1.4.16 아이폰 홈 화면 앱: 새 판으로 바뀐 직후 붙박이(sticky) 머리줄이 빈 채 남음 → 열린 뒤 2px 밀었다 되돌리면 그려짐 [Quantinho 1223, 아이폰 6s·iOS 15.8 실측]. 이미 내렸거나 글을 쓰는 중이면 안 함 */
function iosPaint(){if(iosPaint.on||!isIOS()||!standalone())return;iosPaint.on=true;
 function go(){var a=document.activeElement,y=window.scrollY;if(y>4||(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName)))return;window.scrollTo(0,y+2);setTimeout(function(){if(window.scrollY<=y+3)window.scrollTo(0,y);},60);}
 [400,1500,3000].forEach(function(ms){setTimeout(go,ms);});}

/* ── 1) 서로 광고 띠 + 우리 앱 더 보기 ── */
function pick(list){
 var no=[].concat(C.adsExclude||[]);/* 1.7.3 이 앱에서 안 보일 광고 id [KIL 1231] */
 return (list||[]).filter(function(a){return a&&a.live&&no.indexOf(String(a.id).replace(/^yt-/,''))<0&&no.indexOf(a.id)<0&&a.id!==C.app&&a.id!=='yt-'+C.app/* 1.5.8 자기 유튜브 채널도 뺌 [Cine 1227] */&&okUrl(a.url)&&a.name;});
}
function adHref(a){var u=a.url;try{var x=new URL(u);if(C.app&&!x.searchParams.get('utm_medium'))x.searchParams.set('utm_medium',C.app);u=x.toString();}catch(e){}return u;}
function renderStrip(){
 var m=C.stripMount;if(!m)return;
 if(!ADS.length){m.innerHTML='';return;}
 if(idx>=ADS.length)idx=0;
 var a=ADS[idx];
 m.innerHTML='<div class="dk-strip"><a class="dk-ad" target="_blank" rel="noopener"><img alt="" loading="lazy"><div><b></b><span></span></div></a><button type="button" class="dk-btn" data-dk-more></button></div>';
 fillAd(m,a);
 m.querySelector('[data-dk-more]').textContent=t('more');
 m.querySelector('[data-dk-more]').onclick=function(){openApps();};
 m.querySelector('.dk-ad').onclick=function(){tr('house_ad_click',{ad_id:ADS[idx]&&ADS[idx].id,place:'strip'});};
 if(NAV.opt.hist)hiUI();
}
function fillAd(m,a){
 var el=m.querySelector('.dk-ad');el.href=adHref(a);
 var im=el.querySelector('img');if(a.icon){im.src=a.icon;im.style.display='';}else im.style.display='none';im.alt=a.name;
 el.querySelector('b').textContent=a.name;el.querySelector('span').textContent=line(a);
}
function rotate(){
 if(ADS.length<2||!C.stripMount)return;
 var el=C.stripMount.querySelector('.dk-ad');if(!el)return;
 el.classList.add('fade');
 setTimeout(function(){idx=(idx+1)%ADS.length;fillAd(C.stripMount,ADS[idx]);el.classList.remove('fade');},260);
}
function openApps(){
 tr('house_more_open',{});
 var LS=ADS.filter(function(a){return !/^yt-/.test(a.id||'');}); // 유튜브 채널은 "Nossos canais" 에 있음 [KIL 1211, 1.4.7]
 var h='<h3>'+esc(t('moreTitle'))+'</h3><p class="dk-sub"></p><div class="dk-list">';
 LS.forEach(function(a,i){h+='<a class="dk-item" data-dk-i="'+i+'" target="_blank" rel="noopener"><img alt="" loading="lazy"><div><b></b><span></span></div><em>'+esc(t('open'))+' ›</em></a>';});
 h+='</div><a class="dk-site" href="'+esc(siteApps())+'" target="_blank" rel="noopener" data-dk-lsite>'+esc(t('site'))+'</a>'; /* 1.4.14 사이트 전체 목록 [기획부·KIL 1219] */
 h+='<div class="dk-row"><button type="button" class="dk-s" style="flex:1" data-dk-close>'+esc(t('close'))+'</button></div>';
 sheet(h,function(box){
  var ls=box.querySelector('[data-dk-lsite]');if(ls)ls.onclick=function(){tr('mais_row',{row:'site_apps'});};
  box.querySelectorAll('.dk-item').forEach(function(it){
   var a=LS[+it.getAttribute('data-dk-i')];it.href=adHref(a);
   var im=it.querySelector('img');if(a.icon)im.src=a.icon;else im.style.visibility='hidden';im.alt=a.name;
   it.querySelector('b').textContent=a.name;it.querySelector('span').textContent=line(a);
   it.onclick=function(){tr('house_ad_click',{ad_id:a.id,place:'more'});};
  });
 });
}
function loadAds(){
 if(C.houseFallback)ADS=pick(C.houseFallback);
 renderStrip();
 if(!C.houseUrl)return;
 try{fetch(C.houseUrl,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(j){
  var list=pick(j&&j.ads);if(list.length){ADS=list;idx=0;renderStrip();}
 }).catch(function(){});}catch(e){}
}

/* ── 2) 의견 보내기 ── */
function waHref(text){var n=String(C.whatsapp||'').replace(/\D/g,'');return n?'https://wa.me/'+n+'?text='+encodeURIComponent('['+(C.appName||C.app)+'] '+(text||'')):'';} // 받는 쪽이 어느 앱 의견인지 알게 앞에 [앱 이름]
function mailHref(text){return C.email?'mailto:'+C.email+'?subject='+encodeURIComponent((C.appName||C.app)+' — '+t('fbTitle'))+'&body='+encodeURIComponent(text||''):'';}
function openFeedback(from){
 tr('feedback_open',{from:from||''});
 var h='<h3>'+esc(t('fbTitle'))+'</h3><p class="dk-sub">'+esc(t('fbSub'))+'</p>';
 h+='<textarea maxlength="2000" placeholder="'+esc(t('fbPh'))+'"></textarea>'; // 1.4.11: 폼 주소가 없어도 늘 글 칸 [KIL 1214]
 if(C.formUrl)h+='<div class="dk-row"><button type="button" class="dk-p" data-dk-send>'+esc(t('fbSend'))+'</button></div>';
 h+='<div class="dk-msg" aria-live="polite"></div>';
 var alt='';
 if(C.whatsapp)alt+='<a class="dk-s" data-dk-wa target="_blank" rel="noopener">'+esc(t('fbWa'))+'</a>';
 if(C.email)alt+='<a class="dk-s" data-dk-mail>'+esc(t('fbMail'))+'</a>';
 if(alt)h+=(C.formUrl?'<p class="dk-or">'+esc(t('fbOr'))+'</p>':'')+'<div class="dk-row" style="margin-top:6px">'+alt+'</div>';
 h+='<div class="dk-row"><button type="button" class="dk-s" style="flex:1" data-dk-close>'+esc(t('close'))+'</button></div>'; // 닫기는 맨 아래 한 곳 [KIL 1211, 1.4.7]
 sheet(h,function(box,close){
  var ta=box.querySelector('textarea'),msg=box.querySelector('.dk-msg');
  function cur(){return ta?ta.value.trim():'';}
  var wa=box.querySelector('[data-dk-wa]'),ml=box.querySelector('[data-dk-mail]');
  function sync(){var ok=cur().length>=3;[wa,ml].forEach(function(a){if(a){a.setAttribute('aria-disabled',ok?'false':'true');a.style.opacity=ok?'':'.55';}});if(wa)wa.href=waHref(cur());if(ml)ml.href=mailHref(cur());if(ok&&msg&&msg.textContent===t('fbFirst'))msg.textContent='';}
  function need(ev){if(cur().length>=3)return true;if(ev)ev.preventDefault();msg.textContent=t('fbFirst');try{ta.focus();}catch(e){}tr('feedback_empty',{});return false;} // 빈 글로 WhatsApp·이메일 열지 않음
  sync();if(ta){ta.addEventListener('input',sync);setTimeout(function(){try{ta.focus();}catch(e){}},50);}
  if(wa)wa.onclick=function(ev){if(!need(ev))return false;tr('feedback_whatsapp',{});};
  if(ml)ml.onclick=function(ev){if(!need(ev))return false;tr('feedback_email',{});};
  var sb=box.querySelector('[data-dk-send]');
  if(sb)sb.onclick=function(){
   var v=cur();if(v.length<3){msg.textContent=t('fbEmpty');ta.focus();return;}
   sb.disabled=true;msg.textContent='…';
   postJ(C.formUrl,
    {_subject:(C.appName||C.app)+' — opinião / feedback',tipo:'feedback',app:C.app,mensagem:v,idioma:L(),pagina:location.pathname+location.search,instalado:standalone()?'sim':'nao'})
   .then(function(){msg.textContent=t('fbOk');ta.value='';ta.disabled=true;sb.style.display='none';tr('feedback_sent',{lang:L()});})
   .catch(function(e){msg.textContent=t('fbFail');sb.disabled=false;tr('feedback_fail',{why:e&&e.timeout?'timeout':'error'});});
  };
 });
}
function renderFbButton(){
 var m=C.fbMount;if(!m)return;
 m.innerHTML='<button type="button" class="dk-fbbtn">💬 <span></span></button>';
 m.querySelector('span').textContent=t('fb');
 m.firstChild.onclick=function(){openFeedback('button');};
}

/* ── 3) 아이폰 "홈 화면에 추가" 안내 ── */
function isIOS(){var u=navigator.userAgent||'';return /iPhone|iPad|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function standalone(){try{return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}catch(e){return false;}}
function isSafari(){var u=navigator.userAgent||'';return /Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\//.test(u);}
// 1.4.4 [기획부·KIL 1208]: 아이폰은 한 번에 설치하는 단추가 없다 → 브라우저·판마다 맞는 3단계.
// 사파리 26 은 이름표의 iOS 숫자를 18_6 에 묶어 둠 → 판은 Version/26 으로 가린다(WebKit 버그 298260). 사파리 26 기본(Compact) 화면은 공유가 ⋯ 안.
// iOS 16.4 부터 크롬·엣지·파이어폭스 iOS 도 공유 → 홈 화면에 추가가 됨(WebKit 블로그 13878). 앱 안 브라우저만 "사파리로 열기".
var IOSK={ios:1,ios26:1,ios18:1,iosbr:1,iosin:1};
var IC_MORE='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
function safariVer(){var m=/Version\/(\d+)/.exec(navigator.userAgent||'');return m?+m[1]:0;}
function iosKind(){var u=navigator.userAgent||'';if(INAPP.test(u)||/GSA\/|OPiOS|DuckDuckGo/.test(u))return 'iosin';if(/CriOS|EdgiOS|FxiOS/.test(u))return 'iosbr';return isSafari()?'ios':'iosin';}
function iosGuide(from,k){
 k=k||(DKENV&&IOSK[DKENV]?DKENV:iosKind());
 tr('ios_guide_open',{from:from||'',kind:k});ls('ios_seen',String(Date.now())); // 안내를 본 사람은 첫 화면 띠 7일 쉼
 var fin='<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-p" data-dk-close style="width:100%">'+esc(t('ok'))+'</button></div>';
 if(k==='iosin'){
  var sf=iosMajor()>=17?'<a class="dk-p" data-dk-safari href="'+esc('x-safari-'+cleanUrl())+'" style="display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;margin-top:8px;text-decoration:none">'+esc(ti('sf'))+'</a>':''; // 1.4.8: iOS 17+ 는 x-safari-https:// 로 사파리가 바로 열림
  sheet('<h3>'+esc(ti('iT'))+'</h3><p class="dk-sub">'+esc(ti('iS'))+'</p>'+sf+'<button type="button" class="dk-btn" data-dk-copy style="width:100%;margin-top:8px">'+esc(ti('copy'))+'</button>'+
   '<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>',function(b){
   var c=b.querySelector('[data-dk-copy]');if(c)c.onclick=function(){copyT(cleanUrl(),function(){mtoast(ti('copiedI'),true);});tr('install_copy',{kind:k});};});
  renderInstallBits();return;}
 var gu=guest()?1:0,br=k==='iosbr',v26=k==='ios26'||(k==='ios'&&safariVer()>=26);
 function st(ic,n,b,sm){return '<li><span class="dk-ic'+(ic.length>1?' dk-ic2':'')+'">'+ic.join('')+'</span><div><b>'+n+'. '+esc(ti(b))+'</b><small>'+esc(ti(sm))+'</small></div></li>';}
 var h='<h3>'+esc(ti('gT'))+'</h3><p class="dk-sub">'+esc(ti(gu?'giS':br?'gSb':'gS'))+'</p>'+(C.avisoIcone===false?'':'<p class="dk-sub"><b>'+esc(ti('iO'))+'</b></p>')+'<ol class="dk-steps">'+
  (gu?st(['<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><path d="M16.500 7.500l-3 6-6 3 3-6z"/></svg>'],1,'gi0','gi0b'):'')+ // 1.4.18: 홈 화면 앱 안에서 열린 창(앱 안 사파리)의 공유에는 "홈 화면에 추가"가 없음 [아이폰 iOS 15 실측 1225] → 나침반으로 사파리부터
  (br?st([IC_SHARE],1+gu,'b1','b1b'):v26?st([IC_MORE,IC_SHARE],1+gu,'g1','g1b'):st([IC_SHARE],1+gu,'g1o','g1ob'))+
  st([IC_ADD],2+gu,'g2','g2b')+st([IC_OK],3+gu,v26?'g3':'g3o',br?'b3b':'g3b')+'</ol>'+
  '<p class="dk-after">'+esc(ti('after'))+'</p>'+fin;
 sheet(h);renderInstallBits();
}
function iosNudge(){
 if(!C.iosGuide||!isIOS()||standalone())return;
 var last=+(ls('ios_seen')||0);if(Date.now()-last<7*864e5)return;
 setTimeout(function(){
  if(document.querySelector('.dk-ov,.dk-ios'))return;
  var b=document.createElement('div');b.className='dk-ios';
  b.innerHTML='<span class="dk-ic">'+IC_ADD+'</span><div class="dk-tx"><b></b><span></span></div><button type="button" class="dk-btn" data-dk-x></button><button type="button" class="dk-p" style="flex:none" data-dk-go></button>';
  b.querySelector('b').textContent=t('insTitle');b.querySelector('.dk-tx span').textContent=t('insSub');
  b.querySelector('[data-dk-x]').textContent=t('later');b.querySelector('[data-dk-go]').textContent=t('how');
  function done(){ls('ios_seen',String(Date.now()));if(b.parentNode)b.parentNode.removeChild(b);}
  b.querySelector('[data-dk-x]').onclick=function(){done();tr('ios_guide_later',{});};
  b.querySelector('[data-dk-go]').onclick=function(){done();iosGuide('nudge');};
  document.body.appendChild(b);tr('ios_guide_shown',{});
 },4000);
}

/* ── 4) Mais(더보기) 탭 틀 [1128 KIL: 모든 앱이 같은 구조·순서·모양] ──
 * 칸 순서(바꾸지 않음): 1 제목 · 2 앱 고유 설정 바로가기(있으면) · 3 의견 보내기 · 4 친구에게 알리기(QR·초대글)
 *  · 5 새 소식 알림(이메일) · 6 공식 이메일(복사) · 7 이메일로 연락(종류·이름·메시지) · 8 우리 채널 · 9 처리방침(있으면)
 * 모양 = SorteMax Contato 탭(1127) 그대로. 앱이 넘기는 것: 이름·링크·설정 바로가기·초대글. 나머지는 여기서 정함. */
var TM={
 pt:{"title":"Fale Conosco","sub":"Sugestões, bugs ou parcerias","shTitle":"Indique o {app} para um amigo","shSub":"Para baixar o app, aponte a câmera do celular para o QR code:","shOr":"Ou envie o convite pelo WhatsApp ou outro app. Esta é a mensagem que seu amigo vai receber:","shCopy":"📋 Copiar convite","shWa":"WhatsApp","shMore":"📤 Outros apps","shCopied":"Convite copiado! Agora cole no WhatsApp ou em outro app e envie.","ntTitle":"🔔 Avisos de novidades","ntSub":"Quer saber quando sair uma versão nova ou uma novidade do {app}? Deixe seu e-mail uma vez só.","ntPh":"seu@email.com","ntBtn":"Quero avisos","ntNote":"Opcional. Só avisos de novidades do app, sem spam. Para sair, escreva para {mail}.","ntDone":"✅ Pronto! Vamos te avisar das novidades.","ntBad":"Confira o e-mail digitado.","ntFail":"Não foi possível enviar agora. Verifique a internet e tente de novo.","mailLbl":"E-mail oficial","copy":"Copiar","copied":"Copiado! ✅","tipo":"Tipo","ctSug":"💡 Sugestão","ctBug":"🐛 Bug","ctPar":"🤝 Parceria","ctOut":"💬 Outro","nome":"Nome","nomePh":"Seu nome","msg":"Mensagem","msgPh":"Conte tudo! Cada feedback nos ajuda...","send":"Enviar por e-mail","note":"Abre o seu app de e-mail com a mensagem pronta para {mail}","channels":"Nossos Canais","chDuriup":"Cripto, ações e mercados financeiros","chSogno":"Música italiana vintage dos anos 60","chCine":"Trilhas sonoras do cinema","mailSubj":"[{app}] {t} de {n}","fillAll":"Preencha nome e mensagem.","mailOpen":"Abrindo seu app de e-mail…","priv":"Privacidade"},
 es:{"title":"Contáctanos","sub":"Sugerencias, errores o alianzas","shTitle":"Recomienda {app} a un amigo","shSub":"Para descargar la app, apunta la cámara del celular al código QR:","shOr":"O envía la invitación por WhatsApp u otra app. Este es el mensaje que recibirá tu amigo:","shCopy":"📋 Copiar invitación","shWa":"WhatsApp","shMore":"📤 Otras apps","shCopied":"¡Invitación copiada! Ahora pégala en WhatsApp u otra app y envíala.","ntTitle":"🔔 Avisos de novedades","ntSub":"¿Quieres saber cuándo sale una nueva versión o novedad de {app}? Deja tu correo una sola vez.","ntPh":"tu@email.com","ntBtn":"Quiero avisos","ntNote":"Opcional. Solo avisos de novedades de la app, sin spam. Para salir, escribe a {mail}.","ntDone":"✅ ¡Listo! Te avisaremos de las novedades.","ntBad":"Revisa el correo que escribiste.","ntFail":"No se pudo enviar ahora. Revisa tu internet e inténtalo de nuevo.","mailLbl":"E-mail oficial","copy":"Copiar","copied":"¡Copiado! ✅","tipo":"Tipo","ctSug":"💡 Sugerencia","ctBug":"🐛 Error","ctPar":"🤝 Alianza","ctOut":"💬 Otro","nome":"Nombre","nomePh":"Tu nombre","msg":"Mensaje","msgPh":"¡Cuéntanos todo! Cada comentario nos ayuda...","send":"Enviar por e-mail","note":"Abre tu app de e-mail con el mensaje listo para {mail}","channels":"Nuestros Canales","chDuriup":"Cripto, acciones y mercados financieros","chSogno":"Música italiana vintage de los años 60","chCine":"Bandas sonoras del cine","mailSubj":"[{app}] {t} de {n}","fillAll":"Completa nombre y mensaje.","mailOpen":"Abriendo tu app de e-mail…","priv":"Privacidad"},
 en:{"title":"Contact Us","sub":"Suggestions, bugs or partnerships","shTitle":"Share {app} with a friend","shSub":"To download the app, point your phone camera at the QR code:","shOr":"Or send the invite via WhatsApp or another app. This is the message your friend will get:","shCopy":"📋 Copy invite","shWa":"WhatsApp","shMore":"📤 Other apps","shCopied":"Invite copied! Now paste it into WhatsApp or another app and send.","ntTitle":"🔔 Update notices","ntSub":"Want to know when a new version or feature of {app} comes out? Leave your email just once.","ntPh":"you@email.com","ntBtn":"Notify me","ntNote":"Optional. Only app news, no spam. To unsubscribe, write to {mail}.","ntDone":"✅ Done! We'll let you know about updates.","ntBad":"Please check the email you typed.","ntFail":"Couldn't send right now. Check your internet and try again.","mailLbl":"Official e-mail","copy":"Copy","copied":"Copied! ✅","tipo":"Type","ctSug":"💡 Suggestion","ctBug":"🐛 Bug","ctPar":"🤝 Partnership","ctOut":"💬 Other","nome":"Name","nomePh":"Your name","msg":"Message","msgPh":"Tell us everything! Every bit of feedback helps...","send":"Send by e-mail","note":"Opens your e-mail app with the message ready for {mail}","channels":"Our Channels","chDuriup":"Crypto, stocks and financial markets","chSogno":"Vintage Italian music from the 60s","chCine":"Movie soundtracks","mailSubj":"[{app}] {t} from {n}","fillAll":"Please fill in your name and message.","mailOpen":"Opening your e-mail app…","priv":"Privacy"},
 ko:{"title":"문의하기","sub":"제안, 오류 신고, 제휴","shTitle":"친구에게 {app} 알려주기","shSub":"앱을 받으려면 휴대폰 카메라로 QR 코드를 비추세요:","shOr":"또는 왓츠앱이나 다른 앱으로 초대 메시지를 보내세요. 친구가 받게 될 메시지예요:","shCopy":"📋 초대 메시지 복사","shWa":"왓츠앱","shMore":"📤 다른 앱","shCopied":"초대 메시지를 복사했어요! 왓츠앱이나 다른 앱에 붙여 넣어 보내세요.","ntTitle":"🔔 새 소식 알림","ntSub":"{app} 새 버전이나 새 기능이 나오면 알려 드릴까요? 이메일을 한 번만 남겨 주세요.","ntPh":"이메일 주소","ntBtn":"알림 받기","ntNote":"선택 사항이에요. 앱 새 소식만 보내고 스팸은 없어요. 그만 받으려면 {mail} 로 알려 주세요.","ntDone":"✅ 등록했어요! 새 소식이 있으면 알려 드릴게요.","ntBad":"입력한 이메일을 확인해 주세요.","ntFail":"지금은 보낼 수 없어요. 인터넷을 확인하고 다시 해 주세요.","mailLbl":"공식 이메일","copy":"복사","copied":"복사됨! ✅","tipo":"유형","ctSug":"💡 제안","ctBug":"🐛 오류","ctPar":"🤝 제휴","ctOut":"💬 기타","nome":"이름","nomePh":"이름","msg":"메시지","msgPh":"무엇이든 알려 주세요! 모든 의견이 도움이 됩니다...","send":"이메일로 보내기","note":"메일 앱이 열리고 {mail} 로 보낼 내용이 채워집니다","channels":"우리 채널","chDuriup":"코인·주식·금융 시장","chSogno":"60년대 이탈리아 빈티지 음악","chCine":"영화 음악","mailSubj":"[{app}] {t} - {n}","fillAll":"이름과 메시지를 입력하세요.","mailOpen":"메일 앱을 여는 중…","priv":"개인정보"},
 zh:{"title":"联系我们","sub":"建议、问题反馈或合作","shTitle":"把 {app} 推荐给朋友","shSub":"要下载 App,用手机相机扫描二维码:","shOr":"或者用 WhatsApp、微信等 App 发送邀请。这是朋友会收到的消息:","shCopy":"📋 复制邀请","shWa":"WhatsApp","shMore":"📤 其他 App","shCopied":"邀请已复制!粘贴到 WhatsApp、微信等 App 里发送吧。","ntTitle":"🔔 新消息通知","ntSub":"想知道 {app} 出了新版本或新功能吗?留一次邮箱就行。","ntPh":"你的邮箱","ntBtn":"我要通知","ntNote":"可选。只发 App 的新消息,不发垃圾邮件。不想再收,请写信到 {mail}。","ntDone":"✅ 好了!有新消息我们会通知你。","ntBad":"请检查你输入的邮箱。","ntFail":"现在发送不了。请检查网络后再试。","mailLbl":"官方邮箱","copy":"复制","copied":"已复制!✅","tipo":"类型","ctSug":"💡 建议","ctBug":"🐛 问题","ctPar":"🤝 合作","ctOut":"💬 其他","nome":"名字","nomePh":"你的名字","msg":"留言","msgPh":"想说什么都可以!每条意见都对我们有帮助...","send":"用邮件发送","note":"会打开你的邮件 App,内容已填好,发往 {mail}","channels":"我们的频道","chDuriup":"加密货币、股票和金融市场","chSogno":"60 年代意大利复古音乐","chCine":"电影原声音乐","mailSubj":"[{app}] {t} - {n}","fillAll":"请填写名字和留言。","mailOpen":"正在打开邮件 App…","priv":"隐私"}
};
var MC={mount:null,settings:[],shareUrl:'',shareQr:'',shareText:null,shareTitle:'',notifyUrl:'',notifyKey:'',onNotify:null,version:'',privacyUrl:'',channels:null,toast:null};
var CH=[
 {name:'Duriup',url:'https://www.youtube.com/@Duriup',icon:'https://sortemax.duriup.com.br/icons/duriup-yt.png',d:'chDuriup'},
 {name:"Sogno d'Argento",url:'https://www.youtube.com/@sognodargento',icon:'https://yt3.ggpht.com/YJG6FUluNtYyUiEe6lu3ceB7Sw0NM9IWGizTJePffpjFCkbCMTJQi2Dl6_mvqUMd-9IKGGfW7A=s600-c-k-c0x00ffffff-no-rj-rp-mo',d:'chSogno'},
 {name:'Cinema Ballad',url:'https://www.youtube.com/@CinemaBallad',icon:'https://sortemax.duriup.com.br/icons/cinema-ballad.jpg',d:'chCine'}
];
var DOMS=['gmail.com','hotmail.com','outlook.com','icloud.com','yahoo.com.br','yahoo.com','live.com','uol.com.br','bol.com.br','naver.com'];
function tm(k,v){var s=(TM[L()]&&TM[L()][k]);if(s===undefined)s=TM.pt[k];if(s===undefined)return k;
 s=s.split('{app}').join(C.appName||C.app).split('{mail}').join(C.email||'');
 if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function lab(x){return typeof x==='string'?x:(x&&(x[L()]||x.pt))||'';}
function mtoast(m,long){if(MC.toast){try{MC.toast(m,long);return;}catch(e){}}
 var x=document.getElementById('dk-toast');if(!x){x=document.createElement('div');x.id='dk-toast';x.className='dk-m-toast';document.body.appendChild(x);}
 x.textContent=m;x.classList.add('on');clearTimeout(mtoast._t);mtoast._t=setTimeout(function(){x.classList.remove('on');},long?3500:1900);}
// 1.4.8 [기획부 1212]: 복사 = clipboard → 아이폰도 되는 선택 복사 → 둘 다 막히면(앱 안 브라우저) "복사했어요" 없이 글 상자(길게 눌러 복사)
function copyT(txt,done){var ok=function(){done&&done();};
 var fb=function(){var ta=document.createElement('textarea'),r=false;ta.value=txt;ta.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';ta.contentEditable='true';ta.readOnly=false;document.body.appendChild(ta);ta.focus();
  try{var rg=document.createRange();rg.selectNodeContents(ta);var sl=getSelection();sl.removeAllRanges();sl.addRange(rg);}catch(e){}
  try{ta.setSelectionRange(0,txt.length);r=document.execCommand('copy');}catch(e){r=false;}document.body.removeChild(ta);
  if(r)ok();else{tr('copy_box',{});copyBox(txt);}};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(fb);else fb();}
function copyBox(txt){sheet('<h3>'+esc(ti('cpT'))+'</h3><p class="dk-sub">'+esc(ti('cpS'))+'</p><textarea data-dk-cpybox readonly rows="4" style="width:100%;box-sizing:border-box;font-size:16px;padding:10px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;resize:none">'+esc(txt)+'</textarea>'+
 '<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>',function(b){var ta=b.querySelector('textarea');setTimeout(function(){try{ta.focus();ta.setSelectionRange(0,txt.length);}catch(e){}},200);});}
// 1.4.8: 앱 안 브라우저(아이폰 QR 앱·인스타 등 WKWebView, 안드로이드 wv) — 새 창이 안 열림. 홈 화면 앱·사파리·크롬은 아님
function inApp(){if(DKENV)return DKENV==='inapp'||DKENV==='iosin';try{if(standalone())return false;}catch(e){}
 var u=navigator.userAgent||'';if(isIOS())return iosKind()==='iosin';return /Android/i.test(u)&&INAPP.test(u);}
function iosMajor(){var m=/OS (\d+)_/.exec(navigator.userAgent||'');return m?+m[1]:0;}
function inAppLinks(){ // kit 가 만든 새 창 링크(다른 앱·채널·초대 WhatsApp·소개)만 같은 탭으로. 앱이 먼저 막았으면(defaultPrevented) 손대지 않음
 document.addEventListener('click',function(e){if(e.defaultPrevented||!inApp())return;
  var a=e.target.closest&&e.target.closest('a[target=_blank]');if(!a||!a.closest('.dk-ov,.dk-strip,.dk-m,.dk-l,.dk-ibar,.dk-next'))return;
  var h=a.getAttribute('href')||'';if(!/^(https?:|mailto:|tel:)/.test(h))return;
  e.preventDefault();tr('inapp_same_tab',{});location.href=a.href;});}
function shareTxt(){var s=MC.shareText;return typeof s==='function'?String(s(L())||''):(s?lab(s):'');}
function notified(){if(!MC.notifyKey)return ls('notify')==='1';try{return !!localStorage.getItem(MC.notifyKey);}catch(e){return false;}}
function setNotified(){if(!MC.notifyKey)ls('notify','1');else try{localStorage.setItem(MC.notifyKey,'1');}catch(e){}}
function cssMais(){
 if(document.getElementById('dk-css-m'))return;
 var s=document.createElement('style');s.id='dk-css-m';
 // 값은 SorteMax index.html(.card·.share-card·.notify-*·.mail-box·.contact-form·.slink·.btn-*·.fi) 그대로, 변수가 없는 앱은 뒤 기본값
 var G='var(--green,#00a85a)',BD='var(--bd,rgba(127,127,127,.18))',S2='var(--surf2,rgba(127,127,127,.06))',S3='var(--surf3,rgba(127,127,127,.12))',T1='var(--t1,inherit)',T2='var(--t2,inherit)',T3='var(--t3,#8aa197)',GT='var(--greenT,rgba(0,168,90,.10))',GB='var(--greenB,rgba(0,168,90,.35))',TF='var(--tf,all .15s ease-out)',FB='var(--dk-fi-bd,rgba(128,128,128,.55))';
 s.textContent=
 ':where(.dk-m,.dk-m *){margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}'+ // :where = 힘 0, 다른 부품 규칙을 덮지 않음
 ':where(.dk-m) :where(button,input,select,textarea){font-family:inherit}:where(.dk-m) button{touch-action:manipulation}'+
 '.dk-m{line-height:1.55;color:'+T1+'}'+
 '.dk-m-card{background:var(--surf,rgba(127,127,127,.04));border:1px solid '+BD+';border-radius:20px;padding:18px;box-shadow:var(--sh,0 8px 28px rgba(16,48,32,.10))}'+
 '.dk-m-card h3{font-family:\'Outfit\',sans-serif;font-size:1.12rem;font-weight:700;color:'+T1+';letter-spacing:-.02em}'+
 '.dk-m-card .dk-m-sub{font-size:.85rem;color:'+T2+';margin-top:2px;margin-bottom:12px}'+
 '.dk-m-col{display:flex;flex-direction:column;gap:14px}'+
 '.dk-m-box{background:'+S2+';border:1px solid '+BD+';border-radius:16px;padding:14px}'+
 '.dk-m-share{text-align:center}'+
 '.dk-m-share .dk-m-qr{width:168px;height:168px;margin:6px auto 10px;background:#fff;border-radius:16px;padding:10px;border:1px solid '+BD+';display:block}'+
 '.dk-m-link{font-size:.78rem;color:'+G+';word-break:break-all;font-weight:600;text-decoration:underline;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 6px}'+
 '.dk-m-msg{text-align:left;font-size:.84rem;color:'+T1+';background:'+S2+';border:1px dashed '+GB+';border-radius:12px;padding:10px 12px;margin:10px 0;white-space:pre-line;word-break:break-word}'+
 '.dk-m-msg .dk-m-u{color:'+G+';font-weight:600;text-decoration:underline;word-break:break-all}'+
 '.dk-m-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dk-m-acts .dk-m-p{grid-column:1/-1}'+
 '.dk-m-p{background:linear-gradient(135deg,'+G+' 0%,var(--green2,#008549) 100%);border:none;outline:none;color:var(--onAccent,#fff);font-family:\'Outfit\',sans-serif;font-size:1rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;min-height:52px;padding:14px 20px;border-radius:15px;cursor:pointer;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,180,90,.28);transition:var(--ts,all .3s cubic-bezier(.25,.8,.25,1));width:100%}'+
 '.dk-m-p:active{transform:scale(.98)}.dk-m-p:disabled{background:'+T3+';color:rgba(255,255,255,.75);box-shadow:none;cursor:not-allowed}'+
 '.dk-m-s{background:'+S2+';border:1px solid '+BD+';color:'+T1+';font-size:.82rem;font-weight:600;min-height:44px;padding:6px 12px;border-radius:10px;cursor:pointer;transition:'+TF+'}.dk-m-s:active{background:'+S3+'}'+
 '.dk-m-wa{background:#25d366;color:#04140b;border:none;font-weight:700;min-height:46px;border-radius:13px;font-size:.92rem;cursor:pointer;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:6px}'+
 '.dk-m-fi{width:100%;background:'+S2+';border:1px solid '+FB+';border-radius:12px;color:'+T1+';font-size:16px;padding:11px 13px;outline:none;transition:'+TF+'}.dk-m-fi:focus{border-color:'+G+';box-shadow:0 0 0 3px '+GT+'}'+ // 1128 OrcaPix 건의: 테두리가 바탕과 구분되게
 '.dk-m-fi option{background:var(--bg2,var(--surf,#fff));color:'+T1+'}textarea.dk-m-fi{resize:vertical;min-height:96px}'+
 '.dk-m-nrow{display:flex;flex-direction:column;gap:8px;margin-top:12px}.dk-m-nrow .dk-m-fi{width:100%;min-height:54px;font-size:max(16px,1.05rem);padding:12px 14px}.dk-m-nrow .dk-m-p{min-height:52px}'+
 '.dk-m-sug{display:none;flex-direction:column;background:var(--surf,#fff);border:1px solid '+GB+';border-radius:12px;overflow:hidden;margin-top:-4px}.dk-m-sug.on{display:flex}'+
 '.dk-m-sug button{border:none;border-bottom:1px solid '+BD+';background:transparent;color:'+T1+';text-align:left;padding:12px 14px;font-size:1rem;min-height:46px;cursor:pointer}.dk-m-sug button:last-child{border-bottom:none}.dk-m-sug button b{color:'+G+'}'+
 '.dk-m-nnote{font-size:.74rem;color:'+T3+';margin-top:8px}.dk-m-ndone{display:none;margin-top:10px;font-size:.88rem;color:'+G+';font-weight:600}'+
 '.dk-m-beta{display:flex;align-items:flex-start;gap:10px;margin-top:10px;font-size:.9rem;line-height:1.4;min-height:44px;align-items:center;cursor:pointer}.dk-m-beta input{flex:none;width:22px;height:22px;margin:0}'+
 '.dk-m-bhint{display:none;font-size:.84rem;margin:2px 0 0;font-weight:600}.dk-m-ntf.beta .dk-m-bhint{display:block}'+
 '.dk-m-bmore{display:none;margin-top:8px;min-height:44px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:.88rem;text-decoration:underline;text-align:left;cursor:pointer}.dk-m-ntf.done .dk-m-bmore{display:block}'+
 '.dk-m-ntf.done .dk-m-nrow,.dk-m-ntf.done .dk-m-nnote,.dk-m-ntf.done .dk-m-beta,.dk-m-ntf.done .dk-m-bhint{display:none}.dk-m-ntf.done .dk-m-ndone{display:block}'+
 '.dk-m-mail{display:flex;align-items:center;justify-content:space-between;gap:10px;background:'+GT+';border:1px solid '+GB+';border-radius:14px;padding:12px 14px}'+
 '.dk-m-mail a{color:'+G+';font-weight:700;font-size:.95rem;text-decoration:none;word-break:break-all;display:inline-flex;align-items:center;min-height:44px}.dk-m-mail small{display:block;color:'+T2+';font-size:.72rem}'+
 '.dk-m-copy{background:'+GT+';border:1px solid '+GB+';color:'+G+';font-size:.78rem;font-weight:700;min-height:44px;padding:4px 14px;border-radius:10px;cursor:pointer;white-space:nowrap}'+
 '.dk-m-form{display:flex;flex-direction:column;gap:10px}.dk-m-fg{display:flex;flex-direction:column;gap:5px}.dk-m-fg label{font-size:.82rem;color:'+T2+';font-weight:500}'+
 '.dk-m-fnote{font-size:.74rem;color:'+T3+';text-align:center}'+
 '.dk-m-lbl{font-size:.78rem;font-weight:700;color:'+T2+';margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em}'+
 '.dk-m-list{display:flex;flex-direction:column;gap:8px;margin-top:4px}'+
 '.dk-m-row{display:flex;align-items:center;gap:12px;padding:10px 14px;min-height:58px;background:'+S2+';border:1px solid '+BD+';border-radius:14px;text-decoration:none;color:'+T1+';transition:'+TF+';width:100%;font-size:inherit;text-align:left;cursor:pointer}.dk-m-row:active{background:'+S3+'}'+
 '.dk-m-row img{width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#fff;border:1px solid '+BD+'}'+
 '.dk-m-row strong{display:block;font-size:.9rem;font-weight:600}.dk-m-row span{font-size:.76rem;color:'+T2+';word-break:break-all}'+
 '.dk-m-ic{width:40px;height:40px;border-radius:50%;background:'+GT+';display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0}'+
 '.dk-m-row .dk-m-go{margin-left:auto;color:'+T3+';font-size:1.1rem}'+
 '.dk-m-foot{text-align:center;font-size:.78rem}.dk-m-foot a{color:'+T2+';display:inline-flex;align-items:center;min-height:44px;padding:0 10px}'+
 '.dk-m-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);background:'+T1+';color:var(--bg,#fff);font-size:.84rem;font-weight:600;padding:10px 16px;border-radius:12px;opacity:0;pointer-events:none;transition:all .3s;z-index:9999;max-width:90vw;text-align:center}.dk-m-toast.on{opacity:1;transform:translate(-50%,0)}';
 document.head.appendChild(s);
}
function renderMaisBox(){ // 1.3 큰 상자 모양(남겨 둠)
 var m=MC.mount;if(!m)return;
 // 언어를 바꿔 다시 그릴 때 적던 글은 남김
 var keep={};m.querySelectorAll('[data-dk-k]').forEach(function(e){keep[e.getAttribute('data-dk-k')]=e.value;});
 var h='<div class="dk-m"><div class="dk-m-card"><h3>'+esc(tm('title'))+'</h3><p class="dk-m-sub">'+esc(tm('sub'))+'</p>';
 if(MC.settings&&MC.settings.length){h+='<div class="dk-m-list" style="margin:0 0 14px">';
  MC.settings.forEach(function(x,i){h+=(x.href?'<a class="dk-m-row" href="'+esc(x.href)+'"':'<button type="button" class="dk-m-row"')+' data-dk-set="'+i+'"><div class="dk-m-ic">'+esc(x.icon||'⚙️')+'</div><div><strong>'+esc(lab(x.label))+'</strong>'+(x.sub?'<span>'+esc(lab(x.sub))+'</span>':'')+'</div><span class="dk-m-go">›</span>'+(x.href?'</a>':'</button>');});
  h+='</div>';}
 h+='<div style="margin:0 0 14px"><button type="button" class="dk-fbbtn" data-dk-m-fb>💬 <span>'+esc(t('fb'))+'</span></button></div><div class="dk-m-col">';
 if(MC.shareUrl){var su=MC.shareUrl.replace(/^https?:\/\//,'').replace(/\/$/,'');
  h+='<div class="dk-m-box dk-m-share"><h3>'+esc(tm('shTitle'))+'</h3><p class="dk-m-sub" style="margin-bottom:4px">'+esc(tm('shSub'))+'</p>'+
  (MC.shareQr?'<img class="dk-m-qr" src="'+esc(MC.shareQr)+'" alt="QR code" width="168" height="168">':'')+
  '<a class="dk-m-link" href="'+esc(MC.shareUrl)+'" target="_blank" rel="noopener">'+esc(su)+'</a>'+
  '<p class="dk-m-sub" style="margin:12px 0 0">'+esc(tm('shOr'))+'</p><div class="dk-m-msg" data-dk-m-smsg></div>'+
  '<div class="dk-m-acts"><button class="dk-m-p" data-dk-m-scopy><span>'+esc(tm('shCopy'))+'</span></button><a class="dk-m-wa" data-dk-m-swa href="#" target="_blank" rel="noopener"><span>'+esc(tm('shWa'))+'</span></a><button class="dk-m-s" style="min-height:46px" data-dk-m-snat><span>'+esc(tm('shMore'))+'</span></button></div></div>';}
 var nu=MC.notifyUrl||C.formUrl;
 if(nu)h+=ntfHtml();
 if(C.email){
  h+='<div class="dk-m-mail"><div><small>'+esc(tm('mailLbl'))+'</small><a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a></div><button class="dk-m-copy" data-dk-m-mcopy>'+esc(tm('copy'))+'</button></div>';
  h+='<div class="dk-m-form"><div class="dk-m-fg"><label for="dkmTipo">'+esc(tm('tipo'))+'</label><select class="dk-m-fi" id="dkmTipo" data-dk-k="tipo"><option value="sugestao">'+esc(tm('ctSug'))+'</option><option value="bug">'+esc(tm('ctBug'))+'</option><option value="parceria">'+esc(tm('ctPar'))+'</option><option value="outro">'+esc(tm('ctOut'))+'</option></select></div>'+
   '<div class="dk-m-fg"><label for="dkmNome">'+esc(tm('nome'))+'</label><input type="text" class="dk-m-fi" id="dkmNome" data-dk-k="nome" placeholder="'+esc(tm('nomePh'))+'" autocomplete="name"></div>'+
   '<div class="dk-m-fg"><label for="dkmMsg">'+esc(tm('msg'))+'</label><textarea class="dk-m-fi" id="dkmMsg" data-dk-k="msg" placeholder="'+esc(tm('msgPh'))+'"></textarea></div>'+
   '<button class="dk-m-p" data-dk-m-send><span>'+esc(tm('send'))+'</span></button><p class="dk-m-fnote">'+esc(tm('note'))+'</p></div>';}
 var ch=MC.channels||CH;
 h+='<div><div class="dk-m-lbl">'+esc(tm('channels'))+'</div><div class="dk-m-list">';
 ch.forEach(function(c){h+='<a class="dk-m-row" href="'+esc(c.url)+'" target="_blank" rel="noopener"><img src="'+esc(c.icon)+'" alt="'+esc(c.name)+'" width="40" height="40"><div><strong>'+esc(c.name)+'</strong><span>'+esc(c.d?tm(c.d):lab(c.desc))+'</span></div></a>';});
 if(C.email)h+='<a class="dk-m-row" href="mailto:'+esc(C.email)+'"><div class="dk-m-ic">✉️</div><div><strong>E-mail</strong><span>'+esc(C.email)+'</span></div></a>';
 h+='</div></div>';
 if(MC.privacyUrl)h+='<p class="dk-m-foot"><a href="'+esc(MC.privacyUrl)+'">'+esc(tm('priv'))+'</a></p>';
 h+='</div></div></div>';
 m.innerHTML=h;
 m.querySelectorAll('[data-dk-k]').forEach(function(e){var k=e.getAttribute('data-dk-k');if(keep[k]!=null&&keep[k]!=='')e.value=keep[k];});
 bindMais(m);
}
function betaOk(){return !isIOS()&&!inPlayApp();}
function ntfHtml(){var b=betaOk();
 return '<div class="dk-m-box dk-m-ntf'+(notified()?' done':'')+'"><h3>'+esc(tm('ntTitle'))+'</h3><p class="dk-m-sub" style="margin-bottom:0">'+esc(tm('ntSub'))+'</p>'+
  (b?'<label class="dk-m-beta"><input type="checkbox" data-dk-m-beta><span>'+esc(ti('ntBeta'))+'</span></label><p class="dk-m-bhint">'+esc(ti('ntBetaHint'))+'</p>':'')+
  '<div class="dk-m-nrow"><input type="email" class="dk-m-fi" data-dk-k="nmail" placeholder="'+esc(tm('ntPh'))+'" autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"><div class="dk-m-sug"></div><button class="dk-m-p" data-dk-m-nbtn><span>'+esc(tm('ntBtn'))+'</span></button></div>'+
  '<p class="dk-m-nnote">'+esc(tm('ntNote'))+'</p><p class="dk-m-ndone">'+esc(tm('ntDone'))+'</p>'+
  (b&&ls('beta')!=='1'?'<button type="button" class="dk-m-bmore" data-dk-m-bmore>'+esc(ti('ntBeta'))+' ›</button>':'')+'</div>';}
function bindMais(m){
 m.querySelectorAll('[data-dk-set]').forEach(function(b){var x=MC.settings[+b.getAttribute('data-dk-set')];b.onclick=function(e){tr('mais_setting',{i:b.getAttribute('data-dk-set')});if(x.onClick){e.preventDefault();x.onClick();}};});
 var fb=m.querySelector('[data-dk-m-fb]');if(fb)fb.onclick=function(){openFeedback('mais');};
 // 4 친구에게 알리기
 var sm=m.querySelector('[data-dk-m-smsg]');
 if(sm){var txt=shareTxt(),u=MC.shareUrl,e1=esc(txt).split(esc(u)).join('<span class="dk-m-u">'+esc(u)+'</span>');
  sm.innerHTML=e1;
  var wa=m.querySelector('[data-dk-m-swa]'),nat=m.querySelector('[data-dk-m-snat]'),can=!!navigator.share;
  wa.href='https://wa.me/?text='+encodeURIComponent(txt);nat.style.display=can?'':'none';wa.style.gridColumn=can?'':'1/-1';
  wa.addEventListener('click',function(){tr('share_whatsapp',{lang:L()});});
  m.querySelector('[data-dk-m-scopy]').onclick=function(){copyT(shareTxt(),function(){mtoast(tm('shCopied'),true);});tr('share_copy',{lang:L()});};
  nat.onclick=function(){if(!navigator.share)return;navigator.share({title:MC.shareTitle||C.appName,text:shareTxt()}).then(function(){tr('share_native',{lang:L()});}).catch(function(){});};}
 // 5 새 소식 알림
 var box=m.querySelector('.dk-m-ntf');
 if(box){var inp=box.querySelector('input[type=email]'),btn=box.querySelector('[data-dk-m-nbtn]'),sug=box.querySelector('.dk-m-sug');
  var ck=box.querySelector('[data-dk-m-beta]'),more=box.querySelector('[data-dk-m-bmore]');
  if(ck)ck.onchange=function(){box.classList.toggle('beta',ck.checked);inp.placeholder=ck.checked?'voce@gmail.com':tm('ntPh');};
  if(more)more.onclick=function(){box.classList.remove('done');ck.checked=true;ck.onchange();inp.focus();};
  var send=function(){var mail=(inp.value||'').trim();
   if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)){mtoast(tm('ntBad'),true);inp.focus();return;}
   btn.disabled=true;
   var beta=!!(ck&&ck.checked),d={email:mail,_subject:(C.appName||C.app)+(beta?' — quer testar o app Android':' — avisos de novidades'),origem:'app',app:C.app,idioma:L()};if(beta)d.beta='android';
   postJ(MC.notifyUrl||C.formUrl,d)
   .then(function(){setNotified();if(beta){ls('beta','1');tr('beta_signup',{lang:L()});var mo=box.querySelector('[data-dk-m-bmore]');if(mo)mo.remove();}box.classList.add('done');tr('notify_signup',{lang:L()});if(MC.onNotify)try{MC.onNotify();}catch(e){}})
   .catch(function(e){mtoast(tm('ntFail'),true);tr('notify_fail',{why:e&&e.timeout?'timeout':'error'});}).then(function(){btn.disabled=false;});};
  btn.onclick=send;inp.addEventListener('keydown',function(e){if(e.key==='Enter')send();});
  var show=function(){var v=(inp.value||'').trim().replace(/\s/g,''),at=v.indexOf('@'),lo=at<0?v:v.slice(0,at),dom=at<0?'':v.slice(at+1).toLowerCase();
   sug.innerHTML='';if(!lo||DOMS.indexOf(dom)>=0){sug.classList.remove('on');return;}
   DOMS.filter(function(d){return d.indexOf(dom)===0;}).slice(0,6).forEach(function(d){var b=document.createElement('button');b.type='button';
    b.appendChild(document.createTextNode(lo+'@'));var bb=document.createElement('b');bb.textContent=d;b.appendChild(bb);
    b.onmousedown=function(e){e.preventDefault();};b.onclick=function(){inp.value=lo+'@'+d;sug.classList.remove('on');inp.focus();};sug.appendChild(b);});
   sug.classList.toggle('on',!!sug.children.length);};
  inp.addEventListener('input',show);inp.addEventListener('focus',show);inp.addEventListener('blur',function(){setTimeout(function(){sug.classList.remove('on');},150);});}
 // 6·7 이메일
 var mc=m.querySelector('[data-dk-m-mcopy]');if(mc)mc.onclick=function(){copyT(C.email,function(){mtoast(tm('copied'));});};
 var sd=m.querySelector('[data-dk-m-send]');
 if(sd)sd.onclick=function(){var sel=m.querySelector('#dkmTipo'),tipo=sel.options[sel.selectedIndex].textContent.replace(/^[^\wÀ-ÿ가-힣一-龥]+/,'').trim();
  var nome=m.querySelector('#dkmNome').value.trim(),msg=m.querySelector('#dkmMsg').value.trim();
  if(!nome||!msg){mtoast(tm('fillAll'));return;}
  var body=msg+'\n\n— '+nome+'\n'+(C.appName||C.app)+(MC.version?' v'+MC.version:'')+' ('+L()+')';
  mtoast(tm('mailOpen'));tr('contact_mail',{tipo:sel.value});
  location.href='mailto:'+C.email+'?subject='+encodeURIComponent(tm('mailSubj',{t:tipo,n:nome}))+'&body='+encodeURIComponent(body);};
}
function mountMais(opt){
 setTimeout(dklApply,0);setTimeout(keepLang,50);
 for(var k in opt)if(Object.prototype.hasOwnProperty.call(opt,k))MC[k]=opt[k];
 if(typeof MC.mount==='string')MC.mount=document.querySelector(MC.mount);
 if(!MC._nw){MC._nw=1;var on=MC.onNotify;MC.onNotify=function(){if(on)try{on();}catch(e){}setTimeout(renderMais,1200);};}
 css();cssMais();renderMais();maisHideWatch();
}
/* 1.4.3: 더 보기가 화면에 보이는 동안 kit 의견 단추(fbMount)와 앱이 알려 준 바닥글(hideOnMais 선택자)을 숨긴다 — 더 보기 바닥(처리방침·판)과 두 번 보이지 않게 [앱기획 1208 점검 5, Quantinho] */
function maisHideWatch(){var m=MC.mount;if(!m||MC._hw||MC.layout==='box'||!window.IntersectionObserver)return;MC._hw=1;
 new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;
  var list=[];if(C.fbMount&&C.fbMount.nodeType)list.push(C.fbMount);
  [].concat(MC.hideOnMais||[]).forEach(function(x){if(typeof x==='string')[].push.apply(list,document.querySelectorAll(x));else if(x&&x.nodeType)list.push(x);});
  list.forEach(function(e){if(on){if(!e.hasAttribute('data-dk-mh')){e.setAttribute('data-dk-mh',e.style.display||'-');e.style.display='none';}}
   else if(e.hasAttribute('data-dk-mh')){var d=e.getAttribute('data-dk-mh');e.style.display=d==='-'?'':d;e.removeAttribute('data-dk-mh');}});
 }).observe(m);}
function maisNotifyDone(){var b=MC.mount&&MC.mount.querySelector('.dk-m-ntf');if(b)b.classList.add('done');}

/* ── 5) 방문 통계 + 꼬리표 ?src= [1128 홍보 첫 주] ──
 * Google Analytics 4(무료). 기본은 두리업 공용 측정 ID 하나 — 앱은 주소(호스트)로 나뉘어 보임.
 * 링크 끝 ?src=yt-duriup 처럼 오면 GA 의 "세션 소스"에 그 이름이 찍히게 utm 으로 바꿔 보내고, src_visit 이벤트도 남김.
 * 켜는 법: init({stats:true}) 또는 더 일찍 잡으려면 <head> 에서 kit 를 defer 없이 읽고 DuriupKit.stats({app:'…'}). 앱 처리방침에 GA 한 줄 필요. */
var GA_DEFAULT='G-7KKRM14D7Y'; // 두리업 앱 공용(처음 SorteMax 에서 만든 속성). 바꿀 때는 여기 한 곳
// yt- 로 시작하는 꼬리표(yt-duriup-desc·yt-cine-cmt 등)는 표에 없어도 video [기획부·홍보실 1208, kit 1.4.2]
// 1.4.16: kwai-·ig-·fb-·tiktok- 로 시작 = social, 짧은 주소 v-(어느 플랫폼인지는 모름) = video [기획부·홍보실 1224]
function srcMed(s){return SRC_MED[s]||(/^(yt|v)-/.test(s)?'video':/^(kwai|ig|fb|tiktok)-/.test(s)?'social':'link');}
var SRC_MED={'yt-duriup':'video','yt-cine':'video','yt-sogno':'video','ig':'social','fb':'social','threads':'social','tiktok':'social','kwai':'social','blog':'blog','wa':'whatsapp'};
// 페이지가 열릴 때 처음 ?src 값 — stats() 가 주소에서 지우기 전에 kit 를 읽는 순간 잡아 둔다. 없으면 null [기획부 1206]
// 1.4.3: 앱·통계가 주소를 지우기 전에 처음 주소를 잡아 두고(Q0·H0) 이 탭(sessionStorage)에도 남긴다 — appStart 판정·src()·?dkenv= 가 지워진 뒤에도 같은 값 [앱기획 1208 점검 1]
var Q0=location.search,H0=location.href,SRCN=null,SRC0=null,DKENV=null;
try{var p0=new URLSearchParams(Q0),q0=(p0.get('src')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,30);if(q0)SRCN=q0;
 var e0=p0.get('dkenv');
 try{var SS=sessionStorage;if(SRCN)SS.setItem('dk_src0',SRCN); // 1.4.4: 같은 탭에서 새 ?src 로 넘어오면 그 값으로 [OrçaPix 1208]
 SRC0=SS.getItem('dk_src0')||SRCN;
  if(e0!==null){e0=e0.replace(/\W/g,'');if(e0&&e0!=='real')SS.setItem('dk_env',e0);else SS.removeItem('dk_env');} // ?dkenv=real 이면 시험 끝
  DKENV=SS.getItem('dk_env')||null;}catch(e){SRC0=SRCN;DKENV=(e0||'').replace(/\W/g,'')||null;}
}catch(e){}
/* 1.5.7 우리 안드로이드 앱(TWA) 안에서만: 앱이 시작 주소에 ?dkabrir=묶음이름 을 붙여 "받는 화면이 있다"고 알리면, 다른 우리 앱 링크를 그 화면으로 넘겨
 * 진짜 크롬 새 탭으로 연다(덮는 창에서는 설치가 안 됨). 표시가 없거나 안드로이드가 아니면 아무것도 안 바꿈. 조각 = _공용\안드로이드-크롬열기 */
var ABRIR=null;
try{var ab=new URLSearchParams(Q0).get('dkabrir')||'';if(/^br\.com\.duriup\.[a-z]+$/.test(ab))sessionStorage.setItem('dk_abrir',ab);ABRIR=sessionStorage.getItem('dk_abrir');}catch(e){}
function ourApp(h){return h==='duriup.com.br'||/\.duriup\.com\.br$/.test(h);}
function abrirLink(a){if(!ABRIR||!a||!a.href||!/Android/i.test(navigator.userAgent||''))return null;var u;try{u=new URL(a.href);}catch(e){return null;}
 if(u.protocol!=='https:'||!ourApp(u.hostname)||u.origin===location.origin)return null;
 return 'intent://open?u='+encodeURIComponent(u.href)+'#Intent;scheme=duriupabrir;package='+ABRIR+';S.browser_fallback_url='+encodeURIComponent(u.href)+';end';}
document.addEventListener('click',function(e){if(e.defaultPrevented)return;var a=e.target&&e.target.closest&&e.target.closest('a[href]'),to=abrirLink(a);if(!to)return;e.preventDefault();tr('abrir_chrome',{});location.href=to;});
function src(w){return w==='page'?SRCN:SRC0;} // 이 탭에서 가장 최근에 주소로 들어온 ?src (없으면 null) · src('page') = 이 페이지 주소의 ?src 만
var statsOn=false;
// 1.4.12: 시험 방문은 GA 로 보내지 않는다 — 내 컴퓨터(localhost·127.0.0.1·file:)·미리보기(*.pages.dev)·?dkenv= 시험·src=test [본부 1216 앱방문 분석: GA 의 localhost 46명]
function testVisit(src){var h=(location.hostname||'').toLowerCase();
 return location.protocol==='file:'||!h||h==='localhost'||/\.localhost$/.test(h)||h==='127.0.0.1'||h==='[::1]'||/\.pages\.dev$/.test(h)||!!DKENV||src==='test'||SRC0==='test';}
function stats(opt){
 if(statsOn)return;opt=opt||{};statsOn=true;
 var id=opt.ga||GA_DEFAULT,app=opt.app||C.app||location.hostname.split('.')[0];
 var src='';try{var q=new URLSearchParams(location.search);src=(q.get('src')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,30);}catch(e){}
 if(!src&&SRCN)src=SRCN; // 앱이 init 전에 주소를 지웠어도 이 페이지의 처음 꼬리표로
 window.dataLayer=window.dataLayer||[];
 if(typeof window.gtag!=='function'){window.gtag=function(){window.dataLayer.push(arguments);};}
 if(testVisit(src)){window.DK_GA_OFF=true;return;} // gtag 는 남겨 두어 앱의 gtag('event') 가 깨지지 않게, GA 스크립트는 안 읽음
 window.gtag('js',new Date());
 var cfg={app_name:app};
 if(src){try{var u=new URL(location.href);u.searchParams.delete('src');u.searchParams.set('utm_source',src);u.searchParams.set('utm_medium',srcMed(src));u.searchParams.set('utm_campaign','duriup-'+app);cfg.page_location=u.toString();}catch(e){}
  try{localStorage.setItem('dk_src_last',src);if(!localStorage.getItem('dk_src_first'))localStorage.setItem('dk_src_first',src);}catch(e){}}
 window.gtag('config',id,cfg);
 if(src){window.gtag('event','src_visit',{src:src,app:app});
  try{var v=new URL(location.href);v.searchParams.delete('src');history.replaceState(history.state,'',v.pathname+v.search+v.hash);}catch(e){}} // 주소창에서 꼬리표를 지워 퍼 나르기에 안 섞이게
 if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;(document.head||document.documentElement).appendChild(s);}
}

/* ── 6) 뒤로 가기 = 바로 전 단계 [KIL 1130] ──
 * 휴대폰 뒤로 가기(안드로이드 버튼·몸짓, 설치 앱 포함)를 누르면 앱이 닫히지 않고 바로 전 화면으로:
 *  열린 창(kit 시트·앱이 알려 준 창)이 있으면 그 창만 닫고, 없으면 바로 전 탭으로. 처음 화면에서만 앱을 나감.
 * 1.4.15 nav.home(첫 화면 탭 id)을 주면: 첫 화면 → 다른 탭만 한 칸, 다른 탭끼리는 칸을 바꿔 치움, 첫 화면으로 가면 칸을 되돌림 → 어디서든 많아야 두 번이면 나감 [KIL 1219].
 * 앱이 넘기는 것: overlays(창 선택자 목록), showTab(탭 id 로 바꾸는 함수), tab(지금 탭 id). 탭을 사람이 바꿀 때 DuriupKit.navTab(id). */
var NAV={on:false,skip:0,cur:null,inPop:false,opt:{},q:[]},OPEN=[];
/* 1.4.15 nav.home 방식: "있어야 할 칸 수"(다른 탭이면 1 + 열린 창 수)를 세고 sync 가 실제 칸을 거기에 맞춘다. 되돌리는 중(wait)에는 기다렸다 다시 맞춤.
 * 칸 = history 기록 {dkD:깊이,dkB:바닥 탭,dkTab:지금 탭}. nav.direct(앱이 history 를 따로 안 쓰는 앱만) + 안드로이드 설치 앱이면 기록 대신 CloseWatcher
 * → 기록이 한 칸으로 남아 Sair 가 window.close() 로 앱을 정말 닫을 수 있다(기록이 두 칸 이상이면 크롬이 막음) [실측 1222 개인폰 크롬 159] */
var WT=[];
/* 1.4.16 창을 닫자마자 다른 탭 [Xapp 1223]: 앱이 자기 창을 닫으며 부른 history.back() 은 조금 뒤에 끝나는데, 그 사이 새 탭 칸을 쌓으면 그 back 이 새 탭까지 되돌려 첫 화면이 됐음
 * → 앱의 back()·go() 를 알아채(ext) 끝날 때까지 칸 맞추기를 미룬다(dirty). 느린 폰에서 kit 자신의 되돌리기가 늦게 끝나는 것(late)도 사람이 누른 뒤로와 가름 */
function hGo(n){return History.prototype.go.call(history,n);}
function extEnd(){clearTimeout(NAV.xt);NAV.ext=0;var q=NAV.dirty;NAV.dirty=0;return q;}
function extOn(){NAV.ext=1;clearTimeout(NAV.xt);NAV.xt=setTimeout(function(){if(!extEnd())return;var s=history.state;if(s&&typeof s.dkD==='number')NAV.d=s.dkD;navSync();},1000);}
function extWatch(){try{var P=History.prototype;
 history.back=function(){extOn();return P.back.call(history);};
 history.go=function(n){if(+n)extOn();return P.go.apply(history,arguments);};}catch(e){}}
/* ── 뒤로 가기 2 (1.4.19) [KIL 1225 — 1219 "많아야 두 번"을 대신함]: nav.hist:true 이거나 nav.home+direct 인 앱(끄려면 hist:false). 본 화면을 차례로 적어 두고(ST·PI) 뒤로 = 바로 전 화면(창 → 전 탭 → …), 맨 처음이면 알려 주고 2.5초 안에 한 번 더 누를 때만 나감.
 * 기록(history)은 쌓지 않는다: 안드로이드 크롬 = CloseWatcher 하나를 늘 켜 둠(들어오자마자 눌러도 잡힘, 기록 한 칸이라 나가기가 탭을 닫을 수 있음).
 * 없는 곳 = 문지기 칸(dkG 0) 위에 한 칸(dkG 1)만 두고, 뒤로 와서 문지기에 닿으면 처리한 뒤 다시 앞 칸으로 */
var ST=[],PI=0,HY=0,HW=null,HX=0,HT=0,HG=0,HU='',HE=null;
function cwOK(){return typeof window.CloseWatcher==='function'&&!/; wv\)|SamsungBrowser/.test(navigator.userAgent||'');} // 웹뷰·삼성 인터넷은 뒤로 단추가 CloseWatcher 로 안 옴 [회사폰 삼성 29 실측 1225]
function hiCW(){return cwOK()&&/Android/i.test(navigator.userAgent||'');} // 안 되는 곳은 기록 칸으로
function hiInit(){window.addEventListener('scroll',function(){HY=window.scrollY;},{passive:true}); // 앱이 화면을 바꾸는 도중에 재면 이미 줄어 있음 → 굴릴 때마다 적어 둠
 if(NAV.opt.arrowsAd){var ss=document.createElement('style');ss.textContent='html:not(.dk-nv-off) '+NAV.opt.arrowsAd+'{margin-left:104px!important}';document.head.appendChild(ss);}
 if(window.MutationObserver){var mo=function(){new MutationObserver(hiLater).observe(document.body,{childList:true,subtree:true});};if(document.body)mo();else document.addEventListener('DOMContentLoaded',mo);}
 ['resize','focusin','focusout','click','scroll'].forEach(function(v){window.addEventListener(v,hiLater,{passive:true});});
 ST=[{t:NAV.cur,y:0}];PI=0;
 hiCatch();if(HX)hiBye(true);hiUI();}
var HCT=0;
function hiCatch(){if(HCT)return;HCT=1; // 뒤로 붙잡기. init 이 늦는 앱은 hold() 로 먼저
 if(hiCW()){window.addEventListener('keydown',function(e){if(e.key==='Escape')HE={t:Date.now(),n:OPEN.length};},true);hiArm();}
 else{window.addEventListener('popstate',function(e){var g=e.state&&e.state.dkG;if(g===0){HG=0;hiBack('sys');}else if(g===1){HG=1;if(HU&&HU!==location.href)try{history.replaceState(history.state,'',HU);}catch(x){}HU='';}});
  var h=history.state||{};
  if(h.dkG===1)HG=1; // 새로 고침
  else{var up=function(){if(HG||HX)return;try{var c=history.state||{};if(c.dkG!==0)history.replaceState(Object.assign({},c,{dkG:0}),'');history.pushState(Object.assign({},history.state||{},{dkG:1}),'');HG=1;}catch(e){}}; // Next.js 가 기록에 적어 둔 것(__NA)을 같이 옮김
   if(NAV.opt.lateGuard&&!/Android/i.test(navigator.userAgent||'')){var ng=0,nt=setInterval(function(){if((history.state||{}).__NA||++ng>80){clearInterval(nt);up();}},100);}
   else if(/Android/i.test(navigator.userAgent||''))['pointerup','keydown'].forEach(function(v){window.addEventListener(v,up,true);});else up();}}} // 크롬 계열은 만지기 전에 쌓은 칸을 건너뜀 → 처음 만질 때
function hiArm(){if(HW||HX)return;try{HW=new CloseWatcher();HW.onclose=function(){HW=null;if(HE&&Date.now()-HE.t<150&&OPEN.length<HE.n){HE=null;hiArm();return;}hiBack('sys');};}catch(e){HW=null;}}
function hiHold(mv){if(hiCW())hiArm();else if(!HG){if(mv)Promise.resolve().then(function(){HU=location.href;});hGo(1);}} // mv = 화면이 바뀜 → 앞 칸의 주소도 새 화면 것으로
function hiBack(from){
 if(OPEN.length){var o=OPEN.pop();try{o.close();}catch(e){}tr('back_close',{from:from});hiHold();hiUI();return true;}
 if(PI>0){ST[PI].y=HY;PI--;hiShow();tr('back_tab',{tab:NAV.cur,from:from});hiHold(1);return true;}
 if(from!=='sys')return false;
 HX=1;try{hiBye(true);tr('back_ask',{});}catch(e){}clearTimeout(HT);HT=setTimeout(function(){HX=0;hiBye(false);hiHold();},2500);return true;}
function hiFwd(){if(OPEN.length||PI>=ST.length-1)return;ST[PI].y=HY;PI++;hiShow();tr('fwd_tab',{tab:NAV.cur});}
function hiShow(){var e=ST[PI];NAV.inPop=true;NAV.cur=e.t;try{if(NAV.opt.showTab)NAV.opt.showTab(e.t);}catch(x){}NAV.inPop=false;
 var go=function(){try{window.scrollTo({top:e.y||0,behavior:'instant'});}catch(x){window.scrollTo(0,e.y||0);}};go();requestAnimationFrame(go);setTimeout(go,120);hiUI();}
function hiTab(t){ovDrop();if(HX){clearTimeout(HT);HX=0;hiBye(false);hiHold(1);}ST[PI].y=HY;ST.length=PI+1;ST.push({t:t,y:0});if(ST.length>60)ST.shift();PI=ST.length-1;NAV.cur=t;hiUI();}
function hiBye(on){var x=document.getElementById('dk-bye');if(!x){if(!on)return;x=document.createElement('div');x.id='dk-bye';x.setAttribute('role','status');document.body.appendChild(x);}x.textContent=ti('bkX');x.classList.toggle('on',!!on);}
/* ‹ › — 앱 밖으로는 절대 안 나감. 자리: nav.arrows 'bottom'(광고 띠 왼쪽, 띠가 없으면 그 자리에 홀로) | 'head'(머리줄 왼쪽, 로고 자리) */
function hiUI(){if(!NAV.opt.hist||!document.body)return;var w=C.tabs?'bottom':NAV.opt.arrows,n=document.getElementById('dk-nv');
 if(!w){if(n)n.remove();return;}
 if(!n){n=document.createElement('div');n.id='dk-nv';n.innerHTML='<button type="button" data-dk-nv="b"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-dk-nv="f"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>';
  n.querySelector('[data-dk-nv=b]').onclick=function(){hiBack('btn');};n.querySelector('[data-dk-nv=f]').onclick=hiFwd;}
 n.classList.add('dk-nv-'+w);var h=w==='head'&&document.querySelector(NAV.opt.arrowsHead),st=!C.tabs&&C.stripMount&&C.stripMount.querySelector&&C.stripMount.querySelector('.dk-strip');
 if(st&&!hiFix(st))st=null;
 if(h){if(h.firstElementChild!==n)h.insertBefore(n,h.firstChild);}else if(st){if(st.firstElementChild!==n)st.insertBefore(n,st.firstChild);}else if(n.parentElement!==document.body){document.body.appendChild(n);}
 var no=PI<1&&!OPEN.length&&PI>=ST.length-1||!!NAV.opt.home&&NAV.cur===NAV.opt.home&&!OPEN.length;n.classList.toggle('dk-nv-no',no);document.documentElement.classList.toggle('dk-nv-off',no); // 1.4.22: 갈 곳이 없으면 숨김
 var so=n.parentElement===document.body;n.classList.toggle('dk-nv-solo',so);if(so){hiPos();nvFree();}else{var os=document.getElementById('dk-nv-sp');if(os)os.remove();} // 띠·머리줄에 들어가면 빈 자리도 치움
 var b=n.children[0],f=n.children[1];b.disabled=PI<1&&!OPEN.length;f.disabled=PI>=ST.length-1;b.setAttribute('aria-label',ti('bkB'));f.setAttribute('aria-label',ti('bkF'));
}
// 띠가 화면 아래에 붙어 있는 앱(SorteMax·Extrato)은 띠 안 왼쪽, 아니면 같은 자리에 홀로 — 아래에 붙은 막대(탭 줄·재생 줄·보내기 줄) 바로 위
function hiFix(e){for(;e&&e!==document.body;e=e.parentElement)if(/fixed|sticky/.test(getComputedStyle(e).position))return e;return null;}
var HP=0,HB=null;
function hiPos(){var n=document.getElementById('dk-nv');if(!n||!n.classList.contains('dk-nv-solo'))return;
 if(C.tabs){dockSync();return;}
 var a=document.activeElement,ty=a&&(/^(TEXTAREA|SELECT)$/.test(a.tagName)||a.tagName==='INPUT'&&!/checkbox|radio|button|submit|range|file/.test(a.type)||a.isContentEditable);
 n.hidden=!!(OPEN.length||ty);if(n.classList.contains('dk-nv-no')){var q0=document.getElementById('dk-nv-sp');if(q0)q0.remove();return;}if(n.hidden)return;n.style.visibility='hidden';
 if(!n.style.bottom)n.style.bottom='72px';var w=innerWidth,V=Math.round(n.getBoundingClientRect().bottom+parseFloat(n.style.bottom)),y=V,k=0,xs=[24,70,w/2],bar=null,ad=NAV.opt.arrowsAd&&document.querySelector(NAV.opt.arrowsAd);
 var nh=(n.offsetHeight||46)+8;
 for(;k<4;k++){var top=y;xs.forEach(function(x){[3,nh/2,nh].forEach(function(up){var e=document.elementFromPoint(x,y-up),f=e&&!n.contains(e)&&hiFix(e);if(!f)return;var b=f.getBoundingClientRect();if(b.height<innerHeight*.45&&b.top<top&&b.bottom>=y-nh){top=b.top;bar=bar||f;}});});if(top>=y)break;y=top;}
 if(!bar&&HB&&HB.isConnected&&HB.offsetHeight&&hiFix(HB)===HB){var hb=HB.getBoundingClientRect();if(hb.bottom>=V-14&&hb.top<V&&hb.top>V*.5){bar=HB;y=hb.top;}}HB=bar;
 n.style.bottom=(V-y+(ad?13:8))+'px';n.style.visibility='';
 // 끝까지 굴렸을 때 마지막 줄을 안 가리게 빈 자리(html 이 height:100% 인 앱이 있어 여백 대신 칸을 둠). 아래 막대가 sticky 면(OrçaPix) 그 앞에, 띠가 단추 옆으로 비켜 있으면(nav.arrowsAd) 없음
 var d=document.documentElement,p=document.getElementById('dk-nv-sp'),sk=bar&&getComputedStyle(bar).position==='sticky';if(ad&&sk){if(p)p.remove();return;}
 if(!p){p=document.createElement('div');p.id='dk-nv-sp';p.setAttribute('aria-hidden','true');p.style.flex='none';}
 if(sk){if(bar.previousElementSibling!==p)bar.parentElement.insertBefore(p,bar);if(p.style.height!=='56px')p.style.height='56px';return;}
 if(p.parentElement!==document.body||hiAfter(p))document.body.appendChild(p);
 var sh=p.offsetHeight,long=d.scrollHeight-sh>innerHeight+1;if(!!sh!==long)p.style.height=long?'56px':'0';}
function hiAfter(p){for(var e=p.nextElementSibling;e;e=e.nextElementSibling){if(e.id==='dk-nv'||!e.offsetHeight)continue;if(!/fixed|absolute/.test(getComputedStyle(e).position))return true;}return false;} // React 가 뒤에 화면을 붙이면 빈 자리가 맨 위에 남았음
function hiLater(){if(HP)return;HP=setTimeout(function(){HP=0;hiPos();},220);}
function want(){return (NAV.cur&&NAV.cur!==NAV.base?1:0)+OPEN.length;}
function navSt(d,ov){var o={dkD:d,dkB:NAV.base,dkTab:d?NAV.cur:NAV.base};if(ov)o.dkOv=1;return o;}
function navSync(){
 if(NAV.opt.hist){hiUI();return;}
 if(NAV.cw){while(WT.length>want()){var w=WT.pop();w.onclose=null;try{w.destroy();}catch(e){}}
  while(WT.length<want()){(function(){var w;try{w=new CloseWatcher();}catch(e){}if(!w){WT.push({destroy:function(){}});return;}
   w.onclose=function(){var i=WT.indexOf(w);if(i<0)return;WT.splice(i,1);navDown(WT.length);};WT.push(w);})();}
  return;}
 if(NAV.wait)return;if(NAV.ext){NAV.dirty=1;return;}var n=want();
 try{
  if(NAV.d>n){NAV.wait=1;NAV.to=n;clearTimeout(NAV.tm);NAV.tm=setTimeout(function(){NAV.wait=0;NAV.late={to:n,at:Date.now()};var s=history.state;if(s&&typeof s.dkD==='number')NAV.d=s.dkD;else NAV.d=n;navSync();},500);hGo(n-NAV.d);return;}
  while(NAV.d<n){NAV.d++;history.pushState(navSt(NAV.d,OPEN.length&&NAV.d>n-OPEN.length),'');}
  var h=history.state||{},tb=NAV.d?NAV.cur:NAV.base;if(h.dkTab!==tb||h.dkD!==NAV.d)history.replaceState(Object.assign({},h,{dkD:NAV.d,dkB:NAV.base,dkTab:tb}),'');
 }catch(e){NAV.d=n;}
}
// 뒤로 가기로 d 칸까지 내려옴 → 위 창부터 닫고, 창이 없으면 바닥 탭(첫 화면)으로
function navDown(d){
 while(want()>d){if(OPEN.length){var o=OPEN.pop();try{o.close();}catch(e){}tr('back_close',{});}
  else navShow(NAV.base);}
 navSync();}
function navShow(t){NAV.inPop=true;NAV.cur=t;try{if(NAV.opt.showTab)NAV.opt.showTab(t);}catch(e){}NAV.inPop=false;tr('back_tab',{tab:t});}
function navPop(ev){
 var s=ev.state||{},d=s.dkD;
 if(NAV.ext&&!NAV.wait&&extEnd()){if(typeof d==='number')NAV.d=d;navSync();return;} // 앱이 부른 뒤로가 끝남 → 그 사이 바뀐 탭에 칸을 맞춤
 if(typeof d!=='number')return; // 앱이 만든 칸
 if(NAV.wait){NAV.d=d;if(d===NAV.to){NAV.wait=0;clearTimeout(NAV.tm);navSync();}return;}
 var lt=NAV.late;NAV.late=null;if(lt&&d===lt.to&&Date.now()-lt.at<3000){NAV.d=d;navSync();return;} // 늦게 끝난 kit 자신의 되돌리기
 var was=NAV.d;NAV.d=d;if(d<was)navDown(d);
 else if(d>was){if(s.dkTab&&!s.dkOv&&s.dkTab!==NAV.cur&&!OPEN.length)navShow(s.dkTab);navSync();} // 앞으로 가기(PC)
}
function ovVis(e,spec){if(spec&&spec.openClass)return e.classList.contains(spec.openClass);var hc=(spec&&spec.hiddenClass)||NAV.opt.hiddenClass||'hidden';return !e.classList.contains(hc)&&!e.hidden;}
// 1.4.3: 창을 hidden 속성으로 숨겨 두는 앱은 hidden 속성으로, class 로 숨기는 앱은 class 로 닫는다(열리기 전 모양을 기억) [앱기획 1208 점검 2, Câmbio]
function hidMode(e,spec){if(spec&&spec.openClass)return 'open';var hc=(spec&&spec.hiddenClass)||NAV.opt.hiddenClass||'hidden';return e.classList.contains(hc)?'class':e.hidden?'attr':'';}
function ovCloseFn(e,spec){return function(){if(spec&&spec.openClass){e.classList.remove(spec.openClass);return;}
 if(e._dkHm==='attr'){e.hidden=true;return;}e.classList.add((spec&&spec.hiddenClass)||NAV.opt.hiddenClass||'hidden');};}
function ovOpened(el,close){if(!NAV.on)return;for(var i=0;i<OPEN.length;i++)if(OPEN[i].el===el)return;
 OPEN.push({el:el,close:close});if(NAV.base){navSync();return;}putSt({dkOv:1,dkTab:NAV.cur},el);}
/* nav.home 없이 앱이 주소(#/…)로 탭을 옮기는 경우(OrçaPix): kit 창을 닫은 back() 이 끝나기 전에 누른 것은 잠깐 잡아 두었다가 끝나면 이어서 누름 */
function tapHold(e){if(!(NAV.skip>0)||Date.now()-NAV.skAt>600||!e.target||!e.target.click)return;e.preventDefault();e.stopImmediatePropagation();NAV.tap=e.target;clearTimeout(NAV.tt);NAV.tt=setTimeout(tapGo,600);}
function tapGo(){clearTimeout(NAV.tt);var x=NAV.tap;NAV.tap=null;if(x)setTimeout(function(){window.removeEventListener('click',tapHold,true);try{x.click();}finally{window.addEventListener('click',tapHold,true);}},0);}
function putSt(o,el){if(NAV.skip>0){NAV.q.push({o:o,el:el});return;}try{history.pushState(o,'');}catch(e){}} // 되돌리는 중이면 끝난 뒤에 쌓음
function ovClosed(el){if(!NAV.on)return;var i=-1;for(var j=0;j<OPEN.length;j++)if(OPEN[j].el===el)i=j;if(i<0)return;OPEN.splice(i,1);if(NAV.base){navSync();return;}
 if(el._dkPop){el._dkPop=false;return;}for(var q=0;q<NAV.q.length;q++)if(NAV.q[q].el===el){NAV.q.splice(q,1);return;}
 NAV.skip++;NAV.skAt=Date.now();try{history.back();}catch(e){NAV.skip--;}} // 단추로 닫으면 그 창 몫의 기록도 지움
function watch(e,spec){var was=ovVis(e,spec);if(!was)e._dkHm=hidMode(e,spec);if(was)ovOpened(e,ovCloseFn(e,spec));
 new MutationObserver(function(){var now=ovVis(e,spec);if(!now)e._dkHm=hidMode(e,spec)||e._dkHm;if(now===was)return;was=now;if(now)ovOpened(e,ovCloseFn(e,spec));else ovClosed(e);}).observe(e,{attributes:true,attributeFilter:['class','hidden']});}
function onPop(ev){
 if(NAV.base){if(!NAV.cw)navPop(ev);return;}
 if(NAV.skip>0){NAV.skip--;if(!NAV.skip){NAV.q.splice(0).forEach(function(x){putSt(x.o,x.el);});tapGo();}return;}
 if(OPEN.length){var o=OPEN[OPEN.length-1];o.el._dkPop=true;o.close();tr('back_close',{});return;}
 var t=ev.state&&ev.state.dkTab;
 if(t&&t!==NAV.cur&&NAV.opt.showTab){NAV.inPop=true;NAV.cur=t;try{NAV.opt.showTab(t);}catch(e){}NAV.inPop=false;tr('back_tab',{tab:t});}
}
function ovDrop(){[].slice.call(document.querySelectorAll('body>.dk-ov')).forEach(function(x){x.click();});}
window.addEventListener('hashchange',function(){if((history.state||{}).dkG===undefined)ovDrop();});
function navInit(opt){
 if(NAV.on)return;NAV.on=true;NAV.opt=opt||{};NAV.cur=NAV.opt.tab||null;
 if(NAV.opt.hist===undefined)NAV.opt.hist=!!(NAV.opt.home&&NAV.opt.direct);if(NAV.opt.hist&&NAV.opt.arrows===undefined)NAV.opt.arrows='bottom';
 if(NAV.opt.hist){NAV.cur=NAV.cur||NAV.opt.home;NAV.base=NAV.opt.home;hiInit();navWatch();return;}
 if(NAV.opt.home){var hs=history.state||{};NAV.cur=NAV.cur||NAV.opt.home;
  NAV.cw=!!NAV.opt.direct&&cwOK()&&/Android/i.test(navigator.userAgent||'')&&(standalone()||inPlayApp());
  NAV.d=!NAV.cw&&hs.dkD||0;NAV.base=NAV.opt.under===false?(NAV.d&&hs.dkB||NAV.cur):NAV.opt.home;
  if(!NAV.cw&&!NAV.d)try{history.replaceState(Object.assign({},hs,navSt(0)),'');}catch(e){}
  if(!NAV.cw)extWatch();navSync();} // under:false = 링크로 다른 탭에서 시작해도 첫 화면을 밑에 깔지 않음
 else try{var s=history.state||{};if(!s.dkTab&&NAV.cur){s=Object.assign({},s,{dkTab:NAV.cur});history.replaceState(s,'');}}catch(e){}
 navWatch();
 window.addEventListener('popstate',onPop);if(!NAV.base)window.addEventListener('click',tapHold,true);
}
function navWatch(){(NAV.opt.overlays||[]).forEach(function(spec){var sel=typeof spec==='string'?spec:spec.sel,sp=typeof spec==='string'?null:spec;
  document.querySelectorAll(sel).forEach(function(e){watch(e,sp);});});}
function navTab(t){if(!NAV.on||NAV.inPop||!t||t===NAV.cur)return;if(NAV.opt.hist){hiTab(t);return;}NAV.cur=t;if(NAV.base){navSync();return;}putSt({dkTab:t});}

/* ── 6) kit 1.4 설치 부품 + 더 보기 줄 목록 [기획부 1207 · KIL 1207 (가) 줄 목록, 제목 없음] ──
 * 시험: 주소에 ?dkenv=chrome|inapp|nosig|ios|ios26|ios18|iosbr|iosin|installed|off|store 를 붙이면 그 휴대폰 상태로 보임(견본 확인용). 1.4.3 부터 그 탭에 남고 ?dkenv=real 로 끝. */
var TI={
 pt:{noIc:'Se o ícone não aparecer na tela inicial, procure na lista de apps.',ingT:'Instalando…',ingS:'O ícone aparece na tela inicial em alguns segundos (às vezes 1 minuto). Não precisa tocar de novo — depois é só abrir pelo ícone.',inst:'Instalar o app',instSub:'Fica um ícone no celular para abrir de novo',barT:'Instale o {app}',barS:'Para abrir de novo depois, sem procurar o link',barGo:'Instalar',done:'O app já está instalado ✅',
  gThis:'Este app',lang:'Idioma',theme:'Tema',gData:'Seus dados',bk:'Fazer cópia de segurança',bkIn:'Restaurar cópia',wipe:'Apagar tudo',gHelp:'Ajuda',guide:'Como usar (ver de novo)',about:'Sobre o app',aboutSub:'O que faz, perguntas e vídeos',fbSub:'Uma frase já ajuda muito',ct:'Fale conosco',gShare:'Compartilhar',sh:'Indicar a um amigo',shSub:'QR code, WhatsApp ou outro app',nt:'Avisos de novidades',ntSub:'Deixe seu e-mail uma vez só',ntOn:'Ativado ✅',gDuriup:'Duriup',apps:'Mais apps da Duriup',appsSub:'Grátis, feitos para o dia a dia',ch:'Nossos canais',chSub:'YouTube: Duriup · Sogno d’Argento · Cinema Ballad',ver:'versão',
  by:'Feito pela Duriup',cT:'Instalar o app',cS:'Toque em "Instalar" na janela que abrir.',
  aT:'Abra no Chrome para instalar',aS:'Este link abriu dentro de outro app (YouTube, Instagram, TikTok…), que não deixa instalar. No Chrome dá certo.',aGo:'Abrir no Chrome',copy:'Copiar endereço',copied:'Endereço copiado! Cole no Chrome.',
  mT:'Ou pelo menu',m1:'Toque em ⋮ (canto de cima)',m2:'Se aparecer, toque em "Abrir no Chrome"',m3:'Toque em "Instalar app" ou "Adicionar à tela inicial"',
  iT:'Abra no Safari para adicionar',iS:'Este link abriu dentro de outro app (Instagram, Facebook, leitor de QR…), que não deixa adicionar à tela de início. Toque em ⋯ ou na bússola e escolha "Abrir no Safari" — ou copie o endereço e cole no Safari.',copiedI:'Endereço copiado! Cole no Safari.',barTI:'{app} na tela de início',barGoI:'Adicionar',instI:'Adicionar à tela de início',instSubI:'Fica um ícone para abrir como app',gT:'Adicionar à tela de início',gS:'No iPhone não existe botão de instalar: são 3 toques no Safari.',gSb:'No iPhone não existe botão de instalar: são 3 toques neste navegador.',g1:'Toque em ⋯ e depois em Compartilhar',g1b:'Se o botão Compartilhar ⬆︎ já aparecer na barra, toque nele direto.',g1o:'Toque em Compartilhar ⬆︎',g1ob:'O quadrado com a seta, embaixo ou no topo do Safari.',g2:'Escolha "Adicionar à Tela de Início"',g2b:'Role a lista para baixo se não aparecer.',g3:'Deixe "Abrir como app web" ligado e toque em "Adicionar"',g3o:'Toque em "Adicionar"',g3b:'O ícone aparece na tela de início.',b1:'Toque em Compartilhar ⬆︎',b1b:'Na barra de endereço (em cima) ou no menu ⋯ → Compartilhar.',b3b:'O ícone abre neste navegador.',after:'Pronto? Abra sempre pelo ícone na tela de início. Links e QR codes continuam abrindo no navegador.',
  dT:'Instalar no computador',dS:'No Chrome, clique no ícone de instalar no fim da barra de endereço (ou ⋮ → "Instalar").'},
 es:{noIc:'Si no ves el ícono en la pantalla de inicio, búscalo en la lista de apps.',ingT:'Instalando…',ingS:'El ícono aparece en la pantalla de inicio en unos segundos (a veces 1 minuto). No hace falta tocar de nuevo; luego ábrela desde el ícono.',inst:'Instalar la app',instSub:'Queda un ícono en el celular para abrir de nuevo',barT:'Instala {app}',barS:'Para abrirla de nuevo, sin buscar el enlace',barGo:'Instalar',done:'La app ya está instalada ✅',
  gThis:'Esta app',lang:'Idioma',theme:'Tema',gData:'Tus datos',bk:'Hacer copia de seguridad',bkIn:'Restaurar copia',wipe:'Borrar todo',gHelp:'Ayuda',guide:'Cómo usar (ver de nuevo)',about:'Sobre la app',aboutSub:'Qué hace, preguntas y videos',fbSub:'Una frase ya ayuda mucho',ct:'Contáctanos',gShare:'Compartir',sh:'Recomendar a un amigo',shSub:'Código QR, WhatsApp u otra app',nt:'Avisos de novedades',ntSub:'Deja tu correo una sola vez',ntOn:'Activado ✅',gDuriup:'Duriup',apps:'Más apps de Duriup',appsSub:'Gratis, para el día a día',ch:'Nuestros canales',chSub:'YouTube: Duriup · Sogno d’Argento · Cinema Ballad',ver:'versión',
  by:'Hecho por Duriup',cT:'Instalar la app',cS:'Toca "Instalar" en la ventana que se abre.',
  aT:'Abre en Chrome para instalar',aS:'Este enlace se abrió dentro de otra app (YouTube, Instagram, TikTok…), que no deja instalar. En Chrome sí funciona.',aGo:'Abrir en Chrome',copy:'Copiar dirección',copied:'¡Dirección copiada! Pégala en Chrome.',
  mT:'O desde el menú',m1:'Toca ⋮ (arriba)',m2:'Si aparece, toca "Abrir en Chrome"',m3:'Toca "Instalar app" o "Agregar a inicio"',
  iT:'Abre en Safari para agregar',iS:'Este enlace se abrió dentro de otra app (Instagram, Facebook, lector de QR…), que no deja agregar a la pantalla de inicio. Toca ⋯ o la brújula y elige "Abrir en Safari", o copia la dirección y pégala en Safari.',copiedI:'¡Dirección copiada! Pégala en Safari.',barTI:'{app} en tu pantalla de inicio',barGoI:'Agregar',instI:'Agregar a pantalla de inicio',instSubI:'Queda un ícono para abrirla como app',gT:'Agregar a pantalla de inicio',gS:'En el iPhone no hay botón de instalar: son 3 toques en Safari.',gSb:'En el iPhone no hay botón de instalar: son 3 toques en este navegador.',g1:'Toca ⋯ y luego Compartir',g1b:'Si el botón Compartir ⬆︎ ya aparece en la barra, tócalo directo.',g1o:'Toca Compartir ⬆︎',g1ob:'El cuadrado con flecha, abajo o arriba en Safari.',g2:'Elige "Agregar a pantalla de inicio"',g2b:'Desliza la lista hacia abajo si no aparece.',g3:'Deja "Abrir como app web" activado y toca "Agregar"',g3o:'Toca "Agregar"',g3b:'El ícono aparece en la pantalla de inicio.',b1:'Toca Compartir ⬆︎',b1b:'En la barra de direcciones (arriba) o en el menú ⋯ → Compartir.',b3b:'El ícono abre en este navegador.',after:'¿Listo? Ábrela siempre desde el ícono de la pantalla de inicio. Los enlaces y códigos QR siguen abriendo en el navegador.',
  dT:'Instalar en la computadora',dS:'En Chrome, haz clic en el ícono de instalar al final de la barra de direcciones (o ⋮ → "Instalar").'},
 en:{noIc:'If the icon isn’t on your home screen, look for it in your app list.',ingT:'Installing…',ingS:'The icon shows up on your home screen in a few seconds (sometimes a minute). No need to tap again — then just open it from the icon.',inst:'Install the app',instSub:'Get an icon on your phone to open it again',barT:'Install {app}',barS:'Open it again later without hunting for the link',barGo:'Install',done:'The app is already installed ✅',
  gThis:'This app',lang:'Language',theme:'Theme',gData:'Your data',bk:'Back up',bkIn:'Restore backup',wipe:'Erase everything',gHelp:'Help',guide:'How to use (see again)',about:'About the app',aboutSub:'What it does, FAQ and videos',fbSub:'One sentence already helps a lot',ct:'Contact us',gShare:'Share',sh:'Share with a friend',shSub:'QR code, WhatsApp or another app',nt:'Update notices',ntSub:'Leave your email just once',ntOn:'On ✅',gDuriup:'Duriup',apps:'More Duriup apps',appsSub:'Free, made for everyday life',ch:'Our channels',chSub:'YouTube: Duriup · Sogno d’Argento · Cinema Ballad',ver:'version',
  by:'Made by Duriup',cT:'Install the app',cS:'Tap "Install" in the window that opens.',
  aT:'Open in Chrome to install',aS:'This link opened inside another app (YouTube, Instagram, TikTok…), which does not allow installing. It works in Chrome.',aGo:'Open in Chrome',copy:'Copy address',copied:'Address copied! Paste it in Chrome.',
  mT:'Or use the menu',m1:'Tap ⋮ (top corner)',m2:'If you see it, tap "Open in Chrome"',m3:'Tap "Install app" or "Add to Home screen"',
  iT:'Open in Safari to add it',iS:'This link opened inside another app (Instagram, Facebook, a QR reader…), which can’t add it to the Home Screen. Tap ⋯ or the compass and choose "Open in Safari" — or copy the address and paste it in Safari.',copiedI:'Address copied! Paste it in Safari.',barTI:'{app} on your Home Screen',barGoI:'Add',instI:'Add to Home Screen',instSubI:'Get an icon to open it like an app',gT:'Add to Home Screen',gS:'iPhone has no install button: it takes 3 taps in Safari.',gSb:'iPhone has no install button: it takes 3 taps in this browser.',g1:'Tap ⋯, then Share',g1b:'If the Share button ⬆︎ is already on the bar, tap it directly.',g1o:'Tap Share ⬆︎',g1ob:'The square with an arrow, at the bottom or top of Safari.',g2:'Choose "Add to Home Screen"',g2b:'Scroll down the list if you don’t see it.',g3:'Keep "Open as Web App" on and tap "Add"',g3o:'Tap "Add"',g3b:'The icon appears on your Home Screen.',b1:'Tap Share ⬆︎',b1b:'In the address bar (top) or in the ⋯ menu → Share.',b3b:'The icon opens in this browser.',after:'Done? Always open it from the Home Screen icon. Links and QR codes still open in the browser.',
  dT:'Install on your computer',dS:'In Chrome, click the install icon at the end of the address bar (or ⋮ → "Install").'},
 ko:{noIc:'아이콘이 안 보이면 앱 목록에서 찾으세요.',ingT:'설치 중이에요',ingS:'잠시 뒤(길면 1분) 홈 화면에 아이콘이 생겨요. 다시 누르지 않아도 돼요. 그다음엔 아이콘으로 여세요.',inst:'앱 설치',instSub:'휴대폰에 아이콘이 생겨 다시 열 수 있어요',barT:'{app} 설치하기',barS:'링크를 다시 찾지 않고 바로 열 수 있어요',barGo:'설치',done:'이미 설치되어 있어요 ✅',
  gThis:'이 앱',lang:'언어',theme:'화면 테마',gData:'내 자료',bk:'백업 만들기',bkIn:'백업 되살리기',wipe:'모두 지우기',gHelp:'도움말',guide:'사용법 다시 보기',about:'앱 소개',aboutSub:'하는 일, 자주 묻는 질문, 영상',fbSub:'한 줄이면 큰 도움이 돼요',ct:'문의하기',gShare:'알리기',sh:'친구에게 알려주기',shSub:'QR 코드, 왓츠앱, 다른 앱',nt:'새 소식 알림',ntSub:'이메일을 한 번만 남겨 주세요',ntOn:'켜짐 ✅',gDuriup:'Duriup',apps:'Duriup 의 다른 앱',appsSub:'무료, 매일 쓰는 앱',ch:'우리 채널',chSub:'유튜브: Duriup · Sogno d’Argento · Cinema Ballad',ver:'버전',
  by:'Duriup 이 만들었어요',cT:'앱 설치',cS:'열리는 창에서 [설치]를 누르세요.',
  aT:'크롬에서 열어 설치하세요',aS:'이 링크가 다른 앱(유튜브·인스타·틱톡 등) 안에서 열려서 설치가 안 돼요. 크롬에서는 돼요.',aGo:'크롬으로 열기',copy:'주소 복사',copied:'주소를 복사했어요. 크롬에 붙여 넣으세요.',
  mT:'또는 메뉴로',m1:'위쪽 ⋮ 누르기',m2:'보이면 "크롬에서 열기" 누르기',m3:'"앱 설치" 또는 "홈 화면에 추가" 누르기',
  iT:'사파리에서 열어 추가하세요',iS:'이 링크가 다른 앱(인스타그램·페이스북·QR 앱 등) 안에서 열려서 홈 화면에 추가할 수 없어요. ⋯ 또는 나침반을 눌러 "Safari로 열기"를 고르거나, 주소를 복사해 사파리에 붙여 넣으세요.',copiedI:'주소를 복사했어요. 사파리에 붙여 넣으세요.',barTI:'{app} 홈 화면에 추가',barGoI:'추가',instI:'홈 화면에 추가',instSubI:'아이콘이 생겨 앱처럼 열 수 있어요',gT:'홈 화면에 추가',gS:'아이폰에는 설치 단추가 없어요. 사파리에서 세 번만 누르면 돼요.',gSb:'아이폰에는 설치 단추가 없어요. 이 브라우저에서 세 번만 누르면 돼요.',g1:'⋯ 를 누른 뒤 공유 누르기',g1b:'막대에 공유 ⬆︎ 단추가 보이면 바로 누르세요.',g1o:'공유 ⬆︎ 누르기',g1ob:'네모에 화살표 단추예요. 사파리 아래나 위에 있어요.',g2:'"홈 화면에 추가" 고르기',g2b:'안 보이면 목록을 아래로 내리세요.',g3:'"웹 앱으로 열기"를 켠 채로 "추가" 누르기',g3o:'"추가" 누르기',g3b:'홈 화면에 아이콘이 생겨요.',b1:'공유 ⬆︎ 누르기',b1b:'위쪽 주소창에 있어요. 없으면 ⋯ 메뉴 → 공유.',b3b:'아이콘을 누르면 이 브라우저로 열려요.',after:'다 됐으면 늘 홈 화면 아이콘으로 여세요. 링크나 QR 코드로 열면 브라우저로 열려요.',
  dT:'컴퓨터에 설치',dS:'크롬 주소창 오른쪽 끝의 설치 아이콘(또는 ⋮ → "설치")을 누르세요.'},
 zh:{noIc:'如果主屏幕上没看到图标，请在应用列表里找。',ingT:'正在安装…',ingS:'几秒后（有时要 1 分钟）主屏幕上会出现图标。不用再点一次，之后从图标打开就行。',inst:'安装应用',instSub:'手机上会有图标，随时再打开',barT:'安装 {app}',barS:'以后不用再找链接就能打开',barGo:'安装',done:'应用已经安装好了 ✅',
  gThis:'本应用',lang:'语言',theme:'主题',gData:'我的数据',bk:'备份',bkIn:'恢复备份',wipe:'全部清除',gHelp:'帮助',guide:'使用方法（再看一次）',about:'关于本应用',aboutSub:'功能、常见问题和视频',fbSub:'一句话就很有帮助',ct:'联系我们',gShare:'分享',sh:'推荐给朋友',shSub:'二维码、WhatsApp 或其他应用',nt:'新消息通知',ntSub:'留一次邮箱就行',ntOn:'已开启 ✅',gDuriup:'Duriup',apps:'Duriup 的更多应用',appsSub:'免费，日常好用',ch:'我们的频道',chSub:'YouTube：Duriup · Sogno d’Argento · Cinema Ballad',ver:'版本',
  by:'Duriup 出品',cT:'安装应用',cS:'在打开的窗口里点"安装"。',
  aT:'用 Chrome 打开来安装',aS:'这个链接是在别的应用（YouTube、Instagram、TikTok 等）里打开的，不能安装。用 Chrome 就可以。',aGo:'用 Chrome 打开',copy:'复制网址',copied:'网址已复制！粘贴到 Chrome 里。',
  mT:'或者用菜单',m1:'点右上角 ⋮',m2:'如果看到，点"在 Chrome 中打开"',m3:'点"安装应用"或"添加到主屏幕"',
  iT:'用 Safari 打开来添加',iS:'这个链接是在别的应用（Instagram、Facebook、扫码应用等）里打开的，不能添加到主屏幕。点 ⋯ 或指南针，选"在 Safari 中打开"；或复制网址粘贴到 Safari。',copiedI:'网址已复制！粘贴到 Safari 里。',barTI:'把 {app} 放到主屏幕',barGoI:'添加',instI:'添加到主屏幕',instSubI:'会有图标，像应用一样打开',gT:'添加到主屏幕',gS:'iPhone 没有安装按钮：在 Safari 里点 3 下就好。',gSb:'iPhone 没有安装按钮：在这个浏览器里点 3 下就好。',g1:'点 ⋯，再点"共享"',g1b:'如果栏上已经有共享按钮 ⬆︎，直接点它。',g1o:'点共享 ⬆︎',g1ob:'方框加箭头，在 Safari 底部或顶部。',g2:'选"添加到主屏幕"',g2b:'看不到就把列表往下滑。',g3:'保持"作为网页 App 打开"开启，点"添加"',g3o:'点"添加"',g3b:'主屏幕上会出现图标。',b1:'点共享 ⬆︎',b1b:'在地址栏（上方），或 ⋯ 菜单 → 共享。',b3b:'图标会用这个浏览器打开。',after:'好了吗？以后都从主屏幕图标打开。链接和二维码还是会在浏览器里打开。',
  dT:'安装到电脑',dS:'在 Chrome 地址栏右端点安装图标（或 ⋮ → "安装"）。'}
};
// 1.4.9 문구: 테마 스위치 · 사용법
Object.assign(TI.pt,{dark:'Tema escuro',howto:'Como usar',hwSub:'Passo a passo com imagens',hwNext:'Próximo',hwPrev:'Voltar',hwDone:'Entendi'});
Object.assign(TI.es,{dark:'Tema oscuro',howto:'Cómo usar',hwSub:'Paso a paso con imágenes',hwNext:'Siguiente',hwPrev:'Atrás',hwDone:'Entendido'});
Object.assign(TI.en,{dark:'Dark theme',howto:'How to use',hwSub:'Step by step with pictures',hwNext:'Next',hwPrev:'Back',hwDone:'Got it'});
Object.assign(TI.ko,{dark:'어두운 화면',howto:'사용법',hwSub:'그림으로 한 단계씩',hwNext:'다음',hwPrev:'이전',hwDone:'알겠어요'});
Object.assign(TI.zh,{dark:'深色模式',howto:'使用方法',hwSub:'看图一步一步来',hwNext:'下一步',hwPrev:'上一步',hwDone:'知道了'});
// 1.4.8 문구: 복사 글 상자 · 사파리로 열기
Object.assign(TI.pt,{cpT:'Copie aqui',cpS:'Este navegador não deixou copiar. Toque e segure no texto abaixo e escolha "Copiar".',sf:'Abrir no Safari'});
Object.assign(TI.es,{cpT:'Copia aquí',cpS:'Este navegador no dejó copiar. Mantén pulsado el texto de abajo y elige "Copiar".',sf:'Abrir en Safari'});
Object.assign(TI.en,{cpT:'Copy it here',cpS:'This browser didn’t allow copying. Touch and hold the text below and choose "Copy".',sf:'Open in Safari'});
Object.assign(TI.ko,{cpT:'여기서 복사하세요',cpS:'이 브라우저가 복사를 막았어요. 아래 글을 길게 눌러 "복사"를 고르세요.',sf:'Safari로 열기'});
Object.assign(TI.zh,{cpT:'在这里复制',cpS:'这个浏览器不允许复制。请长按下面的文字，选择"复制"。',sf:'在 Safari 中打开'});
// 1.4.15 문구: 나가기 · 만든 사람에게 연락 [KIL 1219·1222]
Object.assign(TI.pt,{ex:'Sair',exQ:'Sair do app?',exY:'Sim',exN:'Não',exTab:'Pode fechar esta aba',exTabS:'O navegador não deixa o site se fechar sozinho. É assim:',exApp:'Para sair, vá para a tela inicial',exAppS:'Este celular não deixou o app se fechar sozinho. É assim:',exHome:'Deslize o dedo de baixo para cima — ou aperte o botão do meio, embaixo da tela.',exNum:'Toque no quadradinho com um número, perto do endereço do site.',exNumB:'Toque no quadradinho com um número, embaixo da tela.',exSaf:'Toque nos dois quadradinhos, embaixo à direita.',exDots:'Toque nos três pontinhos ••• e depois em "Todas as Abas".',exX:'Toque no X desta página.',exDesk:'Clique no X da aba, no alto da janela.',exIn:'Toque no X (ou na seta ←), no alto da tela.',exOr:'Ou só volte para a tela inicial do celular.',exStay:'Continuar usando',par:'Parcerias e criadores: fale com a gente'});
Object.assign(TI.es,{ex:'Salir',exQ:'¿Salir de la app?',exY:'Sí',exN:'No',exTab:'Puedes cerrar esta pestaña',exTabS:'El navegador no deja que el sitio se cierre solo. Se hace así:',exApp:'Para salir, ve a la pantalla de inicio',exAppS:'Este celular no dejó que la app se cerrara sola. Se hace así:',exHome:'Desliza el dedo de abajo hacia arriba — o pulsa el botón del medio, abajo de la pantalla.',exNum:'Toca el cuadradito con un número, cerca de la dirección del sitio.',exNumB:'Toca el cuadradito con un número, abajo de la pantalla.',exSaf:'Toca los dos cuadraditos, abajo a la derecha.',exDots:'Toca los tres puntitos ••• y luego "Todas las pestañas".',exX:'Toca la X de esta página.',exDesk:'Haz clic en la X de la pestaña, arriba en la ventana.',exIn:'Toca la X (o la flecha ←), arriba en la pantalla.',exOr:'O simplemente vuelve a la pantalla de inicio del celular.',exStay:'Seguir usando',par:'Alianzas y creadores: habla con nosotros'});
Object.assign(TI.en,{ex:'Exit',exQ:'Exit the app?',exY:'Yes',exN:'No',exTab:'You can close this tab',exTabS:'The browser doesn’t let a site close itself. Here is how:',exApp:'To exit, go to your home screen',exAppS:'This phone didn’t let the app close itself. Here is how:',exHome:'Swipe up from the bottom — or press the middle button at the bottom of the screen.',exNum:'Tap the small square with a number, near the site address.',exNumB:'Tap the small square with a number, at the bottom of the screen.',exSaf:'Tap the two small squares, at the bottom right.',exDots:'Tap the three dots ••• and then "All Tabs".',exX:'Tap the X on this page.',exDesk:'Click the X on the tab, at the top of the window.',exIn:'Tap the X (or the ← arrow), at the top of the screen.',exOr:'Or just go back to your phone’s home screen.',exStay:'Keep using',par:'Partners and creators: talk to us'});
Object.assign(TI.ko,{ex:'나가기',exQ:'앱에서 나갈까요?',exY:'네',exN:'아니요',exTab:'이 탭을 닫으면 돼요',exTabS:'사이트는 스스로 닫힐 수 없어요. 이렇게 하세요:',exApp:'홈 화면으로 가면 나가져요',exAppS:'이 휴대폰에서는 앱이 스스로 닫히지 못했어요. 이렇게 하세요:',exHome:'화면 맨 아래에서 위로 쓸어 올리세요 — 또는 화면 아래 가운데 버튼을 누르세요.',exNum:'사이트 주소 옆의 숫자가 든 작은 네모를 누르세요.',exNumB:'화면 아래의 숫자가 든 작은 네모를 누르세요.',exSaf:'오른쪽 아래의 겹친 네모 두 개를 누르세요.',exDots:'점 세 개 ••• 를 누르고 "모든 탭"을 누르세요.',exX:'이 페이지의 X 를 누르세요.',exDesk:'창 맨 위, 이 탭의 X 를 누르세요.',exIn:'화면 맨 위의 X(또는 ← 화살표)를 누르세요.',exOr:'그냥 휴대폰 홈 화면으로 가도 돼요.',exStay:'계속 쓰기',par:'제휴·크리에이터: 이야기 나눠요'});
Object.assign(TI.zh,{ex:'退出',exQ:'要退出应用吗?',exY:'是',exN:'否',exTab:'关闭这个标签页就可以了',exTabS:'浏览器不允许网站自己关闭。请这样做:',exApp:'回到主屏幕就退出了',exAppS:'这部手机没有让应用自己关闭。请这样做:',exHome:'从屏幕底部向上滑，或者按屏幕底部中间的按钮。',exNum:'点网址旁边带数字的小方框。',exNumB:'点屏幕底部带数字的小方框。',exSaf:'点右下角重叠的两个小方框。',exDots:'点三个点 •••，再点"所有标签页"。',exX:'点这个页面上的 X。',exDesk:'点窗口顶部这个标签页上的 X。',exIn:'点屏幕顶部的 X(或 ← 箭头)。',exOr:'也可以直接回到手机主屏幕。',exStay:'继续使用',par:'合作与创作者:联系我们'});
// Prioriza 1224 [KIL 1224]: 나가기 안내 창 — 왜 떴는지 기기에 맞춰 말하고 "나가기" 단추를 둠
Object.assign(TI.pt,{exT:'O app não consegue se fechar sozinho',exPc:'Você está usando pelo navegador do computador, e ele não deixa o app fechar a aba. Para sair, toque em “Sair” aqui embaixo.',exMo:'Você está usando pelo navegador do celular, e ele não deixa o app fechar a aba. Para sair, toque em “Sair” aqui embaixo.',exOwn:'Ou feche você mesmo, assim:'});
Object.assign(TI.es,{exT:'La app no puede cerrarse sola',exPc:'La estás usando en el navegador de la computadora, y este no deja que la app cierre la pestaña. Para salir, toca “Salir” aquí abajo.',exMo:'La estás usando en el navegador del celular, y este no deja que la app cierre la pestaña. Para salir, toca “Salir” aquí abajo.',exOwn:'O ciérrala tú, así:'});
Object.assign(TI.en,{exT:'The app can’t close itself',exPc:'You’re using it in your computer’s browser, which doesn’t let the app close the tab. To leave, press “Exit” below.',exMo:'You’re using it in your phone’s browser, which doesn’t let the app close the tab. To leave, tap “Exit” below.',exOwn:'Or close it yourself, like this:'});
Object.assign(TI.ko,{exT:'앱이 스스로 닫히지 못해요',exPc:'지금 컴퓨터의 인터넷 창에서 쓰고 계세요. 인터넷 창은 앱이 탭을 닫지 못하게 막아요. 나가시려면 아래 "나가기"를 누르세요.',exMo:'지금 휴대폰의 인터넷 창에서 쓰고 계세요. 인터넷 창은 앱이 탭을 닫지 못하게 막아요. 나가시려면 아래 "나가기"를 누르세요.',exOwn:'또는 이렇게 직접 닫아도 돼요:'});
Object.assign(TI.zh,{exT:'应用无法自己关闭',exPc:'您正在电脑的浏览器里使用，浏览器不允许应用关闭标签页。要退出，请点下面的“退出”。',exMo:'您正在手机的浏览器里使用，浏览器不允许应用关闭标签页。要退出，请点下面的“退出”。',exOwn:'也可以这样自己关闭：'});
/* 1.5.7 [KIL 1227] 먼저 써 보기: 새 소식 칸에 고르는 칸 하나(저절로 켜지 않음). 고른 사람은 beta:'android' 를 함께 보냄. 아이폰·Play 앱 안에서는 안 보임 */
Object.assign(TI.pt,{ntBeta:'Quero testar o app Android antes de todo mundo',ntBetaHint:'Escreva o Gmail que você usa na Play Store. Avisamos por e-mail quando estiver pronto.'});
Object.assign(TI.es,{ntBeta:'Quiero probar la app Android antes que nadie',ntBetaHint:'Escribe el Gmail que usas en Play Store. Te avisamos por correo cuando esté lista.'});
Object.assign(TI.en,{ntBeta:'I want to try the Android app early',ntBetaHint:'Enter the Gmail you use on the Play Store. We’ll e-mail you when it’s ready.'});
Object.assign(TI.ko,{ntBeta:'안드로이드 앱을 남보다 먼저 써 볼래요',ntBetaHint:'Play 스토어에서 쓰는 Gmail 을 적어 주세요. 준비되면 메일로 알려 드려요.'});
Object.assign(TI.zh,{ntBeta:'我想抢先试用安卓版应用',ntBetaHint:'请填写你在 Play 商店使用的 Gmail。准备好后我们会发邮件通知你。'});
function ti(k){var s=(TI[L()]&&TI[L()][k]);if(s===undefined)s=TI.pt[k];return String(s===undefined?k:s).split('{app}').join(C.appName||C.app);}
Object.assign(TI.pt,{"bkX": "Toque de novo para sair", "bkTo": "Voltar para o {a}", "bkB": "Voltar", "bkF": "Avançar"});
Object.assign(TI.es,{"bkX": "Toca otra vez para salir", "bkTo": "Volver a {a}", "bkB": "Atrás", "bkF": "Adelante"});
Object.assign(TI.en,{"bkX": "Tap back again to exit", "bkTo": "Back to {a}", "bkB": "Back", "bkF": "Forward"});
Object.assign(TI.ko,{"bkX": "한 번 더 누르면 나가요", "bkTo": "{a}(으)로 돌아가기", "bkB": "뒤로", "bkF": "앞으로"});
Object.assign(TI.zh,{"bkX": "再按一次退出", "bkTo": "返回 {a}", "bkB": "后退", "bkF": "前进"});
var BIP=null;
/* 1.4.1 "이 폰에 앱이 있다" 표시 [SorteMax 1207 KIL 휴대폰 실측 → kit 한 곳으로, 기획부 1208]
 * 앱이 깔린 폰은 유튜브 등의 링크가 앱 화면으로 열리는데 그 안에서는 standalone 이 안 잡혀 설치 띠가 떴다.
 * → 아이콘으로 열 때(standalone · 앱 시작 주소 표시 appStart · Play 앱 안 playPackage) 30일 표시를 남기고, 표시가 있으면 "설치됨".
 *   크롬 설치 신호가 오면(= 웹 앱이 없음, 앱을 지운 폰) 표시를 지우고, 설치 끝(appinstalled)이면 표시를 남긴다. */
function inPlayApp(){var p=C.playPackage,t=false;if(!p)return false;
 try{t=document.referrer.indexOf('android-app://'+p)===0;if(t)sessionStorage.setItem(C.storePrefix+'twa','1');else t=!!sessionStorage.getItem(C.storePrefix+'twa');}catch(e){}return t;}
function startHit(){var s=C.appStart;if(!s)return false;
 try{if(typeof s==='function')return !!s();if(s instanceof RegExp)return s.test(H0)||s.test(location.href);
  var q=Q0+'&'+location.search;return [].concat(s).some(function(x){x=String(x).replace(/^\?/,'');return !!x&&q.indexOf(x)>=0;});}catch(e){return false;}}
/* 1.4.18 손님: 설치한 앱(SorteMax 등) 안에서 링크로 열린 다른 앱. display-mode 는 standalone 이지만 이 앱이 깔린 것이 아님 [회사폰 실측 1225].
 * 가르는 법: 손님은 앞 주소(referrer)가 다른 사이트 https, 진짜 깔린 앱은 아이콘·링크 어느 쪽으로 열려도 앞 주소가 빔. PC 크롬은 링크로도 깔린 앱 창이 열려서 뺌 */
function guest(){
 if(!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'')||startHit()||inPlayApp())return false;
 var k=C.storePrefix+'guest';try{if(sessionStorage.getItem(k))return true;
  if(!standalone()||!/^https?:/.test(document.referrer))return false;
  if(new URL(document.referrer).origin===location.origin){var q=new URLSearchParams(Q0),m=q.get('utm_medium');if(q.get('utm_source')!=='house'||!m||m===C.app||appMarkKind()==='pwa')return false;} // 1.4.20 새로 고침·업데이트 뒤엔 앞 주소가 자기 자신 → 우리 앱 링크 꼬리표로 가름(아이콘으로 연 적 있으면 깔린 것)
sessionStorage.setItem(k,'1');}catch(e){return false;}return true;}
function ownApp(){return standalone()&&!guest();}
function appMark(kind){ls('app',(kind==='pwa'?'pwa3':kind)+'|'+Date.now());} // pwa3 = 1.4.20 부터의 표시. 옛 pwa·pwa2 는 손님에게도 남았던 것이라 kit 로 설치한 기록(inst_at)이 있을 때만 믿음
function appMarkKind(){var v=String(ls('app')||'').split('|');if(!v[0]||Date.now()-(+v[1]||0)>=30*864e5)return '';
 if(/^pwa2?$/.test(v[0])&&!ls('inst_at')){appUnmark();return '';}return /^pwa/.test(v[0])?'pwa':v[0];}
function appUnmark(){try{localStorage.removeItem(C.storePrefix+'app');}catch(e){}}
function appCheck(){if(DKENV)return;if(guest()&&appMarkKind()==='pwa')appUnmark();var k=inPlayApp()?'play':ownApp()&&/^android-app:/.test(document.referrer)?'twa':(ownApp()&&!selfRef()||startHit())?'pwa':'';if(k)appMark(k);}
function selfRef(){try{return new URL(document.referrer).origin===location.origin;}catch(e){return false;}} // 새로 고침 뒤엔 깔린 것인지 확실하지 않음 → 30일 표시는 안 남김 // twa = Play 로 깐 앱(playPackage 를 안 준 앱도). 손님으로 와도 지우지 않음
function hasApp(){return ownApp()||inPlayApp()||(!otherBr()&&!!appMarkKind());} // 1.7.4: 크롬 아닌 안드로이드의 표시는 안 믿음(막힌 설치에도 남음)
function storeFor(){var s=C.storeUrl;if(!s)return '';if(typeof s==='string')s={android:s};var u=navigator.userAgent||'';
 if(/Android/i.test(u))return s.android||'';if(isIOS())return s.ios||'';return '';}
function noIc(){return (/Android/i.test(navigator.userAgent||'')||DKENV)?'<p class="dk-sub dk-noic">'+esc(ti('noIc'))+'</p>':'';} // 1.4.6: 안드로이드 10 은 앱 목록에만 아이콘
var ING=0; // 설치 직후 안내를 한 번만
function installing(){if(ING&&Date.now()-ING<5000)return;ING=Date.now();if(document.querySelector('.dk-ing'))return;
 sheet('<div class="dk-ing"><h3>📲 '+esc(ti('ingT'))+'</h3><p class="dk-sub">'+esc(ti('ingS'))+'</p>'+noIc()+'</div><div class="dk-row" style="margin-top:12px"><button type="button" class="dk-p" data-dk-close style="width:100%">'+esc(t('ok'))+'</button></div>');}
var GUIDE=null; // 열려 있는 설치 안내 창(닫기 함수)
function installedNow(){if(GUIDE){GUIDE();GUIDE=null;}BIP=null;appMark('pwa');ls('inst_at',String(Date.now()));renderInstallBits();installing();}
try{
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();BIP=e;tr('install_signal',{});
  if(!(appMarkKind()==='play'&&storeFor())&&!inPlayApp())appUnmark(); // 웹 앱이 없는 폰 → "앱 있음" 표시 지움(Play 앱 표시는 Play 공개 뒤 그대로)
  renderInstallBits();
  if(/[?&]dkinst=1/.test(entrada())&&!document.querySelector('.dk-ov')&&envKind()==='chrome')openInstall('chrome_return');}); // 크롬으로 넘어온 직후: 버튼 한 번이면 설치
 window.addEventListener('appinstalled',function(){tr('install_done',{});installedNow();});
}catch(e){}
var INAPP=/; wv\)|FBAN|FBAV|FB_IAB|Instagram|musical_ly|Bytedance|TikTok|Line\/|KAKAOTALK|Snapchat|Twitter|Pinterest/;
function envKind(skipStore){
 if(DKENV&&!skipStore)return DKENV; // 견본 확인용 (off·store 도 됨) — 이 탭에 남음, ?dkenv=real 로 끝
 if(C.install===false||inPlayApp())return 'off'; // 설치 끔 · Play 앱 안
 var ob=otherBr(); // 크롬 아닌 브라우저: '깔림' 표시를 믿지 않음(막힌 설치에도 appinstalled 가 와서 표시가 남음)
 if(hasApp())return 'installed';
 if(!skipStore&&storeFor())return 'store'; // Play 공개 뒤: 안드로이드는 Play 스토어로
 var u=navigator.userAgent||'';
 if(isIOS())return iosKind(); // ios(사파리) · iosbr(크롬·엣지·파이어폭스 iOS) · iosin(앱 안)
 if(ob)return 'other'; // 설치 신호(BIP)가 와도 크롬으로 여기지 않음
 if(/Android/i.test(u)){if(INAPP.test(u))return 'inapp';return BIP?'chrome':guest()?'guest':'nosig';}
 return BIP?'chrome':'desk';
}
function cleanUrl(extra){var u;try{u=new URL(location.href);u.searchParams.delete('dkenv');u.searchParams.delete('dkinst');u.searchParams.delete('dknoc');u.searchParams.delete('dkl');if(extra)for(var k in extra)u.searchParams.set(k,extra[k]);return u.toString();}catch(e){return location.href;}}
function chromeIntent(){var u=new URL(cleanUrl({dkinst:'1',dkl:L()}));return 'intent://'+u.host+u.pathname+u.search+'#Intent;scheme='+u.protocol.slice(0,-1)+';package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(cleanUrl({dknoc:'1',dkl:L()}))+';end';}
function menuSteps(alone){return (alone?'':'<p class="dk-sub" style="margin:14px 0 6px"><b>'+esc(ti('mT'))+'</b></p>')+'<ol class="dk-steps"><li><span class="dk-ic dk-ict">⋮</span><div><b>1. '+esc(ti('m1'))+'</b></div></li><li><span class="dk-ic dk-ict">↗</span><div><b>2. '+esc(ti('m2'))+'</b></div></li><li><span class="dk-ic">📲</span><div><b>3. '+esc(ti('m3'))+'</b></div></li></ol>'+noIc();}
/* 1.4.18 손님(다른 우리 앱 안에서 열림): 크롬이 진짜 크롬 창으로 내보내는 주소(intent·googlechrome)를 모두 자기 안에서 다시 열어 버림 [회사폰 크롬 159 실측 1225] → 그 자리 ⋮ 메뉴로 설치 */
/* 1.5.5 [KIL 1227 급함] 덮는 창 설치: 가운데 알림창이 맴돌던 것 → 오른쪽 위 ⋮ 를 가리키는 화살표와 한 줄이 남음. 메뉴 이름은 크롬 글 그대로(pt·ko·en 은 회사폰 크롬 159, es·zh 는 크로미움 번역 파일) */
Object.assign(TI.pt,{howGo:'Como instalar',ggL:'Toque em ⋮ → <b>“Instalar e criar atalho”</b> → <b>“Instalar”</b>'});
Object.assign(TI.es,{howGo:'Cómo instalar',ggL:'Toca ⋮ → <b>“Instalar y crear acceso directo”</b> → <b>“Instalar”</b>'});
Object.assign(TI.en,{howGo:'How to install',ggL:'Tap ⋮ → <b>“Install and create shortcut”</b> → <b>“Install”</b>'});
Object.assign(TI.ko,{howGo:'설치 방법',ggL:'⋮ → <b>“설치 및 바로가기 만들기”</b> → <b>“설치”</b> 누르기'});
Object.assign(TI.zh,{howGo:'安装方法',ggL:'点 ⋮ → <b>“安装并创建快捷方式”</b> → <b>“安装”</b>'});
Object.assign(TI.pt,{"gi0": "Toque na bússola (embaixo, à direita)", "gi0b": "Abre esta página no Safari. O menu desta janela pode não ter a opção.", "giS": "No iPhone são 4 toques: primeiro abra no Safari."});
Object.assign(TI.es,{"gi0": "Toca la brújula (abajo, a la derecha)", "gi0b": "Abre esta página en Safari. El menú de esta ventana puede no tener la opción.", "giS": "En el iPhone son 4 toques: primero ábrela en Safari."});
Object.assign(TI.en,{"gi0": "Tap the compass (bottom right)", "gi0b": "It opens this page in Safari. This window’s menu may not have the option.", "giS": "On iPhone it takes 4 taps: first open it in Safari."});
Object.assign(TI.ko,{"gi0": "오른쪽 아래 나침반 누르기", "gi0b": "이 화면이 사파리에서 열려요. 지금 창의 메뉴에는 \"홈 화면에 추가\"가 없을 수 있어요.", "giS": "아이폰에서는 네 번만 누르면 돼요. 먼저 사파리로 여세요."});
Object.assign(TI.zh,{"gi0": "点右下角的指南针", "gi0b": "会在 Safari 中打开本页。当前窗口的菜单里可能没有这个选项。", "giS": "iPhone 上点 4 下就好：先在 Safari 中打开。"});
/* 1.7.4 [KIL 1231 급함] 크롬이 아닌 안드로이드 브라우저(삼성 인터넷 등): 그 브라우저가 만든 설치 꾸러미는 Play 프로텍트가 막거나 검사를 요구함 [회사폰·개인폰 실측 1231] → 설치 창을 띄우지 않고 크롬으로 넘김 */
Object.assign(TI.pt,{iO:'O que você já fez neste navegador não passa para o ícone da tela de início.'});
Object.assign(TI.es,{iO:'Lo que ya hiciste en este navegador no pasa al ícono de la pantalla de inicio.'});
Object.assign(TI.en,{iO:'What you already did in this browser does not move to the Home Screen icon.'});
Object.assign(TI.ko,{iO:'이 브라우저에 적어 둔 것은 홈 화면 아이콘으로 따라가지 않아요.'});
Object.assign(TI.zh,{iO:'你在此浏览器中已记录的内容不会带到主屏幕图标。'});
Object.assign(TI.pt,{oK:'O que você já fez neste navegador não vai junto para o Chrome.',oP:'Se perguntar com o que abrir, toque em Chrome.',oT:'Abra no Chrome para instalar',oS:'Neste navegador o Android pode bloquear a instalação.',oNT:'Sem o Chrome? Use aqui mesmo',oNo:'Não precisa instalar: tudo funciona nesta página. Para ter um ícone, use o menu do navegador e adicione a página à tela inicial.'});
Object.assign(TI.es,{oK:'Lo que ya hiciste en este navegador no pasa a Chrome.',oP:'Si pregunta con qué abrir, toca Chrome.',oT:'Ábrela en Chrome para instalar',oS:'En este navegador Android puede bloquear la instalación.',oNT:'¿Sin Chrome? Úsala aquí',oNo:'No hace falta instalar: todo funciona en esta página. Para tener un icono, usa el menú del navegador y añade la página a la pantalla de inicio.'});
Object.assign(TI.en,{oK:'What you already did in this browser does not move to Chrome.',oP:'If it asks what to open with, tap Chrome.',oT:'Open in Chrome to install',oS:'In this browser Android may block the install.',oNT:'No Chrome? Just use it here',oNo:'No need to install: everything works on this page. For an icon, use the browser menu and add the page to the Home screen.'});
Object.assign(TI.ko,{oK:'이 브라우저에 적어 둔 것은 크롬으로 따라가지 않아요.',oP:'어느 것으로 열지 물으면 Chrome 을 누르세요.',oT:'크롬에서 열어 설치해요',oS:'이 브라우저에서는 안드로이드가 설치를 막을 수 있어요.',oNT:'크롬이 없으면 여기서 그냥 쓰세요',oNo:'설치하지 않아도 이 화면에서 다 돼요. 아이콘이 필요하면: 메뉴 → “현재 페이지 추가” → “홈 화면”.'});
Object.assign(TI.zh,{oK:'你在此浏览器中已记录的内容不会带到 Chrome。',oP:'如果询问用什么打开，请选 Chrome。',oT:'用 Chrome 打开来安装',oS:'在此浏览器中，Android 可能会阻止安装。',oNT:'没有 Chrome？直接在这里用',oNo:'不安装也能正常使用。想要图标：在浏览器菜单里把本页添加到主屏幕。'});
function keepLang(){try{if(C.lang)localStorage.setItem('dk_lang',L());}catch(e){}} // 1.7.6: dk-antes.js 가 크롬으로 넘길 때 읽음
function dklApply(){var m=/[?&]dkl=(pt|es|en|ko|zh)\b/.exec(entrada()),set=C.setLang||MC.lang&&MC.lang.set;if(!m||!set)return; // 1.7.5: 앞 브라우저에서 고른 언어를 이어받음(한 번)
 try{if(sessionStorage.getItem(C.storePrefix+'dkl'))return;sessionStorage.setItem(C.storePrefix+'dkl','1');}catch(e){return;}
 if(L()!==m[1])set(m[1]);}
function entrada(){try{return performance.getEntriesByType('navigation')[0].name||location.href;}catch(e){return location.href;}} // 앱이 주소 값을 지워도 남는 처음 주소
function otherBr(){var n=navigator,u=n.userAgent||'';if(INAPP.test(u))return false;
 if(/SamsungBrowser/i.test(u))return /Android/i.test(u)||n.maxTouchPoints>1; // 삼성 "데스크톱 사이트"는 Android 글자가 없음
 if(!/Android/i.test(u))return false;
 return /OPR\/|OPT\/|EdgA\/|Firefox\/|UCBrowser|MiuiBrowser|HeyTapBrowser|VivoBrowser|YaBrowser|DuckDuckGo|Whale\//.test(u)||!!n.brave||!/Chrome\//.test(u);}
function goChrome(noc){var has=false;try{has=!!(C.temDados&&C.temDados());}catch(e){} // 앱이 알려 줌: 이 브라우저에 적어 둔 것이 있나
 var h=noc?'<h3>'+esc(ti('oNT'))+'</h3><p class="dk-sub">'+esc(ti('oNo'))+'</p>'
  :'<h3>'+esc(ti('oT'))+'</h3><p class="dk-sub">'+esc(ti('oS'))+'</p>'+(has?'<p class="dk-sub"><b>'+esc(ti('oK'))+'</b></p>':'')+'<div class="dk-row"><button type="button" class="dk-p" data-dk-go>'+esc(ti('aGo'))+'</button></div><p class="dk-sub" style="margin-top:8px">'+esc(ti('oP'))+'</p><p class="dk-sub" style="margin-top:14px"><b>'+esc(ti('oNT'))+'.</b> '+esc(ti('oNo'))+'</p>';
 h+='<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>';
 GUIDE=sheet(h,function(b){var g=b.querySelector('[data-dk-go]');if(g)g.onclick=function(){tr('install_to_chrome',{kind:'other'});location.href=chromeIntent();};});}
function guestGuide(){
 var o=document.getElementById('dk-gg');
 if(!o){if(!document.getElementById('dk-css-gg')){var st=document.createElement('style');st.id='dk-css-gg';
   st.textContent='#dk-gg{position:fixed;top:0;height:min(462px,100%);right:0;z-index:2147483600;display:flex;flex-direction:column;align-items:flex-end;pointer-events:none;width:min(320px,92vw);padding:2px 8px 0 0;font-family:inherit}'+
   '#dk-gg i{display:flex;flex:1;flex-direction:column;align-items:center;width:40px;margin:2px 4px 0 0;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5));animation:dk-gg .9s ease-in-out infinite alternate}'+
   '#dk-gg i:after{content:"";flex:1;width:7px;margin-top:-20px;background:#ffb300}#dk-gg svg{width:40px;height:30px;color:#ffb300}'+
   '#dk-gg div{pointer-events:auto;display:flex;align-items:flex-start;gap:6px;background:#14181d;color:#fff;border:2px solid #ffb300;border-radius:16px;padding:12px 6px 12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:1rem;line-height:1.5;text-align:left}'+
   '#dk-gg p{margin:0;word-break:keep-all;overflow-wrap:anywhere}#dk-gg b{color:#ffd54f}#dk-gg button{flex:none;width:40px;height:40px;margin:-6px 0;border:0;background:none;color:#fff;font:inherit;font-size:1rem;cursor:pointer}'+
   '@keyframes dk-gg{from{transform:translateY(10px)}to{transform:translate(0,0)}}@media(prefers-reduced-motion:reduce){#dk-gg i{animation:none}}';document.head.appendChild(st);}
  o=document.createElement('div');o.id='dk-gg';o.setAttribute('role','status');
  o.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 40 30" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 24 20 8l14 16"/></svg></i><div><p></p><button type="button" aria-label="✕">✕</button></div>';
  o.querySelector('button').onclick=function(){o.remove();tr('install_guide_close',{});};
  document.body.appendChild(o);}
 o.querySelector('p').innerHTML=ti('ggL');
 GUIDE=function(){o.remove();};
}
var NOAPI=0;
function openInstall(from){
 var k=envKind();if(k==='off')return;tr('install_open',{kind:k,from:from||''});
 if(againNeeded(k)){sheet('<h3>'+esc(ti('howGo'))+'</h3><p class="dk-sub">'+ti('ggL')+'</p><div class="dk-row"><button type="button" class="dk-p" data-dk-close>'+esc(t('ok'))+'</button></div>');return;}
 if(k==='installed'){if(Date.now()-(+(ls('inst_at')||0))<10*60000){ING=0;installing();}else mtoast(ti('done'));return;} // 막 설치했으면 "설치 중" 안내 다시
 if(k==='store'){var su=storeFor()||(C.storeUrl&&(C.storeUrl.android||C.storeUrl))||'';if(su&&typeof su==='string'){tr('install_store',{from:from||''});location.href=su;return;}
  k=DKENV==='store'?'nosig':envKind(true);if(k==='installed'){mtoast(ti('done'));return;}} // 스토어 주소가 없으면 웹 설치 안내로 [앱기획 1208 점검 3]
 if(BIP&&(k==='chrome'||k==='desk'||k==='nosig'||k==='guest')){var ev=BIP;
  if(from==='chrome_return'){sheet('<h3>'+esc(ti('cT'))+'</h3><p class="dk-sub">'+esc(ti('cS'))+'</p>'+noIc()+'<div class="dk-row"><button type="button" class="dk-p" data-dk-go>'+esc(ti('barGo'))+'</button></div>',function(b,close){b.querySelector('[data-dk-go]').onclick=function(){close();prompt1(ev);};});return;}
  prompt1(ev);return;}
 if(IOSK[k]){iosGuide(from,k);return;}
 if(k==='other'){goChrome(from==='nochrome');return;}
 if(!NOAPI&&typeof navigator.install==='function'&&(k==='guest'||k==='nosig'||k==='desk')){ // 1.5.5: 새 설치 방법이 되는 날 저절로 한 번에
  navigator.install().then(function(){tr('install_done',{via:'api'});installedNow();}).catch(function(e){if(e&&e.name==='AbortError')return;NOAPI=1;openInstall(from);});return;}
 if(k==='guest'){guestGuide();return;}
 var h,copyBtn='<button type="button" class="dk-btn" data-dk-copy style="width:100%;margin-top:8px">'+esc(ti('copy'))+'</button>';
 if(k==='desk')h='<h3>'+esc(ti('dT'))+'</h3><p class="dk-sub">'+esc(ti('dS'))+'</p>';
 else if(k==='chrome')h='<h3>'+esc(ti('cT'))+'</h3>'+menuSteps(true); // 견본에서 신호 없이 chrome 을 고른 경우
 else h='<h3>'+esc(ti('aT'))+'</h3><p class="dk-sub">'+esc(ti('aS'))+'</p><div class="dk-row"><button type="button" class="dk-p" data-dk-go>'+esc(ti('aGo'))+'</button></div>'+copyBtn+menuSteps();
 h+='<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>';
 GUIDE=sheet(h,function(b){
  var g=b.querySelector('[data-dk-go]');if(g)g.onclick=function(){tr('install_to_chrome',{kind:k});location.href=chromeIntent();};
  var c=b.querySelector('[data-dk-copy]');if(c)c.onclick=function(){copyT(cleanUrl(),function(){mtoast(ti('copied'),true);});tr('install_copy',{kind:k});};
 });
}
function prompt1(ev){try{ev.prompt();ev.userChoice.then(function(r){tr('install_choice',{outcome:r&&r.outcome});if(r&&r.outcome==='accepted')installedNow();else renderInstallBits();});}catch(e){}}
function againNeeded(k){ // 1.7.5: '깔림' 표시만 있는 크롬 탭 — 막 지운 폰일 수 있음(크롬이 설치 신호를 1분 넘게 늦게 줌)
 return k==='installed'&&!DKENV&&!BIP&&/Android/i.test(navigator.userAgent||'')&&!INAPP.test(navigator.userAgent||'')&&!standalone()&&!inPlayApp()&&!otherBr()&&Date.now()-(+(ls('inst_at')||0))>10*60000;}
/* 첫 화면 작은 띠: 설치 안 된 사람에게만, ✕ 면 3일 쉼 */
function renderInstallBits(){
 var m=C.installMount;if(typeof m==='string')m=C.installMount=document.querySelector(m);
 var k=envKind(),io=!!IOSK[k],how=k==='guest'&&!BIP&&typeof navigator.install!=='function',hid=+(ls('ibar_hide')||0),show=k!=='installed'&&k!=='off',
  mini=show&&!DKENV&&(Date.now()-hid<3*864e5||io&&Date.now()-(+(ls('ios_seen')||0))<7*864e5); // 1.5: ✕ 로 닫았거나 아이폰 안내를 본 뒤에도 작은 설치 단추는 남음 [KIL 1227]
 if(m){var again=againNeeded(k),want=again?'again':!show?'':mini?'mini':'bar';
  if(!want)m.innerHTML='';else if(!m.firstChild||m.getAttribute('data-dk-ib')!==want){
   m.setAttribute('data-dk-ib',want);
   if(want!=='bar')m.innerHTML='<div class="dk-ibar dk-ibar-mini"><button type="button" data-dk-go></button></div>';
   else{m.innerHTML='<div class="dk-ibar"><img alt="" src="'+esc(C.icon||'icons/icon-192.png')+'"><div><b></b><span></span></div><button type="button" class="dk-go" data-dk-go></button><button type="button" class="dk-ix" aria-label="✕">✕</button></div>';
    m.querySelector('b').textContent=C.appName||C.app;m.querySelector('span').textContent=k==='other'?ti('oT'):d5(io?'subI':'sub');
    m.querySelector('.dk-ix').onclick=function(){ls('ibar_hide',String(Date.now()));tr('install_bar_close',{});renderInstallBits();};
    tr('install_bar_shown',{kind:k});}
   m.querySelector('[data-dk-go]').textContent=again?ti('howGo'):(want==='mini'&&!how?'⬇ ':'')+ti(io?'barGoI':how?'howGo':'barGo');
   m.querySelector('[data-dk-go]').onclick=function(){openInstall(want==='bar'?'bar':want);};}}
 if(MC.mount&&MC.mount.querySelector)renderMais();
}
function cssInst(){
 if(document.getElementById('dk-css-i'))return;var s=document.createElement('style');s.id='dk-css-i';
 var G='var(--green,#00a85a)',BD='var(--bd,rgba(127,127,127,.18))',S2='var(--surf2,rgba(127,127,127,.06))',S3='var(--surf3,rgba(127,127,127,.12))',T1='var(--t1,inherit)',T2='var(--t2,inherit)',T3='var(--t3,#8aa197)',GT='var(--greenT,rgba(0,168,90,.10))',GB='var(--greenB,rgba(0,168,90,.35))';
 s.textContent=
 '#dk-bye{border:1.5px solid rgba(255,255,255,.35);position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.96);background:#101814;color:#fff;font-size:1rem;font-weight:700;padding:14px 20px;border-radius:16px;box-shadow:0 10px 34px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:.18s;z-index:100000;max-width:84vw;text-align:center;width:max-content;max-width:calc(100vw - 48px);box-sizing:border-box;word-break:keep-all;text-wrap:balance}#dk-bye.on{opacity:1;transform:translate(-50%,-50%)}'+
 '#dk-nv{display:flex;flex:none;pointer-events:auto}#dk-nv button{width:40px;height:44px;border:0;background:none;color:inherit;color:'+T1+';padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:12px}#dk-nv button:active{background:'+S3+'}#dk-nv svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#dk-nv button:disabled{opacity:.25;cursor:default}'+
 '.dk-strip #dk-nv{margin-left:-6px;border-right:1px solid '+BD+';padding-right:2px}.dk-nv-head{margin:0 -4px 0 -8px}.dk-nv-head button{width:34px!important}'+
 '.dk-nv-solo{position:fixed;left:10px;bottom:72px;background:linear-gradient(var(--surf,var(--card,transparent)),var(--surf,var(--card,transparent))),var(--bg,Canvas);border:1px solid '+BD+';border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.14);z-index:18}#dk-nv[hidden]{display:none}#dk-nv.dk-nv-no{display:none!important}'+
 '.dk-ix{}'+
 '.dk-ic2{gap:1px}.dk-ic2 svg{width:20px;height:20px}.dk-after{margin:14px 0 0;padding:10px 12px;border-radius:12px;background:'+GT+';color:'+T1+';font-size:.82rem;line-height:1.45}'+
 '.dk-ict{font-size:1.7rem;font-weight:800;line-height:1;color:'+T1+'}.dk-ing h3{margin-bottom:6px}.dk-noic{margin:8px 0 0;font-size:.8rem}'+
 '.dk-l{display:flex;flex-direction:column;gap:16px}.dk-l-g{display:flex;flex-direction:column}'+
 '.dk-l-h{font-size:.72rem;font-weight:700;color:'+T2+';text-transform:uppercase;letter-spacing:.06em;margin:0 6px 6px}'+
 '.dk-l-box{background:var(--surf,rgba(127,127,127,.04));border:1px solid '+BD+';border-radius:18px;overflow:hidden}'+
 '.dk-l-r{display:flex;align-items:center;gap:12px;width:100%;padding:10px 14px;min-height:58px;background:none;border:none;border-bottom:1px solid '+BD+';color:'+T1+';text-align:left;text-decoration:none;font:inherit;cursor:pointer}'+
 '.dk-l-r:last-child{border-bottom:none}.dk-l-r:active{background:'+S3+'}'+
 '.dk-l-r .dk-m-ic{width:38px;height:38px}.dk-l-r strong{display:block;font-size:.92rem;font-weight:600}.dk-l-r small{display:block;font-size:.75rem;color:'+T2+'}'+
 '.dk-l-r .dk-l-v{margin-left:auto;color:'+T2+';font-size:.8rem;white-space:nowrap}.dk-l-r .dk-l-go{margin-left:auto;color:'+T3+';font-size:1.1rem}'+
 '.dk-l-inst .dk-l-box{border:none;background:linear-gradient(135deg,'+G+',var(--green2,#008549))}.dk-l-inst .dk-l-r{color:#fff}.dk-l-inst .dk-l-r small{color:rgba(255,255,255,.85)}.dk-l-inst .dk-m-ic{background:rgba(255,255,255,.2)}.dk-l-inst .dk-l-go{color:#fff}'+
 '.dk-l-lema{text-align:center;margin:20px 0 0;font-size:.84rem;line-height:1.5;color:'+T2+'}.dk-l-lema p{margin:0}.dk-l-lema span{font-style:italic}'+
 '.dk-l-foot{text-align:center;font-size:.76rem;color:'+T2+'}.dk-l-foot a{color:'+T2+';display:inline-flex;align-items:center;min-height:44px;padding:0 6px}'+
 '.dk-sh .dk-m{margin-top:2px}.dk-sh .dk-m-box{border:none;padding:0;background:none}'+
 /* 1.4.10 색 바탕 위 짙은 글 */
 '.dk-ink-d,.dk-ink-d .dk-l-r,.dk-ink-d .dk-l-r small,.dk-ink-d .dk-l-go,.dk-l-inst .dk-ink-d .dk-l-r,.dk-l-inst .dk-ink-d .dk-l-r small,.dk-l-inst .dk-ink-d .dk-l-go{color:#0d1712!important}.dk-l-inst .dk-ink-d .dk-m-ic{background:rgba(0,0,0,.12)!important}'+
 /* 1.4.9 머리줄 단추(SorteMax .icon-btn 모양) */
 '.dk-hd{display:inline-flex;align-items:center;gap:6px;flex:none}.dk-hb{min-width:40px;height:40px;padding:0 10px;border-radius:14px;background:'+S2+';border:1px solid '+BD+';color:'+T1+';font:inherit;font-size:.8rem;font-weight:700;line-height:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:pointer;white-space:nowrap}.dk-hb:active{transform:scale(.94)}.dk-hb-q{font-size:1rem;font-weight:800}.dk-hb{position:relative}.dk-hb::after{content:"";position:absolute;inset:-4px -3px}.dk-hb-x{font-size:.9rem;padding:0 12px}'+
 /* 1.4.15 나가기 창 — 큰 글씨·큰 단추 */
 '.dk-ex{text-align:center}.dk-ex h3{font-size:1.45rem;line-height:1.3;margin:8px 0 14px}.dk-ex-b{display:block;width:100%;min-height:60px;margin-top:10px;border-radius:16px;font:inherit;font-size:1.2rem;font-weight:700;cursor:pointer}.dk-ex-n{background:'+S2+';border:1.5px solid '+BD+';color:'+T1+'}'+
 '.dk-ex-s{margin:0 0 10px;font-size:1rem;line-height:1.45;color:'+T2+'}.dk-ex-st{display:flex;justify-content:center;gap:14px;margin:6px 0 10px}.dk-ex-st>div{flex:1;max-width:240px}.dk-ex-st p{margin:8px 0 0;font-size:1.02rem;line-height:1.4}.dk-ex-pic{width:100%;max-width:130px;height:auto;color:'+T1+'}'+
 '.dk-exg h3{font-size:1.25rem;margin:0 0 8px}.dk-exg .dk-ex-s{font-size:.95rem;margin-bottom:6px}.dk-exg .dk-ex-pic{max-width:78px}.dk-exg .dk-ex-st{margin:2px 0 4px}.dk-exg .dk-ex-st p{font-size:.88rem;margin-top:2px;line-height:1.3}.dk-exg .dk-ex-b{min-height:50px;margin-top:8px;font-size:1.08rem}.dk-ex-r,.dk-ex-a{stroke:'+G+'}.dk-ex-r{animation:dkexr 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes dkexr{50%{transform:scale(1.18)}}@media(prefers-reduced-motion:reduce){.dk-ex-r{animation:none}}'+
 '.dk-l-par{display:flex;flex-direction:column;align-items:center;margin-top:6px}.dk-l-par a{color:'+T1+';text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px;padding:0 8px}'+
 /* 1.4.9 언어 창(SorteMax 방식) */
 '.dk-lg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.dk-lg button{min-height:52px;border-radius:14px;background:'+S2+';border:1.5px solid '+BD+';color:'+T1+';font:inherit;font-size:.95rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}'+
 '.dk-lg button.on{border-color:'+G+';background:'+GT+';color:'+G+'}'+
 /* 테마 스위치(Prioriza 방식) */
 '.dk-sw{position:relative;flex:none;width:44px;height:26px;margin-left:auto;border-radius:99px;background:var(--bd2,rgba(127,127,127,.38));transition:background .2s}.dk-sw i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}'+
 '.dk-l-r[aria-checked=true] .dk-sw{background:'+G+'}.dk-l-r[aria-checked=true] .dk-sw i{left:21px}'+
 /* 사용법 넘겨 보기 */
 '.dk-hw{display:flex;flex-direction:column;max-height:calc(100vh - 40px);max-height:calc(100dvh - 64px)}.dk-hw-hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}.dk-hw-hd h3{flex:1;margin:0}.dk-hw-n{color:'+T2+';font-size:.82rem;font-weight:600}'+
 '.dk-hw-x{background:none;border:none;color:'+T2+';font-size:1.5rem;min-width:44px;min-height:44px;cursor:pointer}'+
 '.dk-hw-tr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;gap:12px;flex:1;min-height:0}.dk-hw-tr::-webkit-scrollbar{display:none}'+
 '.dk-hw-s{flex:0 0 100%;scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;text-align:center;min-height:0}'+
 '.dk-hw-s img{display:block;width:auto;max-width:100%;max-height:52vh;max-height:max(120px,min(52vh,calc(100dvh - 310px)));border-radius:16px;border:1px solid '+BD+';box-shadow:0 4px 16px rgba(0,0,0,.12);background:'+S2+'}'+
 '.dk-hw-s b{display:block;font-size:1.08rem;margin:14px 0 4px}.dk-hw-s p{margin:0;color:'+T2+';font-size:.92rem;line-height:1.5;max-width:340px}'+
 '.dk-hw-dots{display:flex;justify-content:center;gap:6px;margin:14px 0 10px}.dk-hw-dots i{width:7px;height:7px;border-radius:99px;background:'+BD+';transition:all .2s}.dk-hw-dots i.on{width:20px;background:'+G+'}'+
 '.dk-hw-ft{display:flex;gap:8px}.dk-hw-ft .dk-btn{flex:1;font-size:.9rem}.dk-hw-ft .dk-p{flex:2}'+
 /* 1.4.17 글자 150% = 폭 276·250 [KIL 1225] */
 '@media(max-width:340px){'+
 '.dk-l-r strong,.dk-l-r small{white-space:normal;word-break:normal;overflow-wrap:break-word}:lang(ko)>body .dk-l-r strong,:lang(ko)>body .dk-l-r small{word-break:keep-all}'+
 '.dk-l-r{gap:10px;padding:10px 12px}.dk-l-r .dk-m-ic{flex:none}.dk-l-r .dk-m-ic+span{flex:1;min-width:0}.dk-l-r .dk-l-v,.dk-l-r .dk-l-go{flex:none}'+
 '.dk-hd{gap:4px}.dk-hb{min-width:34px;padding:0 7px}.dk-hb-x{font-size:.82rem;padding:0 8px}.dk-hb::after{inset:-4px -2px}'+
 '.dk-hd-w{flex-wrap:wrap!important;height:auto!important}.dk-hd-w>.dk-hd-c{flex:1 0 100%!important;display:flex;justify-content:flex-end}}';
 document.head.appendChild(s);
}
/* 1.7.0 [KIL 1230] 글자 크게(보통·크게·아주 크게). 크롬 웹앱은 폰 글자 크기를 안 따름 → 화면 폭(viewport)을 좁게 알려 화면 전체를 고르게 키움(글·단추·탭·띠·창이 함께).
 * 폰이 이미 키워 주는 곳(안드로이드 앱 웹뷰·인스타 안 창)은 그만큼 빼서 두 번 커지지 않게. 고른 값 = localStorage dk-textsize(0·1·2) */
var TSF=[1,1.15,1.3],TSMIN=290;
var TSL={pt:{t:'Tamanho da letra',n:['Normal','Grande','Muito grande'],q:'Quer ver as letras maiores?',h:'Você pode mudar em “Mais”.',y:'Aumentar',no:'Assim está bom'},
 es:{t:'Tamaño de letra',n:['Normal','Grande','Muy grande'],q:'¿Quieres ver las letras más grandes?',h:'Puedes cambiarlo en “Más”.',y:'Agrandar',no:'Así está bien'},
 en:{t:'Text size',n:['Normal','Large','Extra large'],q:'Show larger text?',h:'You can change it in “More”.',y:'Larger',no:'Keep as is'},
 ko:{t:'글자 크기',n:['보통','크게','아주 크게'],q:'글자를 크게 볼까요?',h:'“더 보기”에서 언제든 바꿀 수 있어요.',y:'크게',no:'그대로'},
 zh:{t:'字体大小',n:['标准','大','超大'],q:'要把字放大吗？',h:'可以随时在“更多”里更改。',y:'放大',no:'保持原样'}};
function tsL(){return TSL[L()]||TSL.pt;}
function tsRaw(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function tsPut(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function tsGet(){var v=+tsRaw('dk-textsize');return v===1||v===2?v:0;}
function tsTouch(){return !!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);}
function tsCan(){return tsTouch()&&txZoom()<1.25&&!!document.querySelector('meta[name=viewport]');}
function tsBase(){var s=window.screen,p=matchMedia('(orientation: portrait)').matches;return p?Math.min(s.width,s.height):Math.max(s.width,s.height);}
function tsApply(){var ms=document.querySelectorAll('meta[name=viewport]');if(!ms.length||!tsTouch())return; /* Next(Prioriza)는 viewport 가 둘 — 크롬은 마지막 것을 씀 → 모두 바꿈 */
 var lv=tsGet(),f=lv?TSF[lv]/txZoom():1,base=tsBase(),w=Math.max(TSMIN,Math.round(base/f)),on=f>1.03&&w<base-4;
 [].forEach.call(ms,function(m){var cur=m.getAttribute('content')||'';if(!m.dkVp||cur!==m.dkVp.set)m.dkVp={orig:cur,set:cur};
  var to=on?['width='+w].concat(m.dkVp.orig.split(',').map(function(x){return x.trim();}).filter(function(x){return x&&!/^(width|initial-scale|minimum-scale|maximum-scale|user-scalable)\s*=/i.test(x);})).join(', '):m.dkVp.orig;
  m.dkVp.set=to;if(to!==cur)m.setAttribute('content',to);});
 var de=document.documentElement;if(de.getAttribute('data-dk-ts')!==String(lv))de.setAttribute('data-dk-ts',lv);
 clearTimeout(tsApply.t);var chk=function(){clearTimeout(tsApply.t);tsApply.t=setTimeout(function(){if(de.style.zoom)de.style.zoom='';if(on&&de.clientWidth>w+8)de.style.zoom=(base/w).toFixed(3);},700);};
 if(document.readyState==='complete')chk();else window.addEventListener('load',chk,{once:true});} /* 화면 폭이 안 먹는 웹뷰(useWideViewPort 꺼짐)는 확대로 */
function tsSet(v,place){tsPut('dk-textsize',v);tsPut('dk-textsize-asked','1');tsApply();tr('text_size',{size:v,place:place||'mais'});renderMais();setTimeout(function(){window.dispatchEvent(new Event('resize'));},250);}
function tsRow(){var l=tsL(),v=tsGet();return '<div class="dk-l-r dk-ts"><span class="dk-m-ic" aria-hidden="true"><span style="font:700 10px system-ui">A</span><span style="font:700 17px system-ui">A</span></span><span><strong>'+esc(l.t)+'</strong><small>'+esc(l.n[v])+'</small></span><span class="dk-ts-b" role="group" aria-label="'+esc(l.t)+'">'+[0,1,2].map(function(i){return '<button type="button" data-dk-ts="'+i+'" aria-label="'+esc(l.n[i])+'" aria-pressed="'+(i===v)+'">A</button>';}).join('')+'</span></div>';}
function tsCss(){if(tsCss.on)return;tsCss.on=1;var s=document.createElement('style');s.textContent=
 '.dk-ts{cursor:default;flex-wrap:wrap}.dk-ts>.dk-m-ic+span{flex:1 1 7em;min-width:0}.dk-ts-b{display:flex;gap:6px;margin-left:auto;flex:none}'+
 '.dk-ts-b button{width:44px;height:44px;padding:0;border-radius:10px;border:1.5px solid rgba(127,127,127,.4);background:transparent;color:inherit;font:700 14px/1 system-ui,sans-serif;cursor:pointer}'+
 '.dk-ts-b button[data-dk-ts="1"]{font-size:19px}.dk-ts-b button[data-dk-ts="2"]{font-size:25px}.dk-ts-b button[aria-pressed="true"]{border-color:currentColor;border-width:3px;background:rgba(127,127,127,.18)}';
 document.head.appendChild(s);}
/* 폰 글자를 키워 둔 사람에게만 한 번. 크롬 159+ 의 env(preferred-text-scale) 로 앎 — 모르는 곳에서는 묻지 않음 */
function tsPhone(){var d=document.createElement('div');d.style.cssText='position:absolute;left:-999px;top:0;visibility:hidden;width:calc(env(preferred-text-scale, 1) * 100px)';document.documentElement.appendChild(d);var v=d.offsetWidth/100;d.remove();return v||1;}
function tsAsk(n){if(tsRaw('dk-textsize')!==null||tsRaw('dk-textsize-asked')||!tsCan()||txZoom()>1.05)return;var ph=tsPhone();if(ph<1.14)return;
 var tb=C.tabs&&document.querySelector(C.tabs),busy=false;try{busy=!!(C.updates&&C.updates.busy&&C.updates.busy());}catch(e){}
 if(busy||!tb||!tb.offsetHeight||[].some.call(document.querySelectorAll('.dk-ov,.dk-ovn,[aria-modal=true]'),function(x){return x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden';})){if((n||0)<20)setTimeout(function(){tsAsk((n||0)+1);},3000);return;}
 var l=tsL();tsPut('dk-textsize-asked','1');tr('text_ask',{phone:ph});
 sheet('<h3>'+esc(l.q)+'</h3><p>'+esc(l.h)+'</p><div class="dk-row" style="margin-top:14px;display:flex;gap:10px"><button type="button" class="dk-btn" data-dk-close style="flex:1">'+esc(l.no)+'</button><button type="button" class="dk-btn dk-p" data-dk-tsy style="flex:1">'+esc(l.y)+'</button></div>',
  function(b,close){b.querySelector('[data-dk-tsy]').onclick=function(){close();setTimeout(function(){tsSet(ph>=1.45?2:1,'ask');},50);};});}
function tsInit(){if(tsInit.on||!window.matchMedia||!document.head)return;tsInit.on=1;tsApply();
 var mq=matchMedia('(orientation: portrait)');if(mq.addEventListener)mq.addEventListener('change',function(){setTimeout(tsApply,200);});
 if(window.MutationObserver)new MutationObserver(function(){if(tsGet()){clearTimeout(tsInit.d);tsInit.d=setTimeout(tsApply,60);}}).observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:['content']});}
/* 더 보기 = 줄 목록. 칸 순서 고정: 설치 · 이 앱(언어·테마·자리 A) · 내 자료(자리 B) · 도움말 · 알리기 · Duriup · (자리 C) · 바닥 */
function lrow(ic,title,sub,act,opt){opt=opt||{};var tag=opt.href?'a':'button',at=opt.href?' href="'+esc(opt.href)+'"'+(opt.ext?' target="_blank" rel="noopener"':''):' type="button"';
 return '<'+tag+' class="dk-l-r"'+at+' data-dk-l="'+esc(act)+'"><span class="dk-m-ic">'+esc(ic)+'</span><span><strong>'+esc(title)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+(opt.val?'<span class="dk-l-v">'+esc(opt.val)+'</span>':'<span class="dk-l-go">›</span>')+'</'+tag+'>';}
function lgrp(h,rows,cls){return rows.length?'<div class="dk-l-g '+(cls||'')+'">'+(h?'<div class="dk-l-h">'+esc(h)+'</div>':'')+'<div class="dk-l-box">'+rows.join('')+'</div></div>':'';}
var LN={pt:'Português',es:'Español',en:'English',ko:'한국어',zh:'中文'};
var LEMA='Antes de baixar, a gente testa.'; // 두리업 표어 [KIL 1229] — 번역하지 않음
function siteApps(){var u='https://duriup.com.br/apps/';try{var x=new URL(u);x.searchParams.set('utm_source',C.app||'app');x.searchParams.set('utm_medium','app');x.searchParams.set('utm_campaign','mais_lema');u=x.toString();}catch(e){}return u;}
function renderMais(){
 var m=MC.mount;if(!m)return;if(MC.layout==='box')return renderMaisBox(); // 옛 큰 상자 모양이 꼭 필요할 때만
 cssInst();
 var h='<div class="dk-m dk-l">',k=envKind();
 if(k!=='installed'&&k!=='off'){var io=!!IOSK[k];h+=lgrp('',[lrow('📲',ti(io?'instI':k==='guest'&&!BIP&&typeof navigator.install!=='function'?'howGo':'inst'),ti(io?'instSubI':k==='other'?'oT':'instSub'),'install')],'dk-l-inst');}
 else if(againNeeded(k))h+=lgrp('',[lrow('📲',ti('howGo'),'','install')],'dk-l-inst');
 var g1=[];if(MC.lang)g1.push(lrow('🌐',ti('lang'),'','lang',{val:LN[L()]}));
 if(MC.theme&&MC.theme.set)g1.push(swRow());else if(MC.theme)g1.push(lrow('🌓',ti('theme'),'','theme',{val:MC.theme.value?MC.theme.value():''}));
 if(tsCan()){tsCss();g1.push(tsRow());}
 (MC.settings||[]).forEach(function(x,i){g1.push(lrow(x.icon||'⚙️',lab(x.label),x.sub?lab(x.sub):'','set'+i,{href:x.href}));});
 h+=lgrp(ti('gThis'),g1);
 if(MC.data||cpOn()){var d=[],md=MC.data||{};if(md.backup)d.push(lrow('💾',ti('bk'),'','bk'));if(md.restore)d.push(lrow('📥',ti('bkIn'),'','bkIn'));if(cpOn())d.push(lrow('🕘',cpT('row'),'','copia'));if(md.wipe)d.push(lrow('🗑️',ti('wipe'),'','wipe'));h+=lgrp(ti('gData'),d);}
 var g3=[];if(hwSteps().length)g3.push(lrow('🧭',ti('howto'),ti('hwSub'),'howto'));else if(MC.guide)g3.push(lrow('🧭',ti('guide'),'','guide'));
 if(MC.aboutUrl)g3.push(lrow('ℹ️',ti('about'),ti('aboutSub'),'about',{href:MC.aboutUrl,ext:true}));
 g3.push(lrow('💬',t('fb'),ti('fbSub'),'fb'));if(C.email)g3.push(lrow('✉️',ti('ct'),C.email,'ct'));
 h+=lgrp(ti('gHelp'),g3);
 var g4=[];if(MC.shareUrl)g4.push(lrow('📤',ti('sh'),ti('shSub'),'share'));
 if(MC.notifyUrl||C.formUrl)g4.push(lrow('🔔',ti('nt'),ti('ntSub'),'notify',notified()?{val:ti('ntOn')}:null));
 h+=lgrp(ti('gShare'),g4);
 h+=lgrp(ti('gDuriup'),[lrow('📱',ti('apps'),ti('appsSub'),'apps'),lrow('▶️',ti('ch'),ti('chSub'),'ch')]);
 if(MC.card){if(typeof MC.card==='string'){var cq=document.querySelector(MC.card);if(cq)MC.card=cq;}h+='<div data-dk-l-card></div>';} /* 카드는 요소로 기억 — 다시 그릴 때 innerHTML 로 지워져도 다시 붙임 [Cine 1213] */
 h+='<div class="dk-l-lema"><p>'+esc(ti('by'))+' — <span lang="pt-BR">'+esc(LEMA)+'</span></p>'+
  '<div class="dk-l-par"><a href="mailto:contato@duriup.com.br?subject='+encodeURIComponent('Parceria — '+(C.appName||C.app))+'" data-dk-par="mail">'+esc(ti('par'))+'</a><a href="https://www.instagram.com/duriup.br/" target="_blank" rel="noopener" data-dk-par="insta">Instagram @duriup.br</a></div></div>'; /* 1.4.15 만든 사람에게 연락 [KIL 1222] */ /* 1.4.13 표어 [KIL 1218] · 1.4.14 둘째 줄은 앱 목록 창 맨 아래로 [기획부 1219] */
 h+='<p class="dk-l-foot">'+(MC.privacyUrl?'<a href="'+esc(MC.privacyUrl)+'">'+esc(tm('priv'))+'</a> · ':'')+(MC.version?'<button type="button" class="dk-ver" data-dk-ver>'+esc(ti('ver'))+' '+esc(MC.version)+'</button> · ':'')+'Duriup</p></div>';
 m.innerHTML=h;
 if(MC.card){var cd=typeof MC.card==='string'?document.querySelector(MC.card):MC.card;if(cd)m.querySelector('[data-dk-l-card]').appendChild(cd);}
 m.querySelectorAll('[data-dk-ts]').forEach(function(b){b.addEventListener('click',function(){tsSet(+b.getAttribute('data-dk-ts'),'mais');});});
 var vb=m.querySelector('[data-dk-ver]');if(vb)vb.onclick=function(){upOpen(true);};
 m.querySelectorAll('[data-dk-par]').forEach(function(b){b.addEventListener('click',function(){tr('partner_tap',{to:b.getAttribute('data-dk-par')});});});
 m.querySelectorAll('[data-dk-l]').forEach(function(b){b.addEventListener('click',function(e){var a=b.getAttribute('data-dk-l');tr('mais_row',{row:a});
  if(a==='about')return;if(a.indexOf('set')===0){var x=MC.settings[+a.slice(3)];if(x&&x.onClick){e.preventDefault();x.onClick();}return;}
  e.preventDefault();maisAct(a);});});
}
/* 1.4.10 [기획부 1213] 색 바탕 위 글 대비: 바탕(그라데이션이면 가장 나쁜 칸)과 흰 글·짙은 글 대비를 잼. 1.7.8 [KIL 1231 '다른 초록 단추처럼 흰색']: 흰 글 대비 3:1 이상이면 흰 글 그대로(업데이트 단추와 같은 색), 3 미만일 때만 짙은 글(.dk-ink-d) */
var INK_SEL='.dk-l-inst .dk-l-box,.dk-p:not([data-dk-tsy]),.dk-m-p,.dk-hw-ft .dk-p';
function _rgb(x){var m=String(x).match(/rgba?\(([^)]+)\)/);if(!m)return null;var a=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1};}
function _lum(c){function f(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);}return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b);}
function _cr(a,b){var x=_lum(a),y=_lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function inkFix(){try{var W={r:255,g:255,b:255},D={r:13,g:23,b:18};
 document.querySelectorAll(INK_SEL).forEach(function(e){if(e.dataset.dkInkBg){e.style.background='';delete e.dataset.dkInkBg;}var st=getComputedStyle(e),cs=[];
  if(st.backgroundImage&&st.backgroundImage.indexOf('gradient')>=0){(st.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).forEach(function(x){var c=_rgb(x);if(c)cs.push(c);});}
  if(!cs.length){var c=_rgb(st.backgroundColor);if(c&&c.a>.5)cs.push(c);}
  if(!cs.length)return;
  var w=Math.min.apply(null,cs.map(function(c){return _cr(W,c);})),d=Math.min.apply(null,cs.map(function(c){return _cr(D,c);}));
  var dk=w<3&&d>w;e.classList.toggle('dk-ink-d',dk);
  if((dk?d:w)<4.5&&!(!dk&&w>=3)){var ink=dk?D:W,best=cs[0];cs.forEach(function(c){if(_cr(ink,c)>_cr(ink,best))best=c;}); // 어느 쪽도 4.5 못 넘으면: 대비 좋은 끝 색 하나로, 그래도 모자라면 그 색을 조금씩 짙게(흰 글)·옅게(짙은 글)
   var c={r:best.r,g:best.g,b:best.b};for(var i=0;i<20&&_cr(ink,c)<4.6;i++){c=dk?{r:c.r+(255-c.r)*.08,g:c.g+(255-c.g)*.08,b:c.b+(255-c.b)*.08}:{r:c.r*.94,g:c.g*.94,b:c.b*.94};}
   e.style.background='rgb('+Math.round(c.r)+','+Math.round(c.g)+','+Math.round(c.b)+')';e.dataset.dkInkBg='1';}});}catch(x){}}
var _inkT=0;function inkSoon(){if(_inkT)return;_inkT=setTimeout(function(){_inkT=0;inkFix();},60);}
function inkWatch(){if(inkWatch.on||!window.MutationObserver)return;inkWatch.on=1;
 new MutationObserver(inkSoon).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class','style']});
 new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t&&t.closest&&(t.closest('.dk-l,.dk-ov,.dk-ibar,[data-dk-l]')||t===document.body)){inkSoon();return;}}}).observe(document.body,{childList:true,subtree:true});
 if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)');if(mq.addEventListener)mq.addEventListener('change',inkSoon);}
 inkSoon();}
/* 1.4.9 [KIL 1213] 언어 창 = 언어만(SorteMax 언어 설정 방식). 앱은 lang:{set:function(코드){…}} 만 넘긴다 */
var FLAG={pt:'🇧🇷',es:'🇪🇸',en:'🇺🇸',ko:'🇰🇷',zh:'🇨🇳'};
function openLang(){
 var o=MC.lang||{};if(!o.set){if(o.onClick)o.onClick();return;}
 var ls=o.langs||['pt','es','en','ko','zh'],cur=L();
 sheet('<h3>'+esc(ti('lang'))+'</h3><div class="dk-lg">'+ls.map(function(c){return '<button type="button" data-dk-lg="'+c+'"'+(c===cur?' class="on" aria-current="true"':'')+'><span aria-hidden="true">'+(FLAG[c]||'')+'</span>'+esc(LN[c]||c)+'</button>';}).join('')+'</div>',
  function(b,close){b.querySelectorAll('[data-dk-lg]').forEach(function(x){x.onclick=function(){var c=x.getAttribute('data-dk-lg');close();if(c!==cur){o.set(c);tr('lang_switch',{lang:c,place:'mais'});}window.DuriupKit.relang();};});});
}
/* 테마 = 그 자리 켜고 끄기(Prioriza 화면 테마 방식, 창 없음). 앱은 theme:{get:fn→'dark'|'light', set:fn('dark'|'light')} */
function isDark(){var o=MC.theme||{};var v=o.get?o.get():'';if(v==='dark'||v===true)return true;if(v==='light'||v===false)return false;return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);}
function swRow(){var on=isDark();return '<button type="button" class="dk-l-r" role="switch" aria-checked="'+on+'" data-dk-l="theme"><span class="dk-m-ic">🌙</span><span><strong>'+esc(ti('dark'))+'</strong></span><span class="dk-sw" aria-hidden="true"><i></i></span></button>';}
function toggleTheme(place){var o=MC.theme;var to=isDark()?'light':'dark';o.set(to);tr('theme_switch',{theme:to,place:place||'mais'});themeSync();}
/* 테마가 바뀌면 더 보기 스위치 표시를 맞춤(앱이 다른 곳에서 바꿨을 때도 DuriupKit.themeSync()) */
function themeSync(){inkSoon();var d=isDark();var r=MC.mount&&MC.mount.querySelector&&MC.mount.querySelector('[data-dk-l=theme]');if(r)r.setAttribute('aria-checked',String(d));}
/* 머리줄 단추(SorteMax 모양) = (?) 도움말 · Sair(나가기) [KIL 1219]. 앱은 머리줄 오른쪽에 빈 칸을 두고 mountHead({mount:'#dkHead', help:fn}) */
var HC={};
function mountHead(o){HC=o||{};HC.mount=typeof HC.mount==='string'?document.querySelector(HC.mount):HC.mount;renderHead();}
function headHelp(){if(HC.help)return HC.help;if(hwSteps().length)return function(){openHowto(0);};return MC.guide||null;}
function renderHead(){var m=HC.mount;if(!m)return;cssInst(); // 1.4.15: (?) · Sair 두 개만. 테마·언어는 더 보기 줄 [KIL 1219]
 var h='';
 if(headHelp())h+='<button type="button" class="dk-hb dk-hb-q" data-dk-h="help" aria-label="'+esc(ti('howto'))+'" title="'+esc(ti('howto'))+'">?</button>';
 h+='<button type="button" class="dk-hb dk-hb-x" data-dk-h="exit">'+esc(ti('ex'))+'</button>';
 m.classList.add('dk-hd');m.innerHTML=h;
 m.querySelectorAll('[data-dk-h]').forEach(function(b){b.onclick=function(){var a=b.getAttribute('data-dk-h');tr('head_btn',{btn:a});
  if(a==='help'){var f=headHelp();if(f)f();}else if(a==='exit')askExit();};});
 headFit();[400,1800].forEach(function(ms){setTimeout(headFit,ms);});
 if(!HC.fit){HC.fit=true;window.addEventListener('resize',headFit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(headFit);}}
/* 1.4.17: 폭 340 이하에서 앱 이름이 단추에 가리거나 뚝 잘리면 단추를 아랫줄로. 앱이 일부러 … 로 줄이는 제목은 그대로 둠 */
function headFit(){var m=HC.mount;if(!m||!m.parentElement)return;var c=m,row=m.parentElement;
 while(row.parentElement&&row!==document.body&&row.getBoundingClientRect().width<innerWidth*.7){c=row;row=row.parentElement;}
 row.classList.remove('dk-hd-w');c.classList.remove('dk-hd-c');
 if(innerWidth>340||row===document.body||!/flex/.test(getComputedStyle(row).display)||!m.offsetWidth)return;
 var left=m.getBoundingClientRect(),w=document.createTreeWalker(row,4),n,bad=false;
 while(!bad&&(n=w.nextNode())){if(!n.textContent.trim()||c.contains(n)||!n.parentElement.offsetWidth)continue;
  var g=document.createRange();g.selectNodeContents(n);var b=g.getBoundingClientRect(),p=n.parentElement,cut=null;
  for(;p&&row.contains(p);p=p.parentElement){var cs=getComputedStyle(p);if(cs.display!=='inline'&&cs.overflowX!=='visible'){cut=[/flex|grid/.test(cs.display)?'':cs.textOverflow,p.getBoundingClientRect().right];break;}}
  if(cut&&cut[0]==='ellipsis')continue; // 칸(flex) 안 글에는 … 가 안 붙고 뚝 잘림(Cinema Ballad)
  if(cut?b.right>cut[1]+1:(b.right>left.left+1&&b.left<left.right&&b.bottom>left.top&&b.top<left.bottom))bad=true;}
 if(bad){row.classList.add('dk-hd-w');c.classList.add('dk-hd-c');}}
/* ── 7) 나가기 [KIL 1219] ── 묻고 → 첫 화면으로 되돌리고 → window.close(). 닫혔다고 말하지 않는다: 아직 보이면 못 닫힌 것이라 나가는 법을 그림으로 */
function askExit(){
 tr('exit_tap',{step:'ask',env:exEnv()});var cw=null;
 var close0=sheet('<div class="dk-ex"><h3>'+esc(ti('exQ'))+'</h3><button type="button" class="dk-ex-b dk-p" data-dk-ex="y">'+esc(ti('exY'))+'</button><button type="button" class="dk-ex-b dk-ex-n" data-dk-ex="n">'+esc(ti('exN'))+'</button></div>',
  function(b,close){b.querySelectorAll('[data-dk-ex]').forEach(function(x){x.onclick=function(){var y=x.getAttribute('data-dk-ex')==='y';tr('exit_tap',{step:y?'yes':'no',env:exEnv()});close();if(y){if(exEnv()==='browser')exitGuide();else doExit();}};});},!NAV.opt.hist,function(){var w=cw;cw=null;if(w)try{w.destroy();}catch(e){}}); // Prioriza 1224: 이 창은 기록 칸을 남기지 않음(남기면 크롬이 탭 닫기를 막음)
 // 1.4.16: 기록 칸 없이도 뒤로 가기 = 이 창만 닫힘. CloseWatcher 가 없는 곳(아이폰 사파리 등)은 전처럼 뒤로 = 앞 화면
 if(cwOK())try{cw=new CloseWatcher();cw.onclose=function(){if(!cw)return;cw=null;tr('exit_tap',{step:'no',env:exEnv()});close0();};}catch(e){cw=null;}
}
function exEnv(){return inPlayApp()?'play':standalone()?'app':inApp()?'inapp':'browser';}
function doExit(){
 var gone=false;function hid(){gone=true;}window.addEventListener('pagehide',hid);
 setTimeout(function(){if(NAV.opt.hist){ST=[{t:NAV.base,y:0}];PI=0;if(NAV.cur!==NAV.base)hiShow();return;}if(NAV.base&&NAV.cur!==NAV.base){navShow(NAV.base);navSync();}},150);
 setTimeout(function(){try{window.close();}catch(e){}},700);
 setTimeout(function(){window.removeEventListener('pagehide',hid);if(gone||window.closed||document.visibilityState!=='visible')return;exitGuide();},1500);
}
function exPic(k){ // 휴대폰(또는 창) 그림에 누를 곳 하나를 동그라미로
 var S='stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"',o,x=0,y=0,f='<rect x="22" y="4" width="76" height="132" rx="12" '+S+'/>';
 var ln='<path d="M34 58h52M34 70h40M34 82h46" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".25"/>';
 if(k==='num'||k==='numb'){x=84;y=k==='num'?23:119;o=f+'<rect x="30" y="'+(y-7)+'" width="40" height="14" rx="7" fill="currentColor" opacity=".18"/><rect x="'+(x-7)+'" y="'+(y-7)+'" width="14" height="14" rx="3.5" '+S+'/><text x="'+x+'" y="'+(y+3.8)+'" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">1</text>'+ln;}
 else if(k==='saf'){x=84;y=119;o=f+'<rect x="77" y="115" width="10" height="10" rx="2" '+S+'/><path d="M81 112h8a2 2 0 0 1 2 2v7" '+S+'/><path d="M32 119h28" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".25"/>'+ln;}
 else if(k==='dots'){x=84;y=119;o=f+'<circle cx="79" cy="119" r="1.9" fill="currentColor"/><circle cx="84" cy="119" r="1.9" fill="currentColor"/><circle cx="89" cy="119" r="1.9" fill="currentColor"/><rect x="30" y="112" width="40" height="14" rx="7" fill="currentColor" opacity=".18"/>'+ln;}
 else if(k==='x'){x=78;y=46;o=f+'<rect x="34" y="36" width="52" height="72" rx="7" '+S+'/><path d="M74.500 42.500l7 7M81.500 42.500l-7 7" '+S+'/><path d="M42 66h36M42 77h26M42 88h32" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".25"/>';}
 else if(k==='in'){x=35;y=23;o=f+'<path d="M31 19l8 8M39 19l-8 8" '+S+'/><path d="M52 23h34" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".25"/>'+ln;}
 else if(k==='desk'){x=58;y=36;o='<rect x="4" y="24" width="112" height="84" rx="8" '+S+'/><path d="M4 48h112M12 48V34a5 5 0 0 1 5-5h45a5 5 0 0 1 5 5v14" '+S+'/><path d="M55 35l6 6M61 35l-6 6" '+S+'/><path d="M18 64h72M18 76h56M18 88h64" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".25"/>';y=38;}
 else {x=60;y=119;o=f+'<circle cx="60" cy="119" r="6" '+S+'/><path d="M60 98V60M49 71l11-11 11 11" class="dk-ex-a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';}
 return '<svg class="dk-ex-pic" viewBox="0 0 120 140" aria-hidden="true">'+o+'<circle class="dk-ex-r" cx="'+x+'" cy="'+y+'" r="15" fill="none" stroke-width="4"/></svg>';}
function exitGuide(){
 var u=navigator.userAgent||'',e=exEnv(),app=e==='play'||e==='app',br=e==='browser',mob=isIOS()||/Android|Mobile/i.test(u),st;
 if(app)st=[['home','exHome']];
 else if(e==='inapp')st=[['in','exIn']];
 else if(isIOS())st=isSafari()?[[(+((/Version\/(\d+)/.exec(u)||[])[1]||0)>=26)?'dots':'saf',null],['x','exX']]:[['numb','exNumB'],['x','exX']];
 else if(mob)st=/SamsungBrowser/i.test(u)?[['numb','exNumB'],['x','exX']]:[['num','exNum'],['x','exX']];
 else st=[['desk','exDesk']];
 st.forEach(function(x){if(!x[1])x[1]=x[0]==='dots'?'exDots':'exSaf';});
 tr('exit_tap',{step:'guide',env:e});
 sheet('<div class="dk-ex dk-exg"><h3>'+esc(ti(br?'exT':app?'exApp':'exTab'))+'</h3><p class="dk-ex-s">'+esc(ti(br?(mob?'exMo':'exPc'):app?'exAppS':'exTabS'))+'</p>'+(br?'<p class="dk-ex-s"><b>'+esc(ti('exOwn'))+'</b></p>':'')+'<div class="dk-ex-st">'+
  st.map(function(x,i){return '<div>'+exPic(x[0])+'<p>'+(st.length>1?'<b>'+(i+1)+'.</b> ':'')+esc(ti(x[1]))+'</p></div>';}).join('')+'</div>'+
  (br?'<button type="button" class="dk-ex-b dk-p" data-dk-leave>'+esc(ti('ex'))+'</button>':'')+'<button type="button" class="dk-ex-b dk-ex-n" data-dk-close>'+esc(ti('exStay'))+'</button></div>',
  function(b,close){var x=b.querySelector('[data-dk-leave]');if(x)x.onclick=function(){x.disabled=true;tr('exit_tap',{step:'leave',env:e});leaveTab();};},true);
}
/* 바로 나가기 [KIL 1224] — 누른 뒤에는 아무 창도 띄우지 않음: ① 탭을 닫음(기록이 한 칸이면 크롬이 허락) ② 앞에 보던 곳으로(우리 화면 칸은 건너뜀) ③ 둘 다 안 되면 구글 첫 화면(인터넷이 없으면 빈 화면) */
function leaveTab(){
 var gone=false;window.addEventListener('pagehide',function(){gone=true;},{once:true});
 function out(){if(!gone)location.replace(navigator.onLine===false?'about:blank':'https://www.google.com/');}
 try{window.close();}catch(e){}
 setTimeout(function(){if(gone||window.closed)return;
  var n=window.navigation&&navigation.currentEntry,k=n?n.index+1:((history.state&&history.state.dkD)||0)+((history.state||{}).dkG===1?2:1);
  if(n?history.length<=navigation.entries().length:history.length<=k)return out();
  try{sessionStorage.setItem('dk_leave',String(Date.now()));}catch(e){}
  hGo(-k);setTimeout(out,2500);},400);
}
/* 옛 사파리·파이어폭스(Navigation API 없음): 뒤로 간 곳이 또 우리 화면이면 이어서 나감. 뒤로 가서 온 때만 — 링크로 새로 열면 그대로 앱 */
window.addEventListener('pageshow',function(ev){try{
 if(ev.persisted)document.querySelectorAll('[data-dk-leave]').forEach(function(x){x.disabled=false;});
 var at=+sessionStorage.getItem('dk_leave')||0;if(!at)return;sessionStorage.removeItem('dk_leave');
 var nv=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type,old=performance.navigation&&performance.navigation.type===2;
 if(Date.now()-at<6000&&(ev.persisted||nv==='back_forward'||old))setTimeout(leaveTab,50);
}catch(e){}});
/* 사용법 = 넘겨 보기(단계마다 큰 그림 + 짧은 글). 앱은 howto:{steps:[{img:'주소'|{pt:…}, t:{pt:…}, d:{pt:…}}]} — 내용은 앱마다 */
function hwSteps(){var h=MC.howto;return (h&&h.steps)||[];}
function openHowto(start){
 var st=hwSteps();if(!st.length){if(MC.guide)MC.guide();return;}
 var n=st.length,i=Math.max(0,Math.min(n-1,start||0));
 var h='<div class="dk-hw"><div class="dk-hw-hd"><h3>'+esc(MC.howto.title?lab(MC.howto.title):ti('howto'))+'</h3><span class="dk-hw-n"></span><button type="button" class="dk-hw-x" data-dk-close aria-label="'+esc(t('close'))+'">×</button></div><div class="dk-hw-tr">'+
  st.map(function(x,k){var im=lab(x.img);return '<div class="dk-hw-s">'+(im?'<img src="'+esc(im)+'" alt=""'+(k>1?' loading="lazy"':'')+'>':'')+'<b>'+esc(lab(x.t))+'</b>'+(x.d?'<p>'+esc(lab(x.d))+'</p>':'')+'</div>';}).join('')+
  '</div><div class="dk-hw-dots">'+st.map(function(){return '<i></i>';}).join('')+'</div><div class="dk-hw-ft"><button type="button" class="dk-btn" data-dk-hw-p>'+esc(ti('hwPrev'))+'</button><button type="button" class="dk-p" data-dk-hw-n></button></div></div>';
 tr('howto_open',{});
 sheet(h,function(b,close){var tr_=b.querySelector('.dk-hw-tr'),dots=b.querySelectorAll('.dk-hw-dots i'),pv=b.querySelector('[data-dk-hw-p]'),nx=b.querySelector('[data-dk-hw-n]'),cnt=b.querySelector('.dk-hw-n');
  b.style.maxHeight='calc(100vh - 24px)';b.style.maxHeight='calc(100dvh - 24px)';
  function show(k){i=k;dots.forEach(function(d,j){d.classList.toggle('on',j===i);});cnt.textContent=(i+1)+' / '+n;pv.style.visibility=i?'visible':'hidden';nx.textContent=i===n-1?ti('hwDone'):ti('hwNext')+' →';}
  function go(k){tr_.scrollTo({left:k*tr_.clientWidth+k*12,behavior:'smooth'});show(k);}
  var tmr;tr_.addEventListener('scroll',function(){clearTimeout(tmr);tmr=setTimeout(function(){var k=Math.round(tr_.scrollLeft/(tr_.clientWidth+12));if(k!==i)show(k);},80);});
  pv.onclick=function(){if(i>0)go(i-1);};
  nx.onclick=function(){if(i<n-1)go(i+1);else{tr('howto_done',{});close();}};
  dots.forEach(function(d,j){d.onclick=function(){go(j);};});
  show(i);if(i)setTimeout(function(){tr_.scrollLeft=i*(tr_.clientWidth+12);},0);});
}
function boxSheet(inner){return sheet('<div class="dk-m">'+inner+'</div><div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>',function(b){bindMais(b);});}
function maisAct(a){
 if(a==='install')return openInstall('mais');
 if(a==='lang'&&MC.lang)return openLang();
 if(a==='theme'&&MC.theme&&MC.theme.set)return toggleTheme();
 if(a==='theme'&&MC.theme&&MC.theme.onClick)return MC.theme.onClick();
 if(a==='howto')return openHowto(0);
 if(a==='copia')return openCopies();
 if(a==='bk')return MC.data.backup();if(a==='bkIn')return MC.data.restore();if(a==='wipe')return MC.data.wipe();
 if(a==='guide')return MC.guide();
 if(a==='fb')return openFeedback('mais');
 if(a==='apps')return openApps();
 if(a==='share'){var su=MC.shareUrl.replace(/^https?:\/\//,'').replace(/\/$/,'');
  return boxSheet('<div class="dk-m-box dk-m-share"><h3>'+esc(tm('shTitle'))+'</h3><p class="dk-m-sub" style="margin-bottom:4px">'+esc(tm('shSub'))+'</p>'+
  (MC.shareQr?'<img class="dk-m-qr" src="'+esc(MC.shareQr)+'" alt="QR code" width="168" height="168">':'')+
  '<a class="dk-m-link" href="'+esc(MC.shareUrl)+'" target="_blank" rel="noopener">'+esc(su)+'</a>'+
  '<p class="dk-m-sub" style="margin:12px 0 0">'+esc(tm('shOr'))+'</p><div class="dk-m-msg" data-dk-m-smsg></div>'+
  '<div class="dk-m-acts"><button class="dk-m-p" data-dk-m-scopy><span>'+esc(tm('shCopy'))+'</span></button><a class="dk-m-wa" data-dk-m-swa href="#" target="_blank" rel="noopener"><span>'+esc(tm('shWa'))+'</span></a><button class="dk-m-s" style="min-height:46px" data-dk-m-snat><span>'+esc(tm('shMore'))+'</span></button></div></div>');}
 if(a==='notify'){var oldOn=MC.onNotify;
  return boxSheet(ntfHtml());}
 if(a==='ct'){
  return boxSheet('<h3 style="margin-bottom:10px">'+esc(ti('ct'))+'</h3><div class="dk-m-col"><div class="dk-m-mail"><div><small>'+esc(tm('mailLbl'))+'</small><a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a></div><button class="dk-m-copy" data-dk-m-mcopy>'+esc(tm('copy'))+'</button></div>'+
  '<div class="dk-m-form"><div class="dk-m-fg"><label for="dkmTipo">'+esc(tm('tipo'))+'</label><select class="dk-m-fi" id="dkmTipo" data-dk-k="tipo"><option value="sugestao">'+esc(tm('ctSug'))+'</option><option value="bug">'+esc(tm('ctBug'))+'</option><option value="parceria">'+esc(tm('ctPar'))+'</option><option value="outro">'+esc(tm('ctOut'))+'</option></select></div>'+
  '<div class="dk-m-fg"><label for="dkmNome">'+esc(tm('nome'))+'</label><input type="text" class="dk-m-fi" id="dkmNome" data-dk-k="nome" placeholder="'+esc(tm('nomePh'))+'" autocomplete="name"></div>'+
  '<div class="dk-m-fg"><label for="dkmMsg">'+esc(tm('msg'))+'</label><textarea class="dk-m-fi" id="dkmMsg" data-dk-k="msg" placeholder="'+esc(tm('msgPh'))+'"></textarea></div>'+
  '<button class="dk-m-p" data-dk-m-send><span>'+esc(tm('send'))+'</span></button><p class="dk-m-fnote">'+esc(tm('note'))+'</p></div></div>');}
 if(a==='ch'){var ch=MC.channels||CH,r='<h3 style="margin-bottom:10px">'+esc(ti('ch'))+'</h3><div class="dk-m-list">';
  ch.forEach(function(c){r+='<a class="dk-m-row" href="'+esc(c.url)+'" target="_blank" rel="noopener"><img src="'+esc(c.icon)+'" alt="'+esc(c.name)+'" width="40" height="40"><div><strong>'+esc(c.name)+'</strong><span>'+esc(c.d?tm(c.d):lab(c.desc))+'</span></div></a>';});
  return boxSheet(r+'</div>');}
}

/* ══ 1.5 [KIL 1227] 아래 고정 띠 · 설치 띠 · 업데이트 창 · 새 탭 ══ */
var D5={
 pt:{sub:'Abre direto, sem link',subI:'Na tela de início, como app',more:'Ver mais',un:'Nova atualização',wn:'O que mudou',up:'Atualizar',later:'Depois',done:'Atualizado!',was:'Antes',now:'Agora',retry:'Tentar de novo',fail:'Não deu para baixar. Veja a internet.',ok:'Entendi',bar:'Nova atualização disponível'},
 es:{sub:'Ábrela sin buscar el enlace',subI:'En tu inicio, como app',more:'Ver más',un:'Nueva actualización',wn:'Qué cambió',up:'Actualizar',later:'Más tarde',done:'¡Actualizada!',was:'Antes',now:'Ahora',retry:'Probar de nuevo',fail:'No se pudo descargar. Revisa tu internet.',ok:'Entendido',bar:'Hay una actualización'},
 en:{sub:'Open it without a link',subI:'On your Home Screen',more:'More',un:'New update',wn:'What changed',up:'Update',later:'Later',done:'Updated!',was:'Before',now:'Now',retry:'Try again',fail:'Could not download. Check your internet.',ok:'Got it',bar:'An update is ready'},
 ko:{sub:'링크 없이 바로 열어요',subI:'홈 화면에서 앱처럼',more:'더 보기',un:'새 업데이트',wn:'이번에 바뀐 것',up:'업데이트',later:'나중에',done:'업데이트됐어요',was:'문제',now:'고침',retry:'다시 해 보기',fail:'받지 못했어요. 인터넷을 확인해 주세요.',ok:'알겠어요',bar:'새 업데이트가 있어요'},
 zh:{sub:'不用链接，直接打开',subI:'放在主屏幕，像应用一样',more:'更多',un:'新版本',wn:'本次更新',up:'更新',later:'以后',done:'更新好了',was:'问题',now:'修复',retry:'重试',fail:'没下载下来，请检查网络。',ok:'知道了',bar:'有新版本'}};
function d5(k){return (D5[L()]||D5.pt)[k];}
function css15(){
 if(document.getElementById('dk-css-15'))return;var s=document.createElement('style');s.id='dk-css-15';
 var G='var(--green,#00a85a)',G2='var(--green2,var(--green,#008549))',ON='var(--onAccent,#fff)',BG='var(--bg,#fff)',SF='var(--surf,var(--card,#fff))',T1='var(--t1,#111)',T2='var(--t2,#555)',BD='var(--bd,rgba(127,127,127,.2))',SA='env(safe-area-inset-bottom,0px)',TB='calc(56px + '+SA+')';
 var SOLID='linear-gradient('+SF+','+SF+'),'+BG;
 s.textContent=
 /* 설치 띠 (A안) */
 '.dk-ibar{position:relative;display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:10px 10px 10px 12px;border-radius:18px;color:'+T1+';text-align:left;background:'+SOLID+';border:1px solid '+BD+';box-shadow:0 6px 20px rgba(0,0,0,.10)}'+
 '.dk-ibar img{width:44px;height:44px;border-radius:12px;flex:none;object-fit:cover}.dk-ibar>div{flex:1;min-width:0}.dk-ibar b{display:block;font-size:.95rem;font-weight:700;line-height:1.25}'+
 '.dk-ibar span{display:block;font-size:.76rem;line-height:1.3;color:'+T2+';margin-top:2px}.dk-ibar b,.dk-ibar span{word-break:keep-all;overflow-wrap:anywhere}'+
 '.dk-ibar .dk-go{flex:none;position:relative;border:0;border-radius:999px;background:'+G+';color:'+ON+';font:inherit;font-weight:700;font-size:.84rem;min-height:36px;padding:0 16px;cursor:pointer;white-space:nowrap}.dk-ibar .dk-go::after{content:"";position:absolute;inset:-4px}'+
 '.dk-ibar .dk-ix{flex:none;width:44px;height:44px;margin:0 -10px 0 -8px;border:0;background:none;color:'+T2+';opacity:.55;font-size:.8rem;cursor:pointer}'+
 '.dk-ibar-mini{justify-content:flex-end;background:none;border:0;box-shadow:none;padding:0;margin-bottom:4px}.dk-ibar-mini button{min-height:44px;border:1px solid '+BD+';border-radius:999px;background:'+SOLID+';color:'+T1+';font:inherit;font-size:.8rem;font-weight:700;padding:0 14px;cursor:pointer}'+
 '@media(max-width:400px){.dk-ibar:not(.dk-ibar-mini){gap:8px;padding:8px 8px 8px 10px;border-radius:16px}.dk-ibar img{width:40px;height:40px;border-radius:10px}.dk-ibar b{font-size:.9rem}.dk-ibar span{font-size:.72rem;line-height:1.25;margin-top:1px}.dk-ibar .dk-go{padding:0 12px;font-size:.8rem}.dk-ibar .dk-ix{width:36px;margin:0 -6px}}'+
 '@media(max-width:340px){.dk-ibar:not(.dk-ibar-mini){gap:6px;padding:8px 6px 8px 8px}.dk-ibar img{width:32px;height:32px;border-radius:8px}.dk-ibar b{font-size:.84rem}.dk-ibar span{font-size:.68rem}.dk-ibar .dk-go{padding:0 9px;font-size:.76rem}.dk-ibar .dk-ix{width:30px;margin:0 -5px 0 -4px}}'+
 /* 아래 탭 56 */
 'html.dk-dock .dk-tabs{height:auto!important;min-height:'+TB+'!important;padding-top:0!important;padding-bottom:'+SA+'!important;box-sizing:border-box!important}'+
 'html.dk-dock .dk-tabs svg{width:22px!important;height:22px!important;flex:none}html.dk-dock .dk-tabs :is(button,a){font-size:calc(11px * var(--dk-ft,1) * var(--dk-fit,1))!important;line-height:1.2!important;height:auto!important;min-height:56px!important;padding-left:2px!important;padding-right:2px!important;padding-top:2px!important;padding-bottom:2px!important;margin-top:0!important;justify-content:center!important;min-width:44px!important;white-space:normal!important;overflow:visible!important;text-align:center;word-break:keep-all;overflow-wrap:anywhere}'+
 'html.dk-dock .dk-tabs :is(button,a) span{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;max-width:100%}'+
 /* 띠 */
 'html.dk-dock{--dk-strip:var(--dk-striph,46px);--dk-bottom:calc(var(--dk-tabh,'+TB+') + var(--dk-strip))}html.dk-dock.dk-dock-off{--dk-strip:0px}'+
 '#dk-dock{position:fixed;left:0;right:0;bottom:var(--dk-tabh,'+TB+');min-height:46px;z-index:19;background:'+SOLID+';border-top:1px solid '+BD+';box-sizing:border-box}html.dk-dock-off #dk-dock{display:none}'+
 '#dk-dock .dk-strip{margin:0 auto;padding:0 10px 0 12px;border:0;border-radius:0;background:none;min-height:45px;max-width:520px;gap:10px;color:'+T1+'}'+
 '#dk-dock .dk-ad{min-height:44px}#dk-dock .dk-ad img{width:30px;height:30px}#dk-dock .dk-ad b{font-size:calc(.8rem * var(--dk-fs,1));line-height:1.25}#dk-dock .dk-ad span{font-size:calc(.72rem * var(--dk-fs,1));line-height:1.3;color:'+T2+'}'+
 '#dk-dock .dk-btn{position:relative;min-height:30px;padding:2px 12px;border-radius:999px;border:1px solid '+BD+';color:'+T1+';white-space:nowrap;font-size:calc(12px * var(--dk-fs,1))}#dk-dock .dk-btn::after{content:"";position:absolute;inset:-7px -4px}'+
 '@media(max-width:340px){#dk-dock .dk-strip{gap:6px;padding:0 6px 0 8px}#dk-dock .dk-ad{gap:8px}#dk-dock .dk-btn{padding:2px 8px}}'+
 '@media print{#dk-dock,#dk-nv,#dk-upbar,.dk-ibar{display:none!important}}'+
 /* ‹ › */
 'html.dk-dock #dk-nv.dk-nv-solo{left:10px!important;bottom:calc(var(--dk-bottom) + 8px + var(--dk-lift,0px))!important;border-radius:999px!important;background:'+BG+'!important;box-shadow:0 3px 10px rgba(0,0,0,.16)!important;transition:transform .2s,opacity .2s}'+
 'html.dk-dock #dk-nv.dk-nv-solo button{width:44px!important;height:44px!important}html.dk-dock #dk-nv.dk-nv-solo svg{width:21px!important;height:21px!important}'+
 'html.dk-dock #dk-nv.dk-nv-solo.dk-nv-hide{opacity:0;transform:translateY(14px);pointer-events:none}html.dk-dock #dk-nv.dk-nv-solo.dk-nv-cover{opacity:0;visibility:hidden;pointer-events:none}html.dk-dock #dk-nv-sp{display:none}'+
 /* 업데이트 창 */
 '@keyframes dk5up{from{transform:translateY(100%)}}.dk-sh:has(>.dk-u){animation:dk5up .38s cubic-bezier(.2,.8,.25,1)}'+
 '.dk-u h3{margin:0 0 8px}.dk-u .dk-uv{display:inline-flex;align-items:center;gap:8px;font-size:.82rem;font-weight:700;color:'+T2+';border:1px solid '+BD+';border-radius:999px;padding:5px 12px}.dk-uv b{color:'+T1+'}'+
 '.dk-u ul{list-style:none;margin:14px 0 16px;padding:0;display:flex;flex-direction:column;gap:12px}.dk-u li{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:.92rem;line-height:1.45}.dk-u li i{font-style:normal;font-size:.72rem;font-weight:700;color:'+T2+';padding-top:3px;white-space:nowrap}.dk-u li i.on{color:'+G+'}.dk-u li p{margin:0;word-break:keep-all;overflow-wrap:anywhere}.dk-u li p.was{color:'+T2+'}'+
 '.dk-ua{min-height:104px;display:flex;flex-direction:column;gap:8px}.dk-u .dk-ua{position:sticky;bottom:-16px;margin:0 -16px -16px;padding:8px 16px 16px;background:var(--bg2,var(--surf,#fff))}.dk-up{min-height:52px;border:0;border-radius:999px;background:'+G+';color:'+ON+';font:inherit;font-size:1rem;font-weight:700;cursor:pointer}.dk-lt{min-height:44px;border:0;background:none;color:'+T2+';font:inherit;font-weight:600;cursor:pointer}'+
 '.dk-bar{height:14px;margin-top:20px;border-radius:999px;background:rgba(127,127,127,.22);overflow:hidden}.dk-bar i{display:block;height:100%;width:0;border-radius:999px;background:linear-gradient(90deg,'+G2+','+G+')}.dk-ok{margin-top:18px;text-align:center;font-weight:700;font-size:1.05rem}.dk-uf{margin:6px 0 0;text-align:center;color:'+T2+'}'+
 '#dk-upbar{display:block;position:static;margin:8px auto;order:-1;grid-column:1/-1;flex:none;align-self:center;min-height:44px;max-width:calc(100% - 24px);width:max-content;border:0;border-radius:999px;background:'+G+';color:'+ON+';font:inherit;font-size:calc(.85rem * var(--dk-ft,1));font-weight:700;line-height:1.3;padding:6px 18px;cursor:pointer}'+
 '@supports (color:color-mix(in srgb,red 50%,blue)){.dk-ibar:not(.dk-ibar-mini){border-color:transparent;background:linear-gradient(115deg,color-mix(in srgb,'+G+' 20%,transparent),color-mix(in srgb,'+G+' 5%,transparent) 70%),'+SOLID+'}.dk-u .dk-uv{border-color:transparent;background:color-mix(in srgb,'+G+' 13%,transparent)}.dk-bar{background:color-mix(in srgb,'+G+' 18%,transparent)}html.dk-dock #dk-nv.dk-nv-solo{background:color-mix(in srgb,'+BG+' 72%,transparent)!important}}'+
 '.dk-ver{background:none;border:0;color:inherit;font:inherit;text-decoration:underline;min-height:44px;padding:0 4px;cursor:pointer}';
 document.head.appendChild(s);
}
/* ── 아래 고정 띠 ── init({tabs:'아래 탭 선택자', dockHide:fn→참이면 숨김}) */
var DKY=0;
function typing(){var a=document.activeElement;return !!(a&&(/^(TEXTAREA|SELECT)$/.test(a.tagName)||a.tagName==='INPUT'&&!/checkbox|radio|button|submit|range|file|color/.test(a.type)||a.isContentEditable));}
var PRB=null;
function txZoom(){var de=document.documentElement,z=window.__dkTextZoom;
 if(!z){if(!PRB){PRB=document.createElement('span');PRB.setAttribute('aria-hidden','true');PRB.style.cssText='position:absolute;left:-999px;top:0;font:20px/1 sans-serif;padding:0;margin:0;visibility:hidden;white-space:nowrap;pointer-events:none';PRB.textContent='M';de.appendChild(PRB);}z=(PRB.offsetHeight||20)/20;}
 return Math.max(1,z);}
function zoomSync(){var de=document.documentElement,z=txZoom();var ft=Math.min(1,1.3/z).toFixed(3),fs=Math.min(1,1.2/z).toFixed(3);
 if(de.style.getPropertyValue('--dk-ft')!==ft)de.style.setProperty('--dk-ft',ft);if(de.style.getPropertyValue('--dk-fs')!==fs)de.style.setProperty('--dk-fs',fs);}
/* 1.7.1 [SorteMax 1230] 탭 이름이 낱말 가운데서 끊기면(Gerado/r) 그때만 글자를 줄임(가장 작게 0.75배) */
var TFX=null;
function tabFit(tb){var de=document.documentElement,now=+de.style.getPropertyValue('--dk-fit')||1,k=1;
 try{if(!TFX)TFX=document.createElement('canvas').getContext('2d');
  [].forEach.call(tb.querySelectorAll('button,a'),function(b){var bs=getComputedStyle(b),room=b.clientWidth-(parseFloat(bs.paddingLeft)||0)-(parseFloat(bs.paddingRight)||0)-1;if(room<=0)return;
   var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var e=n.parentElement,st=getComputedStyle(e);if(st.display==='none'||st.position==='absolute')continue;
    TFX.font=st.fontWeight+' '+st.fontSize+' '+st.fontFamily;var ls=parseFloat(st.letterSpacing)||0;
    n.textContent.split(/\s+/).forEach(function(x){if(x.length<2)return;var need=(TFX.measureText(x).width+ls*x.length)/now;if(need>room)k=Math.min(k,room/need);});}});}catch(e){return;}
 var v=Math.max(.75,Math.floor(k*50)/50);if(v!==now)de.style.setProperty('--dk-fit',v);}
function dockSize(tb,d){var de=document.documentElement,t=tb&&tb.offsetHeight,h=d.offsetHeight;
 if(t&&de.style.getPropertyValue('--dk-tabh')!==t+'px')de.style.setProperty('--dk-tabh',t+'px');
 if(h&&de.style.getPropertyValue('--dk-striph')!==h+'px')de.style.setProperty('--dk-striph',h+'px');}
function dockSync(){var d=document.getElementById('dk-dock');if(!d)return;zoomSync();var tb=document.querySelector(C.tabs),off=true,h=0;
 if(tb){if(!tb.classList.contains('dk-tabs'))tb.classList.add('dk-tabs');h=tb.offsetHeight;off=!h||getComputedStyle(tb).visibility==='hidden';}
 if(!off&&(OPEN.length||document.querySelector('.dk-ov,.dk-ovn')||typing()&&matchMedia('(pointer:coarse)').matches))off=true;
 if(!off&&C.dockHide)try{off=!!C.dockHide();}catch(e){}
 var de=document.documentElement;if(de.classList.contains('dk-dock-off')!==off)de.classList.toggle('dk-dock-off',off);
 if(tb&&h)tabFit(tb);
 dockSize(tb,d);
 var n=document.getElementById('dk-nv');if(n){var no=!!(OPEN.length||typing()||!h||NAV.off);if(n.hidden!==no)n.hidden=no;nvCover(n);}}
/* 1.5.3: 굴리기 전에 ‹ › 자리에 글·숫자·적는 칸·단추가 있으면 비킴(굴리면 다시 나옴) */
function nvCovers(n){var x=n.offsetLeft,y=n.offsetTop,w=n.offsetWidth,h=n.offsetHeight,seen=[],g=document.createRange();
 for(var i=0;i<=8;i++)for(var j=0;j<=4;j++){var all=document.elementsFromPoint(x+2+(w-4)*i/8,y+2+(h-4)*j/4),e=null;for(var k=0;k<all.length;k++)if(!n.contains(all[k])){e=all[k];break;}
  if(!e||seen.indexOf(e)>=0)continue;seen.push(e);if(e.closest('#dk-dock,.dk-tabs'))continue;if(e.closest('input,select,textarea,button,a[href],label,canvas,[role=button],[onclick],.dk-l-r,.dk-m-row')||getComputedStyle(e).cursor==='pointer')return true;
  for(var t=e.firstChild;t;t=t.nextSibling){if(t.nodeType!==3||!t.textContent.trim()||window.scrollY>4&&!/\d/.test(t.textContent))continue;g.selectNodeContents(t);var rs=g.getClientRects();for(var m=0;m<rs.length;m++){var r=rs[m];if(r.left<x+w&&r.right>x&&r.top<y+h&&r.bottom>y)return true;}}}
 return false;}
function nvOff(){var l=document.querySelectorAll('[data-dk-noarrows]');for(var i=0;i<l.length;i++)if(l[i].getClientRects().length)return true;return false;}
function nvCover(n){var on=false;if(!n.hidden&&!n.classList.contains('dk-nv-no')&&n.classList.contains('dk-nv-solo')&&n.offsetHeight&&document.elementsFromPoint)on=nvOff()||nvCovers(n);if(n.classList.contains('dk-nv-cover')!==on)n.classList.toggle('dk-nv-cover',on);}
/* 1.7.3: 아래 탭이 없는 앱(성분표)은 dock 이 없어 비키기가 안 돌았음 — ‹ › 만 따로 살핌. 안쪽 칸이 구르는 것도 잡게 capture */
function nvFree(){if(nvFree.on||C.tabs||!document.body)return;nvFree.on=1;var t=0;
 function later(){if(t)return;t=setTimeout(function(){t=0;var n=document.getElementById('dk-nv');if(n)nvCover(n);},120);}
 var s=document.createElement('style');s.textContent='#dk-nv.dk-nv-solo.dk-nv-cover{opacity:0;visibility:hidden;pointer-events:none}';document.head.appendChild(s);
 window.addEventListener('scroll',later,{passive:true,capture:true});['resize','focusin','focusout','click','popstate','hashchange'].forEach(function(v){window.addEventListener(v,later,{passive:true});});
 new MutationObserver(later).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
 later();setTimeout(later,700);}
var DKT=0;function dockLater(){if(DKT)return;DKT=setTimeout(function(){DKT=0;dockSync();},120);}
function dockInit(){
 if(!document.body){document.addEventListener('DOMContentLoaded',dockInit);return;}
 css15();document.documentElement.classList.add('dk-dock');
 var d=document.getElementById('dk-dock');if(!d){d=document.createElement('div');d.id='dk-dock';document.body.appendChild(d);}
 if(C.stripMount&&C.stripMount!==d&&C.stripMount.nodeType)C.stripMount.innerHTML='';C.stripMount=d;renderStrip();
 new MutationObserver(dockLater).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
 ['resize','focusin','focusout','click','popstate','hashchange'].forEach(function(v){window.addEventListener(v,dockLater,{passive:true});});
 window.addEventListener('scroll',function(){var n=document.getElementById('dk-nv'),y=window.scrollY;if(n){if(y>DKY+8&&y>40)n.classList.add('dk-nv-hide');else if(y<DKY-8||y<=40)n.classList.remove('dk-nv-hide');clearTimeout(dockInit.t);dockInit.t=setTimeout(function(){n.classList.remove('dk-nv-hide');nvCover(n);},900);nvCover(n);}DKY=y;},{passive:true});
 dockLater();[600,2000].forEach(function(ms){setTimeout(dockSync,ms);});}
/* ── 업데이트 창 ── init({updates:{notes:'/novidades.json'}})  + sw.js 는 kit/dk-sw.js
 * novidades.json: [{"v":"24","urgent":false,"items":[{"p":{pt,es,en,ko,zh},"f":{…}}]}, …]  새 판이 맨 앞. v = sw 의 v 와 같게 */
var UP={v:null,latest:null,notes:[],open:null,busy:false};
function swAsk(type){return new Promise(function(res){var sw=navigator.serviceWorker,c=sw&&sw.controller;if(!c)return res(null);var ch=new MessageChannel(),t=setTimeout(function(){res(null);},4000);ch.port1.onmessage=function(e){clearTimeout(t);res(e.data);};c.postMessage({type:type},[ch.port2]);});}
function upNotes(){return fetch(C.updates.notes||'/novidades.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():[];}).then(function(j){UP.notes=Array.isArray(j)?j:[];}).catch(function(){});}
function upItems(){ // 꽂힌 판보다 새 것들(건너뛴 사람에게 최근 3판까지)
 var out=[];for(var i=0;i<UP.notes.length&&out.length<3;i++){var n=UP.notes[i];if(UP.latest!==UP.v&&String(n.v)===String(UP.v))break;out.push(n);if(UP.latest===UP.v)break;}return out;}
function upNew(){return !!(UP.v&&UP.latest&&UP.v!==UP.latest);}
/* 앱이 자기 워커 방식을 쓰면(Prioriza) updates:{state:fn→Promise{v,latest}, apply:fn→Promise{ok,v,reload:fn}} */
function upState(){return C.updates.state?C.updates.state():swAsk('DK_STATE');}
function upApply(){return C.updates.apply?C.updates.apply():swAsk('DK_APPLY');}
function upCheck(){if(!('serviceWorker' in navigator))return Promise.resolve();
 return upState().then(function(s){if(!s)return;UP.v=String(s.v);UP.latest=String(s.latest);return upNotes().then(function(){
  var ran=ls('ran');
  if(!upNew()){ // 이미 새 판(첫 설치·앞 방식에서 넘어옴): 쓰던 사람에게는 '이번에 바뀐 것'만
   if(ran!==UP.v){ls('ran',UP.v);if(ran||(UP.old&&!ls('upd_seen')&&!ls('fresh')))upSoon();else ls('upd_seen',UP.latest);}
   upBar();return;}
  ls('ran',UP.v);if(!ran&&ls('fresh'))ls('upd_seen',UP.latest);if(ls('upd_seen')!==UP.latest||upUrgent())upSoon();upBar();});});}
function upUrgent(){return upNew()&&upItems().some(function(n){return n.urgent;});}
function upBusy(){return typing()||!!document.querySelector('.dk-ov,.dk-ovn')||OPEN.length>0||!!(C.updates&&C.updates.busy&&C.updates.busy());}
function upSoon(){clearTimeout(upSoon.t);upSoon.t=setTimeout(function(){if(upBusy()){upSoon.t=setTimeout(upSoon,5000);return;}upOpen(false);},1500);}
function upBar(){var b=document.getElementById('dk-upbar');if(!upNew()||UP.open){if(b)b.remove();return;}if(!document.body)return;css15();
 if(!b){b=document.createElement('button');b.type='button';b.id='dk-upbar';b.onclick=function(){upOpen(true);};var um=C.updates&&C.updates.barMount&&document.querySelector(C.updates.barMount)||document.body;um.insertBefore(b,um.firstChild);if(parseFloat(getComputedStyle(um).paddingTop)<10)b.style.marginTop='calc(8px + env(safe-area-inset-top))';} /* 1.6.0: 떠 있지 않고 맨 위에 자리를 차지 */b.textContent='⬆ '+d5('bar');}
function upOpen(byHand){
 if(UP.open)return;var list=upItems(),isNew=upNew(),urg=upUrgent();if(!list.length){if(byHand&&isNew)list=[{items:[]}];else return;}
 css15();css();ls('upd_seen',UP.latest||UP.v);
 var rows='';list.forEach(function(n){(n.items||[]).forEach(function(x){if(x.os==='android'&&isIOS())return;rows+='<li><i>'+esc(d5('was'))+'</i><p class="was">'+esc(lab(x.p))+'</p><i class="on">'+esc(d5('now'))+'</i><p>'+esc(lab(x.f))+'</p></li>';});});
 if(!rows&&!isNew&&!byHand)return;
 var h='<div class="dk-u"><h3>'+esc(d5(isNew?'un':'wn'))+'</h3><span class="dk-uv">'+(isNew?esc(UP.v)+' → <b>'+esc(UP.latest)+'</b>':'<b>'+esc(UP.v||'')+'</b>')+'</span><ul>'+rows+'</ul><div class="dk-ua">'+
  (isNew?'<button type="button" class="dk-up">'+esc(d5('up'))+'</button>'+(urg?'':'<button type="button" class="dk-lt" data-dk-close>'+esc(d5('later'))+'</button>'):'<button type="button" class="dk-up" data-dk-close>'+esc(d5('ok'))+'</button>')+'</div></div>';
 UP.open=sheet(h,function(box){var act=box.querySelector('.dk-ua'),go=isNew&&box.querySelector('.dk-up');
  if(urg)box.parentNode.addEventListener('click',function(e){if(e.target===box.parentNode)e.stopImmediatePropagation();},true);
  if(go)go.onclick=function run(){tr('update_tap',{to:UP.latest});
   act.innerHTML='<div class="dk-bar"><i></i></div>';var i=act.querySelector('i'),t0=Date.now();i.getBoundingClientRect();i.style.transition='width 6s cubic-bezier(.1,.7,.2,1)';i.style.width='92%'; // 끝 가까이에서 기다림
   upApply().then(function(r){
    if(!r||!r.ok){act.innerHTML='<p class="dk-uf">'+esc(d5('fail'))+'</p><button type="button" class="dk-up">'+esc(d5('retry'))+'</button>';act.querySelector('button').onclick=run;var g=navigator.serviceWorker.getRegistration();g&&g.then(function(x){x&&x.update();});return;}
    setTimeout(function(){i.style.transition='width .45s ease-out';i.style.width='100%';setTimeout(function(){ls('ran',String(r.v));act.innerHTML='<div class="dk-ok">✅ '+esc(d5('done'))+'</div>';setTimeout(function(){if(r.reload)r.reload();else location.reload();},900);},500);},Math.max(0,1800-(Date.now()-t0)));});};
 },false,function(){UP.open=null;setTimeout(upBar,50);});
 upBar();}
function markFresh(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(C.storePrefix)===0)return;}ls('fresh','1');}catch(e){}} // 1.7.5: 이 브라우저(아이콘)에서 처음인가
function upInit(){if(!('serviceWorker' in navigator))return;if(navigator.serviceWorker.controller)UP.old=true; // 열 때 이미 워커가 맡고 있으면 쓰던 사람
 try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(C.storePrefix)===0){UP.old=true;break;}}}catch(e){}
 var sw=navigator.serviceWorker;
 function go(){setTimeout(upCheck,800);}
 sw.ready.then(function(reg){go();reg.update().catch(function(){});setTimeout(upCheck,3000); /* 1.7.4: 열 때도 확인 — 삼성 인터넷은 스스로 미룸 */setInterval(function(){reg.update().catch(function(){});setTimeout(upCheck,3000);},18e5);reg.addEventListener('updatefound',function(){var w=reg.installing;if(w)w.addEventListener('statechange',function(){if(w.state==='activated')setTimeout(upCheck,500);});});
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){reg.update().catch(function(){});setTimeout(upCheck,3000);}});});
 sw.addEventListener('controllerchange',function(){setTimeout(upCheck,500);});}

/* ── 밖에서 부르는 것 ── */
/* 1.5.9 [KIL 1229] 일을 하나 끝낸 바로 아래 한 줄(안1, 주황 테두리). 앱은 DuriupKit.next('cambio_trip', 결과칸) 만 부름 — 자리(그 칸 바로 뒤)·크기·테두리·글은 여기서.
 * 1,2초 조용해진 뒤에 뜸(쓰는 중간에는 안 뜸). ✕ = 그날은 안 보임. 결과가 없어지면 DuriupKit.next('cambio_trip', null). 꼬리표 utm_source=next&utm_medium=앱 */
var NEXT={cambio_trip:{to:'prioriza',name:'Prioriza',s:{pt:'Antes de viajar',es:'Antes de viajar',en:'Before you go',ko:'떠나기 전에',zh:'出发之前'},t:{pt:'Montar a lista da viagem',es:'Armar la lista del viaje',en:'Make your trip checklist',ko:'여행 준비 목록 만들기',zh:'列一份出行准备清单'}},prioriza_done:{to:'cine',name:'Cinema Ballad',s:{pt:'Uma a menos',es:'Una menos',en:'One done',ko:'하나 끝냈어요',zh:'完成一件了'},t:{pt:'Música de cinema para descansar',es:'Música de cine para descansar',en:'Film music to unwind',ko:'쉬면서 들을 영화 음악',zh:'听点电影音乐放松一下'}},orcapix_sent:{to:'prioriza',name:'Prioriza',s:{pt:'Orçamento enviado',es:'Presupuesto enviado',en:'Quote sent',ko:'견적을 보냈어요',zh:'报价已发送'},t:{pt:'Anotar o prazo para não esquecer',es:'Anota la fecha para no olvidarla',en:'Note the date so you don’t forget',ko:'일정 잊지 않게 적어 두기',zh:'记下日期，别忘了'}},sortemax_done:{to:'cambio',name:'Duriup Câmbio',s:{pt:'Jogos prontos',es:'Juegos listos',en:'Numbers ready',ko:'번호를 만들었어요',zh:'号码已生成'},t:{pt:'Ver quanto custa o dólar de verdade',es:'Mira cuánto cuesta de verdad el dólar',en:'See what a dollar really costs',ko:'달러 살 때 실제 값 셈하기',zh:'算算买美元实际要花多少'}}},NXT={timer:0};
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function nextDrop(){clearTimeout(NXT.timer);var o=document.getElementById('dk-next');if(o)o.remove();}
function next(key,anchor){clearTimeout(NXT.timer);var n=NEXT[key];
 if(!n||!anchor||n.to===C.app||ls('next_off')===today()){nextDrop();return;}
 var old=document.getElementById('dk-next');NXT.timer=setTimeout(function(){nextShow(n,anchor);},old?0:1200);}
function nextShow(n,anchor){if(!anchor.isConnected)return;
 if(!document.getElementById('dk-next-css')){var st=document.createElement('style');st.id='dk-next-css';
  st.textContent='.dk-next{display:flex;align-items:center;gap:10px;box-sizing:border-box;margin:10px 0 14px;padding:8px 4px 8px 12px;border:2px solid #f0a400;border-radius:14px;background:rgba(240,164,0,.08);color:inherit;line-height:1.3;text-align:left}'+
   '.dk-next a{display:flex;flex:1;min-width:0;align-items:center;gap:10px;color:inherit;text-decoration:none;min-height:44px}.dk-next img{flex:none;width:38px;height:38px;border-radius:9px}'+
   '.dk-next small{display:block;font-size:12px;opacity:.75}.dk-next b{display:block;font-size:15px}.dk-next button{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;opacity:.6;font-size:18px;cursor:pointer}';
  document.head.appendChild(st);}
 var d=document.getElementById('dk-next'),fresh=!d;if(fresh){d=document.createElement('div');d.id='dk-next';d.className='dk-next';}
 var base='https://'+n.to+'.duriup.com.br/';
 d.innerHTML='<a target="_blank" rel="noopener" href="'+base+'?utm_source=next&amp;utm_medium='+esc(C.app)+'"><img alt="" src="'+base+'icons/icon-192.png"><span style="min-width:0"><small>'+esc(lab(n.s))+' · '+esc(n.name)+'</small><b>'+esc(lab(n.t))+' ›</b></span></a><button type="button" aria-label="✕">✕</button>';
 d.querySelector('a').onclick=function(){tr('house_ad_click',{ad_id:n.to,place:'next'});};
 d.querySelector('button').onclick=function(){ls('next_off',today());tr('next_close',{to:n.to});d.remove();};
 if(anchor.nextSibling!==d)anchor.insertAdjacentElement('afterend',d);
 if(fresh)tr('next_show',{to:n.to});}
try{tsInit();}catch(e){}
/* ── WhatsApp 열기 (1.7.7) [KIL 0101]: 안드로이드 삼성 인터넷 등은 wa.me 를 앱에 안 넘기고 웹페이지를 열어, WhatsApp Business 만 있는 폰은 "내려받기"로 감.
 * whatsapp:// 는 두 앱이 다 받으므로 intent 로 부름(OrcaPix web/wa.js 실측). 앱이 자기 wa.js(window.WA)를 실었으면 그쪽에 맡김. PC·아이폰·앱 안 브라우저는 전과 같음 */
var WT={pt:['Não abriu o WhatsApp','Este celular não tem WhatsApp (nem o Business), ou o navegador bloqueou.','Abrir o WhatsApp','Baixar o WhatsApp','Copiar o texto','Copiado'],
 es:['No se abrió WhatsApp','Este teléfono no tiene WhatsApp (ni Business), o el navegador lo bloqueó.','Abrir WhatsApp','Descargar WhatsApp','Copiar el texto','Copiado'],
 en:['WhatsApp did not open','This phone has no WhatsApp (or WhatsApp Business), or the browser blocked it.','Open WhatsApp','Get WhatsApp','Copy the text','Copied'],
 ko:['WhatsApp 을 못 열었어요','이 폰에 WhatsApp(Business 포함)이 없거나, 브라우저가 막았어요.','WhatsApp 열기','WhatsApp 받기','글 복사','복사했어요'],
 zh:['无法打开 WhatsApp','这部手机没有 WhatsApp(含 Business),或被浏览器拦截了。','打开 WhatsApp','下载 WhatsApp','复制文字','已复制']};
var WARE=/^https:\/\/(?:wa\.me\/(\d*)|api\.whatsapp\.com\/send\/?)(?:\?([^#]*))?$/i;
function waOn(){var u=navigator.userAgent||'';return /Android/i.test(u)&&!/; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|KAKAOTALK|musical_ly|TikTok/.test(u)&&!(window.WA&&window.WA.on);}
function waParts(url){var m=WARE.exec(String(url||''));if(!m)return null;var q=m[2]||'';
 var ph=m[1]||(/(?:^|&)phone=(\d+)/.exec(q)||[])[1]||'',tx=(/(?:^|&)text=([^&]*)/.exec(q)||[])[1]||'';return ph||tx?{phone:ph,text:tx}:null;}
function waIntent(p){var a=[];if(p.phone)a.push('phone='+p.phone);if(p.text)a.push('text='+p.text);return 'intent://send?'+a.join('&')+'#Intent;scheme=whatsapp;end';}
function waSheet(p,it){var w=WT[L()]||WT.pt,txt='';try{txt=decodeURIComponent(p.text.replace(/\+/g,' '));}catch(e){}
 css();
 sheet('<h3>'+esc(w[0])+'</h3><p class="dk-sub">'+esc(w[1])+'</p>'+
  '<div class="dk-row"><a class="dk-p" data-dk-wago style="flex:1;text-align:center;text-decoration:none" href="'+esc(it)+'">'+esc(w[2])+'</a></div>'+
  '<div class="dk-row" style="margin-top:6px"><a class="dk-s" style="flex:1;text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://play.google.com/store/apps/details?id=com.whatsapp">'+esc(w[3])+'</a>'+
  (txt?'<button type="button" class="dk-s" style="flex:1" data-dk-wacp>'+esc(w[4])+'</button>':'')+'</div>'+
  '<div class="dk-row" style="margin-top:6px"><button type="button" class="dk-s" style="flex:1" data-dk-close>'+esc(t('close'))+'</button></div>',
  function(box){var c=box.querySelector('[data-dk-wacp]');if(c)c.onclick=function(){copyT(txt,function(){c.textContent=w[5];});};});
 tr('wa_stuck',{});}
function waOpen(url){var p=waOn()&&waParts(url);if(!p)return false;
 var it=waIntent(p),left=false,mark=function(){left=true;};
 window.addEventListener('blur',mark);window.addEventListener('pagehide',mark);document.addEventListener('visibilitychange',mark);
 location.href=it;
 setTimeout(function(){window.removeEventListener('blur',mark);window.removeEventListener('pagehide',mark);document.removeEventListener('visibilitychange',mark);
  if(!left&&document.visibilityState==='visible')waSheet(p,it);},1800);
 return true;}
(function(){ // 앱을 고치지 않아도 세 길(링크 누르기·window.open·location.href)이 다 이 길을 씀
 window.addEventListener('click',function(e){if(e.defaultPrevented||!waOn())return; // 앱·kit 의 누름 처리 뒤(빈 의견 막기 등)
  var a=e.target.closest&&e.target.closest('a[href]');if(a&&waOpen(a.href))e.preventDefault();});
 var open0=window.open;
 window.open=function(u){if(waOn()&&waParts(u)){waOpen(String(u));return {closed:false,focus:function(){},close:function(){},location:{}};}return open0.apply(window,arguments);};
 if(window.navigation&&window.navigation.addEventListener)window.navigation.addEventListener('navigate',function(e){
  if(!e.cancelable||!waOn())return;var u=e.destination&&e.destination.url;if(!waParts(u))return;e.preventDefault();setTimeout(function(){waOpen(u);},0);});
})();
/* ---- 1.8.0 이전 자료로 되돌리기 (dk-copia.js 를 넣은 앱만) [KIL 0102] ---- */
var CP={pt:{row:'Voltar para dados anteriores',h:'Voltar para quando?',none:'Ainda não há cópia guardada. A primeira é feita amanhã ou na próxima versão.',ver:'antes da atualização',undo:'antes de voltar',n:'{n} itens',note:'As cópias ficam só neste aparelho. Se você perder o celular ou apagar os dados do navegador, elas somem também.',q:'Voltar para esta data?',q2:'O que está agora também fica guardado, para você poder desfazer.',yes:'Voltar',no:'Cancelar',done:'Pronto, seus dados voltaram.',fail:'Não deu certo. Nada foi mudado.'},
 es:{row:'Volver a datos anteriores',h:'¿A cuándo quieres volver?',none:'Todavía no hay copia guardada. La primera se hace mañana o en la próxima versión.',ver:'antes de actualizar',undo:'antes de volver',n:'{n} elementos',note:'Las copias quedan solo en este teléfono. Si lo pierdes o borras los datos del navegador, también desaparecen.',q:'¿Volver a esta fecha?',q2:'Lo que hay ahora también se guarda, para que puedas deshacerlo.',yes:'Volver',no:'Cancelar',done:'Listo, tus datos volvieron.',fail:'No se pudo. No se cambió nada.'},
 en:{row:'Go back to earlier data',h:'Go back to when?',none:'No copy yet. The first one is made tomorrow or with the next version.',ver:'before the update',undo:'before going back',n:'{n} items',note:'Copies stay only on this phone. If you lose it or clear the browser’s data, they are gone too.',q:'Go back to this date?',q2:'What you have now is saved too, so you can undo this.',yes:'Go back',no:'Cancel',done:'Done, your data is back.',fail:'That didn’t work. Nothing was changed.'},
 ko:{row:'이전 자료로 되돌리기',h:'언제로 되돌릴까요?',none:'아직 남긴 사본이 없어요. 내일이나 다음 새 판 때 처음 남겨요.',ver:'새 판 바뀌기 전',undo:'되돌리기 전',n:'{n}개',note:'사본은 이 폰 안에만 있어요. 폰을 잃거나 브라우저 자료를 지우면 같이 없어져요.',q:'이 날로 되돌릴까요?',q2:'지금 상태도 사본으로 남아서 다시 돌아올 수 있어요.',yes:'되돌리기',no:'취소',done:'이전 자료로 되돌렸어요.',fail:'되돌리지 못했어요. 바뀐 것은 없어요.'},
 zh:{row:'恢复到以前的数据',h:'恢复到什么时候？',none:'还没有副本。明天或下次更新时会第一次保存。',ver:'更新之前',undo:'恢复之前',n:'{n} 项',note:'副本只保存在这部手机里。手机丢失或清除浏览器数据后，副本也会一起消失。',q:'恢复到这一天吗？',q2:'现在的数据也会保存一份，可以再改回来。',yes:'恢复',no:'取消',done:'数据已恢复。',fail:'没有恢复成功，内容没有改动。'}};
function cpT(k){return (CP[L()]||CP.pt)[k];}
function cpOn(){return !!(window.DuriupCopia&&window.DuriupCopia.on);}
function cpCount(n){if(n===null||n===undefined)return '';var f=C.copia&&C.copia.label;return f?String(f(n,L())):cpT('n').replace('{n}',n);}
function cpDate(at){var d=new Date(at);try{return d.toLocaleString(L(),{month:'short',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit'});}catch(e){return d.toLocaleString();}}
function openCopies(){
 tr('copia_open',{});
 window.DuriupCopia.list().then(function(l){
  var head='<h3 style="margin-bottom:10px">'+esc(cpT('h'))+'</h3>',note='<p class="dk-m-sub" style="margin:10px 0 0">'+esc(cpT('note'))+'</p>';
  var rows=l.map(function(x,i){var why=x.why==='ver'?cpT('ver'):x.why==='undo'?cpT('undo'):'';
   return '<button type="button" class="dk-btn" data-dk-cp="'+i+'" style="width:100%;text-align:left;margin-top:8px;line-height:1.35"><b style="display:block">'+esc(cpDate(x.at))+'</b><span style="font-weight:400">'+esc([cpCount(x.n),why].filter(Boolean).join(' · '))+'</span></button>';}).join('');
  var list=head+(rows?'<div style="max-height:52vh;overflow-y:auto">'+rows+'</div>':'<p>'+esc(cpT('none'))+'</p>')+note+'<div class="dk-row" style="margin-top:12px"><button type="button" class="dk-btn" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>';
  sheet('<div data-dk-cpbox>'+list+'</div>',function(b,close){
   var box=b.querySelector('[data-dk-cpbox]');
   function bind(){box.querySelectorAll('[data-dk-cp]').forEach(function(btn){btn.onclick=function(){ask(l[+btn.getAttribute('data-dk-cp')]);};});
    box.querySelectorAll('[data-dk-close]').forEach(function(x){x.onclick=close;});}
   function ask(x){box.innerHTML='<h3 style="margin-bottom:6px">'+esc(cpT('q'))+'</h3><p><b>'+esc(cpDate(x.at))+'</b> '+esc(cpCount(x.n))+'</p><p class="dk-m-sub">'+esc(cpT('q2'))+'</p><div class="dk-row" style="margin-top:12px;gap:8px"><button type="button" class="dk-btn" data-dk-cpno style="flex:1">'+esc(cpT('no'))+'</button><button type="button" class="dk-p" data-dk-cpyes style="flex:1">'+esc(cpT('yes'))+'</button></div>';
    box.querySelector('[data-dk-cpno]').onclick=function(){box.innerHTML=list;bind();};
    var yes=box.querySelector('[data-dk-cpyes]');
    yes.onclick=function(){yes.disabled=true;tr('copia_restore',{why:x.why});
     window.DuriupCopia.restore(x.id).then(null,function(){box.innerHTML='<p>'+esc(cpT('fail'))+'</p>';});};}
   bind();});
 });
}
function cpDone(){if(!cpOn()||!window.DuriupCopia.restored)return;setTimeout(function(){
 sheet('<h3 style="margin-bottom:12px">'+esc(cpT('done'))+'</h3><div class="dk-row"><button type="button" class="dk-p" data-dk-close style="width:100%">'+esc(t('close'))+'</button></div>');},900);}
window.DuriupKit={next:next,textSize:function(v){if(v===0||v===1||v===2)tsSet(v,'app');return tsGet();},
 version:'1.8.0',
 openWa:function(u){if(!waOpen(u))location.href=u;},
 update:upOpen,busy:upBusy,
 init:function(opt){
  for(var k in opt)if(Object.prototype.hasOwnProperty.call(opt,k))C[k]=opt[k];
  markFresh(); // 1.7.5: kit 가 무엇이든 적기 전에
   cpDone();
  if(typeof C.stripMount==='string')C.stripMount=document.querySelector(C.stripMount);
  if(typeof C.fbMount==='string')C.fbMount=document.querySelector(C.fbMount);
  if(C.tabs)dockInit();
  tsInit();setTimeout(tsAsk,2500);
  if(C.stats)stats(typeof C.stats==='object'?C.stats:{app:C.app});
  if(C.nav!==false)navInit(typeof C.nav==='object'?C.nav:{});
  iosPaint();css();cssInst();loadAds();renderFbButton();appCheck();if(C.updates)upInit();if(!inAppLinks.on){inAppLinks.on=true;inAppLinks();}if(document.body)inkWatch();else document.addEventListener("DOMContentLoaded",inkWatch);if(C.installMount)renderInstallBits();else if(C.install!==false)iosNudge();
  if(/[?&]dknoc=1/.test(entrada())&&envKind()==='other')setTimeout(function(){openInstall('nochrome');},600); // 크롬이 없어 되돌아온 폰
  setTimeout(dklApply,0);setTimeout(keepLang,50);
  clearInterval(timer);timer=setInterval(rotate,C.rotateMs);
  document.addEventListener('click',function(e){
   var x=e.target.closest&&e.target.closest('[data-dk-feedback],[data-dk-install],[data-dk-apps]');if(!x)return;
   e.preventDefault();
   if(x.hasAttribute('data-dk-feedback'))openFeedback('link');else if(x.hasAttribute('data-dk-install'))openInstall('link');else openApps();
  });
 },
 // 앱이 스스로 만들고 없애는 창(React 창 등): 열릴 때 layer(열쇠, 닫는 함수), 없어질 때 layerOff(열쇠). navReplace = 지금 화면의 이름만 바꿈
 hold:function(){hiCatch();}, // init 전에 인터넷 파일을 기다리는 앱은 맨 먼저 부름(그 사이 누른 뒤로도 잡힘)
 hist:function(){return !!(NAV.on&&NAV.opt.hist);},sysBack:function(){if(HX){clearTimeout(HT);HX=0;hiBye(false);return false;}return hiBack('sys');}, // 안드로이드 웹뷰 앱이 뒤로를 직접 물을 때(true = 처리함, false = 나가도 됨)
layer:function(k,close){for(var i=0;i<OPEN.length;i++)if(OPEN[i].el===k)return;OPEN.push({el:k,close:close});hiUI();},
 layerOff:function(k){for(var i=OPEN.length-1;i>=0;i--)if(OPEN[i].el===k)OPEN.splice(i,1);hiUI();},navReplace:function(t,under){if(!NAV.opt||!NAV.opt.hist)return;NAV.cur=t;if(under&&under!==t){ST=[{t:under,y:0},{t:t,y:0}];PI=1;}else if(ST[PI])ST[PI].t=t;hiUI();},
 arrows:function(w){if(w===false||w===true){NAV.off=!w;dockSync();return;}NAV.opt.arrows=w;hiUI();headFit();},back:function(){return hiBack('btn');},forward:hiFwd,navState:function(){return {st:ST.map(function(x){return x.t;}),i:PI,open:OPEN.length,cw:!!HW,ask:HX,g:HG};},
 relang:function(){keepLang();if(NAV.opt.hist)hiUI();renderStrip();renderFbButton();renderMais();renderHead();var im=C.installMount;if(im&&im.innerHTML){im.innerHTML='';renderInstallBits();}dockSync();upBar();},
 mountMais:mountMais,maisNotifyDone:maisNotifyDone,stats:stats,src:src,navTab:navTab,
 openFeedback:openFeedback,openInstall:openInstall,openApps:openApps,
 isIOS:isIOS,isStandalone:standalone,inApp:inApp,copy:copyT,openLang:openLang,howto:openHowto,exit:askExit,mountHead:mountHead,themeSync:themeSync,inkFix:inkFix,hasApp:hasApp,inPlayApp:inPlayApp,strings:T
};
})();
