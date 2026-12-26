/* ==========================================================================
   Audio & Speech Engine (iOS Safari Hardened)
   - Sets navigator.audioSession.type = 'playback' (iOS 17+ silent-switch safe)
   - Dual SFX output: Web Audio API soft marimba/pentatonic chimes +
     in-memory PCM WAV <audio> fallback for iOS WebKit reliability
   - Web Speech API (default en-GB British, switchable to en-US American)
     with synchronous gesture unlock & no-voice retry fallback
   - NO looping background music
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  let audioCtx = null;
  let cachedVoices = [];
  let unlocked = false;
  let speechPrimed = false;
  let activeUtterance = null;
  let speakRetryTimer = null;
  let lastSpeakError = '';
  let wavCache = {};
  let fallbackAudioEl = null;

  const PENTATONIC_HZ = [
    523.25, // C5 (1)
    587.33, // D5 (2)
    659.25, // E5 (3)
    783.99, // G5 (4)
    880.00, // A5 (5)
    1046.50, // C6 (6)
    1174.66, // D6 (7)
    1318.51, // E6 (8)
    1567.98, // G6 (9)
    1760.00  // A6 (10)
  ];

  function forcePlaybackAudioSession() {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession) {
        if (navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      }
    } catch (_) {}
  }

  // Synthesize a tiny mono 16-bit PCM WAV data URI in memory (zero external files)
  function buildWavDataUri(notes) {
    const sampleRate = 22050;
    let totalDur = 0;
    notes.forEach((n) => {
      totalDur = Math.max(totalDur, (n.offset || 0) + (n.duration || 0.18));
    });
    const numSamples = Math.max(1, Math.ceil((totalDur + 0.02) * sampleRate));
    const samples = new Float32Array(numSamples);

    notes.forEach((n) => {
      const start = Math.floor((n.offset || 0) * sampleRate);
      const len = Math.max(1, Math.floor((n.duration || 0.18) * sampleRate));
      const freq = n.freq || 523.25;
      const amp = n.gain || 0.35;
      const isTri = n.type === 'triangle';
      for (let i = 0; i < len && start + i < numSamples; i++) {
        const t = i / sampleRate;
        const attack = Math.min(1, i / (sampleRate * 0.012));
        const release = Math.exp(-t * (6.5 / Math.max(0.08, n.duration || 0.18)));
        const phase = 2 * Math.PI * freq * t;
        const wave = isTri ? (2 / Math.PI) * Math.asin(Math.sin(phase)) : Math.sin(phase);
        samples[start + i] += wave * amp * attack * release;
      }
    });

    const buf = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buf);
    function writeStr(off, s) {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    }
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    for (let i = 0; i < numSamples; i++) {
      const clamped = Math.max(-0.98, Math.min(0.98, samples[i]));
      view.setInt16(44 + i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    }

    const bytes = new Uint8Array(buf);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return 'data:audio/wav;base64,' + btoa(binary);
  }

  function playWavFallback(key, notes) {
    if (typeof Audio === 'undefined' || typeof btoa === 'undefined') return;
    try {
      if (!wavCache[key]) wavCache[key] = buildWavDataUri(notes);
      if (!fallbackAudioEl) {
        fallbackAudioEl = new Audio();
        fallbackAudioEl.playsInline = true;
        fallbackAudioEl.setAttribute('playsinline', '');
        fallbackAudioEl.setAttribute('webkit-playsinline', '');
      }
      fallbackAudioEl.pause();
      fallbackAudioEl.currentTime = 0;
      fallbackAudioEl.volume = 0.85;
      fallbackAudioEl.src = wavCache[key];
      const p = fallbackAudioEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }

  function refreshVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch (_) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    refreshVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      } else if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
    } catch (_) {}
  }

  function ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    forcePlaybackAudioSession();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
      try {
        const res = audioCtx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch (_) {}
    }
    return audioCtx;
  }

  function primeWebAudioSilentBuffer(ctx) {
    if (!ctx) return;
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  }

  function primeSpeechEngine() {
    if (speechPrimed) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const synth = window.speechSynthesis;
      if (typeof synth.resume === 'function') synth.resume();
      const primer = new SpeechSynthesisUtterance(' ');
      primer.volume = 0;
      primer.rate = 2;
      primer.lang = MF.State ? MF.State.get().settings.accent : 'en-GB';
      synth.speak(primer);
      speechPrimed = true;
    } catch (_) {}
  }

  function unlock(opts) {
    forcePlaybackAudioSession();
    const ctx = ensureAudioContext();
    if (ctx) primeWebAudioSilentBuffer(ctx);
    refreshVoices();
    if (!unlocked) {
      unlocked = true;
      // Prime HTML5 <audio> element inside gesture so fallback chimes are also unlocked on iOS
      playWavFallback('__silent__', [{ freq: 440, offset: 0, duration: 0.04, gain: 0.0001 }]);
      if (!(opts && opts.skipSpeechPrimer)) {
        primeSpeechEngine();
      }
    }
  }

  // Auto-unlock on the very first user gesture anywhere on the document (iOS Safari best practice)
  if (typeof document !== 'undefined') {
    const firstGesture = () => {
      unlock();
      if (audioCtx && audioCtx.state === 'running' && speechPrimed) {
        document.removeEventListener('touchend', firstGesture, true);
        document.removeEventListener('pointerdown', firstGesture, true);
        document.removeEventListener('click', firstGesture, true);
      }
    };
    document.addEventListener('touchend', firstGesture, true);
    document.addEventListener('pointerdown', firstGesture, true);
    document.addEventListener('click', firstGesture, true);
  }

  function isSfxEnabled() {
    return MF.State ? MF.State.get().settings.sfxEnabled : true;
  }

  function scheduleWebAudioNotes(ctx, notes) {
    const base = ctx.currentTime + 0.015;
    notes.forEach((n) => {
      const now = base + (n.offset || 0);
      const dur = n.duration || 0.25;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type || 'sine';
      osc.frequency.setValueAtTime(n.freq || 440, now);

      const peak = Math.min(0.45, n.gain || 0.26);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.04);
    });
  }

  function playNotes(key, notes) {
    if (!isSfxEnabled()) return;
    forcePlaybackAudioSession();
    const ctx = ensureAudioContext();
    if (ctx && ctx.state === 'running') {
      scheduleWebAudioNotes(ctx, notes);
      return;
    }
    // If AudioContext is still suspended/interrupted (very common on iPhone!), play via HTML5 <audio> WAV immediately
    playWavFallback(key, notes);
    if (ctx && (ctx.state === 'suspended' || ctx.state === 'interrupted')) {
      try {
        ctx.resume().then(() => {
          // Next taps will use live Web Audio cleanly
        }).catch(() => {});
      } catch (_) {}
    }
  }

  function playTap() {
    playNotes('tap', [
      { freq: 440, offset: 0, duration: 0.1, type: 'triangle', gain: 0.24 },
      { freq: 660, offset: 0.02, duration: 0.09, type: 'sine', gain: 0.18 }
    ]);
  }

  function playCount(n) {
    const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, (n || 1) - 1));
    const hz = PENTATONIC_HZ[idx];
    playNotes('cnt_' + idx, [
      { freq: hz, offset: 0, duration: 0.28, type: 'sine', gain: 0.30 },
      { freq: hz * 2, offset: 0.01, duration: 0.16, type: 'triangle', gain: 0.10 }
    ]);
  }

  // Warm wooden double-boop (zero harsh buzzer!)
  function playGentleTry() {
    playNotes('try', [
      { freq: 310, offset: 0, duration: 0.16, type: 'triangle', gain: 0.28 },
      { freq: 255, offset: 0.14, duration: 0.20, type: 'triangle', gain: 0.26 }
    ]);
  }

  function playCorrect() {
    playNotes('correct', [
      { freq: 523.25, offset: 0, duration: 0.20, type: 'sine', gain: 0.28 },
      { freq: 659.25, offset: 0.09, duration: 0.22, type: 'sine', gain: 0.28 },
      { freq: 783.99, offset: 0.18, duration: 0.30, type: 'sine', gain: 0.32 }
    ]);
  }

  function playCelebrate() {
    const freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    const notes = [];
    freqs.forEach((hz, i) => {
      notes.push({ freq: hz, offset: i * 0.085, duration: 0.34, type: 'sine', gain: 0.28 });
      notes.push({ freq: hz * 1.5, offset: i * 0.085 + 0.02, duration: 0.18, type: 'triangle', gain: 0.08 });
    });
    playNotes('celebrate', notes);
  }

  function playStickerUnlock() {
    const freqs = [659.25, 783.99, 987.77, 1318.51];
    playNotes('sticker', freqs.map((hz, i) => ({
      freq: hz, offset: i * 0.1, duration: 0.32, type: 'triangle', gain: 0.26
    })));
  }

  function playRestChime() {
    const freqs = [523.25, 440.0, 392.0];
    playNotes('rest', freqs.map((hz, i) => ({
      freq: hz, offset: i * 0.22, duration: 0.46, type: 'sine', gain: 0.24
    })));
  }

  const MALE_OR_NOVELTY_VOICES = [
    'daniel', 'arthur', 'oliver', 'aaron', 'alex', 'fred', 'ralph', 'albert', 'bruce',
    'eddy', 'reed', 'rocko', 'grandpa', 'gordon', 'malcolm', 'rishi', 'martin', 'junior',
    'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'good news', 'bad news', 'jester',
    'organ', 'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'male'
  ];

  function isBlockedVoice(v) {
    const name = String((v && v.name) || '').toLowerCase();
    return MALE_OR_NOVELTY_VOICES.some((bad) => {
      if (bad === 'male') return /\bmale\b/.test(name) && !/female/.test(name);
      return name.includes(bad);
    });
  }

  function getEnglishVoices(accent) {
    const voices = cachedVoices.length ? cachedVoices : refreshVoices();
    const target = (accent || 'en-GB').toLowerCase();
    const enAll = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('en'));
    const exact = enAll.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(target));
    const list = exact.length ? exact : enAll;
    // Sort female/non-blocked voices ahead of male/novelty voices in dropdown too
    return list.slice().sort((a, b) => Number(isBlockedVoice(a)) - Number(isBlockedVoice(b)));
  }

  function pickBestVoice(accent, preferredName) {
    const allVoices = cachedVoices.length ? cachedVoices : refreshVoices();
    const allEn = allVoices.filter((v) => (v.lang || '').toLowerCase().startsWith('en'));
    if (!allEn.length) return null;

    if (preferredName) {
      const matched = allEn.find((v) => v.name === preferredName);
      if (matched) return matched;
    }

    const target = (accent || 'en-GB').toLowerCase();
    const exactAccent = allEn.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(target));

    const femaleGbOrder = [
      'Martha', 'Serena', 'Kate', 'Stephanie', 'Google UK English Female',
      'Sonia', 'Libby', 'Hazel', 'Shelley', 'Sandy', 'Flo', 'Catherine'
    ];
    const femaleUsOrder = [
      'Samantha', 'Ava', 'Zoe', 'Allison', 'Nicky', 'Susan', 'Victoria',
      'Google US English', 'Aria', 'Jenny', 'Shelley', 'Sandy', 'Flo'
    ];
    const femaleAnyEnOrder = [
      'Martha', 'Serena', 'Kate', 'Stephanie', 'Samantha', 'Karen', 'Matilda',
      'Moira', 'Tessa', 'Ava', 'Zoe', 'Allison', 'Nicky', 'Sonia', 'Libby',
      'Aria', 'Google UK English Female', 'Google US English', 'Shelley', 'Sandy', 'Flo', 'Female'
    ];

    function findPreferred(pool, orderList) {
      for (const kw of orderList) {
        const kwLow = kw.toLowerCase();
        // Prefer Enhanced/Premium crisp voice variants if installed on iOS
        const enhanced = pool.find((v) => v.name && v.name.toLowerCase().includes(kwLow) && /enhanced|premium|natural/i.test(v.name) && !isBlockedVoice(v));
        if (enhanced) return enhanced;
        const hit = pool.find((v) => v.name && v.name.toLowerCase().includes(kwLow) && !isBlockedVoice(v));
        if (hit) return hit;
      }
      return null;
    }

    // 1. Try crisp female voices in the exact selected accent (e.g. Martha / Serena / Kate for en-GB)
    const primaryOrder = accent === 'en-US' ? femaleUsOrder : femaleGbOrder;
    const hitExactFemale = findPreferred(exactAccent, primaryOrder);
    if (hitExactFemale) return hitExactFemale;

    // 2. Try any non-male voice in the exact selected accent
    const anyNonMaleExact = exactAccent.find((v) => !isBlockedVoice(v));
    if (anyNonMaleExact) return anyNonMaleExact;

    // 3. If device has ONLY deep male voices (e.g. Daniel) for en-GB, pick a crisp female English voice (e.g. Karen / Moira / Samantha)
    const hitAnyFemale = findPreferred(allEn, femaleAnyEnOrder);
    if (hitAnyFemale) return hitAnyFemale;

    const anyNonMale = allEn.find((v) => !isBlockedVoice(v));
    return anyNonMale || exactAccent[0] || allEn[0];
  }

  function stopSpeech() {
    clearTimeout(speakRetryTimer);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function speak(text, opts) {
    if (!text) return;
    lastSpeakError = '';
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (opts && opts.onFallback) opts.onFallback('unsupported');
      return;
    }
    forcePlaybackAudioSession();
    const synth = window.speechSynthesis;
    const settings = MF.State ? MF.State.get().settings : { accent: 'en-GB', speechRate: 0.9, voiceName: '' };
    const accent = (opts && opts.accent) || settings.accent || 'en-GB';
    const rate = (opts && opts.rate) || settings.speechRate || 0.9;
    const skipVoiceObj = Boolean(opts && opts.skipVoiceObj);

    try {
      clearTimeout(speakRetryTimer);
      if (synth.speaking || synth.pending) synth.cancel();
      if (typeof synth.resume === 'function') synth.resume();

      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = accent;
      utter.rate = rate;
      // Crisp, bright, child-friendly female tone (never deep/boomy)
      utter.pitch = 1.16;
      utter.volume = 1;

      if (!skipVoiceObj) {
        const voice = pickBestVoice(accent, settings.voiceName);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || accent;
        }
      }

      let started = false;
      utter.onstart = () => {
        started = true;
        clearTimeout(speakRetryTimer);
        if (opts && opts.onStart) opts.onStart();
      };
      utter.onerror = (ev) => {
        lastSpeakError = (ev && ev.error) || 'error';
        if (!skipVoiceObj && !started) {
          speak(text, Object.assign({}, opts, { skipVoiceObj: true }));
          return;
        }
        if (opts && opts.onError) opts.onError(ev);
      };
      activeUtterance = utter;
      utter.onend = () => {
        if (activeUtterance === utter) activeUtterance = null;
        if (opts && opts.onEnd) opts.onEnd();
      };

      synth.speak(utter);

      if (!skipVoiceObj) {
        speakRetryTimer = setTimeout(() => {
          if (!started && activeUtterance === utter) {
            speak(text, Object.assign({}, opts, { skipVoiceObj: true }));
          }
        }, 700);
      }
    } catch (err) {
      lastSpeakError = String((err && err.message) || err);
      if (opts && opts.onFallback) opts.onFallback('error');
    }
  }

  function getDiagnostics() {
    const voices = refreshVoices();
    const accent = MF.State ? MF.State.get().settings.accent : 'en-GB';
    const picked = pickBestVoice(accent, MF.State ? MF.State.get().settings.voiceName : '');
    const sessionType = (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type) || 'n/a';
    const ctxState = audioCtx ? audioCtx.state : 'uninitialized';
    return {
      sfxEnabled: isSfxEnabled(),
      audioCtxState: ctxState,
      audioSessionType: sessionType,
      totalVoices: voices.length,
      enVoices: getEnglishVoices(accent).length,
      pickedVoice: picked ? `${picked.name} (${picked.lang})` : 'system default',
      lastSpeakError
    };
  }

  function testVoice(onStatus) {
    forcePlaybackAudioSession();
    const ctx = ensureAudioContext();
    if (ctx) primeWebAudioSilentBuffer(ctx);
    refreshVoices();
    unlocked = true;
    speechPrimed = true;
    // Play chime directly via HTML5 <audio> WAV (NOT overwritten by __silent__)!
    playWavFallback('test_chime', [
      { freq: 523.25, offset: 0, duration: 0.22, type: 'sine', gain: 0.36 },
      { freq: 659.25, offset: 0.11, duration: 0.24, type: 'sine', gain: 0.36 },
      { freq: 783.99, offset: 0.22, duration: 0.34, type: 'sine', gain: 0.38 }
    ]);

    const d = getDiagnostics();
    const hasApi = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (!hasApi) {
      if (onStatus) onStatus('⚠️ 此瀏覽器不支援語音 API（木琴測試音已播放）。');
      return;
    }

    let started = false;
    const guard = setTimeout(() => {
      if (!started && onStatus) {
        const info = getDiagnostics();
        onStatus(
          `⚠️ 語音未啟動（音訊:${info.audioCtxState} / 通道:${info.audioSessionType} / 語音數:${info.enVoices}）。請調高媒體音量並確認未連接靜音藍牙裝置。`
        );
      }
    }, 1100);

    speak('Hello! Welcome to the Magic Forest Animal Party! One, two, three!', {
      onStart: () => {
        started = true;
        clearTimeout(guard);
        const info = getDiagnostics();
        if (onStatus) onStatus(`✅ 播放中（${info.pickedVoice}）`);
      },
      onError: (ev) => {
        clearTimeout(guard);
        const code = (ev && ev.error) || d.lastSpeakError || 'blocked';
        if (onStatus) onStatus(`⚠️ 語音錯誤 (${code})，請改用 iOS Safari 並調高媒體音量。`);
      }
    });
  }

  let blendTimers = [];

  function cancelBlendSequence() {
    blendTimers.forEach((t) => clearTimeout(t));
    blendTimers = [];
  }

  function playClap() {
    playNotes('clap', [
      { freq: 340, offset: 0, duration: 0.09, type: 'triangle', gain: 0.34 },
      { freq: 680, offset: 0.015, duration: 0.08, type: 'sine', gain: 0.22 }
    ]);
  }

  function speakPhoneme(grapheme, withKeyword) {
    if (!grapheme) return;
    cancelBlendSequence();
    if (MF.State) MF.State.recordPhonemeHeard(grapheme);
    const cue = MF.Data ? MF.Data.getPhonemeCue(grapheme, withKeyword !== false) : String(grapheme);
    playTap();
    speak(cue);
  }

  /**
   * Blending Train dual audio: plays each phoneme slowly with rising pentatonic tone
   * & highlights each carriage via onStep(idx), then blends smoothly into fullWord.
   */
  function speakBlendSequence(phonemes, fullWord, onStep, onDone) {
    cancelBlendSequence();
    stopSpeech();
    if (!Array.isArray(phonemes) || !phonemes.length) {
      if (fullWord) speak(fullWord);
      if (onDone) onDone();
      return;
    }

    const stepMs = 560;
    phonemes.forEach((ph, idx) => {
      const t = setTimeout(() => {
        if (onStep) onStep(idx);
        playCount(idx + 1);
        const entry = MF.Data ? MF.Data.findSound(ph) : null;
        const soundText = entry ? entry.ttsSound : ph;
        speak(soundText, { rate: 0.82 });
      }, idx * stepMs);
      blendTimers.push(t);
    });

    const finalTimer = setTimeout(() => {
      if (onStep) onStep(-1);
      playCorrect();
      if (fullWord) speak(fullWord, { rate: 0.85 });
      if (onDone) onDone();
    }, phonemes.length * stepMs + 240);
    blendTimers.push(finalTimer);
  }

  function speakPhonics(word) {
    if (!word) return;
    cancelBlendSequence();
    if (MF.State) MF.State.recordPhonemeHeard(word);
    const soundEntry = MF.Data ? MF.Data.findSound(word) : null;
    if (soundEntry) {
      speakPhoneme(word, true);
      return;
    }
    playTap();
    speak(String(word));
  }

  MF.Audio = {
    unlock,
    playTap,
    playClap,
    playCount,
    playGentleTry,
    playCorrect,
    playCelebrate,
    playStickerUnlock,
    playRestChime,
    speak,
    speakPhoneme,
    speakBlendSequence,
    cancelBlendSequence,
    testVoice,
    speakPhonics,
    stopSpeech: () => {
      cancelBlendSequence();
      stopSpeech();
    },
    getEnglishVoices,
    getDiagnostics,
    isUnlocked: () => unlocked
  };
})(typeof window !== 'undefined' ? window : globalThis);
