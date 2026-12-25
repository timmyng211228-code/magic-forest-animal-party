/* ==========================================================================
   Audio & Speech Engine
   - Web Speech API (default en-GB British, switchable to en-US American)
   - Web Audio API soft marimba / pentatonic chimes (NO looping background music)
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  let audioCtx = null;
  let cachedVoices = [];
  let unlocked = false;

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
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function unlock() {
    unlocked = true;
    ensureAudioContext();
    refreshVoices();
  }

  function isSfxEnabled() {
    return MF.State ? MF.State.get().settings.sfxEnabled : true;
  }

  function playNote(freq, startOffset, duration, type, peakGain) {
    if (!isSfxEnabled()) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + (startOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.14, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.25));

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + (duration || 0.25) + 0.03);
  }

  function playTap() {
    playNote(440, 0, 0.09, 'triangle', 0.11);
    playNote(660, 0.02, 0.08, 'sine', 0.07);
  }

  function playCount(n) {
    const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, (n || 1) - 1));
    const hz = PENTATONIC_HZ[idx];
    playNote(hz, 0, 0.26, 'sine', 0.15);
    playNote(hz * 2, 0.01, 0.16, 'triangle', 0.05);
  }

  // Warm wooden double-boop (zero harsh buzzer!)
  function playGentleTry() {
    playNote(310, 0, 0.14, 'triangle', 0.12);
    playNote(260, 0.13, 0.18, 'triangle', 0.11);
  }

  function playCorrect() {
    playNote(523.25, 0, 0.18, 'sine', 0.14);
    playNote(659.25, 0.09, 0.20, 'sine', 0.14);
    playNote(783.99, 0.18, 0.28, 'sine', 0.16);
  }

  function playCelebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((hz, i) => {
      playNote(hz, i * 0.085, 0.34, 'sine', 0.15);
      playNote(hz * 1.5, i * 0.085 + 0.02, 0.16, 'triangle', 0.04);
    });
  }

  function playStickerUnlock() {
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((hz, i) => playNote(hz, i * 0.1, 0.3, 'triangle', 0.13));
  }

  function playRestChime() {
    const notes = [523.25, 440.0, 392.0];
    notes.forEach((hz, i) => playNote(hz, i * 0.22, 0.45, 'sine', 0.11));
  }

  function getEnglishVoices(accent) {
    const voices = cachedVoices.length ? cachedVoices : refreshVoices();
    const target = (accent || 'en-GB').toLowerCase();
    const exact = voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(target));
    if (exact.length) return exact;
    return voices.filter((v) => (v.lang || '').toLowerCase().startsWith('en'));
  }

  function pickBestVoice(accent, preferredName) {
    const voices = getEnglishVoices(accent);
    if (!voices.length) return null;
    if (preferredName) {
      const matched = voices.find((v) => v.name === preferredName);
      if (matched) return matched;
    }
    const preferredOrder = accent === 'en-US'
      ? ['Samantha', 'Google US English', 'Aria', 'Ava', 'Natural', 'Allison']
      : ['Serena', 'Martha', 'Google UK English Female', 'Sonia', 'Libby', 'Daniel', 'Natural'];
    for (const kw of preferredOrder) {
      const hit = voices.find((v) => v.name.includes(kw));
      if (hit) return hit;
    }
    return voices[0];
  }

  let activeUtterance = null;
  let speakTimer = null;

  function stopSpeech() {
    clearTimeout(speakTimer);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function speak(text, opts) {
    if (!text) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (opts && opts.onFallback) opts.onFallback('unsupported');
      return;
    }
    const synth = window.speechSynthesis;
    const settings = MF.State ? MF.State.get().settings : { accent: 'en-GB', speechRate: 0.85, voiceName: '' };
    const accent = (opts && opts.accent) || settings.accent || 'en-GB';
    const rate = (opts && opts.rate) || settings.speechRate || 0.85;

    function fireUtterance() {
      try {
        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = accent;
        utter.rate = rate;
        utter.pitch = 1.06;
        const voice = pickBestVoice(accent, settings.voiceName);
        if (voice) utter.voice = voice;
        if (opts && opts.onStart) utter.onstart = opts.onStart;
        if (opts && opts.onError) utter.onerror = opts.onError;
        // Retain reference to prevent Chrome GC from cancelling speech mid-way
        activeUtterance = utter;
        utter.onend = () => {
          if (activeUtterance === utter) activeUtterance = null;
          if (opts && opts.onEnd) opts.onEnd();
        };
        if (typeof synth.resume === 'function') synth.resume();
        synth.speak(utter);
      } catch (_) {
        if (opts && opts.onFallback) opts.onFallback('error');
      }
    }

    try {
      clearTimeout(speakTimer);
      if (synth.speaking || synth.pending) {
        synth.cancel();
        // Small delay avoids Chrome/Safari dropping utterances spoken immediately after cancel()
        speakTimer = setTimeout(fireUtterance, 65);
      } else {
        fireUtterance();
      }
    } catch (_) {
      if (opts && opts.onFallback) opts.onFallback('error');
    }
  }

  function testVoice(onStatus) {
    unlock();
    playCorrect();
    const hasApi = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (!hasApi) {
      if (onStatus) onStatus('⚠️ 目前預覽環境不支援系統語音（請下載單檔版用 Chrome / Safari 開啟）。');
      return;
    }
    const voices = refreshVoices();
    let started = false;
    const guard = setTimeout(() => {
      if (!started && onStatus) {
        onStatus(
          voices.length === 0
            ? '⚠️ 預覽視窗未載入裝置語音包（屬內嵌 Preview 正常限制），下載單檔版以 Chrome / Safari 開啟即可正常發音！'
            : '⚠️ 預覽視窗可能封鎖了語音輸出；若聽得到木琴聲但無人聲，請用 Chrome / Safari 直接開啟單檔版。'
        );
      }
    }, 900);

    speak('Hello! Welcome to the Magic Forest Animal Party! One, two, three!', {
      onStart: () => {
        started = true;
        clearTimeout(guard);
        if (onStatus) onStatus('✅ 英語語音播放中！');
      },
      onError: () => {
        clearTimeout(guard);
        if (onStatus) onStatus('⚠️ 語音被目前預覽框架封鎖，請下載單檔版用 Chrome / Safari 開啟。');
      }
    });
  }

  function speakPhonics(word) {
    if (!word) return;
    if (MF.State) MF.State.recordWordHeard(word);
    const cue = MF.Data ? MF.Data.getPhonicsSpeechCue(word) : word;
    playTap();
    speak(cue);
  }

  MF.Audio = {
    unlock,
    playTap,
    playCount,
    playGentleTry,
    playCorrect,
    playCelebrate,
    playStickerUnlock,
    playRestChime,
    speak,
    testVoice,
    speakPhonics,
    stopSpeech,
    getEnglishVoices,
    isUnlocked: () => unlocked
  };
})(typeof window !== 'undefined' ? window : globalThis);
