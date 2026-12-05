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
variants = {
  'standard':              lambda w: pad(synth(w), .12),
  'mellemrum før/efter':   lambda w: pad(synth(' ' + w + ' '), .3),
  'tankestreg før/efter':  lambda w: pad(synth('– ' + w + ' –'), .3),
  'i sætning: tað er X':   lambda w: pad(synth('tað er ' + w), .3),
  'gentaget: X, X':        lambda w: pad(synth(w + ' ' + w), .3),
  'beskåret start (0.15s)':lambda w: pad(synth(w)[int(sr*.15):], .3),
}
res = {}
for name, f in variants.items():
    scores = []
    for w in words:
        heard = space.transcribe(wav(f(speakable(w))))
        scores.append(max(space.similarity(w, x) for x in [heard] + heard.split()) if 'sætning' in name or 'gentaget' in name else space.similarity(w, heard))
        if name in ('mellemrum før/efter', 'i sætning: tað er X'):
            print(f'  {name:22} {w:10} → {heard!r}')
    res[name] = sum(scores) / len(scores)
    print(f'{name:24} {res[name]:.0%}')
print('BEDST:', max(res, key=res.get))
