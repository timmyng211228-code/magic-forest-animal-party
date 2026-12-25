/* ==========================================================================
   State Management, localStorage Persistence, JSON Backup,
   2-Digit Addition Parent Lock, and Soft-Finish Eye-Care Timer
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const STORAGE_KEY = 'magic_forest_party_v1';
  const GAME_IDS = ['berry', 'pattern', 'sort', 'balance', 'cookie', 'path'];

  function makeEmptyStats() {
    const out = {};
    GAME_IDS.forEach((id) => {
      out[id] = {
        roundsCompleted: 0,
        correctFirstTry: 0,
        totalAttempts: 0,
        hintsUsed: 0,
        byAge: { 3: 0, 4: 0, 5: 0 }
      };
    });
    return out;
  }

  function createDefaultState() {
    return {
      version: 1,
      settings: {
        ageTier: 3,              // 3 | 4 | 5
        accent: 'en-GB',         // 'en-GB' | 'en-US'
        voiceName: '',
        speechRate: 0.85,        // 0.80 | 0.92
        sfxEnabled: true,
        labelMode: 'auto',       // 'auto' (Age 3 hidden, 4-5 shown) | 'show' | 'hide'
        phonicsColors: true,     // Red vowels / Blue consonants sync across game, vocab & print
        showParentHint: false,   // Subtle Traditional Chinese co-play hint bar
        eyeCareMinutes: 15       // 0 | 10 | 15 | 20
      },
      stats: makeEmptyStats(),
      stickers: {
        unlockedIds: [],         // Main (18) + Milestones (3) + Decor (12)
        placements: [],          // { uid, stickerId, xPct, yPct, scale, rot }
        shinyStars: 0            // Earned on replay rounds
      },
      wordsHeard: {}
    };
  }

  function sanitizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== 'object') return def;

    const s = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    def.settings.ageTier = [3, 4, 5].includes(Number(s.ageTier)) ? Number(s.ageTier) : 3;
    def.settings.accent = s.accent === 'en-US' ? 'en-US' : 'en-GB';
    def.settings.voiceName = typeof s.voiceName === 'string' ? s.voiceName : '';
    def.settings.speechRate = s.speechRate === 0.92 || s.speechRate === 0.8 ? s.speechRate : 0.85;
    def.settings.sfxEnabled = typeof s.sfxEnabled === 'boolean' ? s.sfxEnabled : true;
    def.settings.labelMode = ['auto', 'show', 'hide'].includes(s.labelMode) ? s.labelMode : 'auto';
    def.settings.phonicsColors = typeof s.phonicsColors === 'boolean' ? s.phonicsColors : true;
    def.settings.showParentHint = Boolean(s.showParentHint);
    def.settings.eyeCareMinutes = [0, 10, 15, 20].includes(Number(s.eyeCareMinutes)) ? Number(s.eyeCareMinutes) : 15;

    if (raw.stats && typeof raw.stats === 'object') {
      GAME_IDS.forEach((id) => {
        const g = raw.stats[id];
        if (g && typeof g === 'object') {
          def.stats[id].roundsCompleted = Math.max(0, Number(g.roundsCompleted) || 0);
          def.stats[id].correctFirstTry = Math.max(0, Number(g.correctFirstTry) || 0);
          def.stats[id].totalAttempts = Math.max(0, Number(g.totalAttempts) || 0);
          def.stats[id].hintsUsed = Math.max(0, Number(g.hintsUsed) || 0);
          if (g.byAge && typeof g.byAge === 'object') {
            def.stats[id].byAge[3] = Math.max(0, Number(g.byAge[3]) || 0);
            def.stats[id].byAge[4] = Math.max(0, Number(g.byAge[4]) || 0);
            def.stats[id].byAge[5] = Math.max(0, Number(g.byAge[5]) || 0);
          }
        }
      });
    }

    if (raw.stickers && typeof raw.stickers === 'object') {
      if (Array.isArray(raw.stickers.unlockedIds)) {
        def.stickers.unlockedIds = Array.from(new Set(raw.stickers.unlockedIds.filter((x) => typeof x === 'string')));
      }
      if (Array.isArray(raw.stickers.placements)) {
        def.stickers.placements = raw.stickers.placements
          .filter((p) => p && typeof p.stickerId === 'string')
          .slice(0, 80)
          .map((p) => ({
            uid: String(p.uid || Math.random().toString(36).slice(2, 9)),
            stickerId: p.stickerId,
            xPct: Math.max(6, Math.min(94, Number(p.xPct) || 50)),
            yPct: Math.max(10, Math.min(90, Number(p.yPct) || 55)),
            scale: Math.max(0.65, Math.min(1.6, Number(p.scale) || 1)),
            rot: Number(p.rot) || 0
          }));
      }
      def.stickers.shinyStars = Math.max(0, Number(raw.stickers.shinyStars) || 0);
    }

    if (raw.wordsHeard && typeof raw.wordsHeard === 'object') {
      Object.keys(raw.wordsHeard).forEach((k) => {
        const n = Number(raw.wordsHeard[k]);
        if (Number.isFinite(n) && n > 0) def.wordsHeard[k] = n;
      });
    }

    return def;
  }

  let state = createDefaultState();

  function getStorage() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
    } catch (_) {}
    return null;
  }

  function load() {
    const ls = getStorage();
    if (!ls) {
      state = createDefaultState();
      return state;
    }
    try {
      const raw = ls.getItem(STORAGE_KEY);
      state = raw ? sanitizeState(JSON.parse(raw)) : createDefaultState();
    } catch (_) {
      state = createDefaultState();
    }
    return state;
  }

  function save() {
    const ls = getStorage();
    if (!ls) return;
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function get() {
    return state;
  }

  function updateSettings(patch) {
    state.settings = Object.assign({}, state.settings, patch);
    save();
    if (patch && Object.prototype.hasOwnProperty.call(patch, 'eyeCareMinutes')) {
      resetEyeCareClock(state.settings.eyeCareMinutes);
    }
    return state.settings;
  }

  function shouldShowEnglishLabels(ageOverride) {
    const age = ageOverride || state.settings.ageTier;
    const mode = state.settings.labelMode;
    if (mode === 'show') return true;
    if (mode === 'hide') return false;
    return age >= 4; // 'auto': Age 3 audio-only by default, Age 4-5 show words
  }

  function isDragEnabled(ageOverride) {
    const age = ageOverride || state.settings.ageTier;
    return age >= 4; // Age 3 pure tap-only; Age 4-5 drag-and-drop + tap fallback
  }

  function recordWordHeard(word) {
    const key = String(word || '').trim().toLowerCase();
    if (!key) return;
    state.wordsHeard[key] = (state.wordsHeard[key] || 0) + 1;
    save();
  }

  function recordAnswer(gameId, ageTier, firstTryCorrect, hintsUsed) {
    const g = state.stats[gameId];
    if (!g) return;
    g.totalAttempts += 1;
    if (firstTryCorrect) g.correctFirstTry += 1;
    if (hintsUsed) g.hintsUsed += hintsUsed;
    save();
  }

  function completeRound(gameId, ageTier) {
    const g = state.stats[gameId];
    if (g) {
      g.roundsCompleted += 1;
      g.byAge[ageTier] = (g.byAge[ageTier] || 0) + 1;
    }

    const mainId = `${gameId}_${ageTier}`;
    const unlocked = state.stickers.unlockedIds;
    let rewardStickerId = null;
    let isReplayDecor = false;
    const newMilestones = [];

    if (!unlocked.includes(mainId)) {
      unlocked.push(mainId);
      rewardStickerId = mainId;
    } else {
      // Replay round -> award random decorative sticker + increment Shiny Stars!
      isReplayDecor = true;
      state.stickers.shinyStars += 1;
      const decorList = MF.Data ? MF.Data.STICKER_CATALOG.decor : [];
      const lockedDecor = decorList.filter((d) => !unlocked.includes(d.id));
      const pool = lockedDecor.length ? lockedDecor : decorList;
      if (pool.length) {
        const picked = pool[Math.floor(Math.random() * pool.length)];
        rewardStickerId = picked.id;
        if (!unlocked.includes(picked.id)) unlocked.push(picked.id);
      }
    }

    // Check 3 Milestone stickers
    const mainUnlockedCount = (MF.Data ? MF.Data.STICKER_CATALOG.main : [])
      .filter((s) => unlocked.includes(s.id)).length;
    if (!unlocked.includes('ms_first')) {
      unlocked.push('ms_first');
      newMilestones.push('ms_first');
    }
    if (mainUnlockedCount >= 6 && !unlocked.includes('ms_six')) {
      unlocked.push('ms_six');
      newMilestones.push('ms_six');
    }
    const agesExplored = [3, 4, 5].every((age) =>
      GAME_IDS.some((id) => (state.stats[id].byAge[age] || 0) > 0)
    );
    if (agesExplored && !unlocked.includes('ms_all_ages')) {
      unlocked.push('ms_all_ages');
      newMilestones.push('ms_all_ages');
    }

    save();
    return {
      rewardStickerId,
      isReplayDecor,
      shinyStars: state.stickers.shinyStars,
      newMilestones
    };
  }

  function addStickerPlacement(stickerId, xPct, yPct) {
    const item = {
      uid: 'stk_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      stickerId,
      xPct: xPct !== undefined ? xPct : 25 + Math.random() * 50,
      yPct: yPct !== undefined ? yPct : 35 + Math.random() * 40,
      scale: 1,
      rot: Math.round((Math.random() - 0.5) * 14)
    };
    state.stickers.placements.push(item);
    save();
    return item;
  }

  function updateStickerPlacement(uid, patch) {
    const target = state.stickers.placements.find((p) => p.uid === uid);
    if (!target) return null;
    Object.assign(target, patch);
    save();
    return target;
  }

  function removeStickerPlacement(uid) {
    state.stickers.placements = state.stickers.placements.filter((p) => p.uid !== uid);
    save();
  }

  function clearStickerMeadow() {
    state.stickers.placements = [];
    save();
  }

  function resetAllProgress() {
    const keepSettings = Object.assign({}, state.settings);
    state = createDefaultState();
    state.settings = keepSettings;
    save();
    return state;
  }

  function exportStateJson() {
    return JSON.stringify(state, null, 2);
  }

  function importStateJson(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      throw new Error('Invalid backup format');
    }
    state = sanitizeState(parsed);
    save();
    return state;
  }

  /**
   * 2-Digit Addition Parent Lock: always produces a + b where a >= 12, b >= 7, sum >= 19
   * so 5-year-olds practicing addition within 10 cannot accidentally unlock.
   */
  function generateGateProblem() {
    const a = 12 + Math.floor(Math.random() * 18); // 12..29
    const b = 7 + Math.floor(Math.random() * 12);  // 7..18
    return { a, b, answer: a + b, text: `${a} + ${b} = ?` };
  }

  // ---------- Soft-Finish Eye-Care Timer ----------
  let eyeCareDeadlineMs = null;
  let eyeCarePending = false;
  let eyeCareDismissedToday = false;

  function resetEyeCareClock(minutes) {
    const mins = minutes !== undefined ? minutes : state.settings.eyeCareMinutes;
    eyeCarePending = false;
    eyeCareDismissedToday = false;
    if (!mins || mins <= 0) {
      eyeCareDeadlineMs = null;
    } else {
      eyeCareDeadlineMs = Date.now() + mins * 60 * 1000;
    }
  }

  function extendEyeCare(minutes) {
    eyeCarePending = false;
    eyeCareDismissedToday = false;
    eyeCareDeadlineMs = Date.now() + (minutes || 5) * 60 * 1000;
  }

  function dismissEyeCareToday() {
    eyeCarePending = false;
    eyeCareDismissedToday = true;
    eyeCareDeadlineMs = null;
  }

  function checkEyeCareTick(nowMs) {
    const now = nowMs || Date.now();
    if (eyeCareDismissedToday || !eyeCareDeadlineMs) return false;
    if (now >= eyeCareDeadlineMs) {
      eyeCarePending = true;
      return true;
    }
    return false;
  }

  function getEyeCareRemainingSeconds(nowMs) {
    if (eyeCareDismissedToday || !eyeCareDeadlineMs) return null;
    const diff = Math.max(0, Math.ceil((eyeCareDeadlineMs - (nowMs || Date.now())) / 1000));
    return diff;
  }

  function consumeEyeCarePending() {
    checkEyeCareTick();
    if (eyeCarePending && !eyeCareDismissedToday) {
      eyeCarePending = false;
      eyeCareDeadlineMs = null;
      return true;
    }
    return false;
  }

  function forceEyeCarePendingForTest() {
    eyeCareDismissedToday = false;
    eyeCareDeadlineMs = Date.now() - 1000;
    eyeCarePending = true;
  }

  // Initialize on load
  load();
  resetEyeCareClock(state.settings.eyeCareMinutes);

  MF.State = {
    STORAGE_KEY,
    createDefaultState,
    sanitizeState,
    load,
    save,
    get,
    updateSettings,
    shouldShowEnglishLabels,
    isDragEnabled,
    recordWordHeard,
    recordAnswer,
    completeRound,
    addStickerPlacement,
    updateStickerPlacement,
    removeStickerPlacement,
    clearStickerMeadow,
    resetAllProgress,
    exportStateJson,
    importStateJson,
    generateGateProblem,
    resetEyeCareClock,
    extendEyeCare,
    dismissEyeCareToday,
    checkEyeCareTick,
    getEyeCareRemainingSeconds,
    consumeEyeCarePending,
    isEyeCarePending: () => {
      checkEyeCareTick();
      return eyeCarePending && !eyeCareDismissedToday;
    },
    forceEyeCarePendingForTest
  };
})(typeof window !== 'undefined' ? window : globalThis);
