/* Duriup 웹앱 공용 부품 v1.1 [SorteMax 1127·1128, 기획부 1127 웹배포 공동지시]
 * 한 파일로 여섯 가지를 붙인다 (5개 언어 pt·es·en·ko·zh, 바깥 라이브러리 없음):
 *  1) 서로 광고 띠  — 공용 자체광고.json 목록에서 자기 앱을 뺀 live 항목을 한 줄 띠로 돌려 보임 + "우리 앱 더 보기" 화면
 *  2) 의견 보내기    — 짧은 폼(Formspree 같은 JSON POST 주소) / WhatsApp 링크 / 이메일 중 있는 것만
 *  3) 아이폰 설치 안내 — iPhone·iPad Safari 에서 아직 설치 안 했으면 "공유 → 홈 화면에 추가" 그림 안내(7일에 한 번)
 *  4) Mais(더보기) 탭 틀 — 모든 앱 같은 칸·순서·모양 (DuriupKit.mountMais) [1128]
 *  5) 방문 통계 + 꼬리표 ?src= (DuriupKit.stats 또는 init 의 stats:true) [1128]
 *  6) 뒤로 가기 = 바로 전 단계(창 닫기 → 전 탭), 앱이 바로 닫히지 않게 (init 의 nav) [1130]
 * 쓰는 법: README.md. 원본은 AppDev\_공용\웹부품\ — 앱에는 복사해 쓰고, 고칠 것은 원본에 고쳐 다시 복사.
 */
(function(){
'use strict';
var T={
 pt:{how:'Ver como',more:'Mais apps',moreTitle:'Mais apps da Duriup',open:'Abrir',close:'Fechar',fb:'Enviar opinião',fbTitle:'Sua opinião',fbSub:'O que achou fácil, difícil ou o que faltou? Uma frase já ajuda muito.',fbPh:'Escreva aqui…',fbSend:'Enviar',fbOk:'Obrigado! Recebemos sua opinião.',fbFail:'Não deu para enviar agora. Tente pelo WhatsApp ou e-mail.',fbEmpty:'Escreva pelo menos algumas palavras.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'ou',insTitle:'Instale no iPhone',insSub:'Use como app, direto da tela de início:',ins1:'Toque em Compartilhar',ins1b:'(o quadrado com a seta, embaixo ou no topo do Safari)',ins2:'Escolha "Adicionar à Tela de Início"',ins2b:'(role a lista para baixo se não aparecer)',ins3:'Toque em "Adicionar"',ins3b:'O ícone aparece na tela de início.',later:'Agora não',ok:'Entendi',insSafari:'No iPhone, abra este site no Safari para instalar.'},
 es:{how:'Ver cómo',more:'Más apps',moreTitle:'Más apps de Duriup',open:'Abrir',close:'Cerrar',fb:'Enviar opinión',fbTitle:'Tu opinión',fbSub:'¿Qué te pareció fácil, difícil o qué faltó? Una frase ya ayuda mucho.',fbPh:'Escribe aquí…',fbSend:'Enviar',fbOk:'¡Gracias! Recibimos tu opinión.',fbFail:'No se pudo enviar ahora. Prueba por WhatsApp o e-mail.',fbEmpty:'Escribe al menos unas palabras.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'o',insTitle:'Instala en el iPhone',insSub:'Úsala como app, desde la pantalla de inicio:',ins1:'Toca Compartir',ins1b:'(el cuadrado con la flecha, abajo o arriba en Safari)',ins2:'Elige "Agregar a inicio"',ins2b:'(desliza la lista hacia abajo si no aparece)',ins3:'Toca "Agregar"',ins3b:'El ícono aparece en la pantalla de inicio.',later:'Ahora no',ok:'Entendido',insSafari:'En el iPhone, abre este sitio en Safari para instalar.'},
 en:{how:'Show me',more:'More apps',moreTitle:'More Duriup apps',open:'Open',close:'Close',fb:'Send feedback',fbTitle:'Your feedback',fbSub:'What was easy, hard or missing? One sentence already helps a lot.',fbPh:'Write here…',fbSend:'Send',fbOk:'Thank you! We got your feedback.',fbFail:'Could not send right now. Try WhatsApp or e-mail.',fbEmpty:'Please write at least a few words.',fbWa:'WhatsApp',fbMail:'E-mail',fbOr:'or',insTitle:'Install on iPhone',insSub:'Use it like an app, right from your home screen:',ins1:'Tap Share',ins1b:'(the square with the arrow, at the bottom or top of Safari)',ins2:'Choose "Add to Home Screen"',ins2b:'(scroll the list down if you don\'t see it)',ins3:'Tap "Add"',ins3b:'The icon appears on your home screen.',later:'Not now',ok:'Got it',insSafari:'On iPhone, open this site in Safari to install.'},
 ko:{how:'방법 보기',more:'앱 더 보기',moreTitle:'두리업 앱 더 보기',open:'열기',close:'닫기',fb:'의견 보내기',fbTitle:'의견 보내기',fbSub:'쉬웠던 것, 어려웠던 것, 있었으면 하는 것 — 한 줄이면 충분해요.',fbPh:'여기에 적어 주세요…',fbSend:'보내기',fbOk:'고맙습니다! 의견을 받았어요.',fbFail:'지금은 보내지 못했어요. WhatsApp 이나 이메일로 보내 주세요.',fbEmpty:'몇 글자라도 적어 주세요.',fbWa:'WhatsApp',fbMail:'이메일',fbOr:'또는',insTitle:'아이폰에 설치하기',insSub:'홈 화면에서 앱처럼 바로 열 수 있어요:',ins1:'공유 버튼을 누르세요',ins1b:'(Safari 아래나 위의 네모에 화살표)',ins2:'"홈 화면에 추가"를 고르세요',ins2b:'(안 보이면 목록을 아래로 내리세요)',ins3:'"추가"를 누르세요',ins3b:'홈 화면에 아이콘이 생겨요.',later:'나중에',ok:'알겠어요',insSafari:'아이폰에서는 Safari 로 이 사이트를 열어야 설치할 수 있어요.'},
 zh:{how:'查看方法',more:'更多应用',moreTitle:'Duriup 的更多应用',open:'打开',close:'关闭',fb:'发送意见',fbTitle:'您的意见',fbSub:'哪里好用、哪里难用、还缺什么?一句话就很有帮助。',fbPh:'在这里写…',fbSend:'发送',fbOk:'谢谢!我们收到了您的意见。',fbFail:'暂时无法发送。请通过 WhatsApp 或电子邮件发送。',fbEmpty:'请至少写几个字。',fbWa:'WhatsApp',fbMail:'电子邮件',fbOr:'或',insTitle:'在 iPhone 上安装',insSub:'像应用一样从主屏幕直接打开:',ins1:'点"分享"',ins1b:'(Safari 底部或顶部带箭头的方框)',ins2:'选择"添加到主屏幕"',ins2b:'(看不到就把列表往下滑)',ins3:'点"添加"',ins3b:'图标会出现在主屏幕上。',later:'以后再说',ok:'知道了',insSafari:'在 iPhone 上请用 Safari 打开本网站来安装。'}
};
var C={app:'',appName:'',lang:function(){return 'pt';},track:function(){},houseUrl:'',houseFallback:null,formUrl:'',whatsapp:'5511955994522',email:'',stripMount:null,fbMount:null,iosGuide:true,rotateMs:6000,storePrefix:'dk_'};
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
 '.dk-ad b{display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.dk-ad span{display:block;color:var(--t2,inherit);opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}'+
 '.dk-ad div{min-width:0;transition:opacity .25s}.dk-ad.fade div,.dk-ad.fade img{opacity:0}'+
 '.dk-btn{flex:none;border:1px solid var(--bd2,rgba(127,127,127,.3));background:transparent;color:inherit;border-radius:10px;padding:7px 10px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;min-height:44px}'+
 '.dk-fbbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--greenB,var(--bd2,rgba(127,127,127,.3)));background:var(--greenT,transparent);color:inherit;border-radius:12px;padding:10px 14px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}'+
 '.dk-ov{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px}'+
 '@media(min-width:600px){.dk-ov{align-items:center}}'+
 '.dk-sh{width:100%;max-width:440px;max-height:86vh;overflow:auto;background:var(--bg2,#fff);color:var(--t1,#111);border-radius:20px;padding:18px 16px 16px;box-shadow:0 10px 40px rgba(0,0,0,.3);font-size:14px;line-height:1.45}'+
 '.dk-sh h3{margin:0 0 4px;font-size:18px}.dk-sh p.dk-sub{margin:0 0 12px;color:var(--t2,inherit);opacity:.9}'+
 '.dk-sh textarea{width:100%;box-sizing:border-box;min-height:110px;border:1px solid var(--dk-fi-bd,rgba(128,128,128,.55));border-radius:12px;padding:10px;font:inherit;background:var(--surf2,transparent);color:inherit;resize:vertical}'+
 '.dk-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}'+
 '.dk-p{flex:1;min-height:44px;border:0;border-radius:12px;background:var(--green,#00a85a);color:var(--onAccent,#fff);font:inherit;font-weight:700;cursor:pointer;padding:0 14px;text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}'+
 '.dk-s{min-height:44px;border:1px solid var(--bd2,rgba(127,127,127,.35));border-radius:12px;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:0 14px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}'+
 '.dk-msg{margin-top:10px;font-weight:600}.dk-or{opacity:.7;font-size:12px;margin:12px 0 0}'+
 '.dk-list{display:flex;flex-direction:column;gap:8px}'+
 '.dk-item{display:flex;align-items:center;gap:12px;padding:10px;border:1px solid var(--bd,rgba(127,127,127,.22));border-radius:14px;color:inherit;text-decoration:none}'+
 '.dk-item img{width:44px;height:44px;border-radius:11px;flex:none;object-fit:cover}'+
 '.dk-item div{flex:1;min-width:0}.dk-item b{display:block}.dk-item span{display:block;font-size:12px;opacity:.8}'+
 '.dk-item em{font-style:normal;font-size:12px;font-weight:700;color:var(--green,#00a85a);flex:none}'+
 '.dk-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}'+
 '.dk-steps li{display:flex;gap:12px;align-items:flex-start}'+
 '.dk-ic{flex:none;width:48px;height:48px;border-radius:12px;background:var(--surf2,rgba(127,127,127,.08));border:1px solid var(--bd,rgba(127,127,127,.22));display:flex;align-items:center;justify-content:center;color:#0a84ff}'+
 '.dk-steps b{display:block}.dk-steps small{display:block;opacity:.75;font-size:12px}'+
 '.dk-ios{position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;max-width:440px;margin:0 auto;background:var(--bg2,#fff);color:var(--t1,#111);border:1px solid var(--bd2,rgba(127,127,127,.3));border-radius:16px;padding:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;font-size:13px}'+
 '.dk-ios div{flex:1}.dk-ios b{display:block;font-size:14px}';
 document.head.appendChild(s);
}
var IC_SHARE='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
var IC_ADD='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
var IC_OK='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

/* ── 띄우는 화면(시트) 하나 ── */
function sheet(html,onOpen){
 var ov=document.createElement('div');ov.className='dk-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
 ov.innerHTML='<div class="dk-sh">'+html+'</div>';
 function close(){if(!ov.parentNode)return;ov.parentNode.removeChild(ov);document.removeEventListener('keydown',key);ovClosed(ov);}
 function key(e){if(e.key==='Escape')close();}
 ov.addEventListener('click',function(e){if(e.target===ov||e.target.hasAttribute('data-dk-close'))close();});
 document.addEventListener('keydown',key);
 document.body.appendChild(ov);ovOpened(ov,close); // 뒤로 가기 = 이 창만 닫기
 if(onOpen)onOpen(ov.firstChild,close);
 return close;
}

/* ── 1) 서로 광고 띠 + 우리 앱 더 보기 ── */
function pick(list){
 return (list||[]).filter(function(a){return a&&a.live&&a.id!==C.app&&okUrl(a.url)&&a.name;});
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
 var h='<h3>'+esc(t('moreTitle'))+'</h3><p class="dk-sub"></p><div class="dk-list">';
 ADS.forEach(function(a,i){h+='<a class="dk-item" data-i="'+i+'" target="_blank" rel="noopener"><img alt="" loading="lazy"><div><b></b><span></span></div><em>'+esc(t('open'))+' ›</em></a>';});
 h+='</div><div class="dk-row"><button type="button" class="dk-s" style="flex:1" data-dk-close>'+esc(t('close'))+'</button></div>';
 sheet(h,function(box){
  box.querySelectorAll('.dk-item').forEach(function(it){
   var a=ADS[+it.getAttribute('data-i')];it.href=adHref(a);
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
 if(C.formUrl)h+='<textarea maxlength="2000" placeholder="'+esc(t('fbPh'))+'"></textarea><div class="dk-row"><button type="button" class="dk-s" data-dk-close>'+esc(t('close'))+'</button><button type="button" class="dk-p" data-dk-send>'+esc(t('fbSend'))+'</button></div><div class="dk-msg" aria-live="polite"></div>';
 var alt='';
 if(C.whatsapp)alt+='<a class="dk-s" data-dk-wa target="_blank" rel="noopener">'+esc(t('fbWa'))+'</a>';
 if(C.email)alt+='<a class="dk-s" data-dk-mail>'+esc(t('fbMail'))+'</a>';
 if(alt)h+=(C.formUrl?'<p class="dk-or">'+esc(t('fbOr'))+'</p>':'')+'<div class="dk-row" style="margin-top:6px">'+alt+(C.formUrl?'':'<button type="button" class="dk-s" data-dk-close>'+esc(t('close'))+'</button>')+'</div>';
 sheet(h,function(box,close){
  var ta=box.querySelector('textarea'),msg=box.querySelector('.dk-msg');
  function cur(){return ta?ta.value.trim():'';}
  var wa=box.querySelector('[data-dk-wa]'),ml=box.querySelector('[data-dk-mail]');
  function sync(){if(wa)wa.href=waHref(cur());if(ml)ml.href=mailHref(cur());}
  sync();if(ta){ta.addEventListener('input',sync);setTimeout(function(){try{ta.focus();}catch(e){}},50);}
  if(wa)wa.onclick=function(){tr('feedback_whatsapp',{});};
  if(ml)ml.onclick=function(){tr('feedback_email',{});};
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
function openInstall(from){
 tr('ios_guide_open',{from:from||''});
 var h='<h3>'+esc(t('insTitle'))+'</h3><p class="dk-sub">'+esc(t('insSub'))+'</p>';
 if(isIOS()&&!isSafari())h+='<p class="dk-msg" style="margin:0 0 12px">'+esc(t('insSafari'))+'</p>';
 h+='<ol class="dk-steps"><li><span class="dk-ic">'+IC_SHARE+'</span><div><b>1. '+esc(t('ins1'))+'</b><small>'+esc(t('ins1b'))+'</small></div></li>'+
  '<li><span class="dk-ic">'+IC_ADD+'</span><div><b>2. '+esc(t('ins2'))+'</b><small>'+esc(t('ins2b'))+'</small></div></li>'+
  '<li><span class="dk-ic">'+IC_OK+'</span><div><b>3. '+esc(t('ins3'))+'</b><small>'+esc(t('ins3b'))+'</small></div></li></ol>'+
  '<div class="dk-row"><button type="button" class="dk-p" data-dk-close>'+esc(t('ok'))+'</button></div>';
 sheet(h);
}
function iosNudge(){
 if(!C.iosGuide||!isIOS()||standalone())return;
 var last=+(ls('ios_seen')||0);if(Date.now()-last<7*864e5)return;
 setTimeout(function(){
  if(document.querySelector('.dk-ov,.dk-ios'))return;
  var b=document.createElement('div');b.className='dk-ios';
  b.innerHTML='<span class="dk-ic">'+IC_ADD+'</span><div class="dk-tx"><b></b><span></span></div><button type="button" class="dk-btn" data-x></button><button type="button" class="dk-p" style="flex:none" data-go></button>';
  b.querySelector('b').textContent=t('insTitle');b.querySelector('.dk-tx span').textContent=t('insSub');
  b.querySelector('[data-x]').textContent=t('later');b.querySelector('[data-go]').textContent=t('how');
  function done(){ls('ios_seen',String(Date.now()));if(b.parentNode)b.parentNode.removeChild(b);}
  b.querySelector('[data-x]').onclick=function(){done();tr('ios_guide_later',{});};
  b.querySelector('[data-go]').onclick=function(){done();openInstall('nudge');};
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
function copyT(txt,done){var ok=function(){done&&done();};
 var fb=function(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);ok();};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(fb);else fb();}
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
 '.dk-m-card{background:var(--surf,rgba(127,127,127,.04));backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid '+BD+';border-radius:20px;padding:18px;box-shadow:var(--sh,0 8px 28px rgba(16,48,32,.10))}'+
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
 '.dk-m-fi option{background:var(--bg2,#fff);color:'+T1+'}textarea.dk-m-fi{resize:vertical;min-height:96px}'+
 '.dk-m-nrow{display:flex;flex-direction:column;gap:8px;margin-top:12px}.dk-m-nrow .dk-m-fi{width:100%;min-height:54px;font-size:1.05rem;padding:12px 14px}.dk-m-nrow .dk-m-p{min-height:52px}'+
 '.dk-m-sug{display:none;flex-direction:column;background:var(--surf,#fff);border:1px solid '+GB+';border-radius:12px;overflow:hidden;margin-top:-4px}.dk-m-sug.on{display:flex}'+
 '.dk-m-sug button{border:none;border-bottom:1px solid '+BD+';background:transparent;color:'+T1+';text-align:left;padding:12px 14px;font-size:1rem;min-height:46px;cursor:pointer}.dk-m-sug button:last-child{border-bottom:none}.dk-m-sug button b{color:'+G+'}'+
 '.dk-m-nnote{font-size:.74rem;color:'+T3+';margin-top:8px}.dk-m-ndone{display:none;margin-top:10px;font-size:.88rem;color:'+G+';font-weight:600}'+
 '.dk-m-ntf.done .dk-m-nrow,.dk-m-ntf.done .dk-m-nnote{display:none}.dk-m-ntf.done .dk-m-ndone{display:block}'+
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
function renderMais(){
 var m=MC.mount;if(!m)return;
 // 언어를 바꿔 다시 그릴 때 적던 글은 남김
 var keep={};m.querySelectorAll('[data-k]').forEach(function(e){keep[e.getAttribute('data-k')]=e.value;});
 var h='<div class="dk-m"><div class="dk-m-card"><h3>'+esc(tm('title'))+'</h3><p class="dk-m-sub">'+esc(tm('sub'))+'</p>';
 if(MC.settings&&MC.settings.length){h+='<div class="dk-m-list" style="margin:0 0 14px">';
  MC.settings.forEach(function(x,i){h+=(x.href?'<a class="dk-m-row" href="'+esc(x.href)+'"':'<button type="button" class="dk-m-row"')+' data-set="'+i+'"><div class="dk-m-ic">'+esc(x.icon||'⚙️')+'</div><div><strong>'+esc(lab(x.label))+'</strong>'+(x.sub?'<span>'+esc(lab(x.sub))+'</span>':'')+'</div><span class="dk-m-go">›</span>'+(x.href?'</a>':'</button>');});
  h+='</div>';}
 h+='<div style="margin:0 0 14px"><button type="button" class="dk-fbbtn" data-m-fb>💬 <span>'+esc(t('fb'))+'</span></button></div><div class="dk-m-col">';
 if(MC.shareUrl){var su=MC.shareUrl.replace(/^https?:\/\//,'').replace(/\/$/,'');
  h+='<div class="dk-m-box dk-m-share"><h3>'+esc(tm('shTitle'))+'</h3><p class="dk-m-sub" style="margin-bottom:4px">'+esc(tm('shSub'))+'</p>'+
  (MC.shareQr?'<img class="dk-m-qr" src="'+esc(MC.shareQr)+'" alt="QR code" width="168" height="168">':'')+
  '<a class="dk-m-link" href="'+esc(MC.shareUrl)+'" target="_blank" rel="noopener">'+esc(su)+'</a>'+
  '<p class="dk-m-sub" style="margin:12px 0 0">'+esc(tm('shOr'))+'</p><div class="dk-m-msg" data-m-smsg></div>'+
  '<div class="dk-m-acts"><button class="dk-m-p" data-m-scopy><span>'+esc(tm('shCopy'))+'</span></button><a class="dk-m-wa" data-m-swa href="#" target="_blank" rel="noopener"><span>'+esc(tm('shWa'))+'</span></a><button class="dk-m-s" style="min-height:46px" data-m-snat><span>'+esc(tm('shMore'))+'</span></button></div></div>';}
 var nu=MC.notifyUrl||C.formUrl;
 if(nu)h+='<div class="dk-m-box dk-m-ntf'+(notified()?' done':'')+'"><h3>'+esc(tm('ntTitle'))+'</h3><p class="dk-m-sub" style="margin-bottom:0">'+esc(tm('ntSub'))+'</p>'+
  '<div class="dk-m-nrow"><input type="email" class="dk-m-fi" data-k="nmail" placeholder="'+esc(tm('ntPh'))+'" autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"><div class="dk-m-sug"></div><button class="dk-m-p" data-m-nbtn><span>'+esc(tm('ntBtn'))+'</span></button></div>'+
  '<p class="dk-m-nnote">'+esc(tm('ntNote'))+'</p><p class="dk-m-ndone">'+esc(tm('ntDone'))+'</p></div>';
 if(C.email){
  h+='<div class="dk-m-mail"><div><small>'+esc(tm('mailLbl'))+'</small><a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a></div><button class="dk-m-copy" data-m-mcopy>'+esc(tm('copy'))+'</button></div>';
  h+='<div class="dk-m-form"><div class="dk-m-fg"><label for="dkmTipo">'+esc(tm('tipo'))+'</label><select class="dk-m-fi" id="dkmTipo" data-k="tipo"><option value="sugestao">'+esc(tm('ctSug'))+'</option><option value="bug">'+esc(tm('ctBug'))+'</option><option value="parceria">'+esc(tm('ctPar'))+'</option><option value="outro">'+esc(tm('ctOut'))+'</option></select></div>'+
   '<div class="dk-m-fg"><label for="dkmNome">'+esc(tm('nome'))+'</label><input type="text" class="dk-m-fi" id="dkmNome" data-k="nome" placeholder="'+esc(tm('nomePh'))+'" autocomplete="name"></div>'+
   '<div class="dk-m-fg"><label for="dkmMsg">'+esc(tm('msg'))+'</label><textarea class="dk-m-fi" id="dkmMsg" data-k="msg" placeholder="'+esc(tm('msgPh'))+'"></textarea></div>'+
   '<button class="dk-m-p" data-m-send><span>'+esc(tm('send'))+'</span></button><p class="dk-m-fnote">'+esc(tm('note'))+'</p></div>';}
 var ch=MC.channels||CH;
 h+='<div><div class="dk-m-lbl">'+esc(tm('channels'))+'</div><div class="dk-m-list">';
 ch.forEach(function(c){h+='<a class="dk-m-row" href="'+esc(c.url)+'" target="_blank" rel="noopener"><img src="'+esc(c.icon)+'" alt="'+esc(c.name)+'" width="40" height="40"><div><strong>'+esc(c.name)+'</strong><span>'+esc(c.d?tm(c.d):lab(c.desc))+'</span></div></a>';});
 if(C.email)h+='<a class="dk-m-row" href="mailto:'+esc(C.email)+'"><div class="dk-m-ic">✉️</div><div><strong>E-mail</strong><span>'+esc(C.email)+'</span></div></a>';
 h+='</div></div>';
 if(MC.privacyUrl)h+='<p class="dk-m-foot"><a href="'+esc(MC.privacyUrl)+'">'+esc(tm('priv'))+'</a></p>';
 h+='</div></div></div>';
 m.innerHTML=h;
 m.querySelectorAll('[data-k]').forEach(function(e){var k=e.getAttribute('data-k');if(keep[k]!=null&&keep[k]!=='')e.value=keep[k];});
 bindMais(m);
}
function bindMais(m){
 m.querySelectorAll('[data-set]').forEach(function(b){var x=MC.settings[+b.getAttribute('data-set')];b.onclick=function(e){tr('mais_setting',{i:b.getAttribute('data-set')});if(x.onClick){e.preventDefault();x.onClick();}};});
 var fb=m.querySelector('[data-m-fb]');if(fb)fb.onclick=function(){openFeedback('mais');};
 // 4 친구에게 알리기
 var sm=m.querySelector('[data-m-smsg]');
 if(sm){var txt=shareTxt(),u=MC.shareUrl,e1=esc(txt).split(esc(u)).join('<span class="dk-m-u">'+esc(u)+'</span>');
  sm.innerHTML=e1;
  var wa=m.querySelector('[data-m-swa]'),nat=m.querySelector('[data-m-snat]'),can=!!navigator.share;
  wa.href='https://wa.me/?text='+encodeURIComponent(txt);nat.style.display=can?'':'none';wa.style.gridColumn=can?'':'1/-1';
  wa.addEventListener('click',function(){tr('share_whatsapp',{lang:L()});});
  m.querySelector('[data-m-scopy]').onclick=function(){copyT(shareTxt(),function(){mtoast(tm('shCopied'),true);});tr('share_copy',{lang:L()});};
  nat.onclick=function(){if(!navigator.share)return;navigator.share({title:MC.shareTitle||C.appName,text:shareTxt()}).then(function(){tr('share_native',{lang:L()});}).catch(function(){});};}
 // 5 새 소식 알림
 var box=m.querySelector('.dk-m-ntf');
 if(box){var inp=box.querySelector('input'),btn=box.querySelector('[data-m-nbtn]'),sug=box.querySelector('.dk-m-sug');
  var send=function(){var mail=(inp.value||'').trim();
   if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)){mtoast(tm('ntBad'),true);inp.focus();return;}
   btn.disabled=true;
   postJ(MC.notifyUrl||C.formUrl,{email:mail,_subject:(C.appName||C.app)+' — avisos de novidades',origem:'app',app:C.app,idioma:L()})
   .then(function(){setNotified();box.classList.add('done');tr('notify_signup',{lang:L()});if(MC.onNotify)try{MC.onNotify();}catch(e){}})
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
 var mc=m.querySelector('[data-m-mcopy]');if(mc)mc.onclick=function(){copyT(C.email,function(){mtoast(tm('copied'));});};
 var sd=m.querySelector('[data-m-send]');
 if(sd)sd.onclick=function(){var sel=m.querySelector('#dkmTipo'),tipo=sel.options[sel.selectedIndex].textContent.replace(/^[^\wÀ-ÿ가-힣一-龥]+/,'').trim();
  var nome=m.querySelector('#dkmNome').value.trim(),msg=m.querySelector('#dkmMsg').value.trim();
  if(!nome||!msg){mtoast(tm('fillAll'));return;}
  var body=msg+'\n\n— '+nome+'\n'+(C.appName||C.app)+(MC.version?' v'+MC.version:'')+' ('+L()+')';
  mtoast(tm('mailOpen'));tr('contact_mail',{tipo:sel.value});
  location.href='mailto:'+C.email+'?subject='+encodeURIComponent(tm('mailSubj',{t:tipo,n:nome}))+'&body='+encodeURIComponent(body);};
}
function mountMais(opt){
 for(var k in opt)if(Object.prototype.hasOwnProperty.call(opt,k))MC[k]=opt[k];
 if(typeof MC.mount==='string')MC.mount=document.querySelector(MC.mount);
 css();cssMais();renderMais();
}
function maisNotifyDone(){var b=MC.mount&&MC.mount.querySelector('.dk-m-ntf');if(b)b.classList.add('done');}

/* ── 5) 방문 통계 + 꼬리표 ?src= [1128 홍보 첫 주] ──
 * Google Analytics 4(무료). 기본은 두리업 공용 측정 ID 하나 — 앱은 주소(호스트)로 나뉘어 보임.
 * 링크 끝 ?src=yt-duriup 처럼 오면 GA 의 "세션 소스"에 그 이름이 찍히게 utm 으로 바꿔 보내고, src_visit 이벤트도 남김.
 * 켜는 법: init({stats:true}) 또는 더 일찍 잡으려면 <head> 에서 kit 를 defer 없이 읽고 DuriupKit.stats({app:'…'}). 앱 처리방침에 GA 한 줄 필요. */
var GA_DEFAULT='G-7KKRM14D7Y'; // 두리업 앱 공용(처음 SorteMax 에서 만든 속성). 바꿀 때는 여기 한 곳
var SRC_MED={'yt-duriup':'video','yt-cine':'video','yt-sogno':'video','ig':'social','fb':'social','threads':'social','tiktok':'social','kwai':'social','blog':'blog','wa':'whatsapp'};
var statsOn=false;
function stats(opt){
 if(statsOn)return;opt=opt||{};statsOn=true;
 var id=opt.ga||GA_DEFAULT,app=opt.app||C.app||location.hostname.split('.')[0];
 var src='';try{var q=new URLSearchParams(location.search);src=(q.get('src')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,30);}catch(e){}
 window.dataLayer=window.dataLayer||[];
 if(typeof window.gtag!=='function'){window.gtag=function(){window.dataLayer.push(arguments);};}
 window.gtag('js',new Date());
 var cfg={app_name:app};
 if(src){try{var u=new URL(location.href);u.searchParams.delete('src');u.searchParams.set('utm_source',src);u.searchParams.set('utm_medium',SRC_MED[src]||'link');u.searchParams.set('utm_campaign','duriup-'+app);cfg.page_location=u.toString();}catch(e){}
  try{localStorage.setItem('dk_src_last',src);if(!localStorage.getItem('dk_src_first'))localStorage.setItem('dk_src_first',src);}catch(e){}}
 window.gtag('config',id,cfg);
 if(src){window.gtag('event','src_visit',{src:src,app:app});
  try{var v=new URL(location.href);v.searchParams.delete('src');history.replaceState(history.state,'',v.pathname+v.search+v.hash);}catch(e){}} // 주소창에서 꼬리표를 지워 퍼 나르기에 안 섞이게
 if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;(document.head||document.documentElement).appendChild(s);}
}

/* ── 6) 뒤로 가기 = 바로 전 단계 [KIL 1130] ──
 * 휴대폰 뒤로 가기(안드로이드 버튼·몸짓, 설치 앱 포함)를 누르면 앱이 닫히지 않고 바로 전 화면으로:
 *  열린 창(kit 시트·앱이 알려 준 창)이 있으면 그 창만 닫고, 없으면 바로 전 탭으로. 처음 화면에서만 앱을 나감.
 * 앱이 넘기는 것: overlays(창 선택자 목록), showTab(탭 id 로 바꾸는 함수), tab(지금 탭 id). 탭을 사람이 바꿀 때 DuriupKit.navTab(id). */
var NAV={on:false,skip:0,cur:null,inPop:false,opt:{}},OPEN=[];
function ovVis(e,spec){if(spec&&spec.openClass)return e.classList.contains(spec.openClass);var hc=(spec&&spec.hiddenClass)||NAV.opt.hiddenClass||'hidden';return !e.classList.contains(hc)&&!e.hidden;}
function ovCloseFn(e,spec){return function(){if(spec&&spec.openClass)e.classList.remove(spec.openClass);else e.classList.add((spec&&spec.hiddenClass)||NAV.opt.hiddenClass||'hidden');};}
function ovOpened(el,close){if(!NAV.on)return;for(var i=0;i<OPEN.length;i++)if(OPEN[i].el===el)return;
 OPEN.push({el:el,close:close});try{history.pushState({dkOv:1,dkTab:NAV.cur},'');}catch(e){}}
function ovClosed(el){if(!NAV.on)return;var i=-1;for(var j=0;j<OPEN.length;j++)if(OPEN[j].el===el)i=j;if(i<0)return;OPEN.splice(i,1);
 if(el._dkPop){el._dkPop=false;return;}NAV.skip++;try{history.back();}catch(e){NAV.skip--;}} // 단추로 닫으면 그 창 몫의 기록도 지움
function watch(e,spec){var was=ovVis(e,spec);if(was)ovOpened(e,ovCloseFn(e,spec));
 new MutationObserver(function(){var now=ovVis(e,spec);if(now===was)return;was=now;if(now)ovOpened(e,ovCloseFn(e,spec));else ovClosed(e);}).observe(e,{attributes:true,attributeFilter:['class','hidden']});}
function onPop(ev){
 if(NAV.skip>0){NAV.skip--;return;}
 if(OPEN.length){var o=OPEN[OPEN.length-1];o.el._dkPop=true;o.close();tr('back_close',{});return;}
 var t=ev.state&&ev.state.dkTab;
 if(t&&t!==NAV.cur&&NAV.opt.showTab){NAV.inPop=true;NAV.cur=t;try{NAV.opt.showTab(t);}catch(e){}NAV.inPop=false;tr('back_tab',{tab:t});}
}
function navInit(opt){
 if(NAV.on)return;NAV.on=true;NAV.opt=opt||{};NAV.cur=NAV.opt.tab||null;
 try{var s=history.state||{};if(!s.dkTab&&NAV.cur){s=Object.assign({},s,{dkTab:NAV.cur});history.replaceState(s,'');}}catch(e){}
 (NAV.opt.overlays||[]).forEach(function(spec){var sel=typeof spec==='string'?spec:spec.sel,sp=typeof spec==='string'?null:spec;
  document.querySelectorAll(sel).forEach(function(e){watch(e,sp);});});
 window.addEventListener('popstate',onPop);
}
function navTab(t){if(!NAV.on||NAV.inPop||!t||t===NAV.cur)return;NAV.cur=t;try{history.pushState({dkTab:t},'');}catch(e){}}

/* ── 밖에서 부르는 것 ── */
window.DuriupKit={
 version:'1.3.2',
 init:function(opt){
  for(var k in opt)if(Object.prototype.hasOwnProperty.call(opt,k))C[k]=opt[k];
  if(typeof C.stripMount==='string')C.stripMount=document.querySelector(C.stripMount);
  if(typeof C.fbMount==='string')C.fbMount=document.querySelector(C.fbMount);
  if(C.stats)stats(typeof C.stats==='object'?C.stats:{app:C.app});
  if(C.nav!==false)navInit(typeof C.nav==='object'?C.nav:{});
  css();loadAds();renderFbButton();iosNudge();
  clearInterval(timer);timer=setInterval(rotate,C.rotateMs);
  document.addEventListener('click',function(e){
   var x=e.target.closest&&e.target.closest('[data-dk-feedback],[data-dk-install],[data-dk-apps]');if(!x)return;
   e.preventDefault();
   if(x.hasAttribute('data-dk-feedback'))openFeedback('link');else if(x.hasAttribute('data-dk-install'))openInstall('link');else openApps();
  });
 },
 relang:function(){renderStrip();renderFbButton();renderMais();},
 mountMais:mountMais,maisNotifyDone:maisNotifyDone,stats:stats,navTab:navTab,
 openFeedback:openFeedback,openInstall:openInstall,openApps:openApps,
 isIOS:isIOS,isStandalone:standalone,strings:T
};
})();
