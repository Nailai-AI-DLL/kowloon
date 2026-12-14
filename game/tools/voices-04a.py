"""Rebuild 04A’s dinner Cantonese dialogue offline."""
import argparse
import json
import os
from pathlib import Path
import re
import runpy
import subprocess

import numpy as np
import soundfile as sf

BASE = runpy.run_path("tools/tenants-voice.py")
RAW = Path(".cache/tenants/04a")
SCORE = Path("src/takes.ts")
REVISION = "fe17418a293d9be85685ddf750b0cfef9c88abb4"

CAST = {
    'openUp': (0, 1.273, 1.166, 1.026, 0.112),
    'coldRice': (1, 1.273, 1.166, 1.026, 0.112),
    'sitHere': (2, 1.273, 1.166, 1.026, 0.112),
    'forgot': (3, 1.273, 1.166, 1.026, 0.112),
    'oneMore': (4, 1.273, 1.166, 1.026, 0.112),
    'moveIn': (5, 1.273, 1.166, 1.026, 0.112),
    'giveSeat': (0, 1.273, 1.166, 1.026, 0.112),
    'pickUp': (1, 1.273, 1.166, 1.026, 0.112),
    'brother': (2, 1.735, 1.31, 1.06, 0.11),
    'letHim': (3, 1.735, 1.31, 1.06, 0.11),
    'followed': (4, 1.735, 1.31, 1.06, 0.11),
    'scold': (5, 1.273, 1.166, 1.026, 0.112),
    'washBowl': (0, 1.273, 1.166, 1.026, 0.112),
    'noWater': (1, 1.273, 1.166, 1.026, 0.112),
    'yourPail': (2, 1.273, 1.166, 1.026, 0.112),
    'seeMe': (3, 1.735, 1.31, 1.06, 0.11),
    'mySeat': (4, 1.735, 1.31, 1.06, 0.11),
    'goAnswer': (5, 1.273, 1.166, 1.026, 0.112),
    'yesMum': (0, 0.954, 0.971, 1, 0.098),
    'sauce': (1, 0.954, 0.971, 1, 0.098),
    'dryClothes': (2, 1.273, 1.166, 1.026, 0.112),
    'inUse': (3, 0.954, 0.971, 1, 0.098),
    'anotherBowl': (4, 1.273, 1.166, 1.026, 0.112),
    'dontLook': (5, 1.735, 1.31, 1.06, 0.11),
    'tvMeal': (0, 1.273, 1.166, 1.026, 0.112),
}
GRANNY={'yourPail', 'sitHere', 'washBowl', 'oneMore', 'giveSeat', 'noWater', 'scold', 'goAnswer', 'dryClothes', 'tvMeal', 'coldRice', 'moveIn', 'pickUp', 'forgot', 'openUp', 'anotherBowl'}

def draw():
    os.environ.setdefault("HF_HOME", str(Path(".cache/huggingface").resolve()))
    os.environ["HF_HUB_OFFLINE"] = "1"
    from canto_tts import CantoTTS
    from canto_tts.hub import resolve_onnx_model_dir

    data = subprocess.check_output([
        "node", "--import", "tsx", "--input-type=module", "-e",
        "import { takes } from './src/takes.ts'; console.log(JSON.stringify(takes))",
    ])
    takes = json.loads(data)
    model = CantoTTS(checkpoint=resolve_onnx_model_dir(revision=REVISION),
                     backend="onnx", thread_count=3)
    for name, (index, *_) in CAST.items():
        target = RAW / f"{name}{index}.wav"
        if target.exists():
            continue
        seed = 90341 + 112229 * index + sum(map(ord, name))
        model._backend._runtime.rng = np.random.default_rng(seed)
        temperature = (.836, .738, .92, .793, .88, .943)[index % 6]
        model.synthesize(takes[name]["lines"][0], str(target), audio_temperature=temperature,
                         max_new_frames=155, audio_top_p=.917)


def render(name, folder):
    index, pitch, formant, speed, air = CAST[name]
    x, rate = sf.read(RAW / f"{name}{index}.wav", always_2d=True)
    assert rate == BASE["RATE"]
    rng = np.random.default_rng(sum(map(ord, name)))
    x = BASE["spectrogram"](x.mean(axis=1), pitch / formant, air, rng)
    t = np.arange(len(x)) / rate
    filters = ["highpass=f=91", "lowpass=f=7800"]
    level = -19.3
    if name in GRANNY:
        shake = 2 * np.pi * 4.8 * t + .417 * np.sin(11 * t)
        shift = .00043 * np.sin(shake) + .000091 * np.sin(shake * 1.905)
        x = np.interp(t + shift, t, x) * (1 + .054 * np.sin(.96 * shake))
        filters.extend(["equalizer=f=1200:t=q:w=1.1:g=1.7", "equalizer=f=3600:t=q:w=.95:g=-1.8"])
        level = -18.8
    else:
        filters.extend(["equalizer=f=245:t=q:w=.92:g=1.4", "equalizer=f=4300:t=q:w=1.3:g=1.3"])
        level = -19.0
    x[:192] *= np.linspace(0, 1, 192)
    x[-672:] *= np.linspace(1, 0, 672)
    x = np.pad(x, (720, 1920))
    filters.extend([f"asetrate={round(rate * pitch)}", f"aresample={rate}",
                    f"atempo={speed / pitch:.5f}", f"loudnorm=I={level}:LRA=9:TP=-2.5"])
    path = folder / (name + ".mp3")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1",
        "-i", "-", "-af", ",".join(filters), "-ar", "32000", "-b:a", "80k",
        "-map_metadata", "-1", str(path),
    ], input=x.astype("<f4").tobytes(), check=True)
    audio, rate = sf.read(path)
    assert rate == 32000 and audio.ndim == 1
    return audio


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--draw", action="store_true", help="synthesize missing sources")
    parser.add_argument("--preview", action="store_true", help="leave game files alone")
    args = parser.parse_args()
    RAW.mkdir(parents=True, exist_ok=True)
    if args.draw:
        draw()
    folder = RAW / "check" if args.preview else BASE["OUT"]
    folder.mkdir(exist_ok=True, parents=True)
    text = SCORE.read_text()
    demo = []
    for name in CAST:
        samples = render(name, folder)
        seconds = round(len(samples) / 32000, 3)
        print(name, seconds)
        pattern = rf"(\b{name}:\s*\{{[^}}]*?\bduration:\s*)[\d.]+"
        text, count = re.subn(pattern, lambda m: m[1] + str(seconds), text)
        assert count == 1
        demo.extend((samples, np.zeros(12800)))
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "32000", "-ac", "1",
        "-i", "-", "-b:a", "112k", str(RAW / "listening.mp3"),
    ], input=np.concatenate(demo).astype("<f4").tobytes(), check=True)
    if not args.preview:
        SCORE.write_text(text)


if __name__ == "__main__":
    main()
