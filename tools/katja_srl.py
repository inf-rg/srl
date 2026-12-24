# Vertont die Sprechtexte aus lines_srl.json mit der Stimme Katja (edge-tts).
# Vorhandene Dateien werden uebersprungen. Nach einer Textaenderung einfach neu starten.
import asyncio, hashlib, json, os
import edge_tts
HIER = os.path.dirname(os.path.abspath(__file__))
STIMME = "de-DE-KatjaNeural"
async def eine(z):
    h = hashlib.md5(z["text"].encode("utf-8")).hexdigest()[:8]
    ziel = os.path.join(HIER, "mp3", f"katja_srl_{z['kapitel']}_{z['nr']:02d}_{h}.mp3")
    if os.path.exists(ziel) and os.path.getsize(ziel) > 1000:
        print("vorhanden", os.path.basename(ziel)); return True
    for v in range(3):
        try:
            await edge_tts.Communicate(z["text"], STIMME).save(ziel)
            if os.path.getsize(ziel) > 1000:
                print("ok", os.path.basename(ziel)); return True
        except Exception as e:
            print("Versuch", v + 1, "fehlgeschlagen:", e); await asyncio.sleep(2)
    return False
async def main():
    os.makedirs(os.path.join(HIER, "mp3"), exist_ok=True)
    zeilen = json.load(open(os.path.join(HIER, "lines_srl.json"), encoding="utf-8"))
    fehler = 0
    for z in zeilen:
        if not await eine(z): fehler += 1
    print("Saetze:", len(zeilen), "Fehler:", fehler)
asyncio.run(main())
