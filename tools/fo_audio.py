"""Fælles kode til færøsk tale: navne på lydfiler + MMS-TTS (facebook/mms-tts-fao, CC-BY-NC 4.0)."""
import re

def norm(text: str) -> str:
    t = re.sub(r'^[–—-]\s*', '', str(text).strip())
    return re.sub(r'\s+', ' ', t)

def key(text: str) -> str:
    """FNV-1a 32-bit af den normaliserede tekst – samme funktion findes i appen (audioKey)."""
    h = 0x811c9dc5
    for b in norm(text).encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xffffffff
    return format(h, '08x')

def speakable(text: str) -> str:
    t = norm(text).replace('"', '').replace('“', '').replace('”', '')
    return t.lower()

PREFIX = 'tað er '

class FaroeseTTS:
    """MMS-TTS laver støj i starten af hver lyd. Derfor siges teksten efter et kort forled ("tað er ..."),
    og forleddet klippes præcist væk ud fra modellens egne varigheder pr. bogstav."""
    def __init__(self, rate=0.9, model=None, tok=None):
        import torch, numpy as np
        from transformers import VitsModel, AutoTokenizer
        self.torch, self.np = torch, np
        self.tok = tok or AutoTokenizer.from_pretrained('facebook/mms-tts-fao')
        self.model = model or VitsModel.from_pretrained('facebook/mms-tts-fao').eval()
        self.rate = rate
        self.sr = self.model.config.sampling_rate
        self.hop = int(np.prod(self.model.config.upsample_rates))
        self._dur = None
        self.model.duration_predictor.register_forward_hook(lambda m, i, o: setattr(self, '_dur', o))

    def _run(self, text, rate):
        m = self.model
        m.speaking_rate = rate
        m.noise_scale = 0.4
        m.noise_scale_duration = 0.5
        self.torch.manual_seed(555)
        inp = self.tok(text, return_tensors='pt')
        with self.torch.no_grad():
            w = m(**inp).waveform[0].numpy()
        dur = self.torch.ceil(self.torch.exp(self._dur)[0, 0] * (1.0 / rate)).numpy()
        return w, dur

    def wave(self, text, rate=None, prefix=True):
        rate = rate or self.rate
        t = speakable(text)
        if not prefix:
            return self._run(t, rate)[0]
        w, dur = self._run(PREFIX + t, rate)
        n_pre = len(self.tok(PREFIX.strip())['input_ids'])   # bogstaver + blanktegn i forleddet
        cut = int(dur[:n_pre].sum() * self.hop)
        cut = max(0, cut - int(self.sr * 0.03))              # lidt luft, så første lyd ikke klippes
        w = w[cut:].copy()
        f = int(self.sr * 0.015)
        w[:f] *= self.np.linspace(0, 1, f)
        return w
