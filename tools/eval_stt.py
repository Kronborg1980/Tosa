"""Tester færøske Whisper-modeller på RIGTIG tale (Ravnursson testsæt, Ravnur/Reykjavík University, CC-BY 4.0)."""
import os, sys, time, json
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from fo_stt import similarity
from datasets import load_dataset, Audio
N = int(os.environ.get('N', '40'))
ds = load_dataset('carlosdanielhernandezmena/ravnursson_asr', split='test', streaming=True, trust_remote_code=True)
ds = ds.cast_column('audio', Audio(sampling_rate=16000))
samples = []
for ex in ds:
    txt = ex.get('normalized_text') or ex.get('text') or ex.get('sentence') or ''
    a = np.asarray(ex['audio']['array'], dtype=np.float32)
    if 1.0 < len(a) / 16000 < 8 and txt:
        samples.append((txt, a))
    if len(samples) >= N: break
print(f'{len(samples)} rigtige optagelser', flush=True)
from transformers import pipeline
CANDS = os.environ.get('CANDS', 'carlosdanielhernandezmena/whisper-tiny-faroese-8k-steps-100h,carlosdanielhernandezmena/whisper-base-faroese-8k-steps-100h,davidilag/whisper-base-fo,carlosdanielhernandezmena/whisper-small-faroese-5k-steps-100h').split(',')
res = {}
for c in CANDS:
    try:
        asr = pipeline('automatic-speech-recognition', model=c, device='cpu')
        n = sum(p.numel() for p in asr.model.parameters()) / 1e6
        sc, t0 = [], time.time()
        for i, (txt, a) in enumerate(samples):
            h = asr({'raw': a, 'sampling_rate': 16000}, generate_kwargs={'language': 'faroese', 'task': 'transcribe'})['text']
            sc.append(similarity(txt, h))
            if i < 4: print(f'   {txt!r} → {h!r}', flush=True)
        res[c] = (sum(sc) / len(sc), n, (time.time() - t0) / len(samples))
        print(f'{c:70} {res[c][0]:.0%}  {n:.0f}M  {res[c][2]:.2f}s/optagelse (server-CPU)', flush=True)
    except Exception as e:
        print(f'{c:70} FEJL {str(e)[:200]}', flush=True)
# den nuværende int8-model i appen
try:
    from optimum.onnxruntime import ORTModelForSpeechSeq2Seq
    from transformers import AutoProcessor
    d = os.path.join(os.path.dirname(__file__), '..', 'www', 'models', 'whisper-fo')
    proc = AutoProcessor.from_pretrained(d)
    m = ORTModelForSpeechSeq2Seq.from_pretrained(d, subfolder='onnx', encoder_file_name='encoder_model_quantized.onnx', decoder_file_name='decoder_model_merged_quantized.onnx', use_merged=True)
    asr = pipeline('automatic-speech-recognition', model=m, tokenizer=proc.tokenizer, feature_extractor=proc.feature_extractor)
    sc = [similarity(t, asr({'raw': a, 'sampling_rate': 16000}, generate_kwargs={'language': 'faroese', 'task': 'transcribe'})['text']) for t, a in samples]
    print(f'{"APPENS NUVÆRENDE (tiny int8 ONNX)":70} {sum(sc)/len(sc):.0%}', flush=True)
except Exception as e:
    print('nuværende int8: FEJL', str(e)[:300])
