/* Inhalte der Anleitung: Szenen, Sprechtexte, Untertitel und Hinweise.
   s = gesprochener Satz, u = Untertitel, b = Zeichen links, ui = Änderung am Bild vor dem Klick,
   z = Ziel des Mauszeigers, k = Änderung nach dem Klick, r = Rechtsklick, tipp = Text, der getippt wird. */
(function(){
var LIB=['_Inhaltsbibliothek',0,1],COL=['_Collaboration Space',0,0],LEH=['_Nur für Lehrer',0,0];
var MIA=['Mia Muster',0,0],BEN=['Ben Beispiel',0,0],LENA=['Lena Linde',0,0],EMRE=['Emre Eiche',0,0];
var auf=function(a){return [a[0],0,1];};
var KL=[MIA,BEN,LENA,EMRE];
var LIBAUF=[COL,LIB,['Lernplan',1],['Strategien',1],['Aufgaben und Hilfen',1],LEH].concat(KL);
var NB={app:'nb',team:'Informatik 9b',links:'Class Notebook',reg:'Start',nav:LIBAUF,ab:'Lernplan',seiten:[['Lernplan UV 9.4',0]],se:'Lernplan UV 9.4',body:'plan',menu:null,panel:null,meldung:null};
function nb(o){var r={};for(var a in NB)r[a]=NB[a];for(var b in o)r[b]=o[b];return r;}
var VERT=['An alle verteilen','Individuelle Verteilung','Gruppenverteilung'];
var STR=[['Strategien im Überblick',0],['Ziele setzen (SMART)',1],['Planen (ALPEN)',1],['Vorwissen ordnen',1],['Anhalten und prüfen',1],['Gezielt Hilfe holen',1]];

window.KAPITEL=[
{nr:'01',titel:'Die Grundidee',unter:'SRL mit OneNote und Teams',kurz:'Wer macht was? OneNote zeigt den Lernprozess, Teams gibt den Takt vor.',
 beispiel:'Willkommen im SRL-Beispiel',
 warum:'Selbstreguliertes Lernen heißt nicht, Lernende allein arbeiten zu lassen. Sie lernen Schritt für Schritt, Ziele zu setzen, Strategien zu wählen, ihren Weg zu prüfen und nachzusteuern. Dafür brauchen sie einen festen Ort und einen verlässlichen Takt.',
 achtung:'Führen Sie nicht alles auf einmal ein. Beginnen Sie mit dem Lernplan und einer einzigen Reihe.',
 schritte:[
 {art:'titel',s:'Selbstreguliertes Lernen mit OneNote und Teams. In diesem Film sehen Sie die Grundidee.'},
 {art:'paar',s:'OneNote zeigt den Lernprozess. Teams gibt den Takt vor.',u:'OneNote zeigt den Prozess, Teams den Takt.',b:'i',teil:2},
 {art:'phasen',an:1,s:'Am Anfang setzen sich die Lernenden ein Ziel. Das steht im Lernplan in OneNote.',u:'Ziel setzen: im Lernplan',b:1},
 {art:'phasen',an:2,s:'Dann wählen sie eine Strategie. Passende Karten finden sie in der Inhaltsbibliothek.',u:'Strategie wählen: in der Inhaltsbibliothek',b:2},
 {art:'phasen',an:3,s:'Während der Arbeit halten sie kurz an und prüfen: Komme ich voran?',u:'Überprüfen: Komme ich voran?',b:3},
 {art:'phasen',an:4,s:'Am Ende reagieren sie: Was hat geklappt, und was ändere ich beim nächsten Mal?',u:'Reagieren: Was ändere ich?',b:4},
 {art:'gegen',teil:1,s:'Wichtig ist: Selbstreguliert heißt nicht allein gelassen.',u:'Selbstreguliert heißt nicht allein gelassen.',b:'i'},
 {art:'gegen',teil:2,s:'Sie machen Strategien vor, geben Rückmeldung und bauen die Hilfen langsam ab.',u:'Vormachen, rückmelden, Hilfen langsam abbauen',b:'ok'},
 {art:'fazit',s:'In den nächsten Filmen bauen Sie das Schritt für Schritt in Ihrem Kursnotizbuch auf.',punkte:[['OneNote','zeigt den Lernprozess'],['Teams','gibt den Takt vor'],['Sie','machen vor und bauen Hilfen ab']],tipp:'Tipp: Starten Sie mit einer Reihe und dem Lernplan.'}]},

{nr:'02',titel:'Den Lernplan verteilen',unter:'Eine Vorlage, eine Kopie für alle',kurz:'Aus der Inhaltsbibliothek an die ganze Klasse.',
 beispiel:'Lernplan UV 9.4 (Vorlage)',
 warum:'Im Lernplan stehen Ziel, Strategien, Lernzeit und Hilfen auf einer Seite. Jede Zeile nennt eine fachliche Strategie. So sprechen Sie über den Lernweg und nicht nur über erledigte Aufgaben.',
 achtung:'Verteilen Sie erst, wenn die Seite fertig ist. Spätere Änderungen an der Vorlage kommen in den verteilten Kopien nicht an. Stellen Sie den Lernplan nicht als Teams-Aufgabe: Nach dem Abgeben ist die Seite für Lernende gesperrt.',
 schritte:[
 {art:'titel',s:'So verteilen Sie einen Lernplan an Ihre Klasse.'},
 {art:'ui',ui:nb({links:'',app:'kanal'}),z:'links:Class Notebook',s:'Öffnen Sie in Teams Ihr Kursteam und klicken Sie auf Class Notebook.',u:'Klicken Sie im Kursteam auf „Class Notebook“.',b:1,k:nb({nav:[COL,['_Inhaltsbibliothek',0,0],LEH].concat(KL),ab:'',seiten:[],se:'',body:'leer'})},
 {art:'ui',z:'nav:_Inhaltsbibliothek',s:'Klappen Sie die Inhaltsbibliothek auf. Hier dürfen nur Sie schreiben.',u:'Klappen Sie die „_Inhaltsbibliothek“ auf.',b:2,k:{nav:LIBAUF}},
 {art:'ui',z:'nav:Lernplan',s:'Öffnen Sie die Seite mit Ihrem Lernplan.',u:'Öffnen Sie Ihren Lernplan.',b:3,k:{ab:'Lernplan',seiten:[['Lernplan UV 9.4',0]],se:'Lernplan UV 9.4',body:'plan'}},
 {art:'ui',z:'x:ziel',s:'Oben tragen die Lernenden ihr eigenes Ziel ein.',u:'Oben steht das eigene Ziel.',b:'i'},
 {art:'ui',z:'x:strategie',s:'Darunter steht zu jeder Stunde eine fachliche Strategie und eine passende Hilfe.',u:'Zu jeder Stunde: Strategie und Hilfe',b:'i'},
 {art:'ui',z:'reg:Kursnotizbuch',s:'Klicken Sie oben auf Kursnotizbuch.',u:'Klicken Sie auf „Kursnotizbuch“.',b:4,k:{reg:'Kursnotizbuch'}},
 {art:'ui',z:'bef:Seite verteilen',s:'Wählen Sie Seite verteilen.',u:'Wählen Sie „Seite verteilen“.',b:5,k:{panel:{t:'Seite verteilen',h:'Abschnitt auswählen',w:['Handouts','Kursnotizen','Hausaufgaben'],an:-1,btn:'Verteilen'}}},
 {art:'ui',z:'p:0',s:'Wählen Sie den Abschnitt, in dem der Plan bei allen erscheinen soll.',u:'Wählen Sie den Zielabschnitt.',b:6,k:{panel:{t:'Seite verteilen',h:'Abschnitt auswählen',w:['Handouts','Kursnotizen','Hausaufgaben'],an:0,btn:'Verteilen'}}},
 {art:'ui',z:'btn',s:'Klicken Sie auf Verteilen. Jetzt hat jede Person ihre eigene Kopie.',u:'Klicken Sie auf „Verteilen“.',b:7,k:{panel:null,meldung:'Die Seite wurde verteilt.'}},
 {art:'fazit',s:'Verteilen Sie erst, wenn der Plan fertig ist. Spätere Änderungen kommen in den Kopien nicht mehr an.',punkte:[['Vorlage','in der _Inhaltsbibliothek'],['Verteilen','Kursnotizbuch → Seite verteilen'],['Ergebnis','eine eigene Kopie für alle']],tipp:'Tipp: Den Lernplan nicht benoten. Sagen Sie das auch.'}]},

{nr:'03',titel:'Die Strategie-Bibliothek',unter:'Die passende Karte zum Problem',kurz:'Strategiekarten sammeln und im Lernplan verlinken.',
 beispiel:'Strategien im Überblick',
 warum:'Lernende suchen Hilfe nach ihrem Problem, nicht nach dem Fachbegriff. Eine Übersicht mit den Fragen „Ich stecke fest“ oder „Ich komme nicht in Gang“ führt schnell zur richtigen Karte. Die Reihenfolge folgt dem SRL-Plakat: Ziel setzen, Strategie anwenden, überprüfen, reagieren.',
 achtung:'Eine Karte ersetzt nicht das Vormachen. Zeigen Sie jede Strategie einmal laut denkend an einer Fachaufgabe, bevor Sie sie verlinken.',
 schritte:[
 {art:'titel',s:'So bauen Sie eine Bibliothek mit Lernstrategien auf.'},
 {art:'ui',ui:nb({}),z:'nav:Strategien',s:'Legen Sie in der Inhaltsbibliothek einen Abschnitt für Strategien an.',u:'Abschnitt „Strategien“ in der Inhaltsbibliothek',b:1,k:{ab:'Strategien',seiten:STR,se:'Strategien im Überblick',body:'strat'}},
 {art:'ui',z:'x:problem',s:'Die erste Seite ist die Übersicht. Sie ordnet die Karten nach Problemen.',u:'Die Übersicht ordnet nach Problemen.',b:'i'},
 {art:'ui',z:'se:Anhalten und prüfen',s:'Jede Strategie hat eine eigene kurze Seite.',u:'Jede Strategie hat eine eigene Seite.',b:2,k:{se:'Anhalten und prüfen',body:'karte'}},
 {art:'ui',z:'x:bsp',s:'Wichtig ist das Beispiel aus Ihrem Fach. Erst damit wird die Strategie greifbar.',u:'Immer mit einem Beispiel aus dem Fach',b:'i'},
 {art:'ui',r:1,z:'se:Anhalten und prüfen',s:'Klicken Sie mit der rechten Maustaste auf die Seite und kopieren Sie den Link.',u:'Rechtsklick auf die Seite: Link kopieren',b:3,k:{menu:{at:'se:Anhalten und prüfen',w:['Seite löschen','Link zur Seite kopieren','Unterseite erstellen'],an:1}}},
 {art:'ui',ui:{menu:null},z:'nav:Lernplan',s:'Gehen Sie zurück zum Lernplan.',u:'Zurück zum Lernplan',b:4,k:{ab:'Lernplan',seiten:[['Lernplan UV 9.4',0]],se:'Lernplan UV 9.4',body:'plan'}},
 {art:'ui',z:'x:strategie',s:'Fügen Sie den Link in der Spalte Strategie ein. Ein Fingertipp führt dann direkt zur Karte.',u:'Link in die Spalte „Strategie“ einfügen',b:5,k:{body:'planlink'}},
 {art:'fazit',s:'Machen Sie jede Strategie einmal im Unterricht vor, bevor die Lernenden sie allein nutzen.',punkte:[['Übersicht','nach Problemen geordnet'],['Karte','kurz und mit Fachbeispiel'],['Link','aus dem Lernplan zur Karte']],tipp:'Tipp: Mit drei Karten anfangen reicht.'}]},

{nr:'04',titel:'Gestufte Hilfen',unter:'So viel Hilfe wie nötig',kurz:'Tipps auf Unterseiten, vom Hinweis bis zum ersten Schritt.',
 beispiel:'Aufgabe: Geheimtext knacken',
 warum:'Wer sofort die Lösung sieht, denkt nicht mehr selbst. Gestufte Hilfen beginnen bei der Strategie und werden erst dann inhaltlich. Die Denkleistung bleibt bei den Lernenden.',
 achtung:'Das Notieren der Hilfe ist kein Minuspunkt. Es zeigt Ihnen, wo die ganze Klasse noch Unterstützung braucht.',
 schritte:[
 {art:'titel',s:'So bieten Sie gestufte Hilfen in OneNote an.'},
 {art:'ui',ui:nb({}),z:'nav:Aufgaben und Hilfen',s:'Öffnen Sie in der Inhaltsbibliothek den Abschnitt mit Ihren Aufgaben.',u:'Abschnitt mit den Aufgaben öffnen',b:1,k:{ab:'Aufgaben und Hilfen',seiten:[['Aufgabe: Geheimtext knacken',0]],se:'Aufgabe: Geheimtext knacken',body:'aufgabe'}},
 {art:'ui',z:'neu:seite',s:'Legen Sie für jeden Tipp eine neue Seite an.',u:'Klicken Sie auf „Seite hinzufügen“.',b:2,k:{seiten:[['Aufgabe: Geheimtext knacken',0],['Tipp 1: Welche Strategie?',0]],se:'Tipp 1: Welche Strategie?',body:'tipp1'}},
 {art:'ui',r:1,z:'se:Tipp 1: Welche Strategie?',s:'Klicken Sie mit rechts auf die Seite und machen Sie eine Unterseite daraus.',u:'Rechtsklick: Unterseite erstellen',b:3,k:{menu:{at:'se:Tipp 1: Welche Strategie?',w:['Seite löschen','Link zur Seite kopieren','Unterseite erstellen'],an:2}}},
 {art:'ui',ui:{menu:null,seiten:[['Aufgabe: Geheimtext knacken',0],['Tipp 1: Welche Strategie?',1]]},z:'x:tipp',s:'Der erste Tipp verrät nur, welche Strategie passt.',u:'Tipp 1: nur die Strategie',b:'i'},
 {art:'ui',ui:{seiten:[['Aufgabe: Geheimtext knacken',0],['Tipp 1: Welche Strategie?',1],['Tipp 2: So gehst du vor',1]],se:'Tipp 2: So gehst du vor',body:'tipp2'},z:'x:tipp',s:'Der zweite Tipp zeigt die Schritte.',u:'Tipp 2: die Schritte',b:'i'},
 {art:'ui',ui:{seiten:[['Aufgabe: Geheimtext knacken',0],['Tipp 1: Welche Strategie?',1],['Tipp 2: So gehst du vor',1],['Tipp 3: Der erste Schritt',1]],se:'Tipp 3: Der erste Schritt',body:'tipp3'},z:'x:tipp',s:'Erst der dritte Tipp hilft beim Inhalt.',u:'Tipp 3: ein Stück Inhalt',b:'i'},
 {art:'ui',z:'se:Aufgabe: Geheimtext knacken',s:'Unter der Aufgabe tragen die Lernenden ein, welche Hilfe sie gebraucht haben.',u:'Unter der Aufgabe: Welche Hilfe war nötig?',b:4,k:{se:'Aufgabe: Geheimtext knacken',body:'aufgabe'}},
 {art:'fazit',s:'So bleibt das Denken bei den Lernenden, und Sie sehen, wo es noch hakt.',punkte:[['Tipp 1','Strategie'],['Tipp 2','Vorgehen'],['Tipp 3','erster Schritt']],tipp:'Tipp: Hilfe nutzen ist erlaubt und wird nicht bewertet.'}]},

{nr:'05',titel:'Feedback, das genutzt wird',unter:'Rückmeldung mit Antwortfeld',kurz:'Arbeiten durchsehen, zurückmelden, Reaktion einfordern.',
 beispiel:'Geheimtext knacken – meine Arbeit',
 warum:'Feedback wirkt erst, wenn Lernende damit weiterarbeiten. Das Feld „Das ändere ich jetzt“ macht aus einer Rückmeldung einen nächsten Schritt.',
 achtung:'Kurz ist besser: eine Stärke, eine offene Stelle. Planen Sie fünf Minuten Unterrichtszeit für die Antwort ein.',
 schritte:[
 {art:'titel',s:'So geben Sie Feedback, mit dem weitergearbeitet wird.'},
 {art:'ui',ui:nb({}),z:'reg:Kursnotizbuch',s:'Klicken Sie im Kursnotizbuch oben auf Kursnotizbuch.',u:'Klicken Sie auf „Kursnotizbuch“.',b:1,k:{reg:'Kursnotizbuch'}},
 {art:'ui',z:'bef:Aufgaben der Schüler überprüfen',s:'Wählen Sie Aufgaben der Schüler überprüfen.',u:'„Aufgaben der Schüler überprüfen“',b:2,k:{panel:{t:'Aufgaben der Schüler überprüfen',h:'Abschnitt und Seite wählen',w:['Handouts: Geheimtext knacken','Handouts: Lernplan UV 9.4'],an:-1,btn:'Weiter'}}},
 {art:'ui',z:'p:0',s:'Wählen Sie den Abschnitt und die verteilte Seite.',u:'Abschnitt und Seite auswählen',b:3,k:{panel:{t:'Aufgaben der Schüler überprüfen',h:'Abschnitt und Seite wählen',w:['Handouts: Geheimtext knacken','Handouts: Lernplan UV 9.4'],an:0,btn:'Weiter'}}},
 {art:'ui',z:'btn',s:'Klicken Sie auf Weiter. Sie bekommen eine Liste mit allen Namen.',u:'Klicken Sie auf „Weiter“.',b:4,k:{panel:{t:'Aufgaben der Schüler überprüfen',h:'Geheimtext knacken',w:['Ben Beispiel','Emre Eiche','Lena Linde','Mia Muster'],an:-1}}},
 {art:'ui',z:'p:3',s:'Ein Klick auf einen Namen öffnet die Arbeit. So müssen Sie nicht im Notizbuch suchen.',u:'Ein Klick auf den Namen öffnet die Arbeit.',b:5,k:{nav:[COL,['_Inhaltsbibliothek',0,0],LEH,auf(MIA),['Handouts',1],['Kursnotizen',1],BEN,LENA,EMRE],ab:'Handouts',seiten:[['Lernplan UV 9.4',0],['Geheimtext knacken',0]],se:'Geheimtext knacken',body:'arbeit0',panel:{t:'Aufgaben der Schüler überprüfen',h:'Geheimtext knacken',w:['Ben Beispiel','Emre Eiche','Lena Linde','Mia Muster'],an:3}}},
 {art:'ui',ui:{panel:null},z:'x:feedback',s:'Schreiben Sie eine Stärke und eine offene Stelle dazu.',u:'Eine Stärke, eine offene Stelle',b:6,tipp:'Gut an kurzen Wörtern geprüft. Offen: Warum führt dein Satz in die Irre?'},
 {art:'ui',ui:{body:'arbeit1'},z:'x:antwort',s:'Darunter steht das Feld: Das ändere ich jetzt. Hier antworten die Lernenden.',u:'Das Feld „Das ändere ich jetzt“',b:7,tipp:'Ich ergänze die Begründung mit der Häufigkeit von A.'},
 {art:'fazit',s:'Planen Sie für diese Antwort fünf Minuten Unterrichtszeit ein. Erst dann wirkt das Feedback.',punkte:[['Finden','Aufgaben der Schüler überprüfen'],['Schreiben','eine Stärke, eine offene Stelle'],['Antworten','„Das ändere ich jetzt“']],tipp:'Tipp: Feedback geht auch mit Stift oder als Audio.'}]},

{nr:'06',titel:'Peer-Feedback in festen Paaren',unter:'Der Platz zur Zusammenarbeit',kurz:'Mit einem Partnerbogen und klaren Kriterien.',
 beispiel:'Partnerbogen (Vorlage)',
 warum:'Wer eine fremde Arbeit nach Kriterien prüft, versteht die Kriterien auch für die eigene. Feste Paare geben Sicherheit und sparen Zeit.',
 achtung:'Der Platz zur Zusammenarbeit ist für alle im Kurs sichtbar und änderbar. Persönliche Ziele und der Lernplan gehören dort nicht hin.',
 schritte:[
 {art:'titel',s:'So organisieren Sie Peer-Feedback in festen Paaren.'},
 {art:'ui',ui:nb({nav:[['_Collaboration Space',0,0],['_Inhaltsbibliothek',0,0],LEH].concat(KL),ab:'',seiten:[],se:'',body:'leer'}),z:'nav:_Collaboration Space',s:'Öffnen Sie den Platz zur Zusammenarbeit. In manchen Notizbüchern heißt er Collaboration Space.',u:'„Platz zur Zusammenarbeit“ öffnen',b:1,k:{nav:[['_Collaboration Space',0,1],['Peer-Feedback',1],['_Inhaltsbibliothek',0,0],LEH].concat(KL)}},
 {art:'ui',z:'nav:Peer-Feedback',s:'Legen Sie dort einen Abschnitt für das Peer-Feedback an.',u:'Abschnitt „Peer-Feedback“ anlegen',b:2,k:{ab:'Peer-Feedback',seiten:[['Paar A',0],['Paar B',0]],se:'Paar A',body:'partner0'}},
 {art:'ui',z:'se:Paar A',s:'Jedes Paar bekommt eine eigene Seite mit dem Partnerbogen.',u:'Eine Seite für jedes Paar',b:3},
 {art:'ui',z:'x:krit',s:'Im Bogen stehen wenige klare Kriterien.',u:'Wenige klare Kriterien',b:'i'},
 {art:'ui',z:'x:beleg',s:'Zu jedem Kriterium gehört ein Beleg oder ein Tipp. Ein Häkchen allein hilft nicht weiter.',u:'Immer mit Beleg oder Tipp',b:4,k:{body:'partner1'}},
 {art:'ui',z:'x:antwort',s:'Auch hier gibt es am Ende das Feld: Das ändere ich jetzt.',u:'Am Ende: „Das ändere ich jetzt“',b:5},
 {art:'fazit',s:'Beachten Sie: Auf diesem Platz können alle im Kurs mitlesen und schreiben.',punkte:[['Ort','Platz zur Zusammenarbeit'],['Seite','eine pro Paar'],['Bogen','Kriterium, Beleg, nächster Schritt']],tipp:'Tipp: Persönliche Ziele gehören nicht hierher.'}]},

{nr:'07',titel:'Der SRL-Pass',unter:'Strategien über Fächer und Jahre',kurz:'Eine Seite pro Person, die mitwächst.',
 beispiel:'Mein SRL-Pass',
 warum:'Eine Strategie wirkt erst dann allgemein nützlich, wenn sie in mehreren Fächern unter demselben Namen auftaucht. Der Pass zeigt der nächsten Lehrkraft, worauf sie aufbauen kann.',
 achtung:'Kursnotizbücher gehören zu einem Fach und einem Schuljahr. Klären Sie im Jahrgangsteam, wo der Pass liegt und wer ihn am Jahresende weitergibt.',
 schritte:[
 {art:'titel',s:'So begleitet ein S-R-L-Pass Ihre Klasse über mehrere Jahre.'},
 {art:'ui',ui:nb({team:'Klasse 9b',nav:[COL,LIB,['SRL-Pass',1],LEH].concat(KL),ab:'',seiten:[],se:'',body:'leer'}),z:'team',s:'Der Pass gehört nicht in ein einzelnes Fach. Nutzen Sie das Notizbuch des Klassenteams.',u:'Am besten im Notizbuch des Klassenteams',b:1},
 {art:'ui',z:'nav:SRL-Pass',s:'Legen Sie die Vorlage in die Inhaltsbibliothek.',u:'Vorlage in die Inhaltsbibliothek legen',b:2,k:{ab:'SRL-Pass',seiten:[['Mein SRL-Pass',0]],se:'Mein SRL-Pass',body:'pass0'}},
 {art:'ui',ui:{reg:'Kursnotizbuch'},z:'bef:Seite verteilen',s:'Verteilen Sie die Seite einmal an alle, genau wie den Lernplan.',u:'Einmal verteilen, wie beim Lernplan',b:3,k:{meldung:'Die Seite wurde verteilt.'}},
 {art:'ui',ui:{meldung:null,nav:[COL,['_Inhaltsbibliothek',0,0],LEH,auf(MIA),['Handouts',1],BEN,LENA,EMRE],ab:'Handouts',body:'pass1'},z:'x:zeile',s:'Nach jeder neuen Strategie kommt eine Zeile dazu: Fach, Strategie und wofür sie hilft.',u:'Pro Strategie eine Zeile',b:4},
 {art:'ui',ui:{body:'pass2'},z:'x:neu',s:'Taucht eine Strategie in einem zweiten Fach auf, wird sie dort ergänzt.',u:'Gleicher Name in jedem Fach',b:'i'},
 {art:'fazit',s:'Sprechen Sie im Jahrgangsteam ab, welche Strategie in welchem Fach eingeführt wird.',punkte:[['Ort','Notizbuch des Klassenteams'],['Eintrag','Fach, Strategie, Nutzen'],['Absprache','gleiche Namen in allen Fächern']],tipp:'Tipp: Zweimal im Halbjahr fünf Minuten einplanen.'}]},

{nr:'08',titel:'Das Produkt in Teams abgeben',unter:'Aufgabe mit Kriterienraster',kurz:'Teams für das Ergebnis, OneNote für den Weg.',
 beispiel:'Teams: Aufgabe und Kriterienraster',
 warum:'Ein klarer Termin und offene Kriterien helfen bei der Planung. Wer das Raster vorher sieht, kann sich vor dem Abgeben selbst prüfen.',
 achtung:'Eine angehängte OneNote-Seite wird nach dem Abgeben für die Lernenden schreibgeschützt. Hängen Sie deshalb nur das Produkt an, nicht den Lernplan.',
 schritte:[
 {art:'titel',s:'So geben Lernende ihr fertiges Produkt in Teams ab.'},
 {art:'ui',ui:nb({app:'kanal',links:''}),z:'links:Aufgaben',s:'Klicken Sie im Kursteam auf Aufgaben.',u:'Klicken Sie im Kursteam auf „Aufgaben“.',b:1,k:{app:'auf',links:'Aufgaben',form:null}},
 {art:'ui',z:'erstellen',s:'Klicken Sie auf Erstellen und dann auf Neue Aufgabe.',u:'„Erstellen“, dann „Neue Aufgabe“',b:2,k:{form:{}}},
 {art:'ui',z:'f:titel',s:'Geben Sie der Aufgabe einen klaren Titel.',u:'Titel eingeben',b:3,tipp:'Urteil: Generalschlüssel für Behörden?'},
 {art:'ui',ui:{form:{titel:'Urteil: Generalschlüssel für Behörden?'}},z:'f:text',s:'Schreiben Sie dazu, dass vor dem Abgeben eine Selbstprüfung erwartet wird.',u:'Anweisungen mit Selbstprüfung',b:4,tipp:'Prüfe dein Urteil vor dem Abgeben mit dem Raster.'},
 {art:'ui',ui:{form:{titel:'Urteil: Generalschlüssel für Behörden?',text:'Prüfe dein Urteil vor dem Abgeben mit dem Raster.'}},z:'f:rubrik',s:'Fügen Sie eine Rubrik hinzu. So heißt das Kriterienraster in Teams.',u:'Rubrik hinzufügen (Kriterienraster)',b:5,k:{form:{titel:'Urteil: Generalschlüssel für Behörden?',text:'Prüfe dein Urteil vor dem Abgeben mit dem Raster.',rubrik:1}}},
 {art:'ui',z:'f:datum',s:'Setzen Sie einen Termin. Er gibt der ganzen Reihe den Takt.',u:'Fälligkeitsdatum festlegen',b:6},
 {art:'ui',z:'f:zuweisen',s:'Klicken Sie auf Zuweisen. Die Lernenden sehen Aufgabe und Raster sofort.',u:'Klicken Sie auf „Zuweisen“.',b:7,k:{form:null,meldung:'Aufgabe zugewiesen.',liste:1}},
 {art:'fazit',s:'Hängen Sie den Lernplan nicht an. Er bleibt in OneNote, damit alle weiter daran arbeiten können.',punkte:[['Teams','Produkt, Termin, Kriterien'],['OneNote','Lernplan und Reflexion'],['Vorher','Selbstprüfung mit dem Raster']],tipp:'Tipp: Das Raster vorher gemeinsam an einem Beispiel ausprobieren.'}]}
];
})();
