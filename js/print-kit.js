/* ==========================================================================
   A4 Printable Learning Kit Generator (4D)
   - Synchronized Montessori Red-Vowel / Blue-Consonant Phonics on Flashcards
   - Single-Story Preschool Handwritten SVG Four-Line Tracing (one–ten)
   - Full Color vs. Ink-Saver B&W Modes
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const KIT_OPTIONS = [
    { id: 'tracing', title: '✍️ one–ten 四線描紅紙', sub: '單層手寫 SVG · 分 1–5 與 6–10 兩張 A4' },
    { id: 'flashcards_num', title: '🔢 Numbers 1–10 字卡', sub: '紅母音藍子音＋十格盤圓點＋裁切虛線' },
    { id: 'flashcards_concepts', title: '🔷 形狀顏色與對比字卡', sub: 'Phonics 同步雙色 · 圓方三角／大小多寡' },
    { id: 'worksheets_age', title: '📝 分齡數理邏輯練習紙', sub: 'Age 3 / 4 / 5 獨立選擇 · 數數／規律／迷宮' },
    { id: 'sorting_tokens', title: '✂️ 剪貼分類操作圖卡', sub: '16 張紅黃藍綠形狀大小卡 · 無螢幕桌遊' },
    { id: 'coplay_phrases', title: '💬 家長英語共玩金句卡', sub: '日常陪玩提問中英對照表' }
  ];

  let selectedKit = 'tracing';
  let inkSaver = false;
  let worksheetAge = 4;

  function phonicsHtml(word) {
    const usePhonics = MF.State ? MF.State.get().settings.phonicsColors : true;
    return MF.Data.renderPhonicsWord(word, { usePhonicsColors: usePhonics, emphasizeFirst: true });
  }

  function renderTenFramePrint(count) {
    let cells = '';
    for (let i = 0; i < 10; i++) {
      cells += `<div class="print-tf-cell">${i < count ? '<span class="print-tf-dot"></span>' : ''}</div>`;
    }
    return `<div class="print-tenframe">${cells}</div>`;
  }

  function renderTracingPages(isInkSaver) {
    const fruitCycle = ['strawberry', 'apple', 'blueberry', 'acorn', 'cookie'];

    function makeSheet(nums, pageLabel) {
      let rows = '';
      nums.forEach((n, idx) => {
        const word = MF.Data.NUMBER_WORDS[n];
        const fruit = fruitCycle[idx % fruitCycle.length];
        let fruitsHtml = '';
        for (let i = 0; i < n; i++) {
          fruitsHtml += MF.SVGs.item(fruit, { cls: 'print-icon-svg' });
        }
        rows += `
          <div class="tracing-row">
            <div class="tracing-left">
              <div class="tracing-num-big">${n}</div>
              <div class="tracing-fruits">${fruitsHtml}</div>
            </div>
            <div>${MF.SVGs.renderFourLineTracingStrip(word, isInkSaver)}</div>
          </div>
        `;
      });

      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Magic Forest — Number Words Tracing (${pageLabel})</h1>
            <span class="a4-sub">四線三格單層手寫描紅 · ${isInkSaver ? '省墨黑白版' : '紅藍彩繪版'}</span>
          </div>
          <div class="tracing-rows">${rows}</div>
        </section>
      `;
    }

    return makeSheet([1, 2, 3, 4, 5], 'one – five') + makeSheet([6, 7, 8, 9, 10], 'six – ten');
  }

  function renderNumberFlashcards(isInkSaver) {
    const fruits = ['strawberry', 'apple', 'blueberry', 'acorn', 'cookie'];
    function makeSheet(nums, label) {
      let cards = '';
      nums.forEach((n, i) => {
        const word = MF.Data.NUMBER_WORDS[n];
        cards += `
          <div class="print-flashcard">
            <div class="print-fc-top">
              <span class="print-fc-num">${n}</span>
              <span class="print-fc-word">${phonicsHtml(word)}</span>
            </div>
            <div class="print-fc-visual">
              ${renderTenFramePrint(n)}
              <div style="width:44px;height:44px">${MF.SVGs.item(fruits[i % fruits.length], { cls: 'print-icon-svg' })}</div>
            </div>
          </div>
        `;
      });
      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Numbers Flashcards (${label})</h1>
            <span class="a4-sub">沿虛線剪開 · Phonics 紅母音／藍子音同步</span>
          </div>
          <div class="print-cards-grid">${cards}</div>
        </section>
      `;
    }
    return makeSheet([1, 2, 3, 4, 5, 6], '1–6') + makeSheet([7, 8, 9, 10], '7–10');
  }

  function renderConceptFlashcards(isInkSaver) {
    const concepts = [
      { word: 'circle', zh: '圓形', svg: MF.SVGs.shape('circle', 'red', 1, 'print-icon-svg') },
      { word: 'square', zh: '正方形', svg: MF.SVGs.shape('square', 'blue', 1, 'print-icon-svg') },
      { word: 'triangle', zh: '三角形', svg: MF.SVGs.shape('triangle', 'green', 1, 'print-icon-svg') },
      { word: 'star', zh: '星形', svg: MF.SVGs.shape('star', 'yellow', 1, 'print-icon-svg') },
      { word: 'heart', zh: '心形', svg: MF.SVGs.shape('heart', 'red', 1, 'print-icon-svg') },
      { word: 'big', zh: '大', svg: MF.SVGs.item('pumpkin', { cls: 'print-icon-svg' }) },
      { word: 'small', zh: '小', svg: MF.SVGs.item('blueberry', { cls: 'print-icon-svg' }) },
      { word: 'more', zh: '更多', svg: MF.SVGs.item('strawberry', { cls: 'print-icon-svg' }) }
    ];
    let cards = '';
    concepts.forEach((c) => {
      cards += `
        <div class="print-flashcard">
          <div class="print-fc-top">
            <span class="print-fc-word">${phonicsHtml(c.word)}</span>
            <span style="font-size:10pt;color:#6B5A4D;font-weight:700">${c.zh}</span>
          </div>
          <div style="width:66px;height:66px;margin-top:4px">${c.svg}</div>
        </div>
      `;
    });
    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Shapes, Colours &amp; Opposites Cards</h1>
          <span class="a4-sub">沿虛線剪開 · Phonics 同步字卡</span>
        </div>
        <div class="print-cards-grid">${cards}</div>
      </section>
    `;
  }

  function renderAgeWorksheet(age, isInkSaver) {
    if (age === 3) {
      const iconRow = (item, n) => {
        let s = '<div style="display:flex;gap:5px">';
        for (let i = 0; i < n; i++) s += `<span style="width:32px;height:32px">${MF.SVGs.item(item, { cls: 'print-icon-svg' })}</span>`;
        return s + '</div>';
      };
      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Age 3 Sprout — Count, Pattern &amp; Odd-One-Out</h1>
            <span class="a4-sub">3 歲萌芽練習紙</span>
          </div>
          <div class="ws-section">
            <h2>1. Count &amp; Circle the Number (數一數，圈出正確數字)</h2>
            <div class="ws-row">${iconRow('strawberry', 3)}<div class="ws-circle-choices"><span>2</span><span>3</span><span>4</span></div></div>
            <div class="ws-row">${iconRow('apple', 5)}<div class="ws-circle-choices"><span>3</span><span>4</span><span>5</span></div></div>
            <div class="ws-row">${iconRow('acorn', 2)}<div class="ws-circle-choices"><span>1</span><span>2</span><span>3</span></div></div>
          </div>
          <div class="ws-section">
            <h2>2. What Comes Next? (ABAB 規律接龍，把最後一個畫出來)</h2>
            <div class="ws-row">
              <div style="display:flex;gap:10px;align-items:center">
                <span style="width:36px;height:36px">${MF.SVGs.shape('circle', 'red', 1, 'print-icon-svg')}</span>
                <span style="width:36px;height:36px">${MF.SVGs.shape('star', 'yellow', 1, 'print-icon-svg')}</span>
                <span style="width:36px;height:36px">${MF.SVGs.shape('circle', 'red', 1, 'print-icon-svg')}</span>
                <span style="width:36px;height:36px">${MF.SVGs.shape('star', 'yellow', 1, 'print-icon-svg')}</span>
                <span style="width:40px;height:40px;border:2px dashed #555;border-radius:8px;display:inline-block"></span>
              </div>
            </div>
          </div>
          <div class="ws-section">
            <h2>3. Circle the Odd One Out (圈出不同類的一個)</h2>
            <div class="ws-row" style="justify-content:space-around">
              <span style="width:46px;height:46px">${MF.SVGs.item('apple', { cls: 'print-icon-svg' })}</span>
              <span style="width:46px;height:46px">${MF.SVGs.item('strawberry', { cls: 'print-icon-svg' })}</span>
              <span style="width:46px;height:46px">${MF.SVGs.shape('square', 'blue', 1, 'print-icon-svg')}</span>
              <span style="width:46px;height:46px">${MF.SVGs.item('blueberry', { cls: 'print-icon-svg' })}</span>
            </div>
          </div>
        </section>
      `;
    }

    if (age === 4) {
      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Age 4 Bloom — Numbers 1–10, Patterns &amp; Maze</h1>
            <span class="a4-sub">4 歲綻放練習紙</span>
          </div>
          <div class="ws-section">
            <h2>1. Stepping Stones: Fill the Missing Numbers (填上缺少的數字)</h2>
            <div class="ws-row" style="justify-content:space-around;font-size:18pt;font-weight:900">
              <span>3</span><span>4</span><span style="border-bottom:2px solid #333;min-width:14mm;text-align:center">&nbsp;</span><span>6</span><span>7</span>
            </div>
            <div class="ws-row" style="justify-content:space-around;font-size:18pt;font-weight:900">
              <span>6</span><span style="border-bottom:2px solid #333;min-width:14mm;text-align:center">&nbsp;</span><span>8</span><span>9</span><span style="border-bottom:2px solid #333;min-width:14mm;text-align:center">&nbsp;</span>
            </div>
          </div>
          <div class="ws-section">
            <h2>2. AAB Pattern Garland (畫出最後一個形狀)</h2>
            <div class="ws-row">
              <div style="display:flex;gap:8px;align-items:center">
                <span style="width:34px;height:34px">${MF.SVGs.shape('triangle', 'green', 1, 'print-icon-svg')}</span>
                <span style="width:34px;height:34px">${MF.SVGs.shape('triangle', 'green', 1, 'print-icon-svg')}</span>
                <span style="width:34px;height:34px">${MF.SVGs.shape('heart', 'red', 1, 'print-icon-svg')}</span>
                <span style="width:34px;height:34px">${MF.SVGs.shape('triangle', 'green', 1, 'print-icon-svg')}</span>
                <span style="width:34px;height:34px">${MF.SVGs.shape('triangle', 'green', 1, 'print-icon-svg')}</span>
                <span style="width:38px;height:38px;border:2px dashed #555;border-radius:8px;display:inline-block"></span>
              </div>
            </div>
          </div>
          <div class="ws-section">
            <h2>3. Guide Fox to the Cake — Avoid Puddles! (畫路線幫小狐狸繞過水窪找蛋糕)</h2>
            <div style="display:grid;grid-template-columns:repeat(3,22mm);gap:2mm;margin:6px auto;width:fit-content">
              <div style="height:22mm;border:1.5px solid #444;display:flex;align-items:center;justify-content:center">${MF.SVGs.mascot('fox')}</div>
              <div style="height:22mm;border:1.5px solid #444;display:flex;align-items:center;justify-content:center">${MF.SVGs.item('puddle', { cls: 'print-icon-svg' })}</div>
              <div style="height:22mm;border:1.5px solid #444"></div>
              <div style="height:22mm;border:1.5px solid #444"></div>
              <div style="height:22mm;border:1.5px solid #444"></div>
              <div style="height:22mm;border:1.5px solid #444"></div>
              <div style="height:22mm;border:1.5px solid #444;display:flex;align-items:center;justify-content:center">${MF.SVGs.item('puddle', { cls: 'print-icon-svg' })}</div>
              <div style="height:22mm;border:1.5px solid #444"></div>
              <div style="height:22mm;border:1.5px solid #444;display:flex;align-items:center;justify-content:center">${MF.SVGs.item('cake', { cls: 'print-icon-svg' })}</div>
            </div>
          </div>
        </section>
      `;
    }

    // Age 5 Oak
    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Age 5 Oak — Make 10 Bonds &amp; Double-Attribute Logic</h1>
          <span class="a4-sub">5 歲大樹進階邏輯練習紙</span>
        </div>
        <div class="ws-section">
          <h2>1. Make 10! Draw the Missing Dots &amp; Write the Number (湊十練習)</h2>
          <div class="ws-row">${renderTenFramePrint(6)}<span style="font-size:15pt;font-weight:900">6 + ___ = 10</span></div>
          <div class="ws-row">${renderTenFramePrint(7)}<span style="font-size:15pt;font-weight:900">7 + ___ = 10</span></div>
          <div class="ws-row">${renderTenFramePrint(4)}<span style="font-size:15pt;font-weight:900">4 + ___ = 10</span></div>
        </div>
        <div class="ws-section">
          <h2>2. Double-Attribute Sorting Mat (搭配剪貼圖卡玩「大小 × 形狀」雙重分類)</h2>
          <div class="ws-matrix">
            <div>Attributes</div>
            <div>⭕ Circle (圓形)</div>
            <div>⭐ Star (星形)</div>
            <div>BIG (大)</div>
            <div></div>
            <div></div>
            <div>SMALL (小)</div>
            <div></div>
            <div></div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSortingTokens(isInkSaver) {
    const colors = ['red', 'blue', 'yellow', 'green'];
    const shapes = ['circle', 'square', 'triangle', 'star'];
    let tiles = '';
    for (let i = 0; i < 16; i++) {
      const c = colors[i % 4];
      const sh = shapes[Math.floor(i / 4) % 4];
      const isBig = i % 2 === 0;
      const sc = isBig ? 1.0 : 0.56;
      tiles += `
        <div class="token-tile">
          <div style="width:52px;height:52px">${MF.SVGs.shape(sh, c, sc, 'print-icon-svg')}</div>
          <span>${isBig ? 'Big' : 'Small'} ${c} ${sh}</span>
        </div>
      `;
    }
    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Cut-Out Logic Sorting Tokens (16 Tiles)</h1>
          <span class="a4-sub">沿虛線剪開 · 配合雙重屬性分類墊與規律接龍桌遊</span>
        </div>
        <div class="tokens-grid">${tiles}</div>
      </section>
    `;
  }

  function renderCoplayPhraseSheet(isInkSaver) {
    const rows = MF.Data.PARENT_COPLAY_PHRASES.map((p) => `
      <tr>
        <td><strong>${MF.Data.escapeHtml(p.scene)}</strong></td>
        <td><strong>${MF.Data.escapeHtml(p.en)}</strong></td>
        <td>${MF.Data.escapeHtml(p.zh)}</td>
      </tr>
    `).join('');
    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Parent Co-Play English Phrase Card</h1>
          <span class="a4-sub">家長日常陪玩英語金句對照卡（可貼於雪櫃或書桌旁）</span>
        </div>
        <table class="phrase-table">
          <thead>
            <tr><th style="width:24%">情境</th><th style="width:44%">推薦英語句子</th><th style="width:32%">繁體中文對照</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </section>
    `;
  }

  function buildKitHtml(kitId, isInkSaver, wsAge) {
    switch (kitId) {
      case 'tracing': return renderTracingPages(isInkSaver);
      case 'flashcards_num': return renderNumberFlashcards(isInkSaver);
      case 'flashcards_concepts': return renderConceptFlashcards(isInkSaver);
      case 'worksheets_age': return renderAgeWorksheet(wsAge || 4, isInkSaver);
      case 'sorting_tokens': return renderSortingTokens(isInkSaver);
      case 'coplay_phrases': return renderCoplayPhraseSheet(isInkSaver);
      default: return renderTracingPages(isInkSaver);
    }
  }

  function renderTabPanel(container) {
    const optsHtml = KIT_OPTIONS.map((k) => `
      <button type="button" class="print-kit-option${k.id === selectedKit ? ' active' : ''}" data-kit="${k.id}">
        ${k.title}
        <small>${k.sub}</small>
      </button>
    `).join('');

    const agePickerHtml = selectedKit === 'worksheets_age'
      ? `<div class="seg-control">
          ${[3, 4, 5].map((a) => `<button type="button" class="seg-btn${worksheetAge === a ? ' active' : ''}" data-ws-age="${a}">Age ${a}</button>`).join('')}
        </div>`
      : '';

    container.innerHTML = `
      <div class="print-toolbar">
        <div class="seg-control">
          <button type="button" class="seg-btn${!inkSaver ? ' active' : ''}" data-ink="color">🎨 彩繪繪本版（紅藍四線）</button>
          <button type="button" class="seg-btn${inkSaver ? ' active' : ''}" data-ink="bw">🖤 省墨線條版（灰黑四線）</button>
        </div>
        ${agePickerHtml}
        <button type="button" id="btn-do-print" class="primary-btn">🖨️ 列印此份 A4 套件</button>
      </div>
      <div class="print-kit-grid">${optsHtml}</div>
      <div class="print-preview-frame" id="print-preview-box">
        ${buildKitHtml(selectedKit, inkSaver, worksheetAge)}
      </div>
    `;

    container.querySelectorAll('[data-kit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedKit = btn.dataset.kit;
        renderTabPanel(container);
      });
    });

    container.querySelectorAll('[data-ink]').forEach((btn) => {
      btn.addEventListener('click', () => {
        inkSaver = btn.dataset.ink === 'bw';
        renderTabPanel(container);
      });
    });

    container.querySelectorAll('[data-ws-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        worksheetAge = Number(btn.dataset.wsAge);
        renderTabPanel(container);
      });
    });

    const printBtn = container.querySelector('#btn-do-print');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        const printRoot = document.getElementById('print-root');
        if (printRoot) {
          printRoot.innerHTML = buildKitHtml(selectedKit, inkSaver, worksheetAge);
        }
        window.print();
      });
    }
  }

  MF.PrintKit = {
    KIT_OPTIONS,
    buildKitHtml,
    renderTabPanel,
    preparePrintRoot(kitId, isInkSaver, wsAge) {
      const printRoot = document.getElementById('print-root');
      if (printRoot) {
        printRoot.innerHTML = buildKitHtml(kitId || selectedKit, isInkSaver !== undefined ? isInkSaver : inkSaver, wsAge || worksheetAge);
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
