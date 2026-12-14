"""Post-production of the 02B Hong Kong voices from local CantoTTS dialogue and cleared laughs.
All arguments are optional take ids. See docs/tenants-voice.md.
"""
from pathlib import Path
from hashlib import sha256
from functools import lru_cache
import subprocess
import re
import sys
import numpy as np
import soundfile as sf

ROOT = Path(".cache/tenants")
OUT = Path("public/sound/tenants")
OUT.mkdir(exist_ok=True, parents=True)
RATE = 48000

# Selection, fundamental multiplier, formant multiplier, speed, breath mix, target LUFS.
# One voice behind the metal gate. Residents on the street have their own registers.
CAST = {
    "oldAsk": (1, 1.33, 1.166, 1.038, .13, -18.8),
    "oldTwo": (0, 1.248, 1.166, .986, .14, -18.8),
    "oldWait": (5, 1.53, 1.166, 1.058, .14, -18.8),
    "oldSkip": (6, 1.098, 1.166, 1.05, .13, -18.8),
    "mimic": (0, .93, .943, .932, .48, -19.8),
    "looseChange": (3, .924, .936, 1.122, .30, -20.8),
    "whereKeys": (0, 1.01, 1.01, 1.008, .27, -20.6),
    "countSteps": (0, 1.375, 1.185, .956, .36, -20.7),
    "steam": (1, 1.048, 1.121, .919, .31, -20.8),
    "anotherPair": (1, 1.177, 1.101, .99, .27, -20.4),
    "wrongFlat": None,
    "shutIt": None,
    "stopTiles": (3, 1.05, .946, 1.134, .06, -17.8),
    "stopDragging": (2, 1.105, .978, 1.015, .07, -17.8),
    "openGate": None,
    "fan": (1, .848, .895, 1.151, .053, -19.3),
    "dinner": (1, 1.398, 1.183, 1.132, .064, -18.9),
    "mahjong": (8, .97, .956, 1.091, .077, -19.2),
    "phone": (1, 1.098, 1., 1.013, .09, -19.0),
    "washing": (9, 1.369, 1.167, 1.091, .073, -18.9),
}

# One continuous performance per laugh. Preserve the breaths and irregular
# timing, then shift the pitch along a curve. See docs/tenants-voice.md.
SOURCES = ROOT / "next"
LAUGHS = {
    "laughHigh": (0, 9.448, 11.743, [1.123, 1.154, 1.176, 1.162, 1.09, 1.025, 1.04, .966], 1.082),
    "laughLow": (3, .015, 2.74, [.693, .665, .622, .58, .57, .59], .907),
    "laughLittle": (2, 25.34, 27.889, [.976, 1.034, 1.03, .93, .87, .865], .98),
}
DIGESTS = {
    0: "fec00428e53a5aded32d4749035d1d54fed2ebdc4f4673caa86e3d1db20e35a8",
    2: "80f89cd08424627448036e090eaddc72298075a3533c9b9f465778a622f4071d",
    3: "1949e9388ad741ae9054931e1b23a4c198d588a5315b151966f24162a3938626",
}
# Each tuple is source time, pitch multiplier and pressure envelope.
SHOUTS = {
    "wrongFlat": (.961, 1.135, [
        (0, 1.11, .8), (.22, 1.177, 1), (.41, 1.38, 1.28), (.63, 1.13, .91), (.9, 1.16, 1.02),
        (1.1, 1.316, 1.09), (1.28, 1.15, 1.06), (1.45, 1.235, 1.1), (1.8, 1.4, 1.7),
        (1.98, 1.29, 1.14), (2.1, 1.28, 1.67), (2.29, 1.42, 2.6), (2.53, .965, 1.45),
    ]),
    "openGate": (1.072, 1.14, [
        (0, 1.06, 1.08), (.15, 1.125, 1.21), (.357, 1.165, 1.24), (.607, 1.26, 1.48),
        (.862, 1.422, 2.14), (.96, 1.23, 1.94), (1.15, 1.049, 1.47), (1.48, 1.16, 1.07),
        (1.609, 1.196, 1.215), (1.736, 1.149, 1.192), (1.91, 1.236, 1.202), (2.067, 1.35, 1.72),
        (2.15, 1.36, 1.855), (2.23, 1.327, 1.941), (2.38, 1.554, 2.46), (2.524, 1.451, 2.394),
        (2.625, 1.214, 1.812),
    ]),
    "shutIt": (.986, 1.072, [
        (0, 1.12, 1), (.28, 1.24, 1.12), (.355, 1.198, 1.04), (.68, 1.40, 1.3), (.84, 1.19, 1.35),
        (.99, 1.215, 1.39), (1.17, 1.106, 1.01), (1.55, 1.118, 1.14), (1.69, 1.26, 1.89),
        (1.76, 1.281, 2.12), (1.83, 1.502, 2.29), (2.025, 1.385, 2.52), (2.181, 1.466, 3.06),
        (2.27, 1.412, 2.69), (2.381, 1.086, 2.08),
    ]),
}


def laugh(name):
    key, start, end, curve, tempo = LAUGHS[name]
    f = SOURCES / f"raw{key}.ogg"
    if sha256(f.read_bytes()).hexdigest() != DIGESTS[key]:
        raise ValueError(f"Unexpected source recording at {f}")
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1",
                                   "-ar", str(RATE), "-f", "f32le", "-"])
    x = np.frombuffer(raw, dtype="<f4")[round(start * RATE):round(end * RATE)]
    pitch = np.interp(np.linspace(0, 1, len(x)), np.linspace(0, 1, len(curve)), curve)
    offsets = np.cumsum(1 / pitch)
    result = np.interp(np.arange(round(offsets[-1])), offsets, x)
    result[:720] *= np.linspace(0, 1, 720)**2
    result[-4550:] *= np.linspace(1, 0, 4550)**1.3
    result *= .081 / np.std(result)
    target = tempo * len(result) / len(x)
    return result, ["highpass=f=106", "lowpass=f=8500", f"atempo={target:.4f}",
                    "acompressor=threshold=.168:ratio=3:attack=1:release=58:detection=peak"], -20.35


def shout(name, rng):
    formant, rate, points = SHOUTS[name]
    if name == "openGate":
        # Splice in the quiet between the two calls.
        x = read("next/openGate10").copy()
        cut = round(RATE * 1.23)
        x[:cut] = read("next/openGate18")[:cut]
    elif name == "wrongFlat":
        x = read("next/wrongFlat11")
    else:
        x = read("shutIt1")
    times, pitch, gain = np.array(points).T
    t = np.arange(len(x)) / RATE
    g = np.interp(t, times, gain)
    bend = np.interp(t, times, pitch)
    pressure = .074 if name == "wrongFlat" else .113
    grit = np.sin(2 * np.pi * 37 * t + .9 * np.sin(112 * t) + .53 * np.sin(224 * t))
    warp = (.005 + .023 * np.minimum(1.5, g-1)) * grit + .005 * np.sin(183 * t + np.sin(331 * t))
    offset = np.cumsum(1 / (bend + warp))
    y = spectrogram(x, np.mean(bend) / formant, pressure, rng)
    dest = np.arange(int(offset[-1]))
    y = np.interp(dest, offset, y * g * (1 + pressure * grit))
    if name == "wrongFlat":
        y = np.tanh(y * .26 / np.std(y)) * .209
    else:
        flutter = np.interp(dest, offset, .16 * np.sin(t*2*np.pi*65 + 1.97*np.sin(95*t)) + .08*grit)
        y *= .259 / np.std(y)
        y = .228 * np.tanh(1.377*y + .71*y**2 / (1 + y**2)) * (1 + flutter)
        if name == "shutIt":
            y[int(len(y) * .52):] *= 2
        else:
            y[int(len(y) * .76):] *= 1.66
    y[:120] *= np.linspace(0, 1, 120)
    y[-570:] *= np.linspace(1, 0, 570)
    return y, ["highpass=f=114", "lowpass=f=8000", f"atempo={rate * len(y) / len(x):.5f}",
               "equalizer=f=2500:t=q:w=.74:g=4.7", "equalizer=f=890:t=q:w=.94:g=1.7",
               "acompressor=threshold=.144:ratio=3:attack=1:release=52:detection=peak"], -17.4


@lru_cache(maxsize=8)
def read(name):
    x, rate = sf.read(ROOT / (name + ".wav"), always_2d=True)
    assert rate == RATE
    return x.mean(axis=1)


def spectrogram(x, ratio, breath, rng):
    """Envelope correction and vocal-tract filtered air, on overlapping 32 ms frames."""
    size = 1536
    step = size // 4
    window = np.hanning(size)
    frames = np.lib.stride_tricks.sliding_window_view(np.pad(x, size), size)[::step]
    signal = np.fft.rfft(frames * window)
    # Smooth the spectral envelope before retuning it to avoid moving individual harmonics.
    cep = np.fft.irfft(np.log(np.abs(signal) + 1e-7))
    mask = np.minimum(np.arange(size), size - np.arange(size))
    env = np.fft.rfft(cep * np.exp(-(mask / 122.)**2)).real
    bins = np.arange(env.shape[1])
    correction = np.array([np.interp(bins * ratio, bins, a) - a for a in env])
    signal *= np.exp(.81 * np.clip(correction, -1.3, 1.3))
    # Synthesize independent turbulent air with the changing vowel envelope.
    noise = np.fft.rfft(rng.standard_normal(size=frames.shape) * window)
    noise *= np.exp(env) * np.clip((bins - 6) / 35, 0., 1.) * np.clip((240 - bins) / 80, 0., 1.)
    energy = np.sqrt(np.sum(np.abs(signal)**2, axis=1))
    power = np.sqrt(np.sum(np.abs(noise)**2, axis=1))
    noise *= (energy / np.maximum(power, 1e-5))[:, None]
    w = (breath * (.855 + .135 * np.sin(np.arange(len(frames)) * .215)))[:, None]
    out = np.zeros(len(x) + 2 * size)
    for i, part in enumerate(np.fft.irfft(signal * (1 - w) + noise * w)):
        out[i * step:i * step + size] += part * window / 1.5
    return out[size:size + len(x)]


def line(name, rng):
    take, pitch, formant, tempo, air, loudness = CAST[name]
    data = read(name + str(take))
    x = spectrogram(data, pitch / formant, air, rng)
    t = np.arange(len(data)) / RATE
    filters = ["highpass=f=91", "lowpass=f=7800"]
    if name.startswith("old"):
        # A slight unsteady breath shared by all four lines.
        shake = 2 * np.pi * 4.8 * t + .417 * np.sin(11 * t)
        x = np.interp(t + .00043 * np.sin(shake) + .000091 * np.sin(shake * 1.905), t, x)
        x *= 1 + .054 * np.sin(.96 * shake)
        filters += ["equalizer=f=1200:t=q:w=1.1:g=1.7", "equalizer=f=3600:t=q:w=.95:g=-1.8"]
    elif name in ("stopTiles", "stopDragging"):
        # Raise the second outburst, compress hot vowels and add throat rasp.
        x *= (1 + .43 * t / t[-1]) * (1 + .057 * np.sin(2*np.pi*33*t + np.sin(24*t)))
        x = np.tanh(x * .225 / np.std(x)) * .26
        filters += ["equalizer=f=2250:t=q:w=.85:g=3.7", "equalizer=f=720:t=q:w=.88:g=1.3"]
    elif name == "mimic":
        filters += ["equalizer=f=4600:t=q:w=.67:g=2.5"]
    elif name == "phone":
        filters += ["highpass=f=312", "lowpass=f=3680"]
    elif air > .2:
        filters += ["equalizer=f=2250:t=q:w=.7:g=-2.4", "lowpass=f=6200"]
    filters += [f"asetrate={round(RATE * pitch)}", f"aresample={RATE}", f"atempo={tempo / pitch:.5f}"]
    return x, filters, loudness


def produce(name):
    rng = np.random.default_rng(sum(ord(c) for c in name))
    if name in LAUGHS:
        x, filters, loudness = laugh(name)
    elif name in SHOUTS:
        x, filters, loudness = shout(name, rng)
    else:
        x, filters, loudness = line(name, rng)
        x[:192] *= np.linspace(0, 1, 192)
        x[-672:] *= np.linspace(1, 0, 672)
        x = np.pad(x, (720, 1920))
    out = OUT / (name + ".mp3")
    # Tame only the high-crest tracks before matching loudness. This leaves
    # natural pauses and the quieter tails of the whispers intact.
    if name in ("countSteps", "mahjong", "stopTiles", "washing", "fan"):
        x *= .085 / np.std(x)
        filters += ["acompressor=threshold=.168:ratio=3:attack=1:release=58:detection=peak"]
    filters += [f"loudnorm=I={loudness}:LRA=9:TP=-2.5"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "1",
                    "-i", "-", "-af", ",".join(filters), "-ar", "32000", "-b:a", "80k", "-map_metadata",
                    "-1", str(out)], input=x.astype("<f4").tobytes(), check=True)
    pcm = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(out), "-ar", "32000",
                                   "-ac", "1", "-f", "f32le", "-"])
    return round(len(pcm) / 4 / 32000, 3)



def generate():
    """Re-create the source WAVs with the local, pinned Nano ONNX runtime."""
    import json
    import os

    os.environ.setdefault("HF_HOME", str(Path(".cache/huggingface").resolve()))
    os.environ["HF_HUB_OFFLINE"] = "1"
    from canto_tts import CantoTTS
    from canto_tts.hub import resolve_onnx_model_dir

    revision = "fe17418a293d9be85685ddf750b0cfef9c88abb4"
    model = CantoTTS(checkpoint=resolve_onnx_model_dir(revision=revision), backend="onnx")
    raw = subprocess.check_output([
        "node", "--import", "tsx", "--input-type=module", "-e",
        "import { takes } from './src/takes.ts'; console.log(JSON.stringify(takes))",
    ])
    lines = {name: row["lines"][0] for name, row in json.loads(raw).items()}
    # Reproduce discarded takes too so the shared random stream stays aligned.
    lines.update({
        "wrongFlat": "喂！你又拍錯門呀！",
        "laughHigh": "嘻嘻嘻，嘻嘻嘻嘻。",
        "laughLow": "哈哈，哈哈哈哈，哈。",
        "laughLittle": "嘻嘻，哈哈！哈哈哈哈！",
    })
    ROOT.mkdir(exist_ok=True, parents=True)
    # First three takes share the runtime's seeded random stream. Keep the
    # order, including discarded candidates. Never overwrite the original WAVs.
    discard = ROOT / "audition.wav"
    for index, temp in enumerate([.82, .91, .73]):
        for name in [*CAST, *LAUGHS]:
            wav = ROOT / f"{name}{index}.wav"
            model.synthesize(lines[name], str(discard if wav.exists() else wav), audio_temperature=temp)
    for name, params in CAST.items():
        if params is None:
            continue
        index = params[0]
        wav = ROOT / f"{name}{index}.wav"
        if index <= 2 or wav.exists():
            continue
        # On canto-tts 0.1.4 the synthesis RNG lives on the ONNX runtime.
        seed = 129000 * index + sum(ord(c) for c in name)
        model._backend._runtime.rng = np.random.default_rng(seed)
        temp = {3: .81, 4: .94, 5: .85, 6: .88}.get(index, .843)
        model.synthesize(lines[name], str(wav), audio_temperature=temp)
    SOURCES.mkdir(exist_ok=True, parents=True)
    for name, index, phrase, temp in [
        ("wrongFlat", 11, "喂喂喂，你又拍錯門呀！", 1.0),
        ("openGate", 10, "開門呀！我叫你開門呀！", .95),
        ("openGate", 18, "開門呀！我叫你開門呀！", .95),
    ]:
        wav = SOURCES / f"{name}{index}.wav"
        if not wav.exists():
            seed = 129000 * index + sum(ord(c) for c in name)
            model._backend._runtime.rng = np.random.default_rng(seed)
            model.synthesize(phrase, str(wav), audio_temperature=temp, audio_top_p=.92, max_new_frames=77)


if __name__ == "__main__":
    if "--draw" in sys.argv:
        generate()
        sys.argv.remove("--draw")
    path = Path("src/takes.ts")
    src = path.read_text()
    for clip in sys.argv[1:] or [*CAST, *LAUGHS]:
        duration = produce(clip)
        print(clip, duration, flush=True)
        pattern = rf"(\b{clip}:\s*\{{[^}}]*?\bduration:\s*)[\d.]+"
        src, changes = re.subn(pattern, lambda m: m[1] + str(duration), src)
        assert changes == 1
    path.write_text(src)
