#!/usr/bin/env python3
"""Baut Ton, Zeiten und Filme aus denselben Szenen wie die HTML-Anleitung.

  python3 tools/film.py ton  ORDNER_MIT_MP3   -> ton/NN.mp3 und assets/js/zeiten.js
  python3 tools/film.py bild [NN ...]         -> filme/NN.mp4, filme/stumm/NN.mp4, filme/bilder/NN.jpg

Braucht: ffmpeg, Node, Python-Paket playwright mit Chrome."""
import glob, hashlib, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(W)
FPS = 30
def lauf(*a): return subprocess.run(a, check=True, capture_output=True, text=True).stdout
def kapitel():
    return json.loads(lauf('node', '-e', "global.window={};require('./assets/js/kapitel.js');console.log(JSON.stringify(window.KAPITEL))"))
def laenge(f): return float(lauf('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f))
STILLE = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
def ton(quelle):
    zeiten = {}; os.makedirs('ton', exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        for k in kapitel():
            z = []; clips = []
            for i, s in enumerate(k['schritte'], 1):
                h = hashlib.md5(s['s'].encode()).hexdigest()[:8]
                f = f"{quelle}/katja_srl_{k['nr']}_{i:02d}_{h}.mp3"
                if not os.path.exists(f): sys.exit('fehlt: ' + f)
                w = f'{t}/{k["nr"]}_{i}.wav'
                lauf('ffmpeg', '-v', 'error', '-y', '-i', f, '-af', STILLE, '-ar', '24000', '-ac', '1', w)
                clips.append(w); z.append(round(laenge(w), 3))
            zeiten[k['nr']] = z
            # gleicher Zeitplan wie in assets/js/buehne.js
            pos = 0; ein = []; fil = []
            for i, (s, a, w) in enumerate(zip(k['schritte'], z, clips)):
                ein += ['-i', w]; ms = int((pos + .15) * 1000); fil.append(f'[{i}]adelay={ms}[a{i}]')
                pos += a + {'titel': .9, 'fazit': 1.8}.get(s['art'], .65)
            n = len(clips)
            fil.append(''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad,atrim=0:{pos:.3f},loudnorm=I=-17:TP=-1.5[o]')
            lauf('ffmpeg', '-v', 'error', '-y', *ein, '-filter_complex', ';'.join(fil), '-map', '[o]', '-ar', '44100', '-ac', '1', '-b:a', '96k', f'ton/{k["nr"]}.mp3')
            print(k['nr'], round(pos, 1), 's')
    open('assets/js/zeiten.js', 'w').write('/* Satzlängen in Sekunden, erzeugt von tools/film.py */\nwindow.ZEITEN=' + json.dumps(zeiten) + ';\n')
def ein_film(nr):
    from playwright.sync_api import sync_playwright
    os.makedirs('filme/stumm', exist_ok=True); os.makedirs('filme/bilder', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
        g = b.new_page(viewport={'width': 1280, 'height': 720})
        g.goto('file://' + W + '/tools/buehne.html')
        g.evaluate("Promise.all(['16px Inter','600 16px Inter','700 16px Inter'].map(f=>document.fonts.load(f)))")
        D = g.evaluate("nr=>{window.B=new Buehne(document.getElementById('b'),KAPITEL.find(k=>k.nr==nr),ZEITEN[nr]);return B.dauer}", nr)
        g.evaluate('B.zeige(1)'); g.wait_for_timeout(300)
        g.screenshot(path=f'filme/bilder/{nr}.jpg', type='jpeg', quality=80)
        stumm = f'filme/stumm/{nr}.mp4'
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', stumm], stdin=subprocess.PIPE)
        alt = None; bild = None; neu = 0
        for i in range(int(D * FPS)):
            s = g.evaluate('t=>B.zeige(t)', i / FPS)
            if s != alt: bild = g.screenshot(type='jpeg', quality=95); alt = s; neu += 1
            ff.stdin.write(bild)
        ff.stdin.close(); ff.wait(); b.close()
    lauf('ffmpeg', '-v', 'error', '-y', '-i', stumm, '-i', f'ton/{nr}.mp3', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '112k', '-ac', '1', '-movflags', '+faststart', f'filme/{nr}.mp4')
    print(nr, round(D, 1), 's,', neu, 'Bilder', flush=True)
if __name__ == '__main__':
    if sys.argv[1] == 'ton': ton(sys.argv[2].rstrip('/'))
    else:
        nrs = sys.argv[2:] or [k['nr'] for k in kapitel()]
        with ThreadPoolExecutor(2) as x: list(x.map(ein_film, nrs))
