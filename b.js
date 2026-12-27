(function(){'use strict';
var C={"k": "51b224646d37", "s": "s1Tr13K1WiyrQ/bAE7U6Eg==", "n": 5000000, "v": "YG/enCSUigC+RKiq", "w": "FYRv8EpK6Q/1QcfTAtL/sXuPwgCjcbpzZH6kAixN3gWuSEPmI/zyzQ5As4f1XrTf"},me=document.currentScript,SRC=me.getAttribute('data-d'),PRE=me.getAttribute('data-pre')||'',KEY=null,urls={};
function txt(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function un(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
function b64(u){return btoa(String.fromCharCode.apply(null,new Uint8Array(u)))}
function note(x){document.body.textContent='';var p=txt('p',x);p.style.cssText='font:18px sans-serif;padding:30px;direction:rtl';document.body.appendChild(p)}
if(!('DecompressionStream' in window)||!window.crypto||!crypto.subtle||!window.indexedDB){note('הדפדפן הזה ישן מדי להצגת האתר. נסו בכרום, אדג\' או ספארי עדכניים.');return}
// המפתח נשמר במכשיר כאובייקט שאי אפשר לייצא. הסיסמה עצמה לא נשמרת
function db(mode,fn){return new Promise(function(ok,no){var q=indexedDB.open('fam',1);q.onupgradeneeded=function(){q.result.createObjectStore('k')};q.onerror=no;q.onsuccess=function(){try{var t=q.result.transaction('k',mode),r=fn(t.objectStore('k'));t.oncomplete=function(){q.result.close();ok(r&&r.result)};t.onerror=t.onabort=no}catch(e){no(e)}}})}
function imp(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])}
function saved(){return db('readonly',function(s){return s.get('key')}).catch(function(){}).then(function(r){if(r&&r.k===C.k)return r.key;var s=null;try{s=JSON.parse(sessionStorage.getItem('fam'))}catch(e){}return s&&s.k===C.k?imp(un(s.r)):null})}
function norm(s){return s.normalize('NFKC').toLowerCase().replace(/[^א-תa-z0-9]/g,'').replace(/וו+/g,'ו').replace(/יי+/g,'י')}
function unlock(pw,keep){var raw;return crypto.subtle.importKey('raw',new TextEncoder().encode(norm(pw)),'PBKDF2',false,['deriveKey']).then(function(b){return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(C.s),iterations:C.n},b,{name:'AES-GCM',length:256},false,['decrypt'])}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:un(C.v),additionalData:new TextEncoder().encode('wrap')},k,un(C.w))}).then(function(r){raw=r;return imp(r)}).then(function(k){
 function ses(){try{sessionStorage.setItem('fam',JSON.stringify({k:C.k,r:b64(raw)}))}catch(e){}return k}
 return keep?db('readwrite',function(s){s.put({k:C.k,key:k},'key')}).then(function(){return k},ses):ses()})}
function forget(){try{sessionStorage.removeItem('fam')}catch(e){}return db('readwrite',function(s){s.clear()}).catch(function(){}).then(function(){location.reload()})}
function get(p){return fetch(p).then(function(r){if(!r.ok)throw new Error('net');return r.arrayBuffer()}).then(function(b){var n=p.slice(p.lastIndexOf('e/'));return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:new TextEncoder().encode(n)},KEY,b.slice(12))})}
function inflate(b){return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}
function url(p,t){return urls[p]||(urls[p]=get(p).then(function(b){return URL.createObjectURL(new Blob([b],{type:t||'image/jpeg'}))}).catch(function(e){delete urls[p];throw e}))}
window.FE={url:url,json:function(p){return get(p).then(inflate).then(JSON.parse)}};
function login(){
 document.body.textContent='';document.title='כניסה לאתר המשפחה';
 var st=txt('style',':root{color-scheme:light dark}body{margin:0;min-height:100vh;display:grid;place-items:center;font:20px/1.5 Assistant,Arial,sans-serif;background:light-dark(#F3F5F3,#101714);color:light-dark(#18221E,#E8EEEA)}form{width:min(420px,calc(100vw - 40px));box-sizing:border-box;padding:24px 0}h1{font-size:32px;margin:0 0 6px;line-height:1.25}p{margin:0 0 22px;color:light-dark(#56635C,#A3B1A9)}label{display:block;font-weight:700;margin-bottom:6px}input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:22px;padding:14px;border-radius:8px;border:1px solid light-dark(#8A978F,#5C6B63);background:light-dark(#fff,#18221D);color:inherit}.k{display:flex;gap:10px;align-items:center;font-weight:400;margin:16px 0;min-height:44px}.k input{width:24px;height:24px}button{width:100%;min-height:54px;font:inherit;font-weight:700;border:0;border-radius:8px;background:light-dark(#15382E,#8FD0B9);color:light-dark(#fff,#10201A)}button:disabled{opacity:.6}:focus-visible{outline:3px solid light-dark(#1C5A49,#8FD0B9);outline-offset:2px}.er{color:light-dark(#A3241C,#FF9C92);margin:14px 0 0;min-height:1.5em}');
 var f=txt('form'),l=txt('label','סיסמה'),i=txt('input'),kl=txt('label',null,'k'),k=txt('input'),b=txt('button','כניסה'),er=txt('p','','er');
 i.type='text';i.id='pw';l.htmlFor='pw';i.autocomplete='off';i.autocapitalize='none';i.spellcheck=false;i.setAttribute('autocorrect','off');i.setAttribute('aria-describedby','er');er.id='er';er.setAttribute('role','alert');k.type='checkbox';k.checked=true;kl.append(k,'לזכור במכשיר הזה');b.type='submit';
 f.append(txt('h1','אתר משפחתי'),txt('p','הכניסה לבני המשפחה בלבד. מקלידים את הסיסמה פעם אחת, והמכשיר זוכר אותה.'),l,i,kl,b,er);
 document.body.append(st,f);i.focus();
 return new Promise(function(ok){f.addEventListener('submit',function(e){e.preventDefault();if(!i.value.trim())return;b.disabled=true;b.textContent='פותח…';er.textContent='';
  unlock(i.value,k.checked).then(ok,function(){b.disabled=false;b.textContent='כניסה';er.textContent='הסיסמה לא נכונה. אפשר לכתוב אותה עם מקפים, עם רווחים או ברצף.';i.focus();i.select()})})})}
function media(){
 function put(im){var p=im.getAttribute('data-e');if(!p)return;im.removeAttribute('data-e');url(p).then(function(u){im.src=u},function(){im.setAttribute('data-e',p)})}
 var io=new IntersectionObserver(function(L){L.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);put(x.target)}})},{rootMargin:'600px'});
 document.querySelectorAll('img[data-e]').forEach(function(im){im.removeAttribute('loading');io.observe(im)});
 document.querySelectorAll('[data-bg]').forEach(function(x){url(x.getAttribute('data-bg')).then(function(u){x.style.backgroundImage='url('+u+')'})});
 document.querySelectorAll('iframe[data-fr]').forEach(function(x){get(x.getAttribute('data-fr')).then(inflate).then(function(t){x.srcdoc=t})});
 document.querySelectorAll('a[data-pdf]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var w=window.open('','_blank');url(a.getAttribute('data-pdf'),'application/pdf').then(function(u){if(w)w.location=u;else location.href=u})})});
 var ft=document.querySelector('.foot .w');if(ft){var o=txt('button','נעילת האתר במכשיר הזה');o.type='button';o.className='lb';o.style.marginInlineStart='12px';o.addEventListener('click',forget);ft.append(' ',o)}}
function show(t){
 var doc=new DOMParser().parseFromString(t,'text/html'),scripts=[];document.title=doc.title;
 Array.prototype.slice.call(doc.head.childNodes).forEach(function(n){if(n.nodeName==='TITLE'||n.nodeName==='META')return;if(n.nodeName==='SCRIPT'){scripts.push({n:n});return}document.head.appendChild(document.importNode(n,true))});
 var nb=document.importNode(doc.body,true);
 Array.prototype.slice.call(nb.querySelectorAll('script')).forEach(function(s){var ph=document.createComment('s');s.parentNode.replaceChild(ph,s);scripts.push({n:s,ph:ph})});
 document.documentElement.replaceChild(nb,document.body);media();
 scripts.forEach(function(it){var ns=document.createElement('script');for(var a=0;a<it.n.attributes.length;a++)ns.setAttribute(it.n.attributes[a].name,it.n.attributes[a].value);ns.textContent=it.n.textContent;if(it.ph)it.ph.parentNode.replaceChild(ns,it.ph);else document.head.appendChild(ns)});
 if(location.hash){var el=null;try{el=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}if(el)el.scrollIntoView()}}
saved().then(function(k){return k||login()}).then(function(k){KEY=k;return get(SRC)}).then(inflate).then(show).catch(function(){note('העמוד לא נטען. כדאי לבדוק את החיבור לאינטרנט ולרענן.')});
})();
