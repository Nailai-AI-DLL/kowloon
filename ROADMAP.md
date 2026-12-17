# KOWLOON development roadmap

[Play the public build](https://nailai-ai-dll.github.io/kowloon/) · [Release history](https://github.com/Nailai-AI-DLL/kowloon/releases) · [Contribute](./CONTRIBUTING.md)

## Available in 04C.1

- Explore the market, apartments, skybridge, workshop, barber shop and clinic.
- Choose from 15 fresh starting points on the mailbox wall.
- Use desktop or touch controls, Cantonese dialogue and five interface and subtitle languages.
- Build from the source in [game/](./game/) or adapt the [story kit](./STORY-KIT.md).

## Street refinements in 01-R9.5

The first chapter now includes revised street art, local light scattering, wet reflections and an experimental Cinema setting. Ongoing checks include the following.

- Review residential window interiors, traditional sign lettering and doorway decorations with Hong Kong players.
- Inspect hanging cuts at the butcher’s stall, exposed brickwork, drainage and worn stairs at close range.
- Compare fixed viewpoints with the flashlight on and off. Check draw calls, triangles, texture memory and frame times alongside visual quality.

## Proposed work

| Area | What to try | How to evaluate it |
| --- | --- | --- |
| Lighting | Tune light shafts, flashlight color and wet surface shading. | Verify the blackout sequence and legibility on lower settings. |
| Image stability | Reduce shimmer on wires and grilles. | Check motion, quick turns and ghosting around silhouettes. |
| Memory and loading | Evaluate chapter-level asset loading and release. | Measure startup and peak memory, then test checkpoint transitions and offline play. |
| Street life | Vary grocery packaging, shelf arrangements and handwritten notices. | Review historical references and compare repeat patterns at walking distance. |

These are experiments without fixed delivery dates. New story chapters will follow a review of the existing scenes. Feedback on mobile performance, accessibility and Hong Kong details is especially useful.
