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

class FaroeseTTS:
    def __init__(self, rate=0.9):
        import torch
        from transformers import VitsModel, AutoTokenizer
        self.torch = torch
        self.tok = AutoTokenizer.from_pretrained('facebook/mms-tts-fao')
        self.model = VitsModel.from_pretrained('facebook/mms-tts-fao').eval()
        self.model.speaking_rate = rate
        self.sr = self.model.config.sampling_rate

    def wave(self, text: str, rate=None):
        if rate:
            self.model.speaking_rate = rate
        self.torch.manual_seed(555)
        inp = self.tok(speakable(text), return_tensors='pt')
        with self.torch.no_grad():
            w = self.model(**inp).waveform[0].numpy()
        return w
