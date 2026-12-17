# Contributing to KOWLOON

English and Traditional Chinese are both welcome. 歡迎用繁體中文或英文回報問題、修正翻譯或提供香港生活細節。

## Start with a small change

- **Playtest** — [Choose a mailbox](https://nailai-ai-dll.github.io/kowloon/?start=mail), reproduce the issue from a fresh start and [file a report](https://github.com/Nailai-AI-DLL/kowloon/issues/new/choose). Each checkpoint starts with fresh state.
- **Language or local detail** — Include the scene, current wording or object, a suggested change and context. Mark spoilers. Link references instead of uploading material you cannot share.
- **Story fork** — The [story kit](./STORY-KIT.md) is a starting point for independent projects. Review [reuse terms](./LICENSE.md) before publishing.
- **Larger changes** — Open a proposal first so we can discuss its effect on navigation, performance and story continuity.

## Run the source

Fork the project and clone your fork. From the repository root, using Node.js 22.22.3 and npm, run

```sh
cd game
npm ci
npm run dev
```

Open the local URL printed by Vite. Append `?start=mail` to select a checkpoint. The supplied scenes and dialogue work without API keys. See the [build guide](./game/README.md) for scene baking.

## Check your work

Run these commands inside `game/`.

```sh
npm test
npm run build
```

Test the affected checkpoint and the transition into it. For visual changes, compare the same camera angle with the flashlight on and off. For dialogue changes, keep cue IDs and locale order stable. Preserve Cantonese speech and in-world lettering. Include device, browser and viewport for rendering issues.

## Send a pull request

Use a focused branch targeting `main`. Edit source under `game/` and leave the generated Pages files at the repository root to the maintainer. Review `git status` for generated files before staging. Describe the player-visible result, reproduction steps, tests run and any remaining limitations.

Only submit material you have the right to contribute under the applicable [project terms](./LICENSE.md). Identify the source and permissions of new assets. Keep credentials, private recordings and personal data out of issues and commits.
