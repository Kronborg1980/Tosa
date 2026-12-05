"""Færøsk talegenkendelse til kvalitetstjek i GitHub Actions (wav2vec2, Ravnur / Reykjavík University, CC-BY 4.0)."""
import re, subprocess, difflib, unicodedata
import numpy as np
STT_ID = 'carlosdanielhernandezmena/wav2vec2-large-xlsr-53-faroese-100h'
_M = {}

def decode(b, sr=16000):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', str(sr), '-f', 'f32le', 'pipe:1'],
                       input=b, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)

def transcribe(b):
    import torch
    from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
    if not _M:
        _M['p'] = Wav2Vec2Processor.from_pretrained(STT_ID); _M['m'] = Wav2Vec2ForCTC.from_pretrained(STT_ID).eval()
    a = b if isinstance(b, np.ndarray) else decode(b)
    inp = _M['p'](a[:16000 * 20], sampling_rate=16000, return_tensors='pt')
    with torch.no_grad():
        ids = _M['m'](inp.input_values).logits.argmax(-1)[0]
    return re.sub(r'\s+', ' ', _M['p'].decode(ids)).strip()

def _fold(s):
    s = unicodedata.normalize('NFC', str(s).lower())
    return re.sub(r'\s+', ' ', re.sub(r"[^\wáíóúýðøæ ]", ' ', s)).strip()

def similarity(target, heard):
    a, b = _fold(target), _fold(heard)
    return difflib.SequenceMatcher(None, a, b).ratio() if a and b else 0.0
