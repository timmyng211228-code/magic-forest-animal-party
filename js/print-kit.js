/* ==========================================================================
   Pure Phonics A4 Printable Learning Kit Generator (4D)
   - Full a–z Single-Story Preschool Handwritten Four-Line Tracing (SATPIN groups)
   - CVC Blending Flashcards (Red-Vowel / Blue-Consonant + Sound Buttons ●/▬)
   - CVC Word Four-Line Tracing Sheets
   - Montessori Cut-Out Moveable Alphabet (Red Vowels + Blue Consonants + Digraphs)
   - Age 3 / 4 / 5 Phonics Worksheets & Parent Phoneme Guide Card
   - Full Color (Red-Blue 4-line) vs. Ink-Saver B&W (Gray-Black 4-line)
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const KIT_OPTIONS = [
    { id: 'az_tracing', title: '✍️ a–z 單層手寫四線描紅', sub: 'SATPIN 分組 4 張 A4 · 單層 a/g 筆順起點' },
    { id: 'cvc_flashcards', title: '🃏 CVC 拼讀字卡（含音素點）', sub: '12 張紅母音藍子音字卡＋Sound Buttons' },
    { id: 'cvc_tracing', title: '✏️ CVC 單字四線描紅紙', sub: '10 個經典短母音單字描紅（2 張 A4）' },
    { id: 'moveable_alpha', title: '✂️ 蒙特梭利剪貼可動字母表', sub: '紅母音＋藍子音＋sh/ch/th/ee/oo/ck 拼字卡' },
    { id: 'phonics_ws', title: '📝 分齡 Phonics 練習紙', sub: 'Age 3 / 4 / 5 獨立選擇 · 首音／押韻／短母音' },
    { id: 'parent_guide', title: '💬 家長 Phonics 音素與口訣卡', sub: '26 字母＋6 雙字母發音小貼士與陪讀金句' }
  ];

  let selectedKit = 'az_tracing';
  let inkSaver = false;
  let worksheetAge = 4;

  function usePhonicsFlag() {
    return MF.State ? MF.State.get().settings.phonicsColors : true;
  }

  function phonicsHtml(word, showSoundButtons) {
    return MF.Data.renderPhonicsWord(word, {
      usePhonicsColors: usePhonicsFlag(),
      showSoundButtons: Boolean(showSoundButtons),
      detectTricky: true
    });
  }

  // 1. Full a–z Single-Story Lowercase Four-Line Tracing (4 A4 sheets by SATPIN groups!)
  function renderAzTracingPages(isInkSaver) {
    const groups = [
      { title: 'Group 1 — SATPIN (s, a, t, p, i, n)', list: ['s', 'a', 't', 'p', 'i', 'n'] },
      { title: 'Group 2 — C K E H R M D', list: ['c', 'k', 'e', 'h', 'r', 'm', 'd'] },
      { title: 'Group 3 — G O U L F B', list: ['g', 'o', 'u', 'l', 'f', 'b'] },
      { title: 'Group 4 — J Z W V Y X Q', list: ['j', 'z', 'w', 'v', 'y', 'x', 'q'] }
    ];
    const usePh = usePhonicsFlag();

    return groups.map((grp) => {
      const rows = grp.list.map((ch) => {
        const snd = MF.Data.findSound(ch);
        return `
          <div class="tracing-row compact-az">
            <div class="tracing-left">
              <div style="width:36px;height:36px">${MF.SVGs.item(snd ? snd.svgKey : 'sun', { cls: 'print-icon-svg' })}</div>
              <div class="tracing-kw-label">${snd ? `${snd.ipa} ${snd.keyword}` : ch}</div>
            </div>
            <div>${MF.SVGs.renderFourLineTracingStrip(ch, isInkSaver, { usePhonicsColors: usePh })}</div>
          </div>
        `;
      }).join('');

      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Phonics Tracing — ${grp.title}</h1>
            <span class="a4-sub">單層小寫手寫四線三格 · ${isInkSaver ? '省墨灰黑版' : '紅藍彩繪版'}</span>
          </div>
          <div class="tracing-rows compact-rows">${rows}</div>
        </section>
      `;
    }).join('');
  }

  // 2. CVC Blending Flashcards with Sound Buttons (12 cards across 2 A4 sheets)
  function renderCvcFlashcards(isInkSaver) {
    const picks = ['cat', 'hat', 'dog', 'log', 'sun', 'bus', 'pig', 'cup', 'bed', 'hen', 'ship', 'fish']
      .map((w) => MF.Data.CVC_WORDS.find((x) => x.word === w))
      .filter(Boolean);

    function makeSheet(slice, label) {
      const cards = slice.map((w) => `
        <div class="print-flashcard">
          <div class="print-fc-top">
            <span class="print-fc-word">${phonicsHtml(w.word, true)}</span>
            <span style="font-size:10pt;color:#6B5A4D;font-weight:700">${w.zh}</span>
          </div>
          <div style="width:66px;height:66px;margin-top:4px">${MF.SVGs.item(w.svgKey, { cls: 'print-icon-svg' })}</div>
        </div>
      `).join('');

      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Phonics CVC Blending Flashcards (${label})</h1>
            <span class="a4-sub">沿虛線剪開 · 點底部音素點（●/▬）拼讀</span>
          </div>
          <div class="print-cards-grid">${cards}</div>
        </section>
      `;
    }
    return makeSheet(picks.slice(0, 6), 'Set 1') + makeSheet(picks.slice(6, 12), 'Set 2');
  }

  // 3. CVC Word Four-Line Tracing Sheets (10 words across 2 spacious A4 pages)
  function renderCvcTracingPages(isInkSaver) {
    const words = ['cat', 'sun', 'pig', 'dog', 'bus', 'hat', 'bed', 'cup', 'hen', 'fox']
      .map((w) => MF.Data.CVC_WORDS.find((x) => x.word === w))
      .filter(Boolean);
    const usePh = usePhonicsFlag();

    function makeSheet(slice, label) {
      const rows = slice.map((w) => `
        <div class="tracing-row">
          <div class="tracing-left">
            <div style="width:44px;height:44px">${MF.SVGs.item(w.svgKey, { cls: 'print-icon-svg' })}</div>
            <div class="tracing-kw-label">${w.word} (${w.zh})</div>
          </div>
          <div>${MF.SVGs.renderFourLineTracingStrip(w.word, isInkSaver, { usePhonicsColors: usePh })}</div>
        </div>
      `).join('');

      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>CVC Word Tracing (${label})</h1>
            <span class="a4-sub">短母音 CVC 單層手寫四線描紅 · ${isInkSaver ? '省墨版' : '紅藍彩繪版'}</span>
          </div>
          <div class="tracing-rows">${rows}</div>
        </section>
      `;
    }
    return makeSheet(words.slice(0, 5), 'Page 1: cat – bus') + makeSheet(words.slice(5, 10), 'Page 2: hat – fox');
  }

  // 4. Montessori Cut-Out Moveable Alphabet (Red Vowels + Blue Consonants + Digraphs)
  function renderMoveableAlphabet(isInkSaver) {
    const usePh = usePhonicsFlag() && !isInkSaver;
    // Duplicate vowels so kids can build multiple words side-by-side!
    const tileList = [
      'a', 'e', 'i', 'o', 'u', 'a', 'e', 'i', 'o', 'u',
      's', 't', 'p', 'n', 'c', 'k', 'h', 'r', 'm', 'd',
      'g', 'l', 'f', 'b', 'j', 'z', 'w', 'v', 'y', 'x', 'q',
      'sh', 'ch', 'th', 'ee', 'oo', 'ck'
    ];

    function makeSheet(slice, label) {
      const tiles = slice.map((g) => {
        const snd = MF.Data.findSound(g);
        const isV = snd && snd.isVowel;
        return `
          <div class="token-tile moveable-tile${isV ? ' vowel-cut' : ''}">
            ${MF.SVGs.renderLetterTileSvg(g, { usePhonicsColors: usePh, showSoundButton: true, size: 54 })}
            <span>${snd ? snd.ipa : ''}</span>
          </div>
        `;
      }).join('');

      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Montessori Moveable Alphabet (${label})</h1>
            <span class="a4-sub">沿虛線剪開 · 紅母音／藍子音單層手寫字母拼字桌遊</span>
          </div>
          <div class="tokens-grid">${tiles}</div>
        </section>
      `;
    }
    return makeSheet(tileList.slice(0, 20), 'Vowels & Core Consonants') + makeSheet(tileList.slice(20), 'Consonants & Digraphs');
  }

  // 5. Age-Tiered Pure Phonics Worksheets (Age 3 / 4 / 5)
  function renderPhonicsWorksheet(age, isInkSaver) {
    if (age === 3) {
      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Age 3 Sprout — First Sounds &amp; Rhyming Friends</h1>
            <span class="a4-sub">3 歲萌芽 Phonics 練習紙</span>
          </div>
          <div class="ws-section">
            <h2>1. Circle the First Sound (圈出正確的字首字母)</h2>
            <div class="ws-row"><div style="display:flex;align-items:center;gap:10px"><span style="width:42px;height:42px">${MF.SVGs.item('sun', { cls: 'print-icon-svg' })}</span><strong>sun</strong></div><div class="ws-circle-choices"><span>s</span><span>t</span><span>p</span></div></div>
            <div class="ws-row"><div style="display:flex;align-items:center;gap:10px"><span style="width:42px;height:42px">${MF.SVGs.item('ant', { cls: 'print-icon-svg' })}</span><strong>ant</strong></div><div class="ws-circle-choices"><span>n</span><span>a</span><span>s</span></div></div>
            <div class="ws-row"><div style="display:flex;align-items:center;gap:10px"><span style="width:42px;height:42px">${MF.SVGs.item('pig', { cls: 'print-icon-svg' })}</span><strong>pig</strong></div><div class="ws-circle-choices"><span>p</span><span>i</span><span>t</span></div></div>
          </div>
          <div class="ws-section">
            <h2>2. Draw a Line to the Rhyming Friend (把押韻的好朋友連起來)</h2>
            <div class="ws-row">
              <div style="display:flex;align-items:center;gap:8px"><span style="width:42px;height:42px">${MF.SVGs.item('cat', { cls: 'print-icon-svg' })}</span><strong>cat</strong></div>
              <div style="display:flex;align-items:center;gap:8px"><strong>log</strong><span style="width:42px;height:42px">${MF.SVGs.item('log', { cls: 'print-icon-svg' })}</span></div>
            </div>
            <div class="ws-row">
              <div style="display:flex;align-items:center;gap:8px"><span style="width:42px;height:42px">${MF.SVGs.item('dog', { cls: 'print-icon-svg' })}</span><strong>dog</strong></div>
              <div style="display:flex;align-items:center;gap:8px"><strong>bun</strong><span style="width:42px;height:42px">${MF.SVGs.item('bun', { cls: 'print-icon-svg' })}</span></div>
            </div>
            <div class="ws-row">
              <div style="display:flex;align-items:center;gap:8px"><span style="width:42px;height:42px">${MF.SVGs.item('sun', { cls: 'print-icon-svg' })}</span><strong>sun</strong></div>
              <div style="display:flex;align-items:center;gap:8px"><strong>hat</strong><span style="width:42px;height:42px">${MF.SVGs.item('hat', { cls: 'print-icon-svg' })}</span></div>
            </div>
          </div>
        </section>
      `;
    }

    if (age === 4) {
      return `
        <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
          <div class="a4-header">
            <h1>Age 4 Bloom — CVC Blending &amp; Rhyming Odd-One-Out</h1>
            <span class="a4-sub">4 歲綻放 Phonics 練習紙</span>
          </div>
          <div class="ws-section">
            <h2>1. Read &amp; Match the CVC Word to the Picture (拼讀單字並連線配圖)</h2>
            <div class="ws-row"><span style="font-size:17pt;font-weight:900">${phonicsHtml('bus', true)}</span><span style="width:46px;height:46px">${MF.SVGs.item('dog', { cls: 'print-icon-svg' })}</span></div>
            <div class="ws-row"><span style="font-size:17pt;font-weight:900">${phonicsHtml('dog', true)}</span><span style="width:46px;height:46px">${MF.SVGs.item('hat', { cls: 'print-icon-svg' })}</span></div>
            <div class="ws-row"><span style="font-size:17pt;font-weight:900">${phonicsHtml('hat', true)}</span><span style="width:46px;height:46px">${MF.SVGs.item('bus', { cls: 'print-icon-svg' })}</span></div>
          </div>
          <div class="ws-section">
            <h2>2. Cross Out the One That Does NOT Rhyme (劃掉不押韻的圖片)</h2>
            <div class="ws-row" style="justify-content:space-around">
              <span style="width:48px;height:48px">${MF.SVGs.item('cat', { cls: 'print-icon-svg' })}</span>
              <span style="width:48px;height:48px">${MF.SVGs.item('hat', { cls: 'print-icon-svg' })}</span>
              <span style="width:48px;height:48px">${MF.SVGs.item('pig', { cls: 'print-icon-svg' })}</span>
              <span style="width:48px;height:48px">${MF.SVGs.item('bat', { cls: 'print-icon-svg' })}</span>
            </div>
          </div>
        </section>
      `;
    }

    // Age 5 Oak
    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Age 5 Oak — Short Vowels (a e i o u) &amp; Digraphs</h1>
          <span class="a4-sub">5 歲大樹進階 Phonics 練習紙</span>
        </div>
        <div class="ws-section">
          <h2>1. Write the Missing Short Vowel: a, e, i, o, u (填入中間短母音)</h2>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('cat', { cls: 'print-icon-svg' })}</span><span style="font-size:18pt;font-weight:900">c ___ t</span></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('bed', { cls: 'print-icon-svg' })}</span><span style="font-size:18pt;font-weight:900">b ___ d</span></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('pig', { cls: 'print-icon-svg' })}</span><span style="font-size:18pt;font-weight:900">p ___ g</span></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('dog', { cls: 'print-icon-svg' })}</span><span style="font-size:18pt;font-weight:900">d ___ g</span></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('bus', { cls: 'print-icon-svg' })}</span><span style="font-size:18pt;font-weight:900">b ___ s</span></div>
        </div>
        <div class="ws-section">
          <h2>2. Circle the Digraph Sound (圈出雙字母音：sh / ch / ee / oo / ck)</h2>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('ship', { cls: 'print-icon-svg' })}</span><div class="ws-circle-choices"><span>sh</span><span>ch</span><span>th</span></div></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('bee', { cls: 'print-icon-svg' })}</span><div class="ws-circle-choices"><span>ee</span><span>oo</span><span>ck</span></div></div>
          <div class="ws-row"><span style="width:44px;height:44px">${MF.SVGs.item('duck', { cls: 'print-icon-svg' })}</span><div class="ws-circle-choices"><span>sh</span><span>ck</span><span>th</span></div></div>
        </div>
      </section>
    `;
  }

  // 6. Parent Phonics Sound Tips & Co-Play Phrase Sheet
  function renderParentGuideSheet(isInkSaver) {
    const phraseRows = MF.Data.PARENT_COPLAY_PHRASES.map((p) => `
      <tr>
        <td><strong>${MF.Data.escapeHtml(p.scene)}</strong></td>
        <td><strong>${MF.Data.escapeHtml(p.en)}</strong></td>
        <td>${MF.Data.escapeHtml(p.zh)}</td>
      </tr>
    `).join('');

    const soundRows = MF.Data.PHONICS_SOUNDS.filter((s) => s.group === 1 || s.group === 5).map((s) => `
      <tr>
        <td><strong>${s.grapheme}</strong> (${s.ipa})</td>
        <td><strong>${s.keyword}</strong></td>
        <td>${MF.Data.escapeHtml(s.tipZh)}</td>
      </tr>
    `).join('');

    return `
      <section class="a4-sheet${isInkSaver ? ' ink-saver' : ''}">
        <div class="a4-header">
          <h1>Parent Phonics Sound Guide &amp; Co-Play Phrases</h1>
          <span class="a4-sub">家長自然拼讀發音重點（SATPIN ＋ Digraphs）與陪讀金句</span>
        </div>
        <table class="phrase-table" style="margin-bottom:8mm">
          <thead>
            <tr><th style="width:20%">核心音素</th><th style="width:18%">代表字</th><th style="width:62%">發音技巧小貼士（避免尾音拖長）</th></tr>
          </thead>
          <tbody>${soundRows}</tbody>
        </table>
        <table class="phrase-table">
          <thead>
            <tr><th style="width:24%">情境</th><th style="width:44%">推薦英語陪讀句子</th><th style="width:32%">繁體中文對照</th></tr>
          </thead>
          <tbody>${phraseRows}</tbody>
        </table>
      </section>
    `;
  }

  function buildKitHtml(kitId, isInkSaver, wsAge) {
    switch (kitId) {
      case 'az_tracing': return renderAzTracingPages(isInkSaver);
      case 'cvc_flashcards': return renderCvcFlashcards(isInkSaver);
      case 'cvc_tracing': return renderCvcTracingPages(isInkSaver);
      case 'moveable_alpha': return renderMoveableAlphabet(isInkSaver);
      case 'phonics_ws': return renderPhonicsWorksheet(wsAge || 4, isInkSaver);
      case 'parent_guide': return renderParentGuideSheet(isInkSaver);
      default: return renderAzTracingPages(isInkSaver);
    }
  }

  function renderTabPanel(container) {
    const optsHtml = KIT_OPTIONS.map((k) => `
      <button type="button" class="print-kit-option${k.id === selectedKit ? ' active' : ''}" data-kit="${k.id}">
        ${k.title}
        <small>${k.sub}</small>
      </button>
    `).join('');

    const agePickerHtml = selectedKit === 'phonics_ws'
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
