# Kowloon · 04C.1 唔好開門 · 01-R12 有人住過

在倉庫根目錄執行以下指令。使用 Node.js 22.22.3 測試。場景與音訊已隨附。

From the repository root, use Node.js 22.22.3 and npm. Prebuilt scenes and audio are included.

```sh
cd game
npm ci
npm run dev
```

Open the URL printed by Vite. Use `/?start=mail` for [chapter select](src/mail.ts) or `/?start=04c` for the latest chapter. See [the sequence](src/barber.ts), [the set](src/barber-set.ts) and [the dialogue](src/barber-text.ts). Try `/?lang=zh-Hant`, `/?start=door`, `/?start=dinner` or `/figure.html` for the puppet studio.

## 改寫你的第一幕 · Make your first edit

1. Change a subtitle in [src/takes.ts](src/takes.ts). Keep the cue ID and language order. The matching Cantonese clip lives in `public/sound/tenants/`. Changing text does not synthesize speech.
2. Edit [src/dinner.ts](src/dinner.ts) for the supper sequence, [src/dinner-text.ts](src/dinner-text.ts) for prompts, or [src/figure/actor.ts](src/figure/actor.ts) for the puppets.
3. Modify [tools/world](tools/world) for baked rooms. Run `npm run bake` only after changing baked geometry. It requires a Unix shell and C++17 compiler and rewrites scene data. The Fish Audio clips are pre-rendered. Running the original CantoTTS scripts can overwrite them. Optional voice and media scripts require additional tools and local inputs.
4. Run `npm test` and `npm run build`. Serve the contents of `dist/` on your own static host. Test locally with `npm run preview`. For a single HTML file use `npm run offline`. Update canonical URLs, social metadata, credits and release scripts before publishing your fork.

## 使用範圍 · Scope

Original code in this directory is under [MIT](LICENSE). Original narrative and dialogue text are covered separately by [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the [project README](../README.md) and [credits](public/credits.txt). The code license does not grant rights to separate media files or third-party works.
