/* ==========================================================================
   Magic Forest Phonics Party — 6 Pure Phonics Games × 3 Age Tiers (18 Modes)
   - Zero math/logic content — 100% synthetic Phonics (SATPIN → CVC → Digraphs)
   - Synchronized single-story handwritten SVG lowercase tiles on screen
   - Montessori Red Vowels / Blue Consonants + Sound Buttons (● / ▬) + Tricky ❤️
   - Age 3 (Sprout): 4 Qs/round, pure tap-only, lowercase focus
   - Age 4–5 (Bloom/Oak): 5 Qs/round, hybrid drag-and-drop + tap fallback
   - Zero-stress scaffolding: gentle wobble + warm tone, .hint-glow after 2 tries
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = copy[i];
      copy[i] = copy[j];
      copy[j] = t;
    }
    return copy;
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function pickDistinct(pool, answerItem, keyFn, count) {
    const ansKey = keyFn(answerItem);
    const others = shuffle(pool.filter((x) => keyFn(x) !== ansKey));
    const result = [answerItem];
    const seen = new Set([ansKey]);
    for (const item of others) {
      const k = keyFn(item);
      if (!seen.has(k)) {
        seen.add(k);
        result.push(item);
      }
      if (result.length >= (count || 3)) break;
    }
    return shuffle(result);
  }

  function getRoundsCount(ageTier) {
    return ageTier === 3 ? 4 : 5;
  }

  // =========================================================================
  // PURE QUESTION GENERATORS (6 Games × 3 Ages = 18 Pure Phonics Modes)
  // =========================================================================
  function generateQuestion(gameId, ageTier, qIndex) {
    switch (gameId) {
      case 'sounds': return genSounds(ageTier, qIndex);
      case 'begin': return genBegin(ageTier, qIndex);
      case 'blend': return genBlend(ageTier, qIndex);
      case 'rhyme': return genRhyme(ageTier, qIndex);
      case 'vowel': return genVowel(ageTier, qIndex);
      case 'sight': return genSight(ageTier, qIndex);
      default: return genSounds(ageTier, qIndex);
    }
  }

  // --- 1. Bear's Sound Garden (Letter Sounds / Case Match / Digraphs) ---
  function genSounds(ageTier, qIndex) {
    const allSounds = MF.Data.PHONICS_SOUNDS;
    if (ageTier === 3) {
      // SATPIN Group 1 first, then Group 2 core
      const pool = allSounds.filter((s) => s.group <= 2);
      const target = pool[qIndex % 6] && qIndex < 3
        ? allSounds.filter((s) => s.group === 1)[qIndex % 6]
        : pickOne(pool);
      const choices = pickDistinct(pool, target, (s) => s.grapheme, 3);
      return {
        gameId: 'sounds', ageTier, mode: 'sound_pick',
        target, answer: target.grapheme, choices,
        promptEn: `Tap the letter that says ${target.ipa} (${target.keyword})!`,
        speakEn: `${target.ttsSound}... ${target.keyword}! Tap the letter that makes ${target.ttsSound}!`,
        phonemes: [target.grapheme],
        celebrateEn: `Yay! ${target.ttsSound}... ${target.keyword}!`
      };
    }

    if (ageTier === 4) {
      const singles = allSounds.filter((s) => !s.isDigraph);
      if (qIndex % 2 === 0) {
        const target = pickOne(singles);
        const choices = pickDistinct(singles, target, (s) => s.grapheme, 3);
        return {
          gameId: 'sounds', ageTier, mode: 'sound_pick',
          target, answer: target.grapheme, choices,
          promptEn: `Find the letter sound ${target.ipa} for "${target.keyword}"!`,
          speakEn: `Listen! ${target.ttsSound}... ${target.keyword}! Which letter makes ${target.ttsSound}?`,
          phonemes: [target.grapheme],
          celebrateEn: `Great ears! ${target.ttsSound}... ${target.keyword}!`
        };
      }
      // Uppercase <-> single-story lowercase matching (keeps pure phonics sound!)
      const casePool = singles.filter((s) => ['a', 'b', 'd', 'e', 'g', 'h', 'm', 'n', 'p', 'r', 's', 't'].includes(s.grapheme));
      const target = pickOne(casePool);
      const choices = pickDistinct(singles, target, (s) => s.grapheme, 3);
      return {
        gameId: 'sounds', ageTier, mode: 'case_match',
        target, answer: target.grapheme, choices,
        promptEn: `Match BIG "${target.upper}" to its small letter!`,
        speakEn: `Match big ${target.ttsSound} for ${target.keyword} to its small letter!`,
        phonemes: [target.grapheme],
        celebrateEn: `Spot on! ${target.ttsSound} for ${target.keyword}!`
      };
    }

    // Age 5: Core Digraphs (sh, ch, th, ee, oo, ck)
    const digraphs = allSounds.filter((s) => s.isDigraph);
    const target = digraphs[qIndex % digraphs.length];
    const choices = pickDistinct(digraphs, target, (s) => s.grapheme, 3);
    return {
      gameId: 'sounds', ageTier, mode: 'sound_pick',
      target, answer: target.grapheme, choices,
      promptEn: `Which 2-letter sound says ${target.ipa} like "${target.keyword}"?`,
      speakEn: `Two letters make one sound! ${target.ttsSound}... ${target.keyword}! Tap the sound ${target.ttsSound}!`,
      phonemes: [target.grapheme],
      celebrateEn: `Brilliant! ${target.ttsSound} in ${target.keyword}!`
    };
  }

  // --- 2. Squirrel's First & Last Sounds ---
  function genBegin(ageTier, qIndex) {
    if (ageTier === 3) {
      const pair = MF.Data.SAME_BEGIN_PAIRS[qIndex % MF.Data.SAME_BEGIN_PAIRS.length];
      const soundObj = MF.Data.findSound(pair.sound);
      const choices = shuffle([pair.match, pair.distractors[0], pair.distractors[1]]);
      return {
        gameId: 'begin', ageTier, mode: 'same_begin_pic',
        sound: pair.sound,
        target: pair.target,
        answer: pair.match.word,
        choices,
        promptEn: `Which picture starts with the SAME sound as "${pair.target.word}"?`,
        speakEn: `${soundObj ? soundObj.ttsSound : pair.sound}... ${pair.target.word}! Which picture starts with the same sound?`,
        phonemes: [pair.sound],
        celebrateEn: `Yes! ${pair.target.word} and ${pair.match.word} both start with ${soundObj ? soundObj.ttsSound : pair.sound}!`
      };
    }

    const cvcSimple = MF.Data.CVC_WORDS.filter((w) => !w.hasDigraph);
    if (ageTier === 4) {
      const target = cvcSimple[(qIndex * 3 + Math.floor(Math.random() * 3)) % cvcSimple.length];
      const firstPh = target.phonemes[0];
      const singles = MF.Data.PHONICS_SOUNDS.filter((s) => !s.isDigraph && !s.isVowel);
      const ansSound = MF.Data.findSound(firstPh);
      const choices = pickDistinct(singles, ansSound, (s) => s.grapheme, 3);
      return {
        gameId: 'begin', ageTier, mode: 'slot_sound',
        slotPos: 'first',
        targetWord: target,
        answer: firstPh,
        choices,
        promptEn: `What sound comes FIRST in "${target.word}"?`,
        speakEn: `Listen to the first sound! ${target.word}! What sound starts ${target.word}?`,
        phonemes: [firstPh],
        celebrateEn: `Awesome! ${ansSound.ttsSound} starts ${target.word}!`
      };
    }

    // Age 5: Ending Sound (including Digraph tails like sh, ck!)
    const endPool = MF.Data.CVC_WORDS.filter((w) => w.phonemes.length === 3);
    const target = qIndex % 2 === 1
      ? pickOne(endPool.filter((w) => w.hasDigraph && (w.phonemes[2] === 'sh' || w.phonemes[2] === 'ck')))
      : pickOne(endPool.filter((w) => !w.hasDigraph));
    const lastPh = target.phonemes[target.phonemes.length - 1];
    const ansSound = MF.Data.findSound(lastPh);
    const distractorPool = ansSound.isDigraph
      ? MF.Data.PHONICS_SOUNDS.filter((s) => ['sh', 'ch', 'th', 'ck', 't', 'g', 'p'].includes(s.grapheme))
      : MF.Data.PHONICS_SOUNDS.filter((s) => !s.isDigraph && !s.isVowel);
    const choices = pickDistinct(distractorPool, ansSound, (s) => s.grapheme, 3);
    return {
      gameId: 'begin', ageTier, mode: 'slot_sound',
      slotPos: 'last',
      targetWord: target,
      answer: lastPh,
      choices,
      promptEn: `Listen to the END of "${target.word}"! Which sound finishes it?`,
      speakEn: `Listen carefully to the LAST sound! ${target.word}! What sound is at the end of ${target.word}?`,
      phonemes: [lastPh],
      celebrateEn: `Super listening! ${target.word} ends with ${ansSound.ttsSound}!`
    };
  }

  // --- 3. Owl's Blending Train (Dual Interactive Audio!) ---
  function genBlend(ageTier, qIndex) {
    const simpleWords = MF.Data.CVC_WORDS.filter((w) => !w.hasDigraph);
    if (ageTier === 3) {
      // Slow 2-part onset + rime blend to picture
      const pool = simpleWords.filter((w) => w.ageMin <= 3);
      const target = pool[qIndex % pool.length];
      const parts = [target.phonemes[0], target.phonemes.slice(1).join('')];
      const choices = pickDistinct(pool, target, (w) => w.word, 3);
      return {
        gameId: 'blend', ageTier, mode: 'blend_pic',
        targetWord: target,
        trainParts: parts,
        answer: target.word,
        choices,
        promptEn: 'Listen to the train blend the word! Tap the picture.',
        speakEn: `${target.word}`,
        phonemes: target.phonemes,
        celebrateEn: `Choo-choo! ${target.word}!`
      };
    }

    if (ageTier === 4) {
      // 3-carriage CVC train -> tap each car + Sound Button, then pick picture
      const target = simpleWords[(qIndex * 4 + Math.floor(Math.random() * 4)) % simpleWords.length];
      const choices = pickDistinct(simpleWords, target, (w) => w.word, 3);
      return {
        gameId: 'blend', ageTier, mode: 'blend_pic',
        targetWord: target,
        trainParts: target.phonemes.slice(),
        answer: target.word,
        choices,
        promptEn: 'Tap the train cars to blend the sounds! Which picture is it?',
        speakEn: `${target.word}`,
        phonemes: target.phonemes,
        celebrateEn: `Well done! You blended ${target.word}!`
      };
    }

    // Age 5: Build CVC & Digraph train by placing tiles in order!
    const pool = qIndex % 2 === 0
      ? MF.Data.CVC_WORDS.filter((w) => w.hasDigraph)
      : simpleWords;
    const target = pool[qIndex % pool.length];
    const extraPool = MF.Data.PHONICS_SOUNDS.filter((s) => !target.phonemes.includes(s.grapheme));
    const distractor = pickOne(extraPool.filter((s) => Boolean(s.isDigraph) === Boolean(target.hasDigraph)));
    const tilePool = shuffle(target.phonemes.concat([distractor.grapheme]));
    return {
      gameId: 'blend', ageTier, mode: 'build_train',
      targetWord: target,
      answer: target.phonemes.slice(),
      tiles: tilePool,
      promptEn: `Build the train to spell "${target.word}"!`,
      speakEn: `Listen and build the word: ${target.word}!`,
      phonemes: target.phonemes,
      celebrateEn: `Amazing spelling! ${target.word}!`
    };
  }

  // --- 4. Bunny's Rhyming Meadow ---
  function genRhyme(ageTier, qIndex) {
    const rhymePairs = [
      { a: 'cat', b: 'hat', fam: 'at' },
      { a: 'dog', b: 'log', fam: 'og' },
      { a: 'sun', b: 'bun', fam: 'un' },
      { a: 'bug', b: 'rug', fam: 'ug' },
      { a: 'pig', b: 'wig', fam: 'ig' },
      { a: 'fox', b: 'box', fam: 'ox' },
      { a: 'hen', b: 'pen', fam: 'en' },
      { a: 'net', b: 'jet', fam: 'et' }
    ];
    const byWord = (w) => MF.Data.CVC_WORDS.find((x) => x.word === w);

    if (ageTier === 3) {
      const pair = rhymePairs[qIndex % rhymePairs.length];
      const target = byWord(pair.a);
      const match = byWord(pair.b);
      const nonRhymes = shuffle(MF.Data.CVC_WORDS.filter((x) => !x.hasDigraph && x.family !== pair.fam));
      const choices = shuffle([match, nonRhymes[0], nonRhymes[1]]);
      return {
        gameId: 'rhyme', ageTier, mode: 'rhyme_match',
        targetWord: target,
        answer: match.word,
        choices,
        promptEn: `Which picture RHYMES with "${target.word}"?`,
        speakEn: `${target.word}! Which word rhymes with ${target.word}?`,
        phonemes: target.phonemes,
        celebrateEn: `Yay! ${target.word} and ${match.word} rhyme!`
      };
    }

    if (ageTier === 4) {
      // 3 words from same family + 1 odd-one-out
      const groups = [
        { fam: 'at', words: ['cat', 'hat', 'bat'], odd: 'pig' },
        { fam: 'an', words: ['fan', 'pan', 'van'], odd: 'dog' },
        { fam: 'og', words: ['dog', 'log', 'frog'], odd: 'sun' }
      ];
      if (qIndex % 2 === 0) {
        const g = groups[Math.floor(qIndex / 2) % groups.length];
        const items = shuffle([
          ...g.words.map((w) => ({ word: w, svgKey: w, isOdd: false })),
          { word: g.odd, svgKey: g.odd, isOdd: true }
        ]);
        return {
          gameId: 'rhyme', ageTier, mode: 'rhyme_odd',
          family: g.fam,
          items,
          answer: g.odd,
          promptEn: 'Three words rhyme! Tap the ONE that does NOT rhyme.',
          speakEn: `Listen closely: ${items.map((i) => i.word).join(', ')}. Which one does NOT rhyme?`,
          phonemes: [],
          celebrateEn: `Sharp ears! ${g.odd} does not rhyme!`
        };
      }
      const pair = rhymePairs[(qIndex + 2) % rhymePairs.length];
      const target = byWord(pair.a);
      const match = byWord(pair.b);
      const nonRhymes = shuffle(MF.Data.CVC_WORDS.filter((x) => !x.hasDigraph && x.family !== pair.fam));
      return {
        gameId: 'rhyme', ageTier, mode: 'rhyme_match',
        targetWord: target,
        answer: match.word,
        choices: shuffle([match, nonRhymes[0], nonRhymes[1]]),
        promptEn: `Find the word that RHYMES with "${target.word}"!`,
        speakEn: `Listen! Which word rhymes with ${target.word}?`,
        phonemes: target.phonemes,
        celebrateEn: `Awesome! ${target.word} rhymes with ${match.word}!`
      };
    }

    // Age 5: Word Families Builder (onset + rime family: -at, -an, -ig, -op, -ug)
    const familyTargets = ['cat', 'hat', 'bat', 'fan', 'pan', 'van', 'pig', 'wig', 'mop', 'top', 'bug', 'rug']
      .map(byWord).filter(Boolean);
    const target = familyTargets[(qIndex * 2 + Math.floor(Math.random() * 2)) % familyTargets.length];
    const onset = target.phonemes[0];
    const rime = target.family;
    const consonants = MF.Data.PHONICS_SOUNDS.filter((s) => !s.isDigraph && !s.isVowel);
    const ansSound = MF.Data.findSound(onset);
    const choices = pickDistinct(consonants, ansSound, (s) => s.grapheme, 3);
    return {
      gameId: 'rhyme', ageTier, mode: 'word_family',
      targetWord: target,
      rime,
      answer: onset,
      choices,
      promptEn: `Add the first sound to "-${rime}" to make "${target.word}"!`,
      speakEn: `Let's make the word ${target.word}! Which sound goes before ${rime}?`,
      phonemes: target.phonemes,
      celebrateEn: `Super! ${ansSound.ttsSound} and ${rime} make ${target.word}!`
    };
  }

  // --- 5. Fox's Vowel Bakery (Syllable Clapping / Sound Bubbles / Short Vowels) ---
  function genVowel(ageTier, qIndex) {
    if (ageTier === 3) {
      const ones = MF.Data.SYLLABLE_WORDS.filter((w) => w.claps === 1);
      const twos = MF.Data.SYLLABLE_WORDS.filter((w) => w.claps === 2);
      const target = qIndex % 2 === 0 ? ones[qIndex % ones.length] : twos[qIndex % twos.length];
      return {
        gameId: 'vowel', ageTier, mode: 'syllable_clap',
        target,
        answer: target.claps,
        choices: [1, 2],
        promptEn: `Clap the beats in "${target.word}"! 1 clap or 2 claps?`,
        speakEn: `Clap the word with Fox! ${target.parts.join('... ')}! ${target.word}! How many claps?`,
        phonemes: [],
        celebrateEn: `Yay! ${target.parts.join(' - ')} has ${target.claps === 1 ? 'one clap' : 'two claps'}!`
      };
    }

    const cvcSimple = MF.Data.CVC_WORDS.filter((w) => !w.hasDigraph && w.phonemes.length === 3);
    if (ageTier === 4) {
      // Sound Bubbles segmenting + fill missing first or last letter
      const target = cvcSimple[(qIndex * 5 + Math.floor(Math.random() * 3)) % cvcSimple.length];
      const missingIdx = qIndex % 2 === 0 ? 0 : 2;
      const ansChar = target.phonemes[missingIdx];
      const ansSound = MF.Data.findSound(ansChar);
      const consonants = MF.Data.PHONICS_SOUNDS.filter((s) => !s.isDigraph && !s.isVowel);
      const choices = pickDistinct(consonants, ansSound, (s) => s.grapheme, 3);
      return {
        gameId: 'vowel', ageTier, mode: 'sound_bubbles',
        targetWord: target,
        missingIdx,
        answer: ansChar,
        choices,
        promptEn: `Tap the 3 sound bubbles, then fill the missing letter in "${target.word}"!`,
        speakEn: `Tap the sound bubbles for ${target.word}! Which letter is missing?`,
        phonemes: target.phonemes,
        celebrateEn: `Great segmenting! ${target.word}!`
      };
    }

    // Age 5: Short Vowel Bakery (a / e / i / o / u) — covers all 5 short vowels!
    const vowelsOrder = ['a', 'e', 'i', 'o', 'u'];
    const targetVowel = vowelsOrder[qIndex % 5];
    const vowelWords = cvcSimple.filter((w) => w.vowel === targetVowel);
    const target = pickOne(vowelWords);
    const vowelSounds = vowelsOrder.map((v) => MF.Data.findSound(v));
    const ansSound = MF.Data.findSound(targetVowel);
    const choices = pickDistinct(vowelSounds, ansSound, (s) => s.grapheme, 4);
    return {
      gameId: 'vowel', ageTier, mode: 'missing_vowel',
      targetWord: target,
      answer: targetVowel,
      choices,
      promptEn: `Bake the word "${target.word}"! Which RED vowel goes in the middle?`,
      speakEn: `Listen to the middle vowel! ${target.word}! Which short vowel is in ${target.word}?`,
      phonemes: target.phonemes,
      celebrateEn: `Yummy! ${ansSound.ttsSound} makes ${target.word}!`
    };
  }

  // --- 6. Forest Story Lanterns (Vocab Hunt / Sight & Tricky Words / Decodable Sentences) ---
  function genSight(ageTier, qIndex) {
    if (ageTier === 3) {
      const pool = MF.Data.CVC_WORDS.filter((w) => w.ageMin <= 3);
      const target = pool[(qIndex * 3 + Math.floor(Math.random() * 2)) % pool.length];
      const choices = pickDistinct(pool, target, (w) => w.word, 3);
      return {
        gameId: 'sight', ageTier, mode: 'vocab_hunt',
        targetWord: target,
        answer: target.word,
        choices,
        promptEn: `Listen and tap the "${target.word}"!`,
        speakEn: `Can you find the ${target.word}? Tap the ${target.word}!`,
        phonemes: target.phonemes,
        celebrateEn: `Found it! That is a ${target.word}!`
      };
    }

    if (ageTier === 4) {
      // Alternate Tricky Heart Words & Decodable Sight Words
      const trickyPool = MF.Data.SIGHT_WORDS.filter((w) => w.tricky);
      const decodablePool = MF.Data.SIGHT_WORDS.filter((w) => !w.tricky);
      const target = qIndex % 2 === 0
        ? trickyPool[qIndex % trickyPool.length]
        : decodablePool[qIndex % decodablePool.length];
      const choices = pickDistinct(MF.Data.SIGHT_WORDS, target, (w) => w.word, 3);
      return {
        gameId: 'sight', ageTier, mode: 'sight_lantern',
        target,
        answer: target.word,
        choices,
        promptEn: target.tricky
          ? `Catch the ❤️ Heart Word: "${target.word}"!`
          : `Catch the forest lantern: "${target.word}"!`,
        speakEn: `Tap the lantern that says: ${target.word}! ${target.example}`,
        phonemes: [],
        celebrateEn: `Sparkling! You caught "${target.word}"!`
      };
    }

    // Age 5: Decodable Mini-Sentences
    const sent = MF.Data.DECODABLE_SENTENCES[qIndex % MF.Data.DECODABLE_SENTENCES.length];
    const scenes = shuffle([
      { id: sent.id, top: sent.scene.top, base: sent.scene.base, mode: sent.scene.mode },
      sent.distractors[0],
      sent.distractors[1]
    ]);
    return {
      gameId: 'sight', ageTier, mode: 'decodable_sentence',
      sentence: sent,
      answer: sent.id,
      scenes,
      promptEn: 'Read the forest sentence and tap the matching picture!',
      speakEn: sent.text,
      phonemes: [],
      celebrateEn: `Wonderful reading! ${sent.text}`
    };
  }

  // =========================================================================
  // HYBRID DRAG-AND-DROP + TAP FALLBACK UTILITY
  // =========================================================================
  function setupHybridInteractions(stageEl, ageTier, opts) {
    const dragEnabled = MF.State ? MF.State.isDragEnabled(ageTier) : ageTier >= 4;
    let selectedEl = null;

    function clearSelection() {
      if (selectedEl) selectedEl.classList.remove('selected');
      selectedEl = null;
    }

    function handleShortTap(el, payload) {
      if (opts.onTap) {
        opts.onTap(payload, el);
        return;
      }
      if (MF.Audio) MF.Audio.playTap();
      if (selectedEl === el) {
        clearSelection();
      } else {
        clearSelection();
        selectedEl = el;
        el.classList.add('selected');
      }
      if (opts.onSelect) opts.onSelect(payload, el);
    }

    function bindDraggable(el, payload) {
      el.dataset.dragReady = '1';
      el.style.touchAction = dragEnabled ? 'none' : 'manipulation';
      el.addEventListener('pointerdown', (e) => {
        if (el.dataset.locked === '1') return;
        if (!dragEnabled) {
          handleShortTap(el, payload);
          return;
        }

        const startX = e.clientX;
        const startY = e.clientY;
        let dragging = false;
        let ghost = null;
        let activeZone = null;

        function onMove(ev) {
          const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (!dragging && dist > 8) {
            dragging = true;
            clearSelection();
            ghost = el.cloneNode(true);
            ghost.classList.add('drag-ghost');
            ghost.style.width = el.offsetWidth + 'px';
            ghost.style.height = el.offsetHeight + 'px';
            document.body.appendChild(ghost);
            el.style.opacity = '0.35';
          }
          if (dragging && ghost) {
            ghost.style.left = ev.clientX + 'px';
            ghost.style.top = ev.clientY + 'px';
            const zones = Array.from(stageEl.querySelectorAll('.drop-target'));
            let hit = null;
            zones.forEach((z) => {
              const r = z.getBoundingClientRect();
              if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
                hit = z;
              }
            });
            if (activeZone && activeZone !== hit) activeZone.classList.remove('drop-active');
            if (hit) hit.classList.add('drop-active');
            activeZone = hit;
          }
        }

        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (ghost) ghost.remove();
          el.style.opacity = '';
          if (activeZone) activeZone.classList.remove('drop-active');

          if (dragging) {
            if (activeZone && opts.onDrop) opts.onDrop(payload, activeZone, el);
          } else {
            handleShortTap(el, payload);
          }
        }

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    }

    function bindDropZone(zoneEl) {
      zoneEl.classList.add('drop-target');
      zoneEl.addEventListener('click', () => {
        if (!selectedEl) return;
        const payload = selectedEl._mfPayload;
        const srcEl = selectedEl;
        clearSelection();
        if (opts.onDrop) opts.onDrop(payload, zoneEl, srcEl);
      });
    }

    return {
      bindDraggable: (el, payload) => {
        el._mfPayload = payload;
        bindDraggable(el, payload);
      },
      bindDropZone,
      clearSelection
    };
  }

  // =========================================================================
  // GAME RUNNER (Mounts Pure Phonics Questions Into #game-stage)
  // =========================================================================
  function mountQuestion(stageEl, q, callbacks) {
    stageEl.innerHTML = '';
    let wrongCount = 0;
    let resolved = false;
    const usePhonics = MF.State ? MF.State.get().settings.phonicsColors : true;
    const showLabels = MF.State ? MF.State.shouldShowEnglishLabels(q.ageTier) : q.ageTier >= 4;

    function triggerGentleWrong(el, hintTargetsFn, customSpeech) {
      if (resolved) return;
      wrongCount += 1;
      if (MF.Audio) {
        MF.Audio.cancelBlendSequence();
        MF.Audio.playGentleTry();
        MF.Audio.speak(customSpeech || 'Good listening! Try again!');
      }
      if (el) {
        el.classList.remove('wobble');
        void el.offsetWidth;
        el.classList.add('wobble');
      }
      if (wrongCount >= 2 && hintTargetsFn) {
        const targets = hintTargetsFn();
        (Array.isArray(targets) ? targets : [targets]).forEach((t) => {
          if (t) t.classList.add('hint-glow');
        });
      }
    }

    function triggerSuccess(el) {
      if (resolved) return;
      resolved = true;
      if (el) el.classList.add('correct-pop');
      if (MF.State) {
        MF.State.recordAnswer(q.gameId, q.ageTier, wrongCount === 0, wrongCount >= 2 ? 1 : 0);
      }

      const praiseText = q.celebrateEn || 'Awesome reading!';
      let praiseDoneCalled = false;
      let praiseFinishedCb = null;

      function markPraiseDone() {
        if (praiseDoneCalled) return;
        praiseDoneCalled = true;
        if (praiseFinishedCb) praiseFinishedCb();
      }

      if (MF.Audio) {
        MF.Audio.cancelBlendSequence();
        MF.Audio.playCorrect();
        MF.Audio.speak(praiseText, {
          onEnd: markPraiseDone,
          onError: markPraiseDone,
          onFallback: markPraiseDone
        });
        // Safety fallback in case a mobile browser doesn't fire onend
        setTimeout(markPraiseDone, 3400);
      } else {
        setTimeout(markPraiseDone, 800);
      }

      callbacks.onQuestionSolved({
        praiseText,
        onPraiseFinished(fn) {
          if (praiseDoneCalled) fn();
          else praiseFinishedCb = fn;
        }
      });
    }

    function letterTileHtml(grapheme, size) {
      return MF.SVGs.renderLetterTileSvg(grapheme, {
        usePhonicsColors: usePhonics,
        showSoundButton: true,
        size: size || 72
      });
    }

    // ---------- 1A. sound_pick (SATPIN / All 26 / Digraphs) ----------
    if (q.mode === 'sound_pick') {
      const clueBtn = document.createElement('button');
      clueBtn.type = 'button';
      clueBtn.className = 'phonics-hero-pic';
      clueBtn.innerHTML = `
        <div class="hero-pic-svg">${MF.SVGs.item(q.target.svgKey)}</div>
        <div class="hero-pic-meta">
          <span class="ipa-pill">🔊 ${q.target.ipa}</span>
          ${showLabels ? `<span class="hero-word-tag">${MF.Data.renderPhonicsWord(q.target.keyword, { usePhonicsColors: usePhonics, emphasizeFirst: true })}</span>` : ''}
        </div>
      `;
      clueBtn.addEventListener('click', () => MF.Audio.speakPhoneme(q.target.grapheme, true));
      stageEl.appendChild(clueBtn);

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;
      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.dataset.grapheme = s.grapheme;
        btn.innerHTML = letterTileHtml(s.grapheme, 78);
        if (s.grapheme === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (s.grapheme === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `That one says ${s.ttsSound}. Try again!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 1B. case_match (Age 4 Big Letter <-> Small Single-Story Letter) ----------
    if (q.mode === 'case_match') {
      const bigBanner = document.createElement('div');
      bigBanner.className = 'case-match-row';
      bigBanner.innerHTML = `
        <button type="button" class="big-letter-badge" id="big-letter-btn">
          <span class="${q.target.isVowel && usePhonics ? 'ph-v' : usePhonics ? 'ph-c' : 'ph-plain'}">${q.target.upper}</span>
          <small>🔊 ${q.target.ipa}</small>
        </button>
        <span class="case-arrow" aria-hidden="true">↔</span>
        <div class="letter-drop-slot" id="case-drop-slot">?</div>
      `;
      bigBanner.querySelector('#big-letter-btn').addEventListener('click', () => MF.Audio.speakPhoneme(q.target.grapheme, true));
      stageEl.appendChild(bigBanner);

      const slotEl = bigBanner.querySelector('#case-drop-slot');
      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;

      function checkCase(s, srcEl) {
        if (resolved) return;
        if (s.grapheme === q.answer) {
          slotEl.innerHTML = letterTileHtml(s.grapheme, 64);
          slotEl.classList.add('filled');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (s, _z, el) => checkCase(s, el),
        onTap: (s, el) => checkCase(s, el)
      });
      hybrid.bindDropZone(slotEl);

      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.innerHTML = letterTileHtml(s.grapheme, 74);
        if (s.grapheme === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, s);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 2A. same_begin_pic (Age 3 Same Starting Sound Picture Match) ----------
    if (q.mode === 'same_begin_pic') {
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic';
      hero.innerHTML = `
        <div class="hero-pic-svg">${MF.SVGs.item(q.target.svgKey)}</div>
        <div class="hero-pic-meta">
          ${letterTileHtml(q.sound, 44)}
          <span class="ipa-pill">🔊 ${q.target.word}</span>
        </div>
      `;
      hero.addEventListener('click', () => MF.Audio.speakPhoneme(q.sound, true));
      stageEl.appendChild(hero);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((c) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card pic-choice-card';
        btn.innerHTML = `<div class="pic-card-svg">${MF.SVGs.item(c.svgKey)}</div>`;
        if (c.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (c.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `That is ${c.word}. Listen for the same first sound as ${q.target.word}!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 2B. slot_sound (Age 4 First Letter / Age 5 Ending Sound) ----------
    if (q.mode === 'slot_sound') {
      const w = q.targetWord;
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic compact';
      hero.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(w.svgKey)}</div><span class="ipa-pill">🔊 ${w.word}</span>`;
      hero.addEventListener('click', () => MF.Audio.speak(w.word));
      stageEl.appendChild(hero);

      const wordStrip = document.createElement('div');
      wordStrip.className = 'word-slots-row';
      let dropSlot = null;
      const missingIdx = q.slotPos === 'first' ? 0 : w.phonemes.length - 1;
      w.phonemes.forEach((ph, idx) => {
        const box = document.createElement('div');
        if (idx === missingIdx) {
          box.className = 'letter-drop-slot';
          box.textContent = '?';
          dropSlot = box;
        } else {
          box.className = 'letter-fixed-box';
          box.innerHTML = letterTileHtml(ph, 58);
        }
        wordStrip.appendChild(box);
      });
      stageEl.appendChild(wordStrip);

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;

      function checkSlot(s, srcEl) {
        if (resolved) return;
        if (s.grapheme === q.answer) {
          dropSlot.innerHTML = letterTileHtml(s.grapheme, 58);
          dropSlot.classList.add('filled');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn, `That says ${s.ttsSound}. Listen to ${w.word} again!`);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (s, _z, el) => checkSlot(s, el),
        onTap: (s, el) => checkSlot(s, el)
      });
      hybrid.bindDropZone(dropSlot);

      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.innerHTML = letterTileHtml(s.grapheme, 72);
        if (s.grapheme === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, s);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 3A. blend_pic (Age 3 2-Part / Age 4 3-Carriage Blending Train) ----------
    if (q.mode === 'blend_pic') {
      const trainWrap = document.createElement('div');
      trainWrap.className = 'blending-train';

      const engineBtn = document.createElement('button');
      engineBtn.type = 'button';
      engineBtn.className = 'train-engine-btn';
      engineBtn.setAttribute('aria-label', 'Play Blending Train');
      engineBtn.innerHTML = `<span class="engine-emoji" aria-hidden="true">🚂</span><span class="engine-txt">Blend!</span>`;
      trainWrap.appendChild(engineBtn);

      const carEls = [];
      q.trainParts.forEach((part, idx) => {
        const car = document.createElement('button');
        car.type = 'button';
        car.className = 'train-car-btn';
        car.innerHTML = letterTileHtml(part, 60);
        car.addEventListener('click', () => {
          carEls.forEach((c) => c.classList.remove('active-car'));
          car.classList.add('active-car');
          setTimeout(() => car.classList.remove('active-car'), 480);
          if (MF.Audio) {
            MF.Audio.playCount(idx + 1);
            const snd = MF.Data.findSound(part);
            MF.Audio.speak(snd ? snd.ttsSound : part, { rate: 0.82 });
          }
        });
        carEls.push(car);
        trainWrap.appendChild(car);
      });

      function playTrainBlend() {
        if (!MF.Audio) return;
        MF.Audio.speakBlendSequence(
          q.trainParts,
          q.targetWord.word,
          (stepIdx) => {
            carEls.forEach((c, i) => c.classList.toggle('active-car', i === stepIdx));
          }
        );
      }

      engineBtn.addEventListener('click', playTrainBlend);
      if (callbacks.registerReplayVoice) {
        callbacks.registerReplayVoice(playTrainBlend);
      }
      stageEl.appendChild(trainWrap);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card pic-choice-card';
        btn.innerHTML = `<div class="pic-card-svg">${MF.SVGs.item(w.svgKey)}</div>`;
        if (w.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (w.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, 'Tap the train to blend the sounds again!');
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);

      // Give the child 700ms of visual settle time before the Blending Train begins speaking!
      const trainStartTimer = setTimeout(playTrainBlend, 700);
      if (callbacks.registerTimer) callbacks.registerTimer(trainStartTimer);
      return;
    }

    // ---------- 3B. build_train (Age 5 Build CVC & Digraph Word Train) ----------
    if (q.mode === 'build_train') {
      const w = q.targetWord;
      const placed = [];

      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic compact';
      hero.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(w.svgKey)}</div><span class="ipa-pill">🔊 ${w.word}</span>`;
      hero.addEventListener('click', () => MF.Audio.speakBlendSequence(w.phonemes, w.word));
      stageEl.appendChild(hero);

      const trainWrap = document.createElement('div');
      trainWrap.className = 'blending-train';
      trainWrap.innerHTML = `<div class="train-engine-btn static-engine"><span class="engine-emoji">🚂</span></div>`;
      const slotEls = w.phonemes.map((_, idx) => {
        const slot = document.createElement('div');
        slot.className = 'letter-drop-slot train-slot';
        slot.dataset.idx = String(idx);
        slot.textContent = String(idx + 1);
        trainWrap.appendChild(slot);
        return slot;
      });
      stageEl.appendChild(trainWrap);

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      const tileMap = new Map();

      function tryPlaceCar(ph, srcEl) {
        if (resolved || srcEl.dataset.locked === '1') return;
        const expected = q.answer[placed.length];
        if (ph === expected) {
          srcEl.dataset.locked = '1';
          srcEl.style.opacity = '0.25';
          const slot = slotEls[placed.length];
          slot.innerHTML = letterTileHtml(ph, 56);
          slot.classList.add('filled', 'correct-pop');
          placed.push(ph);
          const snd = MF.Data.findSound(ph);
          if (MF.Audio) {
            MF.Audio.playCount(placed.length);
            MF.Audio.speak(snd ? snd.ttsSound : ph);
          }
          if (placed.length === q.answer.length) {
            setTimeout(() => triggerSuccess(trainWrap), 320);
          }
        } else {
          const nextNeededBtn = tileMap.get(expected);
          triggerGentleWrong(srcEl, () => nextNeededBtn, `Listen for the next sound in ${w.word}!`);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (ph, _z, el) => tryPlaceCar(ph, el),
        onTap: (ph, el) => tryPlaceCar(ph, el)
      });
      slotEls.forEach((s) => hybrid.bindDropZone(s));

      q.tiles.forEach((ph) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.innerHTML = letterTileHtml(ph, 68);
        if (!tileMap.has(ph)) tileMap.set(ph, btn);
        hybrid.bindDraggable(btn, ph);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 4A. rhyme_match (Age 3 & 4 Rhyming Friends) ----------
    if (q.mode === 'rhyme_match') {
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic';
      hero.innerHTML = `
        <div class="hero-pic-svg">${MF.SVGs.item(q.targetWord.svgKey)}</div>
        <div class="hero-pic-meta">
          <span class="ipa-pill">🔊 ${q.targetWord.word}</span>
          ${showLabels ? `<span class="hero-word-tag">${MF.Data.renderPhonicsWord(q.targetWord.word, { usePhonicsColors: usePhonics, showSoundButtons: true })}</span>` : ''}
        </div>
      `;
      hero.addEventListener('click', () => MF.Audio.speak(q.targetWord.word));
      stageEl.appendChild(hero);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card pic-choice-card';
        btn.innerHTML = `
          <div class="pic-card-svg">${MF.SVGs.item(w.svgKey)}</div>
          ${showLabels ? `<span class="pic-card-label">${MF.Data.renderPhonicsWord(w.word, { usePhonicsColors: usePhonics })}</span>` : ''}
        `;
        if (w.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (w.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `${w.word} does not rhyme with ${q.targetWord.word}. Try another!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 4B. rhyme_odd (Age 4 Rhyming Odd-One-Out) ----------
    if (q.mode === 'rhyme_odd') {
      const grid = document.createElement('div');
      grid.className = 'choice-grid rhyme-odd-grid';
      let rightBtn = null;
      q.items.forEach((it) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card pic-choice-card';
        btn.innerHTML = `
          <div class="pic-card-svg">${MF.SVGs.item(it.svgKey)}</div>
          <span class="pic-card-label">${MF.Data.renderPhonicsWord(it.word, { usePhonicsColors: usePhonics })}</span>
        `;
        if (it.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (it.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `${it.word} rhymes with the others! Find the different one!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 4C. word_family (Age 5 Onset + Rime Family Builder) ----------
    if (q.mode === 'word_family') {
      const w = q.targetWord;
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic compact';
      hero.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(w.svgKey)}</div><span class="ipa-pill">🔊 ${w.word}</span>`;
      hero.addEventListener('click', () => MF.Audio.speak(w.word));
      stageEl.appendChild(hero);

      const familyRow = document.createElement('div');
      familyRow.className = 'word-slots-row';
      familyRow.innerHTML = `
        <div class="letter-drop-slot" id="fam-drop-slot">?</div>
        <span class="case-arrow" aria-hidden="true">+</span>
        <div class="family-rime-block">${MF.Data.renderPhonicsWord(q.rime, { usePhonicsColors: usePhonics, showSoundButtons: true })}</div>
      `;
      stageEl.appendChild(familyRow);
      const dropSlot = familyRow.querySelector('#fam-drop-slot');

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;

      function checkFamily(s, srcEl) {
        if (resolved) return;
        if (s.grapheme === q.answer) {
          dropSlot.innerHTML = letterTileHtml(s.grapheme, 58);
          dropSlot.classList.add('filled');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn, `That makes ${s.grapheme}${q.rime}. We want ${w.word}!`);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (s, _z, el) => checkFamily(s, el),
        onTap: (s, el) => checkFamily(s, el)
      });
      hybrid.bindDropZone(dropSlot);

      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.innerHTML = letterTileHtml(s.grapheme, 72);
        if (s.grapheme === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, s);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 5A. syllable_clap (Age 3 Clap 1 or 2 Beats) ----------
    if (q.mode === 'syllable_clap') {
      const heroRow = document.createElement('div');
      heroRow.className = 'clap-hero-row';

      const picBtn = document.createElement('button');
      picBtn.type = 'button';
      picBtn.className = 'phonics-hero-pic compact';
      picBtn.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(q.target.svgKey)}</div><span class="ipa-pill">🔊 ${q.target.parts.join(' · ')}</span>`;
      picBtn.addEventListener('click', () => MF.Audio.speak(q.target.word));

      let drumTaps = 0;
      const drumBtn = document.createElement('button');
      drumBtn.type = 'button';
      drumBtn.className = 'clap-drum-btn';
      drumBtn.innerHTML = `<div style="width:64px;height:64px">${MF.SVGs.item('drum')}</div><span>Clap Drum!</span>`;
      drumBtn.addEventListener('click', () => {
        drumTaps += 1;
        if (MF.Audio) MF.Audio.playClap();
        drumBtn.classList.remove('correct-pop');
        void drumBtn.offsetWidth;
        drumBtn.classList.add('correct-pop');
      });

      heroRow.appendChild(picBtn);
      heroRow.appendChild(drumBtn);
      stageEl.appendChild(heroRow);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card clap-choice-card';
        btn.innerHTML = `<span class="clap-hands">${n === 1 ? '👏' : '👏👏'}</span><span style="font-size:1.1rem">${n === 1 ? '1 Clap' : '2 Claps'}</span>`;
        if (n === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (n === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `Clap slowly with me: ${q.target.parts.join('... ')}!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 5B. sound_bubbles (Age 4 Segmenting Bubbles + Fill Missing Letter) ----------
    if (q.mode === 'sound_bubbles') {
      const w = q.targetWord;
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic compact';
      hero.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(w.svgKey)}</div><span class="ipa-pill">🔊 ${w.word}</span>`;
      hero.addEventListener('click', () => MF.Audio.speakBlendSequence(w.phonemes, w.word));
      stageEl.appendChild(hero);

      // Interactive 3 Sound Bubbles
      const bubblesRow = document.createElement('div');
      bubblesRow.className = 'sound-bubbles-row';
      w.phonemes.forEach((ph, idx) => {
        const bub = document.createElement('button');
        bub.type = 'button';
        bub.className = 'sound-bubble-btn' + (idx === q.missingIdx ? ' missing-bub' : '');
        bub.innerHTML = idx === q.missingIdx ? '<span>?</span>' : letterTileHtml(ph, 48);
        bub.addEventListener('click', () => {
          bub.classList.add('popped');
          const snd = MF.Data.findSound(ph);
          if (MF.Audio) {
            MF.Audio.playCount(idx + 1);
            MF.Audio.speak(snd ? snd.ttsSound : ph);
          }
        });
        bubblesRow.appendChild(bub);
      });
      stageEl.appendChild(bubblesRow);
      const dropSlot = bubblesRow.querySelector('.missing-bub');

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;

      function checkBubble(s, srcEl) {
        if (resolved) return;
        if (s.grapheme === q.answer) {
          dropSlot.innerHTML = letterTileHtml(s.grapheme, 48);
          dropSlot.classList.add('filled');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (s, _z, el) => checkBubble(s, el),
        onTap: (s, el) => checkBubble(s, el)
      });
      hybrid.bindDropZone(dropSlot);

      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card';
        btn.innerHTML = letterTileHtml(s.grapheme, 72);
        if (s.grapheme === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, s);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 5C. missing_vowel (Age 5 Short Vowel Bakery a e i o u) ----------
    if (q.mode === 'missing_vowel') {
      const w = q.targetWord;
      const hero = document.createElement('button');
      hero.type = 'button';
      hero.className = 'phonics-hero-pic compact';
      hero.innerHTML = `<div class="hero-pic-svg">${MF.SVGs.item(w.svgKey)}</div><span class="ipa-pill">🔊 ${w.word}</span>`;
      hero.addEventListener('click', () => MF.Audio.speakBlendSequence(w.phonemes, w.word));
      stageEl.appendChild(hero);

      const wordStrip = document.createElement('div');
      wordStrip.className = 'word-slots-row';
      wordStrip.innerHTML = `
        <div class="letter-fixed-box">${letterTileHtml(w.phonemes[0], 58)}</div>
        <div class="letter-drop-slot vowel-slot" id="vowel-drop-slot">?</div>
        <div class="letter-fixed-box">${letterTileHtml(w.phonemes[2], 58)}</div>
      `;
      stageEl.appendChild(wordStrip);
      const dropSlot = wordStrip.querySelector('#vowel-drop-slot');

      const grid = document.createElement('div');
      grid.className = 'choice-grid letter-choice-grid';
      let rightBtn = null;

      function checkVowel(s, srcEl) {
        if (resolved) return;
        if (s.grapheme === q.answer) {
          dropSlot.innerHTML = letterTileHtml(s.grapheme, 58);
          dropSlot.classList.add('filled');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn, `That vowel says ${s.ttsSound}. Listen to the middle of ${w.word}!`);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (s, _z, el) => checkVowel(s, el),
        onTap: (s, el) => checkVowel(s, el)
      });
      hybrid.bindDropZone(dropSlot);

      q.choices.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card letter-tile-card vowel-tile';
        btn.innerHTML = letterTileHtml(s.grapheme, 72);
        if (s.grapheme === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, s);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 6A. vocab_hunt (Age 3 Listen & Find Forest Picture) ----------
    if (q.mode === 'vocab_hunt') {
      const listenBanner = document.createElement('button');
      listenBanner.type = 'button';
      listenBanner.className = 'listen-pill-hero';
      listenBanner.innerHTML = `<span>🔊</span><span>Tap to hear the word!</span>`;
      listenBanner.addEventListener('click', () => MF.Audio.speak(q.targetWord.word));
      stageEl.appendChild(listenBanner);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card pic-choice-card';
        btn.innerHTML = `<div class="pic-card-svg">${MF.SVGs.item(w.svgKey)}</div>`;
        if (w.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (w.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `That is ${w.word}. Look for the ${q.targetWord.word}!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 6B. sight_lantern (Age 4 Sight Words & ❤️ Tricky Words) ----------
    if (q.mode === 'sight_lantern') {
      const hintBtn = document.createElement('button');
      hintBtn.type = 'button';
      hintBtn.className = 'listen-pill-hero';
      hintBtn.innerHTML = `<span>🏮</span><span>${q.target.tricky ? '❤️ Heart Word — Listen!' : '🔊 Listen & Catch!'}</span>`;
      hintBtn.addEventListener('click', () => MF.Audio.speak(q.speakEn));
      stageEl.appendChild(hintBtn);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card lantern-card' + (w.tricky ? ' tricky-lantern' : '');
        btn.innerHTML = MF.Data.renderPhonicsWord(w.word, {
          usePhonicsColors: usePhonics,
          showSoundButtons: !w.tricky,
          detectTricky: true
        });
        if (w.word === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (w.word === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, `That lantern says ${w.word}. Find ${q.target.word}!`);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    // ---------- 6C. decodable_sentence (Age 5 Read Mini-Sentence -> Pick Scene) ----------
    if (q.mode === 'decodable_sentence') {
      const strip = document.createElement('div');
      strip.className = 'sentence-strip';
      q.sentence.tokens.forEach((tok) => {
        const wBtn = document.createElement('button');
        wBtn.type = 'button';
        wBtn.className = 'sentence-word-chip';
        const isTricky = MF.Data.isTrickySightWord(tok);
        wBtn.innerHTML = MF.Data.renderPhonicsWord(tok, {
          usePhonicsColors: usePhonics,
          showSoundButtons: !isTricky,
          detectTricky: true
        });
        wBtn.addEventListener('click', () => {
          MF.Audio.playTap();
          MF.Audio.speak(tok);
        });
        strip.appendChild(wBtn);
      });
      stageEl.appendChild(strip);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.scenes.forEach((sc) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card scene-choice-card';
        btn.innerHTML = MF.SVGs.renderMiniScene(sc);
        if (sc.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (sc.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn, 'Tap each word to read the sentence again!');
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
    }
  }

  MF.Games = {
    getRoundsCount,
    generateQuestion,
    mountQuestion
  };
})(typeof window !== 'undefined' ? window : globalThis);
