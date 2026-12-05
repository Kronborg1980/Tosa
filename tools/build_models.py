"""Bygger modeller, der kører direkte på telefonen (i browseren), og tester dem.
1) Vælger den bedste lille færøske Whisper-talegenkendelse (målt på appens egne lydfiler)
2) Konverterer den til ONNX + int8  → www/models/whisper-fo/
3) Konverterer Meta MMS-TTS færøsk til ONNX med varigheder pr. bogstav (til "forled + klip") → www/models/tts/
"""
import json, os, random, shutil, subprocess, sys, glob
import numpy as np, torch
sys.path.insert(0, os.path.dirname(__file__))
from fo_audio import key, speakable, PREFIX
from fo_stt import decode, transcribe, similarity

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'www', 'models')
texts = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'texts.js')]))
random.seed(7)
sample = random.sample([t for t in texts if ' ' in t.strip()], 25) + random.sample([t for t in texts if ' ' not in t.strip()], 10)
audio = {t: decode(open(os.path.join(ROOT, 'www', 'audio', key(t) + '.mp3'), 'rb').read()) for t in sample}

# ---------- 1) vælg Whisper ----------
from transformers import pipeline, WhisperForConditionalGeneration
CANDS = os.environ.get('WHISPER_CANDIDATES', 'carlosdanielhernandezmena/whisper-base-faroese-8k-steps-100h,carlosdanielhernandezmena/whisper-tiny-faroese-8k-steps-100h').split(',')
results = {}
for c in CANDS:
    try:
        asr = pipeline('automatic-speech-recognition', model=c, device='cpu')
        n = sum(p.numel() for p in asr.model.parameters()) / 1e6
        sc = []
        for t, a in audio.items():
            try:
                h = asr({'raw': a, 'sampling_rate': 16000}, generate_kwargs={'language': 'faroese', 'task': 'transcribe'})['text']
            except Exception:
                h = asr({'raw': a, 'sampling_rate': 16000})['text']
            sc.append(similarity(t, h))
        results[c] = (sum(sc) / len(sc), n)
        print(f'{c:70} {results[c][0]:.0%}  ({n:.0f}M parametre)', flush=True)
    except Exception as e:
        print(f'{c:70} FEJL: {str(e)[:120]}', flush=True)
small = {c: r for c, r in results.items() if r[1] <= 100}
top = max(r[0] for r in small.values())
# mindste model inden for 2 procentpoint af den bedste (hurtigere og mindre at hente på telefonen)
best = min((c for c in small if small[c][0] >= top - 0.02), key=lambda c: (small[c][1], -small[c][0]))
print('VALGT:', best, f'{small[best][0]:.0%}', flush=True)

# ---------- 2) Whisper → ONNX + int8 ----------
wdir = os.path.join(OUT, 'whisper-fo'); tmp = '/tmp/whisper_onnx'
# NB: transformers < 4.43 / optimum 1.20, så dekoderen ikke får inputtet cache_position (transformers.js sender det ikke)
shutil.rmtree(wdir, ignore_errors=True); shutil.rmtree(tmp, ignore_errors=True)
subprocess.run(['optimum-cli', 'export', 'onnx', '--model', best, '--task', 'automatic-speech-recognition-with-past', '--opset', '17', tmp], check=True)
from onnxruntime.quantization import quantize_dynamic, QuantType
os.makedirs(os.path.join(wdir, 'onnx'), exist_ok=True)
for name in ['encoder_model', 'decoder_model_merged']:
    quantize_dynamic(os.path.join(tmp, name + '.onnx'), os.path.join(wdir, 'onnx', name + '_quantized.onnx'),
                     weight_type=QuantType.QUInt8, per_channel=False, extra_options={'EnableSubgraph': True})  # også inde i If-grenene
for f in glob.glob(os.path.join(tmp, '*.json')) + glob.glob(os.path.join(tmp, '*.txt')):
    shutil.copy(f, wdir)
with open(os.path.join(wdir, 'tosa.json'), 'w') as f:
    json.dump({'source': best, 'score_on_app_audio': round(small[best][0], 3), 'all': {k: round(v[0], 3) for k, v in results.items()}}, f)

# tjek den kvantiserede model med onnxruntime
for f in glob.glob(os.path.join(wdir, 'onnx', '*.onnx')):
    mb = os.path.getsize(f) / 1e6; print(f'{mb:6.1f} MB {os.path.basename(f)}', flush=True)
    assert mb < 95, 'for stor til GitHub'
from optimum.onnxruntime import ORTModelForSpeechSeq2Seq
from transformers import AutoProcessor
try:
    proc = AutoProcessor.from_pretrained(wdir)
    ort_model = ORTModelForSpeechSeq2Seq.from_pretrained(wdir, subfolder='onnx', encoder_file_name='encoder_model_quantized.onnx',
                                                         decoder_file_name='decoder_model_merged_quantized.onnx', use_merged=True)
    asr = pipeline('automatic-speech-recognition', model=ort_model, tokenizer=proc.tokenizer, feature_extractor=proc.feature_extractor)
    sc = [similarity(t, asr({'raw': a, 'sampling_rate': 16000})['text']) for t, a in audio.items()]
    print(f'Whisper int8 (ONNX) på appens lyd: {sum(sc)/len(sc):.0%}', flush=True)
except Exception as e:
    print('Kunne ikke teste int8 i Python:', str(e)[:300], flush=True)

if os.environ.get('BUILD', 'all') == 'whisper':
    sys.exit(0)
# ---------- 3) MMS-TTS færøsk → ONNX med varigheder ----------
from transformers import VitsModel, AutoTokenizer
tok = AutoTokenizer.from_pretrained('facebook/mms-tts-fao')
model = VitsModel.from_pretrained('facebook/mms-tts-fao').eval()
RATE = 0.9
model.speaking_rate = RATE; model.noise_scale = 0.4; model.noise_scale_duration = 0.5
class W(torch.nn.Module):
    def __init__(s, m):
        super().__init__(); s.m = m; s.d = None
        m.duration_predictor.register_forward_hook(lambda mod, i, o: setattr(s, 'd', o))
    def forward(s, input_ids, attention_mask):
        out = s.m(input_ids=input_ids, attention_mask=attention_mask)
        return out.waveform, s.d
tdir = os.path.join(OUT, 'tts'); shutil.rmtree(tdir, ignore_errors=True); os.makedirs(tdir)
ex = tok(PREFIX + 'hvussu hevur tú tað', return_tensors='pt')
onnx_path = '/tmp/tts.onnx'
torch.onnx.export(W(model), (ex.input_ids, ex.attention_mask), onnx_path, input_names=['input_ids', 'attention_mask'],
                  output_names=['waveform', 'log_duration'],
                  dynamic_axes={'input_ids': {1: 'n'}, 'attention_mask': {1: 'n'}, 'waveform': {1: 'L'}, 'log_duration': {2: 'n'}},
                  opset_version=17, do_constant_folding=True)
import onnxruntime as ort
sess = ort.InferenceSession(onnx_path)
hop = int(np.prod(model.config.upsample_rates)); sr = model.config.sampling_rate
vocab = tok.get_vocab()
def js_ids(text):   # samme tokenisering som appen laver i JavaScript
    ids = [vocab[c] for c in text.lower() if c in vocab]
    out = [0] * (len(ids) * 2 + 1); out[1::2] = ids
    return out
n_pre = len(js_ids(PREFIX.strip()))
tests = []
for t in ['hvussu hevur tú tað', 'eg eiti sólja', 'pápi']:
    a, b = js_ids(t), tok(t)['input_ids']
    tests.append({'text': t, 'ids': a}); print('tokenisering ens:', a == b, t)
sc = []
for t in sample[:15]:
    ids = js_ids(PREFIX + speakable(t))
    w, ld = sess.run(None, {'input_ids': np.array([ids], dtype=np.int64), 'attention_mask': np.ones((1, len(ids)), dtype=np.int64)})
    dur = np.ceil(np.exp(ld[0, 0]) / RATE)
    w = w[0][int(dur[:n_pre].sum() * hop):]
    sc.append(similarity(t, transcribe(w.astype(np.float32))))
print(f'TTS (ONNX, forled + klip) genkendt: {sum(sc)/len(sc):.0%}', flush=True)
data = open(onnx_path, 'rb').read()
PART = 45 * 1024 * 1024
parts = []
for i in range(0, len(data), PART):
    name = f'tts.onnx.part{len(parts)}'; open(os.path.join(tdir, name), 'wb').write(data[i:i + PART]); parts.append(name)
json.dump({'parts': parts, 'size': len(data), 'sr': sr, 'hop': hop, 'rate': RATE, 'prefix': PREFIX, 'n_prefix': n_pre,
           'vocab': vocab, 'tests': tests, 'license': 'facebook/mms-tts-fao, CC-BY-NC 4.0'}, open(os.path.join(tdir, 'meta.json'), 'w'), ensure_ascii=False)
for root, _, files in os.walk(OUT):
    for f in files:
        p = os.path.join(root, f); print(f'{os.path.getsize(p)/1e6:7.1f} MB  {os.path.relpath(p, ROOT)}')
