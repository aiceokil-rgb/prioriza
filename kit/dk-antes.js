/* dk-antes.js 1.2 [KIL 1231 급함] 초대 링크로 온 사람은 앱이 열리기 전에 크롬으로.
   까닭: 삼성 인터넷 같은 브라우저는 설치가 막히고, 거기서 들어간 것(보드·가게 연결)은 크롬에 없다.
   쓰는 법: <head> 의 맨 첫 script 로, defer·async 없이.
     <script src="/kit/dk-antes.js?v=1740" data-chaves="join,add" data-tem="turno_link_v1|owner|worker"></script>
   data-chaves = 막을 주소 값 이름(이 중 하나라도 있으면). data-tipo="link" = 초대가 아닌 링크(QR·확인 부탁 등): "설치"·"초대"라는 말 없이 "크롬에서 열어 이어가요". 종류가 여럿이면 script 를 여러 줄. data-tem = 이 브라우저에 이미 쓰던 것이 있으면 막지 않음: "저장열쇠|속1|속2"(속이 없으면 열쇠만 있어도). 여러 개는 빈칸으로. */
(function(){
 var me=document.currentScript,n=navigator,u=n.userAgent||'';if(!me)return;
 var inapp=/; wv\)|FBAN|FBAV|FB_IAB|Instagram|musical_ly|Bytedance|TikTok|Line\/|KAKAOTALK|Snapchat|Twitter|Pinterest|WhatsApp/.test(u);
 var samsung=/SamsungBrowser/i.test(u),android=/Android/i.test(u);
 var other=samsung?android||n.maxTouchPoints>1:android&&(inapp||/OPR\/|OPT\/|EdgA\/|Firefox\/|UCBrowser|MiuiBrowser|HeyTapBrowser|VivoBrowser|YaBrowser|DuckDuckGo|Whale\//.test(u)||!!n.brave||!/Chrome\//.test(u));
 if(!other)return;
 try{if(window.matchMedia&&matchMedia('(display-mode: standalone)').matches&&!inapp)return;}catch(e){}
 var url,q;try{url=new URL(location.href);q=url.searchParams;}catch(e){return;}
 try{if(q.get('dknoc'))sessionStorage.setItem('dk_fico','1');if(sessionStorage.getItem('dk_fico'))return;}catch(e){}
 var keys=(me.getAttribute('data-chaves')||'').split(',').filter(Boolean);
 if(!keys.some(function(k){return q.has(k.trim());}))return;
 try{if((me.getAttribute('data-tem')||'').split(' ').filter(Boolean).some(function(s){var p=s.split('|'),v=localStorage.getItem(p[0]);if(v===null)return false;if(p.length<2)return true;var j=JSON.parse(v);return p.slice(1).some(function(f){return !!(j&&j[f]);});}))return;}catch(e){}
 var S='';try{S=url.searchParams.get('dkl')||localStorage.getItem('dk_lang')||'';}catch(e){} // 1.2: 앱에서 고른 언어(kit 1.7.6 이 적어 둠)
 if(!/^(pt|es|en|ko|zh)$/.test(S))S='';
 var L=S||(n.language||'pt').slice(0,2),T={
  pt:['Abra no Chrome para instalar','O convite vai junto. Neste navegador a instalação pode ser bloqueada.','Abrir no Chrome','Continuar aqui mesmo','Se perguntar com o que abrir, toque em Chrome.'],
  es:['Ábrelo en Chrome para instalar','La invitación va contigo. En este navegador la instalación puede bloquearse.','Abrir en Chrome','Seguir aquí','Si pregunta con qué abrir, toca Chrome.'],
  en:['Open in Chrome to install','Your invite comes along. In this browser the install may be blocked.','Open in Chrome','Continue here','If it asks what to open with, tap Chrome.'],
  ko:['크롬에서 열어 설치해요','초대는 그대로 따라가요. 이 브라우저에서는 설치가 막힐 수 있어요.','크롬으로 열기','그냥 여기서 쓰기','어느 것으로 열지 물으면 Chrome 을 누르세요.'],
  zh:['用 Chrome 打开来安装','邀请会一起带过去。在此浏览器中安装可能被阻止。','用 Chrome 打开','就在这里用','如果询问用什么打开，请选 Chrome。']},t=(T[L]||T.pt).slice();
 var K={pt:['Abra no Chrome para continuar','O link vai junto.'],es:['Ábrelo en Chrome para seguir','El enlace va contigo.'],en:['Open in Chrome to continue','The link comes along.'],ko:['크롬에서 열어 이어가요','이 링크는 그대로 따라가요.'],zh:['用 Chrome 打开继续','链接会一起带过去。']};
 if(me.getAttribute('data-tipo')==='link'){var k=K[L]||K.pt;t[0]=k[0];t[1]=k[1];}
 function intent(){var a=new URL(url.href),b=new URL(url.href);a.searchParams.set('dkinst','1');if(S){a.searchParams.set('dkl',S);b.searchParams.set('dkl',S);}b.searchParams.set('dknoc','1');
  return 'intent://'+a.host+a.pathname+a.search+'#Intent;scheme='+a.protocol.slice(0,-1)+';package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(b.href)+';end';}
 window.stop(); // 뒤의 앱 코드가 초대를 먼저 써 버리지 않게
 var B='display:block;width:100%;box-sizing:border-box;border-radius:14px;padding:16px;font:600 1.05rem/1.3 system-ui,sans-serif;text-align:center;cursor:pointer;';
 var d=document.documentElement;
 d.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title></title></head><body style="margin:0;background:#fff;color:#111;font-family:system-ui,sans-serif;word-break:keep-all"><main style="max-width:420px;margin:0 auto;padding:18vh 24px 24px;text-align:center"><h1 style="font-size:1.45rem;margin:0 0 12px"></h1><p style="margin:0 0 28px;line-height:1.55;color:#444"></p><button type="button" id="dk-go" style="'+B+'border:0;background:#0b57d0;color:#fff"></button><p id="dk-pick" style="margin:10px 0 0;font-size:.95rem;color:#555"></p><button type="button" id="dk-fico" style="'+B+'border:0;background:none;color:#555;margin-top:10px;font-weight:400;text-decoration:underline"></button></main></body>';
 d.lang=L;
 d.querySelector('h1').textContent=t[0];d.querySelector('p').textContent=t[1];
 var go=d.querySelector('#dk-go'),st=d.querySelector('#dk-fico');go.textContent=t[2];st.textContent=t[3];d.querySelector('#dk-pick').textContent=t[4];
 go.onclick=function(){location.href=intent();};
 st.onclick=function(){try{sessionStorage.setItem('dk_fico','1');}catch(e){}location.reload();};
})();
