/* Oberfläche der Anleitung: Übersicht, Kapitel, Spieler. Der Ton (ton/NN.mp3) gibt die Zeit vor. */
(function(){
var K=window.KAPITEL,main=document.getElementById('main'),menu=document.getElementById('menu'),bg=document.getElementById('burger');
var akt=null,folge=false;
var e=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');};
menu.innerHTML='<a href="#start"><b>⌂</b>Übersicht</a>'+K.map(function(k){return '<a href="#'+k.nr+'"><b>'+(+k.nr)+'</b>'+e(k.titel)+'</a>';}).join('');
function zu(){menu.classList.remove('auf');bg.setAttribute('aria-expanded','false');}
bg.onclick=function(x){x.stopPropagation();bg.setAttribute('aria-expanded',menu.classList.toggle('auf'));};
document.addEventListener('click',function(x){if(!menu.contains(x.target))zu();});
document.addEventListener('keydown',function(x){if(x.key=='Escape')zu();});
function start(){
 main.innerHTML='<section class="karte"><h2>Selbstreguliertes Lernen im Kursnotizbuch umsetzen</h2><p class="intro">Acht kurze Kapitel zeigen Klick für Klick, wie du Lernplan, Strategien, Hilfen und Feedback einrichtest. Jedes Kapitel läuft von selbst ab. Du kannst jederzeit anhalten oder einen Schritt anklicken.</p><a class="kn haupt" id="alle" href="#01">▶&nbsp; Alle Kapitel nacheinander ansehen</a></section><ul class="liste">'+K.map(function(k){return '<li><a href="#'+k.nr+'"><img src="'+('filme/bilder/'+k.nr+'.jpg')+'" alt="" loading="lazy"><b>'+(+k.nr)+'. '+e(k.titel)+'</b><span>'+e(k.kurz)+'</span></a></li>';}).join('')+'</ul><section class="karte" style="margin-top:18px"><h3>Die Symbole</h3><p>Sie stehen im Notizbuch und in den Filmen für dieselben Schritte.</p><div class="symb">'+[['ziel','Ziel setzen'],['strategie','Lernstrategie anwenden'],['pruefen','Überprüfen'],['reagieren','Reagieren'],['motivation','Motivation steuern'],['emotion','Emotionen steuern']].map(function(s){return '<div><span>'+window.SYM[s[0]]+'</span>'+s[1]+'</div>';}).join('')+'</div></section><section class="karte"><h3>Das Beispielnotizbuch</h3><p>Alle Vorlagen findest du ausgefüllt und leer im OneNote-Notizbuch „SRL-Beispiel“. Jedes Kapitel nennt die passende Seite.</p></section>';
 document.getElementById('alle').onclick=function(){folge=true;};
}
function mm(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function kapitel(k,auto){
 var i=K.indexOf(k),vor=K[i-1],nach=K[i+1];
 main.innerHTML='<h2>'+(+k.nr)+'. '+e(k.titel)+'</h2><p class="intro">'+e(k.kurz)+'</p><section class="spieler" aria-label="Automatische Anleitung"><div class="leinwand"><div class="buehne" aria-hidden="true"></div><button class="gross" aria-label="Abspielen">▶</button></div><div class="steuer"><button class="haupt" data-a="play">Abspielen</button><button data-a="zur" aria-label="Schritt zurück">◀ Schritt</button><button data-a="vor" aria-label="Schritt vor">Schritt ▶</button><input type="range" min="0" max="1000" value="0" aria-label="Position"><time></time><label><input type="checkbox" class="folge"> weiter zum nächsten Kapitel</label><a class="kn" style="background:#33415f;color:#fff" href="filme/'+k.nr+'.mp4">Als Film</a></div></section>'+
 '<div class="zwei"><section class="karte"><h3>Schritte</h3><ol class="schritte">'+k.schritte.map(function(s,j){return '<li><button data-s="'+j+'"><i>'+(j+1)+'</i><span>'+e(s.s.replace('S-R-L','SRL'))+'</span></button></li>';}).join('')+'</ol></section><div><section class="karte"><h3>Warum das hilft</h3><p>'+e(k.warum)+'</p><div class="tippb"><h3>Darauf achten</h3>'+e(k.achtung)+'</div></section><section class="karte"><h3>Im Notizbuch „SRL-Beispiel“</h3><p style="margin:0">Seite: <b>'+e(k.beispiel)+'</b></p></section></div></div><div class="weiter">'+(vor?'<a class="kn" href="#'+vor.nr+'">◀ '+e(vor.titel)+'</a>':'<a class="kn" href="#start">◀ Übersicht</a>')+(nach?'<a class="kn haupt" href="#'+nach.nr+'">'+e(nach.titel)+' ▶</a>':'<a class="kn haupt" href="#start">Zur Übersicht</a>')+'</div>';
 var lw=main.querySelector('.leinwand'),bu=main.querySelector('.buehne'),gr=main.querySelector('.gross'),pl=main.querySelector('[data-a=play]'),rg=main.querySelector('input[type=range]'),ti=main.querySelector('time'),fo=main.querySelector('.folge'),li=main.querySelectorAll('.schritte li');
 fo.checked=folge;fo.onchange=function(){folge=fo.checked;};
 var Z=window.ZEITEN[k.nr],ton=Z?new Audio('ton/'+k.nr+'.mp3'):null,t=0,an=false,letzte=0,raf=0,B,tot=false,ix=-1;
 function mass(){var i=bu.querySelector('.b-in');if(i)i.style.transform='scale('+lw.clientWidth/1280+')';}
 function bild(){B.zeige(t);var j=B.index(t);if(j!=ix){ix=j;li.forEach(function(x,n){x.className=n==j?'an':'';});}rg.value=Math.round(1000*t/B.dauer);ti.textContent=mm(t)+' / '+mm(B.dauer);}
 function knopf(){pl.textContent=an?'Pause':'Abspielen';gr.style.display=an?'none':'';}
 function halt(){an=false;cancelAnimationFrame(raf);if(ton)ton.pause();knopf();}
 function lauf(z){if(!an||tot)return;if(ton&&!ton.error){t=ton.currentTime;}else t+=Math.min(.1,(z-letzte)/1000);letzte=z;if(t>=B.dauer-.05||(ton&&ton.ended)){t=B.dauer;bild();halt();t=0;if(folge&&nach)location.hash=nach.nr;return;}bild();raf=requestAnimationFrame(lauf);}
 function los(){if(an)return;an=true;knopf();var w=function(){letzte=performance.now();raf=requestAnimationFrame(lauf);};if(ton&&!ton.error){ton.currentTime=t;var p=ton.play();if(p&&p.then)p.then(w,function(){halt();});else w();}else w();}
 function geh(x){t=Math.max(0,Math.min(B.dauer-.05,x));if(ton)ton.currentTime=t;bild();}
 (document.fonts&&document.fonts.load?Promise.all([document.fonts.load('16px Inter'),document.fonts.load('600 16px Inter'),document.fonts.load('700 16px Inter')]):Promise.resolve()).then(function(){
  if(tot)return;B=new Buehne(bu,k,Z);mass();bild();
  // erste Ansicht: erste Szene fertig eingeblendet
  if(!auto){B.zeige(.5);}
  pl.onclick=gr.onclick=function(){an?halt():los();};lw.onclick=function(x){if(x.target!=gr&&an)halt();};
  main.querySelector('[data-a=zur]').onclick=function(){var j=B.index(t);geh(B.start[t-B.start[j]>1.2?j:Math.max(0,j-1)]+.01);};
  main.querySelector('[data-a=vor]').onclick=function(){geh(B.start[Math.min(B.S.length-1,B.index(t)+1)]+.01);};
  rg.oninput=function(){geh(rg.value/1000*B.dauer);};
  main.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){geh(B.start[+b.dataset.s]+.01);los();lw.scrollIntoView({block:'nearest',behavior:'smooth'});};});
  knopf();if(auto)los();});
 window.addEventListener('resize',mass);
 akt={ende:function(){tot=true;halt();window.removeEventListener('resize',mass);}};
}
function weg(){var h=location.hash.slice(1),k=K.filter(function(x){return x.nr==h;})[0];if(akt){akt.ende();akt=null;}zu();window.scrollTo(0,0);
 menu.querySelectorAll('a').forEach(function(a){a.className=a.getAttribute('href')=='#'+(k?h:'start')?'an':'';});
 document.title=(k?k.titel+' – ':'')+'SRL mit OneNote und Teams';if(k)kapitel(k,erst!==1);else start();erst=0;}
var erst=1;window.addEventListener('hashchange',weg);weg();
})();
