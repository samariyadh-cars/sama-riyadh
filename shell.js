/* الهيكلة الجديدة للموقع: شريط سفلي، شاشة أولى مضغوطة، بطاقة موحدة، فلاتر منفصلة، حاسبة أقساط موحدة. تعمل فوق app.js دون تعديله. */
(function(){
var d=document,B=d.body;if(!window.cars||!window.render)return;
B.classList.add("k");
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function fmt(n){return Math.round(n).toLocaleString("en-US")+" ر.س"}
/* ---------- الشاشات والشريط السفلي ---------- */
var VIEWS={home:"الرئيسية",cars:"السيارات",finance:"التمويل",contact:"تواصل"},ICON={
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
cars:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18M7 19v-3M17 19v-3"/><circle cx="8" cy="13" r="1"/><circle cx="16" cy="13" r="1"/>',
finance:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
contact:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'};
var nav=el("nav");nav.id="knav";nav.setAttribute("aria-label","التنقل الرئيسي");
Object.keys(VIEWS).forEach(function(k){var b=el("button","",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[k]+'</svg><span>'+VIEWS[k]+'</span>');b.type="button";b.dataset.v=k;b.addEventListener("click",function(){setView(k,true)});nav.appendChild(b)});
B.appendChild(nav);
var MAP={cars:"cars",want:"finance",pay:"finance",visit:"contact",why:"contact",reviews:"contact",fresh:"home"};
function setView(v,top){B.dataset.v=v;$$("#knav button").forEach(function(b){if(b.dataset.v===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  if(v==="finance"&&window.__openAcc)try{__openAcc("want")}catch(e){}
    if(top)window.scrollTo(0,0);try{history.replaceState(null,"",v==="home"?location.pathname+location.search:"#v="+v)}catch(e){}}
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute("href").slice(1);if(MAP[id]){e.preventDefault();e.stopPropagation();setView(MAP[id]);setTimeout(function(){var t=d.getElementById(id);if(t&&t.scrollIntoView)t.scrollIntoView()},60)}},true);
/* ---------- بداية الرئيسية ---------- */
var cs=d.getElementById("cars"),hm=el("div","","<h1>سيارتك الجديدة <span>تبدأ من هنا</span></h1><p>موديلات 2026 · كاش أو أقساط · شحن لجميع المدن</p>");hm.id="khm";cs.parentNode.insertBefore(hm,cs);
var all=el("div","",'<button type="button">عرض كل السيارات</button>');all.id="kall";all.firstChild.addEventListener("click",function(){setView("cars",true)});cs.parentNode.insertBefore(all,cs.nextSibling);
/* ---------- فلاتر منفصلة ---------- */
var chips=d.getElementById("chips"),types=el("div");types.id="types";
["سيدان","SUV","عائلية"].forEach(function(f){var b=chips.querySelector('[data-f="'+f+'"]');if(b)types.appendChild(b)});
chips.parentNode.insertBefore(types,chips.nextSibling);
function wrapScr(n){var w=el("div","kscr");n.parentNode.insertBefore(w,n);w.appendChild(n);n.addEventListener("scroll",function(){var s=Math.abs(n.scrollLeft);w.classList.toggle("end",s+n.clientWidth>=n.scrollWidth-6)},{passive:true});if(n.scrollWidth<=n.clientWidth+6)w.classList.add("end");return w}
types.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;$$("#chips .chip,#types .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});curM="all";drawModels(b.dataset.f);render(b.dataset.f)});
chips.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;$$("#types .chip").forEach(function(x){x.setAttribute("aria-pressed","false")})});
/* شريط أدوات: تصفية + عدد + ترتيب */
var sheetBg=el("div");sheetBg.id="fsheetBg";var sh=el("div");sh.id="fsheet";sh.setAttribute("role","dialog");sh.setAttribute("aria-label","تصفية السيارات");
sh.innerHTML='<h3>تصفية السيارات</h3><h4>الوقود</h4><div id="kfu"></div><h4>الميزانية</h4><div id="kbu"></div><h4>اللون</h4><div id="kco"></div><div class="fa"><button type="button" class="kbtn kclr" id="kclr2">مسح الفلاتر</button><button type="button" class="kbtn" id="kok">عرض النتائج</button></div>';
B.appendChild(sheetBg);B.appendChild(sh);
function mountSheet(){var fu=d.getElementById("fuels"),bu=d.getElementById("budget"),co=d.getElementById("colorsF");if(fu)d.getElementById("kfu").appendChild(fu);if(bu)d.getElementById("kbu").appendChild(bu);if(co)d.getElementById("kco").appendChild(co)}
function openSheet(on){mountSheet();B.classList.toggle("kf",on)}
sheetBg.addEventListener("click",function(){openSheet(false)});d.getElementById("kok").addEventListener("click",function(){openSheet(false)});
function clearAll(){curF="all";curM="all";curFu="all";curAv=false;curB="all";curCo="all";curS="def";var q=d.getElementById("q");if(q)q.value="";var bu=d.getElementById("budget");if(bu){bu.value="all";bu.setAttribute("aria-pressed","false")}var ss=d.getElementById("sortSel");if(ss)ss.value="def";
  $$("#chips .chip,#types .chip,#fuels .chip,#colorsF .chip").forEach(function(b){var on=b.dataset.f==="all"||b.dataset.fu==="all"||b.dataset.co==="all";b.setAttribute("aria-pressed",on?"true":"false")});
  var m=d.getElementById("models");if(m){m.hidden=true;m.innerHTML=""}render("all")}
d.getElementById("kclr2").addEventListener("click",function(){clearAll()});
var tb=el("div");tb.id="ktb";tb.innerHTML='<button type="button" id="kfb">⚙ تصفية</button><button type="button" id="kcl">✕ مسح الفلاتر</button>';
var sbar=d.getElementById("sbar")||d.querySelector("#cars .srch");
var tbar=d.querySelector("#cars .tbar");tbar.parentNode.insertBefore(tb,tbar);
var sl=d.getElementById("sortSel");if(sl&&sl.closest("label"))tb.appendChild(sl.closest("label"));
d.getElementById("kfb").addEventListener("click",function(){openSheet(true)});d.getElementById("kcl").addEventListener("click",clearAll);
var oft=d.getElementById("fTgl");if(oft){var nf=oft.cloneNode(true);nf.id="fTgl2";oft.style.display="none"}
function fcount(){var n=(curFu!=="all"?1:0)+(curB!=="all"?1:0)+(curAv?1:0)+(curCo!=="all"?1:0),k=d.getElementById("kfb");if(k)k.textContent="⚙ تصفية"+(n?" ("+n+")":"")}
wrapScr(chips);wrapScr(types);
/* ---------- البطاقة الموحدة ---------- */
var share=function(c){var u=SITE+"#car="+encodeURIComponent(ck(c)),t=c.b+" "+c.n+" — معرض سماء الرياض للسيارات";
  if(navigator.share){navigator.share({title:t,text:t,url:u}).catch(function(){})}else{try{navigator.clipboard.writeText(u);if(window.toast)toast("تم نسخ الرابط")}catch(e){prompt("انسخ الرابط",u)}}};
var byTitle={};cars.forEach(function(c){byTitle[c.b+" "+c.n]=c});
function decorate(){var n=0;$$("#grid .card").forEach(function(card){
  if(card.dataset.k)return;card.dataset.k=1;if(n<5)card.classList.add("hm");n++;
  var tt=card.querySelector(".ttl");var c=tt&&byTitle[tt.textContent];if(!c)return;
  var meta=card.querySelector(".meta");
  if(meta&&!meta.querySelector(".kst")){var st=c.status==="sold"?["تم البيع","no"]:(c._lb&&/قريب/.test(c._lb)?[c._lb,"soon"]:["متوفرة","" ]);meta.insertAdjacentHTML("beforeend",'<span class="kst '+st[1]+'">'+st[0]+'</span>')}
  var body=card.querySelector(".body");if(!body||c.status==="sold")return;
  var P=Math.round(basePrice(c)*1.15);
  var r2=el("div","kr2");var cb=el("a","kask","🧮 اطلب حسبتك"),sb=el("button","","↗ مشاركة");sb.type="button";cb.target="_blank";cb.rel="noopener";
  setT(cb,"inst","السلام عليكم، أرغب بحسبة تقسيط لسيارة "+c.b+" "+c.n+" موديل "+c.y+(P?"، سعرها "+fmt(P)+" شامل الضريبة":"")+" من "+SHOP);
  r2.appendChild(cb);r2.appendChild(sb);
  sb.addEventListener("click",function(e){e.stopPropagation();share(c)});
  cb.addEventListener("click",function(e){e.stopPropagation()});
  body.appendChild(r2)})}
var _r=window.render;window.render=function(f){_r(f);decorate();fcount()};
/* ---------- صفحة التمويل: بلا حاسبة، زر واتساب فقط ---------- */
var kf=el("div");kf.id="kfin";kf.innerHTML='<h2>التمويل والأقساط</h2><div class="kcard"><p style="margin:0 0 10px;color:#5B5B63;font-size:14px">أرسل لنا السيارة التي تعجبك ونجهّز لك الحسبة والعرض المناسب.</p><a class="kbtn kask2" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-decoration:none;background:#128C4A">💬 اطلب حسبتك على واتساب</a></div>';
var wnt=d.getElementById("want");wnt.parentNode.insertBefore(kf,wnt);
(function(){var a=kf.querySelector(".kask2");setT(a,"inst","السلام عليكم، أرغب بحسبة تقسيط من "+SHOP)})();
/* ---------- صفحة التواصل: أزرار سريعة من نفس بيانات الموقع الحالية دون تغيير ---------- */
var kc=el("div");kc.id="kct";var tel=d.querySelector("a.hcall"),wa=d.getElementById("topWa");
kc.innerHTML='<h2>تواصل معنا</h2><div class="row"><a class="kbtn cl" href="'+(tel?tel.getAttribute("href"):"#")+'">📞 اتصل بنا</a><a class="kbtn wa" target="_blank" rel="noopener" href="'+(wa?wa.href:"#")+'">💬 واتساب</a></div>';
var vis=d.getElementById("reviews")||d.getElementById("visit");vis.parentNode.insertBefore(kc,vis);
/* ---------- لوحة التحكم مخفية عن الزائر ---------- */
if(/[?&#]admin\b/.test(location.href)||(function(){try{return localStorage.getItem("sama_admin")==="1"}catch(e){return false}})()){B.classList.add("adm");try{localStorage.setItem("sama_admin","1")}catch(e){}}
var m=(location.hash.match(/^#v=(\w+)/)||[])[1];setView(VIEWS[m]?m:"home");
try{render(curF)}catch(e){}

/* ---------- تفعيل تنبيه الطلبات على هذا الجوال (يظهر لك أنت فقط في وضع الإدارة) ---------- */
(function(){if(!B.classList.contains("adm"))return;
  var b=el("button","","🔔 تنبيه الطلبات");b.id="kbell";b.type="button";B.appendChild(b);
  var dlg=el("div");dlg.id="kbellp";dlg.hidden=true;dlg.innerHTML='<div class="kcard" style="margin:0"><h3 style="margin:0 0 6px">🔔 تنبيه الطلبات</h3><p style="margin:0 0 8px;color:#5B5B63;font-size:14px">يصلك إشعار على هذا الجوال مع كل طلب جديد من الموقع. تفعّله مرة واحدة.</p><label for="kpk" style="font-size:13px">مفتاح الجوال (المفتاح الخاص بك)</label><input id="kpk" type="password" autocomplete="off" style="min-height:48px;border-radius:12px;width:100%;font-size:16px;border:1px solid #E4E4E7;padding:0 12px"><div style="display:flex;gap:8px;margin-top:10px"><button type="button" class="kbtn" id="kgo">فعّل التنبيه</button><button type="button" class="kbtn kclr" id="kx" style="width:auto;padding:0 16px">إغلاق</button></div><p id="kmsg" aria-live="polite" style="margin:10px 0 0;font-size:14px;line-height:1.7"></p></div>';B.appendChild(dlg);
  function msg(t,bad){var m=d.getElementById("kmsg");m.textContent=t;m.style.color=bad?"#C4161C":"#0B6B3A"}
  function u8(s){s=s.replace(/-/g,"+").replace(/_/g,"/");var r=atob(s+"===".slice((s.length+3)%4)),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
  try{d.getElementById("kpk").value=localStorage.getItem("sama_phone_key")||""}catch(e){}
  b.addEventListener("click",function(){dlg.hidden=false;msg("")});d.getElementById("kx").addEventListener("click",function(){dlg.hidden=true});
  d.getElementById("kgo").addEventListener("click",async function(){
    var H=(window.SAMA_HUB||"").replace(/\/$/,""),K=d.getElementById("kpk").value.trim();
    if(!H)return msg("خدمة التنبيه لم تُربط بعد. أكمل خطوات الإعداد أولًا.",1);if(!K)return msg("الصق مفتاح الجوال.",1);
    if(!("serviceWorker"in navigator)||!("PushManager"in window))return msg("هذا المتصفح لا يدعم التنبيهات. على الآيفون افتح الموقع من أيقونته المثبتة على الشاشة الرئيسية.",1);
    try{msg("جاري التفعيل…");var perm=await Notification.requestPermission();if(perm!=="granted")return msg("لم تسمح بالإشعارات. فعّلها من إعدادات الجوال للتطبيق ثم أعد المحاولة.",1);
      var au={headers:{authorization:"Bearer "+K}},r=await fetch(H+"/push/key",au);if(r.status===401)return msg("المفتاح غير صحيح.",1);if(!r.ok)return msg("تعذر الوصول للخدمة ("+r.status+").",1);
      var key=(await r.json()).key,reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)});
      var s=await fetch(H+"/push/subscribe",{method:"POST",headers:{authorization:"Bearer "+K,"content-type":"application/json"},body:JSON.stringify(sub.toJSON())});if(!s.ok)return msg("تعذر حفظ الاشتراك ("+s.status+").",1);
      var sj=await s.json();try{localStorage.setItem("sama_phone_key",K)}catch(e){}
      await fetch(H+"/push/test",{method:"POST",headers:{authorization:"Bearer "+K}});
      msg("تم التفعيل ✅ وصلك الآن إشعار تجريبي."+(sj.error?" تنبيه: الخدمة لا تقرأ طلبات الموقع بعد ("+sj.error+").":""))
    }catch(e){msg("حصل خطأ: "+(e&&e.message||e),1)}})
})();

/* فتح وضع الإدارة من الجوال المثبّت: 5 ضغطات متتالية على عنوان الرئيسية */
(function(){var h=d.querySelector("#khm h1");if(!h)return;var n=0,t=0;h.addEventListener("click",function(){var now=Date.now();n=now-t<1500?n+1:1;t=now;if(n>=5){n=0;try{localStorage.setItem("sama_admin",B.classList.contains("adm")?"0":"1")}catch(e){}location.reload()}})})();
})();
