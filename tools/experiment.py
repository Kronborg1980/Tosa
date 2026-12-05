"""Forsøg: hvilken TTS-indstilling giver de tydeligste enkeltord? Måles med færøsk talegenkendelse."""
import os, sys, io, struct, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'space'))
import app as space
from fo_audio import speakable
m = space.load(); torch = m['torch']; tok = m['tok']; model = m['tts']; sr = model.config.sampling_rate
print('Tegn i stemmens alfabet:', ''.join(sorted(tok.get_vocab().keys())))
words = ['pápi','tú','føroyskt','tríggir','gera','glaður','hús','mjólk','dagur','hvat','skip','fjall','barn','oyggj','nógv',
         'mamma','systir','kaffi','fiskur','kjøt','havn','bussur','vakur','kaldur','lundi']
def wav(a):
    a = a / max(1e-6, float(np.abs(a).max())) * 0.9
    pcm = (a * 32767).astype('<i2').tobytes()
    return b'RIFF' + struct.pack('<I', 36 + len(pcm)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, sr, sr * 2, 2, 16) + b'data' + struct.pack('<I', len(pcm)) + pcm
def synth(text, rate=0.9, ns=0.667, nsd=0.8):
    model.speaking_rate = rate; model.noise_scale = ns; model.noise_scale_duration = nsd
    torch.manual_seed(555)
    with torch.no_grad():
        return model(**tok(text, return_tensors='pt')).waveform[0].numpy()
pad = lambda a, s: np.concatenate([np.zeros(int(sr * s), np.float32), a, np.zeros(int(sr * s), np.float32)])
from fo_audio import FaroeseTTS
T = FaroeseTTS(rate=0.9, model=model, tok=tok)
phrases = ['Vit eru','Takk fyri','Góðan morgun','Eg havi tað gott','Hvussu eitur tú?','Tosar tú føroyskt?','Mær dámar fisk',
           'Hvar er vesið?','Klokkan er trý','Eg eri úr Danmark','Tað regnar','Hon er glað','Eg skilji ikki','Vit síggjast','Gott kvøld']
variants = {
  'ord: gammel metode':      (words,   lambda w: pad(T.wave(w, prefix=False), .3)),
  'ord: forled + klip':      (words,   lambda w: pad(T.wave(w), .3)),
  'sætning: gammel metode':  (phrases, lambda w: pad(T.wave(w, prefix=False), .3)),
  'sætning: forled + klip':  (phrases, lambda w: pad(T.wave(w), .3)),
}
res = {}
for name, (items, f) in variants.items():
    scores = []
    for w in items:
        heard = space.transcribe(wav(f(speakable(w))))
        scores.append(space.similarity(w, heard))
        if 'klip' in name:
            print(f'  {name:22} {w:10} → {heard!r}')
    res[name] = sum(scores) / len(scores)
    print(f'{name:24} {res[name]:.0%}')
print('BEDST:', max(res, key=res.get))
