"""Render Mrs Fung's eight 03A lines offline. See docs/voices-03A.md."""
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
RAW = Path(".cache/tenants/03a")
SCORE = Path("src/takes.ts")
REVISION = "fe17418a293d9be85685ddf750b0cfef9c88abb4"

# Take index, pitch multiplier, speaking rate, turbulent air mix.
LINES = {
    "invite":    (7, 1.319, .949, .136),
    "comeSit":   (9, 1.351, .925, .122),
    "eat":       (6, 1.128, 1.02, .129),
    "friend":    (3, 1.475, .985, .133),
    "son":       (7, 1.317, .937, .132),
    "water":     (9, 1.376, .942, .126),
    "backWay":   (9, 1.311, .889, .129),
    "saveMeal":  (3, 1.424, 1.018, .145),
}


def draw(names):
    """Recreate only missing WAVs, using the same seed per take as in auditions."""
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
    transcribe = model._backend.to_phoneme

    def readings(text):
        tokens = transcribe(text)
        if text.startswith("入嚟坐"):
            tokens = tokens.replace("<o-z> <r-o> <t6>", "<o-c> <r-o> <t5>")
        return tokens

    model._backend.to_phoneme = readings
    for name in names:
        index = LINES[name][0]
        target = RAW / f"{name}{index}.wav"
        if target.exists():
            continue
        temperature = (.836, .738, .92, .793, .88, .943)[index % 6]
        seed = 90341 + 112229 * index + sum(map(ord, name))
        model._backend._runtime.rng = np.random.default_rng(seed)
        model.synthesize(takes[name]["lines"][0], str(target), audio_temperature=temperature,
                         max_new_frames=112, audio_top_p=.917)


def render(name, folder):
    """Keep the same 02B spectral envelope and slightly unsteady breath."""
    index, pitch, speed, air = LINES[name]
    x, rate = sf.read(RAW / f"{name}{index}.wav", always_2d=True)
    assert rate == BASE["RATE"]
    rng = np.random.default_rng(sum(map(ord, name)))
    signal = BASE["spectrogram"](x.mean(axis=1), pitch / 1.166, air, rng)
    t = np.arange(len(signal)) / rate
    shake = 2 * np.pi * 4.8 * t + .417 * np.sin(11 * t)
    shift = .00043 * np.sin(shake) + .000091 * np.sin(shake * 1.905)
    signal = np.interp(t + shift, t, signal)
    signal *= 1 + .054 * np.sin(.96 * shake)
    signal[:192] *= np.linspace(0, 1, 192)
    signal[-672:] *= np.linspace(1, 0, 672)
    signal = np.pad(signal, (720, 1920))
    filters = [
        "highpass=f=91", "lowpass=f=7800", "equalizer=f=1200:t=q:w=1.1:g=1.7",
        "equalizer=f=3600:t=q:w=.95:g=-1.8", f"asetrate={round(rate * pitch)}",
        f"aresample={rate}", f"atempo={speed / pitch:.5f}", "loudnorm=I=-18.8:LRA=9:TP=-2.5",
    ]
    path = folder / (name + ".mp3")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1",
        "-i", "-", "-af", ",".join(filters), "-ar", "32000", "-b:a", "80k",
        "-map_metadata", "-1", str(path),
    ], input=signal.astype("<f4").tobytes(), check=True)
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
        draw(LINES)
    folder = RAW / "check" if args.preview else BASE["OUT"]
    folder.mkdir(exist_ok=True, parents=True)
    text = SCORE.read_text()
    demo = []
    for name in LINES:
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
