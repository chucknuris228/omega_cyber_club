var WA="77075902995",S=SND;
/* ambient: PC fans + low synth pad */
window.ambient=function(A,out){
 var n=A.createBufferSource();n.buffer=S.noiseBuf(4);n.loop=true;var f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=420;var g=A.createGain();g.gain.value=.05;n.connect(f);f.connect(g);g.connect(out);n.start();
 [110,164.8,220.4].forEach(function(fr,i){var o=A.createOscillator(),og=A.createGain(),lf=A.createOscillator(),lg=A.createGain();o.type="triangle";o.frequency.value=fr;og.gain.value=.012;lf.frequency.value=.05+i*.03;lg.gain.value=.008;lf.connect(lg);lg.connect(og.gain);o.connect(og);og.connect(out);o.start();lf.start()});
};
function click(){S.tone(1800,.03,"square",.05);S.noise(.03,"highpass",3000,.06)}
function chime(){[523,659,784,1047].forEach(function(f,i){S.tone(f,.9,"triangle",.09,i*.11)})}
/* boot */
var lines=["OMEGA BIOS v5.5  (c) OMEGA CYBER CLUB","CPU ........ OK   GPU ........ OK","RAM ........ 32768 MB OK","Клавиатура: Aula F7 ........ OK","Мышь: Mchose A7 V2 Ultra+ .. OK","Наушники: Mchose V9 Ultra+ . OK","PlayStation 5 ............... OK","Ақ-Қайнар 55, 3 этаж ........ FOUND","Загрузка OMEGA OS ..."],bi=0,boot=$("#boot"),done=false;
var bt=setInterval(function(){if(bi<lines.length){$("#bios").textContent+=lines[bi++]+"\n";click()}else clearInterval(bt)},170);
var p=0,msgs=["Загрузка драйверов победы…","Прогреваем видеокарты…","Ищем тиммейтов…","Админ отошёл — загружаем сами…","Готово. Твоя игра, твои правила."];
var pb=setInterval(function(){p+=Math.random()*9+3;if(p>=100){p=100;clearInterval(pb);setTimeout(enter,500)}$("#bootbar").style.width=p+"%";$("#boots").textContent=msgs[Math.min(4,Math.floor(p/22))]},140);
function enter(){if(done)return;done=true;clearInterval(pb);clearInterval(bt);boot.classList.add("gone");chime();
 var mob=innerWidth<760;openW("w-about");if(!mob){setTimeout(function(){openW("w-memes")},250);setTimeout(function(){openW("w-setup")},450)}}
$("#skip").onclick=enter;boot.addEventListener("click",function(e){if(e.target.id!="skip"&&p>40)enter()});
/* windows */
var z=10;
function openW(id){var w=$("#"+id);if(!w)return;if(innerWidth<760)$$(".win.open").forEach(function(x){if(x!==w)x.classList.remove("open")});w.classList.add("open");w.style.zIndex=++z;S.tone(880,.08,"square",.05);S.tone(1320,.12,"square",.04,.06);tabs();$("#startm").classList.remove("open");if(id=="w-ping")resetPad()}
function closeW(w){w.classList.remove("open");S.tone(660,.08,"square",.05);S.tone(440,.1,"square",.04,.05);tabs()}
$$("[data-open]").forEach(function(b){b.addEventListener("click",function(){openW(b.dataset.open)})});
$$(".win").forEach(function(w){w.addEventListener("pointerdown",function(){w.style.zIndex=++z});
 $(".cl",w).onclick=function(e){e.stopPropagation();closeW(w)};$(".mn",w).onclick=function(e){e.stopPropagation();w.classList.remove("open");click();tabs()};
 var h=$("header",w),sx,sy,ox,oy,drag=false;
 h.addEventListener("pointerdown",function(e){if(innerWidth<760||e.target.closest("nav"))return;drag=true;h.setPointerCapture(e.pointerId);var r=w.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top});
 h.addEventListener("pointermove",function(e){if(!drag)return;w.style.left=Math.max(-200,Math.min(innerWidth-120,ox+e.clientX-sx))+"px";w.style.top=Math.max(0,Math.min(innerHeight-90,oy+e.clientY-sy))+"px"});
 h.addEventListener("pointerup",function(){drag=false})});
function tabs(){var t=$("#tabs");t.innerHTML="";$$(".win").forEach(function(w){if(!w.classList.contains("open")&&!w._seen)return;w._seen=true;var b=document.createElement("button");b.textContent=$("header b",w).textContent;b.className=w.classList.contains("open")?"act":"";b.onclick=function(){w.classList.contains("open")&&w.style.zIndex==z?(w.classList.remove("open"),tabs()):openW(w.id)};t.appendChild(b)})}
$("#startB").onclick=function(e){e.stopPropagation();$("#startm").classList.toggle("open");click()};
document.addEventListener("click",function(e){if(!e.target.closest(".startm")&&!e.target.closest("#startB"))$("#startm").classList.remove("open")});
$("#reboot").onclick=function(){location.reload()};
/* clock */
function clk(){var d=new Date();$("#clock").textContent=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}clk();setInterval(clk,10000);
/* memes — their own reels */
var memes=[["m0","когда_осталось_30_минут_и_ещё_одна_катка.jpg"],["m1","когда_пришёл_в_комп_клуб_поиграть_в_пс.jpg"],["m2","когда_ты_в_кругу_не_куришь.jpg"],["m3","когда_админ_отошёл_а_ты_просто_SMM.jpg"],["m4","когда_пришёл_играть_с_другом_в_отношениях.jpg"],["m5","когда_играешь_в_игру.jpg"],["m6","как_учили_меня.jpg"]],mi=0;
function meme(d){mi=(mi+d+memes.length)%memes.length;$("#memeImg").src="img/"+memes[mi][0]+".webp";$("#memeCap").textContent=memes[mi][1];click()}
$("#mPrev").onclick=function(){meme(-1)};$("#mNext").onclick=function(){meme(1)};
/* ping.exe reaction test */
var pad=$("#pad"),st=0,tm,t0,best=null;
function resetPad(){st=0;pad.className="pad";$("#padT").textContent=T("СТАРТ","БАСТАУ")}
pad.onclick=function(){if(st==0){st=1;pad.className="pad wait";$("#padT").textContent=T("ЖДИ…","КҮТ…");tm=setTimeout(function(){st=2;pad.className="pad go";$("#padT").textContent=T("ЖМИ!","БАС!");t0=performance.now();S.tone(1200,.12,"square",.08)},1200+Math.random()*2200)}
 else if(st==1){clearTimeout(tm);st=0;pad.className="pad";$("#padT").textContent=T("Рано! Ещё раз","Ерте! Тағы")+" ↻";S.tone(150,.3,"sawtooth",.08)}
 else{var ms=Math.round(performance.now()-t0);if(best==null||ms<best)best=ms;st=0;pad.className="pad";$("#padT").textContent=ms+" ms";$("#pingRes").textContent="best: "+best+" ms · "+(ms<220?T("уровень: киберспортсмен 🏆","деңгей: киберспортшы 🏆"):ms<320?T("норм, но STANDART+ поможет","жаман емес, STANDART+ көмектеседі"):T("лагаешь, приходи разогреться 😅","лагтап тұрсың, жаттығуға кел 😅"));chime()}};
/* booking */
var zone="ПК",n=2;$$("#zone button").forEach(function(b){b.onclick=function(){$$("#zone button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");zone=b.dataset.v;click()}});
$("#up").onclick=function(){n=Math.min(20,n+1);$("#n").textContent=n;click()};$("#dn").onclick=function(){n=Math.max(1,n-1);$("#n").textContent=n;click()};
$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать в OMEGA:","Зона: "+zone,"Нас: "+n,"Дата: "+($("#d").value||"—")+", "+($("#t").value||""),$("#nm").value?"Имя: "+$("#nm").value:""]);toast(T("Хабарлама көшірілді","Сообщение скопировано — открываю WhatsApp"))};
/* pet */
$("#pet").onclick=function(){var p=$("#pet");p.classList.add("howl");if(S.on){var A=S.ctx,t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.type="sawtooth";o.frequency.setValueAtTime(300,t);o.frequency.linearRampToValueAtTime(620,t+.5);o.frequency.linearRampToValueAtTime(520,t+1.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.2);g.gain.linearRampToValueAtTime(0,t+1.6);var f=A.createBiquadFilter();f.type="bandpass";f.frequency.value=900;f.Q.value=4;o.connect(f);f.connect(g);g.connect(S.out);o.start(t);o.stop(t+1.7)}toast("Аууу! 🐺 OMEGA — твоя игра, твои правила");setTimeout(function(){p.classList.remove("howl")},1500)};
$$(".ic").forEach(function(b){b.addEventListener("pointerdown",click)});
