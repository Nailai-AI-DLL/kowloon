# 01-R20 城寨夜色

第一章以 70% 紀錄色與 30% 暖色印片混合。渲染器 grade 值 0、1、-1、0.3 分別為紀錄、暖調、冷暗與交付版。進樓梯時淡出，劇情斷電及減少閃爍時鎖住視角曝光。間接色為原烘焙與局部近似，沒有額外的光線追蹤。反射、玻璃與陰影使用簡化索引，共用原頂點，主畫面保留完整索引。低於標準畫質會減少微粒和反射解析度。陰影簡化可能影響纖細鐵件的投影。

保留原 WebP 和離線封裝。網頁先請求街道與住宅，再請求天井與工場。四包完成後開放章節選擇，因為標題畫面也需要後面的室內場景。沒有導入 KTX2 或按章卸載。貼圖容量按共用庫的 RGBA8 尺寸與 mip 層估算，不包含 framebuffer、頂點或 CPU 端影像。

## 重測

在 .cache/r20/base 放入 01-R16 的 src、public、index.html 和 vite.config.ts。依序執行下列命令。兩次 street-review 避免與轉檔工作同時跑。

```sh
node tools/street-review.mjs before 20
node tools/street-review.mjs after 20
node tools/street-report.mjs
node tools/night-walk.mjs before
node tools/night-walk.mjs after
node tools/night-film.mjs
node tools/night-grade.mjs
node tools/chapter-light.mjs
node tools/light-review.mjs
node tools/street-encounters.mjs
```

輸出在 releases/01-R20。影片需要 ffmpeg 及中文字型。路線固定 31 秒，每半邊為 960 × 540 ，相同時間、鏡頭與光束。不錄聲音，不代表實機幀率。34 組鏡位各有兩種光束狀態，每個條件先預熱八幀。同步讀回 GPU 像素，聚合樣本分位數。插入的六個近景在 JSON 的前十二列。原有 28 鏡位比較從第十三列開始。
