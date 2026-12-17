# 九龍寨城　KOWLOON

**[Play KOWLOON](https://nailai-ai-dll.github.io/kowloon/) · [Choose a scene](https://nailai-ai-dll.github.io/kowloon/?start=mail) · [Build from source](./game/README.md) · [Releases](https://github.com/Nailai-AI-DLL/kowloon/releases)**

KOWLOON is a first-person browser horror game set in a fictional apartment block in Kowloon Walled City, Hong Kong, in 1989. Six mailboxes line the landing. Who answers the door at Flat 207?

The game pairs **Three.js and WebGL 2** with spatial sound in **Web Audio**. Listen through a shutter, follow footsteps on the stairs, or use the mailbox wall to enter one of 15 scenes. Desktop and touch controls are supported. The interface and subtitles are available in English, Traditional Chinese, Simplified Chinese, Japanese and Korean. Voices stay in Cantonese and signs stay in Traditional Chinese.

## Explore the project

| I want to… | Start here |
| --- | --- |
| Understand how a scene works | Follow the [mailboxes](./game/src/mail.ts) into the [chapter logic](./game/src/night.ts), or inspect the [renderer](./game/src/renderer.ts) and [acoustics](./game/src/acoustics.ts). |
| Build a different story | Try the [Flat 207 story kit](./STORY-KIT.md). The original code uses MIT and story text uses CC BY 4.0. [Separate media and third-party materials have different terms](./LICENSE.md). |
| Help improve the game | Read the [contribution guide](./CONTRIBUTING.md), check the [roadmap](./ROADMAP.md), or [report an issue](https://github.com/Nailai-AI-DLL/kowloon/issues/new/choose). |

**Development** · I use OpenAI Codex to develop and test the game, then review scenes through playtesting and feedback from Hong Kong players. The [credits](./credits.txt) document the use of OpenAI image generation and Fish Audio.

## 01-R20《城寨夜色》 · Nightfall in the Walled City

Follow the shop lights into the alley. Watch the colours fade as you enter the stairwell. This pass also reduces the cost of reflections and shadows.

第一章調整街燈、店舖映色、手電筒與煙塵，並降低反射、玻璃和陰影的繪製負擔。

## 01-R16《日久失修》 · Worn by Time

Look for the brass incense burner by the entrance, the faded labels at Tak Kee Store and the old repairs around the pipes.

第一章精修門口土地財神、士多包裝、牆面修補與巷道雜物。走近渠口，留意腳邊的空罐。

## 01-R12《有人住過》 · Signs of Life

Look across the lane from Tak Kee Store. Stay a moment, then listen on the way past the butcher’s stall.

德記的賒數簿、住戶窗後的人影與收檔後的聲響，為龍津路添上新的生活痕跡。

## 01-R9.5《光與塵》 · Light and Dust

Walk down Lung Chun Road with the flashlight off, then switch it on by the butcher’s stall. Watch the red light spill across the tiles and the reflections break underfoot. Try Bodycam in Settings or press **P** during play to save a clean screenshot.

這次精修第一章的住宅窗景、招牌、肉檔、建築與街燈。保留粵語原聲及十五個章節起點。

**04C.1《唔好開門》 · 龍津樓信箱**

[**打開信箱牆 · Chapter select**](https://nailai-ai-dll.github.io/kowloon/?start=mail)

揀一格信箱，抽出舊相，從十五個場景起點重遊寨城。每次都會重新開局。

Pick a mailbox and take out a photograph to start at one of 15 checkpoints. Earlier actions do not carry over.

[![龍津樓信箱 · Chapter select](./04c1/mail.jpg)](https://nailai-ai-dll.github.io/kowloon/?start=mail)

[**第二根釘子之後 · Start 04C**](https://nailai-ai-dll.github.io/kowloon/?start=04c)　·　建議戴耳機遊玩。Headphones recommended.

[![仁安牙科 · 04C](./04c/clinic.jpg)](https://nailai-ai-dll.github.io/kowloon/?start=04c)

[**從晚飯後開始 · Start 04B**](https://nailai-ai-dll.github.io/kowloon/?start=04b)

[![永安理髮 · 04B](./04b/shop.jpg)](https://nailai-ai-dll.github.io/kowloon/?start=04b)

**[直接試玩 · Play in your browser](https://nailai-ai-dll.github.io/kowloon/)**

[繁體中文](https://nailai-ai-dll.github.io/kowloon/?lang=zh-Hant)　[English](https://nailai-ai-dll.github.io/kowloon/?lang=en)　[简体中文](https://nailai-ai-dll.github.io/kowloon/?lang=zh-Hans)　[日本語](https://nailai-ai-dll.github.io/kowloon/?lang=ja)　[한국어](https://nailai-ai-dll.github.io/kowloon/?lang=ko)

香港，1989 年 3 月 14 日。龍津樓二樓有六個信箱。敲完走廊盡頭的鐵閘，留意地上的影子。204 室的馮婆婆留了飯給你。

Hong Kong, 14 March 1989. Six mailboxes on the landing. Knock at the last gate and watch the shadows on the floor. Mrs Fung in Flat 204 has kept supper warm for you.

## 開源與共創 · Open source

[遊戲原始碼與建置教學 · Source and build guide](./game/)　·　[故事創作包 · Story kit](./STORY-KIT.md)

Fork 後進入 `game/`，依序執行 `npm ci` 和 `npm run dev`。想換個結局，從 [理髮店劇情](./game/src/barber.ts) 開始。

## 你會敲哪一扇門？ · Which door would you knock on?

龍津樓二樓有六個信箱。住戶名冊寫到 206，走廊卻還有一道鐵閘。

如果 207 室的門打開了，你會讓誰站在門後？

我想邀請大家從這棟虛構的龍津樓出發，寫自己的故事。你可以畫一頁漫畫，錄一段隔牆聽到的對話，或用自己的程式和素材，做一款只有一間房的遊戲。想不到從哪裡開始，可以先拆開[這封寄給 207 室的信](./STORY-KIT.md)。

作品完成後，歡迎在 X 或 Threads 的遊戲介紹貼文下分享連結。如果想保留謎底，請在劇透前加個提醒。讓大家知道這是你的獨立創作，也請保留原作者與素材來源的標示。

Six mailboxes. The directory ends at 206. Who opens the last gate? Write a story, draw a comic or fork the game and build your own room. Share a link in a reply on X or Threads. Please mark spoilers and distinguish your work from the original.

## 坐入啲

從主選單選「從第一根釘子接續」直達晚飯章節。婆婆叫你坐低食飯。屋企細，長櫈記得留個位。

Choose **Continue from the first nail** to start at supper. Mrs Fung is calling you to supper. Leave some room on the bench.

[直接進入晚飯章節 · Start at supper](https://nailai-ai-dll.github.io/kowloon/?start=dinner)　·　[永興製衣 · The workshop](https://nailai-ai-dll.github.io/kowloon/?start=door)

一段發生在九龍寨城的第一人稱恐怖短篇。經過榮記肉檔，穿過天井，上樓敲閘。沿途靠近窗邊，聽一聽屋裡的人在說什麼。戴耳機遊玩，或開啟字幕。介面及字幕有五種語言，場景字樣與粵語聲音在每種語言中都相同。

A short first-person horror experience set in a fictional corner of Kowloon Walled City. Walk past the butcher’s stall and through the lightwell. Climb the stairs and knock. Listen for the voices behind the shutters. Play with headphones or subtitles. English is the default on a first visit. The globe menu changes the interface and subtitles. The Cantonese dialogue and the lettering in the alley stay the same.

| | Desktop |
| --- | --- |
| 行走 · Move | WASD |
| 環顧 · Look | Mouse or drag |
| 互動 · Interact | E or click |
| 手電筒 · Flashlight | F |
| 拉近 · Look closer | Hold right click |
| 快步 · Walk faster | Shift |
| 蹲下 · Crouch | C |
| 暫停及設定 · Pause and settings | Esc |

手機左側滑動移動，右側滑動環顧，輕觸互動提示。右上角的蹲下鍵可切換姿勢。建議橫向遊玩。
On touch screens, drag on the left to move and on the right to look. Tap a prompt to interact. Tap the crouch icon at the top right to duck or stand up. Landscape works best.

敲閘時可能聽到粵語粗口。遊戲包含突發聲響及閃爍燈光。

Contains Cantonese swearing, unsettling sounds and flickering lights. Reduce flicker and camera bob in Settings. Requires WebGL 2. If the in-app browser cannot start the game, open the link in your usual browser.

## 授權 · Licensing

- 原創程式碼採 [MIT](./game/LICENSE)。歡迎修改、重新發佈及商用，請保留授權和著作權聲明。
- 原創劇情、對白文字及故事創作包採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)。歡迎改編和商用，請標示 Nailai-AI-DLL《九龍寨城》、附上原作與授權連結並註明變更。
- 以上授權不涵蓋獨立媒體檔、標誌及第三方作品。請參閱[製作名單](./credits.txt)，發佈前確認素材使用權或換成自己的素材。

Original code is licensed under [MIT](./game/LICENSE). Original story and dialogue text and the story kit are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Commercial adaptations are welcome. Credit [KOWLOON by Nailai-AI-DLL](https://github.com/Nailai-AI-DLL/kowloon), link the license and indicate changes. Separate media, logos and third-party works are excluded from these grants. Check [credits](./credits.txt) and replace assets where needed.
