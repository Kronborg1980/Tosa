"""Tosa stemme-server: færøsk tale ind og ud.
TTS: facebook/mms-tts-fao (Meta MMS, CC-BY-NC 4.0)
STT: carlosdanielhernandezmena/wav2vec2-large-xlsr-53-faroese-100h (Ravnur / Reykjavík University, CC-BY 4.0)
"""
import io, re, subprocess, threading, difflib, unicodedata
import numpy as np

TTS_ID = 'facebook/mms-tts-fao'
STT_ID = 'carlosdanielhernandezmena/wav2vec2-large-xlsr-53-faroese-100h'
M = {}
_lock = threading.Lock()

def load():
    with _lock:
        if 'tts' not in M:
            import torch
            from transformers import VitsModel, AutoTokenizer, Wav2Vec2ForCTC, Wav2Vec2Processor
            torch.set_num_threads(2)
            M['torch'] = torch
            M['tok'] = AutoTokenizer.from_pretrained(TTS_ID)
            M['tts'] = VitsModel.from_pretrained(TTS_ID).eval()
            M['dur'] = None
            M['tts'].duration_predictor.register_forward_hook(lambda mod, i, o: M.__setitem__('dur', o))
            M['proc'] = Wav2Vec2Processor.from_pretrained(STT_ID)
            M['stt'] = Wav2Vec2ForCTC.from_pretrained(STT_ID).eval()
    return M

def _clean(t):
    t = re.sub(r'^[–—-]\s*', '', str(t).strip())
    return re.sub(r'\s+', ' ', t.replace('"', '').replace('“', '').replace('”', '')).lower()[:500]

PREFIX = 'tað er '

def speak(text, rate=0.9):
    """MMS-TTS laver støj i starten af hver lyd. Teksten siges derfor efter forleddet "tað er",
    som klippes præcist væk ud fra modellens varigheder (målt: enkeltord 45% → 77% genkendt, sætninger 90% → 95%)."""
    m = load()
    torch = m['torch']
    with _lock:
        tts = m['tts']
        tts.speaking_rate = float(rate)
        tts.noise_scale = 0.4
        tts.noise_scale_duration = 0.5
        torch.manual_seed(555)
        inp = m['tok'](PREFIX + _clean(text), return_tensors='pt')
        with torch.no_grad():
            w = tts(**inp).waveform[0].numpy()
        dur = torch.ceil(torch.exp(M['dur'])[0, 0] * (1.0 / float(rate))).numpy()
        n_pre = len(m['tok'](PREFIX.strip())['input_ids'])
    hop = int(np.prod(tts.config.upsample_rates))
    w = w[int(dur[:n_pre].sum() * hop):].copy()
    f = int(16000 * 0.015)
    w[:f] *= np.linspace(0, 1, f)
    w = w / max(1e-6, float(np.abs(w).max())) * 0.9
    sr = tts.config.sampling_rate
    pcm = (w * 32767).astype('<i2').tobytes()
    import struct
    hdr = b'RIFF' + struct.pack('<I', 36 + len(pcm)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, sr, sr * 2, 2, 16) + b'data' + struct.pack('<I', len(pcm))
    return hdr + pcm

def _decode(b):
    """Vilkårlig lyd (wav/webm/mp4/mp3) → 16 kHz mono float32 via ffmpeg."""
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-f', 'f32le', 'pipe:1'],
                       input=b, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)

def transcribe(b):
    m = load()
    a = _decode(b)
    if a.size < 1600:
        return ''
    a = a[: 16000 * 20]
    with _lock:
        inp = m['proc'](a, sampling_rate=16000, return_tensors='pt', padding=True)
        with m['torch'].no_grad():
            logits = m['stt'](inp.input_values).logits
        ids = logits.argmax(-1)[0]
        txt = m['proc'].decode(ids)
    return re.sub(r'\s+', ' ', txt).strip()

def _fold(s):
    s = unicodedata.normalize('NFC', str(s).lower())
    s = re.sub(r"[^\wáíóúýðøæ ]", ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

def similarity(target, heard):
    a, b = _fold(target), _fold(heard)
    if not a or not b:
        return 0.0
    return difflib.SequenceMatcher(None, a, b).ratio()

try:
    from fastapi import FastAPI, Request, Response
    from fastapi.middleware.cors import CORSMiddleware
    app = FastAPI(title='Tosa stemme-server')
    app.add_middleware(CORSMiddleware, allow_origins=['*'], allow_methods=['*'], allow_headers=['*'])

    @app.get('/')
    def health():
        return {'ok': True, 'ready': 'tts' in M}

    @app.post('/tts')
    async def tts(req: Request):
        d = await req.json()
        wav = speak(str(d.get('text', ''))[:500], float(d.get('rate', 0.9)))
        return Response(wav, media_type='audio/wav', headers={'Cache-Control': 'public, max-age=31536000'})

    @app.post('/stt')
    async def stt(req: Request):
        b = await req.body()
        if len(b) > 4_000_000:
            return {'error': 'for lang optagelse'}
        try:
            return {'text': transcribe(b)}
        except Exception as e:
            return {'error': 'kunne ikke læse lyden', 'detail': str(e)[:200]}

    @app.on_event('startup')
    def warm():
        threading.Thread(target=load, daemon=True).start()
except ImportError:
    pass
