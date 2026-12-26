/* ==========================================================================
   Magic Forest Phonics Party — Storybook Vector SVG Library
   - 6 Forest Animal Mascots (Bear, Bunny, Owl, Sleepy Owl, Squirrel, Fox)
   - 48+ Recognizable Phonics Storybook Illustrations & Mini-Scene Composer
   - 33 Die-Cut Stickers (18 Phonics Badges + 3 Milestones + 12 Forest Decor)
   - ALL 26 Single-Story Preschool Handwritten Lowercase SVG Glyphs (a–z)
   - Synchronized In-Game Letter Tile Renderer (Single-Story a/g + Sound Buttons)
   ========================================================================== */
(function (root) {
  const MF = (root.MF = root.MF || {});

  const PALETTE = {
    red: { fill: '#E06055', stroke: '#9F372E', light: '#F6A79E', name: 'red' },
    blue: { fill: '#5B98C4', stroke: '#2F6288', light: '#A8D2EE', name: 'blue' },
    yellow: { fill: '#F2C04B', stroke: '#B98416', light: '#FCE39C', name: 'yellow' },
    green: { fill: '#6AA36B', stroke: '#3E6E40', light: '#B4DDB2', name: 'green' },
    orange: { fill: '#EB8F46', stroke: '#AD5C1D', light: '#F9C698', name: 'orange' },
    purple: { fill: '#9A78B8', stroke: '#64467F', light: '#D1BCE5', name: 'purple' }
  };

  function wrapSvg(body, vb, cls) {
    return `<svg viewBox="${vb || '0 0 100 100'}" class="${cls || ''}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${body}</svg>`;
  }

  function extractInner(svgStr) {
    return String(svgStr).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  }

  // ---------- 1. Forest Mascots ----------
  function mascot(name) {
    switch (name) {
      case 'bear':
        return wrapSvg(`
          <circle cx="26" cy="28" r="14" fill="#B57B4C" stroke="#423125" stroke-width="3"/>
          <circle cx="26" cy="28" r="7" fill="#E6B88A"/>
          <circle cx="74" cy="28" r="14" fill="#B57B4C" stroke="#423125" stroke-width="3"/>
          <circle cx="74" cy="28" r="7" fill="#E6B88A"/>
          <ellipse cx="50" cy="56" rx="34" ry="31" fill="#C68B59" stroke="#423125" stroke-width="3"/>
          <ellipse cx="50" cy="64" rx="16" ry="12" fill="#F6DFC2"/>
          <circle cx="38" cy="49" r="4.2" fill="#423125"/><circle cx="39.5" cy="47.5" r="1.4" fill="#FFF"/>
          <circle cx="62" cy="49" r="4.2" fill="#423125"/><circle cx="63.5" cy="47.5" r="1.4" fill="#FFF"/>
          <ellipse cx="30" cy="58" rx="5.5" ry="3.2" fill="#EE9E96" opacity="0.7"/>
          <ellipse cx="70" cy="58" rx="5.5" ry="3.2" fill="#EE9E96" opacity="0.7"/>
          <ellipse cx="50" cy="59" rx="6" ry="4.5" fill="#423125"/>
          <path d="M43 67 Q50 74 57 67" fill="none" stroke="#423125" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M26 81 Q50 92 74 81 L70 92 Q50 98 30 92 Z" fill="#5C8E60" stroke="#423125" stroke-width="2.5"/>
          <circle cx="50" cy="87" r="4" fill="#F2B84B"/>
        `);
      case 'bunny':
        return wrapSvg(`
          <ellipse cx="36" cy="25" rx="9" ry="22" transform="rotate(-10 36 25)" fill="#F9EFE1" stroke="#423125" stroke-width="3"/>
          <ellipse cx="36" cy="26" rx="4.5" ry="14" transform="rotate(-10 36 26)" fill="#F4B8B4"/>
          <ellipse cx="64" cy="25" rx="9" ry="22" transform="rotate(10 64 25)" fill="#F9EFE1" stroke="#423125" stroke-width="3"/>
          <ellipse cx="64" cy="26" rx="4.5" ry="14" transform="rotate(10 64 26)" fill="#F4B8B4"/>
          <ellipse cx="50" cy="60" rx="31" ry="27" fill="#FFF7EB" stroke="#423125" stroke-width="3"/>
          <circle cx="38" cy="55" r="4" fill="#423125"/><circle cx="39.3" cy="53.6" r="1.3" fill="#FFF"/>
          <circle cx="62" cy="55" r="4" fill="#423125"/><circle cx="63.3" cy="53.6" r="1.3" fill="#FFF"/>
          <ellipse cx="29" cy="63" rx="5.5" ry="3.2" fill="#F4A59D" opacity="0.7"/>
          <ellipse cx="71" cy="63" rx="5.5" ry="3.2" fill="#F4A59D" opacity="0.7"/>
          <polygon points="46,61 54,61 50,66" fill="#E07D77"/>
          <path d="M44 69 Q50 75 56 69" fill="none" stroke="#423125" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M38 84 L50 88 L62 84 L58 93 L50 89 L42 93 Z" fill="#E06D5E" stroke="#423125" stroke-width="2"/>
        `);
      case 'owl':
        return wrapSvg(`
          <ellipse cx="50" cy="56" rx="33" ry="34" fill="#8C6B54" stroke="#423125" stroke-width="3"/>
          <polygon points="24,29 36,24 31,38" fill="#775843" stroke="#423125" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="76,29 64,24 69,38" fill="#775843" stroke="#423125" stroke-width="2.5" stroke-linejoin="round"/>
          <ellipse cx="50" cy="70" rx="22" ry="18" fill="#F2E4CE"/>
          <path d="M38 68 Q43 73 48 68 M52 68 Q57 73 62 68 M45 76 Q50 81 55 76" fill="none" stroke="#B79B7A" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="37" cy="45" r="13" fill="#FFF8EC" stroke="#423125" stroke-width="2.6"/>
          <circle cx="63" cy="45" r="13" fill="#FFF8EC" stroke="#423125" stroke-width="2.6"/>
          <circle cx="38" cy="45" r="6" fill="#423125"/><circle cx="40" cy="43" r="2" fill="#FFF"/>
          <circle cx="62" cy="45" r="6" fill="#423125"/><circle cx="64" cy="43" r="2" fill="#FFF"/>
          <polygon points="45,51 55,51 50,60" fill="#F2B84B" stroke="#423125" stroke-width="2.2" stroke-linejoin="round"/>
        `);
      case 'owl_sleepy':
        return wrapSvg(`
          <circle cx="82" cy="18" r="9" fill="#F2B84B"/><circle cx="86" cy="16" r="8" fill="#FFFDF6"/>
          <text x="14" y="25" font-size="13" font-weight="900" fill="#68A6BC">Z</text>
          <text x="24" y="16" font-size="10" font-weight="900" fill="#68A6BC">z</text>
          <ellipse cx="50" cy="58" rx="33" ry="32" fill="#8C6B54" stroke="#423125" stroke-width="3"/>
          <ellipse cx="50" cy="72" rx="21" ry="16" fill="#F2E4CE"/>
          <circle cx="37" cy="48" r="12" fill="#FFF8EC" stroke="#423125" stroke-width="2.5"/>
          <circle cx="63" cy="48" r="12" fill="#FFF8EC" stroke="#423125" stroke-width="2.5"/>
          <path d="M30 49 Q37 55 44 49" fill="none" stroke="#423125" stroke-width="3" stroke-linecap="round"/>
          <path d="M56 49 Q63 55 70 49" fill="none" stroke="#423125" stroke-width="3" stroke-linecap="round"/>
          <polygon points="46,55 54,55 50,62" fill="#F2B84B" stroke="#423125" stroke-width="2"/>
          <path d="M27 32 Q50 12 73 32 L66 26 Q50 16 34 26 Z" fill="#68A6BC" stroke="#423125" stroke-width="2"/>
        `);
      case 'squirrel':
        return wrapSvg(`
          <path d="M68 78 C95 72 98 28 74 22 C60 18 58 36 68 42 C76 47 72 60 63 64" fill="#C97340" stroke="#423125" stroke-width="3" stroke-linecap="round"/>
          <circle cx="32" cy="28" r="9" fill="#D9834C" stroke="#423125" stroke-width="2.8"/>
          <circle cx="58" cy="28" r="9" fill="#D9834C" stroke="#423125" stroke-width="2.8"/>
          <ellipse cx="45" cy="56" rx="28" ry="27" fill="#DF8C57" stroke="#423125" stroke-width="3"/>
          <ellipse cx="45" cy="67" rx="18" ry="13" fill="#FCE9CE"/>
          <circle cx="35" cy="50" r="3.8" fill="#423125"/><circle cx="36.2" cy="48.8" r="1.3" fill="#FFF"/>
          <circle cx="55" cy="50" r="3.8" fill="#423125"/><circle cx="56.2" cy="48.8" r="1.3" fill="#FFF"/>
          <ellipse cx="26" cy="58" rx="5" ry="3" fill="#F19B91" opacity="0.7"/>
          <ellipse cx="64" cy="58" rx="5" ry="3" fill="#F19B91" opacity="0.7"/>
          <circle cx="45" cy="56" r="3.4" fill="#423125"/>
          <path d="M39 63 Q45 69 51 63" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
        `);
      case 'fox':
      default:
        return wrapSvg(`
          <polygon points="22,42 26,14 44,32" fill="#E37B3E" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="25,21 26,14 34,23" fill="#423125"/>
          <polygon points="78,42 74,14 56,32" fill="#E37B3E" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="75,21 74,14 66,23" fill="#423125"/>
          <path d="M18 54 C18 34 82 34 82 54 C82 72 62 85 50 86 C38 85 18 72 18 54 Z" fill="#EA8545" stroke="#423125" stroke-width="3"/>
          <path d="M19 56 Q34 55 50 78 Q66 55 81 56 C78 73 61 84 50 85 C39 84 22 73 19 56 Z" fill="#FFF7EB"/>
          <circle cx="37" cy="51" r="4" fill="#423125"/><circle cx="38.3" cy="49.7" r="1.3" fill="#FFF"/>
          <circle cx="63" cy="51" r="4" fill="#423125"/><circle cx="64.3" cy="49.7" r="1.3" fill="#FFF"/>
          <circle cx="50" cy="65" r="4.5" fill="#423125"/>
          <path d="M43 72 Q50 77 57 72" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
        `);
    }
  }

  // ---------- 2. Phonics Storybook Picture Dictionary (48+ SVGs) ----------
  const ITEM_RENDERERS = {
    // Mascots also accessible as picture items
    bear: () => extractInner(mascot('bear')),
    bunny: () => extractInner(mascot('bunny')),
    owl: () => extractInner(mascot('owl')),
    squirrel: () => extractInner(mascot('squirrel')),
    fox: () => extractInner(mascot('fox')),

    sun: () => `
      <g stroke="#E69A28" stroke-width="4" stroke-linecap="round">
        <line x1="50" y1="8" x2="50" y2="19"/><line x1="50" y1="81" x2="50" y2="92"/>
        <line x1="8" y1="50" x2="19" y2="50"/><line x1="81" y1="50" x2="92" y2="50"/>
        <line x1="20" y1="20" x2="28" y2="28"/><line x1="72" y1="72" x2="80" y2="80"/>
        <line x1="80" y1="20" x2="72" y2="28"/><line x1="28" y1="72" x2="20" y2="80"/>
      </g>
      <circle cx="50" cy="50" r="24" fill="#F6C84C" stroke="#423125" stroke-width="3"/>
      <circle cx="42" cy="47" r="3" fill="#423125"/><circle cx="58" cy="47" r="3" fill="#423125"/>
      <path d="M43 56 Q50 63 57 56" fill="none" stroke="#423125" stroke-width="2.6" stroke-linecap="round"/>
    `,
    snake: () => `
      <path d="M22 76 C14 60 32 52 50 56 C68 60 80 48 74 34 C68 22 46 22 40 34" fill="none" stroke="#5C9E5E" stroke-width="14" stroke-linecap="round"/>
      <path d="M22 76 C14 60 32 52 50 56 C68 60 80 48 74 34 C68 22 46 22 40 34" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 10"/>
      <circle cx="38" cy="34" r="11" fill="#6AB36D" stroke="#423125" stroke-width="2.8"/>
      <circle cx="35" cy="31" r="2.6" fill="#423125"/>
      <path d="M27 36 L17 34 M21 35 L16 39" stroke="#DE564B" stroke-width="2.4" stroke-linecap="round"/>
    `,
    ant: () => `
      <g stroke="#423125" stroke-width="2.6" stroke-linecap="round">
        <line x1="34" y1="62" x2="26" y2="78"/><line x1="50" y1="64" x2="50" y2="80"/><line x1="66" y1="62" x2="74" y2="78"/>
        <path d="M24 38 Q16 24 22 20" fill="none"/><path d="M32 36 Q32 22 40 20" fill="none"/>
      </g>
      <circle cx="68" cy="54" r="14" fill="#9E473E" stroke="#423125" stroke-width="3"/>
      <circle cx="48" cy="54" r="11" fill="#B8564B" stroke="#423125" stroke-width="3"/>
      <circle cx="29" cy="48" r="12" fill="#C86357" stroke="#423125" stroke-width="3"/>
      <circle cx="25" cy="45" r="2.6" fill="#423125"/>
    `,
    tap: () => `
      <rect x="20" y="34" width="46" height="16" rx="7" fill="#9BB5C4" stroke="#423125" stroke-width="3"/>
      <path d="M56 34 C72 34 76 44 76 58 L62 58 C62 50 60 50 56 50 Z" fill="#9BB5C4" stroke="#423125" stroke-width="3"/>
      <rect x="34" y="20" width="8" height="14" fill="#7D98A8" stroke="#423125" stroke-width="2.5"/>
      <rect x="24" y="16" width="28" height="8" rx="4" fill="#E06D5E" stroke="#423125" stroke-width="2.5"/>
      <path d="M69 65 C75 74 75 84 69 86 C63 84 63 74 69 65 Z" fill="#68B5D9" stroke="#2F6288" stroke-width="2.4"/>
    `,
    pin: () => `
      <line x1="50" y1="36" x2="50" y2="86" stroke="#6E7C85" stroke-width="5" stroke-linecap="round"/>
      <polygon points="47,82 53,82 50,91" fill="#423125"/>
      <circle cx="50" cy="27" r="16" fill="#E06055" stroke="#423125" stroke-width="3"/>
      <circle cx="44" cy="22" r="4.5" fill="#F8B1A8"/>
    `,
    net: () => `
      <line x1="22" y1="84" x2="54" y2="52" stroke="#9E6B43" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="64" cy="36" rx="22" ry="18" transform="rotate(-30 64 36)" fill="#E3F2F7" stroke="#423125" stroke-width="3"/>
      <path d="M50 30 L76 42 M54 22 L78 32 M56 44 L72 22 M64 48 L80 28" stroke="#68A6BC" stroke-width="2"/>
    `,
    cat: () => `
      <polygon points="24,42 28,16 44,32" fill="#EB9C52" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="76,42 72,16 56,32" fill="#EB9C52" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="50" cy="56" rx="31" ry="27" fill="#F2AE63" stroke="#423125" stroke-width="3"/>
      <circle cx="38" cy="51" r="4" fill="#423125"/><circle cx="62" cy="51" r="4" fill="#423125"/>
      <polygon points="46,57 54,57 50,62" fill="#E07D77"/>
      <path d="M43 65 Q50 71 57 65" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
      <g stroke="#423125" stroke-width="2" stroke-linecap="round">
        <line x1="16" y1="56" x2="29" y2="58"/><line x1="16" y1="63" x2="29" y2="62"/>
        <line x1="71" y1="58" x2="84" y2="56"/><line x1="71" y1="62" x2="84" y2="63"/>
      </g>
    `,
    hat: () => `
      <path d="M26 62 C26 28 74 28 74 62 Z" fill="#5B98C4" stroke="#423125" stroke-width="3"/>
      <rect x="26" y="52" width="48" height="10" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
      <ellipse cx="50" cy="64" rx="38" ry="11" fill="#4B84AD" stroke="#423125" stroke-width="3"/>
    `,
    bat: () => `
      <path d="M10 46 Q24 26 42 46 Q50 38 58 46 Q76 26 90 46 Q80 64 66 56 Q56 68 50 64 Q44 68 34 56 Q20 64 10 46 Z" fill="#6F5B78" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="42,36 45,24 50,35" fill="#6F5B78" stroke="#423125" stroke-width="2.4"/>
      <polygon points="58,36 55,24 50,35" fill="#6F5B78" stroke="#423125" stroke-width="2.4"/>
      <circle cx="50" cy="48" r="14" fill="#826C8C" stroke="#423125" stroke-width="2.8"/>
      <circle cx="45" cy="46" r="2.6" fill="#FFF"/><circle cx="55" cy="46" r="2.6" fill="#FFF"/>
      <circle cx="45" cy="46" r="1.3" fill="#423125"/><circle cx="55" cy="46" r="1.3" fill="#423125"/>
    `,
    fan: () => `
      <rect x="34" y="80" width="32" height="10" rx="5" fill="#68A6BC" stroke="#423125" stroke-width="3"/>
      <rect x="46" y="64" width="8" height="18" fill="#447D92" stroke="#423125" stroke-width="2.5"/>
      <circle cx="50" cy="42" r="26" fill="#E3F2F7" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="27" rx="7" ry="11" fill="#68A6BC"/><ellipse cx="50" cy="57" rx="7" ry="11" fill="#68A6BC"/>
      <ellipse cx="35" cy="42" rx="11" ry="7" fill="#68A6BC"/><ellipse cx="65" cy="42" rx="11" ry="7" fill="#68A6BC"/>
      <circle cx="50" cy="42" r="7" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
    `,
    pan: () => `
      <rect x="58" y="47" width="32" height="10" rx="5" fill="#7D5233" stroke="#423125" stroke-width="3"/>
      <circle cx="40" cy="52" r="26" fill="#5E6970" stroke="#423125" stroke-width="3"/>
      <circle cx="40" cy="52" r="19" fill="#7E8A91"/>
      <circle cx="38" cy="52" r="11" fill="#FFFDF8"/><circle cx="38" cy="52" r="5" fill="#F2C04B"/>
    `,
    van: () => `
      <path d="M14 66 L14 40 Q14 30 24 30 L64 30 L84 48 L84 66 Z" fill="#68A6BC" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <rect x="22" y="38" width="18" height="14" rx="3" fill="#FFF8EC" stroke="#423125" stroke-width="2.2"/>
      <polygon points="46,38 62,38 72,52 46,52" fill="#FFF8EC" stroke="#423125" stroke-width="2.2"/>
      <circle cx="29" cy="68" r="10" fill="#423125"/><circle cx="29" cy="68" r="4.5" fill="#E8DCC7"/>
      <circle cx="71" cy="68" r="10" fill="#423125"/><circle cx="71" cy="68" r="4.5" fill="#E8DCC7"/>
    `,
    pig: () => `
      <polygon points="24,38 22,20 39,29" fill="#F2A4A8" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="76,38 78,20 61,29" fill="#F2A4A8" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="54" r="31" fill="#F7B8BC" stroke="#423125" stroke-width="3"/>
      <circle cx="38" cy="46" r="3.8" fill="#423125"/><circle cx="62" cy="46" r="3.8" fill="#423125"/>
      <ellipse cx="50" cy="60" rx="14" ry="10" fill="#F0949A" stroke="#423125" stroke-width="2.5"/>
      <circle cx="45" cy="60" r="2.6" fill="#423125"/><circle cx="55" cy="60" r="2.6" fill="#423125"/>
    `,
    wig: () => `
      <path d="M22 68 C16 32 34 18 50 18 C66 18 84 32 78 68 C72 76 62 72 64 56 C64 42 36 42 36 56 C38 72 28 76 22 68 Z" fill="#D98B4C" stroke="#423125" stroke-width="3"/>
      <circle cx="26" cy="52" r="9" fill="#E8A262" stroke="#423125" stroke-width="2.4"/>
      <circle cx="74" cy="52" r="9" fill="#E8A262" stroke="#423125" stroke-width="2.4"/>
      <path d="M36 32 Q50 24 64 32" fill="none" stroke="#FFF2D0" stroke-width="3" stroke-linecap="round"/>
    `,
    zip: () => `
      <rect x="38" y="12" width="24" height="76" rx="6" fill="#E3F2F7" stroke="#423125" stroke-width="3"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke="#423125" stroke-width="3" stroke-dasharray="4 4"/>
      <rect x="42" y="34" width="16" height="14" rx="4" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
      <rect x="45" y="48" width="10" height="20" rx="5" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
    `,
    dog: () => `
      <ellipse cx="22" cy="50" rx="11" ry="22" transform="rotate(14 22 50)" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
      <ellipse cx="78" cy="50" rx="11" ry="22" transform="rotate(-14 78 50)" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="54" rx="28" ry="27" fill="#D9A36C" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="63" rx="15" ry="11" fill="#F7E3C6"/>
      <circle cx="39" cy="48" r="3.8" fill="#423125"/><circle cx="61" cy="48" r="3.8" fill="#423125"/>
      <ellipse cx="50" cy="58" rx="6" ry="4.5" fill="#423125"/>
      <path d="M44 66 Q50 72 56 66" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
    `,
    log: () => `
      <rect x="14" y="40" width="64" height="30" rx="14" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
      <ellipse cx="76" cy="55" rx="10" ry="15" fill="#E8CEAA" stroke="#423125" stroke-width="3"/>
      <ellipse cx="76" cy="55" rx="4.5" ry="7" fill="none" stroke="#9E6B43" stroke-width="2"/>
      <path d="M26 50 L54 50 M32 60 L58 60" stroke="#754C2C" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 40 Q48 26 58 26 Q56 36 44 40 Z" fill="#6AA36B" stroke="#423125" stroke-width="2.2"/>
    `,
    frog: () => `
      <circle cx="34" cy="34" r="11" fill="#6EB36B" stroke="#423125" stroke-width="3"/>
      <circle cx="66" cy="34" r="11" fill="#6EB36B" stroke="#423125" stroke-width="3"/>
      <circle cx="34" cy="34" r="5" fill="#FFF"/><circle cx="34" cy="34" r="2.5" fill="#423125"/>
      <circle cx="66" cy="34" r="5" fill="#FFF"/><circle cx="66" cy="34" r="2.5" fill="#423125"/>
      <ellipse cx="50" cy="58" rx="32" ry="23" fill="#6EB36B" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="20" ry="11" fill="#C9E8BF"/>
      <path d="M35 58 Q50 68 65 58" fill="none" stroke="#423125" stroke-width="2.8" stroke-linecap="round"/>
    `,
    box: () => `
      <polygon points="50,18 84,34 50,50 16,34" fill="#E8C28B" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="16,34 50,50 50,84 16,68" fill="#D4A468" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="84,34 50,50 50,84 84,68" fill="#BE8A4F" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
    `,
    mop: () => `
      <line x1="50" y1="12" x2="50" y2="54" stroke="#B57B4C" stroke-width="7" stroke-linecap="round"/>
      <rect x="34" y="48" width="32" height="11" rx="4" fill="#5B98C4" stroke="#423125" stroke-width="2.5"/>
      <path d="M26 59 L20 84 M34 59 L31 86 M44 59 L43 86 M56 59 L57 86 M66 59 L69 86 M74 59 L80 84" stroke="#E5D4B7" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 59 L20 84 M34 59 L31 86 M44 59 L43 86 M56 59 L57 86 M66 59 L69 86 M74 59 L80 84" stroke="#423125" stroke-width="1.8" stroke-linecap="round"/>
    `,
    top: () => `
      <rect x="46" y="14" width="8" height="16" rx="4" fill="#423125"/>
      <polygon points="20,44 80,44 50,86" fill="#E06055" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="50" cy="44" rx="30" ry="11" fill="#F2C04B" stroke="#423125" stroke-width="3"/>
      <line x1="30" y1="58" x2="70" y2="58" stroke="#FFF8EC" stroke-width="4"/>
    `,
    pot: () => `
      <path d="M24 44 L76 44 L72 78 Q50 86 28 78 Z" fill="#5E6970" stroke="#423125" stroke-width="3"/>
      <path d="M14 52 L24 52 M76 52 L86 52" stroke="#423125" stroke-width="5" stroke-linecap="round"/>
      <path d="M22 44 Q50 26 78 44 Z" fill="#7D8C94" stroke="#423125" stroke-width="3"/>
      <circle cx="50" cy="27" r="6" fill="#E06D5E" stroke="#423125" stroke-width="2.5"/>
    `,
    bus: () => `
      <rect x="12" y="28" width="76" height="42" rx="10" fill="#E06055" stroke="#423125" stroke-width="3"/>
      <rect x="20" y="36" width="16" height="14" rx="3" fill="#FFF8EC" stroke="#423125" stroke-width="2.2"/>
      <rect x="42" y="36" width="16" height="14" rx="3" fill="#FFF8EC" stroke="#423125" stroke-width="2.2"/>
      <rect x="64" y="36" width="16" height="14" rx="3" fill="#FFF8EC" stroke="#423125" stroke-width="2.2"/>
      <circle cx="28" cy="72" r="9" fill="#423125"/><circle cx="28" cy="72" r="4" fill="#FFF8EC"/>
      <circle cx="72" cy="72" r="9" fill="#423125"/><circle cx="72" cy="72" r="4" fill="#FFF8EC"/>
    `,
    cup: () => `
      <path d="M70 40 C86 40 86 64 68 64" fill="none" stroke="#423125" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 32 L72 32 L66 78 Q47 84 28 78 Z" fill="#F2C04B" stroke="#423125" stroke-width="3"/>
      <line x1="25" y1="48" x2="69" y2="48" stroke="#E06D5E" stroke-width="6"/>
    `,
    bug: () => `
      <circle cx="50" cy="56" r="26" fill="#DE564B" stroke="#423125" stroke-width="3"/>
      <path d="M33 36 C38 22 62 22 67 36 Z" fill="#423125"/>
      <line x1="50" y1="36" x2="50" y2="82" stroke="#423125" stroke-width="3"/>
      <circle cx="38" cy="50" r="4.5" fill="#423125"/><circle cx="62" cy="50" r="4.5" fill="#423125"/>
      <circle cx="40" cy="66" r="4" fill="#423125"/><circle cx="60" cy="66" r="4" fill="#423125"/>
    `,
    rug: () => `
      <rect x="16" y="28" width="68" height="44" rx="6" fill="#E06D5E" stroke="#423125" stroke-width="3"/>
      <rect x="24" y="36" width="52" height="28" rx="4" fill="#F2C04B" stroke="#423125" stroke-width="2.2"/>
      <polygon points="50,40 62,50 50,60 38,50" fill="#5C8E60"/>
      <path d="M10 34 L16 34 M10 50 L16 50 M10 66 L16 66 M84 34 L90 34 M84 50 L90 50 M84 66 L90 66" stroke="#423125" stroke-width="2.8" stroke-linecap="round"/>
    `,
    bun: () => `
      <path d="M16 66 C16 34 84 34 84 66 Q84 74 74 74 L26 74 Q16 74 16 66 Z" fill="#E5AE65" stroke="#423125" stroke-width="3"/>
      <ellipse cx="38" cy="48" rx="3.5" ry="1.8" transform="rotate(-15 38 48)" fill="#FFF8EC"/>
      <ellipse cx="52" cy="44" rx="3.5" ry="1.8" fill="#FFF8EC"/>
      <ellipse cx="64" cy="50" rx="3.5" ry="1.8" transform="rotate(15 64 50)" fill="#FFF8EC"/>
    `,
    bed: () => `
      <rect x="14" y="34" width="10" height="46" rx="4" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
      <rect x="76" y="48" width="10" height="32" rx="4" fill="#9E6B43" stroke="#423125" stroke-width="3"/>
      <rect x="24" y="48" width="18" height="12" rx="5" fill="#FFFDF8" stroke="#423125" stroke-width="2.5"/>
      <rect x="24" y="56" width="52" height="16" rx="4" fill="#68A6BC" stroke="#423125" stroke-width="3"/>
    `,
    hen: () => `
      <path d="M36 22 Q40 12 45 20 Q50 12 55 22" fill="#DE564B" stroke="#423125" stroke-width="2.2"/>
      <ellipse cx="52" cy="56" rx="28" ry="22" fill="#F9E9D0" stroke="#423125" stroke-width="3"/>
      <circle cx="38" cy="36" r="14" fill="#F9E9D0" stroke="#423125" stroke-width="3"/>
      <polygon points="24,35 16,39 25,42" fill="#F2B84B" stroke="#423125" stroke-width="2"/>
      <circle cx="35" cy="34" r="2.8" fill="#423125"/>
      <path d="M44 54 Q58 46 66 58 Q56 66 44 54 Z" fill="#E6C99E" stroke="#423125" stroke-width="2.2"/>
      <path d="M44 77 L44 88 M58 77 L58 88" stroke="#E69A28" stroke-width="3.5" stroke-linecap="round"/>
    `,
    pen: () => `
      <g transform="rotate(35 50 50)">
        <rect x="43" y="16" width="14" height="54" rx="5" fill="#5B98C4" stroke="#423125" stroke-width="3"/>
        <polygon points="43,70 57,70 50,86" fill="#F6DFC2" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="48,80 52,80 50,86" fill="#423125"/>
        <rect x="43" y="16" width="14" height="12" rx="3" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
      </g>
    `,
    jet: () => `
      <path d="M14 54 L42 44 L56 18 L66 18 L58 44 L84 44 L90 50 L84 56 L58 56 L66 82 L56 82 L42 56 Z" fill="#68A6BC" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="68" cy="50" r="4" fill="#FFF8EC"/>
    `,
    ship: () => `
      <line x1="50" y1="16" x2="50" y2="58" stroke="#7D5233" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="50,18 78,52 50,52" fill="#FFF8EC" stroke="#423125" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="46,24 24,52 46,52" fill="#F2C04B" stroke="#423125" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M16 58 L84 58 L74 78 L26 78 Z" fill="#E06055" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <path d="M12 82 Q30 75 50 82 T88 82" fill="none" stroke="#5B98C4" stroke-width="4" stroke-linecap="round"/>
    `,
    fish: () => `
      <polygon points="68,50 88,32 88,68" fill="#EB8F46" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="44" cy="50" rx="28" ry="19" fill="#F4A356" stroke="#423125" stroke-width="3"/>
      <circle cx="30" cy="46" r="3.6" fill="#423125"/>
      <path d="M44 36 Q50 50 44 64 M56 38 Q61 50 56 62" fill="none" stroke="#FFF8EC" stroke-width="3" stroke-linecap="round"/>
    `,
    bee: () => `
      <ellipse cx="44" cy="30" rx="12" ry="14" fill="#DDF1F8" stroke="#423125" stroke-width="2.5"/>
      <ellipse cx="60" cy="30" rx="12" ry="14" fill="#DDF1F8" stroke="#423125" stroke-width="2.5"/>
      <ellipse cx="52" cy="56" rx="28" ry="19" fill="#F6C84C" stroke="#423125" stroke-width="3"/>
      <line x1="46" y1="38" x2="46" y2="74" stroke="#423125" stroke-width="6"/>
      <line x1="60" y1="39" x2="60" y2="73" stroke="#423125" stroke-width="6"/>
      <circle cx="34" cy="52" r="3.2" fill="#423125"/>
    `,
    tree: () => `
      <rect x="42" y="58" width="16" height="30" rx="4" fill="#8C5B38" stroke="#423125" stroke-width="3"/>
      <circle cx="50" cy="36" r="24" fill="#5C8E60" stroke="#423125" stroke-width="3"/>
      <circle cx="33" cy="48" r="16" fill="#6AA36B" stroke="#423125" stroke-width="3"/>
      <circle cx="67" cy="48" r="16" fill="#6AA36B" stroke="#423125" stroke-width="3"/>
    `,
    moon: () => `
      <path d="M62 18 A32 32 0 1 0 78 72 A24 24 0 1 1 62 18 Z" fill="#F6CA53" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="72" cy="30" r="4" fill="#FFE694"/>
    `,
    duck: () => `
      <ellipse cx="52" cy="62" rx="26" ry="18" fill="#F6CA53" stroke="#423125" stroke-width="3"/>
      <circle cx="34" cy="38" r="15" fill="#F6CA53" stroke="#423125" stroke-width="3"/>
      <ellipse cx="18" cy="41" rx="8" ry="4.5" fill="#EB8F46" stroke="#423125" stroke-width="2.5"/>
      <circle cx="31" cy="35" r="3" fill="#423125"/>
      <path d="M46 58 Q60 52 68 62 Q58 69 46 58 Z" fill="#E6B032" stroke="#423125" stroke-width="2.2"/>
    `,
    sock: () => `
      <path d="M36 16 L60 16 L60 54 C60 66 56 72 42 78 L28 82 C18 84 14 70 24 64 L36 58 Z" fill="#5B98C4" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <rect x="36" y="16" width="24" height="11" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
      <line x1="36" y1="38" x2="60" y2="38" stroke="#FFF8EC" stroke-width="5"/>
    `,
    chick: () => `
      <circle cx="50" cy="58" r="24" fill="#FCE068" stroke="#423125" stroke-width="3"/>
      <circle cx="50" cy="35" r="17" fill="#FCE068" stroke="#423125" stroke-width="3"/>
      <circle cx="43" cy="33" r="2.8" fill="#423125"/><circle cx="57" cy="33" r="2.8" fill="#423125"/>
      <polygon points="46,38 54,38 50,45" fill="#EB8F46" stroke="#423125" stroke-width="2"/>
      <path d="M42 82 L42 90 M58 82 L58 90" stroke="#EB8F46" stroke-width="3.2" stroke-linecap="round"/>
    `,
    thumb: () => `
      <rect x="26" y="44" width="46" height="36" rx="14" fill="#F4C7A1" stroke="#423125" stroke-width="3"/>
      <rect x="40" y="16" width="16" height="36" rx="8" fill="#F4C7A1" stroke="#423125" stroke-width="3"/>
      <line x1="56" y1="54" x2="72" y2="54" stroke="#423125" stroke-width="2.2"/>
      <line x1="56" y1="64" x2="72" y2="64" stroke="#423125" stroke-width="2.2"/>
    `,
    igloo: () => `
      <path d="M14 74 A36 36 0 0 1 86 74 Z" fill="#E3F2F7" stroke="#423125" stroke-width="3"/>
      <path d="M22 56 L78 56 M32 42 L68 42" stroke="#9AC6D9" stroke-width="2.2"/>
      <path d="M38 74 A12 14 0 0 1 62 74 Z" fill="#447D92" stroke="#423125" stroke-width="3"/>
    `,
    kite: () => `
      <polygon points="50,12 76,42 50,74 24,42" fill="#E06055" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="50,12 76,42 50,42" fill="#F2C04B"/>
      <polygon points="50,42 24,42 50,74" fill="#5B98C4"/>
      <path d="M50 74 Q42 84 56 90" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
    `,
    egg: () => `
      <path d="M50 16 C32 16 24 44 24 60 C24 78 36 86 50 86 C64 86 76 78 76 60 C76 44 68 16 50 16 Z" fill="#FFF3DC" stroke="#423125" stroke-width="3"/>
      <ellipse cx="40" cy="42" rx="5" ry="11" transform="rotate(-12 40 42)" fill="#FFFFFF" opacity="0.8"/>
    `,
    octopus: () => `
      <circle cx="50" cy="38" r="24" fill="#A982C9" stroke="#423125" stroke-width="3"/>
      <path d="M26 56 Q20 76 30 82 M40 60 Q38 80 46 84 M60 60 Q62 80 54 84 M74 56 Q80 76 70 82" fill="none" stroke="#A982C9" stroke-width="9" stroke-linecap="round"/>
      <circle cx="42" cy="38" r="3.6" fill="#423125"/><circle cx="58" cy="38" r="3.6" fill="#423125"/>
      <path d="M44 46 Q50 51 56 46" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
    `,
    umbrella: () => `
      <path d="M50 48 L50 80 Q50 88 42 86" fill="none" stroke="#7D5233" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M14 52 A36 34 0 0 1 86 52 Q74 44 62 52 Q50 44 38 52 Q26 44 14 52 Z" fill="#E06D5E" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <line x1="50" y1="18" x2="50" y2="12" stroke="#423125" stroke-width="4" stroke-linecap="round"/>
    `,
    yak: () => `
      <path d="M24 30 Q14 16 26 16 M76 30 Q86 16 74 16" fill="none" stroke="#E8DCC7" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="50" cy="56" rx="30" ry="26" fill="#7D5233" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="68" rx="14" ry="9" fill="#B58963"/>
      <circle cx="38" cy="49" r="3.5" fill="#FFF"/><circle cx="38" cy="49" r="1.8" fill="#423125"/>
      <circle cx="62" cy="49" r="3.5" fill="#FFF"/><circle cx="62" cy="49" r="1.8" fill="#423125"/>
    `,
    queen: () => `
      <path d="M18 68 L26 28 L42 46 L50 22 L58 46 L74 28 L82 68 Z" fill="#F2C04B" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <rect x="18" y="66" width="64" height="14" rx="5" fill="#E06055" stroke="#423125" stroke-width="3"/>
      <circle cx="50" cy="54" r="5" fill="#5B98C4"/>
    `,
    tiger: () => `
      <circle cx="26" cy="28" r="11" fill="#EB8F46" stroke="#423125" stroke-width="3"/>
      <circle cx="74" cy="28" r="11" fill="#EB8F46" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="54" rx="31" ry="28" fill="#F29B4B" stroke="#423125" stroke-width="3"/>
      <path d="M50 26 L50 38 M42 28 L44 36 M58 28 L56 36 M20 50 L30 52 M80 50 L70 52" stroke="#423125" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="38" cy="49" r="3.8" fill="#423125"/><circle cx="62" cy="49" r="3.8" fill="#423125"/>
      <ellipse cx="50" cy="64" rx="14" ry="10" fill="#FFF8EC"/>
      <polygon points="46,59 54,59 50,64" fill="#423125"/>
    `,
    lemon: () => `
      <ellipse cx="50" cy="54" rx="34" ry="24" transform="rotate(-12 50 54)" fill="#F9DC5C" stroke="#423125" stroke-width="3"/>
      <path d="M62 31 C70 20 82 22 78 33 C70 36 65 35 62 31 Z" fill="#6AA36B" stroke="#423125" stroke-width="2.4"/>
    `,
    drum: () => `
      <rect x="18" y="34" width="64" height="44" rx="8" fill="#E06055" stroke="#423125" stroke-width="3"/>
      <ellipse cx="50" cy="34" rx="32" ry="11" fill="#FFF8EC" stroke="#423125" stroke-width="3"/>
      <path d="M22 44 L36 74 L50 44 L64 74 L78 44" fill="none" stroke="#F2C04B" stroke-width="3.5" stroke-linejoin="round"/>
    `,
    bell: () => `
      <path d="M50 18 C32 18 24 38 24 58 L16 70 L84 70 L76 58 C76 38 68 18 50 18 Z" fill="#F2C04B" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="76" r="8" fill="#C88C1F" stroke="#423125" stroke-width="2.5"/>
    `,
    apple: () => `
      <path d="M50 30 C32 22 18 37 21 58 C24 78 39 87 50 82 C61 87 76 78 79 58 C82 37 68 22 50 30 Z" fill="#DE564B" stroke="#423125" stroke-width="3"/>
      <path d="M50 31 Q52 17 58 13" fill="none" stroke="#6B442A" stroke-width="4" stroke-linecap="round"/>
      <path d="M52 24 C63 14 75 18 71 29 C63 32 56 29 52 24 Z" fill="#6AA36B" stroke="#423125" stroke-width="2.2"/>
    `,
    flower: () => `
      <circle cx="50" cy="27" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
      <circle cx="72" cy="43" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
      <circle cx="64" cy="68" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
      <circle cx="36" cy="68" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
      <circle cx="28" cy="43" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="14" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
    `,
    basket: () => `
      <path d="M28 45 C28 16 72 16 72 45" fill="none" stroke="#8C6239" stroke-width="6" stroke-linecap="round"/>
      <path d="M18 45 L82 45 L74 82 Q50 88 26 82 Z" fill="#DF9C52" stroke="#423125" stroke-width="3"/>
      <rect x="15" y="40" width="70" height="10" rx="5" fill="#F2C98A" stroke="#423125" stroke-width="2.5"/>
    `,
    acorn: () => `
      <path d="M27 46 C27 72 40 84 50 88 C60 84 73 72 73 46 Z" fill="#C98A4E" stroke="#423125" stroke-width="3"/>
      <path d="M21 48 C21 28 79 28 79 48 Z" fill="#7D5233" stroke="#423125" stroke-width="3"/>
      <path d="M50 29 L53 16" stroke="#423125" stroke-width="4.5" stroke-linecap="round"/>
    `,
    mushroom: () => `
      <path d="M38 52 L35 84 Q50 88 65 84 L62 52 Z" fill="#F9EEDB" stroke="#423125" stroke-width="3"/>
      <path d="M15 55 C15 24 85 24 85 55 Z" fill="#DE5E53" stroke="#423125" stroke-width="3"/>
      <circle cx="36" cy="40" r="6" fill="#FFF8EC"/><circle cx="58" cy="36" r="7" fill="#FFF8EC"/>
    `,
    blueberry: () => `
      <circle cx="50" cy="54" r="30" fill="#507DB8" stroke="#423125" stroke-width="3"/>
      <path d="M38 25 L44 19 L50 25 L56 19 L62 25 L56 30 L44 30 Z" fill="#365A8A" stroke="#423125" stroke-width="2.2"/>
    `,
    leaf: () => `
      <path d="M22 76 C22 36 48 16 80 18 C78 52 58 78 22 76 Z" fill="#6AA36B" stroke="#423125" stroke-width="3"/>
      <path d="M18 82 L68 30" stroke="#3E6E40" stroke-width="2.8" stroke-linecap="round"/>
    `,
    heart: () => `
      <path d="M50 84 C20 64 14 42 26 28 C36 17 48 25 50 34 C52 25 64 17 74 28 C86 42 80 64 50 84 Z" fill="#E06055" stroke="#9F372E" stroke-width="3.6" stroke-linejoin="round"/>
    `,
    star: () => `
      <polygon points="50,12 61,36 88,39 68,57 73,84 50,71 27,84 32,57 12,39 39,36" fill="#F2C04B" stroke="#B98416" stroke-width="3.5" stroke-linejoin="round"/>
    `
  };

  function hasItem(kind) {
    return Object.prototype.hasOwnProperty.call(ITEM_RENDERERS, kind);
  }

  function item(kind, opts) {
    const cls = (opts && opts.cls) || '';
    const fn = ITEM_RENDERERS[kind] || ITEM_RENDERERS.star;
    return wrapSvg(fn(), '0 0 100 100', cls);
  }

  function shape(kind, colorKey, scale, cls) {
    const p = PALETTE[colorKey] || PALETTE.yellow;
    const s = scale || 1;
    const tr = s === 1 ? '' : `transform="translate(50 50) scale(${s}) translate(-50 -50)"`;
    const inner = kind === 'star'
      ? `<polygon points="50,12 61,36 88,39 68,57 73,84 50,71 27,84 32,57 12,39 39,36" fill="${p.fill}" stroke="${p.stroke}" stroke-width="3.6" stroke-linejoin="round"/>`
      : `<circle cx="50" cy="50" r="34" fill="${p.fill}" stroke="${p.stroke}" stroke-width="4"/>`;
    return wrapSvg(`<g ${tr}>${inner}</g>`, '0 0 100 100', cls || '');
  }

  // Mini-Scene composer for Age 5 Decodable Mini-Sentences ("A red fox is on a log.")
  function renderMiniScene(scene) {
    const topInner = (ITEM_RENDERERS[scene.top] || ITEM_RENDERERS.cat)();
    const baseInner = (ITEM_RENDERERS[scene.base] || ITEM_RENDERERS.log)();
    if (scene.mode === 'in') {
      return wrapSvg(`
        <rect x="4" y="4" width="132" height="112" rx="18" fill="#F3F7EE"/>
        <g transform="translate(36, 12) scale(0.68)">${topInner}</g>
        <g transform="translate(28, 42) scale(0.82)">${baseInner}</g>
      `, '0 0 140 120');
    }
    return wrapSvg(`
      <rect x="4" y="4" width="132" height="112" rx="18" fill="#F3F7EE"/>
      <g transform="translate(26, 48) scale(0.84)">${baseInner}</g>
      <g transform="translate(36, 8) scale(0.68)">${topInner}</g>
    `, '0 0 140 120');
  }

  // ---------- 3. Die-Cut Phonics Stickers ----------
  function stickerBadge(innerSvg, bgColor, rimColor) {
    return wrapSvg(`
      <circle cx="50" cy="50" r="45" fill="#FFFDF8" stroke="#D8C6A8" stroke-width="3"/>
      <circle cx="50" cy="50" r="39" fill="${bgColor || '#FFF2D0'}" stroke="${rimColor || '#F2B84B'}" stroke-width="2.5"/>
      <g transform="translate(14 14) scale(0.72)">${innerSvg}</g>
    `);
  }

  function sticker(svgKey) {
    const map = {
      stk_sounds_3: () => stickerBadge(ITEM_RENDERERS.sun(), '#FFF2D0', '#F2B84B'),
      stk_sounds_4: () => stickerBadge(extractInner(mascot('bear')), '#F9EBD9', '#C68B59'),
      stk_sounds_5: () => stickerBadge(ITEM_RENDERERS.bell(), '#FCE6E2', '#E06D5E'),
      stk_begin_3: () => stickerBadge(ITEM_RENDERERS.snake(), '#E5F1E2', '#5C8E60'),
      stk_begin_4: () => stickerBadge(ITEM_RENDERERS.acorn(), '#F4E8D4', '#C98A4E'),
      stk_begin_5: () => stickerBadge(extractInner(mascot('squirrel')), '#FCEAD6', '#DF8C57'),
      stk_blend_3: () => stickerBadge(ITEM_RENDERERS.cat(), '#FCEAD6', '#EB9C52'),
      stk_blend_4: () => stickerBadge(ITEM_RENDERERS.bus(), '#FCE6E2', '#E06055'),
      stk_blend_5: () => stickerBadge(extractInner(mascot('owl')), '#EFE5D6', '#8C6B54'),
      stk_rhyme_3: () => stickerBadge(ITEM_RENDERERS.hat(), '#E3F2F7', '#5B98C4'),
      stk_rhyme_4: () => stickerBadge(extractInner(mascot('bunny')), '#FFF4E6', '#E07D77'),
      stk_rhyme_5: () => stickerBadge(ITEM_RENDERERS.bee(), '#FFF2D0', '#F2B84B'),
      stk_vowel_3: () => stickerBadge(ITEM_RENDERERS.drum(), '#FCE6E2', '#E06055'),
      stk_vowel_4: () => stickerBadge(ITEM_RENDERERS.cup(), '#FFF2D0', '#F2C04B'),
      stk_vowel_5: () => stickerBadge(extractInner(mascot('fox')), '#FBE8D6', '#EA8545'),
      stk_sight_3: () => stickerBadge(ITEM_RENDERERS.moon(), '#E3F2F7', '#5B98C4'),
      stk_sight_4: () => stickerBadge(ITEM_RENDERERS.heart(), '#FCE6E2', '#E06055'),
      stk_sight_5: () => stickerBadge(ITEM_RENDERERS.ship(), '#E3F2F7', '#68A6BC'),

      stk_ms_first: () => wrapSvg(`
        <polygon points="50,6 62,33 92,36 70,56 76,86 50,71 24,86 30,56 8,36 38,33" fill="#F2C04B" stroke="#423125" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="50" cy="50" r="18" fill="#FFFDF8"/><text x="50" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#5C8E60">★</text>
      `),
      stk_ms_six: () => wrapSvg(`
        <circle cx="50" cy="50" r="44" fill="#5C8E60" stroke="#423125" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="35" fill="#FFF8EC"/>
        <text x="50" y="59" text-anchor="middle" font-size="26" font-weight="900" fill="#C88C1F">★6</text>
      `),
      stk_ms_all_ages: () => stickerBadge(ITEM_RENDERERS.queen(), '#FFF2D0', '#F2B84B'),

      // 12 Random Forest Decor Stickers
      dec_daisy: () => stickerBadge(ITEM_RENDERERS.flower(), '#FFFDF8', '#F2C04B'),
      dec_mushroom: () => stickerBadge(ITEM_RENDERERS.mushroom(), '#FFFDF8', '#DE5E53'),
      dec_ladybug: () => stickerBadge(ITEM_RENDERERS.bug(), '#FFFDF8', '#DE564B'),
      dec_acorn: () => stickerBadge(ITEM_RENDERERS.acorn(), '#FFF8EC', '#C98A4E'),
      dec_star: () => shape('star', 'yellow'),
      dec_snail: () => wrapSvg(`
        <path d="M18 72 Q52 78 82 68 Q86 60 76 58 L28 60 Q14 62 18 72 Z" fill="#E8C98E" stroke="#423125" stroke-width="3"/>
        <circle cx="44" cy="48" r="21" fill="#D98B5F" stroke="#423125" stroke-width="3"/>
        <path d="M44 48 m-10 0 a10 10 0 1 1 18 5 a6 6 0 1 1 -10 -3" fill="none" stroke="#FFF8EC" stroke-width="3" stroke-linecap="round"/>
      `),
      dec_dandelion: () => wrapSvg(`
        <line x1="50" y1="86" x2="50" y2="44" stroke="#5C8E60" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="36" r="22" fill="#FFFDF8" stroke="#C9B18A" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="50" cy="36" r="9" fill="#F2C04B"/>
      `),
      dec_berries: () => stickerBadge(ITEM_RENDERERS.blueberry(), '#EFF6FC', '#507DB8'),
      dec_clover: () => wrapSvg(`
        <circle cx="38" cy="40" r="15" fill="#6AA36B" stroke="#3E6E40" stroke-width="2.5"/>
        <circle cx="62" cy="40" r="15" fill="#6AA36B" stroke="#3E6E40" stroke-width="2.5"/>
        <circle cx="38" cy="60" r="15" fill="#6AA36B" stroke="#3E6E40" stroke-width="2.5"/>
        <circle cx="62" cy="60" r="15" fill="#6AA36B" stroke="#3E6E40" stroke-width="2.5"/>
        <path d="M50 64 Q54 78 62 86" fill="none" stroke="#3E6E40" stroke-width="4" stroke-linecap="round"/>
      `),
      dec_butterfly: () => wrapSvg(`
        <ellipse cx="32" cy="42" rx="18" ry="15" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
        <ellipse cx="68" cy="42" rx="18" ry="15" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
        <ellipse cx="35" cy="64" rx="13" ry="11" fill="#68A6BC" stroke="#423125" stroke-width="2.5"/>
        <ellipse cx="65" cy="64" rx="13" ry="11" fill="#68A6BC" stroke="#423125" stroke-width="2.5"/>
        <rect x="46" y="28" width="8" height="44" rx="4" fill="#423125"/>
      `),
      dec_pinecone: () => wrapSvg(`
        <ellipse cx="50" cy="54" rx="22" ry="30" fill="#8C5B38" stroke="#423125" stroke-width="3"/>
        <path d="M34 42 Q50 50 66 42 M30 56 Q50 64 70 56 M34 70 Q50 77 66 70" fill="none" stroke="#D9B18A" stroke-width="2.5"/>
      `),
      dec_firefly: () => wrapSvg(`
        <ellipse cx="34" cy="42" rx="14" ry="8" transform="rotate(-20 34 42)" fill="#D9F0F7" stroke="#423125" stroke-width="2"/>
        <ellipse cx="66" cy="42" rx="14" ry="8" transform="rotate(20 66 42)" fill="#D9F0F7" stroke="#423125" stroke-width="2"/>
        <circle cx="50" cy="65" r="14" fill="#FFE27A" stroke="#C88C1F" stroke-width="2.5"/>
        <circle cx="50" cy="44" r="11" fill="#423125"/>
      `)
    };
    return (map[svgKey] || map.dec_star)();
  }

  function meadowBackdrop() {
    return `
      <svg class="meadow-backdrop" viewBox="0 0 800 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="105" cy="62" r="36" fill="#FFE28C"/>
        <ellipse cx="260" cy="58" rx="48" ry="18" fill="#FFFDF8" opacity="0.85"/>
        <ellipse cx="580" cy="50" rx="58" ry="20" fill="#FFFDF8" opacity="0.85"/>
        <path d="M0 175 Q220 115 440 165 T800 155 L800 320 L0 320 Z" fill="#A8CE8E"/>
        <path d="M0 215 Q260 170 520 215 T800 205 L800 320 L0 320 Z" fill="#92BD76"/>
        <polygon points="85,155 112,92 139,155" fill="#5C8E60"/>
        <rect x="107" y="155" width="10" height="20" fill="#7D5233"/>
        <polygon points="670,152 702,82 734,152" fill="#4E7E52"/>
        <rect x="697" y="152" width="10" height="22" fill="#7D5233"/>
        <polygon points="290,260 510,260 540,305 260,305" fill="#FCE6E2" stroke="#D9988E" stroke-width="2"/>
      </svg>
    `;
  }

  // ---------- 4. ALL 26 Single-Story Preschool Handwritten Lowercase SVG Glyphs (a–z) ----------
  // Four-line three-space coordinates inside 90-unit tall viewBox:
  //   Ascender top:  y = 15
  //   x-height mid:  y = 35
  //   Baseline:      y = 60
  //   Descender bot: y = 78
  const HANDWRITING_GLYPHS = {
    a: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 35 L 19 60', sx: 19, sy: 40 },
    b: { w: 24, d: 'M 5 15 L 5 60 M 5 44 C 5 35 19 35 19 47.5 C 19 60 5 60 5 52', sx: 5, sy: 15 },
    c: { w: 22, d: 'M 19 40 C 16 34 5 35 5 47.5 C 5 60 16 61 19 55', sx: 19, sy: 40 },
    d: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 15 L 19 60', sx: 19, sy: 40 },
    e: { w: 23, d: 'M 5 47 L 19 47 C 19 36 5 35 5 47.5 C 5 60 17 61 20 55', sx: 5, sy: 47 },
    f: { w: 18, d: 'M 15 20 C 15 14 7 14 7 23 L 7 60 M 3 35 L 15 35', sx: 15, sy: 20 },
    g: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 35 L 19 71 C 19 79 8 79 6 73', sx: 19, sy: 40 },
    h: { w: 22, d: 'M 5 15 L 5 60 M 5 44 C 5 35 18 35 18 44 L 18 60', sx: 5, sy: 15 },
    i: { w: 11, d: 'M 5.5 35 L 5.5 60 M 5.5 25 L 5.5 25.5', sx: 5.5, sy: 35 },
    j: { w: 15, d: 'M 10 35 L 10 71 C 10 79 3 79 2 74 M 10 25 L 10 25.5', sx: 10, sy: 35 },
    k: { w: 21, d: 'M 5 15 L 5 60 M 17 35 L 6 48 L 18 60', sx: 5, sy: 15 },
    l: { w: 11, d: 'M 5.5 15 L 5.5 60', sx: 5.5, sy: 15 },
    m: { w: 33, d: 'M 4 35 L 4 60 M 4 44 C 4 35 16 35 16 44 L 16 60 M 16 44 C 16 35 28 35 28 44 L 28 60', sx: 4, sy: 35 },
    n: { w: 22, d: 'M 5 35 L 5 60 M 5 44 C 5 35 18 35 18 44 L 18 60', sx: 5, sy: 35 },
    o: { w: 24, d: 'M 12 35 C 4 35 4 60 12 60 C 20 60 20 35 12 35', sx: 12, sy: 35 },
    p: { w: 24, d: 'M 5 35 L 5 78 M 5 44 C 5 35 19 35 19 47.5 C 19 60 5 60 5 52', sx: 5, sy: 35 },
    q: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 35 L 19 78 L 23 73', sx: 19, sy: 40 },
    r: { w: 17, d: 'M 5 35 L 5 60 M 5 44 C 5 36 12 35 15 38', sx: 5, sy: 35 },
    s: { w: 21, d: 'M 17 39 C 15 34 5 34 5 41 C 5 48 18 47 18 54 C 18 61 6 61 4 56', sx: 17, sy: 39 },
    t: { w: 16, d: 'M 8 18 L 8 56 C 8 60 12 60 14 59 M 3 35 L 14 35', sx: 8, sy: 18 },
    u: { w: 22, d: 'M 5 35 L 5 51 C 5 60 18 60 18 51 M 18 35 L 18 60', sx: 5, sy: 35 },
    v: { w: 21, d: 'M 3 35 L 10.5 60 L 18 35', sx: 3, sy: 35 },
    w: { w: 30, d: 'M 3 35 L 8.5 60 L 15 41 L 21.5 60 L 27 35', sx: 3, sy: 35 },
    x: { w: 20, d: 'M 4 35 L 16 60 M 16 35 L 4 60', sx: 4, sy: 35 },
    y: { w: 22, d: 'M 4 35 L 11 58 M 18 35 L 9 71 C 7 78 4 79 2 77', sx: 4, sy: 35 },
    z: { w: 20, d: 'M 4 35 L 16 35 L 4 60 L 16 60', sx: 4, sy: 35 }
  };

  /**
   * Renders an in-game single-story handwritten lowercase SVG letter or digraph tile
   * (100% consistent with A4 tracing sheet letterforms, including single-story a and g!)
   * Supports Montessori Red Vowel (#C84336) / Blue Consonant (#2B6B9E) + Sound Button (● or ▬).
   */
  function renderLetterTileSvg(grapheme, opts) {
    const options = Object.assign({ usePhonicsColors: true, showSoundButton: true, size: 64 }, opts);
    const str = String(grapheme || '').toLowerCase();
    const chars = Array.from(str);
    const isDigraph = chars.length >= 2;
    const isVowel = str === 'ee' || str === 'oo' || (chars.length === 1 && 'aeiou'.includes(chars[0]));
    const strokeColor = !options.usePhonicsColors ? '#423125' : isVowel ? '#C84336' : '#2B6B9E';

    const gap = 2;
    const totalW = chars.reduce((acc, ch) => acc + ((HANDWRITING_GLYPHS[ch] && HANDWRITING_GLYPHS[ch].w) || 20), 0) + Math.max(0, chars.length - 1) * gap;
    const padX = 10;
    const vbW = Math.max(46, totalW + padX * 2);
    let x = (vbW - totalW) / 2;
    let paths = '';
    chars.forEach((ch) => {
      const g = HANDWRITING_GLYPHS[ch];
      if (g) {
        paths += `<g transform="translate(${x.toFixed(1)}, 0)"><path d="${g.d}" fill="none" stroke="${strokeColor}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        x += g.w + gap;
      }
    });

    let soundBtn = '';
    if (options.showSoundButton) {
      if (isDigraph) {
        soundBtn = `<rect x="${(vbW / 2 - 16).toFixed(1)}" y="74" width="32" height="5.5" rx="2.75" fill="${strokeColor}" opacity="0.85"/>`;
      } else {
        soundBtn = `<circle cx="${(vbW / 2).toFixed(1)}" cy="77" r="4" fill="${strokeColor}" opacity="0.85"/>`;
      }
    }

    return `<svg class="hw-letter-svg" viewBox="0 10 ${vbW.toFixed(1)} 78" style="height:${options.size}px;width:auto;max-width:100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${grapheme}">${paths}${soundBtn}</svg>`;
  }

  /**
   * Renders a full four-line three-space SVG strip for a letter or CVC word:
   *   [1 Solid Model] + [Dotted Tracing Guides with start dots] + [Blank 4-line space]
   */
  function renderFourLineTracingStrip(text, inkSaver, opts) {
    const letters = Array.from(String(text).toLowerCase());
    const topColor = inkSaver ? '#9E9E9E' : '#4E86B8';
    const midColor = inkSaver ? '#B8B8B8' : '#7BA8CF';
    const baseColor = inkSaver ? '#333333' : '#D64545';
    const botColor = inkSaver ? '#9E9E9E' : '#4E86B8';

    const usePhonics = opts && opts.usePhonicsColors && !inkSaver;
    const defaultModel = inkSaver ? '#1A1A1A' : '#3B2B20';
    const traceStroke = inkSaver ? '#8A8A8A' : '#8C847A';
    const startDotFill = inkSaver ? '#333333' : '#E06D5E';

    const stripWidth = 540;
    const letterGap = 2.5;
    const isSingle = letters.length === 1;

    function measureWord() {
      return letters.reduce((acc, ch) => acc + ((HANDWRITING_GLYPHS[ch] && HANDWRITING_GLYPHS[ch].w) || 18) + letterGap, 0);
    }

    function drawWordAt(startX, mode) {
      let x = startX;
      let out = '';
      letters.forEach((ch) => {
        const g = HANDWRITING_GLYPHS[ch];
        if (!g) {
          x += 18;
          return;
        }
        const modelColor = usePhonics ? ('aeiou'.includes(ch) ? '#C84336' : '#2B6B9E') : defaultModel;
        if (mode === 'solid') {
          out += `<g transform="translate(${x},0)"><path d="${g.d}" fill="none" stroke="${modelColor}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        } else {
          out += `<g transform="translate(${x},0)">
            <path d="${g.d}" fill="none" stroke="${traceStroke}" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.6 4.4"/>
            <circle cx="${g.sx}" cy="${g.sy}" r="2.4" fill="${startDotFill}"/>
          </g>`;
        }
        x += g.w + letterGap;
      });
      return out;
    }

    const wLen = measureWord();
    const slotW = isSingle ? 72 : Math.max(wLen + 32, 130);
    const traceRepeats = isSingle ? 4 : 2;
    let drawn = drawWordAt(12, 'solid');
    for (let i = 1; i <= traceRepeats; i++) {
      const nextX = 12 + i * slotW;
      if (nextX + wLen < stripWidth - 68) {
        drawn += drawWordAt(nextX, 'trace');
      }
    }

    return `
      <svg class="tracing-svg-strip" viewBox="0 0 ${stripWidth} 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tracing lines for ${text}">
        <line x1="0" y1="15" x2="${stripWidth}" y2="15" stroke="${topColor}" stroke-width="1.3"/>
        <line x1="0" y1="35" x2="${stripWidth}" y2="35" stroke="${midColor}" stroke-width="1.2" stroke-dasharray="5 4"/>
        <line x1="0" y1="60" x2="${stripWidth}" y2="60" stroke="${baseColor}" stroke-width="1.9"/>
        <line x1="0" y1="78" x2="${stripWidth}" y2="78" stroke="${botColor}" stroke-width="1.3"/>
        ${drawn}
      </svg>
    `;
  }

  MF.SVGs = {
    PALETTE,
    mascot,
    hasItem,
    item,
    shape,
    renderMiniScene,
    sticker,
    meadowBackdrop,
    HANDWRITING_GLYPHS,
    renderLetterTileSvg,
    renderFourLineTracingStrip
  };
})(typeof window !== 'undefined' ? window : globalThis);
