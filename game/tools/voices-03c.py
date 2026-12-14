"""Rebuild 03C’s live, cassette and radio Cantonese dialogue offline."""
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
RAW = Path(".cache/tenants/03c")
SCORE = Path("src/takes.ts")
REVISION = "fe17418a293d9be85685ddf750b0cfef9c88abb4"

# Selected take, pitch ratio, formant ratio, speed and breath. Ah Ming keeps
# the same resonance as the voice on the bridge. The two versions of Mrs Fung
# also share a resonance, but only the older voice has the audible tremor.
CAST = {
    "bridgeMan":   (3, .981, .971, 1.051, .097),
    "letPass":     (3, .855, .971, 1.071, .128),
    "youDid":      (4, 1.012, .971, .972, .145),
    "shutDoor":    (5, 0.935, 0.971, 1.025, 0.058),
    "putBack":     (2, 0.864, 0.971, 1.041, 0.115),
    "workDone":    (5, 0.943, 0.971, 1.031, 0.177),
    "kidPlane":    (6, 1.787, 1.31, 1.115, 0.067),
    "careful":     (6, 1.192, 1.166, 1.117, 0.071),
    "measureBoy":  (4, 1.545, 1.166, 1.079, .087),
    "taller":      (4, 1.795, 1.31, 0.977, 0.054),
    "heelsTape":   (0, 1.263, 1.166, 1.013, .088),
    "whoKnocks":   (7, 1.687, 1.31, 0.987, 0.063),
    "ignoreHim":   (5, 1.413, 1.166, 1.064, 0.183),
    "heels":       (5, 1.079, 1.166, 1.009, 0.09),
    "standUp":     (5, 1.343, 1.166, 1.164, 0.126),
    "naughty":     (0, 1.138, 1.166, 1.014, .115),
    "holdStill":   (4, 1.366, 1.166, .948, .113),
    "notMe":       (4, 1.007, 0.971, 1.039, 0.054),
    "iKnow":       (7, 1.203, 1.166, 0.94, 0.142),
    "finishRice":  (7, 1.315, 1.166, 0.962, 0.124),
    "chan1":       (3, 1.065, 1.015, 1.083, .055),
    "chan2":       (7, 0.988, 1.015, 0.927, 0.059),
    "chan3":       (5, 1.143, 1.015, 0.97, 0.067),
    "chan4":       (4, 0.864, 1.015, 1.055, 0.074),
}

TAPE = {"kidPlane", "careful", "measureBoy", "taller", "heelsTape", "whoKnocks", "ignoreHim"}
GRANNY = {"heels", "standUp", "naughty", "holdStill", "iKnow", "finishRice"}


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
    transcribe = model._backend.to_phoneme

    def readings(text):
        tokens = transcribe(text)
        for word, before, after in (
            ("吓", "<o-h> <r-aa> <t4>", "<o-h> <r-aa> <t5>"),
            ("度吓高", "<o-d> <r-ou> <t6>", "<o-d> <r-ok> <t6>"),
            ("應佢", "<o-j> <r-ing> <t1>", "<o-j> <r-ing> <t3>"),
            ("咪跌親", "<o-m> <r-ai> <t6>", "<o-m> <r-ai> <t5>"),
            ("唔好郁", "<o-z> <r-aa> <t3>", "<o-z> <r-aa> <t1>"),
        ):
            if word in text:
                tokens = tokens.replace(before, after)
        return tokens

    model._backend.to_phoneme = readings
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
    if name == "whoKnocks":
        # Discard the false start before the child calls for his mother.
        x = x[round(rate * .77):]
    elif name == "notMe":
        # Tighten the silence between both cries without trimming a consonant.
        x = np.concatenate((x[:round(rate * .78)], x[round(rate * 1.31):]))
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
    elif name in TAPE:
        # Capstan wow, faster flutter and brief losses of contact with the
        # read head. Continuous motor noise belongs to the player in audio.ts.
        phase = rng.uniform(0, 2 * np.pi)
        shift = .00067 * np.sin(11 * t + phase) + .000076 * np.sin(86 * t)
        x = np.interp(t + shift, t, x)
        x *= 1 - .335 * np.exp(-((t - rng.uniform(.42, t[-1])) / .029)**2)
        x = np.tanh(x * .142 / np.std(x))
        filters.extend(["highpass=f=183", "lowpass=f=5130", "equalizer=f=2170:t=q:w=1.32:g=2.67"])
        level = -19.0
    elif name.startswith("chan"):
        # A small AM receiver with a midrange bump and a little overload.
        x = np.tanh(x * .19 / np.std(x)) * .5
        filters.extend(["highpass=f=313", "lowpass=f=3440", "lowpass=f=3340",
                        "equalizer=f=1271:t=q:w=.95:g=3.7"])
        level = -19.5
    elif name == "notMe":
        x *= np.interp(t, [0, .48, .9, 1.93], [1.63, 1.36, .91, 1.87])
        x *= 1 + .075 * np.sin(2 * np.pi * 32 * t + np.sin(28 * t))
        x = np.tanh(x * .227 / np.std(x)) * .29
        filters.extend(["equalizer=f=2250:t=q:w=.85:g=3.7", "equalizer=f=720:t=q:w=.88:g=1.3"])
        level = -17.7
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
