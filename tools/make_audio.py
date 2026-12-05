"""Laver www/audio/<key>.mp3 for alle færøske tekster i www/content.js (springer eksisterende over)."""
import json, os, subprocess, sys, tempfile
import numpy as np, scipy.io.wavfile as wf
sys.path.insert(0, os.path.dirname(__file__))
from fo_audio import key, FaroeseTTS

root = os.path.join(os.path.dirname(__file__), '..')
outdir = os.path.join(root, 'www', 'audio')
os.makedirs(outdir, exist_ok=True)
texts = json.loads(subprocess.check_output(['node', os.path.join(root, 'tools', 'texts.js')]))
todo = [t for t in texts if not os.path.exists(os.path.join(outdir, key(t) + '.mp3'))]
print(f'{len(texts)} tekster, {len(todo)} nye')
if todo:
    tts = FaroeseTTS(rate=0.9)
    for i, t in enumerate(todo):
        w = tts.wave(t)
        w = w / max(1e-6, float(np.abs(w).max())) * 0.9
        pad = np.zeros(int(tts.sr * 0.12), dtype=np.float32)
        w = np.concatenate([pad, w.astype(np.float32), pad])
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f:
            wf.write(f.name, tts.sr, (w * 32767).astype(np.int16))
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f.name, '-ac', '1', '-b:a', '48k',
                            os.path.join(outdir, key(t) + '.mp3')], check=True)
            os.unlink(f.name)
        if i % 25 == 0:
            print(i, t)
present = sorted(f[:-4] for f in os.listdir(outdir) if f.endswith('.mp3'))
wanted = {key(t) for t in texts}
with open(os.path.join(outdir, 'index.json'), 'w') as f:
    json.dump([k for k in present if k in wanted], f)
print('index.json:', len([k for k in present if k in wanted]), 'lydfiler')
