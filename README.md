# Magic Forest Phonics Party（魔法森林自然拼讀派對）

為 **三至五歲** 幼童設計的 **純 Phonics（自然拼讀）英語互動網頁遊戲**，零外部依賴，專為 **iPhone 直向螢幕 Safari** 及平板／電腦優化。

## 核心教學特色
- **6 大純 Phonics 森林站 × 3 階分齡（18 種玩法）**：
  1. **Bear's Sound Garden**：SATPIN 起步小寫純音素 → 全 26 字母與大小寫配對 → 雙字母 Digraphs（`sh, ch, th, ee, oo, ck`）
  2. **Squirrel's First & Last**：字首音同音配圖 → 字首字母配對 → 字尾音與雙字母尾音辨識
  3. **Owl's Blending Train**：拼讀小火車雙重互動（按 `Listen`／火車頭慢速逐音拆讀再連讀；單點每節車廂聽獨立音素）→ 5 歲組裝 CVC 與 Digraph 火車
  4. **Bunny's Rhyming Meadow**：押韻好朋友配對 → 押韻找不同 → Word Families 字族拼搭（`-at, -an, -ig, -op, -ug`）
  5. **Fox's Vowel Bakery**：拍手小鼓數音節（1–2 拍）→ 拆音發音泡泡 → 短母音 `a / e / i / o / u` 填空烘焙
  6. **Forest Story Lanterns**：聽詞尋寶 → 高頻 Sight Words 與 **❤️ Tricky Heart Words**（`the, to, my, a, I, you`）→ 可拼讀小短句配圖
- **螢幕與紙本 100% 字形統一**：遊戲內大字母磚與 A4 四線描紅全面採用 **單層手寫 SVG 小寫字形**（特別係單層 `a` 與 `g`）及蒙特梭利 **紅母音／藍子音** 配色＋Sound Buttons（`●` / `▬`）
- **iPhone Safari 強化音訊**：預設英式發音（`en-GB`）可切換美式（`en-US`），內建 `audioSession='playback'` 與記憶體 PCM WAV 木琴／拍手音效，無循環背景音樂
- **無壓力正向回饋與貼紙冊**：零倒數、不扣分、連錯 2 次暖金光暈引導；18 枚 Phonics 主貼紙＋3 里程碑＋12 款重玩隨機森林裝飾貼紙
- **家長儀表板與 6 套純 Phonics A4 列印中心**：兩位數加法＋2 秒長按鎖、6 軸 Phonics 雷達圖、A–Z＋雙字母互動音素牆、柔性護眼休息計時器、JSON 備份／還原，以及 `a–z` 單層手寫四線描紅、CVC 字卡與描紅、蒙特梭利剪貼可動字母表

## 本地測試與打包
```bash
node tests/run-tests.js
python3 build-standalone.py
```

## iPhone 遊玩小貼士
- 直接用 **Safari** 開啟：https://timmyng211228-code.github.io/magic-forest-animal-party/
- 撳下方「**分享 → 加入主畫面**」即可變身全螢幕 App，亦可先點首頁左上角黃色 **`🔊`** 按鈕測試木琴與英語發音。
