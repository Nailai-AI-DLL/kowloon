"""Rebuild 03B’s seven Cantonese story lines and eight window exchanges offline."""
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
RAW = Path(".cache/tenants/03b")
SCORE = Path("src/takes.ts")
REVISION = "fe17418a293d9be85685ddf750b0cfef9c88abb4"

# Audition, pitch ratio, formant ratio, rate, air. Keep each speaking part dry.
# The door and the changing distance to each voice are mixed in Web Audio.
CAST = {
    "unlockMing":   (13, 1.535, 1.166, 1.022, .128),
    "excuse":       (9, .941, .971, 1.069, .115),
    "closer":       (9, .836, .971, 1.128, .092),
    "grateful":     (8, .943, .971, 1.105, .125),
    "homeMing":     (3, 1.477, 1.166, .934, .133),
    "washUp":       (6, 1.343, 1.166, .964, .134),
    "otherMing":   (13, 1.086, .971, .941, .048),
    "laundryCall":  (0, 1.261, 1.148, 1.102, .072),
    "laundryReply": (1, 1.552, 1.224, 1.117, .095),
    "rentCall":     (0, .932, .908, 1.055, .096),
    "rentReply":    (2, 1.025, 1.042, 1.149, .151),
    "bucketCall":   (1, 1.341, 1.169, 1.033, .081),
    "bucketReply": (12, 1.387, 1.112, 1.059, .094),
    "lineCall":     (6, .941, .943, 1.057, .177),
    "lineReply":    (2, 1.212, 1.121, 1.144, .106),
    "tilesCall":    (0, .938, .962, 1.237, .047),
    "tilesReply":   (0, 1.241, 1.088, 1.136, .056),
    "fishCall":     (6, 1.438, 1.181, 1.016, .097),
    "fishReply":    (2, 1.112, 1.072, 1.108, .079),
    "horsesCall":  (11, 1.558, 1.147, 1.105, .059),
    "horsesReply": (13, .926, .931, 1.112, .054),
    "tvCall":       (6, 1.451, 1.223, 1.122, .091),
    "tvReply":      (3, .843, .895, 1.068, .119),
}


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
            ("喂", "<o-w> <r-ai> <t3>", "<o-w> <r-ai> <t2>"),
            ("睇吓", "<o-h> <r-aa> <t4>", "<o-h> <r-aa> <t5>"),
            ("都係泡", "<o-p> <r-aau> <t1>", "<o-p> <r-ou> <t5>"),
            ("錢呢", "<o-n> <r-i> <t1>", "<o-n> <r-e> <t1>"),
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
                         max_new_frames=112, audio_top_p=.917)


def render(name, folder):
    index, pitch, formant, speed, air = CAST[name]
    x, rate = sf.read(RAW / f"{name}{index}.wav", always_2d=True)
    assert rate == BASE["RATE"]
    rng = np.random.default_rng(sum(map(ord, name)))
    x = BASE["spectrogram"](x.mean(axis=1), pitch / formant, air, rng)
    t = np.arange(len(x)) / rate
    filters = ["highpass=f=91", "lowpass=f=7800"]
    level = -19.3
    if name in ("unlockMing", "homeMing", "washUp"):
        # Mrs Fung's breathing and slight tremor match the 02B and 03A takes.
        shake = 2 * np.pi * 4.8 * t + .417 * np.sin(11 * t)
        shift = .00043 * np.sin(shake) + .000091 * np.sin(shake * 1.905)
        x = np.interp(t + shift, t, x) * (1 + .054 * np.sin(.96 * shake))
        filters.extend(["equalizer=f=1200:t=q:w=1.1:g=1.7", "equalizer=f=3600:t=q:w=.95:g=-1.8"])
        level = -18.8
    elif name in ("excuse", "closer", "grateful"):
        filters.extend(["equalizer=f=245:t=q:w=.92:g=1.4", "equalizer=f=4300:t=q:w=1.3:g=1.3"])
        level = -19.0
    elif name in ("otherMing", "laundryCall", "horsesCall", "horsesReply", "tvCall"):
        # Push air harder at the end of a shouted call. Preserve the brief catch
        # in the voice before the final reply.
        if name == "otherMing":
            x *= np.interp(t, [0, .38, .54, .92, 1.6, 2.3], [1.29, 2.15, .86, .95, 1.56, 2.1])
        x *= 1 + .065 * np.sin(2 * np.pi * 31.5 * t + np.sin(29 * t))
        x = np.tanh(x * .196 / np.std(x)) * .29
        filters.extend(["equalizer=f=2250:t=q:w=.85:g=3.7", "equalizer=f=720:t=q:w=.88:g=1.3"])
        level = -17.7 if name == "otherMing" else -18.3
    elif name == "lineCall":
        filters.extend(["highpass=f=345", "lowpass=f=3170", "equalizer=f=1700:t=q:w=1:g=3"])
        level = -20.5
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
