/* ==========================================================================
   Interactive Forest Meadow Sticker Book
   - 18 Party Badges + 3 Milestones + 12 Random Forest Decor Stickers
   - Tap to place, drag freely on meadow, resize, rotate, remove, persist
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  let activeTray = 'main';
  let selectedUid = null;
  let bound = false;

  function render() {
    const state = MF.State.get();
    const unlocked = state.stickers.unlockedIds;
    const placements = state.stickers.placements;

    const mainUnlocked = MF.Data.STICKER_CATALOG.main.filter((s) => unlocked.includes(s.id)).length;
    const msUnlocked = MF.Data.STICKER_CATALOG.milestone.filter((s) => unlocked.includes(s.id)).length;

    const sumEl = document.getElementById('sticker-collected-summary');
    const starEl = document.getElementById('shiny-stars-summary');
    if (sumEl) sumEl.textContent = `${mainUnlocked + msUnlocked} / 21 Main & Milestone Stickers`;
    if (starEl) starEl.textContent = `⭐ ${state.stickers.shinyStars} Shiny Stars`;

    renderMeadow(placements);
    renderTray(unlocked);
    updateControls();
  }

  function renderMeadow(placements) {
    const meadow = document.getElementById('sticker-meadow');
    if (!meadow) return;
    meadow.innerHTML = MF.SVGs.meadowBackdrop();

    placements.forEach((p) => {
      const meta = MF.Data.getStickerById(p.stickerId);
      if (!meta) return;
      const el = document.createElement('div');
      el.className = 'placed-sticker' + (p.uid === selectedUid ? ' selected' : '');
      el.dataset.uid = p.uid;
      el.style.left = p.xPct + '%';
      el.style.top = p.yPct + '%';
      el.style.transform = `translate(-50%, -50%) scale(${p.scale}) rotate(${p.rot}deg)`;
      el.innerHTML = MF.SVGs.sticker(meta.svgKey);

      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        selectedUid = p.uid;
        updateSelectionClasses();
        updateControls();
        if (MF.Audio) MF.Audio.playTap();

        const rect = meadow.getBoundingClientRect();
        function onMove(ev) {
          const xPct = Math.max(6, Math.min(94, ((ev.clientX - rect.left) / rect.width) * 100));
          const yPct = Math.max(10, Math.min(90, ((ev.clientY - rect.top) / rect.height) * 100));
          el.style.left = xPct + '%';
          el.style.top = yPct + '%';
          p.xPct = Number(xPct.toFixed(1));
          p.yPct = Number(yPct.toFixed(1));
        }
        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          MF.State.updateStickerPlacement(p.uid, { xPct: p.xPct, yPct: p.yPct });
        }
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });

      meadow.appendChild(el);
    });
  }

  function updateSelectionClasses() {
    document.querySelectorAll('#sticker-meadow .placed-sticker').forEach((el) => {
      el.classList.toggle('selected', el.dataset.uid === selectedUid);
    });
  }

  function updateControls() {
    const ctrl = document.getElementById('sticker-controls');
    if (!ctrl) return;
    ctrl.classList.toggle('hidden', !selectedUid);
  }

  function renderTray(unlocked) {
    const grid = document.getElementById('sticker-tray-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = MF.Data.STICKER_CATALOG[activeTray] || [];
    list.forEach((item) => {
      const isUnlocked = unlocked.includes(item.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tray-sticker-btn' + (isUnlocked ? '' : ' locked');
      btn.innerHTML = `
        ${MF.SVGs.sticker(item.svgKey)}
        <span>${isUnlocked ? item.name : '🔒 ' + item.name}</span>
      `;
      btn.addEventListener('click', () => {
        if (!isUnlocked) {
          if (MF.App) {
            const msg = activeTray === 'decor'
              ? '重玩已過關遊戲即可隨機解鎖森林裝飾貼紙！'
              : '完成對應遊戲回合就能獲得這枚貼紙！';
            MF.App.showToast(msg);
          }
          return;
        }
        const placed = MF.State.addStickerPlacement(item.id);
        selectedUid = placed.uid;
        if (MF.Audio) {
          MF.Audio.playStickerUnlock();
          MF.Audio.speak(item.name);
        }
        render();
      });
      grid.appendChild(btn);
    });
  }

  function bindEvents() {
    if (bound) return;
    bound = true;

    const meadow = document.getElementById('sticker-meadow');
    if (meadow) {
      meadow.addEventListener('pointerdown', (e) => {
        if (e.target === meadow) {
          selectedUid = null;
          updateSelectionClasses();
          updateControls();
        }
      });
    }

    document.querySelectorAll('.tray-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeTray = tab.dataset.tray;
        document.querySelectorAll('.tray-tab').forEach((t) => t.classList.toggle('active', t === tab));
        renderTray(MF.State.get().stickers.unlockedIds);
      });
    });

    const getSelected = () => MF.State.get().stickers.placements.find((p) => p.uid === selectedUid);

    document.getElementById('btn-stk-bigger').addEventListener('click', () => {
      const p = getSelected();
      if (!p) return;
      MF.State.updateStickerPlacement(p.uid, { scale: Math.min(1.55, Number((p.scale + 0.15).toFixed(2))) });
      render();
    });
    document.getElementById('btn-stk-smaller').addEventListener('click', () => {
      const p = getSelected();
      if (!p) return;
      MF.State.updateStickerPlacement(p.uid, { scale: Math.max(0.65, Number((p.scale - 0.15).toFixed(2))) });
      render();
    });
    document.getElementById('btn-stk-rotate').addEventListener('click', () => {
      const p = getSelected();
      if (!p) return;
      MF.State.updateStickerPlacement(p.uid, { rot: (p.rot + 20) % 360 });
      render();
    });
    document.getElementById('btn-stk-remove').addEventListener('click', () => {
      if (!selectedUid) return;
      MF.State.removeStickerPlacement(selectedUid);
      selectedUid = null;
      render();
    });
    document.getElementById('btn-sticker-clear').addEventListener('click', () => {
      MF.State.clearStickerMeadow();
      selectedUid = null;
      render();
      if (MF.App) MF.App.showToast('已清空草地，貼紙仍安全保存在收集盤中！');
    });
  }

  MF.Stickers = {
    open() {
      bindEvents();
      selectedUid = null;
      render();
    },
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
