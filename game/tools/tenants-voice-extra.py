"""Additional 02B household and door voices. See docs/tenants-voice.md."""
from pathlib import Path
import json
import os
import re
import runpy
import subprocess
import sys
import numpy as np
import soundfile as sf

BASE = runpy.run_path('tools/tenants-voice.py')
RATE = BASE["RATE"]
RAW = Path(".cache/tenants/extra")
OUT = BASE["OUT"]
OUT.mkdir(parents=True,exist_ok=True)

# Take, speed, pitch, formant, filtered breath and loudness.
TALK = {
    'soup': (30, 1.033, 1.428, 1.146, .106, -18.9),
    'newspaper': (22, 1.028, .971, .936, .09, -19.4),
    'soy': (2, .941, 1.435, 1.16, .088, -19.0),
    'lift': (10, .971, 1.039, 1.032, .084, -19.3),
    'homework': (31, 1.135, 1.504, 1.177, .074, -19.2),
    'smoke': (0, 1.103, .882, .922, .166, -20.7),
    'rice': (1, .966, 1.356, 1.194, .224, -20.5),
    'race': (1, .969, 1.057, 1.071, .187, -20.2),
    'drip': (32, 1.041, 1.242, 1.128, .165, -20.5),
    'bill': (0, 1.103, .965, .94, .242, -20.6),
}

# (Take, speed, formant) and (seconds, pitch, pressure).
KNOCK = {
    'knockHell': (1, 1.003, .991, [
        (0,1.27,1.17),(.168,1.05,1.1),(.261,1.16,1.217),(.433,1.096,1.16),
        (.537,1.341,1.56),(.72,1.291,1.824),(.82,1.225,1.25),(.96,1.362,1.83),
        (1.096,1.611,2.21),(1.159,1.426,2.351),(1.428,1.094,1.75)
    ]),
    'knockGetLost': (44, 1.066, .957, [
        (0,1.24,1.793),(.184,1.139,1.45),(.354,1.157,1.54),(.896,1.098,1.132),
        (1.127,1.065,1.348),(1.342,1.214,1.438),(1.529,1.35,1.529),
        (1.819,1.17,1.41),(2.06,1.12,1.574),(2.319,1.099,1.312),(2.493,.998,1.322)
    ]),
    'knockSleep': (12, 1.081, .921, [
        (0,1.022,1.052),(.315,1.163,1.526),(.53,1.251,1.079),(.723,1.341,1.491),
        (.987,1.035,1.384),(1.354,1.142,1.127),(1.603,1.189,1.412),(1.857,1.337,1.983),
        (2.135,1.15,1.45),(2.356,.994,1.2)
    ]),
    'knockMad': (33, 1.072, 1.142, [
        (0,1.571,1.183),(.259,1.341,1.365),(.448,1.421,1.337),(.725,1.735,1.54),
        (.996,1.342,1.129),(1.382,1.451,1.618),(1.605,1.333,1.355),(1.825,1.618,1.947),
        (2.145,1.267,1.21)
    ]),
    'knockBaby': (33, 1.189, 1.133, [
        (0,1.223,1.43),(.335,1.354,1.59),(.637,1.297,1.361),(.87,1.236,1.17),
        (1.103,1.312,1.27),(1.557,1.241,1.269),(2.174,1.138,1.515),(2.641,1.462,1.287),
        (2.886,1.375,1.51),(3.214,1.441,1.948)
    ]),
    'knockGo': (46, 1.217, 1.159, [
        (0,1.476,1.534),(.215,1.515,1.263),(.539,1.435,1.245),(.737,1.49,1.548),
        (.944,1.633,1.68),(1.214,1.477,1.471),(1.445,1.549,1.905),(1.638,1.646,2.19),
        (1.882,1.599,2.24),(2.394,1.744,1.533),(2.516,1.616,1.718),(2.79,1.458,1.63)
    ]),
}


def sound(name):
    rng = np.random.default_rng(sum(ord(c) for c in name))
    pitch = None
    if name in KNOCK:
        take, tempo, formant, points = KNOCK[name]
        air, loudness = (.04 if name in ("knockGo", "knockGetLost") else .088), -17.5
    else:
        take, tempo, pitch, formant, air, loudness = TALK[name]
    path=RAW/f"{name}{take}.wav"
    src, rate = sf.read(path, always_2d=True)
    assert rate == RATE
    src = src.mean(axis=1)
    t = np.arange(len(src)) / RATE
    filters = ['highpass=f=97', 'lowpass=f=7900']
    if pitch is None:
        times, contour, pressure = np.array(points).T
        gain = np.interp(t, times, pressure)
        curve = np.interp(t, times, contour)
        grit = np.sin(218*t + .91*np.sin(75.5*t) + .63*np.sin(198*t))
        warp = (.004 + .014*np.minimum(1.5,gain-1))*grit + .003*np.sin(167*t+np.sin(371*t))
        x = BASE["spectrogram"](src, np.mean(curve)/formant, air, rng)
        offset = np.cumsum(1/(curve + warp))
        x = np.interp(np.arange(int(offset[-1])), offset, x*gain*(1+.098*grit))
        x *= .269 / np.std(x)
        flutter = np.interp(np.arange(len(x)),offset,.13*np.sin(t*2*np.pi*58+1.97*np.sin(94*t))+.065*grit)
        x = .233 * np.tanh(1.33*x + .484*x**2 / (1+x**2)) * (1+flutter)
        if name in ('knockMad', 'knockSleep', 'knockHell', 'knockGetLost', 'knockGo'):
            x[int(.627*len(x)):] *= 1.49
        filters += ['equalizer=f=2460:t=q:w=.74:g=4.11', 'equalizer=f=912:t=q:w=.94:g=1.48']
    else:
        x = BASE["spectrogram"](src, pitch/formant, air, rng)
        x = np.interp(np.arange(0,len(x),pitch),np.arange(len(x)),x)
        if air > .16:
            filters += ['equalizer=f=2250:t=q:w=.7:g=-2.2', 'lowpass=f=6800']
    x[:180] *= np.linspace(0,1,180)
    x[-600:] *= np.linspace(1,0,600)
    x *= .086/np.std(x)
    filters += [f'atempo={tempo*len(x)/len(src):.5f}', 'acompressor=threshold=.15:ratio=3:attack=1:release=58:detection=peak',
                f'loudnorm=I={loudness}:LRA=8:TP=-2.5']
    out = OUT/(name+'.mp3')
    x = np.pad(x,(640,1720))
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(RATE),'-ac','1','-i','-',
                    '-af',','.join(filters),'-ar','32000','-b:a','80k','-map_metadata','-1',str(out)],
                   input=x.astype('<f4').tobytes(),check=True)
    return round(sf.info(out).duration, 3)

def generate():
    """Recreate only missing local takes from the same seeds. Never send audio out."""
    os.environ.setdefault('HF_HOME', str(Path('.cache/huggingface').resolve()))
    os.environ['HF_HUB_OFFLINE'] = '1'
    from canto_tts import CantoTTS
    from canto_tts.hub import resolve_onnx_model_dir

    model = CantoTTS(checkpoint=resolve_onnx_model_dir(revision='fe17418a293d9be85685ddf750b0cfef9c88abb4'),
                     backend='onnx', thread_count=3)
    raw = subprocess.check_output([
        'node', '--import', 'tsx', '--input-type=module', '-e',
        "import { takes } from './src/takes.ts'; console.log(JSON.stringify(takes))",
    ])
    lines = {name: row['lines'][0] for name, row in json.loads(raw).items()}
    # Limit the normalizer correction to these two readings in this script.
    original = model._backend.to_phoneme

    def readings(text):
        tokens = original(text)
        if text.startswith('飲埋'):
            tokens = tokens.replace('<o-s> <r-oeng> <t1>', '<o-t> <r-ong> <t1>')
        if text.startswith('份報紙'):
            tokens = tokens.replace('<o-f> <r-an> <t2>', '<o-f> <r-an> <t6>')
        return tokens

    model._backend.to_phoneme = readings
    RAW.mkdir(parents=True, exist_ok=True)
    for name, (index, *_) in {**TALK, **KNOCK}.items():
        target = RAW / f'{name}{index}.wav'
        if target.exists():
            continue
        phrase = lines[name]
        if name == 'knockBaby' and index >= 30:
            phrase = '咪拍啦，個仔啱啱瞓着咋！'
        if index >= 40:
            phrase = '話咗唔開門呀，走啦！' if name == 'knockGo' else '喂！咪再拍喇，躝開啦！'
            temp = [.755, .801, .864][index % 3]
        elif index >= 20:
            temp = [.785, .86, .932, .866][index % 10]
        else:
            temp = [.85, .935, .735, .899][index % 10]
        model._backend._runtime.rng = np.random.default_rng(25154 + 118139 * index + sum(ord(c) for c in name))
        model.synthesize(phrase, str(target), audio_temperature=temp, max_new_frames=74, audio_top_p=.917)


if __name__ == '__main__':
    if '--draw' in sys.argv:
        generate()
        sys.argv.remove('--draw')
    path = Path('src/takes.ts')
    src = path.read_text()
    for name in sys.argv[1:] or [*KNOCK, *TALK]:
        duration = sound(name)
        print(name, duration, flush=True)
        pattern = rf'(\b{name}:\s*\{{[^}}]*?\bduration:\s*)[\d.]+'
        src, count = re.subn(pattern, lambda match: match[1] + str(duration), src)
        assert count == 1
    path.write_text(src)
