/* ==========================================================================
   6 Age-Tiered Logic & English Games Engine (18 Playable Modes)
   - Age 3 (Sprout): 4 questions/round, pure tap-only, default audio-only labels
   - Age 4 (Bloom):  5 questions/round, hybrid drag-and-drop + tap fallback
   - Age 5 (Oak):    5 questions/round, hybrid drag-and-drop + tap fallback
   - Zero-stress scaffolding: gentle wobble + warm tone, .hint-glow after 2 tries
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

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

  function uniqueNumberChoices(answer, minVal, maxVal, count) {
    const set = new Set([answer]);
    const candidates = [];
    for (let v = minVal; v <= maxVal; v++) {
      if (v !== answer) candidates.push(v);
    }
    shuffle(candidates).forEach((v) => {
      if (set.size < (count || 3)) set.add(v);
    });
    return shuffle(Array.from(set));
  }

  function numWord(n) {
    return (MF.Data && MF.Data.NUMBER_WORDS[n]) || String(n);
  }

  function getRoundsCount(ageTier) {
    return ageTier === 3 ? 4 : 5;
  }

  // =========================================================================
  // PURE QUESTION GENERATORS (18 Modes — Directly Unit-Testable!)
  // =========================================================================
  function generateQuestion(gameId, ageTier, qIndex) {
    switch (gameId) {
      case 'berry': return genBerry(ageTier, qIndex);
      case 'pattern': return genPattern(ageTier, qIndex);
      case 'sort': return genSort(ageTier, qIndex);
      case 'balance': return genBalance(ageTier, qIndex);
      case 'cookie': return genCookie(ageTier, qIndex);
      case 'path': return genPath(ageTier, qIndex);
      default: return genBerry(ageTier, qIndex);
    }
  }

  // --- 1. Bear's Berry Basket ---
  function genBerry(ageTier, qIndex) {
    const fruits = ['strawberry', 'blueberry', 'apple'];
    const fruit = fruits[qIndex % fruits.length];
    const plural = fruit === 'strawberry' ? 'strawberries' : fruit === 'blueberry' ? 'blueberries' : 'apples';

    if (ageTier === 3) {
      if (qIndex % 2 === 0) {
        const answer = randInt(1, 5);
        return {
          gameId: 'berry', ageTier, mode: 'count_match',
          fruit, count: answer, answer,
          choices: uniqueNumberChoices(answer, 1, 5, 3),
          promptEn: `Tap each berry to count! How many ${plural}?`,
          speakEn: `Let's count! Tap each berry, then choose how many ${plural}.`,
          words: [numWord(answer), 'count'],
          celebrateEn: `Awesome! ${numWord(answer)} ${answer === 1 ? fruit : plural}!`
        };
      }
      const target = randInt(2, 5);
      return {
        gameId: 'berry', ageTier, mode: 'put_in_basket',
        fruit, target, totalAvailable: Math.min(7, target + 2),
        answer: target,
        promptEn: `Tap ${target} ${plural} for Bear's basket!`,
        speakEn: `Please give Bear ${numWord(target)} ${plural}! Tap them one by one.`,
        words: [numWord(target), 'basket'],
        celebrateEn: `Yummy! ${numWord(target)} ${plural} in Bear's basket!`
      };
    }

    if (ageTier === 4) {
      if (qIndex % 2 === 0) {
        const answer = randInt(5, 10);
        return {
          gameId: 'berry', ageTier, mode: 'count_match',
          fruit, count: answer, answer,
          choices: uniqueNumberChoices(answer, 3, 10, 3),
          promptEn: `Count the ${plural}! How many do you see?`,
          speakEn: `Count carefully! How many ${plural} are there?`,
          words: [numWord(answer), 'count'],
          celebrateEn: `Well done! ${numWord(answer)} ${plural}!`
        };
      }
      const start = randInt(1, 7);
      const missIdx = randInt(1, 2);
      const stones = [start, start + 1, start + 2, start + 3];
      const answer = stones[missIdx];
      stones[missIdx] = null;
      return {
        gameId: 'berry', ageTier, mode: 'stepping_stones',
        stones, missIdx, answer,
        choices: uniqueNumberChoices(answer, 1, 10, 3),
        promptEn: 'Which number is missing on the stepping stones?',
        speakEn: 'Look at the stepping stones! Which number is missing?',
        words: [numWord(answer), 'next'],
        celebrateEn: `Brilliant! ${numWord(answer)} completes the stones!`
      };
    }

    // Age 5
    if (qIndex % 2 === 0) {
      const answer = randInt(4, 10);
      return {
        gameId: 'berry', ageTier, mode: 'ten_frame',
        fruit, count: answer, answer,
        choices: uniqueNumberChoices(answer, 3, 10, 3),
        promptEn: 'Look at the ten-frame! How many berries?',
        speakEn: 'Look at Bear\'s ten-frame! How many berries altogether?',
        words: [numWord(answer), 'ten'],
        celebrateEn: `Super! ${numWord(answer)} on the ten-frame!`
      };
    }
    const pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3);
    const sorted = pool.slice().sort((a, b) => a - b);
    return {
      gameId: 'berry', ageTier, mode: 'order_baskets',
      fruit,
      groups: shuffle(sorted.slice()),
      answer: sorted,
      promptEn: 'Order the baskets from SMALLEST to BIGGEST!',
      speakEn: 'Put the baskets in order, from smallest to biggest!',
      words: ['small', 'big'],
      celebrateEn: `Fantastic! ${sorted.map(numWord).join(', ')}—from smallest to biggest!`
    };
  }

  // --- 2. Squirrel's Pattern Garland ---
  function genPattern(ageTier, qIndex) {
    const tokens = [
      { key: 'red_circle', kind: 'shape', shape: 'circle', color: 'red', label: 'red circle', word: 'red' },
      { key: 'yellow_star', kind: 'shape', shape: 'star', color: 'yellow', label: 'yellow star', word: 'star' },
      { key: 'blue_square', kind: 'shape', shape: 'square', color: 'blue', label: 'blue square', word: 'blue' },
      { key: 'green_triangle', kind: 'shape', shape: 'triangle', color: 'green', label: 'green triangle', word: 'triangle' },
      { key: 'red_heart', kind: 'shape', shape: 'heart', color: 'red', label: 'red heart', word: 'heart' }
    ];
    const picked = shuffle(tokens);
    const [A, B, C] = picked;

    if (ageTier === 3) {
      const seq = [A, B, A, B];
      const answer = A;
      return {
        gameId: 'pattern', ageTier, mode: 'garland',
        rule: 'ABAB',
        seq, answer,
        choices: shuffle([A, B, C]),
        promptEn: 'What comes NEXT on the party garland?',
        speakEn: `Look at the pattern! ${A.label}, ${B.label}, ${A.label}, ${B.label}... What comes next?`,
        words: ['pattern', 'next', A.word],
        celebrateEn: `Hurray! ${A.label} comes next!`
      };
    }

    if (ageTier === 4) {
      const isAAB = qIndex % 2 === 0;
      const seq = isAAB ? [A, A, B, A, A] : [A, B, B, A, B];
      const answer = B;
      return {
        gameId: 'pattern', ageTier, mode: 'garland',
        rule: isAAB ? 'AAB' : 'ABB',
        seq, answer,
        choices: shuffle([A, B, C]),
        promptEn: 'Finish Squirrel\'s pattern garland!',
        speakEn: 'Say the pattern out loud! Which charm comes next?',
        words: ['pattern', 'next', answer.word],
        celebrateEn: `Clever! ${answer.label} finishes the pattern!`
      };
    }

    // Age 5: ABC, AABB, or Size Increasing
    const variant = qIndex % 3;
    if (variant === 0) {
      const seq = [A, B, C, A, B];
      return {
        gameId: 'pattern', ageTier, mode: 'garland',
        rule: 'ABC',
        seq, answer: C,
        choices: shuffle([A, B, C]),
        promptEn: 'What comes next in this 3-part pattern?',
        speakEn: 'Look closely at all three shapes! What comes next?',
        words: ['pattern', 'next', C.word],
        celebrateEn: `Spot on! ${C.label} comes next!`
      };
    }
    if (variant === 1) {
      const seq = [A, A, B, B, A];
      return {
        gameId: 'pattern', ageTier, mode: 'garland',
        rule: 'AABB',
        seq, answer: A,
        choices: shuffle([A, B, C]),
        promptEn: 'Complete the double-beat pattern!',
        speakEn: 'Two of the same, then two of the next! What comes after?',
        words: ['pattern', 'next', A.word],
        celebrateEn: `Brilliant! ${A.label} makes the pair!`
      };
    }
    const baseShape = pickOne(['circle', 'star', 'heart']);
    const baseColor = pickOne(['red', 'blue', 'green']);
    const sSmall = { key: 'sz_s', kind: 'shape', shape: baseShape, color: baseColor, scale: 0.56, label: 'small', word: 'small' };
    const sMed = { key: 'sz_m', kind: 'shape', shape: baseShape, color: baseColor, scale: 0.78, label: 'medium', word: 'pattern' };
    const sBig = { key: 'sz_b', kind: 'shape', shape: baseShape, color: baseColor, scale: 1.05, label: 'big', word: 'big' };
    return {
      gameId: 'pattern', ageTier, mode: 'garland',
      rule: 'SIZE_INC',
      seq: [sSmall, sMed, sBig, sSmall, sMed],
      answer: sBig,
      choices: shuffle([sSmall, sMed, sBig]),
      promptEn: 'Small, medium, big... What size comes next?',
      speakEn: 'Small, medium, big! Small, medium... Which size comes next?',
      words: ['small', 'big', 'next'],
      celebrateEn: 'Awesome! Big comes next!'
    };
  }

  // --- 3. Owl's Magic Sorting Tree ---
  function genSort(ageTier, qIndex) {
    if (ageTier === 3) {
      if (qIndex % 2 === 0) {
        // Odd one out
        const sets = [
          {
            items: [
              { id: 'a', kind: 'item', item: 'apple', isOdd: false },
              { id: 'b', kind: 'item', item: 'strawberry', isOdd: false },
              { id: 'c', kind: 'item', item: 'blueberry', isOdd: false },
              { id: 'd', kind: 'shape', shape: 'star', color: 'yellow', isOdd: true }
            ],
            answer: 'd',
            speakEn: 'Three are fruits, one is different! Which one does not belong?',
            words: ['star']
          },
          {
            items: [
              { id: 'a', kind: 'shape', shape: 'circle', color: 'red', isOdd: false },
              { id: 'b', kind: 'shape', shape: 'circle', color: 'red', isOdd: false },
              { id: 'c', kind: 'shape', shape: 'circle', color: 'red', isOdd: false },
              { id: 'd', kind: 'shape', shape: 'square', color: 'blue', isOdd: true }
            ],
            answer: 'd',
            speakEn: 'Look carefully! Which one does not belong?',
            words: ['blue', 'square']
          }
        ];
        const chosen = sets[Math.floor(qIndex / 2) % sets.length];
        return {
          gameId: 'sort', ageTier, mode: 'odd_one_out',
          items: shuffle(chosen.items),
          answer: chosen.answer,
          promptEn: 'Which one does NOT belong?',
          speakEn: chosen.speakEn,
          words: chosen.words,
          celebrateEn: 'Great eyes! You spotted the odd one out!'
        };
      }
      // Single attribute sort into 2 baskets (tap item -> tap basket)
      const byColor = qIndex === 1;
      const items = byColor
        ? shuffle([
            { id: 'r1', kind: 'shape', shape: 'circle', color: 'red', bucket: 'A' },
            { id: 'r2', kind: 'shape', shape: 'heart', color: 'red', bucket: 'A' },
            { id: 'b1', kind: 'shape', shape: 'circle', color: 'blue', bucket: 'B' },
            { id: 'b2', kind: 'shape', shape: 'square', color: 'blue', bucket: 'B' }
          ])
        : shuffle([
            { id: 'c1', kind: 'shape', shape: 'circle', color: 'yellow', bucket: 'A' },
            { id: 'c2', kind: 'shape', shape: 'circle', color: 'green', bucket: 'A' },
            { id: 's1', kind: 'shape', shape: 'star', color: 'yellow', bucket: 'B' },
            { id: 's2', kind: 'shape', shape: 'star', color: 'blue', bucket: 'B' }
          ]);
      return {
        gameId: 'sort', ageTier, mode: 'two_basket_sort',
        items,
        answer: items.length,
        buckets: byColor
          ? [
              { id: 'A', title: 'Red', icon: MF.SVGs ? MF.SVGs.shape('circle', 'red') : '' },
              { id: 'B', title: 'Blue', icon: MF.SVGs ? MF.SVGs.shape('circle', 'blue') : '' }
            ]
          : [
              { id: 'A', title: 'Circles', icon: MF.SVGs ? MF.SVGs.shape('circle', 'green') : '' },
              { id: 'B', title: 'Stars', icon: MF.SVGs ? MF.SVGs.shape('star', 'yellow') : '' }
            ],
        promptEn: byColor ? 'Sort RED and BLUE into the baskets!' : 'Sort CIRCLES and STARS!',
        speakEn: byColor ? 'Tap a shape, then tap the red or blue basket!' : 'Sort the circles and the stars into their baskets!',
        words: byColor ? ['red', 'blue'] : ['circle', 'star'],
        celebrateEn: 'Super sorting! Owl is so proud of you!'
      };
    }

    if (ageTier === 4) {
      if (qIndex % 2 === 0) {
        const isSize = qIndex % 4 === 0;
        const items = isSize
          ? shuffle([
              { id: 'b1', kind: 'shape', shape: 'circle', color: 'red', scale: 1.05, bucket: 'A' },
              { id: 'b2', kind: 'shape', shape: 'star', color: 'yellow', scale: 1.05, bucket: 'A' },
              { id: 's1', kind: 'shape', shape: 'circle', color: 'blue', scale: 0.56, bucket: 'B' },
              { id: 's2', kind: 'shape', shape: 'star', color: 'green', scale: 0.56, bucket: 'B' }
            ])
          : shuffle([
              { id: 'f1', kind: 'item', item: 'apple', bucket: 'A' },
              { id: 'f2', kind: 'item', item: 'strawberry', bucket: 'A' },
              { id: 'g1', kind: 'shape', shape: 'triangle', color: 'blue', bucket: 'B' },
              { id: 'g2', kind: 'shape', shape: 'square', color: 'yellow', bucket: 'B' }
            ]);
        return {
          gameId: 'sort', ageTier, mode: 'two_basket_sort',
          items,
          answer: items.length,
          buckets: isSize
            ? [{ id: 'A', title: 'Big' }, { id: 'B', title: 'Small' }]
            : [{ id: 'A', title: 'Fruit' }, { id: 'B', title: 'Shapes' }],
          promptEn: isSize ? 'Sort BIG and SMALL shapes!' : 'Sort FRUIT and SHAPES!',
          speakEn: isSize ? 'Put the big shapes in Big, and small shapes in Small!' : 'Sort the fruit and the shapes into two baskets!',
          words: isSize ? ['big', 'small'] : ['circle', 'square'],
          celebrateEn: 'Wonderful sorting!'
        };
      }
      // 1-condition NOT exclusion
      const exclColor = pickOne(['red', 'blue', 'yellow']);
      const otherColor = exclColor === 'red' ? 'blue' : exclColor === 'blue' ? 'green' : 'red';
      const shapes = shuffle(['circle', 'square', 'triangle', 'star']);
      const items = shuffle([
        { id: 'x1', kind: 'shape', shape: shapes[0], color: exclColor, matches: false },
        { id: 'x2', kind: 'shape', shape: shapes[1], color: exclColor, matches: false },
        { id: 'x3', kind: 'shape', shape: shapes[2], color: exclColor, matches: false },
        { id: 'ok', kind: 'shape', shape: shapes[3], color: otherColor, matches: true }
      ]);
      return {
        gameId: 'sort', ageTier, mode: 'rule_pick',
        rules: [{ text: `NOT ${exclColor.toUpperCase()}`, neg: true }],
        items, answer: 'ok',
        promptEn: `Find the shape that is NOT ${exclColor}!`,
        speakEn: `Listen carefully! Find the one that is NOT ${exclColor}!`,
        words: [exclColor, otherColor],
        celebrateEn: `Yes! That one is ${otherColor}—NOT ${exclColor}!`
      };
    }

    // Age 5: Double-Attribute Logic (AND / AND NOT) — mathematically guaranteed unique match!
    const useNot = qIndex % 2 === 1;
    if (!useNot) {
      const targetColor = pickOne(['blue', 'red', 'green']);
      const altColor = targetColor === 'blue' ? 'red' : 'blue';
      const targetSize = pickOne(['big', 'small']);
      const altSize = targetSize === 'big' ? 'small' : 'big';
      const scTarget = targetSize === 'big' ? 1.05 : 0.56;
      const scAlt = altSize === 'big' ? 1.05 : 0.56;
      const sh = pickOne(['circle', 'star', 'square']);
      const items = shuffle([
        { id: 'ok', kind: 'shape', shape: sh, color: targetColor, scale: scTarget, matches: true },
        { id: 'd1', kind: 'shape', shape: sh, color: targetColor, scale: scAlt, matches: false },
        { id: 'd2', kind: 'shape', shape: sh, color: altColor, scale: scTarget, matches: false },
        { id: 'd3', kind: 'shape', shape: sh, color: altColor, scale: scAlt, matches: false }
      ]);
      return {
        gameId: 'sort', ageTier, mode: 'rule_pick',
        rules: [
          { text: targetSize.toUpperCase(), neg: false },
          { text: targetColor.toUpperCase(), neg: false }
        ],
        items, answer: 'ok',
        promptEn: `Find something ${targetSize.toUpperCase()} AND ${targetColor.toUpperCase()}!`,
        speakEn: `Check both clues! Find the one that is ${targetSize} AND ${targetColor}!`,
        words: [targetSize, targetColor, sh],
        celebrateEn: `Brilliant logic! It is ${targetSize} AND ${targetColor}!`
      };
    }

    // Round/Shape AND NOT Color
    const targetShape = pickOne(['circle', 'triangle', 'star']);
    const altShape = targetShape === 'circle' ? 'square' : 'circle';
    const forbidColor = pickOne(['red', 'yellow']);
    const goodColor = forbidColor === 'red' ? 'blue' : 'green';
    const items = shuffle([
      { id: 'ok', kind: 'shape', shape: targetShape, color: goodColor, matches: true },
      { id: 'd1', kind: 'shape', shape: targetShape, color: forbidColor, matches: false },
      { id: 'd2', kind: 'shape', shape: altShape, color: goodColor, matches: false },
      { id: 'd3', kind: 'shape', shape: altShape, color: forbidColor, matches: false }
    ]);
    return {
      gameId: 'sort', ageTier, mode: 'rule_pick',
      rules: [
        { text: targetShape.toUpperCase(), neg: false },
        { text: `NOT ${forbidColor.toUpperCase()}`, neg: true }
      ],
      items, answer: 'ok',
      promptEn: `Find a ${targetShape.toUpperCase()} that is NOT ${forbidColor.toUpperCase()}!`,
      speakEn: `Use both clues! Find a ${targetShape} that is NOT ${forbidColor}!`,
      words: [targetShape, forbidColor, goodColor],
      celebrateEn: `Owl cheers! A ${goodColor} ${targetShape}—NOT ${forbidColor}!`
    };
  }

  // --- 4. Bunny's Balance Picnic ---
  function genBalance(ageTier, qIndex) {
    if (ageTier === 3) {
      if (qIndex % 2 === 0) {
        const allShapes = shuffle(['circle', 'square', 'triangle', 'star', 'heart']);
        const target = allShapes[0];
        const choices = shuffle([allShapes[0], allShapes[1], allShapes[2]]).map((s, i) => ({
          id: s, shape: s, color: ['red', 'blue', 'yellow'][i % 3]
        }));
        return {
          gameId: 'balance', ageTier, mode: 'shape_find',
          targetShape: target, answer: target, choices,
          promptEn: `Tap the ${target.toUpperCase()}!`,
          speakEn: `Can you find the ${target}? Tap the ${target}!`,
          words: [target],
          celebrateEn: `Yay! You found the ${target}!`
        };
      }
      const wantBig = qIndex % 4 === 1;
      const obj = pickOne(['apple', 'mushroom', 'pumpkin']);
      return {
        gameId: 'balance', ageTier, mode: 'size_compare',
        obj, wantBig, answer: wantBig ? 'big' : 'small',
        choices: shuffle([
          { id: 'big', scale: 1.12, label: 'big' },
          { id: 'small', scale: 0.54, label: 'small' }
        ]),
        promptEn: wantBig ? `Tap the BIG ${obj}!` : `Tap the SMALL ${obj}!`,
        speakEn: wantBig ? `Which ${obj} is big? Tap the big one!` : `Which ${obj} is small? Tap the small one!`,
        words: [wantBig ? 'big' : 'small'],
        celebrateEn: `Great job! That is the ${wantBig ? 'big' : 'small'} ${obj}!`
      };
    }

    if (ageTier === 4) {
      if (qIndex % 2 === 0) {
        // Animated tilting wooden balance scale
        const subType = qIndex % 4 === 0 ? 'more' : 'heavier';
        if (subType === 'more') {
          const leftCount = randInt(2, 6);
          let rightCount = randInt(2, 6);
          while (rightCount === leftCount) rightCount = randInt(2, 6);
          const askMore = Math.random() > 0.35;
          const answer = askMore
            ? (leftCount > rightCount ? 'left' : 'right')
            : (leftCount < rightCount ? 'left' : 'right');
          return {
            gameId: 'balance', ageTier, mode: 'tilting_scale',
            subType: 'more',
            left: { item: 'apple', count: leftCount, weight: leftCount },
            right: { item: 'apple', count: rightCount, weight: rightCount },
            answer,
            promptEn: askMore ? 'Which side has MORE apples?' : 'Which side has LESS apples?',
            speakEn: askMore ? 'Look at the balance! Which side has MORE apples?' : 'Look at the balance! Which side has LESS apples?',
            words: [askMore ? 'more' : 'less', 'equal'],
            celebrateEn: `Yes! That side has ${askMore ? 'more' : 'less'}!`
          };
        }
        const pair = pickOne([
          { heavy: 'pumpkin', light: 'strawberry' },
          { heavy: 'watermelon', light: 'acorn' },
          { heavy: 'cake', light: 'blueberry' }
        ]);
        const heavyOnLeft = Math.random() > 0.5;
        return {
          gameId: 'balance', ageTier, mode: 'tilting_scale',
          subType: 'heavier',
          left: { item: heavyOnLeft ? pair.heavy : pair.light, count: 1, weight: heavyOnLeft ? 5 : 1 },
          right: { item: heavyOnLeft ? pair.light : pair.heavy, count: 1, weight: heavyOnLeft ? 1 : 5 },
          answer: heavyOnLeft ? 'left' : 'right',
          promptEn: 'Which one is HEAVIER?',
          speakEn: 'See which side goes down! Which one is heavier?',
          words: ['heavier'],
          celebrateEn: `Spot on! The ${pair.heavy} is heavier!`
        };
      }
      // Longer / Shorter ribbons
      const askLonger = qIndex % 4 === 1;
      const lenA = 220;
      const lenB = 120;
      const topIsLong = Math.random() > 0.5;
      const answer = askLonger ? (topIsLong ? 'A' : 'B') : (topIsLong ? 'B' : 'A');
      return {
        gameId: 'balance', ageTier, mode: 'ribbon_length',
        ribbons: [
          { id: 'A', width: topIsLong ? lenA : lenB, color: '#5C8E60', name: 'green' },
          { id: 'B', width: topIsLong ? lenB : lenA, color: '#68A6BC', name: 'blue' }
        ],
        answer,
        promptEn: askLonger ? 'Which ribbon is LONGER?' : 'Which ribbon is SHORTER?',
        speakEn: askLonger ? 'Compare the ribbons! Which one is longer?' : 'Compare the ribbons! Which one is shorter?',
        words: ['longer', 'green', 'blue'],
        celebrateEn: `Well done! That ribbon is ${askLonger ? 'longer' : 'shorter'}!`
      };
    }

    // Age 5: Geometric Silhouette Puzzles & Transitive Reasoning (A > B > C)
    if (qIndex % 2 === 0) {
      const puzzles = [
        {
          name: 'Forest House',
          slots: [
            { id: 'roof', shape: 'triangle', color: 'red', svgPos: 'points="110,25 180,100 40,100"' },
            { id: 'wall', shape: 'square', color: 'yellow', svgPos: 'x="55" y="100" width="110" height="90"' }
          ],
          pieces: [
            { id: 'p_roof', targetSlot: 'roof', shape: 'triangle', color: 'red' },
            { id: 'p_wall', targetSlot: 'wall', shape: 'square', color: 'yellow' },
            { id: 'p_extra', targetSlot: null, shape: 'circle', color: 'blue' }
          ]
        },
        {
          name: 'Sailboat',
          slots: [
            { id: 'sail', shape: 'triangle', color: 'blue', svgPos: 'points="110,22 168,118 58,118"' },
            { id: 'hull', shape: 'rect', color: 'orange', svgPos: 'x="36" y="126" width="148" height="46" rx="12"' }
          ],
          pieces: [
            { id: 'p_sail', targetSlot: 'sail', shape: 'triangle', color: 'blue' },
            { id: 'p_hull', targetSlot: 'hull', shape: 'rect', color: 'orange' },
            { id: 'p_extra', targetSlot: null, shape: 'star', color: 'yellow' }
          ]
        }
      ];
      const pz = puzzles[Math.floor(qIndex / 2) % puzzles.length];
      return {
        gameId: 'balance', ageTier, mode: 'silhouette_puzzle',
        puzzleName: pz.name,
        slots: pz.slots,
        pieces: shuffle(pz.pieces),
        answer: pz.slots.length,
        promptEn: `Build the ${pz.name}! Match the shapes.`,
        speakEn: `Let's build a ${pz.name}! Place the matching shapes into the shadow.`,
        words: ['triangle', 'square'],
        celebrateEn: `Amazing! You built the ${pz.name}!`
      };
    }

    // Transitive reasoning: A > B and B > C -> Who is heaviest?
    const trios = [
      { a: 'pumpkin', b: 'apple', c: 'strawberry' },
      { a: 'watermelon', b: 'cake', c: 'blueberry' }
    ];
    const trio = trios[Math.floor(qIndex / 2) % trios.length];
    return {
      gameId: 'balance', ageTier, mode: 'transitive_scale',
      trio,
      answer: trio.a,
      choices: shuffle([trio.a, trio.b, trio.c]),
      promptEn: 'Look at BOTH scales! Which one is the HEAVIEST?',
      speakEn: `Look at both scales! The ${trio.a} is heavier than the ${trio.b}, and the ${trio.b} is heavier than the ${trio.c}. Which is heaviest?`,
      words: ['heavier'],
      celebrateEn: `Super thinker! The ${trio.a} is the heaviest of all!`
    };
  }

  // --- 5. Picnic Cookie Math ---
  function genCookie(ageTier, qIndex) {
    if (ageTier === 3) {
      const total = [4, 6, 4, 6][qIndex % 4];
      const each = total / 2;
      return {
        gameId: 'cookie', ageTier, mode: 'fair_share',
        total, each, answer: each,
        promptEn: `Share ${total} cookies fairly between Bear and Bunny!`,
        speakEn: `Let's share ${numWord(total)} cookies fairly! Tap Bear's plate and Bunny's plate so they get the same.`,
        words: ['share', 'equal', numWord(each)],
        celebrateEn: `Fair sharing! ${numWord(each)} for Bear and ${numWord(each)} for Bunny!`
      };
    }

    if (ageTier === 4) {
      const isAdd = qIndex % 2 === 0;
      if (isAdd) {
        const a = randInt(1, 3);
        const b = randInt(1, 5 - a);
        const answer = a + b;
        return {
          gameId: 'cookie', ageTier, mode: 'story_math',
          op: 'add', a, b, answer,
          choices: uniqueNumberChoices(answer, 1, 5, 3),
          promptEn: `Bear has ${a} cookies. Bunny brings ${b} more. How many altogether?`,
          speakEn: `Bear has ${numWord(a)}. Bunny brings ${numWord(b)} more! How many cookies altogether?`,
          words: ['add', 'more', numWord(answer)],
          celebrateEn: `Yum! ${numWord(a)} plus ${numWord(b)} makes ${numWord(answer)}!`
        };
      }
      const a = randInt(3, 5);
      const b = randInt(1, a - 1);
      const answer = a - b;
      return {
        gameId: 'cookie', ageTier, mode: 'story_math',
        op: 'sub', a, b, answer,
        choices: uniqueNumberChoices(answer, 1, 5, 3),
        promptEn: `Bear had ${a} cookies and ate ${b}. How many are left?`,
        speakEn: `Bear had ${numWord(a)} cookies and took away ${numWord(b)}. How many are left?`,
        words: ['left', numWord(answer)],
        celebrateEn: `Great math! ${numWord(answer)} cookies are left!`
      };
    }

    // Age 5: Number Bonds (Make 5 / Make 10) + Story Math within 10
    if (qIndex % 2 === 0) {
      const whole = qIndex === 0 ? 5 : 10;
      const partA = whole === 5 ? randInt(1, 4) : randInt(2, 8);
      const answer = whole - partA;
      return {
        gameId: 'cookie', ageTier, mode: 'number_bonds',
        whole, partA, answer,
        choices: uniqueNumberChoices(answer, 1, whole - 1, 3),
        promptEn: `Make ${whole}! Bear has ${partA}. How many MORE to make ${whole}?`,
        speakEn: `Let's make ${numWord(whole)}! Bear has ${numWord(partA)} cookies. How many more to make ${numWord(whole)}?`,
        words: [numWord(whole), 'add', numWord(answer)],
        celebrateEn: `Awesome! ${numWord(partA)} and ${numWord(answer)} make ${numWord(whole)}!`
      };
    }
    const isAdd = qIndex === 1;
    if (isAdd) {
      const a = randInt(3, 6);
      const b = randInt(2, 10 - a);
      const answer = a + b;
      return {
        gameId: 'cookie', ageTier, mode: 'story_math',
        op: 'add', a, b, answer,
        choices: uniqueNumberChoices(answer, 4, 10, 3),
        promptEn: `${a} cookies + ${b} more cookies = ?`,
        speakEn: `Bear has ${numWord(a)} cookies and adds ${numWord(b)} more. How many altogether?`,
        words: ['add', numWord(answer)],
        celebrateEn: `Brilliant! ${numWord(a)} and ${numWord(b)} make ${numWord(answer)}!`
      };
    }
    const a = randInt(6, 10);
    const b = randInt(2, 4);
    const answer = a - b;
    return {
      gameId: 'cookie', ageTier, mode: 'story_math',
      op: 'sub', a, b, answer,
      choices: uniqueNumberChoices(answer, 1, 9, 3),
      promptEn: `${a} cookies take away ${b} = ?`,
      speakEn: `There were ${numWord(a)} cookies. Fox ate ${numWord(b)}. How many are left?`,
      words: ['left', numWord(answer)],
      celebrateEn: `Super! ${numWord(answer)} cookies are left!`
    };
  }

  // --- 6. Fox's Path & Clue Hunt ---
  function genPath(ageTier, qIndex) {
    if (ageTier === 3) {
      const preps = [
        { id: 'on', word: 'on', promptEn: 'Tap the acorn ON the log!', speakEn: 'Where is the acorn ON the log? Tap it!' },
        { id: 'under', word: 'under', promptEn: 'Tap the acorn UNDER the mushroom!', speakEn: 'Look under! Tap the acorn UNDER the mushroom!' },
        { id: 'in', word: 'in', promptEn: 'Tap the acorn IN the basket!', speakEn: 'Look inside! Tap the acorn IN the basket!' },
        { id: 'next_to', word: 'next', promptEn: 'Tap the acorn NEXT TO the flower!', speakEn: 'Tap the acorn NEXT TO the flower!' }
      ];
      const picked = preps[qIndex % preps.length];
      return {
        gameId: 'path', ageTier, mode: 'prepositions',
        answer: picked.id,
        promptEn: picked.promptEn,
        speakEn: picked.speakEn,
        words: [picked.word],
        celebrateEn: `Found it! The acorn is ${picked.id.replace('_', ' ')}!`
      };
    }

    if (ageTier === 4) {
      // Curated verified solvable 3x3 puzzles
      const maps3 = [
        { size: 3, start: [2, 0], goal: [0, 2], puddles: [[1, 0], [1, 2]], sampleSolution: ['R', 'U', 'U', 'R'] },
        { size: 3, start: [0, 0], goal: [2, 2], puddles: [[0, 2], [2, 0]], sampleSolution: ['R', 'D', 'D', 'R'] },
        { size: 3, start: [2, 2], goal: [0, 0], puddles: [[1, 1], [0, 2]], sampleSolution: ['L', 'L', 'U', 'U'] },
        { size: 3, start: [2, 0], goal: [0, 1], puddles: [[1, 0]], sampleSolution: ['R', 'U', 'U'] },
        { size: 3, start: [0, 2], goal: [2, 1], puddles: [[1, 2]], sampleSolution: ['L', 'D', 'D'] }
      ];
      const m = maps3[qIndex % maps3.length];
      return {
        gameId: 'path', ageTier, mode: 'grid_coding',
        size: m.size, start: m.start, goal: m.goal, puddles: m.puddles,
        answer: m.sampleSolution,
        promptEn: 'Tap arrows to guide Fox to the cake! Avoid puddles.',
        speakEn: 'Guide Fox to the birthday cake! Tap the arrows, then press Go!',
        words: ['up', 'down', 'right'],
        celebrateEn: 'Yum! Fox reached the birthday cake!'
      };
    }

    // Age 5: 4x4 Coding & 2-3 Clue Deductive Logic
    if (qIndex % 2 === 0) {
      const maps4 = [
        { size: 4, start: [3, 0], goal: [0, 3], puddles: [[2, 0], [1, 2], [3, 2]], sampleSolution: ['R', 'U', 'U', 'U', 'R', 'R'] },
        { size: 4, start: [0, 0], goal: [3, 2], puddles: [[0, 2], [2, 1], [1, 0]], sampleSolution: ['R', 'D', 'R', 'D', 'D'] },
        { size: 4, start: [3, 3], goal: [0, 1], puddles: [[2, 3], [1, 2], [3, 0]], sampleSolution: ['L', 'U', 'L', 'U', 'U'] }
      ];
      const m = maps4[Math.floor(qIndex / 2) % maps4.length];
      return {
        gameId: 'path', ageTier, mode: 'grid_coding',
        size: m.size, start: m.start, goal: m.goal, puddles: m.puddles,
        answer: m.sampleSolution,
        promptEn: 'Plan Fox\'s 4×4 path around the puddles!',
        speakEn: 'Plan your steps carefully! Tap arrows to help Fox reach the cake, then press Go!',
        words: ['up', 'down', 'right'],
        celebrateEn: 'Amazing coding! Fox loves the cake!'
      };
    }

    // 2-3 Clue Deductive Hunt ("Where is Owl hiding?")
    const cases = [
      {
        baskets: [
          { id: 'b0', color: 'red', pattern: 'striped', label: 'Red striped' },
          { id: 'b1', color: 'blue', pattern: 'dotted', label: 'Blue dotted' },
          { id: 'b2', color: 'yellow', pattern: 'star', label: 'Yellow star' },
          { id: 'b3', color: 'green', pattern: 'plain', label: 'Green plain' }
        ],
        answer: 'b2',
        clues: [
          'Clue 1: NOT in the red basket',
          'Clue 2: NOT in the green basket',
          'Clue 3: Look for a STAR!'
        ],
        speakEn: 'Where is Owl hiding? Clue one: not in the red basket. Clue two: not in the green basket. Clue three: look for a star!',
        words: ['star', 'yellow']
      },
      {
        baskets: [
          { id: 'b0', color: 'red', pattern: 'dotted', label: 'Red dotted' },
          { id: 'b1', color: 'blue', pattern: 'striped', label: 'Blue striped' },
          { id: 'b2', color: 'blue', pattern: 'star', label: 'Blue star' },
          { id: 'b3', color: 'yellow', pattern: 'striped', label: 'Yellow striped' }
        ],
        answer: 'b1',
        clues: [
          'Clue 1: It IS a BLUE basket',
          'Clue 2: It does NOT have a star'
        ],
        speakEn: 'Detective Fox! Clue one: Owl is in a blue basket. Clue two: it does NOT have a star! Which basket?',
        words: ['blue', 'star']
      }
    ];
    const c = cases[Math.floor(qIndex / 2) % cases.length];
    return {
      gameId: 'path', ageTier, mode: 'clue_hunt',
      baskets: c.baskets,
      clues: c.clues,
      answer: c.answer,
      promptEn: 'Use the clues to find where Owl is hiding!',
      speakEn: c.speakEn,
      words: c.words,
      celebrateEn: 'Peek-a-boo! You solved the clues and found Owl!'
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
          // Age 3 pure tap mode
          handleShortTap(el, payload);
          return;
        }

        // Age 4-5 Hybrid Drag + Tap fallback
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
            if (activeZone && opts.onDrop) {
              opts.onDrop(payload, activeZone, el);
            }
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
  // GAME RUNNER (Mounts Questions Into #game-stage)
  // =========================================================================
  function mountQuestion(stageEl, q, callbacks) {
    stageEl.innerHTML = '';
    let wrongCount = 0;
    let resolved = false;

    function triggerGentleWrong(el, hintTargetsFn, customSpeech) {
      if (resolved) return;
      wrongCount += 1;
      if (MF.Audio) {
        MF.Audio.playGentleTry();
        MF.Audio.speak(customSpeech || 'Almost! Try again!');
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
      if (MF.Audio) {
        MF.Audio.playCorrect();
        MF.Audio.speak(q.celebrateEn || 'Awesome job!');
      }
      if (MF.State) {
        MF.State.recordAnswer(q.gameId, q.ageTier, wrongCount === 0, wrongCount >= 2 ? 1 : 0);
      }
      callbacks.onQuestionSolved();
    }

    function renderWordBadgeIfAllowed(word) {
      const show = MF.State ? MF.State.shouldShowEnglishLabels(q.ageTier) : q.ageTier >= 4;
      if (!show) return '';
      const usePhonics = MF.State ? MF.State.get().settings.phonicsColors : true;
      return `<span class="choice-word-sub" style="font-size:0.95rem">${MF.Data.renderPhonicsWord(word, { usePhonicsColors: usePhonics })}</span>`;
    }

    // ---------- MODE RENDERERS ----------
    if (q.mode === 'count_match' || q.mode === 'ten_frame') {
      if (q.mode === 'count_match') {
        const field = document.createElement('div');
        field.className = 'berry-field';
        let tappedSoFar = 0;
        for (let i = 0; i < q.count; i++) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'countable-item';
          btn.innerHTML = MF.SVGs.item(q.fruit);
          btn.addEventListener('click', () => {
            if (btn.classList.contains('counted')) return;
            tappedSoFar += 1;
            btn.classList.add('counted');
            const badge = document.createElement('span');
            badge.className = 'count-badge';
            badge.textContent = String(tappedSoFar);
            btn.appendChild(badge);
            if (MF.Audio) {
              MF.Audio.playCount(tappedSoFar);
              MF.Audio.speak(numWord(tappedSoFar));
            }
          });
          field.appendChild(btn);
        }
        stageEl.appendChild(field);
      } else {
        const tf = document.createElement('div');
        tf.className = 'ten-frame';
        for (let i = 0; i < 10; i++) {
          const cell = document.createElement('div');
          cell.className = 'ten-frame-cell';
          if (i < q.count) cell.innerHTML = MF.SVGs.item(q.fruit);
          tf.appendChild(cell);
        }
        stageEl.appendChild(tf);
      }

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<span>${n}</span>${renderWordBadgeIfAllowed(numWord(n))}`;
        if (n === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (n === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'put_in_basket') {
      let inBasket = 0;
      const basket = document.createElement('div');
      basket.className = 'basket-drop-zone';
      basket.innerHTML = `<div style="font-weight:900;font-size:1.1rem">🧺 Bear's Basket: <span id="bask-cnt">0</span> / ${q.target}</div><div class="basket-items-row" id="bask-row"></div>`;
      stageEl.appendChild(basket);

      const field = document.createElement('div');
      field.className = 'berry-field';
      for (let i = 0; i < q.totalAvailable; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'countable-item';
        btn.innerHTML = MF.SVGs.item(q.fruit);
        btn.addEventListener('click', () => {
          if (resolved || btn.dataset.picked === '1') return;
          btn.dataset.picked = '1';
          btn.style.opacity = '0.25';
          inBasket += 1;
          basket.querySelector('#bask-cnt').textContent = String(inBasket);
          const mini = document.createElement('span');
          mini.style.width = '48px';
          mini.style.height = '48px';
          mini.innerHTML = MF.SVGs.item(q.fruit);
          basket.querySelector('#bask-row').appendChild(mini);
          if (MF.Audio) {
            MF.Audio.playCount(inBasket);
            MF.Audio.speak(numWord(inBasket));
          }
          if (inBasket === q.target) {
            setTimeout(() => triggerSuccess(basket), 380);
          }
        });
        field.appendChild(btn);
      }
      stageEl.appendChild(field);
      return;
    }

    if (q.mode === 'stepping_stones') {
      const row = document.createElement('div');
      row.className = 'stepping-stones';
      let slotEl = null;
      q.stones.forEach((val) => {
        const st = document.createElement('div');
        st.className = 'stone' + (val === null ? ' missing' : '');
        st.textContent = val === null ? '?' : String(val);
        if (val === null) slotEl = st;
        row.appendChild(st);
      });
      stageEl.appendChild(row);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      function checkStone(val, srcEl) {
        if (resolved) return;
        if (val === q.answer) {
          slotEl.textContent = String(val);
          slotEl.classList.remove('missing');
          triggerSuccess(srcEl);
        } else {
          triggerGentleWrong(srcEl, () => rightBtn);
        }
      }
      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (val, _zone, srcEl) => checkStone(val, srcEl),
        onTap: (val, srcEl) => checkStone(val, srcEl)
      });
      hybrid.bindDropZone(slotEl);

      q.choices.forEach((n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<span>${n}</span>${renderWordBadgeIfAllowed(numWord(n))}`;
        if (n === q.answer) rightBtn = btn;
        hybrid.bindDraggable(btn, n);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'order_baskets') {
      const placed = [];
      const slotsRow = document.createElement('div');
      slotsRow.className = 'order-slots-row';
      const labels = ['Smallest', 'Middle', 'Biggest'];
      const slotEls = labels.map((lbl, idx) => {
        const s = document.createElement('div');
        s.className = 'order-slot';
        s.dataset.idx = String(idx);
        s.innerHTML = `<span>${idx + 1}. ${lbl}</span>`;
        slotsRow.appendChild(s);
        return s;
      });
      stageEl.appendChild(slotsRow);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      const cardMap = new Map();

      function tryPlaceNext(countVal, cardEl) {
        if (resolved || cardEl.dataset.used === '1') return;
        const expected = q.answer[placed.length];
        if (countVal === expected) {
          cardEl.dataset.used = '1';
          cardEl.dataset.locked = '1';
          cardEl.style.opacity = '0.25';
          const slot = slotEls[placed.length];
          slot.innerHTML = `<strong style="font-size:1.8rem">${countVal}</strong>${renderWordBadgeIfAllowed(numWord(countVal))}`;
          slot.classList.add('correct-pop');
          placed.push(countVal);
          if (MF.Audio) MF.Audio.playCount(placed.length);
          if (placed.length === q.answer.length) {
            triggerSuccess(slotsRow);
          }
        } else {
          const nextNeededBtn = cardMap.get(expected);
          triggerGentleWrong(cardEl, () => nextNeededBtn, 'Find the smallest basket left!');
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (val, _zone, srcEl) => tryPlaceNext(val, srcEl),
        onTap: (val, srcEl) => tryPlaceNext(val, srcEl)
      });
      slotEls.forEach((s) => hybrid.bindDropZone(s));

      q.groups.forEach((cnt) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'choice-card';
        card.style.minWidth = '135px';
        let icons = '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:2px;max-width:108px">';
        for (let i = 0; i < cnt; i++) icons += `<span style="width:24px;height:24px">${MF.SVGs.item(q.fruit)}</span>`;
        icons += '</div>';
        card.innerHTML = `${icons}<span style="font-size:1.15rem">${cnt}</span>`;
        cardMap.set(cnt, card);
        hybrid.bindDraggable(card, cnt);
        grid.appendChild(card);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'garland') {
      const track = document.createElement('div');
      track.className = 'garland-track';
      q.seq.forEach((tok) => {
        const b = document.createElement('div');
        b.className = 'garland-bead';
        b.innerHTML = MF.SVGs.shape(tok.shape, tok.color, tok.scale || 1);
        track.appendChild(b);
      });
      const slot = document.createElement('div');
      slot.className = 'garland-bead slot';
      slot.textContent = '?';
      track.appendChild(slot);
      stageEl.appendChild(track);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;

      function checkToken(tok, btnEl) {
        if (resolved) return;
        if (tok.key === q.answer.key) {
          slot.classList.remove('slot');
          slot.innerHTML = MF.SVGs.shape(tok.shape, tok.color, tok.scale || 1);
          triggerSuccess(btnEl);
        } else {
          triggerGentleWrong(btnEl, () => rightBtn);
        }
      }

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (tok, _zone, srcEl) => checkToken(tok, srcEl),
        onTap: (tok, srcEl) => checkToken(tok, srcEl)
      });
      hybrid.bindDropZone(slot);

      q.choices.forEach((tok) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<div style="width:68px;height:68px">${MF.SVGs.shape(tok.shape, tok.color, tok.scale || 1)}</div>${renderWordBadgeIfAllowed(tok.word)}`;
        if (tok.key === q.answer.key) rightBtn = btn;
        hybrid.bindDraggable(btn, tok);
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'odd_one_out' || q.mode === 'rule_pick') {
      if (q.rules && q.rules.length) {
        const ruleRow = document.createElement('div');
        ruleRow.className = 'rule-badges-row';
        q.rules.forEach((r, idx) => {
          if (idx > 0) {
            const op = document.createElement('span');
            op.className = 'logic-op';
            op.textContent = '+ AND +';
            ruleRow.appendChild(op);
          }
          const badge = document.createElement('span');
          badge.className = 'logic-badge' + (r.neg ? ' neg' : '');
          badge.textContent = (r.neg ? '🚫 ' : '✨ ') + r.text;
          ruleRow.appendChild(badge);
        });
        stageEl.appendChild(ruleRow);
      }

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.items.forEach((it) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        const svg = it.kind === 'item'
          ? MF.SVGs.item(it.item)
          : MF.SVGs.shape(it.shape, it.color, it.scale || 1);
        btn.innerHTML = `<div style="width:76px;height:76px">${svg}</div>`;
        if (it.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (it.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'two_basket_sort') {
      let sortedCount = 0;
      const basketsRow = document.createElement('div');
      basketsRow.className = 'sort-baskets-row';
      const bucketEls = {};

      q.buckets.forEach((b) => {
        const el = document.createElement('div');
        el.className = 'sort-basket';
        el.dataset.bucketId = b.id;
        el.innerHTML = `
          <div class="sort-basket-title">
            ${b.icon ? `<span style="width:28px;height:28px;display:inline-block">${b.icon}</span>` : '🧺'}
            <span>${b.title}</span>
          </div>
          <div class="sort-basket-contents"></div>
        `;
        basketsRow.appendChild(el);
        bucketEls[b.id] = el;
      });
      stageEl.appendChild(basketsRow);

      const tray = document.createElement('div');
      tray.className = 'choice-grid';

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (itemObj, zoneEl, srcEl) => {
          if (resolved || srcEl.dataset.locked === '1') return;
          const targetBucket = zoneEl.dataset.bucketId;
          if (itemObj.bucket === targetBucket) {
            srcEl.dataset.locked = '1';
            srcEl.style.display = 'none';
            const mini = document.createElement('span');
            mini.style.width = '44px';
            mini.style.height = '44px';
            mini.innerHTML = itemObj.kind === 'item'
              ? MF.SVGs.item(itemObj.item)
              : MF.SVGs.shape(itemObj.shape, itemObj.color, itemObj.scale || 1);
            zoneEl.querySelector('.sort-basket-contents').appendChild(mini);
            sortedCount += 1;
            if (MF.Audio) MF.Audio.playCount(sortedCount);
            if (sortedCount === q.items.length) {
              triggerSuccess(basketsRow);
            }
          } else {
            triggerGentleWrong(srcEl, () => bucketEls[itemObj.bucket], 'Try the other basket!');
          }
        }
      });

      Object.values(bucketEls).forEach((el) => hybrid.bindDropZone(el));

      q.items.forEach((it) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'choice-card';
        const svg = it.kind === 'item'
          ? MF.SVGs.item(it.item)
          : MF.SVGs.shape(it.shape, it.color, it.scale || 1);
        card.innerHTML = `<div style="width:68px;height:68px">${svg}</div>`;
        hybrid.bindDraggable(card, it);
        tray.appendChild(card);
      });
      stageEl.appendChild(tray);
      return;
    }

    if (q.mode === 'shape_find') {
      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((c) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.style.minWidth = '130px';
        btn.innerHTML = `<div style="width:82px;height:82px">${MF.SVGs.shape(c.shape, c.color)}</div>${renderWordBadgeIfAllowed(c.shape)}`;
        if (c.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (c.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'size_compare') {
      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((c) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.style.minWidth = '145px';
        btn.style.minHeight = '145px';
        const px = Math.round(88 * c.scale);
        btn.innerHTML = `<div style="width:${px}px;height:${px}px">${MF.SVGs.item(q.obj)}</div>${renderWordBadgeIfAllowed(c.label)}`;
        if (c.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (c.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'tilting_scale') {
      const tiltDeg = q.left.weight > q.right.weight ? -11 : q.right.weight > q.left.weight ? 11 : 0;
      const wrap = document.createElement('div');
      wrap.className = 'balance-wrap';

      function panIcons(side) {
        let html = '';
        for (let i = 0; i < side.count; i++) {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const itemsInRow = Math.min(3, side.count - row * 3);
          const offsetX = (col - (itemsInRow - 1) / 2) * 24 - 16;
          const offsetY = -row * 22;
          html += `<g transform="translate(${offsetX}, ${offsetY}) scale(0.32)">${MF.SVGs.item(side.item).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
        }
        return html;
      }

      wrap.innerHTML = `
        <svg class="balance-svg" viewBox="0 0 440 210" xmlns="http://www.w3.org/2000/svg">
          <polygon points="185,196 255,196 220,108" fill="#B57B4C" stroke="#423125" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="148" y="192" width="144" height="14" rx="7" fill="#7D5233" stroke="#423125" stroke-width="3"/>
          <g class="balance-beam" id="svg-balance-beam" style="transform:rotate(0deg)">
            <rect x="64" y="102" width="312" height="12" rx="6" fill="#C98A4E" stroke="#423125" stroke-width="3"/>
            <line x1="92" y1="112" x2="92" y2="146" stroke="#423125" stroke-width="2.5"/>
            <line x1="348" y1="112" x2="348" y2="146" stroke="#423125" stroke-width="2.5"/>
            <path d="M44 146 Q92 164 140 146 Z" fill="#F2B84B" stroke="#423125" stroke-width="3"/>
            <path d="M300 146 Q348 164 396 146 Z" fill="#F2B84B" stroke="#423125" stroke-width="3"/>
            <g transform="translate(92, 114)">${panIcons(q.left)}</g>
            <g transform="translate(348, 114)">${panIcons(q.right)}</g>
          </g>
          <circle cx="220" cy="108" r="9" fill="#FFF8EC" stroke="#423125" stroke-width="3"/>
        </svg>
      `;
      stageEl.appendChild(wrap);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const beam = wrap.querySelector('#svg-balance-beam');
          if (beam) beam.style.transform = `rotate(${tiltDeg}deg)`;
        }, 120);
      });

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      [
        { id: 'left', title: '⬅️ Left Side', side: q.left },
        { id: 'right', title: 'Right Side ➡️', side: q.right }
      ].forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.style.minWidth = '160px';
        btn.innerHTML = `<div style="width:52px;height:52px">${MF.SVGs.item(opt.side.item)}</div><span style="font-size:1.05rem">${opt.title}${opt.side.count > 1 ? ` (${opt.side.count})` : ''}</span>`;
        if (opt.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (opt.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'ribbon_length') {
      const box = document.createElement('div');
      box.style.display = 'flex';
      box.style.flexDirection = 'column';
      box.style.gap = '16px';
      box.style.width = '100%';
      box.style.maxWidth = '520px';
      let rightBtn = null;
      q.ribbons.forEach((r) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.style.alignItems = 'flex-start';
        btn.style.width = '100%';
        btn.style.minHeight = '84px';
        btn.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;width:100%">
            <div style="height:28px;width:${r.width}px;max-width:72%;background:${r.color};border-radius:999px;border:3px solid #423125"></div>
            ${renderWordBadgeIfAllowed(r.name)}
          </div>
        `;
        if (r.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (r.id === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        box.appendChild(btn);
      });
      stageEl.appendChild(box);
      return;
    }

    if (q.mode === 'silhouette_puzzle') {
      let filled = 0;
      const board = document.createElement('div');
      board.className = 'silhouette-board';

      const svgWrap = document.createElement('div');
      svgWrap.className = 'silhouette-svg-wrap';
      let slotMarkup = '';
      q.slots.forEach((s) => {
        if (s.shape === 'triangle') {
          slotMarkup += `<polygon class="sil-slot drop-target" data-slot-id="${s.id}" ${s.svgPos} fill="#E4DAC7" stroke="#8C7A65" stroke-width="3" stroke-dasharray="6 4"/>`;
        } else {
          slotMarkup += `<rect class="sil-slot drop-target" data-slot-id="${s.id}" ${s.svgPos} fill="#E4DAC7" stroke="#8C7A65" stroke-width="3" stroke-dasharray="6 4"/>`;
        }
      });
      svgWrap.innerHTML = `<svg viewBox="0 0 220 205" width="210" height="196">${slotMarkup}</svg>`;
      board.appendChild(svgWrap);

      const tray = document.createElement('div');
      tray.className = 'choice-grid';
      const pieceButtons = [];

      const hybrid = setupHybridInteractions(stageEl, q.ageTier, {
        onDrop: (piece, zoneEl, srcEl) => {
          if (resolved || srcEl.dataset.locked === '1') return;
          const sid = zoneEl.dataset.slotId;
          if (piece.targetSlot && piece.targetSlot === sid) {
            srcEl.dataset.locked = '1';
            srcEl.style.opacity = '0.25';
            const pal = MF.SVGs.PALETTE[piece.color] || MF.SVGs.PALETTE.red;
            zoneEl.setAttribute('fill', pal.fill);
            zoneEl.setAttribute('stroke', pal.stroke);
            zoneEl.removeAttribute('stroke-dasharray');
            filled += 1;
            if (MF.Audio) MF.Audio.playCount(filled);
            if (filled === q.slots.length) triggerSuccess(svgWrap);
          } else {
            const needed = pieceButtons.find((pb) => pb.piece.targetSlot && pb.el.dataset.locked !== '1');
            triggerGentleWrong(srcEl, () => (needed ? needed.el : null), 'Try matching the shape!');
          }
        }
      });

      svgWrap.querySelectorAll('.sil-slot').forEach((z) => hybrid.bindDropZone(z));

      q.pieces.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<div style="width:68px;height:68px">${MF.SVGs.shape(p.shape, p.color)}</div>`;
        hybrid.bindDraggable(btn, p);
        pieceButtons.push({ piece: p, el: btn });
        tray.appendChild(btn);
      });
      board.appendChild(tray);
      stageEl.appendChild(board);
      return;
    }

    if (q.mode === 'transitive_scale') {
      const pairRow = document.createElement('div');
      pairRow.className = 'transitive-pair';
      function miniScale(heavy, light, title) {
        return `
          <div class="mini-clue-scale">
            <div style="font-size:0.86rem;font-weight:800;color:#746051;margin-bottom:4px">${title}</div>
            <svg viewBox="0 0 220 110" width="210" height="105">
              <polygon points="96,102 124,102 110,56" fill="#B57B4C" stroke="#423125" stroke-width="2.5"/>
              <g transform="rotate(-11 110 56)">
                <rect x="24" y="52" width="172" height="8" rx="4" fill="#C98A4E" stroke="#423125" stroke-width="2.2"/>
                <g transform="translate(26, 8) scale(0.45)">${MF.SVGs.item(heavy).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
                <g transform="translate(148, 8) scale(0.45)">${MF.SVGs.item(light).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
              </g>
            </svg>
          </div>
        `;
      }
      pairRow.innerHTML = miniScale(q.trio.a, q.trio.b, 'Scale 1 (Heavier ↓)') + miniScale(q.trio.b, q.trio.c, 'Scale 2 (Heavier ↓)');
      stageEl.appendChild(pairRow);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((itemName) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<div style="width:66px;height:66px">${MF.SVGs.item(itemName)}</div>${renderWordBadgeIfAllowed(itemName)}`;
        if (itemName === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (itemName === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'fair_share') {
      let remaining = q.total;
      let bearCnt = 0;
      let bunnyCnt = 0;

      const centerTray = document.createElement('div');
      centerTray.className = 'berry-field';
      centerTray.style.minHeight = '92px';
      function renderCenter() {
        centerTray.innerHTML = '';
        if (remaining === 0) {
          centerTray.innerHTML = '<strong style="font-size:1.1rem;color:#436E47">All cookies shared!</strong>';
          return;
        }
        for (let i = 0; i < remaining; i++) {
          const sp = document.createElement('span');
          sp.style.width = '54px';
          sp.style.height = '54px';
          sp.innerHTML = MF.SVGs.item('cookie');
          centerTray.appendChild(sp);
        }
      }
      renderCenter();
      stageEl.appendChild(centerTray);

      const plates = document.createElement('div');
      plates.className = 'cookie-plates-row';

      function makePlate(who, mascotKey, getCnt, onAdd) {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'friend-plate clickable';
        el.innerHTML = `
          <div class="friend-plate-head">${MF.SVGs.mascot(mascotKey)}<span>${who}: <strong class="p-num">0</strong></span></div>
          <div class="plate-cookies"></div>
        `;
        el.addEventListener('click', () => {
          if (resolved || remaining <= 0) return;
          if (getCnt() >= q.each) {
            triggerGentleWrong(el, () => (who === 'Bear' ? bunnyPlate : bearPlate), 'Give some to the other friend so it is fair!');
            return;
          }
          onAdd();
          remaining -= 1;
          el.querySelector('.p-num').textContent = String(getCnt());
          const c = document.createElement('span');
          c.style.width = '44px';
          c.style.height = '44px';
          c.innerHTML = MF.SVGs.item('cookie');
          el.querySelector('.plate-cookies').appendChild(c);
          renderCenter();
          if (MF.Audio) MF.Audio.playCount(getCnt());
          if (bearCnt === q.each && bunnyCnt === q.each) {
            triggerSuccess(plates);
          }
        });
        return el;
      }

      const bearPlate = makePlate('Bear', 'bear', () => bearCnt, () => { bearCnt += 1; });
      const bunnyPlate = makePlate('Bunny', 'bunny', () => bunnyCnt, () => { bunnyCnt += 1; });
      plates.appendChild(bearPlate);
      plates.appendChild(bunnyPlate);
      stageEl.appendChild(plates);
      return;
    }

    if (q.mode === 'story_math') {
      const visual = document.createElement('div');
      visual.className = 'berry-field';
      if (q.op === 'add') {
        for (let i = 0; i < q.a; i++) {
          visual.innerHTML += `<span style="width:56px;height:56px">${MF.SVGs.item('cookie')}</span>`;
        }
        visual.innerHTML += `<span style="font-size:2rem;font-weight:900;color:#5C8E60;padding:0 8px">+</span>`;
        for (let i = 0; i < q.b; i++) {
          visual.innerHTML += `<span style="width:56px;height:56px;filter:drop-shadow(0 0 6px #F2B84B)">${MF.SVGs.item('cookie')}</span>`;
        }
      } else {
        for (let i = 0; i < q.a; i++) {
          const eaten = i >= q.answer;
          visual.innerHTML += `<span style="width:56px;height:56px;opacity:${eaten ? 0.25 : 1};transform:${eaten ? 'scale(0.85)' : 'scale(1)'}">${MF.SVGs.item('cookie')}</span>`;
        }
      }
      stageEl.appendChild(visual);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<span>${n}</span>${renderWordBadgeIfAllowed(numWord(n))}`;
        if (n === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (n === q.answer) triggerSuccess(btn);
          else triggerGentleWrong(btn, () => rightBtn);
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'number_bonds') {
      const topWrap = document.createElement('div');
      topWrap.style.display = 'flex';
      topWrap.style.flexWrap = 'wrap';
      topWrap.style.alignItems = 'center';
      topWrap.style.justifyContent = 'center';
      topWrap.style.gap = '24px';

      const bond = document.createElement('div');
      bond.className = 'bond-diagram';
      bond.innerHTML = `
        <div class="bond-circle">${q.whole}</div>
        <div class="bond-parts-row">
          <div class="bond-circle part">${q.partA}</div>
          <div class="bond-circle unknown" id="bond-unk">?</div>
        </div>
      `;
      topWrap.appendChild(bond);

      const tf = document.createElement('div');
      tf.className = 'ten-frame';
      tf.style.gridTemplateRows = q.whole === 5 ? '58px' : 'repeat(2, 58px)';
      for (let i = 0; i < q.whole; i++) {
        const cell = document.createElement('div');
        cell.className = 'ten-frame-cell';
        if (i < q.partA) cell.innerHTML = MF.SVGs.item('cookie');
        tf.appendChild(cell);
      }
      topWrap.appendChild(tf);
      stageEl.appendChild(topWrap);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.choices.forEach((n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.innerHTML = `<span>${n}</span>${renderWordBadgeIfAllowed(numWord(n))}`;
        if (n === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (n === q.answer) {
            bond.querySelector('#bond-unk').textContent = String(n);
            triggerSuccess(btn);
          } else {
            triggerGentleWrong(btn, () => rightBtn);
          }
        });
        grid.appendChild(btn);
      });
      stageEl.appendChild(grid);
      return;
    }

    if (q.mode === 'prepositions') {
      const scene = document.createElement('div');
      scene.className = 'prep-scene';
      const acornInner = MF.SVGs.item('acorn').replace(/^<svg[^>]*>|<\/svg>$/g, '');
      scene.innerHTML = `
        <svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg">
          <!-- Wooden Log (left) -->
          <rect x="28" y="155" width="125" height="36" rx="16" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
          <ellipse cx="153" cy="173" rx="10" ry="18" fill="#DFC39D" stroke="#423125" stroke-width="3"/>
          <!-- Big Mushroom (center) -->
          <path d="M214 148 L208 214 Q230 220 252 214 L246 148 Z" fill="#F9EEDB" stroke="#423125" stroke-width="3"/>
          <path d="M168 152 C168 96 292 96 292 152 Z" fill="#DE5E53" stroke="#423125" stroke-width="3"/>
          <circle cx="205" cy="128" r="9" fill="#FFF8EC"/><circle cx="246" cy="122" r="10" fill="#FFF8EC"/>
          <!-- Picnic Basket (right) -->
          <path d="M352 150 C352 115 410 115 410 150" fill="none" stroke="#8C6239" stroke-width="5"/>
          <path d="M336 150 L426 150 L416 206 Q381 214 346 206 Z" fill="#E39D52" stroke="#423125" stroke-width="3"/>
          <!-- Flower (bottom left) -->
          <circle cx="96" cy="222" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.2"/>
          <circle cx="96" cy="222" r="6" fill="#F2C04B"/>

          <!-- 4 Interactive Hotspots -->
          <g class="prep-hotspot" data-prep="on" transform="translate(65, 96)">
            <circle cx="30" cy="30" r="30" fill="rgba(255,252,246,0.72)" stroke="#C9B18A" stroke-width="2"/>
            <g transform="translate(4,4) scale(0.52)">${acornInner}</g>
          </g>
          <g class="prep-hotspot" data-prep="under" transform="translate(200, 178)">
            <circle cx="30" cy="30" r="30" fill="rgba(255,252,246,0.72)" stroke="#C9B18A" stroke-width="2"/>
            <g transform="translate(4,4) scale(0.52)">${acornInner}</g>
          </g>
          <g class="prep-hotspot" data-prep="in" transform="translate(351, 118)">
            <circle cx="30" cy="30" r="30" fill="rgba(255,252,246,0.72)" stroke="#C9B18A" stroke-width="2"/>
            <g transform="translate(4,4) scale(0.52)">${acornInner}</g>
          </g>
          <g class="prep-hotspot" data-prep="next_to" transform="translate(120, 192)">
            <circle cx="30" cy="30" r="30" fill="rgba(255,252,246,0.72)" stroke="#C9B18A" stroke-width="2"/>
            <g transform="translate(4,4) scale(0.52)">${acornInner}</g>
          </g>
        </svg>
      `;
      let rightSpot = null;
      scene.querySelectorAll('.prep-hotspot').forEach((spot) => {
        if (spot.dataset.prep === q.answer) rightSpot = spot;
        spot.addEventListener('click', () => {
          if (spot.dataset.prep === q.answer) {
            spot.querySelector('circle').setAttribute('fill', '#E5F1E2');
            spot.querySelector('circle').setAttribute('stroke', '#5C8E60');
            triggerSuccess(scene);
          } else {
            triggerGentleWrong(scene, () => {
              if (rightSpot) {
                rightSpot.querySelector('circle').setAttribute('fill', '#FFF2D0');
                rightSpot.querySelector('circle').setAttribute('stroke', '#C88C1F');
                rightSpot.querySelector('circle').setAttribute('stroke-width', '4.5');
              }
              return null;
            });
          }
        });
      });
      stageEl.appendChild(scene);
      return;
    }

    if (q.mode === 'grid_coding') {
      const layout = document.createElement('div');
      layout.className = 'path-layout';

      const gridEl = document.createElement('div');
      gridEl.className = 'maze-grid';
      gridEl.style.gridTemplateColumns = `repeat(${q.size}, auto)`;

      let foxPos = q.start.slice();
      let queue = [];
      let running = false;

      function isPuddle(r, c) {
        return q.puddles.some((p) => p[0] === r && p[1] === c);
      }

      function renderGrid() {
        gridEl.innerHTML = '';
        for (let r = 0; r < q.size; r++) {
          for (let c = 0; c < q.size; c++) {
            const cell = document.createElement('div');
            cell.className = 'maze-cell';
            const puddle = isPuddle(r, c);
            const isGoal = r === q.goal[0] && c === q.goal[1];
            const isFox = r === foxPos[0] && c === foxPos[1];
            if (puddle) {
              cell.classList.add('puddle');
              cell.innerHTML = MF.SVGs.item('puddle');
            } else if (isFox) {
              cell.innerHTML = MF.SVGs.mascot('fox');
            } else if (isGoal) {
              cell.classList.add('goal');
              cell.innerHTML = MF.SVGs.item('cake');
            }
            gridEl.appendChild(cell);
          }
        }
      }
      renderGrid();
      layout.appendChild(gridEl);

      const controls = document.createElement('div');
      controls.className = 'path-controls';

      const queueEl = document.createElement('div');
      queueEl.className = 'queue-strip';
      const arrowSym = { U: '⬆️', D: '⬇️', L: '⬅️', R: '➡️' };
      const arrowWord = { U: 'Up', D: 'Down', L: 'Left', R: 'Right' };

      function renderQueue(activeIdx) {
        queueEl.innerHTML = '';
        if (!queue.length) {
          queueEl.innerHTML = '<span style="font-size:0.86rem;color:#746051;font-weight:700">Tap arrows to plan!</span>';
          return;
        }
        queue.forEach((dir, idx) => {
          const pill = document.createElement('span');
          pill.className = 'queue-step' + (idx === activeIdx ? ' active-step' : '');
          pill.textContent = arrowSym[dir];
          queueEl.appendChild(pill);
        });
      }
      renderQueue(-1);
      controls.appendChild(queueEl);

      const pad = document.createElement('div');
      pad.className = 'arrow-pad';
      const arrowBtns = {};
      [
        { dir: null },
        { dir: 'U', label: '⬆️' },
        { dir: null },
        { dir: 'L', label: '⬅️' },
        { dir: 'D', label: '⬇️' },
        { dir: 'R', label: '➡️' }
      ].forEach((cfg) => {
        if (!cfg.dir) {
          pad.appendChild(document.createElement('div'));
          return;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'arrow-btn';
        b.textContent = cfg.label;
        b.setAttribute('aria-label', arrowWord[cfg.dir]);
        b.addEventListener('click', () => {
          if (running || resolved || queue.length >= 8) return;
          queue.push(cfg.dir);
          if (MF.Audio) {
            MF.Audio.playTap();
            MF.Audio.speak(arrowWord[cfg.dir]);
          }
          Object.values(arrowBtns).forEach((ab) => ab.classList.remove('hint-glow'));
          renderQueue(-1);
        });
        arrowBtns[cfg.dir] = b;
        pad.appendChild(b);
      });
      controls.appendChild(pad);

      const actionRow = document.createElement('div');
      actionRow.style.display = 'flex';
      actionRow.style.gap = '10px';

      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'play-cta-btn compact-cta';
      goBtn.style.minWidth = '130px';
      goBtn.textContent = '▶ Go!';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'secondary-pill-btn small-pill';
      clearBtn.textContent = '↺ Clear';
      clearBtn.addEventListener('click', () => {
        if (running || resolved) return;
        queue = [];
        foxPos = q.start.slice();
        renderGrid();
        renderQueue(-1);
      });

      goBtn.addEventListener('click', () => {
        if (running || resolved || !queue.length) return;
        running = true;
        foxPos = q.start.slice();
        renderGrid();
        let step = 0;

        function nextStep() {
          if (step >= queue.length) {
            running = false;
            if (foxPos[0] === q.goal[0] && foxPos[1] === q.goal[1]) {
              triggerSuccess(gridEl);
            } else {
              foxPos = q.start.slice();
              renderGrid();
              renderQueue(-1);
              triggerGentleWrong(
                gridEl,
                () => {
                  const firstNeeded = q.answer[0];
                  return arrowBtns[firstNeeded];
                },
                'Almost there! Try adding or changing an arrow!'
              );
            }
            return;
          }
          const dir = queue[step];
          renderQueue(step);
          const nr = foxPos[0] + (dir === 'U' ? -1 : dir === 'D' ? 1 : 0);
          const nc = foxPos[1] + (dir === 'L' ? -1 : dir === 'R' ? 1 : 0);
          if (nr < 0 || nr >= q.size || nc < 0 || nc >= q.size || isPuddle(nr, nc)) {
            running = false;
            foxPos = q.start.slice();
            queue = [];
            renderGrid();
            renderQueue(-1);
            triggerGentleWrong(
              gridEl,
              () => arrowBtns[q.answer[0]],
              'Splash! Fox stepped in a puddle! Let\'s try another way!'
            );
            return;
          }
          foxPos = [nr, nc];
          renderGrid();
          if (MF.Audio) {
            MF.Audio.playCount(step + 1);
            MF.Audio.speak(arrowWord[dir]);
          }
          step += 1;
          setTimeout(nextStep, 520);
        }
        nextStep();
      });

      actionRow.appendChild(goBtn);
      actionRow.appendChild(clearBtn);
      controls.appendChild(actionRow);
      layout.appendChild(controls);
      stageEl.appendChild(layout);
      return;
    }

    if (q.mode === 'clue_hunt') {
      const cluesEl = document.createElement('div');
      cluesEl.className = 'clue-list';
      q.clues.forEach((cl) => {
        const pill = document.createElement('div');
        pill.className = 'clue-pill';
        pill.textContent = '🔎 ' + cl;
        cluesEl.appendChild(pill);
      });
      stageEl.appendChild(cluesEl);

      const grid = document.createElement('div');
      grid.className = 'choice-grid';
      let rightBtn = null;
      q.baskets.forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-card';
        btn.style.minWidth = '136px';
        btn.innerHTML = `<div style="width:76px;height:76px">${MF.SVGs.item('basket', { color: b.color, pattern: b.pattern })}</div><span style="font-size:0.86rem;font-weight:800">${b.label}</span>`;
        if (b.id === q.answer) rightBtn = btn;
        btn.addEventListener('click', () => {
          if (resolved) return;
          if (b.id === q.answer) {
            btn.innerHTML = `<div style="width:82px;height:82px">${MF.SVGs.mascot('owl')}</div><span style="font-size:0.9rem">Owl!</span>`;
            triggerSuccess(btn);
          } else {
            btn.classList.add('eliminated');
            triggerGentleWrong(btn, () => rightBtn, 'Not in that basket! Check the clues!');
          }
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
