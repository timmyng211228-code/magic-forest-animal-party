/* ==========================================================================
   Main Application Controller — Pure Phonics Routing, Blending Replay Hook,
   Phonics Bar, Celebration Flow & Soft-Finish Eye-Care Transition
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  let currentScreen = 'home';
  let stickerReturnScreen = 'hub';
  let activeGameId = null;
  let activeRoundIdx = 0;
  let totalQuestionsInRound = 4;
  let currentQuestion = null;
  let customReplayVoiceFn = null;
  let toastTimer = null;
  let eyeCareInterval = null;

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function updateStickerBadges() {
    const st = MF.State.get();
    const count = st.stickers.unlockedIds.length;
    const topB = document.getElementById('top-sticker-count');
    const homeB = document.getElementById('home-sticker-badge');
    if (topB) topB.textContent = String(count);
    if (homeB) homeB.textContent = String(count);
  }

  function syncAgeUI() {
    const age = MF.State.get().settings.ageTier;
    document.querySelectorAll('.home-age-card').forEach((card) => {
      const sel = Number(card.dataset.age) === age;
      card.classList.toggle('selected', sel);
      card.setAttribute('aria-checked', String(sel));
    });
    document.querySelectorAll('#top-age-pills .age-pill').forEach((pill) => {
      pill.classList.toggle('active', Number(pill.dataset.age) === age);
    });
  }

  function showScreen(name) {
    currentScreen = name;
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    const target = document.getElementById('screen-' + name);
    if (target) target.classList.add('active');

    const topBar = document.getElementById('top-bar');
    if (topBar) topBar.classList.toggle('hidden', name === 'home');

    const agePills = document.getElementById('top-age-pills');
    if (agePills) agePills.classList.toggle('hidden', name === 'stickers');

    const titleEl = document.getElementById('top-title');
    if (titleEl) {
      if (name === 'hub') titleEl.textContent = 'Magic Forest Phonics';
      else if (name === 'stickers') titleEl.textContent = 'Forest Sticker Book';
      else if (name === 'game' && activeGameId) {
        titleEl.textContent = MF.Data.getGameMeta(activeGameId).titleEn;
      }
    }

    syncAgeUI();
    updateStickerBadges();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderHomeHero() {
    const hero = document.getElementById('home-hero-animals');
    if (hero) {
      hero.innerHTML = MF.SVGs.mascot('bunny') + MF.SVGs.mascot('bear') + MF.SVGs.mascot('owl');
    }
  }

  function renderHub() {
    const st = MF.State.get();
    const age = st.settings.ageTier;
    const tierInfo = age === 3
      ? '🌱 Sprout · Age 3 · SATPIN Lowercase · Tap'
      : age === 4
        ? '🌸 Bloom · Age 4 · a–z & CVC · Drag & Tap'
        : '🌳 Oak · Age 5 · Digraphs & Mini-Stories';

    const mascotEl = document.getElementById('hub-mascot');
    if (mascotEl) mascotEl.innerHTML = MF.SVGs.mascot(age === 3 ? 'bear' : age === 4 ? 'bunny' : 'owl');
    const pillEl = document.getElementById('hub-tier-pill');
    if (pillEl) pillEl.textContent = tierInfo;

    const grid = document.getElementById('hub-grid');
    if (!grid) return;
    grid.innerHTML = '';

    MF.Data.GAMES_META.forEach((g) => {
      const done3 = st.stickers.unlockedIds.includes(`${g.id}_3`);
      const done4 = st.stickers.unlockedIds.includes(`${g.id}_4`);
      const done5 = st.stickers.unlockedIds.includes(`${g.id}_5`);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'game-card';
      card.setAttribute('role', 'listitem');
      card.dataset.gameId = g.id;
      card.innerHTML = `
        <div class="game-card-top">
          <div class="game-card-icon" style="background:${g.accentBg}">${MF.SVGs.mascot(g.mascot)}</div>
          <div class="game-card-badges">
            <span class="skill-chip">${g.skillEn}</span>
            <span class="tier-stars" title="Age 3 / 4 / 5 stickers">
              <span>${done3 ? '⭐' : '☆'}</span>
              <span>${done4 ? '⭐' : '☆'}</span>
              <span>${done5 ? '⭐' : '☆'}</span>
            </span>
          </div>
        </div>
        <div>
          <h3 class="game-card-name">${g.titleEn}</h3>
          <p class="game-card-desc">${g.ageDesc[age]}</p>
        </div>
      `;
      card.addEventListener('click', () => {
        MF.Audio.playTap();
        startGame(g.id);
      });
      grid.appendChild(card);
    });
  }

  function startGame(gameId) {
    activeGameId = gameId;
    const age = MF.State.get().settings.ageTier;
    activeRoundIdx = 0;
    totalQuestionsInRound = MF.Games.getRoundsCount(age);
    showScreen('game');
    loadCurrentQuestion();
  }

  function renderProgressFlowers() {
    const wrap = document.getElementById('game-flowers');
    if (!wrap) return;
    wrap.innerHTML = '';
    for (let i = 0; i < totalQuestionsInRound; i++) {
      const dot = document.createElement('div');
      dot.className = 'flower-dot' + (i < activeRoundIdx ? ' done' : i === activeRoundIdx ? ' current' : '');
      dot.textContent = i < activeRoundIdx ? '🌼' : i === activeRoundIdx ? '🌱' : '';
      wrap.appendChild(dot);
    }
  }

  function renderPhonicsBar(phonemes, ageTier) {
    const bar = document.getElementById('game-phonics-bar');
    if (!bar) return;
    bar.innerHTML = '';
    const showLabels = MF.State.shouldShowEnglishLabels(ageTier);
    if (!showLabels || !phonemes || !phonemes.length) return;

    const usePhonics = MF.State.get().settings.phonicsColors;
    const uniq = Array.from(new Set(phonemes.filter(Boolean)));
    uniq.forEach((ph) => {
      const entry = MF.Data.findSound(ph);
      if (!entry) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'phonics-chip';
      btn.innerHTML = `<span aria-hidden="true">🔊</span>${MF.Data.renderPhonicsWord(entry.grapheme, { usePhonicsColors: usePhonics, detectTricky: false })}<span class="chip-ipa">${entry.ipa}</span>`;
      btn.addEventListener('click', () => MF.Audio.speakPhoneme(entry.grapheme, true));
      bar.appendChild(btn);
    });
  }

  function renderParentHintBar(gameId, ageTier) {
    const bar = document.getElementById('parent-hint-bar');
    const txt = document.getElementById('parent-hint-text');
    if (!bar || !txt) return;
    const show = MF.State.get().settings.showParentHint;
    bar.classList.toggle('hidden', !show);
    if (show) {
      const meta = MF.Data.getGameMeta(gameId);
      txt.textContent = (meta.parentHint && meta.parentHint[ageTier]) || '';
    }
  }

  let questionTimers = [];

  function clearQuestionTimers() {
    questionTimers.forEach((t) => clearTimeout(t));
    questionTimers = [];
  }

  function addQuestionTimer(id) {
    questionTimers.push(id);
    return id;
  }

  function loadCurrentQuestion() {
    clearQuestionTimers();
    MF.Audio.stopSpeech();
    customReplayVoiceFn = null;
    const age = MF.State.get().settings.ageTier;
    const meta = MF.Data.getGameMeta(activeGameId);
    currentQuestion = MF.Games.generateQuestion(activeGameId, age, activeRoundIdx);

    renderProgressFlowers();

    const mascotEl = document.getElementById('game-mascot');
    if (mascotEl) {
      mascotEl.classList.remove('happy');
      mascotEl.innerHTML = MF.SVGs.mascot(meta.mascot);
    }

    const promptEl = document.getElementById('game-prompt-text');
    const showLabels = MF.State.shouldShowEnglishLabels(age);
    if (promptEl) {
      promptEl.textContent = showLabels ? currentQuestion.promptEn : '🔊 Tap to listen & play!';
    }

    renderPhonicsBar(currentQuestion.phonemes, age);
    renderParentHintBar(activeGameId, age);

    (currentQuestion.phonemes || []).forEach((ph) => MF.State.recordPhonemeHeard(ph));

    const stage = document.getElementById('game-stage');
    stage.classList.remove('stage-enter');
    void stage.offsetWidth;
    stage.classList.add('stage-enter');

    MF.Games.mountQuestion(stage, currentQuestion, {
      registerReplayVoice(fn) {
        customReplayVoiceFn = fn;
      },
      registerTimer(timerId) {
        addQuestionTimer(timerId);
      },
      onQuestionSolved(info) {
        if (mascotEl) {
          mascotEl.classList.remove('happy');
          void mascotEl.offsetWidth;
          mascotEl.classList.add('happy');
        }

        const isLast = activeRoundIdx + 1 >= totalQuestionsInRound;
        let advanced = false;

        function goNext() {
          if (advanced) return;
          advanced = true;
          clearQuestionTimers();
          activeRoundIdx += 1;
          if (activeRoundIdx >= totalQuestionsInRound) {
            finishRound();
          } else {
            loadCurrentQuestion();
          }
        }

        // Show warm visual transition banner + optional manual "Next ➡️" button
        const banner = document.createElement('div');
        banner.className = 'next-breather-bar';
        banner.innerHTML = `
          <span class="breather-text">🌟 ${MF.Data.escapeHtml((info && info.praiseText) || 'Great job!')}</span>
          <button type="button" class="next-step-btn">${isLast ? 'Finish! 🎉' : 'Next ➡️'}</button>
        `;
        banner.querySelector('.next-step-btn').addEventListener('click', () => {
          MF.Audio.playTap();
          goNext();
        });
        stage.prepend(banner);

        // Wait until the celebration praise finishes speaking, then give a calm 1350ms breather!
        const breatherMs = isLast ? 950 : 1350;
        if (info && typeof info.onPraiseFinished === 'function') {
          info.onPraiseFinished(() => {
            if (!advanced) {
              addQuestionTimer(setTimeout(goNext, breatherMs));
            }
          });
        } else {
          addQuestionTimer(setTimeout(goNext, 2200));
        }
      }
    });

    // Give the child 700ms to visually see the new picture & letters before voice begins speaking
    if (!customReplayVoiceFn && currentQuestion.speakEn) {
      addQuestionTimer(setTimeout(() => {
        if (currentScreen === 'game' && currentQuestion) {
          MF.Audio.speak(currentQuestion.speakEn);
        }
      }, 700));
    }
  }

  function finishRound() {
    const age = MF.State.get().settings.ageTier;
    const reward = MF.State.completeRound(activeGameId, age);
    updateStickerBadges();

    const modal = document.getElementById('modal-celebrate');
    const vis = document.getElementById('celeb-reward-visual');
    const title = document.getElementById('celeb-title');
    const sub = document.getElementById('celeb-subtitle');

    const stk = MF.Data.getStickerById(reward.rewardStickerId);
    vis.innerHTML = stk ? MF.SVGs.sticker(stk.svgKey) : MF.SVGs.shape('star', 'yellow');

    if (reward.isReplayDecor) {
      title.textContent = 'Shiny Star & Forest Decor!';
      sub.textContent = `Bonus ${stk ? stk.name : 'sticker'} + ⭐ Shiny Star #${reward.shinyStars}!`;
    } else {
      title.textContent = 'Hooray! New Phonics Sticker!';
      sub.textContent = stk ? `You unlocked "${stk.name}"!` : 'Great reading!';
    }

    if (reward.newMilestones && reward.newMilestones.length) {
      const mNames = reward.newMilestones
        .map((id) => MF.Data.getStickerById(id))
        .filter(Boolean)
        .map((m) => m.name)
        .join(', ');
      sub.textContent += ` 🏆 Milestone: ${mNames}!`;
    }

    modal.classList.remove('hidden');
    MF.Audio.playCelebrate();
    MF.Audio.speak(reward.isReplayDecor
      ? 'Hooray! You earned a shiny star and a bonus forest sticker!'
      : 'Hooray! You earned a new phonics sticker!');
  }

  function closeCelebrateAndCheckEyeCare(afterAction) {
    document.getElementById('modal-celebrate').classList.add('hidden');
    if (MF.State.consumeEyeCarePending()) {
      MF.ParentUI.showEyeCareRest();
      return;
    }
    if (afterAction) afterAction();
  }

  function refreshAllDisplays() {
    syncAgeUI();
    updateStickerBadges();
    if (currentScreen === 'hub') renderHub();
    if (currentScreen === 'game' && currentQuestion) {
      const age = MF.State.get().settings.ageTier;
      const promptEl = document.getElementById('game-prompt-text');
      const showLabels = MF.State.shouldShowEnglishLabels(age);
      if (promptEl) promptEl.textContent = showLabels ? currentQuestion.promptEn : '🔊 Tap to listen & play!';
      renderPhonicsBar(currentQuestion.phonemes, age);
      renderParentHintBar(activeGameId, age);
    }
    if (currentScreen === 'stickers') MF.Stickers.render();
  }

  function init() {
    renderHomeHero();
    syncAgeUI();
    updateStickerBadges();

    document.querySelectorAll('.home-age-card').forEach((card) => {
      card.addEventListener('click', () => {
        MF.Audio.unlock({ skipSpeechPrimer: true });
        MF.Audio.playTap();
        const age = Number(card.dataset.age);
        MF.State.updateSettings({ ageTier: age });
        syncAgeUI();
        const msg = age === 3 ? 'Age three, Sprout! Letter sounds!' : age === 4 ? 'Age four, Bloom! Blending words!' : 'Age five, Oak! Super reader!';
        MF.Audio.speak(msg);
      });
    });

    document.querySelectorAll('#top-age-pills .age-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        MF.Audio.playTap();
        const age = Number(pill.dataset.age);
        MF.State.updateSettings({ ageTier: age });
        syncAgeUI();
        if (currentScreen === 'hub') renderHub();
        else if (currentScreen === 'game' && activeGameId) startGame(activeGameId);
      });
    });

    document.getElementById('btn-play-start').addEventListener('click', () => {
      MF.Audio.unlock({ skipSpeechPrimer: true });
      MF.Audio.playCelebrate();
      renderHub();
      showScreen('hub');
      MF.Audio.speak('Welcome to the Magic Forest Phonics Party! Choose a forest friend to play!');
    });

    const openStickers = (returnTo) => {
      MF.Audio.unlock();
      MF.Audio.playTap();
      stickerReturnScreen = returnTo || (currentScreen === 'home' ? 'home' : 'hub');
      showScreen('stickers');
      MF.Stickers.open();
    };
    document.getElementById('btn-home-stickers').addEventListener('click', () => openStickers('home'));
    document.getElementById('btn-open-stickers').addEventListener('click', () => openStickers('hub'));

    document.getElementById('btn-hub-speak').addEventListener('click', () => {
      MF.Audio.speak('Choose a forest friend to practice your phonics sounds!');
    });

    document.getElementById('btn-game-replay-voice').addEventListener('click', () => {
      if (customReplayVoiceFn) {
        customReplayVoiceFn();
      } else if (currentQuestion) {
        MF.Audio.playTap();
        MF.Audio.speak(currentQuestion.speakEn);
      }
    });

    document.getElementById('btn-nav-back').addEventListener('click', () => {
      clearQuestionTimers();
      MF.Audio.stopSpeech();
      MF.Audio.playTap();
      if (currentScreen === 'game') {
        renderHub();
        showScreen('hub');
      } else if (currentScreen === 'stickers') {
        if (stickerReturnScreen === 'home') {
          showScreen('home');
        } else {
          renderHub();
          showScreen('hub');
        }
      } else {
        showScreen('home');
      }
    });

    const homeSoundBtn = document.getElementById('btn-home-sound-test');
    if (homeSoundBtn) {
      homeSoundBtn.addEventListener('click', () => {
        MF.Audio.testVoice((msg) => showToast(msg));
      });
    }

    const openParentLock = () => {
      MF.Audio.unlock();
      MF.ParentUI.openGate(() => MF.ParentUI.openDashboard());
    };
    document.getElementById('btn-parent-lock').addEventListener('click', openParentLock);
    document.getElementById('btn-home-parent-lock').addEventListener('click', openParentLock);

    document.getElementById('btn-celeb-again').addEventListener('click', () => {
      closeCelebrateAndCheckEyeCare(() => startGame(activeGameId));
    });
    document.getElementById('btn-celeb-stickers').addEventListener('click', () => {
      closeCelebrateAndCheckEyeCare(() => {
        stickerReturnScreen = 'hub';
        showScreen('stickers');
        MF.Stickers.open();
      });
    });
    document.getElementById('btn-celeb-map').addEventListener('click', () => {
      closeCelebrateAndCheckEyeCare(() => {
        renderHub();
        showScreen('hub');
      });
    });

    eyeCareInterval = setInterval(() => {
      const triggered = MF.State.checkEyeCareTick();
      if (triggered && currentScreen !== 'game' && currentScreen !== 'home') {
        if (MF.State.consumeEyeCarePending()) {
          MF.ParentUI.showEyeCareRest();
        }
      }
    }, 5000);
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }

  MF.App = {
    showToast,
    showScreen,
    renderHub,
    startGame,
    refreshAllDisplays
  };
})(typeof window !== 'undefined' ? window : globalThis);
