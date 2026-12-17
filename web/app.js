/**
 * STYLIST: Cross-Platform Height & Wardrobe Architecture
 * Core Engine: 17 Vibrant Aesthetics • Height-First Styling • Smart Pairing • Gap Engine
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. AESTHETIC SUBCULTURES (17 Alive, Vibrant & Expressive Styles)
  // =========================================================================
  const STYLES = [
    {
      id: 'y2k',
      name: 'Y2K Nostalgia',
      tagline: 'Cyber optimism, rave metallics & tinted horizons',
      badgeColor: '#EC4899',
      colors: ['#E2E8F0', '#06B6D4', '#EC4899', '#A855F7'],
      rules: 'Use high-waisted parachute cargos paired with cropped baby tees or metallic bombers to maintain a 2:3 vertical split without losing the futuristic edge.',
      catalyst: 'Cropped Chrome Silver Windbreaker'
    },
    {
      id: 'streetwear',
      name: 'Streetwear',
      tagline: 'Architectural cuts, raw denim & high-impact graphics',
      badgeColor: '#3B82F6',
      colors: ['#1E293B', '#3B82F6', '#F97316', '#F8FAFC'],
      rules: 'Pair drop-shoulder tees (tucked into high-rise raw selvedge denim) with cropped worker jackets. Keep sneakers tonal to your pants to prevent ankle cutoffs.',
      catalyst: 'High-Rise Raw Boxy Selvedge Denim'
    },
    {
      id: 'glamoratti',
      name: 'Glamoratti',
      tagline: '80s power revival, liquid metallics & sculpted shoulders',
      badgeColor: '#F59E0B',
      colors: ['#F59E0B', '#10B981', '#6366F1', '#D97706'],
      rules: 'Sculpted pagoda shoulders pull the eye upward while high-waisted pleated lamé trousers create an endless vertical lower-body column.',
      catalyst: 'Sculpted Pagoda-Shoulder Cropped Blazer'
    },
    {
      id: 'poetcore',
      name: 'Poetcore',
      tagline: 'Literary romanticism, rich tweeds & analog archivists',
      badgeColor: '#84CC16',
      colors: ['#78350F', '#14532D', '#881337', '#FEF3C7'],
      rules: 'High-rise pleated wool trousers paired with tucked waffle henleys and a cropped corduroy chore jacket create an elongated, scholarly silhouette.',
      catalyst: 'High-Rise Pleated Tweed Trousers'
    },
    {
      id: 'khakicoded',
      name: 'Khaki Coded',
      tagline: 'Architectural safari utility & elevated travel exploration',
      badgeColor: '#D97706',
      colors: ['#B45309', '#3F6212', '#78350F', '#FDE68A'],
      rules: 'Monochromatic columns of warm tobacco and deep sand eliminate horizontal breaks. High-rise field trousers paired with desert boots add inches.',
      catalyst: 'Pleated Linen-Twill Field Trousers'
    },
    {
      id: 'dadstyle',
      name: 'Dad Style',
      tagline: 'Ironic 90s comfort, collegiate colorblocks & retro runners',
      badgeColor: '#0EA5E9',
      colors: ['#0284C7', '#DC2626', '#E2E8F0', '#475569'],
      rules: 'Tuck vintage collegiate crewnecks into high-waisted washed 550s. The cropped hem of a 90s colorblock windbreaker lengthens the lower torso.',
      catalyst: 'High-Waist Relaxed 90s Light-Wash Denim'
    },
    {
      id: 'dudestyle',
      name: 'Dude Style',
      tagline: 'California coastal surf nonchalance & waffle knits',
      badgeColor: '#FB923C',
      colors: ['#EA580C', '#0D9488', '#F59E0B', '#FED7AA'],
      rules: 'Cropped wide-leg corduroy trousers with an unbuttoned vertical overshirt draw the eye up and down without interruption.',
      catalyst: 'Cropped Wide-Leg Corduroy Trousers'
    },
    {
      id: 'athleisure',
      name: 'Athleisure',
      tagline: 'Aerodynamic dynamism & technical street athleticism',
      badgeColor: '#10B981',
      colors: ['#10B981', '#06B6D4', '#0F172A', '#F1F5F9'],
      rules: 'Tapered technical joggers featuring continuous vertical side-piping paired with seamless runners of the exact same color tone.',
      catalyst: 'Seamless Tapered Track Trousers'
    },
    {
      id: 'techwear',
      name: 'Techwear',
      tagline: 'Cyber-tactical ergonomics & waterproof taped geometry',
      badgeColor: '#6366F1',
      colors: ['#1E1B4B', '#4338CA', '#06B6D4', '#F43F5E'],
      rules: 'Utilize high-rise technical cargos with vertical fidlock strap accents. Avoid bulky low-hanging thigh pouches that visually weigh down the legs.',
      catalyst: 'High-Rise Ergonomic Shell Cargos'
    },
    {
      id: 'gorpcore',
      name: 'Gorpcore',
      tagline: 'High-altitude expedition shells & vibrant trail lugs',
      badgeColor: '#E11D48',
      colors: ['#9333EA', '#EA580C', '#15803D', '#E2E8F0'],
      rules: 'Cropped alpine shell jackets in vivid signal orange paired with dark ripstop mountain trousers extend the leg visual to 70% of the body.',
      catalyst: 'Cropped 3-Layer Alpine Gore Shell'
    },
    {
      id: 'blokecore',
      name: 'Bloke Core',
      tagline: '90s football match-day terrace pride & vintage jerseys',
      badgeColor: '#22C55E',
      colors: ['#15803D', '#1D4ED8', '#B91C1C', '#FFFFFF'],
      rules: 'Tuck vintage collared club jerseys neatly into straight-leg 501s. Keep Adidas terrace gum-sole trainers low-profile to avoid chunky ankle stops.',
      catalyst: 'Vintage Collared 90s Club Jersey'
    },
    {
      id: 'vampromantic',
      name: 'Vamp Romantic',
      tagline: 'Decadent dark elegance, rich velvets & Victorian poetry',
      badgeColor: '#9333EA',
      colors: ['#581C87', '#881337', '#0F172A', '#E2E8F0'],
      rules: 'Flowing high-waisted pleated trousers paired with a tailored velvet frock blazer ending right at the hip create statuesque gothic grandeur.',
      catalyst: 'Tailored Velvet Peak-Lapel Blazer'
    },
    {
      id: 'extracelestial',
      name: 'Extra Celestial',
      tagline: 'Cosmic surrealism, nebula silks & liquid space-age chrome',
      badgeColor: '#818CF8',
      colors: ['#312E81', '#4F46E5', '#C084FC', '#E0E7FF'],
      rules: 'Shimmering constellation jacquards with vertical gradient lines from midnight blue to liquid silver create an optical illusion of soaring height.',
      catalyst: 'Constellation-Jacquard Cropped Jacket'
    },
    {
      id: 'wilderkind',
      name: 'Wilderkind',
      tagline: 'Whimsical woodland folklore, moss textures & storybook earth',
      badgeColor: '#16A34A',
      colors: ['#14532D', '#713F12', '#CA8A04', '#FEF9C3'],
      rules: 'High-waisted corduroy pants with vertical ribbing, paired with a tucked fawn-embroidered knit, maximize verticality while celebrating nature.',
      catalyst: 'Vertical-Wale High-Rise Corduroys'
    },
    {
      id: 'miximalism',
      name: 'Miximalism',
      tagline: 'Deliberate, curated visual abundance & clashing print poetry',
      badgeColor: '#F43F5E',
      colors: ['#BE123C', '#4338CA', '#CA8A04', '#047857'],
      rules: 'Layer vertical pinstripes with floral jacquard vests. Keep the base trouser high-waisted to ground the joyful riot of patterns.',
      catalyst: 'High-Rise Tartan Pleated Trousers'
    },
    {
      id: 'americanretro',
      name: 'American Retro Tattoo',
      tagline: 'Sailor Jerry traditional flash art, rugged denim & crimson ink',
      badgeColor: '#DC2626',
      colors: ['#0F172A', '#B91C1C', '#D97706', '#F8FAFC'],
      rules: 'Tuck heavyweight Panther flash graphic tees into high-rise canvas work pants. Add a cropped selvedge jacket to highlight the high waistline.',
      catalyst: 'Cropped Type-II Selvedge Denim Jacket'
    },
    {
      id: 'americanclassic',
      name: 'American Classic / Sport',
      tagline: 'Ivy League heritage, cricket cables & varsity competition',
      badgeColor: '#0369A1',
      colors: ['#1E3A8A', '#047857', '#FFFFFF', '#B45309'],
      rules: 'The V-neck of a cricket sweater creates a strong vertical arrowhead directing the eye down to high-rise tennis trousers and clean boat shoes.',
      catalyst: 'Deep V-Neck Cable-Knit Cricket Sweater'
    }
  ];

  // =========================================================================
  // 2. CURATED INITIAL WARDROBE (Vibrant, Character-Rich Pieces)
  // =========================================================================
  const DEFAULT_WARDROBE = [
    // TOPS
    { id: 'top-1', name: 'Vintage 90s Celtic FC Collared Jersey', category: 'tops', style: 'blokecore', color: '#15803D', rise: 'mid', heightWeight: 0.88, accent: 'Terrace Heritage' },
    { id: 'top-2', name: 'Cyber Acid-Lime Baby Tee with Tribal Print', category: 'tops', style: 'y2k', color: '#84CC16', rise: 'high', heightWeight: 0.95, accent: 'Rave Optimism' },
    { id: 'top-3', name: 'Heavyweight Sailor Jerry Panther Graphic Tee', category: 'tops', style: 'americanretro', color: '#0F172A', rise: 'mid', heightWeight: 0.85, accent: 'Traditional Flash' },
    { id: 'top-4', name: 'Cable-Knit Aran Jumper in Roasted Parchment', category: 'tops', style: 'poetcore', color: '#FEF3C7', rise: 'mid', heightWeight: 0.87, accent: 'Literary Scholar' },
    { id: 'top-5', name: 'Silk Ruffle Poet Shirt in Royal Amethyst', category: 'tops', style: 'vampromantic', color: '#581C87', rise: 'high', heightWeight: 0.92, accent: 'Gothic Elegance' },
    { id: 'top-6', name: 'Brutalist Drop-Shoulder Cobalt Boxy Tee', category: 'tops', style: 'streetwear', color: '#3B82F6', rise: 'mid', heightWeight: 0.86, accent: 'Drop Shoulder' },
    { id: 'top-7', name: 'Deep V-Neck Varsity Cricket Sweater', category: 'tops', style: 'americanclassic', color: '#FFFFFF', rise: 'mid', heightWeight: 0.90, accent: 'Vertical V-Line' },
    { id: 'top-8', name: 'Waffle-Knit Henley in Terracotta Sunset', category: 'tops', style: 'dudestyle', color: '#EA580C', rise: 'mid', heightWeight: 0.84, accent: 'California Surf' },

    // BOTTOMS (High-Rise & Mid-Rise emphasis for height)
    { id: 'bot-1', name: 'High-Rise Pleated Tweed Trousers', category: 'bottoms', style: 'poetcore', color: '#78350F', rise: 'high', heightWeight: 0.98, accent: '2/3 Leg Elongator' },
    { id: 'bot-2', name: 'High-Waist Parachute Cargo Trousers in Silver', category: 'bottoms', style: 'y2k', color: '#E2E8F0', rise: 'high', heightWeight: 0.97, accent: 'Liquid Column' },
    { id: 'bot-3', name: 'High-Rise Raw Boxy Selvedge Denim', category: 'bottoms', style: 'streetwear', color: '#1E293B', rise: 'high', heightWeight: 0.96, accent: 'Clean Leg Line' },
    { id: 'bot-4', name: 'Pleated Linen Field Trousers in Warm Sand', category: 'bottoms', style: 'khakicoded', color: '#B45309', rise: 'high', heightWeight: 0.97, accent: 'Monochrome Base' },
    { id: 'bot-5', name: 'High-Waist Washed 550s Relaxed Denim', category: 'bottoms', style: 'dadstyle', color: '#0284C7', rise: 'high', heightWeight: 0.95, accent: 'Suburban Iconic' },
    { id: 'bot-6', name: 'High-Rise Ergonomic Shell Cargos', category: 'bottoms', style: 'techwear', color: '#1E1B4B', rise: 'high', heightWeight: 0.98, accent: 'Vertical Straps' },
    { id: 'bot-7', name: 'High-Rise Tartan Check Pleated Trousers', category: 'bottoms', style: 'miximalism', color: '#BE123C', rise: 'high', heightWeight: 0.96, accent: 'Statement Grid' },
    { id: 'bot-8', name: 'Vertical-Wale High-Rise Corduroys in Moss', category: 'bottoms', style: 'wilderkind', color: '#14532D', rise: 'high', heightWeight: 0.97, accent: 'Vertical Cord' },

    // OUTERWEAR (Cropped to lengthen leg proportion)
    { id: 'out-1', name: 'Cropped Chrome Silver Metallic Bomber', category: 'outerwear', style: 'y2k', color: '#E2E8F0', rise: 'cropped', heightWeight: 0.98, accent: 'Waist-Cropped Elongator' },
    { id: 'out-2', name: 'Sculpted Pagoda-Shoulder Cropped Blazer', category: 'outerwear', style: 'glamoratti', color: '#F59E0B', rise: 'cropped', heightWeight: 0.99, accent: 'High Shoulder Line' },
    { id: 'out-3', name: 'Cropped 3-Layer Alpine Gore-Tex Mountain Shell', category: 'outerwear', style: 'gorpcore', color: '#EA580C', rise: 'cropped', heightWeight: 0.97, accent: 'Alpine Visibility' },
    { id: 'out-4', name: 'Tailored Velvet Peak-Lapel Frock Blazer', category: 'outerwear', style: 'vampromantic', color: '#881337', rise: 'cropped', heightWeight: 0.96, accent: 'Decadent Drape' },
    { id: 'out-5', name: 'Cropped Type-II Selvedge Denim Worker Jacket', category: 'outerwear', style: 'americanretro', color: '#1E293B', rise: 'cropped', heightWeight: 0.97, accent: 'Rugged Crop' },
    { id: 'out-6', name: 'Vintage 90s Colorblock Zip Windbreaker', category: 'outerwear', style: 'dadstyle', color: '#DC2626', rise: 'cropped', heightWeight: 0.95, accent: 'Suburban Retro' },
    { id: 'out-7', name: 'Constellation-Jacquard Liquid Space Jacket', category: 'outerwear', style: 'extracelestial', color: '#4F46E5', rise: 'cropped', heightWeight: 0.98, accent: 'Cosmic Arrow' },

    // FOOTWEAR (Low contrast to extend pant line)
    { id: 'sho-1', name: 'Adidas Samba OG White & Pine Green Gum Sole', category: 'footwear', style: 'blokecore', color: '#15803D', rise: 'low-break', heightWeight: 0.95, accent: 'Terrace Classic' },
    { id: 'sho-2', name: 'Oxblood Leather Penny Loafers with Brass Bit', category: 'footwear', style: 'poetcore', color: '#78350F', rise: 'no-break', heightWeight: 0.96, accent: 'Unbroken Line' },
    { id: 'sho-3', name: 'Chunky New Balance 990v5 Heritage Grey', category: 'footwear', style: 'dadstyle', color: '#475569', rise: 'low-break', heightWeight: 0.94, accent: 'Elevated Arch' },
    { id: 'sho-4', name: 'Salomon XT-6 Aggressive Trail Lug Runners', category: 'footwear', style: 'gorpcore', color: '#EA580C', rise: 'no-break', heightWeight: 0.95, accent: 'Alpine Traction' },
    { id: 'sho-5', name: 'Chrome Metallic Chelsea Boots with Pointed Toe', category: 'footwear', style: 'extracelestial', color: '#C084FC', rise: 'seamless', heightWeight: 0.98, accent: 'Vertical Extension' },
    { id: 'sho-6', name: 'Desert Suede Crepe Boots in Deep Tobacco', category: 'footwear', style: 'khakicoded', color: '#B45309', rise: 'seamless', heightWeight: 0.97, accent: 'Tonal Flow' },

    // ACCESSORIES
    { id: 'acc-1', name: 'Chunky 18K Solid Gold Link Chain', category: 'accessories', style: 'glamoratti', color: '#F59E0B', rise: 'neutral', heightWeight: 0.92, accent: 'Upper Focus' },
    { id: 'acc-2', name: 'Vintage Brass Pocket Compass & Leather Fob', category: 'accessories', style: 'poetcore', color: '#D97706', rise: 'neutral', heightWeight: 0.90, accent: 'Analog Scholar' },
    { id: 'acc-3', name: 'Tactical Fidlock Sling Bag in Matte Carbon', category: 'accessories', style: 'techwear', color: '#1E1B4B', rise: 'neutral', heightWeight: 0.91, accent: 'Cross-Body V' },
    { id: 'acc-4', name: 'Antique Silver Serpent Signet Ring', category: 'accessories', style: 'vampromantic', color: '#E2E8F0', rise: 'neutral', heightWeight: 0.90, accent: 'Gothic Detail' }
  ];

  // =========================================================================
  // 3. STATE MANAGEMENT & LOCAL PERSISTENCE
  // =========================================================================
  const STORAGE_KEY = 'stylist_app_state_v1';

  let state = {
    user: {
      heightCm: 175,
      weightKg: 70,
      proportion: 'balanced', // 'long_torso', 'balanced', 'long_legs'
      favoriteStyles: ['streetwear', 'poetcore', 'y2k', 'blokecore', 'glamoratti']
    },
    activeStyle: 'streetwear',
    wardrobe: [...DEFAULT_WARDROBE],
    savedLooks: [],
    activeTab: 'tab-outfits',
    simSettings: {
      rise: 'high',
      jacket: 'cropped',
      contrast: 'tonal'
    }
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = Object.assign({}, state, parsed);
      }
    } catch (e) {
      console.warn('Could not load stored state:', e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  }

  // Haptic feedback function
  function triggerHaptic(duration = 20) {
    try {
      if (window.Android && typeof window.Android.vibrate === 'function') {
        window.Android.vibrate(duration);
      } else if (navigator.vibrate) {
        navigator.vibrate(duration);
      }
    } catch (e) {}
  }

  // Synthesized Web Audio feedback
  function playChime(freq1 = 523.25, freq2 = 659.25) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq1, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq2, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch (e) {}
  }

  // =========================================================================
  // 4. "LOOK TALLER FIRST" STYLING & PROPORTIONAL ALGORITHM
  // =========================================================================

  /**
   * Calculates height-optimization metrics for a combination of items.
   * Emphasizes the 2/3rds rule, high-rise bottoms, cropped jackets, and low shoe contrast.
   */
  function evaluateOutfitHeight(top, bottom, outerwear, footwear) {
    let score = 0;
    const rationales = [];

    // 1. Trouser Rise (Highest Impact: +35%)
    if (bottom) {
      if (bottom.rise === 'high') {
        score += 35;
        rationales.push('High-rise waistband shifts starting leg line upward, elongating lower body by ~2.5 inches.');
      } else if (bottom.rise === 'mid') {
        score += 22;
        rationales.push('Mid-rise trouser offers a classic balanced baseline.');
      } else {
        score += 8;
        rationales.push('Low-rise trousers cut off leg height; compensate with tucked shirt.');
      }
    }

    // 2. Outerwear Cropping (Impact: +30%)
    if (outerwear) {
      if (outerwear.rise === 'cropped') {
        score += 30;
        rationales.push('Cropped jacket stops at waist, revealing maximum leg length and satisfying the 2/3rds golden ratio.');
      } else if (outerwear.rise === 'mid') {
        score += 18;
        rationales.push('Hip-length jacket provides balanced drape without truncating legs.');
      } else {
        score += 10;
        rationales.push('Long coat worn unbuttoned creates two vertical parallel columns.');
      }
    } else {
      score += 25; // Tucked top alone provides clean 2/3 ratio
      rationales.push('Clean tucked top maintains strict 2/3 lower-to-upper body ratio.');
    }

    // 3. Footwear & Hem Transition (Impact: +20%)
    if (footwear && bottom) {
      const isTonal = footwear.color.toLowerCase() === bottom.color.toLowerCase();
      if (isTonal || footwear.rise === 'seamless') {
        score += 20;
        rationales.push('Matching shoe tone to trouser hem extends uninterrupted vertical color column all the way to the floor.');
      } else if (footwear.rise === 'no-break') {
        score += 16;
        rationales.push('No-break ankle hem eliminates fabric pooling and messy horizontal breaks.');
      } else {
        score += 10;
        rationales.push('Low-profile footwear minimizes ankle visual weight.');
      }
    }

    // 4. Vertical Accents & Vibe Character (Impact: +15%)
    score += 15;
    rationales.push('Alive, high-personality aesthetic with zero dead-inside beige numbness.');

    // Normalize
    const finalScore = Math.min(99, Math.max(65, score));
    const inchesBoost = (finalScore / 25).toFixed(1);

    return {
      score: finalScore,
      inchesBoost: inchesBoost,
      rationales: rationales
    };
  }

  // =========================================================================
  // 5. OUTFIT GENERATION ENGINE
  // =========================================================================

  let currentOutfit = null;

  function generateOutfit(styleId = state.activeStyle) {
    triggerHaptic(25);
    playChime(440, 659.25);

    // Filter available pieces by style or versatile height elongators
    const tops = state.wardrobe.filter(i => i.category === 'tops');
    const bottoms = state.wardrobe.filter(i => i.category === 'bottoms');
    const outerwear = state.wardrobe.filter(i => i.category === 'outerwear');
    const footwear = state.wardrobe.filter(i => i.category === 'footwear');
    const accessories = state.wardrobe.filter(i => i.category === 'accessories');

    // Prioritize high-rise bottoms & cropped outerwear for the chosen style
    const styleBottoms = bottoms.filter(i => i.style === styleId && i.rise === 'high');
    const pickedBottom = styleBottoms.length > 0 
      ? styleBottoms[Math.floor(Math.random() * styleBottoms.length)]
      : bottoms[Math.floor(Math.random() * bottoms.length)];

    const styleTops = tops.filter(i => i.style === styleId);
    const pickedTop = styleTops.length > 0 
      ? styleTops[Math.floor(Math.random() * styleTops.length)]
      : tops[Math.floor(Math.random() * tops.length)];

    const styleOuterwear = outerwear.filter(i => i.style === styleId && i.rise === 'cropped');
    const pickedOuterwear = styleOuterwear.length > 0
      ? styleOuterwear[Math.floor(Math.random() * styleOuterwear.length)]
      : (outerwear.length > 0 ? outerwear[Math.floor(Math.random() * outerwear.length)] : null);

    const styleShoes = footwear.filter(i => i.style === styleId);
    const pickedShoe = styleShoes.length > 0
      ? styleShoes[Math.floor(Math.random() * styleShoes.length)]
      : footwear[Math.floor(Math.random() * footwear.length)];

    const pickedAcc = accessories.length > 0 ? accessories[Math.floor(Math.random() * accessories.length)] : null;

    const evaluation = evaluateOutfitHeight(pickedTop, pickedBottom, pickedOuterwear, pickedShoe);

    currentOutfit = {
      id: 'look_' + Date.now(),
      styleId: styleId,
      top: pickedTop,
      bottom: pickedBottom,
      outerwear: pickedOuterwear,
      footwear: pickedShoe,
      accessory: pickedAcc,
      evaluation: evaluation,
      timestamp: new Date().toISOString()
    };

    renderCurrentOutfit();
    renderProportionSilhouette();
  }

  function renderCurrentOutfit() {
    if (!currentOutfit) return;

    const styleObj = STYLES.find(s => s.id === currentOutfit.styleId) || STYLES[0];
    const aestheticLabel = document.getElementById('outfit-aesthetic-label');
    if (aestheticLabel) {
      aestheticLabel.textContent = `${styleObj.name} • 2/3 Height Proportion`;
    }

    // Update banner
    const bannerBoost = document.getElementById('banner-boost');
    const bannerScore = document.getElementById('banner-score');
    const bannerTip = document.getElementById('banner-tip');

    if (bannerBoost) bannerBoost.textContent = `+${currentOutfit.evaluation.inchesBoost}″ Visual Height`;
    if (bannerScore) bannerScore.textContent = `${currentOutfit.evaluation.score}% Opt`;
    if (bannerTip) {
      bannerTip.textContent = currentOutfit.evaluation.rationales[0] || 'High-rise cut + cropped jacket active';
    }

    // Render garment cards in stage
    const container = document.getElementById('stage-garments');
    if (!container) return;

    const items = [
      { role: 'Outerwear (Cropped)', item: currentOutfit.outerwear },
      { role: 'Top (Tucked)', item: currentOutfit.top },
      { role: 'Bottom (High Rise)', item: currentOutfit.bottom },
      { role: 'Footwear (Tonal)', item: currentOutfit.footwear },
      { role: 'Accent Piece', item: currentOutfit.accessory }
    ].filter(x => x.item !== null && x.item !== undefined);

    container.innerHTML = items.map(entry => {
      const it = entry.item;
      return `
        <div class="piece-card">
          <div class="piece-color-dot" style="background-color: ${it.color};"></div>
          <div class="piece-details">
            <div class="piece-role">${entry.role}</div>
            <div class="piece-name">${it.name}</div>
            <div class="piece-tag-row">
              <span class="piece-tag">${it.accent || 'Vertical Base'}</span>
              ${it.rise === 'high' || it.rise === 'cropped' ? `<span class="piece-tag highlight">+Height</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Render Elevation Rationales
    const evalList = document.getElementById('elevation-list');
    if (evalList) {
      evalList.innerHTML = currentOutfit.evaluation.rationales.map(r => `
        <li class="elevation-item">${r}</li>
      `).join('');
    }
  }

  // =========================================================================
  // 6. VISUAL SILHOUETTE PROPORTION CANVAS
  // =========================================================================

  function renderProportionSilhouette() {
    const canvas = document.getElementById('silhouette-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // Compute proportional splits based on current outfit
    const isHighRise = currentOutfit && currentOutfit.bottom && currentOutfit.bottom.rise === 'high';
    const isCropped = currentOutfit && currentOutfit.outerwear && currentOutfit.outerwear.rise === 'cropped';

    // Proportional breakdown
    const headH = 26;
    const neckH = 8;
    const torsoY = headH + neckH;
    const waistY = isHighRise ? (torsoY + (isCropped ? 52 : 62)) : (torsoY + 76);
    const legLength = H - waistY - 14;

    const centerX = W / 2;

    // 1. Head
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.ellipse(centerX, headH / 2 + 4, 11, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Neck
    ctx.fillRect(centerX - 3, headH + 2, 6, 6);

    // 3. Torso (Upper 1/3)
    const topColor = currentOutfit && currentOutfit.top ? currentOutfit.top.color : '#3B82F6';
    ctx.fillStyle = topColor;
    ctx.beginPath();
    ctx.moveTo(centerX - 24, torsoY);
    ctx.lineTo(centerX + 24, torsoY);
    ctx.lineTo(centerX + 18, waistY);
    ctx.lineTo(centerX - 18, waistY);
    ctx.closePath();
    ctx.fill();

    // If cropped jacket is worn, show layered crop line
    if (isCropped && currentOutfit.outerwear) {
      ctx.strokeStyle = currentOutfit.outerwear.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(centerX - 26, torsoY + 2);
      ctx.lineTo(centerX - 20, waistY - 6);
      ctx.lineTo(centerX + 20, waistY - 6);
      ctx.lineTo(centerX + 26, torsoY + 2);
      ctx.stroke();
    }

    // 4. Waistline Indicator Line
    ctx.strokeStyle = '#00E676';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(centerX - 32, waistY);
    ctx.lineTo(centerX + 32, waistY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 5. Lower Body (Legs: 2/3rds Column)
    const botColor = currentOutfit && currentOutfit.bottom ? currentOutfit.bottom.color : '#1E293B';
    ctx.fillStyle = botColor;

    // Left leg
    ctx.beginPath();
    ctx.moveTo(centerX - 18, waistY);
    ctx.lineTo(centerX - 2, waistY + 12);
    ctx.lineTo(centerX - 4, H - 16);
    ctx.lineTo(centerX - 15, H - 16);
    ctx.closePath();
    ctx.fill();

    // Right leg
    ctx.beginPath();
    ctx.moveTo(centerX + 2, waistY + 12);
    ctx.lineTo(centerX + 18, waistY);
    ctx.lineTo(centerX + 15, H - 16);
    ctx.lineTo(centerX + 4, H - 16);
    ctx.closePath();
    ctx.fill();

    // 6. Footwear (Tonal extension)
    const shoeColor = currentOutfit && currentOutfit.footwear ? currentOutfit.footwear.color : '#00E676';
    ctx.fillStyle = shoeColor;

    // Left shoe
    ctx.beginPath();
    ctx.ellipse(centerX - 10, H - 8, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right shoe
    ctx.beginPath();
    ctx.ellipse(centerX + 10, H - 8, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 7. Golden Ratio Bracket
    ctx.strokeStyle = '#00D2FF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Torso bracket
    ctx.moveTo(centerX - 36, torsoY);
    ctx.lineTo(centerX - 40, torsoY);
    ctx.lineTo(centerX - 40, waistY);
    ctx.lineTo(centerX - 36, waistY);
    // Leg bracket
    ctx.moveTo(centerX - 36, waistY + 2);
    ctx.lineTo(centerX - 42, waistY + 2);
    ctx.lineTo(centerX - 42, H - 6);
    ctx.lineTo(centerX - 36, H - 6);
    ctx.stroke();
  }

  // =========================================================================
  // 7. OPTICAL HEIGHT SIMULATOR
  // =========================================================================

  function renderSimulator() {
    const canvas = document.getElementById('sim-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const rise = state.simSettings.rise; // 'low', 'mid', 'high'
    const jacket = state.simSettings.jacket; // 'cropped', 'regular', 'long'
    const contrast = state.simSettings.contrast; // 'tonal', 'high'

    const centerX = W / 2;
    const headH = 30;
    const torsoY = 40;

    let waistY = torsoY + 74;
    if (rise === 'high') waistY = torsoY + 54;
    if (rise === 'low') waistY = torsoY + 90;

    let jacketY = waistY;
    if (jacket === 'cropped') jacketY = waistY - 6;
    if (jacket === 'long') jacketY = waistY + 45;

    // Head
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.ellipse(centerX, 20, 14, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Torso
    ctx.fillStyle = '#6366F1';
    ctx.beginPath();
    ctx.moveTo(centerX - 28, torsoY);
    ctx.lineTo(centerX + 28, torsoY);
    ctx.lineTo(centerX + 20, waistY);
    ctx.lineTo(centerX - 20, waistY);
    ctx.closePath();
    ctx.fill();

    // Jacket Overlay
    ctx.fillStyle = 'rgba(236, 72, 153, 0.85)';
    ctx.beginPath();
    ctx.moveTo(centerX - 30, torsoY);
    ctx.lineTo(centerX + 30, torsoY);
    ctx.lineTo(centerX + 24, jacketY);
    ctx.lineTo(centerX - 24, jacketY);
    ctx.closePath();
    ctx.fill();

    // Trousers
    ctx.fillStyle = '#0F172A';
    // Left leg
    ctx.beginPath();
    ctx.moveTo(centerX - 20, waistY);
    ctx.lineTo(centerX - 2, waistY + 16);
    ctx.lineTo(centerX - 5, H - 24);
    ctx.lineTo(centerX - 18, H - 24);
    ctx.closePath();
    ctx.fill();

    // Right leg
    ctx.beginPath();
    ctx.moveTo(centerX + 2, waistY + 16);
    ctx.lineTo(centerX + 20, waistY);
    ctx.lineTo(centerX + 18, H - 24);
    ctx.lineTo(centerX + 5, H - 24);
    ctx.closePath();
    ctx.fill();

    // Footwear
    ctx.fillStyle = (contrast === 'tonal') ? '#0F172A' : '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX - 12, H - 14, 10, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(centerX + 12, H - 14, 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Update Simulator Stats
    const torsoHeight = waistY - torsoY;
    const legHeight = H - waistY - 14;
    const legPercent = Math.round((legHeight / (torsoHeight + legHeight)) * 100);
    const torsoPercent = 100 - legPercent;

    let deltaInches = 0;
    if (rise === 'high') deltaInches += 2.4;
    else if (rise === 'mid') deltaInches += 1.0;

    if (jacket === 'cropped') deltaInches += 1.4;
    else if (jacket === 'long') deltaInches -= 1.2;

    if (contrast === 'tonal') deltaInches += 0.8;
    else deltaInches -= 0.6;

    const statRatio = document.getElementById('sim-stat-ratio');
    const statDelta = document.getElementById('sim-stat-delta');
    const statElong = document.getElementById('sim-stat-elong');

    if (statRatio) statRatio.textContent = `1 : ${(legPercent / torsoPercent).toFixed(1)} (${torsoPercent}% / ${legPercent}%)`;
    if (statDelta) {
      statDelta.textContent = (deltaInches >= 0 ? `+${deltaInches.toFixed(1)}` : deltaInches.toFixed(1)) + ' inches';
      statDelta.className = deltaInches >= 2.0 ? 'accent-text' : (deltaInches < 0 ? 'danger-link' : '');
    }
    if (statElong) {
      statElong.textContent = legPercent >= 65 ? 'Max Elongation (2/3rds)' : (legPercent < 55 ? 'Compressed (Chapped)' : 'Moderate');
    }
  }

  // =========================================================================
  // 8. PAIRING ASSISTANT (What to Wear With What)
  // =========================================================================

  function renderPairingAssistant() {
    const select = document.getElementById('pairing-anchor-select');
    if (!select) return;

    // Populate select options
    select.innerHTML = state.wardrobe.map(it => `
      <option value="${it.id}">${it.name} (${it.category.toUpperCase()})</option>
    `).join('');

    const anchorId = select.value || (state.wardrobe[0] ? state.wardrobe[0].id : null);
    if (anchorId) {
      select.value = anchorId;
      showPairingFor(anchorId);
    }
  }

  function showPairingFor(anchorId) {
    const anchor = state.wardrobe.find(i => i.id === anchorId);
    if (!anchor) return;

    const showcase = document.getElementById('anchor-showcase');
    const styleObj = STYLES.find(s => s.id === anchor.style) || STYLES[0];

    if (showcase) {
      showcase.innerHTML = `
        <div class="anchor-header">
          <span class="anchor-title">${anchor.name}</span>
          <span class="anchor-style">${styleObj.name}</span>
        </div>
        <p class="anchor-rule">${styleObj.rules}</p>
      `;
    }

    // Find complementary companion pieces
    const companionGrid = document.getElementById('companion-grid');
    if (!companionGrid) return;

    const companions = [];

    // Complement based on category
    if (anchor.category === 'tops') {
      const bottoms = state.wardrobe.filter(i => i.category === 'bottoms');
      const croppedOuter = state.wardrobe.filter(i => i.category === 'outerwear' && i.rise === 'cropped');
      const tonalShoes = state.wardrobe.filter(i => i.category === 'footwear');

      if (bottoms[0]) companions.push({ role: 'Ideal Elongating Bottom', item: bottoms[0], why: 'High-rise cut tucks neatly under this top to lock in the 2/3 ratio.' });
      if (croppedOuter[0]) companions.push({ role: 'Waist-Cropped Outerwear', item: croppedOuter[0], why: 'Stops right above hip to reveal maximum leg span.' });
      if (tonalShoes[0]) companions.push({ role: 'Footwear Partner', item: tonalShoes[0], why: 'Matches lower body tones to eliminate ankle friction.' });
    } else if (anchor.category === 'bottoms') {
      const tops = state.wardrobe.filter(i => i.category === 'tops');
      const jackets = state.wardrobe.filter(i => i.category === 'outerwear' && i.rise === 'cropped');
      const shoes = state.wardrobe.filter(i => i.category === 'footwear');

      if (tops[0]) companions.push({ role: 'Fitted Companion Top', item: tops[0], why: 'Tucked neatly into waistband to define visual waist starting point.' });
      if (jackets[0]) companions.push({ role: 'Cropped Layer', item: jackets[0], why: 'Complements the high-rise silhouette with architectural framing.' });
      if (shoes[0]) companions.push({ role: 'Tonal Shoe Match', item: shoes[0], why: 'Blends into pant hem to continue uninterrupted leg line.' });
    } else {
      const tops = state.wardrobe.filter(i => i.category === 'tops');
      const bottoms = state.wardrobe.filter(i => i.category === 'bottoms');
      if (tops[0]) companions.push({ role: 'Companion Top', item: tops[0], why: 'Harmonizes color and silhouette weight.' });
      if (bottoms[0]) companions.push({ role: 'Companion Bottom', item: bottoms[0], why: 'Maintains vertical column structure.' });
    }

    companionGrid.innerHTML = companions.map(c => `
      <div class="companion-card">
        <div class="comp-info">
          <div class="comp-role">${c.role}</div>
          <div class="comp-name">${c.item.name}</div>
          <div class="comp-why">${c.why}</div>
        </div>
        <div class="comp-score">+Height</div>
      </div>
    `).join('');
  }

  // =========================================================================
  // 9. WHAT TO BUY NEXT (Smart Wardrobe Gap Analysis)
  // =========================================================================

  const SMART_BUY_CATALOG = [
    {
      category: 'anchors',
      name: 'High-Rise Architectural Pleated Trousers (Dartmouth Green)',
      tag: 'Vertical Anchor',
      reason: 'Your closet needs an ultra-high rise tailored green anchor to unlock 6 continuous monochromatic columns.',
      price: '$120',
      itemToAdd: { name: 'High-Rise Architectural Pleated Trousers', category: 'bottoms', style: 'americanclassic', color: '#14532D', rise: 'high', heightWeight: 0.99, accent: 'Monochrome Anchor' }
    },
    {
      category: 'anchors',
      name: 'Cropped Boxy Worker Jacket in Washed Black (Waist Hem)',
      tag: 'Torso Shortener',
      reason: 'Stops firmly at your waistline, instantly taking 2 inches off your torso visual footprint.',
      price: '$145',
      itemToAdd: { name: 'Cropped Boxy Worker Jacket in Washed Black', category: 'outerwear', style: 'streetwear', color: '#1E293B', rise: 'cropped', heightWeight: 0.98, accent: 'Waist-Cropped' }
    },
    {
      category: 'catalysts',
      name: 'Vintage 90s Football Matchday Collared Jersey (Scarlet/White)',
      tag: 'Style Catalyst',
      reason: 'Adds authentic Bloke Core flavor that tucks effortlessly into denim and cargos.',
      price: '$85',
      itemToAdd: { name: 'Vintage 90s Football Matchday Collared Jersey', category: 'tops', style: 'blokecore', color: '#B91C1C', rise: 'mid', heightWeight: 0.92, accent: 'Terrace Collar' }
    },
    {
      category: 'catalysts',
      name: 'Pagoda-Shoulder Lamé Velvet Blazer in Royal Amethyst',
      tag: 'Presence & Stature',
      reason: 'Elevates your Glamoratti / Vamp Romantic presence with upward-sculpted shoulders.',
      price: '$190',
      itemToAdd: { name: 'Pagoda-Shoulder Lamé Velvet Blazer', category: 'outerwear', style: 'glamoratti', color: '#581C87', rise: 'cropped', heightWeight: 0.99, accent: 'Sculpted Peak' }
    },
    {
      category: 'footwear',
      name: 'Pointed Chrome Chelsea Boots with Seamless Shaft',
      tag: 'Leg Extension',
      reason: 'Eliminates ankle pooling and creates an unbroken optical continuation to the ground.',
      price: '$160',
      itemToAdd: { name: 'Pointed Chrome Chelsea Boots with Seamless Shaft', category: 'footwear', style: 'extracelestial', color: '#E2E8F0', rise: 'seamless', heightWeight: 0.98, accent: 'Seamless Shaft' }
    }
  ];

  function renderBuyRecommendations() {
    const anchorsContainer = document.getElementById('buy-anchors-list');
    const catalystsContainer = document.getElementById('buy-catalysts-list');
    const footwearContainer = document.getElementById('buy-footwear-list');

    if (!anchorsContainer || !catalystsContainer || !footwearContainer) return;

    const renderList = (items) => items.map((it, idx) => `
      <div class="buy-card">
        <div class="buy-info">
          <div class="buy-tag">${it.tag} • ${it.price}</div>
          <div class="buy-name">${it.name}</div>
          <div class="buy-reason">${it.reason}</div>
        </div>
        <button class="buy-add-btn" data-buy-idx="${idx}">+ Add to Closet</button>
      </div>
    `).join('');

    anchorsContainer.innerHTML = renderList(SMART_BUY_CATALOG.filter(i => i.category === 'anchors'));
    catalystsContainer.innerHTML = renderList(SMART_BUY_CATALOG.filter(i => i.category === 'catalysts'));
    footwearContainer.innerHTML = renderList(SMART_BUY_CATALOG.filter(i => i.category === 'footwear'));

    // Bind Add buttons
    document.querySelectorAll('.buy-add-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-buy-idx'), 10);
        const buyItem = SMART_BUY_CATALOG[idx];
        if (buyItem) {
          triggerHaptic(30);
          playChime(523.25, 783.99);
          const newItem = Object.assign({}, buyItem.itemToAdd, { id: 'item_' + Date.now() });
          state.wardrobe.push(newItem);
          saveState();
          renderWardrobe();
          renderPairingAssistant();
          btn.textContent = '✓ In Closet';
          btn.style.borderColor = '#00E676';
          btn.style.color = '#00E676';
        }
      });
    });
  }

  // =========================================================================
  // 10. WARDROBE GRID & MANAGEMENT
  // =========================================================================

  function renderWardrobe(categoryFilter = 'all') {
    const grid = document.getElementById('wardrobe-grid');
    const countLabel = document.getElementById('wardrobe-count-label');
    if (!grid) return;

    let items = state.wardrobe;
    if (categoryFilter !== 'all') {
      items = items.filter(i => i.category === categoryFilter);
    }

    if (countLabel) {
      countLabel.textContent = `${state.wardrobe.length} total pieces • ${items.length} shown`;
    }

    grid.innerHTML = items.map(it => {
      const styleObj = STYLES.find(s => s.id === it.style) || STYLES[0];
      return `
        <div class="wardrobe-card">
          <div class="wardrobe-card-top">
            <span class="item-cat-badge">${it.category}</span>
            <div class="item-swatch" style="background-color: ${it.color};"></div>
          </div>
          <div class="item-card-title">${it.name}</div>
          <div class="item-card-style">${styleObj.name}</div>
          <div class="item-height-tag">${it.rise ? (it.rise.toUpperCase() + ' CUT') : 'VERTICAL FIT'}</div>
          <button class="card-pair-action" data-anchor-id="${it.id}">Pair This Piece</button>
        </div>
      `;
    }).join('');

    // Bind Pair buttons
    grid.querySelectorAll('.card-pair-action').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const anchorId = e.currentTarget.getAttribute('data-anchor-id');
        triggerHaptic(20);
        switchTab('tab-pairing');
        const select = document.getElementById('pairing-anchor-select');
        if (select) {
          select.value = anchorId;
          showPairingFor(anchorId);
        }
      });
    });
  }

  // =========================================================================
  // 11. SAVED LOOKS
  // =========================================================================

  function renderSavedLooks() {
    const grid = document.getElementById('saved-looks-grid');
    const countLabel = document.getElementById('saved-count-label');
    if (!grid) return;

    if (countLabel) {
      countLabel.textContent = `${state.savedLooks.length} curated looks`;
    }

    if (state.savedLooks.length === 0) {
      grid.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <p>No saved looks yet.</p>
          <p style="font-size: 0.76rem; margin-top: 4px;">Generate an outfit and tap "Save to Looks" to build your lookbook.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = state.savedLooks.map((look, idx) => {
      const styleObj = STYLES.find(s => s.id === look.styleId) || STYLES[0];
      return `
        <div class="saved-look-card">
          <div class="saved-look-header">
            <span class="saved-style-tag">${styleObj.name}</span>
            <span class="saved-boost">+${look.evaluation.inchesBoost}″ Height</span>
          </div>
          <div class="saved-items-row">
            <span class="saved-chip">${look.top ? look.top.name : ''}</span>
            <span class="saved-chip">${look.bottom ? look.bottom.name : ''}</span>
            ${look.outerwear ? `<span class="saved-chip">${look.outerwear.name}</span>` : ''}
            <span class="saved-chip">${look.footwear ? look.footwear.name : ''}</span>
          </div>
          <button class="saved-delete-btn" data-delete-idx="${idx}">Delete Look</button>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.saved-delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-delete-idx'), 10);
        state.savedLooks.splice(idx, 1);
        saveState();
        renderSavedLooks();
      });
    });
  }

  // =========================================================================
  // 12. NAVIGATION & TABS
  // =========================================================================

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.tab-view').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const targetTab = document.getElementById(tabId);
    if (targetTab) targetTab.classList.add('active');

    const targetNav = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    if (targetNav) targetNav.classList.add('active');

    triggerHaptic(15);

    if (tabId === 'tab-wardrobe') renderWardrobe();
    if (tabId === 'tab-pairing') renderPairingAssistant();
    if (tabId === 'tab-buy') renderBuyRecommendations();
    if (tabId === 'tab-saved') renderSavedLooks();
  }

  // =========================================================================
  // 13. MODAL LOGIC & EVENT LISTENERS
  // =========================================================================

  function initModals() {
    const profileModal = document.getElementById('profile-modal');
    const simModal = document.getElementById('simulator-modal');
    const addModal = document.getElementById('add-item-modal');

    // Open Profile
    document.getElementById('profile-toggle-btn')?.addEventListener('click', () => {
      triggerHaptic(20);
      profileModal.classList.add('active');
    });
    document.getElementById('close-profile-btn')?.addEventListener('click', () => {
      profileModal.classList.remove('active');
    });

    // Open Simulator
    document.getElementById('simulator-toggle-btn')?.addEventListener('click', () => {
      triggerHaptic(20);
      simModal.classList.add('active');
      renderSimulator();
    });
    document.getElementById('close-sim-btn')?.addEventListener('click', () => {
      simModal.classList.remove('active');
    });

    // Open Add Item
    document.getElementById('add-item-btn')?.addEventListener('click', () => {
      triggerHaptic(20);
      addModal.classList.add('active');
    });
    document.getElementById('close-add-btn')?.addEventListener('click', () => {
      addModal.classList.remove('active');
    });

    // Close on backdrop tap
    [profileModal, simModal, addModal].forEach(m => {
      m?.addEventListener('click', (e) => {
        if (e.target === m) m.classList.remove('active');
      });
    });

    // Profile Sliders
    const heightSlider = document.getElementById('profile-height-slider');
    const heightVal = document.getElementById('profile-height-val');
    const weightSlider = document.getElementById('profile-weight-slider');
    const weightVal = document.getElementById('profile-weight-val');

    heightSlider?.addEventListener('input', (e) => {
      const cm = parseInt(e.target.value, 10);
      const totalInches = cm / 2.54;
      const ft = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      heightVal.textContent = `${cm} cm (${ft}′${inches}″)`;
      state.user.heightCm = cm;
      document.getElementById('header-height-badge').textContent = `${cm}cm`;
    });

    weightSlider?.addEventListener('input', (e) => {
      const kg = parseInt(e.target.value, 10);
      const lbs = Math.round(kg * 2.20462);
      weightVal.textContent = `${kg} kg (${lbs} lbs)`;
      state.user.weightKg = kg;
    });

    // Profile Proportion Control
    document.querySelectorAll('#profile-proportion-control .segment-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('#profile-proportion-control .segment-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        state.user.proportion = e.currentTarget.getAttribute('data-prop');
      });
    });

    // Save Profile
    document.getElementById('save-profile-btn')?.addEventListener('click', () => {
      saveState();
      triggerHaptic(30);
      playChime(523.25, 659.25);
      profileModal.classList.remove('active');
      generateOutfit();
    });

    // Simulator Segment Controls
    const bindSimControl = (containerId, settingKey) => {
      document.querySelectorAll(`#${containerId} .segment-btn`).forEach(btn => {
        btn.addEventListener('click', (e) => {
          document.querySelectorAll(`#${containerId} .segment-btn`).forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          state.simSettings[settingKey] = e.currentTarget.getAttribute(`data-${settingKey === 'jacket' ? 'length' : settingKey}`);
          triggerHaptic(15);
          renderSimulator();
        });
      });
    };

    bindSimControl('sim-rise-control', 'rise');
    bindSimControl('sim-jacket-control', 'jacket');
    bindSimControl('sim-contrast-control', 'contrast');

    // Add Garment Save
    document.getElementById('save-new-item-btn')?.addEventListener('click', () => {
      const name = document.getElementById('item-name').value.trim();
      const cat = document.getElementById('item-category').value;
      const style = document.getElementById('item-style').value;
      const riseActive = document.querySelector('#item-rise-control .segment-btn.active');
      const rise = riseActive ? riseActive.getAttribute('data-val') : 'high';

      if (!name) {
        alert('Please enter a garment name');
        return;
      }

      const newItem = {
        id: 'item_' + Date.now(),
        name: name,
        category: cat,
        style: style,
        color: selectedColor || '#00E676',
        rise: rise,
        heightWeight: rise === 'high' ? 0.98 : 0.85,
        accent: 'Personal Piece'
      };

      state.wardrobe.unshift(newItem);
      saveState();
      triggerHaptic(30);
      playChime(440, 880);
      addModal.classList.remove('active');
      document.getElementById('item-name').value = '';
      renderWardrobe();
      renderPairingAssistant();
    });
  }

  // Color picker palette
  let selectedColor = '#00E676';
  const PALETTE = ['#00E676', '#00D2FF', '#EC4899', '#A855F7', '#F59E0B', '#EF4444', '#1E293B', '#F8FAFC', '#78350F', '#14532D'];

  function initColorPicker() {
    const picker = document.getElementById('item-color-picker');
    if (!picker) return;

    picker.innerHTML = PALETTE.map(c => `
      <div class="color-option ${c === selectedColor ? 'selected' : ''}" style="background-color: ${c};" data-color="${c}"></div>
    `).join('');

    picker.querySelectorAll('.color-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        picker.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
        e.currentTarget.classList.add('selected');
        selectedColor = e.currentTarget.getAttribute('data-color');
      });
    });
  }

  // Populate 17 styles in Add modal dropdown
  function initAddStyleDropdown() {
    const sel = document.getElementById('item-style');
    if (!sel) return;
    sel.innerHTML = STYLES.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }

  // Populate Style Carousel
  function initStyleCarousel() {
    const carousel = document.getElementById('style-carousel');
    if (!carousel) return;

    carousel.innerHTML = STYLES.map(s => `
      <div class="style-card ${s.id === state.activeStyle ? 'active' : ''}" data-style-id="${s.id}">
        <span class="style-badge-tag" style="background-color: ${s.badgeColor}25; color: ${s.badgeColor};">${s.id.toUpperCase()}</span>
        <div class="style-name">${s.name}</div>
        <div class="style-preview-swatches">
          ${s.colors.map(c => `<div class="swatch" style="background-color: ${c};"></div>`).join('')}
        </div>
      </div>
    `).join('');

    carousel.querySelectorAll('.style-card').forEach(card => {
      card.addEventListener('click', (e) => {
        carousel.querySelectorAll('.style-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        state.activeStyle = card.getAttribute('data-style-id');
        triggerHaptic(20);
        generateOutfit(state.activeStyle);
      });
    });
  }

  // Setup Global Actions
  function initGlobalActions() {
    // Generate outfit button
    document.getElementById('generate-outfit-btn')?.addEventListener('click', () => {
      generateOutfit(state.activeStyle);
    });

    // Save Outfit Button
    document.getElementById('save-outfit-btn')?.addEventListener('click', () => {
      if (!currentOutfit) return;
      triggerHaptic(30);
      playChime(523.25, 783.99);
      state.savedLooks.unshift(currentOutfit);
      saveState();
      alert('✓ Look saved to your personal lookbook!');
    });

    // Share Outfit
    document.getElementById('share-outfit-btn')?.addEventListener('click', () => {
      if (!currentOutfit) return;
      triggerHaptic(20);
      const text = `Stylist Height Fit: ${currentOutfit.evaluation.score}% Proportional Score (+${currentOutfit.evaluation.inchesBoost}″ visual boost) wearing ${currentOutfit.top.name} with ${currentOutfit.bottom.name}!`;
      if (navigator.share) {
        navigator.share({ title: 'My Stylist Fit', text: text }).catch(() => {});
      } else {
        alert(text);
      }
    });

    // Wardrobe Category Tabs
    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const cat = e.currentTarget.getAttribute('data-category');
        triggerHaptic(15);
        renderWardrobe(cat);
      });
    });

    // Pairing Anchor Dropdown
    document.getElementById('pairing-anchor-select')?.addEventListener('change', (e) => {
      triggerHaptic(15);
      showPairingFor(e.target.value);
    });

    // Clear Saved Looks
    document.getElementById('clear-saved-btn')?.addEventListener('click', () => {
      if (confirm('Clear all saved looks?')) {
        state.savedLooks = [];
        saveState();
        renderSavedLooks();
      }
    });

    // Bottom Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const tab = e.currentTarget.getAttribute('data-tab');
        switchTab(tab);
      });
    });
  }

  // =========================================================================
  // 14. INITIALIZATION SEQUENCE
  // =========================================================================
  function init() {
    loadState();
    initStyleCarousel();
    initAddStyleDropdown();
    initColorPicker();
    initModals();
    initGlobalActions();

    // Initial outfit generation
    generateOutfit(state.activeStyle);
    renderWardrobe();
    renderPairingAssistant();
    renderBuyRecommendations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
