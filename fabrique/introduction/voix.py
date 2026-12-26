import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/tts/kokoro-v1.0.onnx', '/home/claude/tts/voices-v1.0.bin')
def coupe(x, sr, s=.012): e = np.abs(x); i = np.where(e > s)[0]; return x[max(0, i[0] - int(.02 * sr)):i[-1] + int(.06 * sr)]
for v in ('bm_george', 'bm_daniel', 'bm_fable', 'bm_lewis'):
    for i, (t, s) in enumerate((("This is London calling.", 1.02), ("My tailor is rich.", .96), ("I repeat: my tailor is rich.", 1.0))):
        x, sr = k.create(t, voice=v, speed=s, lang='en-gb'); x = coupe(x, sr); sf.write(f'{v}_{i}.wav', x, sr); print(v, i, round(len(x) / sr, 2), end=' · ')
    print()
