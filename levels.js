// ============================================================================
// KRAL KÜP 3D — 50 HANDCRAFTED LEVELS ACROSS 5 FAIRYTALE 3D CGI WORLDS
// Sawtooth Difficulty Curve:
//   - Colors scale smoothly: 3 colors (L1-L4) -> 4 colors (L5-L15) -> 5 colors (L16-L50)
//   - Every x9 level is a feel-good Power-Combo Relief stage
//   - Every x5 / x10 level is a dramatic Save-the-King Crisis stage
//   - `assist` (0.90 -> 0.46) scales smart color-spawn support smoothly
// ============================================================================

window.KRAL_WORLDS = [
  {
    id: 1,
    key: 'desert',
    name: 'Çöl Vahası Krallığı',
    shortName: 'Çöl Vahası',
    bg: 'assets/world1_desert.jpg',
    accent: '#F5B82E',
    accentSoft: 'rgba(245, 184, 46, 0.28)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #52341A 0%, #24160C 56%, #120A05 100%)',
    boardRgb: [0.255, 0.190, 0.138],
    slotRgb: [0.122, 0.086, 0.058],
    borderRgb: [0.560, 0.415, 0.255],
    trimRgb: [0.95, 0.74, 0.25],
    shellType: 'sand',
    shellRgb: [0.76, 0.60, 0.38],
    shellDarkRgb: [0.46, 0.32, 0.17],
    pillarRgb: [0.44, 0.33, 0.23],
    particleType: 'mote',
    hazardName: 'Kum Fırtınası',
    hazardColor: 'linear-gradient(90deg, #D97706, #F59E0B, #FEF08A)',
    palette: {
      name: 'Çöl',
      preview: ['#F4BE32', '#DF353E', '#12B588'],
      colors: [
        null,
        { name: 'Altın',  rgb: [0.955, 0.745, 0.195], css: 'linear-gradient(135deg, #FFE47A, #D99614)' },
        { name: 'Yakut',  rgb: [0.875, 0.210, 0.245], css: 'linear-gradient(135deg, #FF767A, #B81D27)' },
        { name: 'Ametist',rgb: [0.570, 0.268, 0.902], css: 'linear-gradient(135deg, #C996FF, #6F24C7)' },
        { name: 'Safir',  rgb: [0.142, 0.448, 0.902], css: 'linear-gradient(135deg, #74B0FF, #164BB8)' },
        { name: 'Zümrüt', rgb: [0.072, 0.710, 0.535], css: 'linear-gradient(135deg, #6FF0CC, #0B8B68)' }
      ]
    }
  },
  {
    id: 2,
    key: 'glacier',
    name: 'Buzul Kristal Sarayı',
    shortName: 'Buzul Sarayı',
    bg: 'assets/world2_glacier.jpg',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.28)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #1A4266 0%, #0E233A 56%, #071320 100%)',
    boardRgb: [0.145, 0.225, 0.315],
    slotRgb: [0.068, 0.118, 0.180],
    borderRgb: [0.460, 0.720, 0.890],
    trimRgb: [0.76, 0.92, 1.00],
    shellType: 'ice',
    shellRgb: [0.72, 0.92, 0.99],
    shellDarkRgb: [0.28, 0.56, 0.76],
    pillarRgb: [0.36, 0.56, 0.72],
    particleType: 'snow',
    hazardName: 'Buzul Çığı',
    hazardColor: 'linear-gradient(90deg, #0284C7, #38BDF8, #E0F2FE)',
    palette: {
      name: 'Buzul',
      preview: ['#F7C844', '#E63B52', '#26B5F2'],
      colors: [
        null,
        { name: 'Güneş',  rgb: [0.965, 0.780, 0.245], css: 'linear-gradient(135deg, #FFF099, #DE9E18)' },
        { name: 'Kızıl',  rgb: [0.900, 0.225, 0.320], css: 'linear-gradient(135deg, #FF7F94, #BE1B35)' },
        { name: 'Kuzey',  rgb: [0.600, 0.325, 0.945], css: 'linear-gradient(135deg, #D5B3FF, #7630D4)' },
        { name: 'Buzul',  rgb: [0.145, 0.625, 0.955], css: 'linear-gradient(135deg, #8AD9FF, #1271C9)' },
        { name: 'Çam',    rgb: [0.105, 0.745, 0.525], css: 'linear-gradient(135deg, #7EF5C7, #0B9162)' }
      ]
    }
  },
  {
    id: 3,
    key: 'volcano',
    name: 'Volkanik Ejderha Hazinesi',
    shortName: 'Ejderha Dağı',
    bg: 'assets/world3_volcano.jpg',
    accent: '#FB923C',
    accentSoft: 'rgba(251, 146, 60, 0.30)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #572112 0%, #270F0A 56%, #130705 100%)',
    boardRgb: [0.215, 0.145, 0.135],
    slotRgb: [0.105, 0.065, 0.062],
    borderRgb: [0.640, 0.340, 0.180],
    trimRgb: [0.99, 0.62, 0.20],
    shellType: 'magma',
    shellRgb: [0.36, 0.23, 0.20],
    shellDarkRgb: [0.95, 0.36, 0.08],
    pillarRgb: [0.28, 0.20, 0.21],
    particleType: 'ember',
    hazardName: 'Yükselen Lav',
    hazardColor: 'linear-gradient(90deg, #DC2626, #F97316, #FDE047)',
    palette: {
      name: 'Volkan',
      preview: ['#FFBF2B', '#F03838', '#14C28E'],
      colors: [
        null,
        { name: 'Kor Altın',rgb: [0.985, 0.745, 0.165], css: 'linear-gradient(135deg, #FFE878, #DF8A0C)' },
        { name: 'Lav Yakut',rgb: [0.935, 0.215, 0.215], css: 'linear-gradient(135deg, #FF7A7A, #C41818)' },
        { name: 'Obsidyen', rgb: [0.615, 0.275, 0.935], css: 'linear-gradient(135deg, #D59EFF, #7A24CE)' },
        { name: 'Gece Safir',rgb:[0.165, 0.485, 0.945], css: 'linear-gradient(135deg, #82B9FF, #1651C4)' },
        { name: 'Ejderha',  rgb: [0.085, 0.755, 0.545], css: 'linear-gradient(135deg, #75F7CF, #09946A)' }
      ]
    }
  },
  {
    id: 4,
    key: 'atlantis',
    name: 'Mercan Denizaltı Krallığı',
    shortName: 'Mercan Sarayı',
    bg: 'assets/world4_atlantis.jpg',
    accent: '#2DD4BF',
    accentSoft: 'rgba(45, 212, 191, 0.28)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #0E505D 0%, #092B37 56%, #05161E 100%)',
    boardRgb: [0.118, 0.245, 0.285],
    slotRgb: [0.056, 0.128, 0.158],
    borderRgb: [0.340, 0.720, 0.695],
    trimRgb: [0.95, 0.80, 0.42],
    shellType: 'coral',
    shellRgb: [0.92, 0.56, 0.54],
    shellDarkRgb: [0.62, 0.26, 0.30],
    pillarRgb: [0.24, 0.50, 0.54],
    particleType: 'bubble',
    hazardName: 'Dev Girdap',
    hazardColor: 'linear-gradient(90deg, #0D9488, #2DD4BF, #CCFBF1)',
    palette: {
      name: 'Mercan',
      preview: ['#F7C542', '#F04A5E', '#1AC9B8'],
      colors: [
        null,
        { name: 'İnci Altın',rgb: [0.965, 0.770, 0.250], css: 'linear-gradient(135deg, #FFEC94, #D99B1C)' },
        { name: 'Mercan',    rgb: [0.935, 0.280, 0.365], css: 'linear-gradient(135deg, #FF8A9A, #C7233B)' },
        { name: 'Ametist',   rgb: [0.585, 0.305, 0.925], css: 'linear-gradient(135deg, #CEA6FF, #722ACC)' },
        { name: 'Okyanus',   rgb: [0.155, 0.485, 0.935], css: 'linear-gradient(135deg, #7AB8FF, #1454C4)' },
        { name: 'Turkuaz',   rgb: [0.085, 0.785, 0.715], css: 'linear-gradient(135deg, #7AF7EB, #099A8E)' }
      ]
    }
  },
  {
    id: 5,
    key: 'sky',
    name: 'Gökyüzü Altın Kalesi',
    shortName: 'Gökyüzü Kalesi',
    bg: 'assets/world5_skycitadel.jpg',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.32)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #3D2E6B 0%, #1F183B 56%, #0F0C20 100%)',
    boardRgb: [0.220, 0.195, 0.325],
    slotRgb: [0.110, 0.095, 0.178],
    borderRgb: [0.760, 0.630, 0.360],
    trimRgb: [1.00, 0.85, 0.35],
    shellType: 'cloud',
    shellRgb: [0.94, 0.91, 0.84],
    shellDarkRgb: [0.62, 0.56, 0.44],
    pillarRgb: [0.72, 0.68, 0.78],
    particleType: 'star',
    hazardName: 'Fırtına Bulutu',
    hazardColor: 'linear-gradient(90deg, #7C3AED, #C084FC, #FEF08A)',
    palette: {
      name: 'Gökyüzü',
      preview: ['#FCD34D', '#EC3B4E', '#8B5CF6'],
      colors: [
        null,
        { name: 'Taç Altın',rgb: [0.980, 0.790, 0.220], css: 'linear-gradient(135deg, #FFF08A, #DE9A12)' },
        { name: 'Kral Yakut',rgb:[0.915, 0.220, 0.300], css: 'linear-gradient(135deg, #FF7D8E, #BF1931)' },
        { name: 'Bulut Mor',rgb: [0.580, 0.310, 0.960], css: 'linear-gradient(135deg, #CFA8FF, #702BD9)' },
        { name: 'Gök Safir',rgb: [0.155, 0.505, 0.965], css: 'linear-gradient(135deg, #7EC0FF, #1655CC)' },
        { name: 'Zümrüt',   rgb: [0.090, 0.765, 0.555], css: 'linear-gradient(135deg, #78F7D2, #0A966C)' }
      ]
    }
  },
  {
    id: 6,
    key: 'moonlight',
    name: 'Ay Işığı Şeker Tapınağı',
    shortName: 'Ay Tapınağı',
    bg: 'assets/world6_moonlight.jpg',
    accent: '#F472B6',
    accentSoft: 'rgba(244, 114, 182, 0.30)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #2B174D 0%, #130D2E 56%, #070618 100%)',
    boardRgb: [0.135, 0.165, 0.335],
    slotRgb: [0.068, 0.082, 0.195],
    borderRgb: [0.680, 0.320, 0.780],
    trimRgb: [0.96, 0.58, 0.92],
    shellType: 'nebula',
    shellRgb: [0.76, 0.56, 0.98],
    shellDarkRgb: [0.24, 0.14, 0.46],
    pillarRgb: [0.26, 0.24, 0.52],
    particleType: 'nebula',
    hazardName: 'Ay Tutulması',
    hazardColor: 'linear-gradient(90deg, #4338CA, #EC4899, #67E8F9)',
    palette: {
      name: 'Dolunay',
      preview: ['#FFD754', '#F03888', '#2896FF'],
      colors: [
        null,
        { name: 'Ay Altını',     rgb: [0.990, 0.815, 0.240], css: 'linear-gradient(135deg, #FFF396, #E59B14)' },
        { name: 'Ejder Meyvesi', rgb: [0.940, 0.220, 0.540], css: 'linear-gradient(135deg, #FF7EC0, #C71464)' },
        { name: 'Nebula Moru',   rgb: [0.610, 0.310, 0.985], css: 'linear-gradient(135deg, #D5A8FF, #7624E0)' },
        { name: 'Safir Şurup',   rgb: [0.160, 0.585, 0.985], css: 'linear-gradient(135deg, #7CD4FF, #1463D4)' },
        { name: 'Kristal Turkuaz',rgb:[0.080, 0.840, 0.700], css: 'linear-gradient(135deg, #72FFE5, #08A689)' }
      ]
    }
  }
];

(function () {
  const c  = (r, col, color) => ({ r, c: col, kind: 'gem', color, shell: 0 });
  const sh = (r, col, color, shell = 1) => ({ r, c: col, kind: 'gem', color, shell });
  const p  = (r, col) => ({ r, c: col, kind: 'pillar' });
  const ch = (r, col, hp = 2) => ({ r, c: col, kind: 'chest', hp });
  const bm = (r, col) => ({ r, c: col, kind: 'bomb' });
  const bh = (r, col) => ({ r, c: col, kind: 'beam_h' });
  const bv = (r, col) => ({ r, c: col, kind: 'beam_v' });
  const jk = (r, col) => ({ r, c: col, kind: 'joker' });

  window.KRAL_LEVELS = [
    // =========================================================================
    // WORLD 1 (1–10): ÇÖL VAHASI KRALLIĞI — 3 Colors (L1-4) -> 4 Colors (L5-10)
    // =========================================================================
    {
      id: 1, world: 1, name: 'Vahaya İlk Adım',
      tip: 'Aynı renkleri kaydır, takla attırıp patlat!',
      colorCount: 3, colors: [1, 2, 4], assist: 0.92, parMoves: 8,
      objectives: [{ type: 'color', color: 1, count: 4 }, { type: 'color', color: 2, count: 4 }],
      layout: [c(1, 0, 1), c(1, 2, 1), c(1, 3, 1), c(2, 1, 2), c(2, 2, 2), c(0, 2, 4)]
    },
    {
      id: 2, world: 1, name: 'Altın Kumullar',
      tip: '4 aynı rengi birleştir, Güneş Bombası doğsun!',
      colorCount: 3, colors: [1, 2, 4], assist: 0.90, parMoves: 10,
      objectives: [{ type: 'color', color: 4, count: 6 }, { type: 'color', color: 1, count: 6 }],
      layout: [c(0, 0, 4), c(0, 1, 4), c(0, 2, 4), c(0, 3, 4), c(2, 0, 1), c(2, 2, 1), c(3, 1, 2)]
    },
    {
      id: 3, world: 1, name: 'Güneş Bombası',
      tip: 'Güneş Bombasına dokun — etrafındaki 3x3 alanı patlatsın!',
      colorCount: 3, colors: [1, 2, 4], assist: 0.88, parMoves: 10,
      objectives: [{ type: 'any', count: 14 }, { type: 'booster', count: 1 }],
      layout: [bm(1, 1), c(0, 1, 1), c(1, 0, 2), c(1, 2, 4), c(2, 1, 1), c(2, 2, 2), c(3, 2, 4)]
    },
    {
      id: 4, world: 1, name: 'Kralın Asası',
      tip: '3’lü ve 4’lü kombolarla Asamı doldur, sonra bana dokun!',
      colorCount: 3, colors: [1, 2, 5], assist: 0.86, parMoves: 11,
      objectives: [{ type: 'color', color: 2, count: 6 }, { type: 'color', color: 5, count: 6 }],
      layout: [c(0, 0, 2), c(0, 2, 2), c(1, 1, 5), c(1, 3, 5), c(2, 0, 1), c(2, 2, 2), c(3, 1, 5), c(3, 3, 1)]
    },
    {
      id: 5, world: 1, name: 'Kralı Kurtar: Kum Fırtınası!',
      tip: 'Kum fırtınası yaklaşıyor! Hızlı eşle, fırtınayı geri it!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.85, parMoves: 11,
      rescue: { maxDanger: 14, stepUp: 1.22, clearPush: 1.48 },
      objectives: [{ type: 'color', color: 1, count: 6 }, { type: 'color', color: 2, count: 6 }],
      layout: [bm(2, 2), c(0, 0, 1), c(0, 3, 1), c(1, 1, 2), c(1, 2, 2), c(3, 0, 1), c(3, 3, 2)]
    },
    {
      id: 6, world: 1, name: 'Kum Kabukları',
      tip: 'Kabuklu küplerin yanında patlatma yap, kabukları kır!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.84, parMoves: 13,
      objectives: [{ type: 'shell', count: 3 }, { type: 'color', color: 1, count: 6 }],
      layout: [sh(1, 1, 1, 1), sh(1, 2, 2, 1), sh(2, 1, 4, 1), c(0, 1, 1), c(0, 2, 1), c(2, 2, 2), c(3, 1, 4)]
    },
    {
      id: 7, world: 1, name: 'Vaha Işını',
      tip: 'Yıldırım Işınına dokun, tüm sırayı boydan boya süpürsün!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.82, parMoves: 13,
      objectives: [{ type: 'shell', count: 4 }, { type: 'booster', count: 1 }],
      layout: [bh(1, 0), sh(1, 1, 2, 1), sh(1, 2, 5, 1), sh(1, 3, 4, 1), sh(2, 2, 1, 1), c(0, 0, 1), c(3, 1, 5), c(3, 3, 5)]
    },
    {
      id: 8, world: 1, name: 'Saray Avlusu',
      tip: 'Köşe taş sütunları oynamaz, geniş orta hattan takla attır!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.80, parMoves: 14,
      objectives: [{ type: 'color', color: 5, count: 7 }, { type: 'color', color: 4, count: 7 }],
      layout: [p(0, 0), p(3, 3), c(0, 2, 5), c(0, 3, 5), c(1, 1, 4), c(2, 2, 4), c(3, 0, 1), c(3, 1, 2)]
    },
    {
      id: 9, world: 1, name: 'Çöl Hazine Şöleni',
      tip: 'Zincirleme bomba şöleni! Birini patlat, hepsi uçsun!',
      colorCount: 3, colors: [1, 2, 4], assist: 0.88, parMoves: 10,
      objectives: [{ type: 'any', count: 22 }, { type: 'shell', count: 4 }],
      layout: [bm(1, 1), bm(2, 2), sh(0, 1, 1, 1), sh(1, 2, 2, 1), sh(2, 1, 4, 1), sh(3, 2, 1, 1), c(0, 0, 1), c(3, 3, 2)]
    },
    {
      id: 10, world: 1, name: 'Büyük Vaha Kurtarışı!',
      tip: 'Dev kum fırtınası geliyor! Kabukları kır, beni kurtar!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.80, parMoves: 13,
      rescue: { maxDanger: 14, stepUp: 1.32, clearPush: 1.48 },
      objectives: [{ type: 'shell', count: 4 }, { type: 'color', color: 1, count: 8 }],
      layout: [p(0, 0), bm(2, 1), sh(1, 1, 1, 1), sh(1, 2, 2, 1), sh(2, 2, 1, 1), sh(3, 1, 4, 1), c(0, 2, 1), c(3, 3, 1)]
    },

    // =========================================================================
    // WORLD 2 (11–20): BUZUL KRİSTAL SARAYI — 4 Colors -> First 5-Color Challenges
    // =========================================================================
    {
      id: 11, world: 2, name: 'Buzul Kapıları',
      tip: 'Buzul Sarayında artık Hamle Limiti devrede! Her kaydırmayı iyi seç!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.80, parMoves: 13,
      objectives: [{ type: 'color', color: 4, count: 8 }, { type: 'shell', count: 3 }],
      layout: [sh(1, 1, 4, 1), sh(1, 2, 4, 1), sh(2, 2, 1, 1), c(0, 1, 4), c(2, 0, 2), c(2, 1, 2), c(3, 3, 3)]
    },
    {
      id: 12, world: 2, name: 'Kristal Sütunlar',
      tip: 'İki buzul sütunu arasından kombo geçir!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.78, parMoves: 14,
      objectives: [{ type: 'color', color: 2, count: 7 }, { type: 'color', color: 5, count: 7 }],
      layout: [p(1, 1), p(1, 2), c(0, 0, 2), c(0, 3, 2), c(2, 0, 5), c(2, 3, 5), c(3, 1, 4), c(3, 2, 4)]
    },
    {
      id: 13, world: 2, name: 'Kuzey Işınları',
      tip: 'İki ışını birbirine çarpıştır veya tek tek ateşle!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.76, parMoves: 13,
      objectives: [{ type: 'shell', count: 5 }, { type: 'booster', count: 2 }],
      layout: [bh(0, 0), bv(3, 3), sh(0, 2, 4, 1), sh(0, 3, 1, 1), sh(1, 3, 2, 1), sh(2, 3, 5, 1), sh(2, 1, 1, 1), c(3, 0, 4)]
    },
    {
      id: 14, world: 2, name: 'Çift Katlı Buz',
      tip: 'Kalın buz iki darbede kırılır — yanında iki kez patlat!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.75, parMoves: 15,
      objectives: [{ type: 'shell', count: 4 }, { type: 'color', color: 4, count: 8 }],
      layout: [sh(1, 1, 4, 2), sh(2, 2, 1, 2), c(0, 1, 2), c(1, 0, 2), c(2, 3, 4), c(3, 2, 4), c(0, 3, 3)]
    },
    {
      id: 15, world: 2, name: 'Kralı Kurtar: Buzul Çığı!',
      tip: 'Çığ kopuyor! Buzları kırıp bana yol aç!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.75, parMoves: 13,
      rescue: { maxDanger: 13.5, stepUp: 1.38, clearPush: 1.45 },
      objectives: [{ type: 'shell', count: 4 }, { type: 'any', count: 14 }],
      layout: [bv(1, 1), sh(0, 1, 4, 1), sh(2, 1, 2, 1), sh(3, 1, 1, 1), sh(1, 2, 3, 1), c(0, 0, 4), c(3, 3, 1), c(2, 3, 1)]
    },
    {
      id: 16, world: 2, name: 'Donmuş Koridor',
      tip: 'İlk 5 renkli meydan okuma! 4’lü bomba kurmaya çalış!',
      colorCount: 5, assist: 0.72, parMoves: 16,
      objectives: [{ type: 'color', color: 3, count: 7 }, { type: 'color', color: 1, count: 7 }, { type: 'shell', count: 3 }],
      layout: [p(0, 0), p(3, 3), sh(1, 1, 3, 1), sh(1, 2, 1, 1), sh(2, 2, 4, 1), c(0, 2, 3), c(2, 0, 1), c(3, 1, 5)]
    },
    {
      id: 17, world: 2, name: 'Kar Fırtınası Hazine',
      tip: 'Gökkuşağı Jokere dokun ya da istediğin renkle çarpıştır!',
      colorCount: 5, assist: 0.70, parMoves: 14,
      objectives: [{ type: 'color', color: 4, count: 9 }, { type: 'color', color: 2, count: 7 }],
      layout: [jk(1, 2), sh(1, 1, 4, 1), sh(2, 2, 2, 1), c(0, 0, 4), c(0, 3, 4), c(3, 0, 2), c(3, 3, 2), c(2, 0, 5)]
    },
    {
      id: 18, world: 2, name: 'Buz Labirenti',
      tip: 'Çapraz sütunlar arasında ritmi bul!',
      colorCount: 5, assist: 0.68, parMoves: 17,
      objectives: [{ type: 'shell', count: 5 }, { type: 'color', color: 5, count: 7 }],
      layout: [p(1, 0), p(2, 3), sh(1, 1, 5, 1), sh(1, 2, 4, 2), sh(2, 1, 1, 1), sh(2, 2, 5, 1), c(0, 1, 5), c(3, 2, 2)]
    },
    {
      id: 19, world: 2, name: 'Kristal Havai Fişek',
      tip: 'Bomba ve Işın bir arada — nefes alma ve patlama şöleni!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.82, parMoves: 12,
      objectives: [{ type: 'any', count: 26 }, { type: 'shell', count: 5 }],
      layout: [bm(1, 2), bh(2, 1), sh(0, 2, 1, 1), sh(1, 1, 2, 2), sh(2, 2, 4, 1), sh(2, 3, 3, 1), c(0, 0, 4), c(3, 0, 1)]
    },
    {
      id: 20, world: 2, name: 'Buzul Sarayı Finali!',
      tip: 'Dev buzul çığı yaklaşıyor! Buzları erit, sarayı kurtar!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.74, parMoves: 14,
      rescue: { maxDanger: 14, stepUp: 1.42, clearPush: 1.48 },
      objectives: [{ type: 'shell', count: 6 }, { type: 'color', color: 4, count: 8 }],
      layout: [p(0, 3), bm(1, 1), sh(1, 2, 4, 2), sh(2, 1, 2, 2), sh(2, 2, 4, 1), sh(0, 1, 1, 1), c(3, 0, 4), c(3, 3, 4)]
    },

    // =========================================================================
    // WORLD 3 (21–30): VOLKANİK EJDERHA HAZİNESİ — Chests + 5-Color Tactics
    // =========================================================================
    {
      id: 21, world: 3, name: 'Ejderha Sandığı',
      tip: 'Boş hamlede +2 küp düşer! Sandığı 3’lü kombo veya Güç Küpüyle kır!',
      colorCount: 4, colors: [1, 2, 3, 4], assist: 0.76, parMoves: 14,
      objectives: [{ type: 'chest', count: 1 }, { type: 'color', color: 1, count: 8 }],
      layout: [ch(1, 1, 2), c(0, 1, 1), c(0, 2, 1), c(1, 2, 2), c(2, 2, 2), c(2, 0, 4), c(3, 1, 1)]
    },
    {
      id: 22, world: 3, name: 'Magma Kabuğu',
      tip: 'Volkanik kabukları çatlat, içindeki kor yakutları topla!',
      colorCount: 5, assist: 0.68, parMoves: 16,
      objectives: [{ type: 'shell', count: 4 }, { type: 'color', color: 2, count: 8 }],
      layout: [sh(1, 1, 2, 1), sh(1, 2, 1, 1), sh(2, 1, 2, 1), sh(2, 2, 3, 1), c(0, 0, 2), c(0, 3, 2), c(3, 0, 1), c(3, 3, 5)]
    },
    {
      id: 23, world: 3, name: 'Çifte Hazine Odası',
      tip: 'İki sandığı da aç, iki Gökkuşağı Jokerle tahtayı temizle!',
      colorCount: 5, assist: 0.66, parMoves: 16,
      objectives: [{ type: 'chest', count: 2 }, { type: 'any', count: 18 }],
      layout: [ch(1, 1, 2), ch(2, 2, 2), c(0, 1, 1), c(1, 0, 1), c(2, 3, 2), c(3, 2, 2), c(0, 3, 4), c(3, 0, 5)]
    },
    {
      id: 24, world: 3, name: 'Bazalt Kemerler',
      tip: 'Bazalt sütunlar arasına sıkışmış sandığa bomba indir!',
      colorCount: 5, assist: 0.64, parMoves: 17,
      objectives: [{ type: 'chest', count: 1 }, { type: 'shell', count: 4 }],
      layout: [p(0, 0), p(0, 3), ch(1, 2, 2), sh(1, 1, 1, 1), sh(2, 1, 2, 1), sh(2, 2, 4, 2), c(3, 0, 1), c(3, 3, 2)]
    },
    {
      id: 25, world: 3, name: 'Kralı Kurtar: Lav Yükseliyor!',
      tip: 'Lavlar ayağıma yaklaşıyor! Sandığı kır, jokeri patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.72, parMoves: 14,
      rescue: { maxDanger: 13.5, stepUp: 1.45, clearPush: 1.52 },
      objectives: [{ type: 'chest', count: 1 }, { type: 'color', color: 2, count: 8 }],
      layout: [bm(2, 1), ch(1, 1, 2), sh(1, 2, 2, 1), c(0, 1, 2), c(0, 2, 2), c(2, 2, 1), c(3, 0, 2), c(3, 3, 1)]
    },
    {
      id: 26, world: 3, name: 'Obsidyen Kalesi',
      tip: 'Çift katlı magma kabuklarını Yıldırım Işınıyla del!',
      colorCount: 5, assist: 0.62, parMoves: 17,
      objectives: [{ type: 'shell', count: 6 }, { type: 'color', color: 3, count: 8 }],
      layout: [bv(0, 2), sh(1, 2, 3, 2), sh(2, 2, 1, 2), sh(3, 2, 2, 1), sh(1, 1, 3, 1), c(0, 0, 3), c(2, 0, 4), c(3, 0, 5)]
    },
    {
      id: 27, world: 3, name: 'Kızıl Ocak',
      tip: 'Dar geçitte büyük kombolar için bombaları biriktir!',
      colorCount: 5, assist: 0.60, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'color', color: 1, count: 9 }],
      layout: [p(1, 0), p(1, 3), ch(1, 1, 2), ch(2, 2, 2), c(0, 1, 1), c(0, 2, 1), c(3, 1, 2), c(3, 2, 4)]
    },
    {
      id: 28, world: 3, name: 'Kor Yağmuru',
      tip: 'Hem yakut hem zümrüt topla, Kralın Asasını hazır tut!',
      colorCount: 5, assist: 0.58, parMoves: 18,
      objectives: [{ type: 'color', color: 2, count: 8 }, { type: 'color', color: 5, count: 8 }, { type: 'shell', count: 4 }],
      layout: [p(2, 1), sh(1, 1, 2, 2), sh(1, 2, 5, 2), c(0, 0, 2), c(0, 3, 5), c(2, 2, 5), c(3, 0, 2), c(3, 3, 1)]
    },
    {
      id: 29, world: 3, name: 'Ejderha Şöleni',
      tip: 'İki sandık ve iki bomba! Tahtayı ateş çemberine çevir!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.78, parMoves: 12,
      objectives: [{ type: 'chest', count: 2 }, { type: 'any', count: 28 }],
      layout: [bm(1, 1), bm(2, 2), ch(1, 2, 2), ch(2, 1, 2), c(0, 1, 1), c(0, 2, 2), c(3, 1, 2), c(3, 2, 1)]
    },
    {
      id: 30, world: 3, name: 'Volkan Kralı Kurtarışı!',
      tip: 'Yanardağ patlamak üzere! İlk 5 renkli kurtarış — sandıkları aç!',
      colorCount: 5, assist: 0.64, parMoves: 15,
      rescue: { maxDanger: 14, stepUp: 1.46, clearPush: 1.56 },
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 4 }],
      layout: [p(0, 0), bm(2, 2), ch(1, 2, 2), ch(2, 1, 2), sh(1, 1, 1, 2), sh(3, 2, 2, 2), c(0, 2, 1), c(3, 0, 2)]
    },

    // =========================================================================
    // WORLD 4 (31–40): MERCAN DENİZALTI KRALLIĞI — Tactical 5-Color Mazes
    // =========================================================================
    {
      id: 31, world: 4, name: 'Atlantis Kapısı',
      tip: 'Denizaltı sarayına daldık! Mercan kabuklarını aç!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.72, parMoves: 14,
      objectives: [{ type: 'color', color: 5, count: 9 }, { type: 'shell', count: 4 }],
      layout: [sh(1, 1, 5, 1), sh(1, 2, 4, 1), sh(2, 1, 1, 1), sh(2, 2, 5, 1), c(0, 1, 5), c(0, 2, 5), c(3, 0, 2), c(3, 3, 4)]
    },
    {
      id: 32, world: 4, name: 'İnci Sütunları',
      tip: 'Köşe mercan sütunları etrafında ışın kombosu yap!',
      colorCount: 5, assist: 0.60, parMoves: 17,
      objectives: [{ type: 'color', color: 4, count: 8 }, { type: 'color', color: 1, count: 8 }],
      layout: [p(0, 3), p(3, 0), bh(1, 1), c(1, 0, 4), c(1, 3, 4), c(2, 0, 1), c(2, 2, 1), c(0, 1, 5)]
    },
    {
      id: 33, world: 4, name: 'Batık Kalyon Sandığı',
      tip: 'Mercan duvarının ardındaki iki batık sandığı kurtar!',
      colorCount: 5, assist: 0.58, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 4 }],
      layout: [ch(0, 1, 2), ch(3, 2, 2), sh(1, 1, 5, 1), sh(1, 2, 2, 1), sh(2, 1, 4, 1), sh(2, 2, 1, 1), c(0, 0, 5), c(3, 3, 1)]
    },
    {
      id: 34, world: 4, name: 'Sedef Geçidi',
      tip: 'Sütun korumalı çift katlı mercanlar — 4’lü bomba kur!',
      colorCount: 5, assist: 0.56, parMoves: 18,
      objectives: [{ type: 'shell', count: 6 }, { type: 'booster', count: 2 }],
      layout: [p(1, 2), sh(1, 1, 2, 2), sh(2, 1, 5, 2), sh(2, 2, 4, 2), c(0, 0, 2), c(0, 1, 2), c(3, 2, 4), c(3, 3, 4)]
    },
    {
      id: 35, world: 4, name: 'Kralı Kurtar: Dev Girdap!',
      tip: 'Dev girdap beni çekiyor! Turkuaz ve altınları patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.66, parMoves: 14,
      rescue: { maxDanger: 13.5, stepUp: 1.50, clearPush: 1.56 },
      objectives: [{ type: 'color', color: 5, count: 8 }, { type: 'color', color: 1, count: 8 }],
      layout: [jk(2, 1), sh(1, 1, 5, 1), sh(1, 2, 1, 1), c(0, 0, 5), c(0, 3, 5), c(3, 0, 1), c(3, 3, 1), c(2, 2, 2)]
    },
    {
      id: 36, world: 4, name: 'Mercan Üçgeni',
      tip: '3 sütunlu özel arena — her hamleni ustaca seç!',
      colorCount: 5, assist: 0.55, parMoves: 18,
      objectives: [{ type: 'color', color: 2, count: 8 }, { type: 'color', color: 4, count: 8 }],
      layout: [p(0, 0), p(0, 3), p(3, 0), c(1, 1, 2), c(1, 2, 2), c(2, 1, 4), c(2, 2, 4), c(3, 3, 1)]
    },
    {
      id: 37, world: 4, name: 'Derin İnci Mahzeni',
      tip: 'Sandığı açıp çıkan Jokerle mercan kabuklarını temizle!',
      colorCount: 5, assist: 0.54, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'color', color: 3, count: 8 }, { type: 'shell', count: 4 }],
      layout: [ch(1, 2, 2), ch(2, 1, 2), sh(0, 2, 3, 2), sh(3, 1, 5, 2), c(0, 0, 3), c(1, 0, 3), c(2, 3, 5), c(3, 3, 1)]
    },
    {
      id: 38, world: 4, name: 'Okyanus Işınları',
      tip: 'Yatay ve dikey ışınları ateşle, deniz tabanını aydınlat!',
      colorCount: 5, assist: 0.52, parMoves: 17,
      objectives: [{ type: 'shell', count: 6 }, { type: 'booster', count: 2 }, { type: 'color', color: 5, count: 8 }],
      layout: [bh(1, 0), bv(0, 2), sh(1, 1, 5, 2), sh(1, 3, 4, 1), sh(2, 2, 1, 2), sh(3, 2, 2, 1), c(0, 0, 5), c(3, 0, 5)]
    },
    {
      id: 39, world: 4, name: 'Atlantis Hazine Şöleni',
      tip: 'Üç güç küpü birden sahnede! Muhteşem zincirleme patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.76, parMoves: 12,
      objectives: [{ type: 'any', count: 30 }, { type: 'chest', count: 2 }],
      layout: [bm(1, 1), bh(2, 2), jk(0, 3), ch(1, 2, 2), ch(2, 1, 2), c(0, 0, 5), c(3, 0, 1), c(3, 3, 4)]
    },
    {
      id: 40, world: 4, name: 'Atlantis Büyük Kurtarışı!',
      tip: 'Girdap zirvede! Sandıkları açıp mercanları parçala!',
      colorCount: 5, assist: 0.60, parMoves: 15,
      rescue: { maxDanger: 14, stepUp: 1.54, clearPush: 1.60 },
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 5 }, { type: 'any', count: 16 }],
      layout: [p(0, 0), p(3, 3), bm(1, 2), ch(1, 1, 2), ch(2, 2, 2), sh(2, 1, 5, 2), sh(0, 2, 1, 1), sh(3, 1, 4, 2)]
    },

    // =========================================================================
    // WORLD 5 (41–50): GÖKYÜZÜ ALTIN KALESİ — Grand Master 5-Color Finale!
    // =========================================================================
    {
      id: 41, world: 5, name: 'Bulutlara Yükseliş',
      tip: 'Son krallığa ulaştık! Gökyüzü Kalesinde taç peşindeyiz!',
      colorCount: 5, assist: 0.60, parMoves: 16,
      objectives: [{ type: 'color', color: 1, count: 9 }, { type: 'color', color: 3, count: 9 }],
      layout: [sh(1, 1, 1, 1), sh(1, 2, 3, 1), sh(2, 1, 3, 1), sh(2, 2, 1, 1), c(0, 0, 1), c(0, 3, 3), c(3, 0, 3), c(3, 3, 1)]
    },
    {
      id: 42, world: 5, name: 'Altın Sütunlar',
      tip: 'Çapraz gökyüzü sütunları arasında şimşek gibi kaydır!',
      colorCount: 5, assist: 0.55, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'color', color: 4, count: 9 }],
      layout: [p(1, 1), p(2, 2), ch(0, 2, 2), ch(3, 1, 2), c(0, 1, 4), c(1, 2, 4), c(2, 1, 1), c(3, 2, 4)]
    },
    {
      id: 43, world: 5, name: 'Yıldız Işınları',
      tip: 'Çifte ışınla bulut kabuklarını bir çırpıda dağıt!',
      colorCount: 5, assist: 0.54, parMoves: 17,
      objectives: [{ type: 'shell', count: 7 }, { type: 'booster', count: 2 }],
      layout: [bh(1, 1), bv(2, 2), sh(1, 0, 1, 2), sh(1, 3, 2, 2), sh(0, 2, 3, 1), sh(3, 2, 5, 2), c(0, 0, 4), c(3, 0, 4)]
    },
    {
      id: 44, world: 5, name: 'Taç Muhafızları',
      tip: 'Üç mermer sütun ve kalın bulut kabukları — gerçek ustalık sınavı!',
      colorCount: 5, assist: 0.50, parMoves: 19,
      objectives: [{ type: 'shell', count: 6 }, { type: 'color', color: 1, count: 9 }, { type: 'color', color: 2, count: 9 }],
      layout: [p(0, 0), p(0, 3), p(3, 3), sh(1, 1, 1, 2), sh(1, 2, 2, 2), sh(2, 2, 1, 2), c(2, 0, 2), c(3, 1, 1)]
    },
    {
      id: 45, world: 5, name: 'Kralı Kurtar: Şimşek Fırtınası!',
      tip: 'Kara bulutlar kaleyi sardı! Bombayı ateşle, göğü aç!',
      colorCount: 5, assist: 0.56, parMoves: 15,
      rescue: { maxDanger: 13.5, stepUp: 1.56, clearPush: 1.62 },
      objectives: [{ type: 'chest', count: 1 }, { type: 'shell', count: 5 }, { type: 'color', color: 1, count: 8 }],
      layout: [bm(1, 1), ch(2, 2, 2), sh(1, 2, 1, 2), sh(2, 1, 3, 2), sh(0, 1, 2, 1), c(0, 3, 1), c(3, 0, 1), c(3, 3, 1)]
    },
    {
      id: 46, world: 5, name: 'Kraliyet Sandık Kulesi',
      tip: 'Üç hazine sandığı! Her sandık yeni bir Gökkuşağı Joker demek!',
      colorCount: 5, assist: 0.50, parMoves: 19,
      objectives: [{ type: 'chest', count: 3 }, { type: 'any', count: 24 }],
      layout: [ch(0, 1, 2), ch(1, 2, 2), ch(2, 1, 2), c(0, 0, 1), c(1, 0, 1), c(2, 2, 2), c(3, 2, 2), c(3, 0, 4)]
    },
    {
      id: 47, world: 5, name: 'Gökkuşağı Köprüsü',
      tip: 'İki Gökkuşağı Joker ile tüm gökyüzünü ışıldat!',
      colorCount: 5, assist: 0.48, parMoves: 18,
      objectives: [{ type: 'color', color: 2, count: 10 }, { type: 'color', color: 4, count: 10 }, { type: 'shell', count: 4 }],
      layout: [jk(1, 1), jk(2, 2), sh(0, 1, 2, 2), sh(3, 2, 4, 2), c(0, 3, 2), c(1, 3, 4), c(2, 0, 2), c(3, 0, 4)]
    },
    {
      id: 48, world: 5, name: 'Gökyüzü Labirenti',
      tip: 'En zorlu bulmaca! Sütunlar, sandıklar ve kalın kabuklar bir arada!',
      colorCount: 5, assist: 0.46, parMoves: 20,
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 6 }, { type: 'color', color: 5, count: 9 }],
      layout: [p(1, 0), p(2, 3), ch(1, 2, 2), ch(2, 1, 2), sh(0, 2, 5, 2), sh(1, 1, 1, 2), sh(3, 1, 5, 2), c(0, 0, 5), c(3, 3, 2)]
    },
    {
      id: 49, world: 5, name: 'Kraliyet Galası',
      tip: 'Finalden önceki dev kutlama! Tüm güç küplerini patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.78, parMoves: 13,
      objectives: [{ type: 'any', count: 36 }, { type: 'booster', count: 3 }, { type: 'chest', count: 2 }],
      layout: [bm(1, 1), bh(2, 2), bv(0, 2), jk(3, 1), ch(1, 2, 2), ch(2, 1, 2), c(0, 0, 1), c(3, 3, 2)]
    },
    {
      id: 50, world: 5, name: 'BÜYÜK TAÇ FİNALİ!',
      tip: '50. Bölüm! Krallığın en büyük kurtarışı — zafer bizim!',
      colorCount: 5, assist: 0.55, parMoves: 16,
      rescue: { maxDanger: 15, stepUp: 1.56, clearPush: 1.68 },
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 6 }, { type: 'color', color: 1, count: 10 }],
      layout: [p(0, 0), p(3, 3), bm(1, 2), jk(2, 1), ch(0, 2, 2), ch(3, 1, 2), sh(1, 1, 1, 2), sh(2, 2, 1, 2), sh(1, 3, 2, 2)]
    },

    // =========================================================================
    // WORLD 6 (51–60): AY IŞIĞI ŞEKER TAPINAĞI — Cosmic Toy-Brick Nebula Realm!
    // =========================================================================
    {
      id: 51, world: 6, name: 'Ay Işığı Kapısı',
      tip: 'Dolunay krallığına hoş geldin! Kristal bombayı patlat, tapınağı aç!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.64, parMoves: 15,
      objectives: [{ type: 'shell', count: 3 }, { type: 'color', color: 2, count: 9 }, { type: 'color', color: 4, count: 9 }],
      layout: [bm(1, 2), sh(1, 1, 2, 1), sh(2, 2, 4, 1), sh(2, 1, 1, 1), c(0, 1, 2), c(0, 2, 4), c(3, 1, 4), c(3, 2, 2), c(1, 0, 5)]
    },
    {
      id: 52, world: 6, name: 'Ejder Meyvesi Bahçesi',
      tip: 'Nebula kabuklarını kır ve şeker hazinesini ortaya çıkar!',
      colorCount: 5, assist: 0.56, parMoves: 17,
      objectives: [{ type: 'chest', count: 1 }, { type: 'shell', count: 4 }, { type: 'color', color: 2, count: 10 }],
      layout: [ch(1, 1, 2), sh(0, 2, 2, 1), sh(1, 2, 2, 1), sh(2, 1, 5, 1), sh(2, 2, 3, 1), c(0, 0, 2), c(3, 0, 4), c(3, 3, 2), c(0, 3, 1)]
    },
    {
      id: 53, world: 6, name: 'Şurup Çeşmesi',
      tip: 'Yatay ve dikey şimşekleri birleştirip çeşmeyi coştur!',
      colorCount: 5, assist: 0.54, parMoves: 17,
      objectives: [{ type: 'shell', count: 6 }, { type: 'booster', count: 2 }, { type: 'color', color: 4, count: 9 }],
      layout: [p(0, 0), p(3, 3), bh(1, 1), bv(2, 2), sh(1, 3, 4, 2), sh(2, 0, 4, 2), sh(0, 2, 2, 1), sh(3, 1, 5, 1), c(0, 1, 4), c(3, 2, 1)]
    },
    {
      id: 54, world: 6, name: 'Kristal Vagon',
      tip: 'Çifte hazine sandığı! Kristal bombayla ikisini birden çatlat!',
      colorCount: 5, assist: 0.52, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 4 }, { type: 'color', color: 5, count: 9 }],
      layout: [bm(1, 1), ch(1, 2, 2), ch(2, 1, 2), sh(0, 1, 5, 2), sh(3, 2, 5, 2), c(0, 3, 5), c(2, 3, 2), c(3, 0, 5), c(1, 0, 1)]
    },
    {
      id: 55, world: 6, name: 'Kralı Kurtar: Ay Tutulması!',
      tip: 'Ay tutulması tapınağı karartıyor! Hızlı kombolarla ışığı yak!',
      colorCount: 5, assist: 0.58, parMoves: 15,
      rescue: { maxDanger: 14, stepUp: 1.54, clearPush: 1.65 },
      objectives: [{ type: 'chest', count: 1 }, { type: 'shell', count: 5 }, { type: 'color', color: 3, count: 8 }],
      layout: [bm(2, 1), ch(1, 2, 2), sh(1, 1, 3, 2), sh(2, 2, 3, 2), sh(0, 2, 4, 1), c(0, 0, 3), c(3, 0, 2), c(3, 3, 3)]
    },
    {
      id: 56, world: 6, name: 'Makaron Merdiveni',
      tip: 'Joker küpünü doğru zamanda patlat, tüm merdiveni temizle!',
      colorCount: 5, assist: 0.50, parMoves: 18,
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 5 }, { type: 'color', color: 1, count: 9 }],
      layout: [jk(0, 3), ch(1, 1, 2), ch(2, 2, 2), sh(0, 1, 1, 2), sh(2, 0, 1, 2), sh(3, 2, 2, 1), c(0, 0, 1), c(3, 0, 5), c(1, 3, 4)]
    },
    {
      id: 57, world: 6, name: 'Yıldız Nebulası',
      tip: 'Sütunların arasından çapraz yıldırım kur, mor nebulayı topla!',
      colorCount: 5, assist: 0.48, parMoves: 18,
      objectives: [{ type: 'shell', count: 6 }, { type: 'booster', count: 2 }, { type: 'color', color: 3, count: 10 }],
      layout: [p(1, 0), p(2, 3), bh(1, 2), bv(2, 1), sh(0, 1, 3, 2), sh(1, 3, 2, 2), sh(3, 2, 3, 2), c(0, 0, 3), c(3, 0, 4), c(0, 3, 5)]
    },
    {
      id: 58, world: 6, name: 'Hazine Tapınağı',
      tip: 'Usta bulmaca! Çift sütun, çift sandık ve kalın nebula kabukları!',
      colorCount: 5, assist: 0.46, parMoves: 19,
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 6 }, { type: 'color', color: 2, count: 10 }],
      layout: [p(0, 3), p(3, 0), bm(1, 1), ch(1, 2, 2), ch(2, 1, 2), sh(0, 1, 2, 2), sh(2, 2, 2, 2), sh(3, 2, 4, 2), c(0, 0, 2), c(2, 0, 5)]
    },
    {
      id: 59, world: 6, name: 'Dolunay Şöleni',
      tip: 'Büyük finalden önceki şölen! Dört güç küpünü zincirleme patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.80, parMoves: 13,
      objectives: [{ type: 'any', count: 36 }, { type: 'booster', count: 3 }, { type: 'chest', count: 2 }],
      layout: [bm(1, 1), bm(2, 2), jk(0, 3), bh(3, 0), ch(1, 2, 2), ch(2, 1, 2), c(0, 0, 2), c(3, 3, 4)]
    },
    {
      id: 60, world: 6, name: 'DOLUNAY TAPINAK FİNALİ!',
      tip: '60. Bölüm! Ay Tutulmasını yen ve Dolunay Hükümdarı ol!',
      colorCount: 5, assist: 0.56, parMoves: 16,
      rescue: { maxDanger: 15, stepUp: 1.56, clearPush: 1.70 },
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 6 }, { type: 'color', color: 2, count: 10 }],
      layout: [p(0, 0), p(3, 3), bm(1, 2), jk(2, 1), ch(0, 2, 2), ch(3, 1, 2), sh(1, 1, 2, 2), sh(2, 2, 4, 2), sh(1, 3, 2, 2)]
    }
  ];

  // Progressive Late-Level Tactical Rules:
  // - World 1 (L1-10): Unlimited moves (onboarding), 1 cube per move
  // - World 2 (L11-20): Move Limit activates! (generous parMoves + 7..8)
  // - World 3-6 (L21-60): Move Limit tightens (parMoves + 6 -> +4) AND Empty-Move Penalty (+2 cubes) activates!
  window.KRAL_LEVELS.forEach((lv) => {
    if (lv.world >= 2) {
      const bonusByWorld = { 2: 8, 3: 6, 4: 5, 5: 4, 6: 4 };
      const rescueExtra = lv.rescue ? 2 : 0;
      lv.maxMoves = lv.parMoves + (bonusByWorld[lv.world] || 5) + rescueExtra;
    } else {
      lv.maxMoves = null;
    }
    lv.emptySpawnCount = lv.world >= 3 ? 2 : 1;
  });
})();
