/* ==========================================================================
   Parent Gate (2-Digit Addition + 2s Hold), 4-Tab Pure Phonics Dashboard (4C),
   6-Axis Phonics SVG Radar, A–Z + Digraphs Interactive Phoneme Wall, Eye-Care
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  let activeTab = 'overview';
  let currentProblem = null;
  let pendingUnlockAction = null;
  let holdRaf = null;
  let gateBound = false;
  let dashBound = false;
  let eyeCareBound = false;

  // ---------- 1. Anti-Child Parent Gate ----------
  function openGate(onSuccess) {
    bindGate();
    pendingUnlockAction = onSuccess || openDashboard;
    currentProblem = MF.State.generateGateProblem();
    document.getElementById('gate-question').textContent = currentProblem.text;
    const ansInput = document.getElementById('gate-answer');
    ansInput.value = '';
    document.getElementById('gate-error').classList.add('hidden');
    document.getElementById('modal-parent-gate').classList.remove('hidden');
    setTimeout(() => ansInput.focus(), 80);
  }

  function closeGate() {
    cancelHold();
    document.getElementById('modal-parent-gate').classList.add('hidden');
  }

  function succeedGate() {
    const cb = pendingUnlockAction;
    closeGate();
    if (cb) cb();
  }

  function cancelHold() {
    if (holdRaf) {
      cancelAnimationFrame(holdRaf);
      holdRaf = null;
    }
    const fg = document.getElementById('hold-ring-fg');
    if (fg) fg.style.strokeDashoffset = '113.1';
  }

  function bindGate() {
    if (gateBound) return;
    gateBound = true;

    document.getElementById('btn-gate-close').addEventListener('click', closeGate);
    const submitBtn = document.getElementById('btn-gate-submit');
    const ansInput = document.getElementById('gate-answer');

    function trySubmit() {
      const val = Number(ansInput.value);
      if (currentProblem && val === currentProblem.answer) {
        succeedGate();
      } else {
        document.getElementById('gate-error').classList.remove('hidden');
        ansInput.select();
      }
    }

    submitBtn.addEventListener('click', trySubmit);
    ansInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') trySubmit();
    });

    const holdBtn = document.getElementById('btn-gate-hold');
    const ringFg = document.getElementById('hold-ring-fg');
    const HOLD_MS = 2000;
    const CIRC = 113.1;

    holdBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      cancelHold();
      const start = performance.now();
      function step(now) {
        const p = Math.min(1, (now - start) / HOLD_MS);
        ringFg.style.strokeDashoffset = String(CIRC * (1 - p));
        if (p >= 1) {
          holdRaf = null;
          succeedGate();
        } else {
          holdRaf = requestAnimationFrame(step);
        }
      }
      holdRaf = requestAnimationFrame(step);
    });

    ['pointerup', 'pointerleave', 'pointercancel'].forEach((evt) => {
      holdBtn.addEventListener(evt, cancelHold);
    });
  }

  // ---------- 2. 6-Axis Phonics SVG Radar Chart ----------
  function computeSkillScores(stats) {
    return MF.Data.GAMES_META.map((g) => {
      const st = stats[g.id] || { roundsCompleted: 0, correctFirstTry: 0, totalAttempts: 0 };
      const acc = st.totalAttempts > 0 ? st.correctFirstTry / st.totalAttempts : 0;
      const exp = Math.min(1, st.roundsCompleted / 4);
      const score = st.roundsCompleted === 0 ? 0.18 : Math.min(1, 0.25 + exp * 0.45 + acc * 0.3);
      let badge = '🌱 探索中 Exploring';
      if (st.roundsCompleted >= 3 && acc >= 0.75) badge = '🌳 小達人 Confident';
      else if (st.roundsCompleted >= 1) badge = '🌸 進步中 Growing';
      return { id: g.id, label: g.skillZh, labelEn: g.skillEn, score, rounds: st.roundsCompleted, badge };
    });
  }

  function renderRadarSvg(scores) {
    const cx = 140;
    const cy = 128;
    const maxR = 82;
    const n = scores.length;

    function polar(i, r) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    }

    let rings = '';
    [0.33, 0.66, 1].forEach((f) => {
      const pts = scores.map((_, i) => polar(i, maxR * f).map((v) => v.toFixed(1)).join(',')).join(' ');
      rings += `<polygon points="${pts}" fill="none" stroke="#D9CBB5" stroke-width="1.4"/>`;
    });

    let axes = '';
    let labels = '';
    scores.forEach((s, i) => {
      const [x, y] = polar(i, maxR);
      axes += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#D9CBB5" stroke-width="1.2"/>`;
      const [lx, ly] = polar(i, maxR + 22);
      labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#423125">${s.label}</text>`;
    });

    const dataPts = scores.map((s, i) => polar(i, maxR * s.score).map((v) => v.toFixed(1)).join(',')).join(' ');
    const dots = scores.map((s, i) => {
      const [x, y] = polar(i, maxR * s.score);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#5C8E60" stroke="#FFFDF8" stroke-width="1.8"/>`;
    }).join('');

    return `
      <svg viewBox="0 0 280 258" style="width:100%;max-width:290px;margin:0 auto;display:block" role="img" aria-label="六大 Phonics 自然拼讀能力雷達圖">
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="rgba(92,142,96,0.28)" stroke="#436E47" stroke-width="2.5" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  // ---------- 3. Parent Dashboard Tabs ----------
  function openDashboard() {
    bindDashboard();
    document.getElementById('modal-parent').classList.remove('hidden');
    renderActiveTab();
  }

  function closeDashboard() {
    document.getElementById('modal-parent').classList.add('hidden');
    if (MF.App) MF.App.refreshAllDisplays();
  }

  function bindDashboard() {
    if (dashBound) return;
    dashBound = true;
    document.getElementById('btn-parent-close').addEventListener('click', closeDashboard);
    document.querySelectorAll('.parent-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.ptab;
        document.querySelectorAll('.parent-tab').forEach((t) => t.classList.toggle('active', t === btn));
        renderActiveTab();
      });
    });
  }

  function renderActiveTab() {
    const body = document.getElementById('parent-tab-body');
    if (!body) return;
    if (activeTab === 'overview') renderOverviewTab(body);
    else if (activeTab === 'coplay') renderCoplayTab(body);
    else if (activeTab === 'settings') renderSettingsTab(body);
    else if (activeTab === 'print') MF.PrintKit.renderTabPanel(body);
  }

  function renderOverviewTab(body) {
    const st = MF.State.get();
    const scores = computeSkillScores(st.stats);
    const totalRounds = scores.reduce((a, b) => a + b.rounds, 0);
    const usePhonics = st.settings.phonicsColors;

    const barsHtml = scores.map((s) => `
      <div class="skill-bar-row">
        <div class="skill-bar-top">
          <span>${s.label} (${s.labelEn})</span>
          <span>${s.badge} · ${s.rounds} 回合</span>
        </div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width:${Math.round(s.score * 100)}%"></div></div>
      </div>
    `).join('');

    // Complete A–Z + 6 Digraphs Interactive Phoneme Wall
    const wallList = MF.Data.getSoundsByAzOrder();
    const wallHtml = wallList.map((snd) => {
      const heard = st.phonemesHeard[snd.grapheme] || 0;
      return `
        <button type="button" class="phoneme-wall-card" data-speak-phoneme="${snd.grapheme}" title="${MF.Data.escapeHtml(snd.tipZh)}">
          ${MF.SVGs.renderLetterTileSvg(snd.grapheme, { usePhonicsColors: usePhonics, showSoundButton: true, size: 42 })}
          <span class="pw-ipa">${snd.ipa}</span>
          <span class="pw-kw">🔊 ${snd.keyword}${heard > 0 ? ` · ${heard}` : ''}</span>
        </button>
      `;
    }).join('');

    // Sight Words & Tricky Words reference
    const sightHtml = MF.Data.SIGHT_WORDS.map((w) => `
      <button type="button" class="vocab-card" data-speak-word="${w.word}">
        <span class="vocab-card-word">${MF.Data.renderPhonicsWord(w.word, { usePhonicsColors: usePhonics, showSoundButtons: !w.tricky, detectTricky: true })}</span>
        <span class="vocab-card-meta">${w.zh} · ${w.tricky ? '❤️ Tricky 一眼記住' : '可拼讀常見字'}</span>
      </button>
    `).join('');

    body.innerHTML = `
      <div class="parent-grid-2">
        <div class="parent-panel">
          <h3>🎯 六大 Phonics 自然拼讀雷達圖</h3>
          ${renderRadarSvg(scores)}
          <p style="text-align:center;font-size:0.86rem;color:#746051;margin:6px 0 0">
            已完成 <strong>${totalRounds}</strong> 個回合 · ⭐ <strong>${st.stickers.shinyStars}</strong> 閃亮星章 · 貼紙 <strong>${st.stickers.unlockedIds.length}</strong> 枚
          </p>
        </div>
        <div class="parent-panel">
          <h3>📈 各項拼讀能力正向進度</h3>
          ${barsHtml}
        </div>
      </div>

      <div class="parent-panel" style="margin-top:16px">
        <h3>🔤 A–Z ＋ 雙字母互動音素牆（單層手寫字形 · 點擊聽純音素＋關鍵詞）</h3>
        <div class="phoneme-wall-grid">${wallHtml}</div>
      </div>

      <div class="parent-panel" style="margin-top:16px">
        <h3>❤️ Sight Words 與 Tricky 常見字（點擊試聽）</h3>
        <div class="vocab-grid">${sightHtml}</div>
      </div>
    `;

    body.querySelectorAll('[data-speak-phoneme]').forEach((card) => {
      card.addEventListener('click', () => {
        MF.Audio.speakPhoneme(card.dataset.speakPhoneme, true);
      });
    });

    body.querySelectorAll('[data-speak-word]').forEach((card) => {
      card.addEventListener('click', () => {
        MF.Audio.playTap();
        MF.Audio.speak(card.dataset.speakWord);
      });
    });
  }

  function renderCoplayTab(body) {
    const cards = MF.Data.GAMES_META.map((g) => `
      <div class="coplay-card">
        <h4>${g.titleZh}（${g.titleEn}）— ${g.coplayHk.title}</h4>
        <p>${g.coplayHk.activity}</p>
        <div class="coplay-quote">🗣️ 英語陪讀示範：${g.coplayHk.phrase}</div>
      </div>
    `).join('');
    body.innerHTML = `
      <p style="margin-top:0;font-size:0.92rem;color:#746051">結合香港日常生活的無螢幕 Phonics 親子延伸遊戲（坐車、茶餐廳、沖涼、睡前繪本都玩到）：</p>
      ${cards}
    `;
  }

  function renderSettingsTab(body) {
    const s = MF.State.get().settings;
    const voices = MF.Audio.getEnglishVoices(s.accent);
    const remSec = MF.State.getEyeCareRemainingSeconds();
    const remLabel = remSec === null
      ? '已關閉'
      : `${Math.floor(remSec / 60)} 分 ${String(remSec % 60).padStart(2, '0')} 秒後柔性提醒`;

    const voiceOptions = [
      `<option value="">自動推薦清脆${s.accent === 'en-GB' ? '英式' : '美式'}女聲</option>`,
      ...voices.map((v) => `<option value="${MF.Data.escapeHtml(v.name)}"${s.voiceName === v.name ? ' selected' : ''}>${MF.Data.escapeHtml(v.name)} (${v.lang})</option>`)
    ].join('');

    body.innerHTML = `
      <div class="parent-panel">
        <div class="setting-row">
          <div>
            <span class="setting-label">🗣️ 英語發音口音</span>
            <span class="setting-sub">預設英式清脆女聲（en-GB），貼近香港幼稚園 Phonics 課程</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.accent === 'en-GB' ? ' active' : ''}" data-set-accent="en-GB">🇬🇧 英式 (en-GB)</button>
            <button type="button" class="seg-btn${s.accent === 'en-US' ? ' active' : ''}" data-set-accent="en-US">🇺🇸 美式 (en-US)</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🎙️ 裝置清脆女聲與測試</span>
            <span class="setting-sub">自動避開低沉男聲，優先選取清脆女聲（可手動切換）</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end">
            <select id="sel-voice" style="min-height:40px;padding:4px 10px;border-radius:10px;border:2px solid #C9B18A;max-width:220px">${voiceOptions}</select>
            <button type="button" id="btn-test-voice" class="seg-btn">🔊 試聽</button>
            <p id="voice-diag-line" class="voice-diag-line"></p>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🐢 語音速度</span>
            <span class="setting-sub">清脆自然語速較不會令聲音變低沉</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.speechRate <= 0.86 ? ' active' : ''}" data-set-rate="0.84">0.84x 慢速清晰</button>
            <button type="button" class="seg-btn${s.speechRate > 0.86 ? ' active' : ''}" data-set-rate="0.94">0.94x 清脆自然</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🎵 柔和木琴與拍手音效</span>
            <span class="setting-sub">點按音素上升五聲音階與拍手鼓聲，無背景音樂</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.sfxEnabled ? ' active' : ''}" data-set-sfx="1">開啟</button>
            <button type="button" class="seg-btn${!s.sfxEnabled ? ' active' : ''}" data-set-sfx="0">關閉</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🔤 長指令句與單字文字顯示</span>
            <span class="setting-sub">自動分齡：Age 3 隱藏長句專注字母與聽音，Age 4–5 顯示單字與句子</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.labelMode === 'auto' ? ' active' : ''}" data-set-lmode="auto">自動分齡</button>
            <button type="button" class="seg-btn${s.labelMode === 'show' ? ' active' : ''}" data-set-lmode="show">一律顯示</button>
            <button type="button" class="seg-btn${s.labelMode === 'hide' ? ' active' : ''}" data-set-lmode="hide">精簡純聽音</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🔴🔵 蒙特梭利 Phonics 紅母音／藍子音</span>
            <span class="setting-sub">同步套用於單層手寫字母磚、音素牆及 A4 列印字卡</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.phonicsColors ? ' active' : ''}" data-set-ph="1">開啟雙色</button>
            <button type="button" class="seg-btn${!s.phonicsColors ? ' active' : ''}" data-set-ph="0">單色文字</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">💡 遊戲底部繁體中文家長提示欄</span>
            <span class="setting-sub">陪玩時在畫面最底顯示 Phonics 引導重點</span>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn${s.showParentHint ? ' active' : ''}" data-set-phint="1">顯示</button>
            <button type="button" class="seg-btn${!s.showParentHint ? ' active' : ''}" data-set-phint="0">隱藏</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span class="setting-label">🌿 柔性護眼休息計時器</span>
            <span class="setting-sub">狀態：${remLabel}（時間到先完成當回合再休息）</span>
          </div>
          <div class="seg-control">
            ${[0, 10, 15, 20].map((m) => `<button type="button" class="seg-btn${s.eyeCareMinutes === m ? ' active' : ''}" data-set-eye="${m}">${m === 0 ? '關閉' : m + ' 分鐘'}</button>`).join('')}
            <button type="button" id="btn-preview-eyecare" class="seg-btn">🦉 預覽休息畫面</button>
          </div>
        </div>
      </div>

      <div class="parent-panel" style="margin-top:16px">
        <h3>💾 進度備份與管理（純本機儲存，保障私隱）</h3>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <button type="button" id="btn-export-json" class="seg-btn">⬇️ 匯出 JSON 備份</button>
          <label class="seg-btn" style="display:inline-flex;align-items:center;cursor:pointer">
            ⬆️ 匯入 JSON 還原
            <input type="file" id="inp-import-json" accept="application/json,.json" style="display:none"/>
          </label>
          <button type="button" id="btn-reset-progress" class="seg-btn" style="border-color:#E06D5E;color:#C05042">🗑️ 重置學習進度</button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-set-accent]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ accent: b.dataset.setAccent, voiceName: '' });
        renderSettingsTab(body);
      });
    });
    const selVoice = body.querySelector('#sel-voice');
    if (selVoice) {
      selVoice.addEventListener('change', () => {
        MF.State.updateSettings({ voiceName: selVoice.value });
      });
    }
    const diagLine = body.querySelector('#voice-diag-line');
    if (diagLine) {
      const info = MF.Audio.getDiagnostics();
      diagLine.textContent = `音訊:${info.audioCtxState} · 通道:${info.audioSessionType} · 英語語音:${info.enVoices}個`;
    }
    body.querySelector('#btn-test-voice').addEventListener('click', () => {
      MF.Audio.testVoice((statusMsg) => {
        if (diagLine) diagLine.textContent = statusMsg;
        if (MF.App) MF.App.showToast(statusMsg);
      });
    });
    body.querySelectorAll('[data-set-rate]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ speechRate: Number(b.dataset.setRate) });
        renderSettingsTab(body);
      });
    });
    body.querySelectorAll('[data-set-sfx]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ sfxEnabled: b.dataset.setSfx === '1' });
        if (b.dataset.setSfx === '1') MF.Audio.playTap();
        renderSettingsTab(body);
      });
    });
    body.querySelectorAll('[data-set-lmode]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ labelMode: b.dataset.setLmode });
        renderSettingsTab(body);
      });
    });
    body.querySelectorAll('[data-set-ph]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ phonicsColors: b.dataset.setPh === '1' });
        renderSettingsTab(body);
      });
    });
    body.querySelectorAll('[data-set-phint]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ showParentHint: b.dataset.setPhint === '1' });
        renderSettingsTab(body);
      });
    });
    body.querySelectorAll('[data-set-eye]').forEach((b) => {
      b.addEventListener('click', () => {
        MF.State.updateSettings({ eyeCareMinutes: Number(b.dataset.setEye) });
        renderSettingsTab(body);
      });
    });
    const prevEyeBtn = body.querySelector('#btn-preview-eyecare');
    if (prevEyeBtn) {
      prevEyeBtn.addEventListener('click', () => {
        closeDashboard();
        showEyeCareRest();
      });
    }

    body.querySelector('#btn-export-json').addEventListener('click', () => {
      const blob = new Blob([MF.State.exportStateJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'magic-forest-phonics-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      if (MF.App) MF.App.showToast('已下載備份檔案 magic-forest-phonics-backup.json');
    });

    body.querySelector('#inp-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          MF.State.importStateJson(String(reader.result));
          if (MF.App) MF.App.showToast('成功還原進度與貼紙冊！');
          renderSettingsTab(body);
        } catch (_) {
          if (MF.App) MF.App.showToast('檔案格式不正確，未能匯入。');
        }
      };
      reader.readAsText(file);
    });

    let confirmReset = false;
    const resetBtn = body.querySelector('#btn-reset-progress');
    resetBtn.addEventListener('click', () => {
      if (!confirmReset) {
        confirmReset = true;
        resetBtn.textContent = '⚠️ 再按一次確認清空所有進度與貼紙';
        return;
      }
      MF.State.resetAllProgress();
      confirmReset = false;
      if (MF.App) MF.App.showToast('已重置學習進度與貼紙冊。');
      renderSettingsTab(body);
    });
  }

  // ---------- 4. Sleepy Owl Soft-Finish Eye-Care Modal ----------
  function showEyeCareRest() {
    if (!eyeCareBound) {
      eyeCareBound = true;
      document.getElementById('btn-eyecare-extend').addEventListener('click', () => {
        openGate(() => {
          MF.State.extendEyeCare(5);
          document.getElementById('modal-eyecare').classList.add('hidden');
          if (MF.App) MF.App.showToast('已延長 5 分鐘遊戲時間 🌿');
        });
      });
      document.getElementById('btn-eyecare-dismiss').addEventListener('click', () => {
        openGate(() => {
          MF.State.dismissEyeCareToday();
          document.getElementById('modal-eyecare').classList.add('hidden');
          if (MF.App) MF.App.showToast('已關閉今日護眼提醒。');
        });
      });
    }

    document.getElementById('eyecare-owl-svg').innerHTML = MF.SVGs.mascot('owl_sleepy');
    document.getElementById('modal-eyecare').classList.remove('hidden');
    if (MF.Audio) {
      MF.Audio.playRestChime();
      MF.Audio.speak('Time to rest your eyes! Drink some water and look outside at the trees!');
    }
  }

  MF.ParentUI = {
    openGate,
    openDashboard,
    closeDashboard,
    showEyeCareRest
  };
})(typeof window !== 'undefined' ? window : globalThis);
