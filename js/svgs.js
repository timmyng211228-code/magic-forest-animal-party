/* ==========================================================================
   Storybook Vector SVG Library
   - Forest Animal Mascots (Bear, Bunny, Owl, Sleepy Owl, Squirrel, Fox)
   - Fruits, Cookies, Picnic Objects, Baskets, Geometric Shapes
   - 33 Die-Cut Stickers (18 Main + 3 Milestones + 12 Forest Decor)
   - Meadow Canvas Backdrop
   - 15 Single-Story Preschool Handwritten SVG Letter Glyphs (a,e,f,g,h,i,n,o,r,s,t,u,v,w,x)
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
          <circle cx="38" cy="49" r="4.2" fill="#423125"/>
          <circle cx="39.5" cy="47.5" r="1.4" fill="#FFF"/>
          <circle cx="62" cy="49" r="4.2" fill="#423125"/>
          <circle cx="63.5" cy="47.5" r="1.4" fill="#FFF"/>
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
          <circle cx="38" cy="55" r="4" fill="#423125"/>
          <circle cx="39.3" cy="53.6" r="1.3" fill="#FFF"/>
          <circle cx="62" cy="55" r="4" fill="#423125"/>
          <circle cx="63.3" cy="53.6" r="1.3" fill="#FFF"/>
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
          <circle cx="38" cy="45" r="6" fill="#423125"/>
          <circle cx="40" cy="43" r="2" fill="#FFF"/>
          <circle cx="62" cy="45" r="6" fill="#423125"/>
          <circle cx="64" cy="43" r="2" fill="#FFF"/>
          <polygon points="45,51 55,51 50,60" fill="#F2B84B" stroke="#423125" stroke-width="2.2" stroke-linejoin="round"/>
        `);
      case 'owl_sleepy':
        return wrapSvg(`
          <circle cx="82" cy="18" r="9" fill="#F2B84B"/>
          <circle cx="86" cy="16" r="8" fill="#FFFDF6"/>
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
          <circle cx="35" cy="50" r="3.8" fill="#423125"/>
          <circle cx="36.2" cy="48.8" r="1.3" fill="#FFF"/>
          <circle cx="55" cy="50" r="3.8" fill="#423125"/>
          <circle cx="56.2" cy="48.8" r="1.3" fill="#FFF"/>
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
          <circle cx="37" cy="51" r="4" fill="#423125"/>
          <circle cx="38.3" cy="49.7" r="1.3" fill="#FFF"/>
          <circle cx="63" cy="51" r="4" fill="#423125"/>
          <circle cx="64.3" cy="49.7" r="1.3" fill="#FFF"/>
          <circle cx="50" cy="65" r="4.5" fill="#423125"/>
          <path d="M43 72 Q50 77 57 72" fill="none" stroke="#423125" stroke-width="2.5" stroke-linecap="round"/>
        `);
    }
  }

  // ---------- 2. Forest Fruits, Treats & Objects ----------
  function item(kind, opts) {
    const cls = (opts && opts.cls) || '';
    switch (kind) {
      case 'strawberry':
        return wrapSvg(`
          <path d="M50 88 C26 78 18 48 27 33 C34 22 66 22 73 33 C82 48 74 78 50 88 Z" fill="#E45A52" stroke="#423125" stroke-width="3"/>
          <path d="M32 30 Q42 18 50 28 Q58 18 68 30 Q58 35 50 32 Q42 35 32 30 Z" fill="#5C8E60" stroke="#423125" stroke-width="2.5"/>
          <path d="M50 25 L50 14" stroke="#436E47" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="39" cy="48" r="2.4" fill="#FFE694"/><circle cx="52" cy="45" r="2.4" fill="#FFE694"/>
          <circle cx="62" cy="52" r="2.4" fill="#FFE694"/><circle cx="44" cy="62" r="2.4" fill="#FFE694"/>
          <circle cx="57" cy="66" r="2.4" fill="#FFE694"/><circle cx="50" cy="76" r="2.2" fill="#FFE694"/>
        `, '0 0 100 100', cls);
      case 'blueberry':
        return wrapSvg(`
          <circle cx="50" cy="54" r="31" fill="#507DB8" stroke="#423125" stroke-width="3"/>
          <path d="M38 25 L44 19 L50 25 L56 19 L62 25 L56 30 L44 30 Z" fill="#365A8A" stroke="#423125" stroke-width="2.2"/>
          <ellipse cx="38" cy="44" rx="7" ry="11" transform="rotate(-20 38 44)" fill="#89B3E6" opacity="0.65"/>
        `, '0 0 100 100', cls);
      case 'apple':
        return wrapSvg(`
          <path d="M50 30 C32 22 18 37 21 58 C24 78 39 87 50 82 C61 87 76 78 79 58 C82 37 68 22 50 30 Z" fill="#DE564B" stroke="#423125" stroke-width="3"/>
          <path d="M50 31 Q52 17 58 13" fill="none" stroke="#6B442A" stroke-width="4" stroke-linecap="round"/>
          <path d="M52 24 C63 14 75 18 71 29 C63 32 56 29 52 24 Z" fill="#6AA36B" stroke="#423125" stroke-width="2.2"/>
          <ellipse cx="35" cy="47" rx="5.5" ry="11" transform="rotate(-18 35 47)" fill="#F9B1A8" opacity="0.65"/>
        `, '0 0 100 100', cls);
      case 'acorn':
        return wrapSvg(`
          <path d="M27 46 C27 72 40 84 50 88 C60 84 73 72 73 46 Z" fill="#C98A4E" stroke="#423125" stroke-width="3"/>
          <path d="M21 48 C21 28 79 28 79 48 Z" fill="#7D5233" stroke="#423125" stroke-width="3"/>
          <path d="M50 29 L53 16" stroke="#423125" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M32 39 L40 46 M46 35 L54 46 M60 36 L68 46" stroke="#5A3820" stroke-width="2"/>
        `, '0 0 100 100', cls);
      case 'cookie':
        return wrapSvg(`
          <circle cx="50" cy="50" r="35" fill="#DFAA68" stroke="#423125" stroke-width="3"/>
          <circle cx="50" cy="50" r="29" fill="#E8BA7A"/>
          <circle cx="37" cy="39" r="4.5" fill="#5D3A22"/>
          <circle cx="61" cy="36" r="4" fill="#5D3A22"/>
          <circle cx="48" cy="53" r="4.8" fill="#5D3A22"/>
          <circle cx="35" cy="61" r="3.8" fill="#5D3A22"/>
          <circle cx="64" cy="59" r="4.5" fill="#5D3A22"/>
        `, '0 0 100 100', cls);
      case 'cake':
        return wrapSvg(`
          <rect x="20" y="48" width="60" height="36" rx="8" fill="#F9D99A" stroke="#423125" stroke-width="3"/>
          <path d="M20 56 Q30 66 40 56 Q50 66 60 56 Q70 66 80 56 L80 48 Q80 42 74 42 L26 42 Q20 42 20 48 Z" fill="#F4A0A0" stroke="#423125" stroke-width="2.5"/>
          <rect x="46" y="22" width="8" height="20" rx="2" fill="#68A6BC" stroke="#423125" stroke-width="2"/>
          <path d="M50 10 C55 16 55 21 50 22 C45 21 45 16 50 10 Z" fill="#F2B84B" stroke="#C88C1F" stroke-width="1.5"/>
        `, '0 0 100 100', cls);
      case 'pumpkin':
        return wrapSvg(`
          <ellipse cx="32" cy="56" rx="18" ry="26" fill="#E68339" stroke="#423125" stroke-width="3"/>
          <ellipse cx="68" cy="56" rx="18" ry="26" fill="#E68339" stroke="#423125" stroke-width="3"/>
          <ellipse cx="50" cy="56" rx="19" ry="28" fill="#F29546" stroke="#423125" stroke-width="3"/>
          <path d="M50 28 Q52 16 60 15" fill="none" stroke="#5C8E60" stroke-width="5.5" stroke-linecap="round"/>
        `, '0 0 100 100', cls);
      case 'watermelon':
        return wrapSvg(`
          <path d="M12 44 A38 38 0 0 0 88 44 Z" fill="#5C8E60" stroke="#423125" stroke-width="3"/>
          <path d="M18 44 A32 32 0 0 0 82 44 Z" fill="#FFF7EB"/>
          <path d="M22 44 A28 28 0 0 0 78 44 Z" fill="#E4655D"/>
          <circle cx="38" cy="54" r="2.6" fill="#423125"/><circle cx="50" cy="60" r="2.6" fill="#423125"/><circle cx="62" cy="54" r="2.6" fill="#423125"/>
        `, '0 0 100 100', cls);
      case 'leaf':
        return wrapSvg(`
          <path d="M22 76 C22 36 48 16 80 18 C78 52 58 78 22 76 Z" fill="#6AA36B" stroke="#423125" stroke-width="3"/>
          <path d="M18 82 L68 30 M42 58 L36 42 M54 45 L66 49" stroke="#3E6E40" stroke-width="2.8" stroke-linecap="round"/>
        `, '0 0 100 100', cls);
      case 'mushroom':
        return wrapSvg(`
          <path d="M38 52 L35 84 Q50 88 65 84 L62 52 Z" fill="#F9EEDB" stroke="#423125" stroke-width="3"/>
          <path d="M15 55 C15 24 85 24 85 55 Z" fill="#DE5E53" stroke="#423125" stroke-width="3"/>
          <circle cx="36" cy="40" r="6" fill="#FFF8EC"/><circle cx="58" cy="36" r="7" fill="#FFF8EC"/><circle cx="71" cy="47" r="4.5" fill="#FFF8EC"/>
        `, '0 0 100 100', cls);
      case 'puddle':
        return wrapSvg(`
          <ellipse cx="50" cy="58" rx="34" ry="20" fill="#7AC0DA" stroke="#447D92" stroke-width="3"/>
          <ellipse cx="42" cy="54" rx="14" ry="6" fill="#BCE3F0" opacity="0.8"/>
          <circle cx="72" cy="44" r="5" fill="#7AC0DA" stroke="#447D92" stroke-width="2"/>
        `, '0 0 100 100', cls);
      case 'flower':
        return wrapSvg(`
          <circle cx="50" cy="27" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
          <circle cx="72" cy="43" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
          <circle cx="64" cy="68" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
          <circle cx="36" cy="68" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
          <circle cx="28" cy="43" r="14" fill="#F5A4A0" stroke="#423125" stroke-width="2.5"/>
          <circle cx="50" cy="50" r="14" fill="#F2C04B" stroke="#423125" stroke-width="2.5"/>
        `, '0 0 100 100', cls);
      case 'basket': {
        const colorKey = (opts && opts.color) || 'orange';
        const pat = (opts && opts.pattern) || 'plain';
        const p = PALETTE[colorKey] || PALETTE.orange;
        let patSvg = '';
        if (pat === 'striped') {
          patSvg = `<line x1="25" y1="56" x2="75" y2="56" stroke="#FFFDF8" stroke-width="5"/><line x1="28" y1="70" x2="72" y2="70" stroke="#FFFDF8" stroke-width="5"/>`;
        } else if (pat === 'dotted') {
          patSvg = `<circle cx="36" cy="58" r="4.5" fill="#FFFDF8"/><circle cx="50" cy="68" r="4.5" fill="#FFFDF8"/><circle cx="64" cy="58" r="4.5" fill="#FFFDF8"/>`;
        } else if (pat === 'star') {
          patSvg = `<polygon points="50,51 53,59 61,59 55,64 57,72 50,67 43,72 45,64 39,59 47,59" fill="#FFFDF8"/>`;
        }
        return wrapSvg(`
          <path d="M28 45 C28 16 72 16 72 45" fill="none" stroke="#8C6239" stroke-width="6" stroke-linecap="round"/>
          <path d="M18 45 L82 45 L74 82 Q50 88 26 82 Z" fill="${p.fill}" stroke="#423125" stroke-width="3" stroke-linejoin="round"/>
          ${patSvg}
          <rect x="15" y="40" width="70" height="10" rx="5" fill="${p.light}" stroke="#423125" stroke-width="2.5"/>
        `, '0 0 100 100', cls);
      }
      default:
        return shape('star', 'yellow');
    }
  }

  // ---------- 3. Geometric Shapes (Color + Size) ----------
  function shape(kind, colorKey, scale, cls) {
    const p = PALETTE[colorKey] || PALETTE.red;
    const s = scale || 1;
    const tr = s === 1 ? '' : `transform="translate(50 50) scale(${s}) translate(-50 -50)"`;
    let inner = '';
    if (kind === 'circle') {
      inner = `<circle cx="50" cy="50" r="34" fill="${p.fill}" stroke="${p.stroke}" stroke-width="4"/><circle cx="39" cy="38" r="7" fill="${p.light}" opacity="0.65"/>`;
    } else if (kind === 'square') {
      inner = `<rect x="18" y="18" width="64" height="64" rx="10" fill="${p.fill}" stroke="${p.stroke}" stroke-width="4"/><rect x="26" y="25" width="18" height="9" rx="4" fill="${p.light}" opacity="0.6"/>`;
    } else if (kind === 'triangle') {
      inner = `<polygon points="50,14 85,82 15,82" fill="${p.fill}" stroke="${p.stroke}" stroke-width="4" stroke-linejoin="round"/>`;
    } else if (kind === 'star') {
      inner = `<polygon points="50,12 61,36 88,39 68,57 73,84 50,71 27,84 32,57 12,39 39,36" fill="${p.fill}" stroke="${p.stroke}" stroke-width="3.6" stroke-linejoin="round"/>`;
    } else if (kind === 'heart') {
      inner = `<path d="M50 84 C20 64 14 42 26 28 C36 17 48 25 50 34 C52 25 64 17 74 28 C86 42 80 64 50 84 Z" fill="${p.fill}" stroke="${p.stroke}" stroke-width="3.8" stroke-linejoin="round"/>`;
    } else {
      inner = `<rect x="14" y="28" width="72" height="44" rx="8" fill="${p.fill}" stroke="${p.stroke}" stroke-width="4"/>`;
    }
    return wrapSvg(`<g ${tr}>${inner}</g>`, '0 0 100 100', cls || '');
  }

  // ---------- 4. Die-Cut Sticker SVGs ----------
  function stickerBadge(innerSvg, bgColor, rimColor) {
    return wrapSvg(`
      <circle cx="50" cy="50" r="45" fill="#FFFDF8" stroke="#D8C6A8" stroke-width="3"/>
      <circle cx="50" cy="50" r="39" fill="${bgColor || '#FFF2D0'}" stroke="${rimColor || '#F2B84B'}" stroke-width="2.5"/>
      <g transform="translate(14 14) scale(0.72)">${innerSvg}</g>
    `);
  }

  function extractInner(svgStr) {
    return svgStr.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  }

  function sticker(svgKey) {
    const map = {
      stk_berry_3: () => stickerBadge(extractInner(item('strawberry')), '#FCE6E2', '#E06D5E'),
      stk_berry_4: () => stickerBadge(extractInner(item('blueberry')), '#E3F2F7', '#5B98C4'),
      stk_berry_5: () => stickerBadge(extractInner(mascot('bear')), '#F9EBD9', '#C68B59'),
      stk_pattern_3: () => stickerBadge(extractInner(shape('star', 'yellow')), '#FFF2D0', '#F2B84B'),
      stk_pattern_4: () => stickerBadge(extractInner(mascot('squirrel')), '#FCEAD6', '#DF8C57'),
      stk_pattern_5: () => stickerBadge(extractInner(item('flower')), '#FCE6EC', '#E06D5E'),
      stk_sort_3: () => stickerBadge(extractInner(item('leaf')), '#E5F1E2', '#5C8E60'),
      stk_sort_4: () => stickerBadge(extractInner(item('apple')), '#FCE6E2', '#E06D5E'),
      stk_sort_5: () => stickerBadge(extractInner(mascot('owl')), '#EFE5D6', '#8C6B54'),
      stk_balance_3: () => stickerBadge(extractInner(mascot('bunny')), '#FFF4E6', '#E07D77'),
      stk_balance_4: () => stickerBadge(extractInner(item('pumpkin')), '#FBE8D6', '#E68339'),
      stk_balance_5: () => stickerBadge(extractInner(shape('heart', 'red')), '#FCE6E2', '#E06D5E'),
      stk_cookie_3: () => stickerBadge(extractInner(item('cookie')), '#F9EBD9', '#DFAA68'),
      stk_cookie_4: () => stickerBadge(extractInner(item('watermelon')), '#E5F1E2', '#5C8E60'),
      stk_cookie_5: () => stickerBadge(extractInner(item('cake')), '#FCE6EC', '#F4A0A0'),
      stk_path_3: () => stickerBadge(extractInner(item('mushroom')), '#FCE6E2', '#DE5E53'),
      stk_path_4: () => stickerBadge(extractInner(item('acorn')), '#F4E8D4', '#C98A4E'),
      stk_path_5: () => stickerBadge(extractInner(mascot('fox')), '#FBE8D6', '#EA8545'),
      stk_ms_first: () => wrapSvg(`
        <polygon points="50,6 62,33 92,36 70,56 76,86 50,71 24,86 30,56 8,36 38,33" fill="#F2C04B" stroke="#423125" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="50" cy="50" r="18" fill="#FFFDF8"/><text x="50" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#5C8E60">1</text>
      `),
      stk_ms_six: () => wrapSvg(`
        <circle cx="50" cy="50" r="44" fill="#5C8E60" stroke="#423125" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="35" fill="#FFF8EC"/>
        <text x="50" y="59" text-anchor="middle" font-size="26" font-weight="900" fill="#C88C1F">★6</text>
      `),
      stk_ms_all_ages: () => wrapSvg(`
        <path d="M14 70 L24 28 L42 46 L50 20 L58 46 L76 28 L86 70 Z" fill="#F2C04B" stroke="#423125" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="14" y="68" width="72" height="14" rx="5" fill="#E06D5E" stroke="#423125" stroke-width="3"/>
      `),
      // 12 Random Forest Decor Stickers
      dec_daisy: () => stickerBadge(extractInner(item('flower')), '#FFFDF8', '#F2C04B'),
      dec_mushroom: () => stickerBadge(extractInner(item('mushroom')), '#FFFDF8', '#DE5E53'),
      dec_ladybug: () => wrapSvg(`
        <circle cx="50" cy="54" r="28" fill="#DE564B" stroke="#423125" stroke-width="3"/>
        <path d="M32 34 C38 20 62 20 68 34 Z" fill="#423125"/>
        <line x1="50" y1="34" x2="50" y2="82" stroke="#423125" stroke-width="3"/>
        <circle cx="38" cy="50" r="4.5" fill="#423125"/><circle cx="62" cy="50" r="4.5" fill="#423125"/>
        <circle cx="40" cy="66" r="4" fill="#423125"/><circle cx="60" cy="66" r="4" fill="#423125"/>
      `),
      dec_acorn: () => stickerBadge(extractInner(item('acorn')), '#FFF8EC', '#C98A4E'),
      dec_star: () => shape('star', 'yellow'),
      dec_snail: () => wrapSvg(`
        <path d="M18 72 Q52 78 82 68 Q86 60 76 58 L28 60 Q14 62 18 72 Z" fill="#E8C98E" stroke="#423125" stroke-width="3"/>
        <circle cx="44" cy="48" r="21" fill="#D98B5F" stroke="#423125" stroke-width="3"/>
        <path d="M44 48 m-10 0 a10 10 0 1 1 18 5 a6 6 0 1 1 -10 -3" fill="none" stroke="#FFF8EC" stroke-width="3" stroke-linecap="round"/>
        <line x1="74" y1="58" x2="80" y2="44" stroke="#423125" stroke-width="2.5"/><circle cx="80" cy="43" r="3" fill="#423125"/>
      `),
      dec_dandelion: () => wrapSvg(`
        <line x1="50" y1="86" x2="50" y2="44" stroke="#5C8E60" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="36" r="22" fill="#FFFDF8" stroke="#C9B18A" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle cx="50" cy="36" r="9" fill="#F2C04B"/>
      `),
      dec_berries: () => stickerBadge(extractInner(item('blueberry')), '#EFF6FC', '#507DB8'),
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

  // ---------- 5. Meadow Canvas Backdrop ----------
  function meadowBackdrop() {
    return `
      <svg class="meadow-backdrop" viewBox="0 0 800 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="105" cy="62" r="36" fill="#FFE28C"/>
        <ellipse cx="260" cy="58" rx="48" ry="18" fill="#FFFDF8" opacity="0.85"/>
        <ellipse cx="580" cy="50" rx="58" ry="20" fill="#FFFDF8" opacity="0.85"/>
        <path d="M0 175 Q220 115 440 165 T800 155 L800 320 L0 320 Z" fill="#A8CE8E"/>
        <path d="M0 215 Q260 170 520 215 T800 205 L800 320 L0 320 Z" fill="#92BD76"/>
        <!-- Cozy Pine Trees -->
        <polygon points="85,155 112,92 139,155" fill="#5C8E60"/>
        <rect x="107" y="155" width="10" height="20" fill="#7D5233"/>
        <polygon points="670,152 702,82 734,152" fill="#4E7E52"/>
        <rect x="697" y="152" width="10" height="22" fill="#7D5233"/>
        <!-- Checkered Picnic Blanket -->
        <polygon points="290,260 510,260 540,305 260,305" fill="#FCE6E2" stroke="#D9988E" stroke-width="2"/>
        <line x1="345" y1="260" x2="330" y2="305" stroke="#E06D5E" stroke-width="3" opacity="0.35"/>
        <line x1="400" y1="260" x2="400" y2="305" stroke="#E06D5E" stroke-width="3" opacity="0.35"/>
        <line x1="455" y1="260" x2="470" y2="305" stroke="#E06D5E" stroke-width="3" opacity="0.35"/>
      </svg>
    `;
  }

  // ---------- 6. Single-Story Preschool Handwritten SVG Letters (Four-Line Grid) ----------
  // Guide lines inside 90-unit tall viewBox:
  //   Ascender top:  y = 15
  //   x-height mid:  y = 35
  //   Baseline:      y = 60
  //   Descender bot: y = 78
  const HANDWRITING_GLYPHS = {
    a: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 35 L 19 60', sx: 19, sy: 40 },
    e: { w: 23, d: 'M 5 47 L 19 47 C 19 36 5 35 5 47.5 C 5 60 17 61 20 55', sx: 5, sy: 47 },
    f: { w: 18, d: 'M 15 20 C 15 14 7 14 7 23 L 7 60 M 3 35 L 15 35', sx: 15, sy: 20 },
    g: { w: 24, d: 'M 19 41 C 19 35 5 35 5 47.5 C 5 60 19 60 19 53 M 19 35 L 19 71 C 19 79 8 79 6 73', sx: 19, sy: 40 },
    h: { w: 22, d: 'M 5 15 L 5 60 M 5 44 C 5 35 18 35 18 44 L 18 60', sx: 5, sy: 15 },
    i: { w: 11, d: 'M 5.5 35 L 5.5 60 M 5.5 25 L 5.5 25.5', sx: 5.5, sy: 35 },
    n: { w: 22, d: 'M 5 35 L 5 60 M 5 44 C 5 35 18 35 18 44 L 18 60', sx: 5, sy: 35 },
    o: { w: 24, d: 'M 12 35 C 4 35 4 60 12 60 C 20 60 20 35 12 35', sx: 12, sy: 35 },
    r: { w: 17, d: 'M 5 35 L 5 60 M 5 44 C 5 36 12 35 15 38', sx: 5, sy: 35 },
    s: { w: 21, d: 'M 17 39 C 15 34 5 34 5 41 C 5 48 18 47 18 54 C 18 61 6 61 4 56', sx: 17, sy: 39 },
    t: { w: 16, d: 'M 8 18 L 8 56 C 8 60 12 60 14 59 M 3 35 L 14 35', sx: 8, sy: 18 },
    u: { w: 22, d: 'M 5 35 L 5 51 C 5 60 18 60 18 51 M 18 35 L 18 60', sx: 5, sy: 35 },
    v: { w: 21, d: 'M 3 35 L 10.5 60 L 18 35', sx: 3, sy: 35 },
    w: { w: 30, d: 'M 3 35 L 8.5 60 L 15 41 L 21.5 60 L 27 35', sx: 3, sy: 35 },
    x: { w: 20, d: 'M 4 35 L 16 60 M 16 35 L 4 60', sx: 4, sy: 35 }
  };

  /**
   * Renders a full four-line three-space SVG strip for a word (e.g., 'one'..'ten'):
   *   [1 Solid Model] + [2 Dotted Tracing Guides with start dots] + [Blank 4-line space]
   */
  function renderFourLineTracingStrip(word, inkSaver) {
    const letters = Array.from(String(word).toLowerCase());
    const topColor = inkSaver ? '#9E9E9E' : '#4E86B8';
    const midColor = inkSaver ? '#B8B8B8' : '#7BA8CF';
    const baseColor = inkSaver ? '#333333' : '#D64545';
    const botColor = inkSaver ? '#9E9E9E' : '#4E86B8';

    const modelStroke = inkSaver ? '#1A1A1A' : '#3B2B20';
    const traceStroke = inkSaver ? '#8A8A8A' : '#8C847A';
    const startDotFill = inkSaver ? '#333333' : '#E06D5E';

    const stripWidth = 540;
    const letterGap = 2.5;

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
        if (mode === 'solid') {
          out += `<g transform="translate(${x},0)"><path d="${g.d}" fill="none" stroke="${modelStroke}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
        } else {
          out += `<g transform="translate(${x},0)">
            <path d="${g.d}" fill="none" stroke="${traceStroke}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.6 4.4"/>
            <circle cx="${g.sx}" cy="${g.sy}" r="2.3" fill="${startDotFill}"/>
          </g>`;
        }
        x += g.w + letterGap;
      });
      return out;
    }

    const wLen = measureWord();
    const slotW = Math.max(wLen + 26, 126);
    const x1 = 10;
    const x2 = x1 + slotW;
    const x3 = x2 + slotW;

    return `
      <svg class="tracing-svg-strip" viewBox="0 0 ${stripWidth} 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tracing lines for ${word}">
        <!-- Four-Line Three-Space Guides -->
        <line x1="0" y1="15" x2="${stripWidth}" y2="15" stroke="${topColor}" stroke-width="1.3"/>
        <line x1="0" y1="35" x2="${stripWidth}" y2="35" stroke="${midColor}" stroke-width="1.2" stroke-dasharray="5 4"/>
        <line x1="0" y1="60" x2="${stripWidth}" y2="60" stroke="${baseColor}" stroke-width="1.9"/>
        <line x1="0" y1="78" x2="${stripWidth}" y2="78" stroke="${botColor}" stroke-width="1.3"/>

        <!-- Solid Model -->
        ${drawWordAt(x1, 'solid')}
        <!-- Dotted Tracing #1 -->
        ${x2 + wLen < stripWidth - 65 ? drawWordAt(x2, 'trace') : ''}
        <!-- Dotted Tracing #2 -->
        ${x3 + wLen < stripWidth - 45 ? drawWordAt(x3, 'trace') : ''}
      </svg>
    `;
  }

  MF.SVGs = {
    PALETTE,
    mascot,
    item,
    shape,
    sticker,
    meadowBackdrop,
    HANDWRITING_GLYPHS,
    renderFourLineTracingStrip
  };
})(typeof window !== 'undefined' ? window : globalThis);
