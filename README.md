# SRL mit OneNote und Teams

Anleitung für Lehrkräfte des Rhein-Gymnasiums Köln: selbstreguliertes Lernen (SRL) im Kursnotizbuch umsetzen.

**Start:** `index.html`, online: <https://inf-rg.github.io/srl/>. Die Seite läuft im Browser am PC, iPad und Handy. Jedes Kapitel gibt es zweimal mit identischem Ton: als automatische HTML-Anleitung und als Film.

| Nr. | Kapitel | Seite im Notizbuch „SRL-Beispiel“ |
|---|---|---|
| 1 | Die Grundidee | Willkommen im SRL-Beispiel |
| 2 | Den Lernplan verteilen | Lernplan UV 9.4 (Vorlage) |
| 3 | Die Strategie-Bibliothek | Strategien im Überblick |
| 4 | Gestufte Hilfen | Aufgabe: Geheimtext knacken |
| 5 | Feedback, das genutzt wird | Geheimtext knacken – meine Arbeit |
| 6 | Peer-Feedback in festen Paaren | Partnerbogen (Vorlage) |
| 7 | Der SRL-Pass | Mein SRL-Pass |
| 8 | Das Produkt in Teams abgeben | Teams: Aufgabe und Kriterienraster |

## Aufbau

| Datei | Aufgabe |
|---|---|
| `assets/js/kapitel.js` | Szenen, Sprechtexte, Untertitel und Hinweise. **Hier Texte ändern.** |
| `assets/js/buehne.js` | zeichnet die Szenen, für Seite und Film gleich |
| `assets/js/seite.js` | Übersicht, Menü und Spieler |
| `assets/js/zeiten.js` | Satzlängen, automatisch erzeugt |
| `assets/srl/` | SRL-Symbole (Satz Mondrian); `assets/js/symbole.js` ist daraus erzeugt |
| `ton/` | eine Tonspur je Kapitel (Stimme: Katja) |
| `filme/` | Filme mit Ton, `filme/stumm/` ohne Ton |
| `tools/` | Skripte zum Vertonen, Bauen und Prüfen |

## Text ändern

1. Satz in `assets/js/kapitel.js` ändern.
2. Satz auch in `lines_srl.json` ändern und auf dem PC `Vertonung_starten.bat` ausführen. Es entsteht nur der neue Satz.
3. `python3 tools/film.py ton ORDNER_MIT_MP3` und danach `python3 tools/film.py bild 03` für das geänderte Kapitel.

## Stand der Klickwege (Dezember 2026)

Die Oberfläche ist vereinfacht nachgezeichnet.

- **An der echten Oberfläche geprüft** (OneNote in Teams, Testteam): „Class Notebook“, „Aufgaben“, „Noten“, die Bereiche des Kursnotizbuchs und das Menüband „Kursnotizbuch“ mit „Seite verteilen“, „Neuen Abschnitt verteilen“, „In Inhaltsbibliothek kopieren“ und „Aufgaben der Schüler überprüfen“.
- **Nach der Microsoft-Hilfe, nicht selbst geprüft:** die Dialoge nach „Seite verteilen“ und „Aufgaben der Schüler überprüfen“, die Einträge im Kontextmenü einer Seite (Link kopieren, Unterseite) und das Formular „Neue Aufgabe“.

## Lizenz

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de), Carsten Reinhardt. Mit Hilfe von KI erstellt. Die SRL-Symbole sind eigene Entwürfe von Carsten Reinhardt und stehen unter derselben Lizenz. Alle Namen in den Beispielen sind erfunden. Schriften Nunito und Inter: SIL Open Font License 1.1. Es besteht keine Verbindung zu Microsoft.
