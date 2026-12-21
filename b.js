(function(){
var me=document.currentScript,src=me.getAttribute('data-d');
function fail(){document.body.innerHTML='';var p=document.createElement('p');p.style.cssText='font:18px sans-serif;padding:30px;direction:rtl';p.textContent='הדפדפן הזה ישן מדי להצגת האתר. נסו בכרום, אדג\' או ספארי עדכניים.';document.body.appendChild(p)}
if(!('DecompressionStream' in window)){fail();return}
fetch(src).then(function(r){if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('deflate-raw'))).text()}).then(function(t){
 var doc=new DOMParser().parseFromString(t,'text/html');
 document.title=doc.title;
 var scripts=[];
 Array.prototype.slice.call(doc.head.childNodes).forEach(function(n){
  if(n.nodeName==='TITLE')return;
  if(n.nodeName==='SCRIPT'){scripts.push(n);return}
  document.head.appendChild(document.importNode(n,true))});
 var nb=document.importNode(doc.body,true);
 Array.prototype.slice.call(nb.querySelectorAll('script')).forEach(function(s){var ph=document.createComment('s');s.parentNode.replaceChild(ph,s);scripts.push({n:s,ph:ph})});
 document.documentElement.replaceChild(nb,document.body);
 var i=0;
 (function next(){
  if(i>=scripts.length){if(location.hash){var el=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(el)el.scrollIntoView()}return}
  var it=scripts[i++],old=it.n||it,ns=document.createElement('script');
  for(var a=0;a<old.attributes.length;a++)ns.setAttribute(old.attributes[a].name,old.attributes[a].value);
  ns.textContent=old.textContent;
  if(it.ph)it.ph.parentNode.replaceChild(ns,it.ph);else document.head.appendChild(ns);
  if(old.src&&(!old.type||/javascript/.test(old.type))){ns.onload=next;ns.onerror=next}else next();
 })();
}).catch(fail);
})();
