#!/usr/bin/env node
'use strict';

const assert = require('assert');
const path = require('path');

// Load modules into globalThis.MF in exact dependency order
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

console.log('Running Magic Forest Animal Party Unit Tests...');

// 1. Montessori Phonics Red-Vowel / Blue-Consonant Classifier
test('Phonics classifier separates vowels and consonants accurately', () => {
  const tokens = MF.Data.classifyPhonicsLetters('apple');
  assert.deepStrictEqual(
    tokens.map((t) => t.kind),
    ['vowel', 'consonant', 'consonant', 'consonant', 'vowel']
  );
  assert.strictEqual(tokens[0].isFirstLetter, true);
  assert.strictEqual(tokens[1].isFirstLetter, false);

  const html = MF.Data.renderPhonicsWord('circle', { usePhonicsColors: true });
  assert.ok(html.includes('class="ph-c ph-first">c</span>'));
  assert.ok(html.includes('class="ph-v">i</span>'));
  assert.ok(html.includes('class="ph-v">e</span>'));
});

// 2. Single-Story Handwritten SVG Four-Line Glyphs cover one–ten + a
test('Four-line handwritten glyphs cover all letters in one–ten plus single-story a', () => {
  const words = MF.Data.NUMBER_WORDS.slice(1);
  assert.strictEqual(words.length, 10);
  assert.ok(MF.SVGs.HANDWRITING_GLYPHS.a, 'single-story a glyph must exist');
  words.forEach((w) => {
    for (const ch of w) {
      assert.ok(MF.SVGs.HANDWRITING_GLYPHS[ch], `Missing glyph for letter "${ch}" in "${w}"`);
    }
    const colorSvg = MF.SVGs.renderFourLineTracingStrip(w, false);
    assert.ok(colorSvg.includes('#D64545'), `Color tracing strip for ${w} should use red baseline`);
    const bwSvg = MF.SVGs.renderFourLineTracingStrip(w, true);
    assert.ok(bwSvg.includes('#333333'), `Ink-saver tracing strip for ${w} should use dark gray baseline`);
  });
});

// 3. All 6 Games × 3 Ages (18 Modes) Question Generators
test('All 6 games × 3 ages generate valid, unique, age-bounded questions', () => {
  const games = ['berry', 'pattern', 'sort', 'balance', 'cookie', 'path'];
  const ages = [3, 4, 5];

  games.forEach((gameId) => {
    ages.forEach((age) => {
      const rounds = MF.Games.getRoundsCount(age);
      assert.strictEqual(rounds, age === 3 ? 4 : 5);
      for (let run = 0; run < 6; run++) {
        for (let qIdx = 0; qIdx < rounds; qIdx++) {
          const q = MF.Games.generateQuestion(gameId, age, qIdx);
          assert.ok(q && q.promptEn && q.speakEn, `${gameId} age ${age} q${qIdx} missing prompts`);
          assert.notStrictEqual(q.answer, undefined, `${gameId} age ${age} missing answer`);

          // Choices uniqueness & answer inclusion when choices exist
          if (Array.isArray(q.choices)) {
            const keys = q.choices.map((c) => (typeof c === 'object' ? c.key || c.id : c));
            assert.strictEqual(new Set(keys).size, keys.length, `Duplicate choices in ${gameId} age ${age} ${q.mode}`);
            const ansKey = typeof q.answer === 'object' ? q.answer.key || q.answer.id : q.answer;
            assert.ok(keys.includes(ansKey), `Answer ${ansKey} not in choices for ${gameId} age ${age} ${q.mode}`);
          }

          // Strict Age 3 numeric bounds (1..5) for berry counting
          if (gameId === 'berry' && age === 3) {
            assert.ok(q.answer >= 1 && q.answer <= 5, `Age 3 berry answer out of 1..5: ${q.answer}`);
          }
          if (gameId === 'berry' && age >= 4 && typeof q.answer === 'number') {
            assert.ok(q.answer >= 1 && q.answer <= 10, `Age ${age} berry answer out of 1..10: ${q.answer}`);
          }

          // Age 5 double-attribute logic: guaranteed exactly 1 matching item
          if (gameId === 'sort' && age === 5 && q.mode === 'rule_pick') {
            const matches = q.items.filter((it) => it.matches);
            assert.strictEqual(matches.length, 1, 'Age 5 double-logic must have exactly 1 match');
            assert.strictEqual(matches[0].id, q.answer);
          }

          // Age 4 & 5 grid coding: sampleSolution reaches goal cleanly without puddles or OOB
          if (gameId === 'path' && q.mode === 'grid_coding') {
            let [r, c] = q.start;
            q.answer.forEach((dir) => {
              if (dir === 'U') r -= 1;
              else if (dir === 'D') r += 1;
              else if (dir === 'L') c -= 1;
              else if (dir === 'R') c += 1;
              assert.ok(r >= 0 && r < q.size && c >= 0 && c < q.size, 'Path OOB');
              const hitPuddle = q.puddles.some((p) => p[0] === r && p[1] === c);
              assert.strictEqual(hitPuddle, false, 'Sample solution hits puddle');
            });
            assert.deepStrictEqual([r, c], q.goal, 'Sample solution must reach goal');
          }
        }
      }
    });
  });
});

// 4. State Defaults, Corrupt Recovery, Age-based Label/Drag Rules, 2-Digit Gate, Replay Decor & Soft-Finish Eye-Care
test('State defaults: en-GB accent, Age 3 audio-only & tap-only, Age 4-5 labels & drag', () => {
  const def = MF.State.createDefaultState();
  assert.strictEqual(def.settings.accent, 'en-GB');
  assert.strictEqual(def.settings.labelMode, 'auto');
  assert.strictEqual(def.settings.phonicsColors, true);

  assert.strictEqual(MF.State.shouldShowEnglishLabels(3), false);
  assert.strictEqual(MF.State.shouldShowEnglishLabels(4), true);
  assert.strictEqual(MF.State.shouldShowEnglishLabels(5), true);

  assert.strictEqual(MF.State.isDragEnabled(3), false);
  assert.strictEqual(MF.State.isDragEnabled(4), true);
  assert.strictEqual(MF.State.isDragEnabled(5), true);
});

test('State sanitizeState recovers safely from malformed data', () => {
  const safe1 = MF.State.sanitizeState(null);
  assert.strictEqual(safe1.settings.ageTier, 3);
  const safe2 = MF.State.sanitizeState({ settings: { ageTier: 99, accent: 'fr-FR', eyeCareMinutes: 999 } });
  assert.strictEqual(safe2.settings.ageTier, 3);
  assert.strictEqual(safe2.settings.accent, 'en-GB');
  assert.strictEqual(safe2.settings.eyeCareMinutes, 15);
});

test('2-digit addition Parent Gate always stays above 10-within-addition range', () => {
  for (let i = 0; i < 40; i++) {
    const p = MF.State.generateGateProblem();
    assert.ok(p.a >= 12 && p.b >= 7 && p.answer === p.a + p.b && p.answer >= 19);
  }
});

test('Completing rounds awards main sticker first, then random decor + Shiny Star on replay, and milestones', () => {
  MF.State.resetAllProgress();
  const r1 = MF.State.completeRound('berry', 3);
  assert.strictEqual(r1.isReplayDecor, false);
  assert.strictEqual(r1.rewardStickerId, 'berry_3');
  assert.ok(r1.newMilestones.includes('ms_first'));

  const r2 = MF.State.completeRound('berry', 3);
  assert.strictEqual(r2.isReplayDecor, true);
  assert.strictEqual(r2.shinyStars, 1);
  assert.ok(r2.rewardStickerId.startsWith('dec_'));

  // Explore Age 4 and Age 5 -> triggers ms_all_ages milestone
  MF.State.completeRound('pattern', 4);
  const r4 = MF.State.completeRound('sort', 5);
  assert.ok(r4.newMilestones.includes('ms_all_ages'));
});

test('JSON backup export and import round-trips state cleanly', () => {
  MF.State.resetAllProgress();
  MF.State.completeRound('cookie', 4);
  MF.State.addStickerPlacement('cookie_4', 42, 60);
  const exported = MF.State.exportStateJson();

  MF.State.resetAllProgress();
  assert.strictEqual(MF.State.get().stickers.unlockedIds.length, 0);

  MF.State.importStateJson(exported);
  assert.ok(MF.State.get().stickers.unlockedIds.includes('cookie_4'));
  assert.strictEqual(MF.State.get().stickers.placements.length, 1);
  assert.strictEqual(MF.State.get().stickers.placements[0].xPct, 42);
});

test('Soft-Finish Eye-Care timer flags pending and consumes once cleanly', () => {
  MF.State.resetEyeCareClock(15);
  assert.strictEqual(MF.State.isEyeCarePending(), false);
  MF.State.forceEyeCarePendingForTest();
  assert.strictEqual(MF.State.isEyeCarePending(), true);
  assert.strictEqual(MF.State.consumeEyeCarePending(), true);
  assert.strictEqual(MF.State.consumeEyeCarePending(), false);
});

test('PrintKit builds all 6 A4 kits cleanly in both Color and Ink-Saver modes', () => {
  MF.PrintKit.KIT_OPTIONS.forEach((opt) => {
    const colorHtml = MF.PrintKit.buildKitHtml(opt.id, false, 5);
    const bwHtml = MF.PrintKit.buildKitHtml(opt.id, true, 5);
    assert.ok(colorHtml.includes('a4-sheet'), `${opt.id} missing a4-sheet`);
    assert.ok(bwHtml.includes('ink-saver'), `${opt.id} missing ink-saver class`);
  });
  // Verify tracing has both one-five and six-ten pages
  const tracing = MF.PrintKit.buildKitHtml('tracing', false, 5);
  assert.ok(tracing.includes('one – five') && tracing.includes('six – ten'));
  // Verify flashcards sync Montessori phonics classes
  const fc = MF.PrintKit.buildKitHtml('flashcards_num', false, 5);
  assert.ok(fc.includes('ph-v') && fc.includes('ph-c'));
});

console.log(`\nAll ${passed} unit tests passed!`);
