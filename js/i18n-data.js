/* ==========================================================================
   Core Curriculum Data, Montessori Phonics Renderer, Vocab & HK Co-Play Guide
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

  const NUMBER_WORDS = [
    '', 'one', 'two', 'three', 'four', 'five',
    'six', 'seven', 'eight', 'nine', 'ten'
  ];

  const GAMES_META = [
    {
      id: 'berry',
      mascot: 'bear',
      titleEn: "Bear's Berry Basket",
      titleZh: '小熊摘果籃',
      skillEn: 'Number Sense',
      skillZh: '數感與點數',
      accentBg: '#FCE6E2',
      ageDesc: {
        3: 'Count 1–5 berries with Bear',
        4: 'Count 1–10 & stepping stones',
        5: 'Ten-frame & smallest to biggest'
      },
      parentHint: {
        3: '鼓勵小朋友逐粒手指點數，一邊數一邊跟讀 one, two, three！',
        4: '玩踏腳石缺數時，可以由前一個數字開始順數落去搵答案。',
        5: '十格盤（Ten-frame）上排有 5 格，試吓引導孩子唔逐粒數，一眼睇出「5 加幾」。'
      },
      coplayHk: {
        title: '港鐵數站牌・超市水果點數',
        activity: '搭港鐵或巴士時一齊數剩低幾個站，或者喺街市／超市買生果時請小朋友數 4 個蘋果、7 粒提子入袋；5 歲可以練習「5 個再加 3 個一共幾多個」。',
        phrase: '"Let\'s count together! One, two, three... How many apples altogether?"'
      }
    },
    {
      id: 'pattern',
      mascot: 'squirrel',
      titleEn: "Squirrel's Pattern Garland",
      titleZh: '松鼠派對彩旗',
      skillEn: 'Patterns',
      skillZh: '規律與序列',
      accentBg: '#FFF2D0',
      ageDesc: {
        3: 'ABAB party garlands',
        4: 'AAB & ABB color-shape patterns',
        5: 'ABC, AABB & size sequences'
      },
      parentHint: {
        3: '用拍手或節奏感讀出規律：「Apple, star, apple, star... what comes next?」',
        4: '先同小朋友搵出「邊一組係重複緊」，再推斷最後一格。',
        5: '除咗睇顏色同形狀，亦要留意「細、中、大」嘅遞增排列！'
      },
      coplayHk: {
        title: '茶餐廳餐具接龍・積木拍手規律',
        activity: '等上菜時用湯匙、筷子或杯墊排「匙—筷—匙—筷」（ABAB）或者「匙—匙—杯」（AAB），請小朋友接住排落去；行公園亦可以按花盆大小講 small, medium, big。',
        phrase: '"Spoon, cup, spoon, cup... What comes next in our pattern?"'
      }
    },
    {
      id: 'sort',
      mascot: 'owl',
      titleEn: "Owl's Magic Sorting Tree",
      titleZh: '貓頭鷹魔法分類樹',
      skillEn: 'Sorting Logic',
      skillZh: '分類與集合邏輯',
      accentBg: '#E3F2F7',
      ageDesc: {
        3: 'Sort by colour or shape & odd-one-out',
        4: 'Size sorting & NOT exclusion',
        5: 'Double-attribute AND / NOT logic'
      },
      parentHint: {
        3: '問小朋友「點解呢個唔同？」讓孩子試講顏色或形狀（例如 red / circle）。',
        4: '遇到 NOT（唔係）題目時，先排除唔符合嘅選項。',
        5: '雙重條件要同時睇齊兩個徽章（例如「大」而且「藍色」，或者「圓形」但「唔係紅色」）。'
      },
      coplayHk: {
        title: '摺衫雙重屬性分類大作戰',
        activity: '屋企摺衫或執玩具時變身小幫手：3 歲按顏色分類；5 歲挑戰雙重條件——「幫我搵一件藍色而且係長袖嘅衫」或者「係積木但唔係黃色」。',
        phrase: '"Can you find something big AND blue? Remember: NOT red!"'
      }
    },
    {
      id: 'balance',
      mascot: 'bunny',
      titleEn: "Bunny's Balance Picnic",
      titleZh: '小兔天平野餐',
      skillEn: 'Space & Compare',
      skillZh: '形狀空間與比較',
      accentBg: '#E5F1E2',
      ageDesc: {
        3: '5 basic shapes & big/small match',
        4: 'Tilting scale: more, heavier, longer',
        5: 'Shape puzzles & A > B > C logic'
      },
      parentHint: {
        3: '周圍搵搵屋企有咩似圓形（circle）、三角形（triangle）或星形（star）。',
        4: '留意木天平向下沉嘅一邊代表較重（heavier）或較多（more）。',
        5: '遞移推理題先睇兩個小天平：邊個贏過兩次就最重（heaviest）！'
      },
      coplayHk: {
        title: '屋企手掌天平・切生果比長短',
        activity: '雙手一隻托蘋果、一隻托車厘茄，模擬天平上下傾側學 heavier / lighter；下午茶將青瓜條或麵包切成長短條比 longer / shorter；用七巧板或紙片拼小屋。',
        phrase: '"Which hand goes down? The apple is heavier! Which ribbon is longer?"'
      }
    },
    {
      id: 'cookie',
      mascot: 'bear',
      titleEn: 'Picnic Cookie Math',
      titleZh: '野餐餅乾加減樂',
      skillEn: 'Early Math',
      skillZh: '分解合成與加減',
      accentBg: '#F9EBD9',
      ageDesc: {
        3: 'Share cookies fairly 1-to-1',
        4: 'Add & take away within 5',
        5: 'Make 5 / 10 bonds & story math'
      },
      parentHint: {
        3: '輪流分俾小熊同小兔：「One for Bear, one for Bunny」，建立一對一公平分配概念。',
        4: '留意餅乾「飛入嚟（add / more）」定係「被食咗（take away / left）」。',
        5: '湊十（Make 10）係心算基石，可以數吓十格盤入面仲差幾多格先填滿。'
      },
      coplayHk: {
        title: '茶點公平分餅乾・手指湊十遊戲',
        activity: '分藍莓、餅乾或提子乾時輪流分俾家人，檢查每人係咪一樣多（equal）；5 歲可以玩「伸手指湊十」——家長伸 6 隻手指，小朋友即刻伸 4 隻大叫 "Six and four make ten!"。',
        phrase: '"One for you, one for me! We have 6 cookies—how many more to make ten?"'
      }
    },
    {
      id: 'path',
      mascot: 'fox',
      titleEn: "Fox's Path & Clue Hunt",
      titleZh: '小狐狸迷宮與偵探',
      skillEn: 'Path & Clues',
      skillZh: '方位路徑與推理',
      accentBg: '#FBE8D6',
      ageDesc: {
        3: 'Find on, under, in & next to',
        4: '3×3 arrow path coding to cake',
        5: '4×4 coding & 2–3 clue deduction'
      },
      parentHint: {
        3: '用公仔同紙杯即場示範 on（上面）、under（下面）、in（入面）、next to（隔離）。',
        4: '按箭頭排隊後再撳 Go!，如果踩中水窪唔緊要，一齊搵吓邊一步要改（除錯思維）。',
        5: '偵探題可以逐條線索點擊「排除」唔可能嘅籃子，最後淨低嗰個就係貓頭鷹！'
      },
      coplayHk: {
        title: '客廳機械人指令・公園藏寶偵探',
        activity: '輪流扮小機械人，由小朋友發號施令 "Forward, stop, turn left!" 行去拎咕𠱸；或者將公仔藏起，俾兩條英文線索（如 "Not under the sofa, next to the red book"）搵出嚟。',
        phrase: '"Step up, step right! Look—is Teddy under the chair or on the table?"'
      }
    }
  ];

  const VOCAB_LIST = [
    // Numbers
    { word: 'one', zh: '一', cat: 'Numbers', phonics: 'O, o, one!', example: 'One red berry.' },
    { word: 'two', zh: '二', cat: 'Numbers', phonics: 'T, t, two!', example: 'Two sweet apples.' },
    { word: 'three', zh: '三', cat: 'Numbers', phonics: 'Th, th, three!', example: 'Three yellow stars.' },
    { word: 'four', zh: '四', cat: 'Numbers', phonics: 'F, f, four!', example: 'Four cookies on the plate.' },
    { word: 'five', zh: '五', cat: 'Numbers', phonics: 'F, f, five!', example: 'Five acorns make a set.' },
    { word: 'six', zh: '六', cat: 'Numbers', phonics: 'S, s, six!', example: 'Six blueberries in the basket.' },
    { word: 'seven', zh: '七', cat: 'Numbers', phonics: 'S, s, seven!', example: 'Seven stepping stones.' },
    { word: 'eight', zh: '八', cat: 'Numbers', phonics: 'E, e, eight!', example: 'Eight forest leaves.' },
    { word: 'nine', zh: '九', cat: 'Numbers', phonics: 'N, n, nine!', example: 'Nine party flags.' },
    { word: 'ten', zh: '十', cat: 'Numbers', phonics: 'T, t, ten!', example: 'Ten fills the ten-frame!' },
    // Colors & Shapes
    { word: 'red', zh: '紅色', cat: 'Colors', phonics: 'R, r, red!', example: 'A red strawberry.' },
    { word: 'blue', zh: '藍色', cat: 'Colors', phonics: 'B, b, blue!', example: 'A blue blueberry.' },
    { word: 'yellow', zh: '黃色', cat: 'Colors', phonics: 'Y, y, yellow!', example: 'A yellow star.' },
    { word: 'green', zh: '綠色', cat: 'Colors', phonics: 'G, g, green!', example: 'A green leaf.' },
    { word: 'circle', zh: '圓形', cat: 'Shapes', phonics: 'C, c, circle!', example: 'A round circle.' },
    { word: 'square', zh: '正方形', cat: 'Shapes', phonics: 'S, s, square!', example: 'Four equal sides make a square.' },
    { word: 'triangle', zh: '三角形', cat: 'Shapes', phonics: 'T, t, triangle!', example: 'Three corners on a triangle.' },
    { word: 'star', zh: '星形', cat: 'Shapes', phonics: 'S, s, star!', example: 'A shiny golden star.' },
    { word: 'heart', zh: '心形', cat: 'Shapes', phonics: 'H, h, heart!', example: 'A warm pink heart.' },
    // Logic & Comparison
    { word: 'big', zh: '大', cat: 'Compare', phonics: 'B, b, big!', example: 'A big pumpkin.' },
    { word: 'small', zh: '小', cat: 'Compare', phonics: 'S, s, small!', example: 'A small berry.' },
    { word: 'more', zh: '更多', cat: 'Compare', phonics: 'M, m, more!', example: 'Which basket has more?' },
    { word: 'less', zh: '更少', cat: 'Compare', phonics: 'L, l, less!', example: 'This side has less.' },
    { word: 'equal', zh: '相等', cat: 'Compare', phonics: 'E, e, equal!', example: 'Both plates are equal!' },
    { word: 'heavier', zh: '更重', cat: 'Compare', phonics: 'H, h, heavier!', example: 'The pumpkin is heavier.' },
    { word: 'longer', zh: '更長', cat: 'Compare', phonics: 'L, l, longer!', example: 'The green ribbon is longer.' },
    { word: 'pattern', zh: '規律', cat: 'Logic', phonics: 'P, p, pattern!', example: 'What comes next in the pattern?' },
    { word: 'next', zh: '下一個', cat: 'Logic', phonics: 'N, n, next!', example: 'Choose what comes next!' },
    { word: 'share', zh: '分享', cat: 'Math', phonics: 'Sh, sh, share!', example: 'Share the cookies fairly!' },
    { word: 'add', zh: '加', cat: 'Math', phonics: 'A, a, add!', example: 'Add two more cookies.' },
    { word: 'left', zh: '剩下', cat: 'Math', phonics: 'L, l, left!', example: 'How many are left?' },
    // Spatial & Direction
    { word: 'on', zh: '在…上面', cat: 'Space', phonics: 'O, o, on!', example: 'On the log.' },
    { word: 'under', zh: '在…下面', cat: 'Space', phonics: 'U, u, under!', example: 'Under the mushroom.' },
    { word: 'in', zh: '在…裡面', cat: 'Space', phonics: 'I, i, in!', example: 'In the basket.' },
    { word: 'up', zh: '向上', cat: 'Space', phonics: 'U, u, up!', example: 'Hop up one step!' },
    { word: 'down', zh: '向下', cat: 'Space', phonics: 'D, d, down!', example: 'Hop down one step!' },
    { word: 'right', zh: '向右', cat: 'Space', phonics: 'R, r, right!', example: 'Go right to the cake!' }
  ];

  const STICKER_CATALOG = {
    main: [
      { id: 'berry_3', game: 'berry', age: 3, name: 'Berry Sprout', svgKey: 'stk_berry_3' },
      { id: 'berry_4', game: 'berry', age: 4, name: 'Berry Basket', svgKey: 'stk_berry_4' },
      { id: 'berry_5', game: 'berry', age: 5, name: 'Ten-Frame Bear', svgKey: 'stk_berry_5' },
      { id: 'pattern_3', game: 'pattern', age: 3, name: 'Party Flag', svgKey: 'stk_pattern_3' },
      { id: 'pattern_4', game: 'pattern', age: 4, name: 'Squirrel Garland', svgKey: 'stk_pattern_4' },
      { id: 'pattern_5', game: 'pattern', age: 5, name: 'Rainbow Crown', svgKey: 'stk_pattern_5' },
      { id: 'sort_3', game: 'sort', age: 3, name: 'Owl Feather', svgKey: 'stk_sort_3' },
      { id: 'sort_4', game: 'sort', age: 4, name: 'Magic Tree', svgKey: 'stk_sort_4' },
      { id: 'sort_5', game: 'sort', age: 5, name: 'Logic Owl', svgKey: 'stk_sort_5' },
      { id: 'balance_3', game: 'balance', age: 3, name: 'Shape Bunny', svgKey: 'stk_balance_3' },
      { id: 'balance_4', game: 'balance', age: 4, name: 'Picnic Scale', svgKey: 'stk_balance_4' },
      { id: 'balance_5', game: 'balance', age: 5, name: 'Puzzle House', svgKey: 'stk_balance_5' },
      { id: 'cookie_3', game: 'cookie', age: 3, name: 'Sweet Cookie', svgKey: 'stk_cookie_3' },
      { id: 'cookie_4', game: 'cookie', age: 4, name: 'Picnic Plate', svgKey: 'stk_cookie_4' },
      { id: 'cookie_5', game: 'cookie', age: 5, name: 'Master Baker', svgKey: 'stk_cookie_5' },
      { id: 'path_3', game: 'path', age: 3, name: 'Fox Paw', svgKey: 'stk_path_3' },
      { id: 'path_4', game: 'path', age: 4, name: 'Party Cake', svgKey: 'stk_path_4' },
      { id: 'path_5', game: 'path', age: 5, name: 'Detective Fox', svgKey: 'stk_path_5' }
    ],
    milestone: [
      { id: 'ms_first', name: 'First Adventure', desc: '完成第一個森林回合', svgKey: 'stk_ms_first' },
      { id: 'ms_six', name: 'Forest Explorer', desc: '收集 6 枚派對貼紙', svgKey: 'stk_ms_six' },
      { id: 'ms_all_ages', name: 'Super Sprout-Oak', desc: '體驗全部 3 個年齡階梯', svgKey: 'stk_ms_all_ages' }
    ],
    decor: [
      { id: 'dec_daisy', name: 'Daisy', svgKey: 'dec_daisy' },
      { id: 'dec_mushroom', name: 'Mushroom', svgKey: 'dec_mushroom' },
      { id: 'dec_ladybug', name: 'Ladybug', svgKey: 'dec_ladybug' },
      { id: 'dec_acorn', name: 'Golden Acorn', svgKey: 'dec_acorn' },
      { id: 'dec_star', name: 'Sparkle Star', svgKey: 'dec_star' },
      { id: 'dec_snail', name: 'Happy Snail', svgKey: 'dec_snail' },
      { id: 'dec_dandelion', name: 'Dandelion', svgKey: 'dec_dandelion' },
      { id: 'dec_berries', name: 'Berry Sprig', svgKey: 'dec_berries' },
      { id: 'dec_clover', name: 'Lucky Clover', svgKey: 'dec_clover' },
      { id: 'dec_butterfly', name: 'Butterfly', svgKey: 'dec_butterfly' },
      { id: 'dec_pinecone', name: 'Pinecone', svgKey: 'dec_pinecone' },
      { id: 'dec_firefly', name: 'Firefly', svgKey: 'dec_firefly' }
    ]
  };

  const PARENT_COPLAY_PHRASES = [
    { scene: '鼓勵開口數數', en: 'Let\'s count slowly together: one, two, three!', zh: '我們一起慢慢數：一、二、三！' },
    { scene: '溫柔面對答錯', en: 'Good try! Let\'s look closely and try again.', zh: '試得好！我們再細心望一望，再試一次。' },
    { scene: '引導規律推理', en: 'Say it like a song! What comes next?', zh: '像唱歌一樣讀出來！下一個是什麼？' },
    { scene: '雙重屬性分類', en: 'Check both clues: is it big? And is it blue?', zh: '檢查兩個提示：它大不大？是不是藍色？' },
    { scene: '天平比較多少', en: 'Which side goes down? That side is heavier!', zh: '哪一邊向下沉？那一邊比較重！' },
    { scene: '分解合成湊十', en: 'We have six. How many more to make ten?', zh: '我們有六個，還要多少個才湊成十？' },
    { scene: '方位與路徑除錯', en: 'Oops, a puddle! Let\'s change one arrow.', zh: '哎呀有水窪！我們改一下其中一個箭頭吧。' },
    { scene: '完成回合讚美', en: 'You worked so carefully! I am proud of you!', zh: '你觀察得好細心，我為你感到驕傲！' }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Pure classifier for Montessori red-vowel / blue-consonant phonics coloring.
   * Returns array of { ch, kind: 'vowel' | 'consonant' | 'other', isFirstLetter }
   */
  function classifyPhonicsLetters(word) {
    const chars = Array.from(String(word || ''));
    let seenLetter = false;
    return chars.map((ch) => {
      const lower = ch.toLowerCase();
      const isAlpha = lower >= 'a' && lower <= 'z';
      if (!isAlpha) {
        return { ch, kind: 'other', isFirstLetter: false };
      }
      const isFirstLetter = !seenLetter;
      seenLetter = true;
      return {
        ch,
        kind: VOWELS.has(lower) ? 'vowel' : 'consonant',
        isFirstLetter
      };
    });
  }

  /**
   * Renders an English word using synchronized Montessori red-vowel / blue-consonant styling.
   * Used across in-game word badges, parent vocab library, and A4 flashcards.
   */
  function renderPhonicsWord(word, opts) {
    const options = Object.assign({ usePhonicsColors: true, emphasizeFirst: true }, opts);
    const tokens = classifyPhonicsLetters(word);
    const inner = tokens
      .map((t) => {
        const safe = escapeHtml(t.ch);
        if (t.kind === 'other') return safe;
        if (!options.usePhonicsColors) {
          return `<span class="ph-plain${options.emphasizeFirst && t.isFirstLetter ? ' ph-first' : ''}">${safe}</span>`;
        }
        const cls = t.kind === 'vowel' ? 'ph-v' : 'ph-c';
        const firstCls = options.emphasizeFirst && t.isFirstLetter ? ' ph-first' : '';
        return `<span class="${cls}${firstCls}">${safe}</span>`;
      })
      .join('');
    return `<span class="ph-word">${inner}</span>`;
  }

  function findVocabEntry(word) {
    const target = String(word || '').trim().toLowerCase();
    return VOCAB_LIST.find((v) => v.word.toLowerCase() === target) || null;
  }

  function getPhonicsSpeechCue(word) {
    const entry = findVocabEntry(word);
    if (entry && entry.phonics) return entry.phonics;
    const clean = String(word || '').trim();
    if (!clean) return '';
    const first = clean[0].toUpperCase();
    return `${first}, ${first.toLowerCase()}, ${clean}!`;
  }

  function getGameMeta(gameId) {
    return GAMES_META.find((g) => g.id === gameId) || GAMES_META[0];
  }

  function getStickerById(id) {
    return (
      STICKER_CATALOG.main.find((s) => s.id === id) ||
      STICKER_CATALOG.milestone.find((s) => s.id === id) ||
      STICKER_CATALOG.decor.find((s) => s.id === id) ||
      null
    );
  }

  MF.Data = {
    NUMBER_WORDS,
    GAMES_META,
    VOCAB_LIST,
    STICKER_CATALOG,
    PARENT_COPLAY_PHRASES,
    escapeHtml,
    classifyPhonicsLetters,
    renderPhonicsWord,
    findVocabEntry,
    getPhonicsSpeechCue,
    getGameMeta,
    getStickerById
  };
})(typeof window !== 'undefined' ? window : globalThis);
