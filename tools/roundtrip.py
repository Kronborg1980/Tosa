"""Kvalitetstjek: lader talegenkendelsen lytte til de genererede lydfiler og måler hvor meget der genkendes."""
import json, os, random, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from fo_audio import key
root = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, os.path.join(root, 'space'))
import app as space
texts = json.loads(subprocess.check_output(['node', os.path.join(root, 'tools', 'texts.js')]))
random.seed(1); sample = random.sample(texts, 25)
m = space.load()
tot = 0
for t in sample:
    p = os.path.join(root, 'www', 'audio', key(t) + '.mp3')
    heard = space.transcribe(open(p, 'rb').read())
    s = space.similarity(t, heard)
    tot += s
    print(f'{s:4.0%}  {t!r:45} → {heard!r}')
print(f'Gennemsnit (lydfiler): {tot/len(sample):.0%}')
# stemme-serverens egen oplæsning (bruges til Sóljas svar)
for t in ['Hey! Eg eiti Sólja. Hvussu eitur tú?', 'Hvat gert tú í dag?', 'Tað er gott veður í dag.']:
    heard = space.transcribe(space.speak(t))
    print(f'server {space.similarity(t, heard):4.0%}  {t!r} → {heard!r}')
