import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
  Alert
} from 'react-native';

const { width } = Dimensions.get('window');

// =========================================================================
// 1. 17 VIBRANT, ALIVE & EXPRESSIVE STYLE SUBCULTURES
// =========================================================================
const STYLES = [
  {
    id: 'y2k',
    name: 'Y2K Nostalgia',
    tagline: 'Cyber optimism, rave metallics & neon baby tees',
    badgeColor: '#EC4899',
    colors: ['#E2E8F0', '#06B6D4', '#EC4899', '#A855F7'],
    rules: 'High-waisted parachute cargos + cropped metallic bomber locks in the 2:3 vertical split without losing the cyber edge.',
    catalyst: 'Cropped Chrome Silver Metallic Bomber'
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    tagline: 'Architectural cuts, raw selvedge & high-impact graphics',
    badgeColor: '#3B82F6',
    colors: ['#1E293B', '#3B82F6', '#F97316', '#F8FAFC'],
    rules: 'Drop-shoulder tees tucked into high-rise raw denim with cropped worker jackets. Tonal sneakers prevent ankle cutoffs.',
    catalyst: 'High-Rise Raw Boxy Selvedge Denim'
  },
  {
    id: 'glamoratti',
    name: 'Glamoratti',
    tagline: '80s power revival, liquid lamé & sculpted shoulders',
    badgeColor: '#F59E0B',
    colors: ['#F59E0B', '#10B981', '#6366F1', '#D97706'],
    rules: 'Sculpted pagoda shoulders pull the eye upward; high-waisted pleated lamé trousers create an endless vertical lower column.',
    catalyst: 'Sculpted Pagoda-Shoulder Cropped Blazer'
  },
  {
    id: 'poetcore',
    name: 'Poetcore',
    tagline: 'Literary romanticism, rich tweeds & analog archivists',
    badgeColor: '#84CC16',
    colors: ['#78350F', '#14532D', '#881337', '#FEF3C7'],
    rules: 'High-rise pleated wool trousers paired with a tucked waffle henley and cropped corduroy chore jacket.',
    catalyst: 'High-Rise Pleated Tweed Trousers'
  },
  {
    id: 'khakicoded',
    name: 'Khaki Coded',
    tagline: 'Architectural safari utility & elevated travel exploration',
    badgeColor: '#D97706',
    colors: ['#B45309', '#3F6212', '#78350F', '#FDE68A'],
    rules: 'Monochromatic columns of warm tobacco and deep sand eliminate horizontal breaks. High-rise field trousers add inches.',
    catalyst: 'Pleated Linen Field Trousers in Warm Sand'
  },
  {
    id: 'dadstyle',
    name: 'Dad Style',
    tagline: 'Ironic 90s comfort, collegiate colorblocks & retro runners',
    badgeColor: '#0EA5E9',
    colors: ['#0284C7', '#DC2626', '#E2E8F0', '#475569'],
    rules: 'Tuck vintage collegiate crewnecks into high-waisted washed 550s. The cropped hem of a 90s windbreaker lengthens legs.',
    catalyst: 'High-Waist Washed 550s Relaxed Denim'
  },
  {
    id: 'dudestyle',
    name: 'Dude Style',
    tagline: 'California coastal surf nonchalance & waffle knits',
    badgeColor: '#FB923C',
    colors: ['#EA580C', '#0D9488', '#F59E0B', '#FED7AA'],
    rules: 'Cropped wide-leg corduroys with an open vertical waffle overshirt draw the eye up and down without interruption.',
    catalyst: 'Cropped Wide-Leg Corduroy Trousers'
  },
  {
    id: 'athleisure',
    name: 'Athleisure',
    tagline: 'Aerodynamic dynamism & technical street athleticism',
    badgeColor: '#10B981',
    colors: ['#10B981', '#06B6D4', '#0F172A', '#F1F5F9'],
    rules: 'Tapered technical track pants with continuous vertical side-striping paired with seamless monochromatic runners.',
    catalyst: 'Seamless Tapered Track Trousers'
  },
  {
    id: 'techwear',
    name: 'Techwear',
    tagline: 'Cyber-tactical ergonomics & waterproof taped geometry',
    badgeColor: '#6366F1',
    colors: ['#1E1B4B', '#4338CA', '#06B6D4', '#F43F5E'],
    rules: 'High-rise technical cargos with vertical fidlock strap accents. Avoid bulky low-hanging thigh pouches.',
    catalyst: 'High-Rise Ergonomic Shell Cargos'
  },
  {
    id: 'gorpcore',
    name: 'Gorpcore',
    tagline: 'High-altitude expedition shells & vibrant trail lugs',
    badgeColor: '#E11D48',
    colors: ['#9333EA', '#EA580C', '#15803D', '#E2E8F0'],
    rules: 'Cropped alpine shell jacket in vivid signal orange with dark ripstop trousers extends the lower visual to 70%.',
    catalyst: 'Cropped 3-Layer Alpine Gore-Tex Mountain Shell'
  },
  {
    id: 'blokecore',
    name: 'Bloke Core',
    tagline: '90s football match-day terrace pride & vintage jerseys',
    badgeColor: '#22C55E',
    colors: ['#15803D', '#1D4ED8', '#B91C1C', '#FFFFFF'],
    rules: 'Tuck vintage collared jerseys neatly into straight-leg 501s. Keep Adidas terrace gum-soles low-profile.',
    catalyst: 'Vintage 90s Celtic FC Collared Jersey'
  },
  {
    id: 'vampromantic',
    name: 'Vamp Romantic',
    tagline: 'Decadent dark elegance, rich velvets & Victorian poetry',
    badgeColor: '#9333EA',
    colors: ['#581C87', '#881337', '#0F172A', '#E2E8F0'],
    rules: 'Flowing high-waisted pleated trousers paired with a tailored velvet frock blazer ending right at the hip.',
    catalyst: 'Tailored Velvet Peak-Lapel Frock Blazer'
  },
  {
    id: 'extracelestial',
    name: 'Extra Celestial',
    tagline: 'Cosmic surrealism, nebula silks & liquid space-age chrome',
    badgeColor: '#818CF8',
    colors: ['#312E81', '#4F46E5', '#C084FC', '#E0E7FF'],
    rules: 'Shimmering constellation jacquards with vertical gradient lines from midnight blue to liquid silver.',
    catalyst: 'Constellation-Jacquard Liquid Space Jacket'
  },
  {
    id: 'wilderkind',
    name: 'Wilderkind',
    tagline: 'Whimsical woodland folklore, moss textures & storybook earth',
    badgeColor: '#16A34A',
    colors: ['#14532D', '#713F12', '#CA8A04', '#FEF9C3'],
    rules: 'High-waisted corduroy trousers with vertical ribbing, paired with a tucked fawn-embroidered knit.',
    catalyst: 'Vertical-Wale High-Rise Corduroys in Moss'
  },
  {
    id: 'miximalism',
    name: 'Miximalism',
    tagline: 'Deliberate, curated visual abundance & clashing print poetry',
    badgeColor: '#F43F5E',
    colors: ['#BE123C', '#4338CA', '#CA8A04', '#047857'],
    rules: 'Layer vertical pinstripes with floral jacquard vests. Ground the look with high-waisted tartan trousers.',
    catalyst: 'High-Rise Tartan Check Pleated Trousers'
  },
  {
    id: 'americanretro',
    name: 'American Retro Tattoo',
    tagline: 'Sailor Jerry traditional flash art, rugged denim & crimson ink',
    badgeColor: '#DC2626',
    colors: ['#0F172A', '#B91C1C', '#D97706', '#F8FAFC'],
    rules: 'Tuck heavyweight Panther flash graphic tees into high-rise canvas work pants. Add a cropped selvedge jacket.',
    catalyst: 'Cropped Type-II Selvedge Denim Worker Jacket'
  },
  {
    id: 'americanclassic',
    name: 'American Classic / Sport',
    tagline: 'Ivy League heritage, cricket cables & varsity competition',
    badgeColor: '#0369A1',
    colors: ['#1E3A8A', '#047857', '#FFFFFF', '#B45309'],
    rules: 'The V-neck of a cricket sweater creates a strong vertical arrowhead directing the eye down to high-rise tennis trousers.',
    catalyst: 'Deep V-Neck Varsity Cricket Sweater'
  }
];

// =========================================================================
// 2. CURATED WARDROBE PIECES
// =========================================================================
const INITIAL_WARDROBE = [
  { id: 'top-1', name: 'Vintage 90s Celtic FC Collared Jersey', category: 'tops', style: 'blokecore', color: '#15803D', rise: 'mid', accent: 'Terrace Heritage' },
  { id: 'top-2', name: 'Cyber Acid-Lime Baby Tee with Tribal Print', category: 'tops', style: 'y2k', color: '#84CC16', rise: 'high', accent: 'Rave Optimism' },
  { id: 'top-3', name: 'Heavyweight Sailor Jerry Panther Graphic Tee', category: 'tops', style: 'americanretro', color: '#0F172A', rise: 'mid', accent: 'Traditional Flash' },
  { id: 'top-4', name: 'Cable-Knit Aran Jumper in Roasted Parchment', category: 'tops', style: 'poetcore', color: '#FEF3C7', rise: 'mid', accent: 'Literary Scholar' },
  { id: 'top-5', name: 'Silk Ruffle Poet Shirt in Royal Amethyst', category: 'tops', style: 'vampromantic', color: '#581C87', rise: 'high', accent: 'Gothic Elegance' },
  { id: 'top-6', name: 'Brutalist Drop-Shoulder Cobalt Boxy Tee', category: 'tops', style: 'streetwear', color: '#3B82F6', rise: 'mid', accent: 'Drop Shoulder' },
  { id: 'top-7', name: 'Deep V-Neck Varsity Cricket Sweater', category: 'tops', style: 'americanclassic', color: '#FFFFFF', rise: 'mid', accent: 'Vertical V-Line' },

  { id: 'bot-1', name: 'High-Rise Pleated Tweed Trousers', category: 'bottoms', style: 'poetcore', color: '#78350F', rise: 'high', accent: '2/3 Leg Elongator' },
  { id: 'bot-2', name: 'High-Waist Parachute Cargo Trousers in Silver', category: 'bottoms', style: 'y2k', color: '#E2E8F0', rise: 'high', accent: 'Liquid Column' },
  { id: 'bot-3', name: 'High-Rise Raw Boxy Selvedge Denim', category: 'bottoms', style: 'streetwear', color: '#1E293B', rise: 'high', accent: 'Clean Leg Line' },
  { id: 'bot-4', name: 'Pleated Linen Field Trousers in Warm Sand', category: 'bottoms', style: 'khakicoded', color: '#B45309', rise: 'high', accent: 'Monochrome Base' },
  { id: 'bot-5', name: 'High-Waist Washed 550s Relaxed Denim', category: 'bottoms', style: 'dadstyle', color: '#0284C7', rise: 'high', accent: 'Suburban Iconic' },
  { id: 'bot-6', name: 'High-Rise Ergonomic Shell Cargos', category: 'bottoms', style: 'techwear', color: '#1E1B4B', rise: 'high', accent: 'Vertical Straps' },
  { id: 'bot-7', name: 'High-Rise Tartan Check Pleated Trousers', category: 'bottoms', style: 'miximalism', color: '#BE123C', rise: 'high', accent: 'Statement Grid' },

  { id: 'out-1', name: 'Cropped Chrome Silver Metallic Bomber', category: 'outerwear', style: 'y2k', color: '#E2E8F0', rise: 'cropped', accent: 'Waist-Cropped' },
  { id: 'out-2', name: 'Sculpted Pagoda-Shoulder Cropped Blazer', category: 'outerwear', style: 'glamoratti', color: '#F59E0B', rise: 'cropped', accent: 'High Shoulder Line' },
  { id: 'out-3', name: 'Cropped 3-Layer Alpine Gore Shell', category: 'outerwear', style: 'gorpcore', color: '#EA580C', rise: 'cropped', accent: 'Alpine Visibility' },
  { id: 'out-4', name: 'Tailored Velvet Peak-Lapel Frock Blazer', category: 'outerwear', style: 'vampromantic', color: '#881337', rise: 'cropped', accent: 'Decadent Drape' },
  { id: 'out-5', name: 'Cropped Type-II Selvedge Denim Worker Jacket', category: 'outerwear', style: 'americanretro', color: '#1E293B', rise: 'cropped', accent: 'Rugged Crop' },

  { id: 'sho-1', name: 'Adidas Samba OG White & Pine Green Gum Sole', category: 'footwear', style: 'blokecore', color: '#15803D', rise: 'low-break', accent: 'Terrace Classic' },
  { id: 'sho-2', name: 'Oxblood Leather Penny Loafers with Brass Bit', category: 'footwear', style: 'poetcore', color: '#78350F', rise: 'no-break', accent: 'Unbroken Line' },
  { id: 'sho-3', name: 'Chunky New Balance 990v5 Heritage Grey', category: 'footwear', style: 'dadstyle', color: '#475569', rise: 'low-break', accent: 'Elevated Arch' },
  { id: 'sho-4', name: 'Salomon XT-6 Aggressive Trail Lug Runners', category: 'footwear', style: 'gorpcore', color: '#EA580C', rise: 'no-break', accent: 'Alpine Traction' },
  { id: 'sho-5', name: 'Chrome Metallic Chelsea Boots with Pointed Toe', category: 'footwear', style: 'extracelestial', color: '#C084FC', rise: 'seamless', accent: 'Vertical Extension' }
];

// =========================================================================
// 3. MAIN REACT NATIVE APPLICATION COMPONENT
// =========================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('outfits');
  const [activeStyle, setActiveStyle] = useState('streetwear');
  const [wardrobe, setWardrobe] = useState(INITIAL_WARDROBE);
  const [savedLooks, setSavedLooks] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');

  // User Profile State
  const [userHeight, setUserHeight] = useState(175);
  const [userWeight, setUserWeight] = useState(70);
  const [userProportion, setUserProportion] = useState('balanced');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  // Optical Simulator State
  const [simRise, setSimRise] = useState('high');
  const [simJacket, setSimJacket] = useState('cropped');
  const [simContrast, setSimContrast] = useState('tonal');

  // Pairing State
  const [selectedAnchorId, setSelectedAnchorId] = useState('bot-3');

  // Height-Optimization Evaluator
  const currentOutfit = useMemo(() => {
    const bottoms = wardrobe.filter(i => i.category === 'bottoms');
    const tops = wardrobe.filter(i => i.category === 'tops');
    const outerwear = wardrobe.filter(i => i.category === 'outerwear');
    const footwear = wardrobe.filter(i => i.category === 'footwear');

    const styleBottoms = bottoms.filter(i => i.style === activeStyle && i.rise === 'high');
    const bottom = styleBottoms[0] || bottoms[0];

    const styleTops = tops.filter(i => i.style === activeStyle);
    const top = styleTops[0] || tops[0];

    const styleOut = outerwear.filter(i => i.style === activeStyle && i.rise === 'cropped');
    const out = styleOut[0] || outerwear[0];

    const styleShoes = footwear.filter(i => i.style === activeStyle);
    const shoe = styleShoes[0] || footwear[0];

    // Compute height score
    let score = 70;
    const rationales = [];
    if (bottom && bottom.rise === 'high') {
      score += 15;
      rationales.push('High-rise waistband shifts visual waist up by ~2.5 inches.');
    }
    if (out && out.rise === 'cropped') {
      score += 10;
      rationales.push('Cropped jacket ends at waist, exposing maximum leg span (2/3rds ratio).');
    }
    if (shoe && bottom && shoe.color === bottom.color) {
      score += 5;
      rationales.push('Tonal footwear seamlessly extends vertical color column to the floor.');
    }
    rationales.push('Alive, character-rich aesthetic with zero dead-inside beige numbness.');

    const finalScore = Math.min(99, score);
    const visualBoost = (finalScore / 25).toFixed(1);

    return {
      styleId: activeStyle,
      top,
      bottom,
      outerwear: out,
      footwear: shoe,
      score: finalScore,
      visualBoost,
      rationales
    };
  }, [activeStyle, wardrobe]);

  // Active Style Object
  const currentStyleObj = STYLES.find(s => s.id === activeStyle) || STYLES[0];

  // Simulator Computed Metrics
  const simMetrics = useMemo(() => {
    let delta = 0;
    if (simRise === 'high') delta += 2.4;
    else if (simRise === 'mid') delta += 1.0;

    if (simJacket === 'cropped') delta += 1.4;
    else if (simJacket === 'long') delta -= 1.2;

    if (simContrast === 'tonal') delta += 0.8;
    else delta -= 0.6;

    const ratioText = simRise === 'high' ? '1 : 2.0 (33% / 67%)' : (simRise === 'mid' ? '1 : 1.5 (40% / 60%)' : '1 : 1.1 (48% / 52%)');
    return {
      delta: delta >= 0 ? `+${delta.toFixed(1)}"` : `${delta.toFixed(1)}"`,
      ratioText,
      isOptimal: delta >= 2.5
    };
  }, [simRise, simJacket, simContrast]);

  // Filtered Wardrobe
  const filteredWardrobe = useMemo(() => {
    if (categoryFilter === 'all') return wardrobe;
    return wardrobe.filter(i => i.category === categoryFilter);
  }, [wardrobe, categoryFilter]);

  // Selected Anchor Garment for Pairing
  const activeAnchor = wardrobe.find(i => i.id === selectedAnchorId) || wardrobe[0];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#07090E" />

      {/* Header Bar */}
      <View style={styles.header}>
        <View>
          <View style={styles.brandRow}>
            <View style={styles.liveDot} />
            <Text style={styles.brandTitle}>STYLIST</Text>
          </View>
          <Text style={styles.brandSubtitle}>Height & Aesthetic Architecture</Text>
        </View>
        <TouchableOpacity
          style={styles.profileBadgeBtn}
          onPress={() => setIsProfileModalOpen(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.profileBadgeText}>{userHeight}cm</Text>
        </TouchableOpacity>
      </View>

      {/* Height Optimization Banner */}
      <View style={styles.heightBanner}>
        <View style={styles.gaugeContainer}>
          <View style={styles.gaugeBar}>
            <View style={styles.gaugeTorso} />
            <View style={styles.gaugeLegs} />
          </View>
          <Text style={styles.gaugeText}>2:3</Text>
        </View>
        <View style={styles.bannerInfo}>
          <View style={styles.boostRow}>
            <Text style={styles.boostTitle}>+{currentOutfit.visualBoost}″ Visual Height</Text>
            <View style={styles.scorePill}>
              <Text style={styles.scorePillText}>{currentOutfit.score}% OPT</Text>
            </View>
          </View>
          <Text style={styles.bannerTip} numberOfLines={1}>
            High-rise cut + cropped jacket + low-contrast footwear
          </Text>
        </View>
        <TouchableOpacity
          style={styles.simBtn}
          onPress={() => setIsSimulatorOpen(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.simBtnText}>Simulate</Text>
        </TouchableOpacity>
      </View>

      {/* Screen Body */}
      <ScrollView style={styles.scrollBody} contentContainerStyle={styles.scrollContent}>
        
        {/* ==================== TAB 1: OUTFITS ==================== */}
        {activeTab === 'outfits' && (
          <View>
            {/* 17 Style Carousel */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Aesthetic Subculture</Text>
              <Text style={styles.sectionSubtitle}>17 popular styles • Zero dead-inside numbness</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
              {STYLES.map(style => (
                <TouchableOpacity
                  key={style.id}
                  style={[
                    styles.styleCard,
                    activeStyle === style.id && styles.styleCardActive
                  ]}
                  onPress={() => setActiveStyle(style.id)}
                  activeOpacity={0.85}
                >
                  <View style={[styles.styleBadge, { backgroundColor: `${style.badgeColor}25` }]}>
                    <Text style={[styles.styleBadgeText, { color: style.badgeColor }]}>{style.id.toUpperCase()}</Text>
                  </View>
                  <Text style={styles.styleName}>{style.name}</Text>
                  <View style={styles.swatchRow}>
                    {style.colors.map((c, i) => (
                      <View key={i} style={[styles.miniSwatch, { backgroundColor: c }]} />
                    ))}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Generated Fit Display */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Height-Optimized Fit</Text>
              <Text style={styles.sectionSubtitle}>{currentStyleObj.name} • 2/3rds Proportional Split</Text>
            </View>

            <View style={styles.outfitStage}>
              {/* Garment Cards */}
              <View style={styles.garmentStack}>
                {currentOutfit.outerwear && (
                  <View style={styles.garmentCard}>
                    <View style={[styles.colorDot, { backgroundColor: currentOutfit.outerwear.color }]} />
                    <View style={styles.garmentInfo}>
                      <Text style={styles.garmentRole}>OUTERWEAR (CROPPED)</Text>
                      <Text style={styles.garmentName}>{currentOutfit.outerwear.name}</Text>
                      <Text style={styles.garmentAccent}>{currentOutfit.outerwear.accent}</Text>
                    </View>
                  </View>
                )}
                <View style={styles.garmentCard}>
                  <View style={[styles.colorDot, { backgroundColor: currentOutfit.top.color }]} />
                  <View style={styles.garmentInfo}>
                    <Text style={styles.garmentRole}>TOP (TUCKED)</Text>
                    <Text style={styles.garmentName}>{currentOutfit.top.name}</Text>
                    <Text style={styles.garmentAccent}>{currentOutfit.top.accent}</Text>
                  </View>
                </View>
                <View style={styles.garmentCard}>
                  <View style={[styles.colorDot, { backgroundColor: currentOutfit.bottom.color }]} />
                  <View style={styles.garmentInfo}>
                    <Text style={styles.garmentRole}>BOTTOM (HIGH-RISE)</Text>
                    <Text style={styles.garmentName}>{currentOutfit.bottom.name}</Text>
                    <Text style={styles.garmentAccent}>{currentOutfit.bottom.accent}</Text>
                  </View>
                </View>
                <View style={styles.garmentCard}>
                  <View style={[styles.colorDot, { backgroundColor: currentOutfit.footwear.color }]} />
                  <View style={styles.garmentInfo}>
                    <Text style={styles.garmentRole}>FOOTWEAR (TONAL)</Text>
                    <Text style={styles.garmentName}>{currentOutfit.footwear.name}</Text>
                    <Text style={styles.garmentAccent}>{currentOutfit.footwear.accent}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Optical Height Rationales */}
            <View style={styles.elevationCard}>
              <Text style={styles.elevationTitle}>Why This Makes You Look Taller</Text>
              {currentOutfit.rationales.map((r, i) => (
                <Text key={i} style={styles.elevationItem}>• {r}</Text>
              ))}
            </View>

            {/* Save Look Action */}
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={() => {
                setSavedLooks(prev => [currentOutfit, ...prev]);
                Alert.alert('✓ Saved', 'Outfit saved to your curated Lookbook!');
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.saveBtnText}>Save to Looks</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ==================== TAB 2: WARDROBE ==================== */}
        {activeTab === 'wardrobe' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>My Wardrobe</Text>
              <Text style={styles.sectionSubtitle}>{wardrobe.length} pieces in active closet</Text>
            </View>

            {/* Category Filter Pills */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catFilterRow}>
              {['all', 'tops', 'bottoms', 'outerwear', 'footwear'].map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catPill, categoryFilter === cat && styles.catPillActive]}
                  onPress={() => setCategoryFilter(cat)}
                >
                  <Text style={[styles.catPillText, categoryFilter === cat && styles.catPillTextActive]}>
                    {cat.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Wardrobe Grid */}
            <View style={styles.wardrobeGrid}>
              {filteredWardrobe.map(item => (
                <View key={item.id} style={styles.wardrobeItemCard}>
                  <View style={[styles.colorDotLarge, { backgroundColor: item.color }]} />
                  <Text style={styles.itemCardCategory}>{item.category.toUpperCase()}</Text>
                  <Text style={styles.itemCardName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.itemCardStyle}>{item.style.toUpperCase()}</Text>
                  <TouchableOpacity
                    style={styles.itemPairBtn}
                    onPress={() => {
                      setSelectedAnchorId(item.id);
                      setActiveTab('pairing');
                    }}
                  >
                    <Text style={styles.itemPairBtnText}>Pair Piece</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ==================== TAB 3: PAIRING ASSISTANT ==================== */}
        {activeTab === 'pairing' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Pairing Assistant</Text>
              <Text style={styles.sectionSubtitle}>What to wear with what for maximum height</Text>
            </View>

            {/* Active Anchor Showcase */}
            <View style={styles.anchorBox}>
              <Text style={styles.anchorEyebrow}>CURRENT ANCHOR PIECE</Text>
              <Text style={styles.anchorHeading}>{activeAnchor.name}</Text>
              <Text style={styles.anchorSub}>{activeAnchor.style.toUpperCase()} • {activeAnchor.rise ? activeAnchor.rise.toUpperCase() : 'VERTICAL'}</Text>
            </View>

            {/* Companion Suggestions */}
            <Text style={styles.subsectionTitle}>Recommended Height Companions</Text>
            {wardrobe.filter(w => w.id !== activeAnchor.id && w.category !== activeAnchor.category).slice(0, 3).map(comp => (
              <View key={comp.id} style={styles.companionCard}>
                <View style={[styles.colorDot, { backgroundColor: comp.color }]} />
                <View style={styles.companionDetails}>
                  <Text style={styles.compCategory}>{comp.category.toUpperCase()}</Text>
                  <Text style={styles.compName}>{comp.name}</Text>
                  <Text style={styles.compWhy}>Balances torso-to-leg proportions to maintain an unbroken 2/3 line.</Text>
                </View>
                <Text style={styles.compBadge}>+Height</Text>
              </View>
            ))}
          </View>
        )}

        {/* ==================== TAB 4: WHAT TO BUY ==================== */}
        {activeTab === 'buy' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>What to Buy Next</Text>
              <Text style={styles.sectionSubtitle}>Wardrobe gap analysis • Pieces that unlock height</Text>
            </View>

            {/* Buy Recommendation Cards */}
            {[
              {
                title: 'High-Rise Architectural Pleated Trousers',
                type: 'Vertical Anchor',
                price: '$120',
                reason: 'Unlocks 6 monochromatic vertical columns across your wardrobe.',
                category: 'bottoms',
                style: 'americanclassic',
                color: '#14532D',
                rise: 'high'
              },
              {
                title: 'Cropped Boxy Worker Jacket in Washed Black',
                type: 'Torso Shortener',
                price: '$145',
                reason: 'Stops firmly at waistline, taking 2 inches off upper body footprint.',
                category: 'outerwear',
                style: 'streetwear',
                color: '#1E293B',
                rise: 'cropped'
              },
              {
                title: 'Pointed Chrome Chelsea Boots',
                type: 'Leg Extension',
                price: '$160',
                reason: 'Seamless ankle shaft extends leg line into the floor.',
                category: 'footwear',
                style: 'extracelestial',
                color: '#E2E8F0',
                rise: 'seamless'
              }
            ].map((buyItem, idx) => (
              <View key={idx} style={styles.buyCard}>
                <View style={styles.buyHeaderRow}>
                  <Text style={styles.buyType}>{buyItem.type}</Text>
                  <Text style={styles.buyPrice}>{buyItem.price}</Text>
                </View>
                <Text style={styles.buyTitle}>{buyItem.title}</Text>
                <Text style={styles.buyReason}>{buyItem.reason}</Text>
                <TouchableOpacity
                  style={styles.buyAddBtn}
                  onPress={() => {
                    setWardrobe(prev => [
                      {
                        id: `item-${Date.now()}`,
                        name: buyItem.title,
                        category: buyItem.category,
                        style: buyItem.style,
                        color: buyItem.color,
                        rise: buyItem.rise,
                        accent: 'Acquired Catalyst'
                      },
                      ...prev
                    ]);
                    Alert.alert('✓ Added', `${buyItem.title} added to your wardrobe!`);
                  }}
                >
                  <Text style={styles.buyAddBtnText}>+ Add to Closet</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* ==================== TAB 5: SAVED LOOKS ==================== */}
        {activeTab === 'saved' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Curated Lookbook</Text>
              <Text style={styles.sectionSubtitle}>{savedLooks.length} saved height-optimized outfits</Text>
            </View>

            {savedLooks.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No saved looks yet.</Text>
                <Text style={styles.emptySubtext}>Generate an outfit and tap "Save to Looks" to build your personal lookbook.</Text>
              </View>
            ) : (
              savedLooks.map((look, i) => (
                <View key={i} style={styles.savedCard}>
                  <View style={styles.savedHeader}>
                    <Text style={styles.savedStyleText}>{look.styleId.toUpperCase()}</Text>
                    <Text style={styles.savedBoostText}>+{look.visualBoost}″ Visual Height</Text>
                  </View>
                  <Text style={styles.savedPieceText}>• {look.top.name}</Text>
                  <Text style={styles.savedPieceText}>• {look.bottom.name}</Text>
                  {look.outerwear && <Text style={styles.savedPieceText}>• {look.outerwear.name}</Text>}
                  <Text style={styles.savedPieceText}>• {look.footwear.name}</Text>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>

      {/* Optical Height Simulator Modal */}
      <Modal visible={isSimulatorOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.sheetNotch} />
            <Text style={styles.modalTitle}>Optical Height Simulator</Text>
            <Text style={styles.modalSubtitle}>Adjust rise, jacket crop, and contrast to see optical height changes.</Text>

            <View style={styles.simResultsBox}>
              <Text style={styles.simResultDelta}>{simMetrics.delta}</Text>
              <Text style={styles.simResultRatio}>{simMetrics.ratioText}</Text>
              <Text style={styles.simResultTag}>{simMetrics.isOptimal ? 'MAX ELONGATION' : 'BALANCED'}</Text>
            </View>

            {/* Rise Control */}
            <Text style={styles.controlLabel}>Trouser Rise:</Text>
            <View style={styles.segmentedRow}>
              {['low', 'mid', 'high'].map(r => (
                <TouchableOpacity
                  key={r}
                  style={[styles.segBtn, simRise === r && styles.segBtnActive]}
                  onPress={() => setSimRise(r)}
                >
                  <Text style={[styles.segBtnText, simRise === r && styles.segBtnTextActive]}>
                    {r.toUpperCase()} RISE
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Jacket Length Control */}
            <Text style={styles.controlLabel}>Outerwear Hem:</Text>
            <View style={styles.segmentedRow}>
              {['cropped', 'regular', 'long'].map(j => (
                <TouchableOpacity
                  key={j}
                  style={[styles.segBtn, simJacket === j && styles.segBtnActive]}
                  onPress={() => setSimJacket(j)}
                >
                  <Text style={[styles.segBtnText, simJacket === j && styles.segBtnTextActive]}>
                    {j.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Shoe Contrast Control */}
            <Text style={styles.controlLabel}>Footwear Transition:</Text>
            <View style={styles.segmentedRow}>
              {['tonal', 'high'].map(c => (
                <TouchableOpacity
                  key={c}
                  style={[styles.segBtn, simContrast === c && styles.segBtnActive]}
                  onPress={() => setSimContrast(c)}
                >
                  <Text style={[styles.segBtnText, simContrast === c && styles.segBtnTextActive]}>
                    {c === 'tonal' ? 'TONAL (SEAMLESS)' : 'HIGH CONTRAST'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setIsSimulatorOpen(false)}>
              <Text style={styles.modalCloseBtnText}>Apply Architecture</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* User Body Profile Modal */}
      <Modal visible={isProfileModalOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.sheetNotch} />
            <Text style={styles.modalTitle}>Body & Proportions</Text>
            <Text style={styles.modalSubtitle}>Calibrate height and weight for custom proportional algorithms.</Text>

            <View style={styles.profileStatCard}>
              <Text style={styles.profileStatLabel}>Height:</Text>
              <Text style={styles.profileStatValue}>{userHeight} cm (5′9″)</Text>
            </View>

            <View style={styles.profileStatCard}>
              <Text style={styles.profileStatLabel}>Weight:</Text>
              <Text style={styles.profileStatValue}>{userWeight} kg (154 lbs)</Text>
            </View>

            <Text style={styles.controlLabel}>Natural Proportions:</Text>
            <View style={styles.segmentedRow}>
              {['long_torso', 'balanced', 'long_legs'].map(p => (
                <TouchableOpacity
                  key={p}
                  style={[styles.segBtn, userProportion === p && styles.segBtnActive]}
                  onPress={() => setUserProportion(p)}
                >
                  <Text style={[styles.segBtnText, userProportion === p && styles.segBtnTextActive]}>
                    {p.replace('_', ' ').toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setIsProfileModalOpen(false)}>
              <Text style={styles.modalCloseBtnText}>Save Body Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        {[
          { key: 'outfits', label: 'Outfits' },
          { key: 'wardrobe', label: 'Closet' },
          { key: 'pairing', label: 'Pair It' },
          { key: 'buy', label: 'Buy Next' },
          { key: 'saved', label: 'Saved' }
        ].map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.navText, activeTab === tab.key && styles.navTextActive]}>
              {tab.label}
            </Text>
            {activeTab === tab.key && <View style={styles.navActiveDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

// =========================================================================
// 4. STYLESHEET (Dark Obsidian Luxury Theme)
// =========================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07090E'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)'
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00E676'
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1.5
  },
  brandSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2
  },
  profileBadgeBtn: {
    backgroundColor: '#171E2D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)'
  },
  profileBadgeText: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: '700'
  },
  heightBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 230, 118, 0.08)',
    marginHorizontal: 16,
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.25)',
    gap: 10
  },
  gaugeContainer: {
    alignItems: 'center'
  },
  gaugeBar: {
    width: 6,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden'
  },
  gaugeTorso: {
    height: '33%',
    backgroundColor: '#FFB300'
  },
  gaugeLegs: {
    height: '67%',
    backgroundColor: '#00E676'
  },
  gaugeText: {
    color: '#00E676',
    fontSize: 9,
    fontWeight: '800',
    marginTop: 2
  },
  bannerInfo: {
    flex: 1
  },
  boostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  boostTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700'
  },
  scorePill: {
    backgroundColor: '#00E676',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8
  },
  scorePillText: {
    color: '#07090E',
    fontSize: 9,
    fontWeight: '800'
  },
  bannerTip: {
    color: '#9AA5B8',
    fontSize: 10,
    marginTop: 2
  },
  simBtn: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)'
  },
  simBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600'
  },
  scrollBody: {
    flex: 1
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80
  },
  sectionHeader: {
    marginBottom: 8
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  },
  sectionSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2
  },
  carousel: {
    marginBottom: 16
  },
  styleCard: {
    width: 125,
    backgroundColor: '#0F131C',
    borderRadius: 12,
    padding: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  styleCardActive: {
    borderColor: '#00E676',
    backgroundColor: '#171E2D'
  },
  styleBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 6
  },
  styleBadgeText: {
    fontSize: 9,
    fontWeight: '800'
  },
  styleName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8
  },
  swatchRow: {
    flexDirection: 'row',
    gap: 4
  },
  miniSwatch: {
    width: 10,
    height: 10,
    borderRadius: 5
  },
  outfitStage: {
    backgroundColor: '#0F131C',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: 12
  },
  garmentStack: {
    gap: 8
  },
  garmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171E2D',
    padding: 10,
    borderRadius: 10,
    gap: 10
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 3
  },
  colorDotLarge: {
    width: 20,
    height: 20,
    borderRadius: 5,
    marginBottom: 8
  },
  garmentInfo: {
    flex: 1
  },
  garmentRole: {
    color: '#00D2FF',
    fontSize: 9,
    fontWeight: '800'
  },
  garmentName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600'
  },
  garmentAccent: {
    color: '#9AA5B8',
    fontSize: 10
  },
  elevationCard: {
    backgroundColor: 'rgba(23, 30, 45, 0.6)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.2)',
    marginBottom: 16
  },
  elevationTitle: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6
  },
  elevationItem: {
    color: '#9AA5B8',
    fontSize: 11,
    lineHeight: 16
  },
  saveBtn: {
    backgroundColor: '#00E676',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center'
  },
  saveBtnText: {
    color: '#07090E',
    fontSize: 14,
    fontWeight: '700'
  },
  catFilterRow: {
    marginBottom: 12
  },
  catPill: {
    backgroundColor: '#171E2D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 6
  },
  catPillActive: {
    backgroundColor: '#00E676'
  },
  catPillText: {
    color: '#9AA5B8',
    fontSize: 11,
    fontWeight: '700'
  },
  catPillTextActive: {
    color: '#07090E'
  },
  wardrobeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  wardrobeItemCard: {
    width: (width - 42) / 2,
    backgroundColor: '#0F131C',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  itemCardCategory: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '800'
  },
  itemCardName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginVertical: 4
  },
  itemCardStyle: {
    color: '#00D2FF',
    fontSize: 9,
    fontWeight: '600',
    marginBottom: 8
  },
  itemPairBtn: {
    backgroundColor: '#171E2D',
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: 'center'
  },
  itemPairBtnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700'
  },
  anchorBox: {
    backgroundColor: '#171E2D',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#00E676',
    marginBottom: 16
  },
  anchorEyebrow: {
    color: '#00E676',
    fontSize: 10,
    fontWeight: '800'
  },
  anchorHeading: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2
  },
  anchorSub: {
    color: '#9AA5B8',
    fontSize: 11,
    marginTop: 2
  },
  subsectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10
  },
  companionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F131C',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: 8,
    gap: 10
  },
  companionDetails: {
    flex: 1
  },
  compCategory: {
    color: '#FFB300',
    fontSize: 9,
    fontWeight: '800'
  },
  compName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600'
  },
  compWhy: {
    color: '#9AA5B8',
    fontSize: 10
  },
  compBadge: {
    color: '#00E676',
    fontSize: 10,
    fontWeight: '800',
    backgroundColor: 'rgba(0,230,118,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  buyCard: {
    backgroundColor: '#0F131C',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: 10
  },
  buyHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  buyType: {
    color: '#A855F7',
    fontSize: 10,
    fontWeight: '800'
  },
  buyPrice: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: '700'
  },
  buyTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4
  },
  buyReason: {
    color: '#9AA5B8',
    fontSize: 11,
    marginVertical: 6
  },
  buyAddBtn: {
    backgroundColor: '#171E2D',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,230,118,0.3)'
  },
  buyAddBtnText: {
    color: '#00E676',
    fontSize: 11,
    fontWeight: '700'
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center'
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700'
  },
  emptySubtext: {
    color: '#64748B',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4
  },
  savedCard: {
    backgroundColor: '#0F131C',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  savedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  savedStyleText: {
    color: '#00D2FF',
    fontSize: 11,
    fontWeight: '700'
  },
  savedBoostText: {
    color: '#00E676',
    fontSize: 11,
    fontWeight: '800'
  },
  savedPieceText: {
    color: '#9AA5B8',
    fontSize: 11
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end'
  },
  modalSheet: {
    backgroundColor: '#0F131C',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)'
  },
  sheetNotch: {
    width: 36,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  },
  modalSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
    marginBottom: 14
  },
  simResultsBox: {
    backgroundColor: '#171E2D',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 14
  },
  simResultDelta: {
    color: '#00E676',
    fontSize: 22,
    fontWeight: '800'
  },
  simResultRatio: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2
  },
  simResultTag: {
    color: '#00D2FF',
    fontSize: 9,
    fontWeight: '800',
    marginTop: 4
  },
  controlLabel: {
    color: '#9AA5B8',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 6
  },
  segmentedRow: {
    flexDirection: 'row',
    backgroundColor: '#171E2D',
    borderRadius: 8,
    padding: 3,
    gap: 3
  },
  segBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center'
  },
  segBtnActive: {
    backgroundColor: '#2A364F'
  },
  segBtnText: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700'
  },
  segBtnTextActive: {
    color: '#FFFFFF'
  },
  modalCloseBtn: {
    backgroundColor: '#00E676',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18
  },
  modalCloseBtnText: {
    color: '#07090E',
    fontSize: 13,
    fontWeight: '700'
  },
  profileStatCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#171E2D',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8
  },
  profileStatLabel: {
    color: '#9AA5B8',
    fontSize: 12
  },
  profileStatValue: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: '700'
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#0F131C',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 8
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  navText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600'
  },
  navTextActive: {
    color: '#00E676',
    fontWeight: '700'
  },
  navActiveDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#00E676',
    marginTop: 3
  }
});
