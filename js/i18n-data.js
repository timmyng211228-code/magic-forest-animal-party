/* ==========================================================================
   Magic Forest Phonics Party — Pure Phonics Curriculum Data
   - SATPIN synthetic phonics progression (Groups 1–4: a–z, Group 5: Digraphs)
   - Complete A–Z reference order for Parent Phoneme Wall
   - Montessori Red-Vowel / Blue-Consonant + Digraph underline + Tricky ❤️ words
   - Zero math/logic content — 100% early English phonological awareness & decoding
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
  const DIGRAPHS = ['sh', 'ch', 'th', 'ee', 'oo', 'ck'];

  // SATPIN synthetic phonics progression (Jolly Phonics / Read Write Inc. aligned)
  const PHONICS_SOUNDS = [
    // Group 1 — SATPIN (Age 3 core starter set)
    { grapheme: 's', upper: 'S', group: 1, ipa: '/s/', ttsSound: 'sss', keyword: 'sun', svgKey: 'sun', isVowel: false, isDigraph: false, tipZh: '像小蛇吐氣 sss，唔好加尾音 suh' },
    { grapheme: 'a', upper: 'A', group: 1, ipa: '/æ/', ttsSound: 'ah', keyword: 'ant', svgKey: 'ant', isVowel: true, isDigraph: false, tipZh: '口型張開短促發 /æ/（如 ant、apple）' },
    { grapheme: 't', upper: 'T', group: 1, ipa: '/t/', ttsSound: 'tuh', keyword: 'tap', svgKey: 'tap', isVowel: false, isDigraph: false, tipZh: '舌尖輕彈上齒齦，清音短促 /t/' },
    { grapheme: 'p', upper: 'P', group: 1, ipa: '/p/', ttsSound: 'puh', keyword: 'pig', svgKey: 'pig', isVowel: false, isDigraph: false, tipZh: '雙唇輕爆氣，像吹熄蠟燭 /p/' },
    { grapheme: 'i', upper: 'I', group: 1, ipa: '/ɪ/', ttsSound: 'ih', keyword: 'igloo', svgKey: 'igloo', isVowel: true, isDigraph: false, tipZh: '短促微微笑發 /ɪ/（如 pig、igloo）' },
    { grapheme: 'n', upper: 'N', group: 1, ipa: '/n/', ttsSound: 'nnn', keyword: 'net', svgKey: 'net', isVowel: false, isDigraph: false, tipZh: '鼻腔共鳴 nnn，像小飛機飛過' },

    // Group 2 — C K E H R M D (Age 3 extended + Age 4)
    { grapheme: 'c', upper: 'C', group: 2, ipa: '/k/', ttsSound: 'kuh', keyword: 'cat', svgKey: 'cat', isVowel: false, isDigraph: false, tipZh: '短促清音 /k/，像響板輕敲' },
    { grapheme: 'k', upper: 'K', group: 2, ipa: '/k/', ttsSound: 'kuh', keyword: 'kite', svgKey: 'kite', isVowel: false, isDigraph: false, tipZh: '與 c 相同發清音 /k/（如 kite）' },
    { grapheme: 'e', upper: 'E', group: 2, ipa: '/e/', ttsSound: 'eh', keyword: 'egg', svgKey: 'egg', isVowel: true, isDigraph: false, tipZh: '短母音 /e/（如 egg、bed、hen）' },
    { grapheme: 'h', upper: 'H', group: 2, ipa: '/h/', ttsSound: 'huh', keyword: 'hat', svgKey: 'hat', isVowel: false, isDigraph: false, tipZh: '輕輕呵氣到掌心 /h/（如 hat）' },
    { grapheme: 'r', upper: 'R', group: 2, ipa: '/r/', ttsSound: 'rrr', keyword: 'rug', svgKey: 'rug', isVowel: false, isDigraph: false, tipZh: '舌尖微微捲起唔觸碰上顎 rrr' },
    { grapheme: 'm', upper: 'M', group: 2, ipa: '/m/', ttsSound: 'mmm', keyword: 'mop', svgKey: 'mop', isVowel: false, isDigraph: false, tipZh: '雙唇緊閉哼出 mmm（好味！）' },
    { grapheme: 'd', upper: 'D', group: 2, ipa: '/d/', ttsSound: 'duh', keyword: 'dog', svgKey: 'dog', isVowel: false, isDigraph: false, tipZh: '像打小鼓輕快發 /d/（如 dog）' },

    // Group 3 — G O U L F B (Age 4 full alphabet)
    { grapheme: 'g', upper: 'G', group: 3, ipa: '/ɡ/', ttsSound: 'guh', keyword: 'goat', svgKey: 'frog', isVowel: false, isDigraph: false, tipZh: '喉嚨輕震發 /ɡ/（留意單層手寫 g 字形）' },
    { grapheme: 'o', upper: 'O', group: 3, ipa: '/ɒ/', ttsSound: 'aw', keyword: 'octopus', svgKey: 'octopus', isVowel: true, isDigraph: false, tipZh: '英式圓口短音 /ɒ/（如 dog、pot）' },
    { grapheme: 'u', upper: 'U', group: 3, ipa: '/ʌ/', ttsSound: 'uh', keyword: 'umbrella', svgKey: 'umbrella', isVowel: true, isDigraph: false, tipZh: '放鬆短促發 /ʌ/（如 sun、bus、cup）' },
    { grapheme: 'l', upper: 'L', group: 3, ipa: '/l/', ttsSound: 'lll', keyword: 'log', svgKey: 'log', isVowel: false, isDigraph: false, tipZh: '舌尖頂住上齒齦後方 lll（如 log、leaf）' },
    { grapheme: 'f', upper: 'F', group: 3, ipa: '/f/', ttsSound: 'fff', keyword: 'fan', svgKey: 'fan', isVowel: false, isDigraph: false, tipZh: '上排門牙輕貼下唇吹氣 fff' },
    { grapheme: 'b', upper: 'B', group: 3, ipa: '/b/', ttsSound: 'buh', keyword: 'bus', svgKey: 'bus', isVowel: false, isDigraph: false, tipZh: '雙唇輕彈發濁音 /b/（如 bus、bed）' },

    // Group 4 — J Z W V Y X Q (Age 4 completion)
    { grapheme: 'j', upper: 'J', group: 4, ipa: '/dʒ/', ttsSound: 'juh', keyword: 'jet', svgKey: 'jet', isVowel: false, isDigraph: false, tipZh: '嘴唇微圓發 /dʒ/（如 jet、jug）' },
    { grapheme: 'z', upper: 'Z', group: 4, ipa: '/z/', ttsSound: 'zzz', keyword: 'zip', svgKey: 'zip', isVowel: false, isDigraph: false, tipZh: '像小蜜蜂嗡嗡聲 zzz' },
    { grapheme: 'w', upper: 'W', group: 4, ipa: '/w/', ttsSound: 'wuh', keyword: 'wig', svgKey: 'wig', isVowel: false, isDigraph: false, tipZh: '嘟嘴吹風發 /w/（如 wig）' },
    { grapheme: 'v', upper: 'V', group: 4, ipa: '/v/', ttsSound: 'vvv', keyword: 'van', svgKey: 'van', isVowel: false, isDigraph: false, tipZh: '上牙輕貼下唇並震動聲帶 vvv' },
    { grapheme: 'y', upper: 'Y', group: 4, ipa: '/j/', ttsSound: 'yuh', keyword: 'yak', svgKey: 'yak', isVowel: false, isDigraph: false, tipZh: '像講 yes 開頭嘅 /j/' },
    { grapheme: 'x', upper: 'X', group: 4, ipa: '/ks/', ttsSound: 'ks', keyword: 'box', svgKey: 'box', isVowel: false, isDigraph: false, tipZh: '常見於字尾，發 /ks/（如 box、fox）' },
    { grapheme: 'q', upper: 'Q', group: 4, ipa: '/kw/', ttsSound: 'kwuh', keyword: 'queen', svgKey: 'queen', isVowel: false, isDigraph: false, tipZh: '常與 u 結伴發 /kw/（如 queen）' },

    // Group 5 — Core Digraphs (Age 5 Oak)
    { grapheme: 'sh', upper: 'SH', group: 5, ipa: '/ʃ/', ttsSound: 'shhh', keyword: 'ship', svgKey: 'ship', isVowel: false, isDigraph: true, tipZh: '兩字母合一音：食指放嘴前「噓」shhh' },
    { grapheme: 'ch', upper: 'CH', group: 5, ipa: '/tʃ/', ttsSound: 'chuh', keyword: 'chick', svgKey: 'chick', isVowel: false, isDigraph: true, tipZh: '像小火車開動 ch-ch-ch（如 chick）' },
    { grapheme: 'th', upper: 'TH', group: 5, ipa: '/θ/', ttsSound: 'thhh', keyword: 'thumb', svgKey: 'thumb', isVowel: false, isDigraph: true, tipZh: '舌尖輕放上下牙之間輕吹氣（如 thumb）' },
    { grapheme: 'ee', upper: 'EE', group: 5, ipa: '/iː/', ttsSound: 'eee', keyword: 'bee', svgKey: 'bee', isVowel: true, isDigraph: true, tipZh: '兩個 e 拖長微笑發 /iː/（如 bee、tree）' },
    { grapheme: 'oo', upper: 'OO', group: 5, ipa: '/uː/', ttsSound: 'ooo', keyword: 'moon', svgKey: 'moon', isVowel: true, isDigraph: true, tipZh: '嘟圓嘴長音 /uː/（如 moon）' },
    { grapheme: 'ck', upper: 'CK', group: 5, ipa: '/k/', ttsSound: 'kuh', keyword: 'duck', svgKey: 'duck', isVowel: false, isDigraph: true, tipZh: '常出現於短母音字尾，合一發 /k/（如 duck、sock）' }
  ];

  // Decodable CVC & Digraph Word Bank (every svgKey exists in svgs.js!)
  const CVC_WORDS = [
    // -at family
    { word: 'cat', phonemes: ['c', 'a', 't'], vowel: 'a', family: 'at', svgKey: 'cat', zh: '小貓', ageMin: 3 },
    { word: 'hat', phonemes: ['h', 'a', 't'], vowel: 'a', family: 'at', svgKey: 'hat', zh: '帽子', ageMin: 3 },
    { word: 'bat', phonemes: ['b', 'a', 't'], vowel: 'a', family: 'at', svgKey: 'bat', zh: '蝙蝠', ageMin: 3 },
    // -an family
    { word: 'fan', phonemes: ['f', 'a', 'n'], vowel: 'a', family: 'an', svgKey: 'fan', zh: '風扇', ageMin: 4 },
    { word: 'pan', phonemes: ['p', 'a', 'n'], vowel: 'a', family: 'an', svgKey: 'pan', zh: '平底鍋', ageMin: 4 },
    { word: 'van', phonemes: ['v', 'a', 'n'], vowel: 'a', family: 'an', svgKey: 'van', zh: '客貨車', ageMin: 4 },
    // -ap / -in
    { word: 'tap', phonemes: ['t', 'a', 'p'], vowel: 'a', family: 'ap', svgKey: 'tap', zh: '水龍頭', ageMin: 3 },
    { word: 'pin', phonemes: ['p', 'i', 'n'], vowel: 'i', family: 'in', svgKey: 'pin', zh: '大頭針', ageMin: 3 },
    // -ig family
    { word: 'pig', phonemes: ['p', 'i', 'g'], vowel: 'i', family: 'ig', svgKey: 'pig', zh: '小豬', ageMin: 3 },
    { word: 'wig', phonemes: ['w', 'i', 'g'], vowel: 'i', family: 'ig', svgKey: 'wig', zh: '假髮', ageMin: 4 },
    { word: 'zip', phonemes: ['z', 'i', 'p'], vowel: 'i', family: 'ip', svgKey: 'zip', zh: '拉鏈', ageMin: 4 },
    // -og / -ox / -op / -ot families
    { word: 'dog', phonemes: ['d', 'o', 'g'], vowel: 'o', family: 'og', svgKey: 'dog', zh: '小狗', ageMin: 3 },
    { word: 'log', phonemes: ['l', 'o', 'g'], vowel: 'o', family: 'og', svgKey: 'log', zh: '木頭', ageMin: 3 },
    { word: 'fox', phonemes: ['f', 'o', 'x'], vowel: 'o', family: 'ox', svgKey: 'fox', zh: '小狐狸', ageMin: 3 },
    { word: 'box', phonemes: ['b', 'o', 'x'], vowel: 'o', family: 'ox', svgKey: 'box', zh: '盒子', ageMin: 3 },
    { word: 'mop', phonemes: ['m', 'o', 'p'], vowel: 'o', family: 'op', svgKey: 'mop', zh: '拖把', ageMin: 4 },
    { word: 'top', phonemes: ['t', 'o', 'p'], vowel: 'o', family: 'op', svgKey: 'top', zh: '陀螺', ageMin: 4 },
    { word: 'pot', phonemes: ['p', 'o', 't'], vowel: 'o', family: 'ot', svgKey: 'pot', zh: '湯鍋', ageMin: 4 },
    // -un / -ug / -us / -up families
    { word: 'sun', phonemes: ['s', 'u', 'n'], vowel: 'u', family: 'un', svgKey: 'sun', zh: '太陽', ageMin: 3 },
    { word: 'bun', phonemes: ['b', 'u', 'n'], vowel: 'u', family: 'un', svgKey: 'bun', zh: '小麵包', ageMin: 3 },
    { word: 'bug', phonemes: ['b', 'u', 'g'], vowel: 'u', family: 'ug', svgKey: 'bug', zh: '瓢蟲', ageMin: 3 },
    { word: 'rug', phonemes: ['r', 'u', 'g'], vowel: 'u', family: 'ug', svgKey: 'rug', zh: '地毯', ageMin: 4 },
    { word: 'bus', phonemes: ['b', 'u', 's'], vowel: 'u', family: 'us', svgKey: 'bus', zh: '巴士', ageMin: 3 },
    { word: 'cup', phonemes: ['c', 'u', 'p'], vowel: 'u', family: 'up', svgKey: 'cup', zh: '水杯', ageMin: 3 },
    // -ed / -en / -et families
    { word: 'bed', phonemes: ['b', 'e', 'd'], vowel: 'e', family: 'ed', svgKey: 'bed', zh: '小床', ageMin: 4 },
    { word: 'hen', phonemes: ['h', 'e', 'n'], vowel: 'e', family: 'en', svgKey: 'hen', zh: '母雞', ageMin: 4 },
    { word: 'pen', phonemes: ['p', 'e', 'n'], vowel: 'e', family: 'en', svgKey: 'pen', zh: '原子筆', ageMin: 4 },
    { word: 'net', phonemes: ['n', 'e', 't'], vowel: 'e', family: 'et', svgKey: 'net', zh: '捕網', ageMin: 4 },
    { word: 'jet', phonemes: ['j', 'e', 't'], vowel: 'e', family: 'et', svgKey: 'jet', zh: '噴射機', ageMin: 4 },
    // Digraph decodable words (Age 5)
    { word: 'ship', phonemes: ['sh', 'i', 'p'], vowel: 'i', family: 'ip', svgKey: 'ship', zh: '大船', ageMin: 5, hasDigraph: true },
    { word: 'fish', phonemes: ['f', 'i', 'sh'], vowel: 'i', family: 'ish', svgKey: 'fish', zh: '小魚', ageMin: 5, hasDigraph: true },
    { word: 'bee', phonemes: ['b', 'ee'], vowel: 'ee', family: 'ee', svgKey: 'bee', zh: '蜜蜂', ageMin: 5, hasDigraph: true },
    { word: 'tree', phonemes: ['t', 'r', 'ee'], vowel: 'ee', family: 'ee', svgKey: 'tree', zh: '大樹', ageMin: 5, hasDigraph: true },
    { word: 'moon', phonemes: ['m', 'oo', 'n'], vowel: 'oo', family: 'oon', svgKey: 'moon', zh: '月亮', ageMin: 5, hasDigraph: true },
    { word: 'duck', phonemes: ['d', 'u', 'ck'], vowel: 'u', family: 'uck', svgKey: 'duck', zh: '小鴨', ageMin: 5, hasDigraph: true },
    { word: 'sock', phonemes: ['s', 'o', 'ck'], vowel: 'o', family: 'ock', svgKey: 'sock', zh: '襪子', ageMin: 5, hasDigraph: true },
    { word: 'chick', phonemes: ['ch', 'i', 'ck'], vowel: 'i', family: 'ick', svgKey: 'chick', zh: '小雞', ageMin: 5, hasDigraph: true }
  ];

  // Age 3 Beginning Sound Pairs (hear target word, find friend with SAME starting sound)
  const SAME_BEGIN_PAIRS = [
    { sound: 's', target: { word: 'sun', svgKey: 'sun' }, match: { word: 'snake', svgKey: 'snake' }, distractors: [{ word: 'cat', svgKey: 'cat' }, { word: 'pig', svgKey: 'pig' }] },
    { sound: 'b', target: { word: 'bus', svgKey: 'bus' }, match: { word: 'bug', svgKey: 'bug' }, distractors: [{ word: 'dog', svgKey: 'dog' }, { word: 'hat', svgKey: 'hat' }] },
    { sound: 'p', target: { word: 'pig', svgKey: 'pig' }, match: { word: 'pot', svgKey: 'pot' }, distractors: [{ word: 'sun', svgKey: 'sun' }, { word: 'fox', svgKey: 'fox' }] },
    { sound: 'c', target: { word: 'cat', svgKey: 'cat' }, match: { word: 'cup', svgKey: 'cup' }, distractors: [{ word: 'bus', svgKey: 'bus' }, { word: 'net', svgKey: 'net' }] },
    { sound: 'f', target: { word: 'fox', svgKey: 'fox' }, match: { word: 'fan', svgKey: 'fan' }, distractors: [{ word: 'hat', svgKey: 'hat' }, { word: 'dog', svgKey: 'dog' }] },
    { sound: 'h', target: { word: 'hat', svgKey: 'hat' }, match: { word: 'hen', svgKey: 'hen' }, distractors: [{ word: 'pig', svgKey: 'pig' }, { word: 'box', svgKey: 'box' }] },
    { sound: 'd', target: { word: 'dog', svgKey: 'dog' }, match: { word: 'duck', svgKey: 'duck' }, distractors: [{ word: 'cat', svgKey: 'cat' }, { word: 'sun', svgKey: 'sun' }] }
  ];

  // Age 3 Syllable Clapping Bank (1 clap vs 2 claps)
  const SYLLABLE_WORDS = [
    { word: 'cat', parts: ['cat'], claps: 1, svgKey: 'cat' },
    { word: 'sun', parts: ['sun'], claps: 1, svgKey: 'sun' },
    { word: 'dog', parts: ['dog'], claps: 1, svgKey: 'dog' },
    { word: 'bus', parts: ['bus'], claps: 1, svgKey: 'bus' },
    { word: 'pig', parts: ['pig'], claps: 1, svgKey: 'pig' },
    { word: 'hat', parts: ['hat'], claps: 1, svgKey: 'hat' },
    { word: 'apple', parts: ['ap', 'ple'], claps: 2, svgKey: 'apple' },
    { word: 'bunny', parts: ['bun', 'ny'], claps: 2, svgKey: 'bunny' },
    { word: 'tiger', parts: ['ti', 'ger'], claps: 2, svgKey: 'tiger' },
    { word: 'lemon', parts: ['lem', 'on'], claps: 2, svgKey: 'lemon' },
    { word: 'flower', parts: ['flow', 'er'], claps: 2, svgKey: 'flower' },
    { word: 'basket', parts: ['bas', 'ket'], claps: 2, svgKey: 'basket' }
  ];

  // Sight Words (Read Write Inc. style: Tricky Heart Words vs Decodable High-Frequency)
  const SIGHT_WORDS = [
    { word: 'the', tricky: true, zh: '這／那', example: 'The cat is happy.' },
    { word: 'to', tricky: true, zh: '去／向', example: 'Hop to the log!' },
    { word: 'my', tricky: true, zh: '我的', example: 'My red hat.' },
    { word: 'a', tricky: true, zh: '一個', example: 'A big dog.' },
    { word: 'I', tricky: true, zh: '我', example: 'I can see a bee!' },
    { word: 'you', tricky: true, zh: '你', example: 'You can read!' },
    { word: 'is', tricky: false, zh: '是／在', example: 'Fox is on the log.' },
    { word: 'in', tricky: false, zh: '在…裡面', example: 'A bug is in a cup.' },
    { word: 'on', tricky: false, zh: '在…上面', example: 'A cat is on a bed.' },
    { word: 'big', tricky: false, zh: '大的', example: 'A big pig.' },
    { word: 'red', tricky: false, zh: '紅色', example: 'A red bus.' },
    { word: 'can', tricky: false, zh: '能夠', example: 'Duck can swim!' }
  ];

  // Age 5 Decodable Mini-Sentences (Pure CVC + Sight Words + Matching Mini-Scene)
  const DECODABLE_SENTENCES = [
    {
      id: 'fox_log',
      tokens: ['A', 'red', 'fox', 'is', 'on', 'a', 'log'],
      text: 'A red fox is on a log.',
      scene: { top: 'fox', base: 'log', mode: 'on' },
      distractors: [
        { id: 'cat_bed', top: 'cat', base: 'bed', mode: 'on', label: 'Cat on bed' },
        { id: 'pig_hat', top: 'pig', base: 'hat', mode: 'in', label: 'Pig in hat' }
      ]
    },
    {
      id: 'cat_bed',
      tokens: ['The', 'cat', 'is', 'on', 'a', 'bed'],
      text: 'The cat is on a bed.',
      scene: { top: 'cat', base: 'bed', mode: 'on' },
      distractors: [
        { id: 'dog_box', top: 'dog', base: 'box', mode: 'in', label: 'Dog in box' },
        { id: 'bug_cup', top: 'bug', base: 'cup', mode: 'on', label: 'Bug on cup' }
      ]
    },
    {
      id: 'dog_box',
      tokens: ['A', 'big', 'dog', 'is', 'in', 'a', 'box'],
      text: 'A big dog is in a box.',
      scene: { top: 'dog', base: 'box', mode: 'in' },
      distractors: [
        { id: 'fox_log', top: 'fox', base: 'log', mode: 'on', label: 'Fox on log' },
        { id: 'bee_tree', top: 'bee', base: 'tree', mode: 'on', label: 'Bee on tree' }
      ]
    },
    {
      id: 'bug_cup',
      tokens: ['A', 'red', 'bug', 'is', 'in', 'my', 'cup'],
      text: 'A red bug is in my cup.',
      scene: { top: 'bug', base: 'cup', mode: 'in' },
      distractors: [
        { id: 'duck_ship', top: 'duck', base: 'ship', mode: 'on', label: 'Duck on ship' },
        { id: 'hen_rug', top: 'hen', base: 'rug', mode: 'on', label: 'Hen on rug' }
      ]
    },
    {
      id: 'bee_tree',
      tokens: ['A', 'bee', 'is', 'on', 'the', 'tree'],
      text: 'A bee is on the tree.',
      scene: { top: 'bee', base: 'tree', mode: 'on' },
      distractors: [
        { id: 'fish_pot', top: 'fish', base: 'pot', mode: 'in', label: 'Fish in pot' },
        { id: 'cat_bed', top: 'cat', base: 'bed', mode: 'on', label: 'Cat on bed' }
      ]
    },
    {
      id: 'hen_rug',
      tokens: ['My', 'hen', 'is', 'on', 'a', 'rug'],
      text: 'My hen is on a rug.',
      scene: { top: 'hen', base: 'rug', mode: 'on' },
      distractors: [
        { id: 'dog_box', top: 'dog', base: 'box', mode: 'in', label: 'Dog in box' },
        { id: 'fox_log', top: 'fox', base: 'log', mode: 'on', label: 'Fox on log' }
      ]
    }
  ];

  // 6 Pure Phonics Forest Game Stations
  const GAMES_META = [
    {
      id: 'sounds',
      mascot: 'bear',
      titleEn: "Bear's Sound Garden",
      titleZh: '小熊字母音花園',
      skillEn: 'Letter Sounds',
      skillZh: '字母發音',
      accentBg: '#FCE6E2',
      ageDesc: {
        3: 'SATPIN lowercase letter sounds',
        4: 'All 26 sounds & Big-Small match',
        5: 'Digraphs: sh, ch, th, ee, oo, ck'
      },
      parentHint: {
        3: '先學 SATPIN 純音素（例如 /s/ 讀輕柔氣音 sss，唔好教字母名 ess）。',
        4: '試吓一邊配對大小寫（S ↔ s），一邊跟住讀出純字母音！',
        5: '兩個字母連埋發一個音（Digraph），留意字母下方嘅長橫線 ▬ 提示。'
      },
      coplayHk: {
        title: '雪櫃磁鐵・每日 1 分鐘 SATPIN 尋音',
        activity: '喺屋企放 s, a, t, p, i, n 6 個小寫字母卡，講出純音素「sss」請小朋友拍卡；熟習後問「屋企邊樣嘢係 sss 開頭？」，例如 soap、spoon、sofa。',
        phrase: '"Listen to the sound: sss! Can you tap the letter that makes sss?"'
      }
    },
    {
      id: 'begin',
      mascot: 'squirrel',
      titleEn: "Squirrel's First & Last",
      titleZh: '松鼠首尾音樹洞',
      skillEn: 'First & Last',
      skillZh: '首尾音辨識',
      accentBg: '#FFF2D0',
      ageDesc: {
        3: 'Find pictures with same first sound',
        4: 'Pick or drag the first letter',
        5: 'Ending sounds & digraph tails'
      },
      parentHint: {
        3: '拉長字首音幫小朋友聽出嚟，例如「sss-un, sss-nake，兩個都係 sss 開頭！」',
        4: '鼓勵小朋友自己講一次單字，感受嘴唇一開始發出咩音。',
        5: '聽字尾音最考專注力，可以輕輕強調尾音，例如「do-g」、「fi-shhh」。'
      },
      coplayHk: {
        title: '茶餐廳與搭車 I-Spy 字首音遊戲',
        activity: '坐港鐵、巴士或等上菜時玩英文 I-Spy：「I spy with my little eye, something starting with /k/... cup!」。5 歲可以升級挑戰「邊樣嘢嘅尾音係 /p/？（cup, cap）」。',
        phrase: '"I spy something starting with /p/! Wait—what sound is at the END of dog?"'
      }
    },
    {
      id: 'blend',
      mascot: 'owl',
      titleEn: "Owl's Blending Train",
      titleZh: '貓頭鷹拼讀小火車',
      skillEn: 'Blending',
      skillZh: '拼讀合成',
      accentBg: '#E3F2F7',
      ageDesc: {
        3: 'Slow 2-part blend to picture',
        4: 'Tap CVC train cars & blend',
        5: 'Build CVC & digraph trains'
      },
      parentHint: {
        3: '撳每節車廂聽慢速拆音，再一齊拉埋讀出整個單字（例如 c... at → cat！）。',
        4: '逐粒點按車廂底部嘅音素圓點 ●，由慢到快連起嚟讀，就自然拼出單字。',
        5: '先聽完整單字，請小朋友喺心入面拆成 3 粒音，再按次序拖上火車車廂。'
      },
      coplayHk: {
        title: '機械人說話（Robot Talk）拼讀遊戲',
        activity: '家長扮小機械人用拆音講指令：「Touch your h-a-t!」「Pass me the c-u-p!」「Hop like a f-r-o-g!」，讓小朋友將散開嘅音素喺腦入面拼埋做動作，超好玩又唔使螢幕！',
        phrase: '"Robot says: find the c — a — t! Blend the sounds together: cat!"'
      }
    },
    {
      id: 'rhyme',
      mascot: 'bunny',
      titleEn: "Bunny's Rhyming Meadow",
      titleZh: '小兔押韻草地',
      skillEn: 'Rhyming',
      skillZh: '押韻與字族',
      accentBg: '#E5F1E2',
      ageDesc: {
        3: 'Match rhyming forest friends',
        4: 'Spot the word that does not rhyme',
        5: 'Build -at, -an, -ig, -op, -ug words'
      },
      parentHint: {
        3: '押韻係靠「聽尾音一樣」：cat, hat! dog, log! 讀得誇張有節奏會更易聽出。',
        4: '搵押韻不同類時，一齊連續讀出四個字，聽吓邊個「唔啱音」。',
        5: '掌握一個字族（如 -at）就可以一次過識讀 cat, hat, bat, mat，事半功倍！'
      },
      coplayHk: {
        title: '沖涼・行公園無厘頭押韻歌',
        activity: '一齊玩押韻接龍，就算作啲搞笑假字都冇問題：「cat, hat, bat, mat... zat!」，訓練小朋友耳朵對尾音（Rime）嘅敏銳度。',
        phrase: '"Cat and hat sound the same at the end! Does pig rhyme with cat?"'
      }
    },
    {
      id: 'vowel',
      mascot: 'fox',
      titleEn: "Fox's Vowel Bakery",
      titleZh: '小狐狸拆音與母音烘焙',
      skillEn: 'Short Vowels',
      skillZh: '拆音與短母音',
      accentBg: '#F9EBD9',
      ageDesc: {
        3: 'Clap 1 or 2 syllables on the drum',
        4: 'Tap sound bubbles & fill letter',
        5: 'Fill missing short vowel a e i o u'
      },
      parentHint: {
        3: '將手掌放喺下巴下面讀單字，下巴郁一次就係 1 拍（cat），郁兩次係 2 拍（ap-ple）。',
        4: '逐粒點按發音泡泡，幫小朋友分清頭音、中間音、尾音三個位置。',
        5: '紅色字母代表 5 個短母音 a, e, i, o, u，可以特別對比 e（bed）同 i（pig）嘅口型！'
      },
      coplayHk: {
        title: '拍手數食物音節・短母音變身遊戲',
        activity: '食飯／下午茶時拍手數食物名幾多拍（egg 1 拍、ap-ple 2 拍、ba-na-na 3 拍）；5 歲可以玩「換中間紅母音」：把 cat 嘅 a 換成 o 會變咩？（cot）把 pig 換成 e 變咩？（peg）。',
        phrase: '"Clap with me: ap-ple! Two claps! Now listen in the middle of b-u-s: /ʌ/!"'
      }
    },
    {
      id: 'sight',
      mascot: 'owl',
      titleEn: 'Forest Story Lanterns',
      titleZh: '森林常見字與小短句',
      skillEn: 'Sight & Read',
      skillZh: '常見字與短句',
      accentBg: '#FBE8D6',
      ageDesc: {
        3: 'Listen & find the forest picture',
        4: 'Catch Sight Words & ❤️ Tricky Words',
        5: 'Read decodable mini-sentences'
      },
      parentHint: {
        3: '多聽多指認日常單字，建立「聽到聲音 → 腦海浮現畫面」嘅直覺。',
        4: '見到紅框小愛心 ❤️ 嘅係 Tricky Word（如 the, to, my），唔使硬拼，直接影相記住！',
        5: '鼓勵小朋友逐個字用手指指住讀出來，讀完再揀出符合意思嘅森林小場景。'
      },
      coplayHk: {
        title: '繪本指讀・街頭常見字尋寶',
        activity: '晚上親子共讀英文繪本時，請小朋友當「小偵探」搵出頁面入面嘅 ❤️ the、a、is、in、on，每搵到一個就指住讀出嚟，好快就會愛上自己閱讀短句！',
        phrase: '"Look! A Heart Word—the! Let\'s read the whole sentence together!"'
      }
    }
  ];

  const STICKER_CATALOG = {
    main: [
      { id: 'sounds_3', game: 'sounds', age: 3, name: 'SATPIN Sprout', svgKey: 'stk_sounds_3' },
      { id: 'sounds_4', game: 'sounds', age: 4, name: 'Alphabet Bear', svgKey: 'stk_sounds_4' },
      { id: 'sounds_5', game: 'sounds', age: 5, name: 'Digraph Bell', svgKey: 'stk_sounds_5' },
      { id: 'begin_3', game: 'begin', age: 3, name: 'Sunny Snake', svgKey: 'stk_begin_3' },
      { id: 'begin_4', game: 'begin', age: 4, name: 'Letter Acorn', svgKey: 'stk_begin_4' },
      { id: 'begin_5', game: 'begin', age: 5, name: 'Sound Squirrel', svgKey: 'stk_begin_5' },
      { id: 'blend_3', game: 'blend', age: 3, name: 'Choo-Choo Cat', svgKey: 'stk_blend_3' },
      { id: 'blend_4', game: 'blend', age: 4, name: 'CVC Train', svgKey: 'stk_blend_4' },
      { id: 'blend_5', game: 'blend', age: 5, name: 'Captain Owl', svgKey: 'stk_blend_5' },
      { id: 'rhyme_3', game: 'rhyme', age: 3, name: 'Rhyming Hat', svgKey: 'stk_rhyme_3' },
      { id: 'rhyme_4', game: 'rhyme', age: 4, name: 'Meadow Bunny', svgKey: 'stk_rhyme_4' },
      { id: 'rhyme_5', game: 'rhyme', age: 5, name: 'Word Family Bee', svgKey: 'stk_rhyme_5' },
      { id: 'vowel_3', game: 'vowel', age: 3, name: 'Clap Drum', svgKey: 'stk_vowel_3' },
      { id: 'vowel_4', game: 'vowel', age: 4, name: 'Bubble Cup', svgKey: 'stk_vowel_4' },
      { id: 'vowel_5', game: 'vowel', age: 5, name: 'Vowel Baker Fox', svgKey: 'stk_vowel_5' },
      { id: 'sight_3', game: 'sight', age: 3, name: 'Story Moon', svgKey: 'stk_sight_3' },
      { id: 'sight_4', game: 'sight', age: 4, name: 'Heart Word Gem', svgKey: 'stk_sight_4' },
      { id: 'sight_5', game: 'sight', age: 5, name: 'Forest Reader', svgKey: 'stk_sight_5' }
    ],
    milestone: [
      { id: 'ms_first', name: 'First Sound Star', desc: '完成第一個 Phonics 回合', svgKey: 'stk_ms_first' },
      { id: 'ms_six', name: 'Phonics Explorer', desc: '收集 6 枚 Phonics 派對貼紙', svgKey: 'stk_ms_six' },
      { id: 'ms_all_ages', name: 'Super Reader Crown', desc: '體驗全部 3 個年齡階梯', svgKey: 'stk_ms_all_ages' }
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
    { scene: '練習純音素（唔拖尾音）', en: 'Say the pure sound softly: sss, mmm, fff!', zh: '輕輕發純音素：sss、mmm、fff，避免加 uh 尾音！' },
    { scene: '字首音引導', en: 'What sound do you hear first in "sun"? sss!', zh: '「sun」最開頭聽到咩音？sss！' },
    { scene: '拼讀小火車連讀', en: 'Tap each sound button, then slide them together: c-a-t, cat!', zh: '逐粒點音素點，再順住拉埋讀出來：c-a-t，cat！' },
    { scene: '押韻耳朵訓練', en: 'Cat, hat—they end with the same sound! They rhyme!', zh: 'Cat 同 hat 尾音一樣，佢哋係押韻好朋友！' },
    { scene: '短母音對比', en: 'Listen to the red vowel in the middle: a, e, i, o, u!', zh: '細心聽中間紅色母音嘅發音：a, e, i, o, u！' },
    { scene: 'Tricky 紅框愛心字', en: 'Look, a Heart Word! Let\'s remember "the" by heart!', zh: '睇吓，係小愛心常見字！我哋用心記住 "the"！' },
    { scene: '溫柔鼓勵再試', en: 'Good listening! Let\'s tap the speaker and try again.', zh: '聽得好專心！撳多一次喇叭仔再試吓。' },
    { scene: '完成回合讚美', en: 'Wow, you are reading like a Phonics star!', zh: '嘩，你已經似個 Phonics 小小閱讀家啦！' }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findSound(grapheme) {
    const key = String(grapheme || '').trim().toLowerCase();
    return PHONICS_SOUNDS.find((s) => s.grapheme === key) || null;
  }

  function isTrickySightWord(word) {
    const key = String(word || '').trim().toLowerCase();
    const hit = SIGHT_WORDS.find((w) => w.word.toLowerCase() === key);
    return Boolean(hit && hit.tricky);
  }

  function getSoundsByAzOrder() {
    const singles = PHONICS_SOUNDS.filter((s) => !s.isDigraph).slice().sort((a, b) => a.grapheme.localeCompare(b.grapheme));
    const digraphs = PHONICS_SOUNDS.filter((s) => s.isDigraph);
    return singles.concat(digraphs);
  }

  /**
   * Splits a word into Montessori phonics units, grouping known digraphs
   * (sh, ch, th, ee, oo, ck) and tagging vowels vs consonants.
   */
  function segmentPhonicsUnits(word) {
    const str = String(word || '');
    const lower = str.toLowerCase();
    const out = [];
    let i = 0;
    let seenAlpha = false;
    while (i < str.length) {
      const two = lower.slice(i, i + 2);
      if (DIGRAPHS.includes(two)) {
        const isV = two === 'ee' || two === 'oo';
        out.push({
          text: str.slice(i, i + 2),
          kind: isV ? 'vowel' : 'consonant',
          isDigraph: true,
          isFirst: !seenAlpha
        });
        seenAlpha = true;
        i += 2;
        continue;
      }
      const ch = str[i];
      const lch = lower[i];
      const isAlpha = lch >= 'a' && lch <= 'z';
      if (!isAlpha) {
        out.push({ text: ch, kind: 'other', isDigraph: false, isFirst: false });
      } else {
        out.push({
          text: ch,
          kind: VOWELS.has(lch) ? 'vowel' : 'consonant',
          isDigraph: false,
          isFirst: !seenAlpha
        });
        seenAlpha = true;
      }
      i += 1;
    }
    return out;
  }

  // Compatibility classifier per character
  function classifyPhonicsLetters(word) {
    const chars = Array.from(String(word || ''));
    let seenLetter = false;
    return chars.map((ch) => {
      const lower = ch.toLowerCase();
      const isAlpha = lower >= 'a' && lower <= 'z';
      if (!isAlpha) return { ch, kind: 'other', isFirstLetter: false };
      const isFirstLetter = !seenLetter;
      seenLetter = true;
      return { ch, kind: VOWELS.has(lower) ? 'vowel' : 'consonant', isFirstLetter };
    });
  }

  /**
   * Renders a word with synchronized Montessori red-vowel / blue-consonant coloring,
   * optional Sound Buttons (● / ▬), and Read Write Inc. ❤️ Heart styling for Tricky Words.
   */
  function renderPhonicsWord(word, opts) {
    const options = Object.assign(
      { usePhonicsColors: true, emphasizeFirst: false, showSoundButtons: false, detectTricky: true },
      opts
    );

    if (options.detectTricky && isTrickySightWord(word)) {
      return `<span class="tricky-word-pill" title="Tricky Heart Word"><span class="tricky-heart" aria-hidden="true">❤️</span><span class="tricky-text">${escapeHtml(word)}</span></span>`;
    }

    const units = segmentPhonicsUnits(word);
    const inner = units
      .map((u) => {
        const safe = escapeHtml(u.text);
        if (u.kind === 'other') return safe;
        const colorCls = !options.usePhonicsColors ? 'ph-plain' : u.kind === 'vowel' ? 'ph-v' : 'ph-c';
        const extra = (u.isDigraph ? ' ph-digraph' : '') + (options.emphasizeFirst && u.isFirst ? ' ph-first' : '');
        if (options.showSoundButtons) {
          const dot = u.isDigraph ? '<span class="sb-bar"></span>' : '<span class="sb-dot"></span>';
          return `<span class="ph-unit ${colorCls}${extra}"><span>${safe}</span>${dot}</span>`;
        }
        return `<span class="${colorCls}${extra}">${safe}</span>`;
      })
      .join('');
    return `<span class="ph-word">${inner}</span>`;
  }

  function getPhonemeCue(grapheme, withKeyword) {
    const entry = findSound(grapheme);
    if (!entry) return String(grapheme || '');
    if (withKeyword === false) return entry.ttsSound;
    return `${entry.ttsSound}... ${entry.keyword}!`;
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
    PHONICS_SOUNDS,
    CVC_WORDS,
    SAME_BEGIN_PAIRS,
    SYLLABLE_WORDS,
    SIGHT_WORDS,
    DECODABLE_SENTENCES,
    GAMES_META,
    STICKER_CATALOG,
    PARENT_COPLAY_PHRASES,
    escapeHtml,
    findSound,
    isTrickySightWord,
    getSoundsByAzOrder,
    segmentPhonicsUnits,
    classifyPhonicsLetters,
    renderPhonicsWord,
    getPhonemeCue,
    getGameMeta,
    getStickerById
  };
})(typeof window !== 'undefined' ? window : globalThis);
