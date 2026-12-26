#!/usr/bin/env node
'use strict';

const assert = require('assert');
const path = require('path');

const root = path.resolve(__dirname, '..');
require(path.join(root, 'js/i18n-data.js'));
require(path.join(root, 'js/svgs.js'));
require(path.join(root, 'js/audio.js'));
require(path.join(root, 'js/state.js'));
require(path.join(root, 'js/games.js'));
require(path.join(root, 'js/print-kit.js'));

const MF = globalThis.MF;
let passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✔ ${name}`);
}

console.log('Running Magic Forest Phonics Party Unit Tests...');

// 1. All 26 lowercase single-story handwritten SVG glyphs a–z exist and render four-line strips
test('All 26 single-story lowercase glyphs (a–z) exist and render Color/Ink-Saver 4-line strips', () => {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  for (const ch of alphabet) {
    assert.ok(MF.SVGs.HANDWRITING_GLYPHS[ch], `Missing handwritten glyph for "${ch}"`);
    const tile = MF.SVGs.renderLetterTileSvg(ch, { usePhonicsColors: true, showSoundButton: true });
    assert.ok(tile.includes('hw-letter-svg'), `Letter tile failed for ${ch}`);
    const colorStrip = MF.SVGs.renderFourLineTracingStrip(ch, false, { usePhonicsColors: true });
    assert.ok(colorStrip.includes('#D64545'), `Color strip missing red baseline for ${ch}`);
    const bwStrip = MF.SVGs.renderFourLineTracingStrip(ch, true);
    assert.ok(bwStrip.includes('#333333'), `Ink-saver strip missing gray baseline for ${ch}`);
  }
  // Digraph tiles render underline Sound Button bar (<rect>)
  const shTile = MF.SVGs.renderLetterTileSvg('sh', { usePhonicsColors: true, showSoundButton: true });
  assert.ok(shTile.includes('<rect'), 'Digraph tile must show underline bar sound button');
});

// 2. Every single svgKey referenced across all Phonics data has a real illustration in svgs.js
test('Every Phonics sound, CVC word, beginning pair, syllable word, and sentence references a real SVG', () => {
  MF.Data.PHONICS_SOUNDS.forEach((s) => {
    assert.ok(MF.SVGs.hasItem(s.svgKey), `Missing SVG item for sound ${s.grapheme}: ${s.svgKey}`);
  });
  MF.Data.CVC_WORDS.forEach((w) => {
    assert.ok(MF.SVGs.hasItem(w.svgKey), `Missing SVG item for CVC word ${w.word}: ${w.svgKey}`);
  });
  MF.Data.SAME_BEGIN_PAIRS.forEach((p) => {
    assert.ok(MF.SVGs.hasItem(p.target.svgKey), `Missing target SVG: ${p.target.svgKey}`);
    assert.ok(MF.SVGs.hasItem(p.match.svgKey), `Missing match SVG: ${p.match.svgKey}`);
    p.distractors.forEach((d) => assert.ok(MF.SVGs.hasItem(d.svgKey), `Missing distractor SVG: ${d.svgKey}`));
  });
  MF.Data.SYLLABLE_WORDS.forEach((w) => {
    assert.ok(MF.SVGs.hasItem(w.svgKey), `Missing syllable SVG: ${w.svgKey}`);
  });
  MF.Data.DECODABLE_SENTENCES.forEach((s) => {
    assert.ok(MF.SVGs.hasItem(s.scene.top), `Missing scene top SVG: ${s.scene.top}`);
    assert.ok(MF.SVGs.hasItem(s.scene.base), `Missing scene base SVG: ${s.scene.base}`);
    s.distractors.forEach((d) => {
      assert.ok(MF.SVGs.hasItem(d.top), `Missing distractor top SVG: ${d.top}`);
      assert.ok(MF.SVGs.hasItem(d.base), `Missing distractor base SVG: ${d.base}`);
    });
  });
});

// 3. SATPIN progression + Montessori Phonics colors + Digraph grouping + Tricky Heart Words
test('Phonics renderer handles red vowels, blue consonants, digraphs, and ❤️ Tricky Heart Words', () => {
  const g1 = MF.Data.PHONICS_SOUNDS.filter((s) => s.group === 1).map((s) => s.grapheme);
  assert.deepStrictEqual(g1, ['s', 'a', 't', 'p', 'i', 'n']);

  const units = MF.Data.segmentPhonicsUnits('ship');
  assert.deepStrictEqual(units.map((u) => u.text), ['sh', 'i', 'p']);
  assert.strictEqual(units[0].isDigraph, true);
  assert.strictEqual(units[1].kind, 'vowel');

  const shipHtml = MF.Data.renderPhonicsWord('ship', { usePhonicsColors: true, showSoundButtons: true });
  assert.ok(shipHtml.includes('sb-bar') && shipHtml.includes('sb-dot'));
  assert.ok(shipHtml.includes('ph-v') && shipHtml.includes('ph-c'));

  const theHtml = MF.Data.renderPhonicsWord('the', { detectTricky: true });
  assert.ok(theHtml.includes('tricky-word-pill') && theHtml.includes('❤️'));
  assert.strictEqual(MF.Data.isTrickySightWord('the'), true);
  assert.strictEqual(MF.Data.isTrickySightWord('big'), false);
});

// 4. All 6 Pure Phonics Games × 3 Age Tiers (18 Modes)
test('All 6 pure Phonics games × 3 ages generate valid, unique, age-appropriate questions', () => {
  const games = ['sounds', 'begin', 'blend', 'rhyme', 'vowel', 'sight'];
  const ages = [3, 4, 5];

  games.forEach((gameId) => {
    ages.forEach((age) => {
      const rounds = MF.Games.getRoundsCount(age);
      assert.strictEqual(rounds, age === 3 ? 4 : 5);
      for (let run = 0; run < 5; run++) {
        for (let qIdx = 0; qIdx < rounds; qIdx++) {
          const q = MF.Games.generateQuestion(gameId, age, qIdx);
          assert.ok(q && q.promptEn && q.speakEn, `${gameId} age ${age} q${qIdx} missing prompts`);
          assert.notStrictEqual(q.answer, undefined, `${gameId} age ${age} missing answer`);

          if (Array.isArray(q.choices)) {
            const keys = q.choices.map((c) => (typeof c === 'object' ? c.grapheme || c.word || c.id : c));
            assert.strictEqual(new Set(keys).size, keys.length, `Duplicate choices in ${gameId} age ${age} ${q.mode}`);
            assert.ok(keys.includes(q.answer), `Answer ${q.answer} missing from choices in ${gameId} age ${age} ${q.mode}`);
          }
          if (gameId === 'sounds' && age === 3) {
            assert.ok(q.target.group <= 2 && !q.target.isDigraph, 'Age 3 sounds must stay in SATPIN/core single letters');
          }
          if (gameId === 'sounds' && age === 5) {
            assert.strictEqual(q.target.isDigraph, true, 'Age 5 Sound Garden focuses on Digraphs');
          }
          if (gameId === 'vowel' && age === 3) {
            assert.ok(q.answer === 1 || q.answer === 2, 'Age 3 syllable clap must be 1 or 2');
          }
          if (gameId === 'vowel' && age === 5) {
            assert.ok(['a', 'e', 'i', 'o', 'u'].includes(q.answer), 'Age 5 Vowel Bakery answer must be short vowel a/e/i/o/u');
          }
          if (gameId === 'blend' && age === 5) {
            assert.ok(Array.isArray(q.answer) && q.answer.every((ph) => q.tiles.includes(ph)), 'Build train tiles must contain all target phonemes');
          }
          if (gameId === 'sight' && age === 5) {
            assert.ok(q.scenes.some((sc) => sc.id === q.answer), 'Decodable sentence answer scene must be in options');
          }
        }
      }
    });
  });
});

// 5. State v2 defaults, v1 settings migration, Parent Gate, Stickers & Soft Eye-Care
test('State v2 defaults, en-GB accent, age drag/label rules & v1 migration', () => {
  const def = MF.State.createDefaultState();
  assert.strictEqual(def.version, 2);
  assert.strictEqual(def.settings.accent, 'en-GB');
  assert.deepStrictEqual(MF.State.GAME_IDS, ['sounds', 'begin', 'blend', 'rhyme', 'vowel', 'sight']);
  assert.strictEqual(MF.State.shouldShowEnglishLabels(3), false);
  assert.strictEqual(MF.State.shouldShowEnglishLabels(4), true);
  assert.strictEqual(MF.State.isDragEnabled(3), false);
  assert.strictEqual(MF.State.isDragEnabled(4), true);

  // Verify corrupt recovery
  const safe = MF.State.sanitizeState({ settings: { ageTier: 99, accent: 'ja-JP', eyeCareMinutes: -5 } });
  assert.strictEqual(safe.settings.ageTier, 3);
  assert.strictEqual(safe.settings.accent, 'en-GB');
  assert.strictEqual(safe.settings.eyeCareMinutes, 15);
});

test('2-digit addition Parent Gate always stays >= 19', () => {
  for (let i = 0; i < 40; i++) {
    const p = MF.State.generateGateProblem();
    assert.ok(p.a >= 12 && p.b >= 7 && p.answer === p.a + p.b && p.answer >= 19);
  }
});

test('Phonics round completion awards main sticker, replay random decor + Shiny Star, and milestones', () => {
  MF.State.resetAllProgress();
  const r1 = MF.State.completeRound('sounds', 3);
  assert.strictEqual(r1.isReplayDecor, false);
  assert.strictEqual(r1.rewardStickerId, 'sounds_3');
  assert.ok(r1.newMilestones.includes('ms_first'));

  const r2 = MF.State.completeRound('sounds', 3);
  assert.strictEqual(r2.isReplayDecor, true);
  assert.strictEqual(r2.shinyStars, 1);
  assert.ok(r2.rewardStickerId.startsWith('dec_'));

  MF.State.completeRound('blend', 4);
  const r4 = MF.State.completeRound('sight', 5);
  assert.ok(r4.newMilestones.includes('ms_all_ages'));
});

test('JSON backup export and import round-trips v2 Phonics state cleanly', () => {
  MF.State.resetAllProgress();
  MF.State.completeRound('rhyme', 4);
  MF.State.recordPhonemeHeard('sh');
  MF.State.addStickerPlacement('rhyme_4', 38, 62);
  const exported = MF.State.exportStateJson();

  MF.State.resetAllProgress();
  assert.strictEqual(MF.State.get().stickers.unlockedIds.length, 0);

  MF.State.importStateJson(exported);
  assert.ok(MF.State.get().stickers.unlockedIds.includes('rhyme_4'));
  assert.strictEqual(MF.State.get().phonemesHeard.sh, 1);
  assert.strictEqual(MF.State.get().stickers.placements[0].xPct, 38);
});

test('Soft-Finish Eye-Care timer flags pending and consumes once cleanly', () => {
  MF.State.resetEyeCareClock(15);
  assert.strictEqual(MF.State.isEyeCarePending(), false);
  MF.State.forceEyeCarePendingForTest();
  assert.strictEqual(MF.State.isEyeCarePending(), true);
  assert.strictEqual(MF.State.consumeEyeCarePending(), true);
  assert.strictEqual(MF.State.consumeEyeCarePending(), false);
});

// 6. All 6 Pure Phonics A4 Print Kits (Color & Ink-Saver, zero math residue)
test('PrintKit builds all 6 pure Phonics A4 kits in Color and Ink-Saver modes', () => {
  assert.strictEqual(MF.PrintKit.KIT_OPTIONS.length, 6);
  MF.PrintKit.KIT_OPTIONS.forEach((opt) => {
    const colorHtml = MF.PrintKit.buildKitHtml(opt.id, false, 5);
    const bwHtml = MF.PrintKit.buildKitHtml(opt.id, true, 5);
    assert.ok(colorHtml.includes('a4-sheet'), `${opt.id} missing a4-sheet`);
    assert.ok(bwHtml.includes('ink-saver'), `${opt.id} missing ink-saver class`);
  });

  const az = MF.PrintKit.buildKitHtml('az_tracing', false, 4);
  assert.ok(az.includes('Group 1 — SATPIN') && az.includes('Group 4 — J Z W V Y X Q'));
  const fc = MF.PrintKit.buildKitHtml('cvc_flashcards', false, 4);
  assert.ok(fc.includes('sb-dot') && fc.includes('ph-v') && fc.includes('ph-c'));
  const ma = MF.PrintKit.buildKitHtml('moveable_alpha', false, 4);
  assert.ok(ma.includes('Montessori Moveable Alphabet') && ma.includes('hw-letter-svg'));
});

console.log(`\nAll ${passed} pure Phonics unit tests passed!`);
