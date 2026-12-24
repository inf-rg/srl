/* Zeichnet die Szenen. Dieselbe Bühne läuft in der HTML-Anleitung und erzeugt die Filmbilder.
   Alles hängt nur von der Zeit ab: buehne.zeige(t) liefert immer dasselbe Bild. */
(function(){
var e=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var sy=function(k,g){return '<span class="sy" style="width:'+g+'px;height:'+g+'px">'+window.SYM[k]+'</span>';};
var d=function(z){return ' data-z="'+e(z)+'"';};
var ik={
 waffel:'<svg viewBox="0 0 20 20" width="18">'+[3,10,17].map(function(y){return [3,10,17].map(function(x){return '<circle cx="'+x+'" cy="'+y+'" r="1.7" fill="#444"/>';}).join('');}).join('')+'</svg>',
 maus:'<svg viewBox="0 0 34 44" width="34"><path d="M3 2v33l8-7 6 14 7-3-6-13h11z" fill="#fff" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/></svg>',
 on:'<svg viewBox="0 0 34 34" width="100%"><rect width="34" height="34" rx="7" fill="#7719AA"/><path d="M10 25V9h3.6l7 10.6V9H24v16h-3.4L13.4 14.300V25z" fill="#fff"/></svg>',
 te:'<svg viewBox="0 0 34 34" width="100%"><rect width="34" height="34" rx="7" fill="#5059C9"/><path d="M9 10h16v3.400h-6.200V25h-3.600V13.400H9z" fill="#fff"/></svg>'};
function leiste(st){var a=['Aktivität','Chat','Teams','Aufgaben','Kalender'];
 return '<div class="b-rail">'+a.map(function(x,i){return '<div class="'+(i==2?'an':'')+'"><i></i>'+x+'</div>';}).join('')+'</div>';}
function links(st){var w=['Class Notebook','Kursarbeit','Aufgaben','Noten'];
 return '<div class="b-team"><div class="zur">‹ Alle Teams</div><div class="tn"'+d('team')+'><b>'+e(st.team.slice(0,1))+'</b><span>'+e(st.team)+'</span></div>'+w.map(function(x){return '<div class="l'+(st.links==x?' an':'')+'"'+d('links:'+x)+'>'+x+'</div>';}).join('')+'<hr><div class="kl">Hauptkanäle</div><div class="l k'+(st.app=='kanal'?' an':'')+'">Allgemein</div></div>';}
var B={
 leer:function(){return '<div class="leer">Wähle links einen Abschnitt.</div>';},
 plan:function(l){var z=[['4','Wie sicher ist Caesar?','Brute Force','Caesar-Scheibe'],['5','Häufigkeitsanalyse','Buchstaben zählen','Tipp 1, 2, 3'],['6','Strategien wählen','Strategien vergleichen','Übersicht']];
  return '<div class="kasten"'+d('x:ziel')+'>'+sy('ziel',38)+'<b>Mein Ziel:</b> <span class="lin"></span></div><table'+d('x:tab')+'><tr><th>Std.</th><th>Thema</th><th'+'>Strategie</th><th>Hilfen</th><th style="white-space:nowrap">✔ ~ ?</th></tr>'+z.map(function(r,i){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td'+(i==1?d('x:strategie'):'')+'>'+(l&&i==1?'<u>'+r[2]+'</u>':r[2])+'</td><td>'+(l?'<u>'+r[3]+'</u>':r[3])+'</td><td></td></tr>';}).join('')+'</table><div class="kasten gruen">'+sy('reagieren',38)+'<b>Das mache ich beim nächsten Mal anders:</b></div>';},
 planlink:function(){return B.plan(1);},
 strat:function(){var z=[['Ich weiß nicht, worauf ich hinarbeite.','Ziele setzen','ziel'],['Ich weiß nicht, was ich schon kann.','Vorwissen ordnen','strategie'],['Komme ich voran?','Anhalten und prüfen','pruefen'],['Ich bin fertig. Und jetzt?','Reflektieren','reagieren']];
  return '<table'+d('x:problem')+'><tr><th>Schritt</th><th>Mein Problem</th><th>Diese Karte hilft</th></tr>'+z.map(function(r){return '<tr><td style="padding:4px 8px;width:64px">'+sy(r[2],46)+'</td><td>'+r[0]+'</td><td><u>'+r[1]+'</u></td></tr>';}).join('')+'</table>';},
 karte:function(){return sy('pruefen',58)+'<ol><li>Arbeite etwa 20 Minuten.</li><li>Halte kurz an und lies dein Ziel.</li><li>Frage dich: Komme ich voran?</li><li>Wenn nein: Was ändere ich jetzt?</li></ol><div class="kasten"'+d('x:bsp')+'><b>Beispiel:</b> „Nach 20 Minuten habe ich erst zwei Buchstaben. Ich suche ab jetzt nach kurzen Wörtern.“</div>';},
 aufgabe:function(){return '<div class="kasten bl mono">DLY LPUL NLOLPTL UHJOYPJOA …</div><p>Knacke den Text. Notiere, wie du vorgehst.</p><div class="kasten"'+d('x:hilfe')+'><b>Diese Hilfe habe ich gebraucht:</b><br>keine / Tipp 1 / Tipp 2 / Tipp 3</div>';},
 tipp1:function(){return '<div class="kasten"'+d('x:tipp')+'>Im Deutschen kommen nicht alle Buchstaben gleich oft vor.</div>';},
 tipp2:function(){return '<div'+d('x:tipp')+'><ol><li>Zähle, wie oft jeder Buchstabe vorkommt.</li><li>Nimm an, der häufigste steht für E.</li><li>Berechne die Verschiebung.</li></ol></div>';},
 tipp3:function(){return '<div class="kasten"'+d('x:tipp')+'>Am häufigsten ist hier <b>L</b>. Wenn L für E steht: Um wie viele Stellen wurde verschoben?</div>';},
 arbeit:function(f,a){return '<p><b>Meine Lösung:</b> Am häufigsten ist L. L steht für E. Das sind 7 Stellen.</p><p><b>Mein Satz:</b> ANNA MAG BANANAS</p><div class="feld"'+d('x:feedback')+'><b>Rückmeldung</b><span class="tippfeld">'+e(f)+'</span></div><div class="feld gruen"'+d('x:antwort')+'><b>Das ändere ich jetzt</b><span class="tippfeld">'+e(a)+'</span></div>';},
 arbeit0:function(t){return B.arbeit(t,'');},
 arbeit1:function(t){return B.arbeit('Gut an kurzen Wörtern geprüft. Offen: Warum führt dein Satz in die Irre?',t);},
 partner:function(v){return '<table><tr><th'+d('x:krit')+'>Kriterium</th><th>erfüllt?</th><th'+d('x:beleg')+'>Beleg oder Tipp</th></tr>'+[['Verschiebung stimmt','ja','HALLO getestet: KDOOR'],['Randfälle X, Y, Z','nein','Nach 26 neu zählen.'],['Struktogramm verständlich','ja','Schleife gut beschriftet']].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+(v?r[1]:'')+'</td><td>'+(v?r[2]:'')+'</td></tr>';}).join('')+'</table><div class="feld gruen"'+d('x:antwort')+'><b>Das ändere ich jetzt</b><span class="tippfeld">'+(v?'Ich teste immer auch XYZ.':'')+'</span></div>';},
 partner0:function(){return B.partner(0);},partner1:function(){return B.partner(1);},
 pass:function(n){var z=[['6','Englisch','Vokabeln abrufen','vor jedem Test'],['7','Physik','Anhalten und prüfen','Messfehler merken'],['9','Informatik','Anhalten und prüfen','lange Aufgaben']];
  return '<table><tr><th>Klasse</th><th>Fach</th><th>Strategie</th><th>Dafür nutze ich sie</th></tr>'+[0,1,2].map(function(i){return i<n?'<tr'+(i==0?d('x:zeile'):i==2?d('x:neu'):'')+'>'+z[i].map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>':'<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>';}).join('')+'</table>';},
 pass0:function(){return B.pass(0);},pass1:function(){return B.pass(2);},pass2:function(){return B.pass(3);}
};
function notiz(st,tipp){
 var reg=['Datei','Start','Einfügen','Zeichnen','Ansicht','Kursnotizbuch'];
 var bef=st.reg=='Kursnotizbuch'?['Seite verteilen','Neuen Abschnitt verteilen','In Inhaltsbibliothek kopieren','Aufgaben der Schüler überprüfen']:null;
 var f=['#0f6cbd','#c4314b','#498205','#ca5010','#8764b8'];var ci=0;
 var nav=st.nav.map(function(n){var g=n.length==3;return '<div class="'+(g?'gruppe':'absch')+(st.ab==n[0]&&!g?' an':'')+'"'+d('nav:'+n[0])+'>'+(g?'<i>'+(n[2]?'⌄':'›')+'</i>':'<b style="background:'+f[ci++%5]+'"></b>')+e(n[0])+'</div>';}).join('');
 var s=st.seiten.map(function(p){return '<div class="se'+(st.se==p[0]?' an':'')+(p[1]?' u':'')+'"'+d('se:'+p[0])+'>'+e(p[0])+'</div>';}).join('');
 var p=st.panel;
 return '<div class="b-nb"><div class="kopf"><span class="ico">'+ik.on+'</span>'+e(st.team)+'-Notizbuch</div><div class="reg">'+reg.map(function(r){return '<span class="'+(r==st.reg?'an':'')+'"'+d('reg:'+r)+'>'+r+'</span>';}).join('')+'</div><div class="band">'+(bef?bef.map(function(b){return '<span'+d('bef:'+b)+'><i></i>'+b+'</span>';}).join(''):'<em>F</em><em><i style="font-style:italic">K</i></em><em><u>U</u></em><s></s><em>≡</em><em>☑</em><s></s><em style="color:#c4314b">A</em>')+'</div>'+
 '<div class="sp"><div class="sec"><div class="neu">+ Abschnitt hinzufügen</div>'+nav+'</div><div class="pag"><div class="neu"'+d('neu:seite')+'>+ Seite hinzufügen</div>'+s+'</div><div class="blatt">'+(st.se?'<h1>'+e(st.se)+'</h1>':'')+(B[st.body]||B.leer)(tipp||'')+'</div>'+
 (p?'<div class="panel"><h2>'+e(p.t)+'</h2><p>'+e(p.h)+'</p>'+p.w.map(function(x,i){return '<div class="w'+(i==p.an?' an':'')+'"'+d('p:'+i)+'><i></i>'+e(x)+'</div>';}).join('')+(p.btn?'<div class="btn'+(p.an<0?' aus':'')+'"'+d('btn')+'>'+p.btn+'</div>':'')+'</div>':'')+
 '</div></div>';}
function aufgaben(st,tipp,feld){
 var f=st.form,v=function(k,ph){var t=feld=='f:'+k&&tipp!=null?tipp:(f&&f[k])||'';return '<div class="ein"'+d('f:'+k)+'>'+(t?e(t):'<span>'+ph+'</span>')+'</div>';};
 if(!f)return '<div class="b-auf"><h1>Aufgaben</h1><div class="tabs"><b>Kommende</b><span>Bereit zum Benoten</span><span>Vergangen</span></div>'+(st.liste?'<div class="aufg"><b>Urteil: Generalschlüssel für Behörden?</b><span>Fällig am 22. Januar, 18:00 Uhr</span></div>':'<div class="leer">Noch keine Aufgaben</div>')+'<div class="erst"'+d('erstellen')+'>Erstellen</div></div>';
 return '<div class="b-auf"><div class="kz"><h1>Neue Aufgabe</h1><div class="btn"'+d('f:zuweisen')+'>Zuweisen</div></div><label>Titel</label>'+v('titel','Titel eingeben')+'<label>Anweisungen</label>'+v('text','Anweisungen eingeben')+'<div class="zw"><div><label>Rubrik</label><div class="ein"'+d('f:rubrik')+'>'+(f.rubrik?'▦ Kriterienraster: 3 Kriterien':'<span>▦ Rubrik hinzufügen</span>')+'</div></div><div><label>Fälligkeitsdatum</label><div class="ein"'+d('f:datum')+'>22. Januar, 18:00 Uhr</div></div></div></div>';}
function kanal(){return '<div class="b-auf"><h1>Allgemein</h1><div class="aufg"><b>Neue Reihe: Geheim ist geheim?</b><span>Zeitraum: 9 Stunden. Füllt bis Freitag Ziel und Ampel aus.</span></div></div>';}
function ui(st,tipp,ziel){return '<div class="b-ui">'+'<div class="b-top">'+ik.waffel+'<span class="ico">'+ik.te+'</span><div class="su">Suchen</div><u></u></div>'+leiste(st)+links(st)+(st.app=='nb'?notiz(st,tipp):st.app=='auf'?aufgaben(st,tipp,ziel):kanal())+(st.meldung?'<div class="mel">✔ '+e(st.meldung)+'</div>':'')+'</div>';}
var PH=[['Ziel setzen','im Lernplan','ziel'],['Strategie wählen','Karten in der Bibliothek','strategie'],['Überprüfen','Stopp-Punkte','pruefen'],['Reagieren','„Das ändere ich“','reagieren']];
var karte={
 titel:function(s,k){return '<div class="b-k"><div class="str"></div><div class="lo">'+ik.on+ik.te+'</div><h1>'+e(k.titel)+'</h1><p>'+e(k.unter)+'</p><img src="assets/logo.png" alt="Rhein-Gymnasium"><small>Video erstellt mit Hilfe von KI durch C. Reinhardt</small></div>';},
 paar:function(){return '<div class="b-p"><div class="on"><span>'+ik.on+'</span><h2>OneNote</h2><b>zeigt den Lernprozess</b><p>Lernplan, Strategien, Stopp-Punkte, Reflexion</p></div><div class="te"><span>'+ik.te+'</span><h2>Teams</h2><b>gibt den Takt vor</b><p>Start, Zwischenstand, Termin, Abgabe</p></div></div>';},
 phasen:function(s){return '<div class="b-ph"><h2>Der Weg vom SRL-Plakat</h2><div>'+PH.map(function(p,i){return '<div class="'+(i+1==s.an?'an':i+1<s.an?'war':'')+'"><i>'+(i+1)+'</i>'+sy(p[2],128)+'<b>'+p[0]+'</b><span>'+p[1]+'</span></div>';}).join('<em>→</em>')+'</div></div>';},
 gegen:function(s){return '<div class="b-g"><div class="no"><h2>So nicht</h2><p>„Hier sind die Aufgaben. Ihr macht das selbst.“</p></div><div class="ja" style="opacity:'+(s.teil>1?1:.12)+'"><h2>So ist es gut</h2><p>Strategie vormachen<br>Rückmeldung geben<br>Hilfen langsam abbauen</p></div></div>';},
 fazit:function(s){return '<div class="b-f"><div class="str"></div><h2>Das hast du gelernt</h2>'+s.punkte.map(function(p){return '<div class="zl"><b>'+e(p[0])+'</b><span>'+e(p[1])+'</span></div>';}).join('')+'<p>'+e(s.tipp)+'</p></div>';}
};
function misch(a,b){var r={},k;for(k in a)r[k]=a[k];for(k in b||{})r[k]=b[k];return r;}
var glatt=function(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};

function Buehne(el,kap,zeiten){
 this.el=el;this.kap=kap;this.S=kap.schritte;el.innerHTML='<div class="b-in"><div class="b-bild"></div><div class="b-rahmen"></div><div class="b-ring"></div><div class="b-menu"></div><div class="b-re">Rechtsklick</div><div class="b-maus">'+ik.maus+'</div><div class="b-ut"><i></i><span></span></div></div>';
 var q=function(c){return el.querySelector(c);};this.in_=q('.b-in');this.bild=q('.b-bild');this.ra=q('.b-rahmen');this.ri=q('.b-ring');this.me=q('.b-menu');this.re=q('.b-re');this.ma=q('.b-maus');this.ut=q('.b-ut');
 // Zeitplan: Satzlänge plus kurze Pause
 var t=0,self=this;this.start=[];this.d=[];
 this.S.forEach(function(s,i){var a=zeiten&&zeiten[i]?zeiten[i]:Math.max(2.4,s.s.length/14.5);var x=a+(s.art=='titel'?.9:s.art=='fazit'?1.8:.65);self.start.push(t);self.d.push(x);t+=x;});
 this.dauer=t;this.sig='';this.bau='';
 // Zustände vor und nach dem Klick
 var st={};this.Z=this.S.map(function(s){if(s.art!='ui')return null;st=misch(st,s.ui);var v=st;if(s.k)st=misch(st,s.k);return [v,st];});
 // Zeigerziele messen
 var pos=[760,330];this.P=this.S.map(function(s,i){if(s.art!='ui')return null;self.setze(i,0);var r=self.miss(s.z);if(!r)throw new Error('Ziel fehlt: '+kap.nr+'/'+(i+1)+' '+s.z);var von=pos,z=[r.x+Math.min(r.w*.55,150),r.y+Math.min(r.h*.6,r.h-8)];if(r.h>70)z=[r.x+r.w*.72,r.y+r.h*.62];pos=z;return {r:r,von:von,nach:z,klick:!!s.k||!!s.r};});
 this.bau='';
}
Buehne.prototype.miss=function(z){var n=this.bild.querySelector('[data-z="'+z.replace(/"/g,'\\"')+'"]');if(!n)return null;var a=this.in_.getBoundingClientRect(),b=n.getBoundingClientRect(),f=a.width/1280;return {x:(b.left-a.left)/f,y:(b.top-a.top)/f,w:b.width/f,h:b.height/f};};
Buehne.prototype.setze=function(i,n,tipp){var s=this.S[i],key=i+'/'+n+'/'+(tipp==null?'-':tipp);if(key==this.bau)return;this.bau=key;this.bild.innerHTML=s.art=='ui'?ui(this.Z[i][n],tipp,s.z):karte[s.art](s,this.kap);this.bild.className='b-bild'+(s.art=='titel'||s.art=='fazit'?' voll':'');};
Buehne.prototype.index=function(t){var i=this.S.length-1;while(i>0&&t<this.start[i])i--;return i;};
Buehne.prototype.zeige=function(t){
 t=Math.max(0,Math.min(this.dauer-.001,t));var i=this.index(t),s=this.S[i],l=t-this.start[i],D=this.d[i],p=this.P[i];
 var tk=Math.min(D*.55,2.3),nach=!!(s.k&&l>=tk),tipp=null;
 if(s.tipp){var c=Math.round(s.tipp.length*Math.max(0,Math.min(1,(l-.9)/(Math.max(1.200,D-1.7)))));tipp=s.tipp.slice(0,c);}
 var fr=s.art=='ui'?0:Math.max(0,1-l/.3);if(s.art==(this.S[i-1]||{}).art)fr=0;
 var mx=0,my=0,ro=0,rg=-1;
 if(p){var g=glatt((l-.1)/.85);mx=Math.round(p.von[0]+(p.nach[0]-p.von[0])*g);my=Math.round(p.von[1]+(p.nach[1]-p.von[1])*g);ro=Math.round(glatt((l-.7)/.25)*20)/20;if(p.klick&&l>=tk-.05&&l<tk+.35)rg=Math.round((l-tk+.05)/.4*12)/12;}
 var sig=[i,nach,tipp,Math.round(fr*20),mx,my,ro,rg].join('|');if(sig==this.sig)return sig;this.sig=sig;
 this.setze(i,nach?1:0,tipp);
 this.bild.style.opacity=1-fr;
 var r=p&&p.r;if(p&&nach){var m=this.miss(s.z);r=m&&l<tk+1.4||(m&&/^(x|p|nav|se|team)/.test(s.z))?m:null;}
 this.ra.style.cssText=r?'opacity:'+ro+';left:'+(r.x-5)+'px;top:'+(r.y-5)+'px;width:'+(r.w+10)+'px;height:'+(r.h+10)+'px':'opacity:0';
 this.ma.style.cssText=p?'left:'+mx+'px;top:'+my+'px':'display:none';
 this.ri.style.cssText=rg>=0?'left:'+mx+'px;top:'+my+'px;opacity:'+(1-rg)+';transform:translate(-50%,-50%) scale('+(.4+rg)+')':'opacity:0';
 this.re.style.cssText=s.r&&l>.9?'left:'+(mx+38)+'px;top:'+(my-34)+'px':'display:none';
 var me=p&&this.Z[i][nach?1:0].menu;
 if(me){var a=this.miss(me.at);this.me.innerHTML=me.w.map(function(w,j){return '<div class="'+(j==me.an?'an':'')+'">'+e(w)+'</div>';}).join('');this.me.style.cssText='left:'+(a.x+60)+'px;top:'+(a.y+a.h+4)+'px';this.ra.style.opacity=0;this.re.style.display='none';this.ma.style.left=(a.x+150)+'px';this.ma.style.top=(a.y+a.h+4+me.an*40+26)+'px';}else this.me.style.cssText='display:none';
 var voll=s.art=='titel'||s.art=='fazit';this.ut.style.display=voll?'none':'';
 if(!voll){var b=this.ut.firstChild;b.textContent=s.b=='ok'?'✔':s.b;b.className=typeof s.b=='number'?'n':'';this.ut.lastChild.textContent=s.u;}
 return sig;};
window.Buehne=Buehne;
})();
