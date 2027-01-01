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
    pageBg: 'radial-gradient(ellipse at 50% 14%, #4B3C6E 0%, #183052 54%, #091326 100%)',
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
    pageBg: 'radial-gradient(ellipse at 50% 14%, #611420 0%, #2A0A12 56%, #140508 100%)',
    boardRgb: [0.205, 0.185, 0.210],
    slotRgb: [0.095, 0.082, 0.098],
    borderRgb: [0.760, 0.390, 0.165],
    trimRgb: [1.00, 0.66, 0.22],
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
    pageBg: 'radial-gradient(ellipse at 50% 14%, #2558B0 0%, #2C2E6E 54%, #141436 100%)',
    boardRgb: [0.165, 0.215, 0.375],
    slotRgb: [0.082, 0.112, 0.220],
    borderRgb: [0.820, 0.675, 0.370],
    trimRgb: [1.00, 0.87, 0.38],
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
  },
  {
    id: 7,
    key: 'forest',
    name: 'Zümrüt Orman Tapınağı',
    shortName: 'Zümrüt Orman',
    bg: 'assets/world7_forest.jpg',
    accent: '#4ADE80',
    accentSoft: 'rgba(74, 222, 128, 0.28)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #255C2B 0%, #102B17 56%, #07150A 100%)',
    boardRgb: [0.165, 0.235, 0.145],
    slotRgb: [0.075, 0.118, 0.068],
    borderRgb: [0.680, 0.630, 0.260],
    trimRgb: [0.98, 0.84, 0.30],
    shellType: 'moss',
    shellRgb: [0.34, 0.78, 0.42],
    shellDarkRgb: [0.12, 0.40, 0.18],
    pillarRgb: [0.28, 0.42, 0.30],
    particleType: 'mote',
    hazardName: 'Kök Fırtınası',
    hazardColor: 'linear-gradient(90deg, #15803D, #4ADE80, #FEF08A)',
    palette: {
      name: 'Orman',
      preview: ['#F7C844', '#EC3E4F', '#22C55E'],
      colors: [
        null,
        { name: 'Güneş Balı', rgb: [0.975, 0.785, 0.215], css: 'linear-gradient(135deg, #FFF08C, #DA9612)' },
        { name: 'Orman Gülü', rgb: [0.915, 0.235, 0.315], css: 'linear-gradient(135deg, #FF7F8E, #BE1B32)' },
        { name: 'Orkide',     rgb: [0.605, 0.315, 0.940], css: 'linear-gradient(135deg, #D2A8FF, #7328D1)' },
        { name: 'Şelale',     rgb: [0.145, 0.565, 0.955], css: 'linear-gradient(135deg, #7FD0FF, #1463C9)' },
        { name: 'Zümrüt Yaprak', rgb: [0.115, 0.785, 0.445], css: 'linear-gradient(135deg, #7DF9B8, #0C944E)' }
      ]
    }
  },
  {
    id: 8,
    key: 'clockwork',
    name: 'Saatçi Buhar Kalesi',
    shortName: 'Saatçi Kalesi',
    bg: 'assets/world8_clockwork.jpg',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.30)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #52301C 0%, #261614 56%, #120A0A 100%)',
    boardRgb: [0.245, 0.175, 0.135],
    slotRgb: [0.115, 0.080, 0.064],
    borderRgb: [0.760, 0.540, 0.280],
    trimRgb: [0.98, 0.74, 0.28],
    shellType: 'brass',
    shellRgb: [0.80, 0.56, 0.24],
    shellDarkRgb: [0.42, 0.24, 0.10],
    pillarRgb: [0.44, 0.32, 0.22],
    particleType: 'ember',
    hazardName: 'Buhar Patlaması',
    hazardColor: 'linear-gradient(90deg, #B45309, #F59E0B, #FEF08A)',
    palette: {
      name: 'Saatçi',
      preview: ['#F5B82E', '#E63B3B', '#38BDF8'],
      colors: [
        null,
        { name: 'Pirinç Altın', rgb: [0.980, 0.760, 0.180], css: 'linear-gradient(135deg, #FFE87A, #D4880C)' },
        { name: 'Bakır Yakut',  rgb: [0.910, 0.220, 0.255], css: 'linear-gradient(135deg, #FF7B82, #BC1822)' },
        { name: 'Buhar Moru',   rgb: [0.585, 0.295, 0.935], css: 'linear-gradient(135deg, #CCA3FF, #6F24CE)' },
        { name: 'Kobal Mavi',   rgb: [0.155, 0.545, 0.955], css: 'linear-gradient(135deg, #80CCFF, #145CC9)' },
        { name: 'Patina Yeşil', rgb: [0.105, 0.755, 0.625], css: 'linear-gradient(135deg, #7AF7DE, #0A947A)' }
      ]
    }
  },
  {
    id: 9,
    key: 'crystal',
    name: 'Kristal Mağara Sarayı',
    shortName: 'Kristal Mağara',
    bg: 'assets/world9_crystal.jpg',
    accent: '#E879F9',
    accentSoft: 'rgba(232, 121, 249, 0.30)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #2B174D 0%, #102038 56%, #070E1C 100%)',
    boardRgb: [0.150, 0.175, 0.295],
    slotRgb: [0.068, 0.088, 0.168],
    borderRgb: [0.640, 0.440, 0.860],
    trimRgb: [0.88, 0.68, 1.00],
    shellType: 'geode',
    shellRgb: [0.68, 0.42, 0.94],
    shellDarkRgb: [0.26, 0.12, 0.48],
    pillarRgb: [0.30, 0.28, 0.46],
    particleType: 'star',
    hazardName: 'Kristal Göçüğü',
    hazardColor: 'linear-gradient(90deg, #9333EA, #E879F9, #5EEAD4)',
    palette: {
      name: 'Mağara',
      preview: ['#FDE047', '#F43F8E', '#2DD4BF'],
      colors: [
        null,
        { name: 'Sitrin Altın', rgb: [0.985, 0.805, 0.225], css: 'linear-gradient(135deg, #FFF28E, #DC9A12)' },
        { name: 'Kuvars Pembe', rgb: [0.945, 0.235, 0.515], css: 'linear-gradient(135deg, #FF82B8, #C4185E)' },
        { name: 'Ametist Özü',  rgb: [0.645, 0.305, 0.980], css: 'linear-gradient(135deg, #DDA8FF, #7B22DE)' },
        { name: 'Safir Kuyu',   rgb: [0.150, 0.555, 0.980], css: 'linear-gradient(135deg, #7ED0FF, #1460D4)' },
        { name: 'Akuamarin',    rgb: [0.095, 0.825, 0.725], css: 'linear-gradient(135deg, #78FFEC, #0A9C88)' }
      ]
    }
  },
  {
    id: 10,
    key: 'cosmos',
    name: 'Sonsuz Kozmos Tahtı',
    shortName: 'Kozmos Tahtı',
    bg: 'assets/world10_cosmos.jpg',
    accent: '#FDE047',
    accentSoft: 'rgba(253, 224, 71, 0.32)',
    pageBg: 'radial-gradient(ellipse at 50% 14%, #2B1F5C 0%, #121030 56%, #060618 100%)',
    boardRgb: [0.155, 0.145, 0.310],
    slotRgb: [0.072, 0.068, 0.175],
    borderRgb: [0.820, 0.680, 0.340],
    trimRgb: [1.00, 0.86, 0.36],
    shellType: 'astral',
    shellRgb: [0.46, 0.42, 0.88],
    shellDarkRgb: [0.16, 0.14, 0.42],
    pillarRgb: [0.34, 0.30, 0.56],
    particleType: 'nebula',
    hazardName: 'Kara Delik',
    hazardColor: 'linear-gradient(90deg, #4F46E5, #EC4899, #FDE047)',
    palette: {
      name: 'Kozmos',
      preview: ['#FDE047', '#F43F5E', '#60A5FA'],
      colors: [
        null,
        { name: 'Süpernova',   rgb: [0.995, 0.825, 0.220], css: 'linear-gradient(135deg, #FFF594, #E09C10)' },
        { name: 'Kızıl Dev',   rgb: [0.945, 0.225, 0.355], css: 'linear-gradient(135deg, #FF7F96, #C41634)' },
        { name: 'Galaksi Mor', rgb: [0.625, 0.320, 0.990], css: 'linear-gradient(135deg, #D9AEFF, #7626E4)' },
        { name: 'Yıldız Mavi', rgb: [0.175, 0.565, 0.990], css: 'linear-gradient(135deg, #86D2FF, #165ED8)' },
        { name: 'Kuyruklu',    rgb: [0.095, 0.815, 0.645], css: 'linear-gradient(135deg, #7CFFE2, #0A9B78)' }
      ]
    }
  }
];

(function () {
  const c   = (r, col, color) => ({ r, c: col, kind: 'gem', color, shell: 0 });
  const sh  = (r, col, color, shell = 1) => ({ r, c: col, kind: 'gem', color, shell });
  const chn = (r, col, color) => ({ r, c: col, kind: 'gem', color, shell: 0, chained: true });
  const chm = (r, col, color) => ({ r, c: col, kind: 'gem', color, shell: 0, chameleon: true });
  const tm  = (r, col, color, cd = 7) => ({ r, c: col, kind: 'gem', color, shell: 0, countdown: cd });
  const vn  = (r, col) => ({ r, c: col, kind: 'vine' });
  const rel = (r, col) => ({ r, c: col, kind: 'relic' });
  const p   = (r, col) => ({ r, c: col, kind: 'pillar' });
  const ch  = (r, col, hp = 2) => ({ r, c: col, kind: 'chest', hp });
  const bm  = (r, col) => ({ r, c: col, kind: 'bomb' });
  const bh  = (r, col) => ({ r, c: col, kind: 'beam_h' });
  const bv  = (r, col) => ({ r, c: col, kind: 'beam_v' });
  const jk  = (r, col) => ({ r, c: col, kind: 'joker' });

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
      tip: 'Altın ×2 karelerde patlatılan her küp hedefe ÇİFT sayılır! Yıldırım Işınıyla süpür!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.82, parMoves: 13,
      goldTiles: [[1, 1], [1, 2]],
      objectives: [{ type: 'shell', count: 5 }, { type: 'booster', count: 1 }],
      layout: [bh(1, 0), sh(1, 1, 2, 1), sh(1, 2, 5, 1), sh(1, 3, 4, 1), sh(2, 2, 1, 1), c(0, 0, 1), c(3, 1, 5), c(3, 3, 5)]
    },
    {
      id: 8, world: 1, name: 'Saray Avlusu',
      tip: 'Ortadaki Altın ×2 karelerde eşleştirme yaparak hedefleri iki kat hızla topla!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.80, parMoves: 14,
      goldTiles: [[1, 1], [2, 2]],
      objectives: [{ type: 'color', color: 5, count: 8 }, { type: 'color', color: 4, count: 8 }],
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
      tip: 'İki buzul sütunu arasından geçip Altın ×2 karelerde kombo patlat!',
      colorCount: 4, colors: [1, 2, 4, 5], assist: 0.78, parMoves: 14,
      goldTiles: [[2, 1], [2, 2]],
      objectives: [{ type: 'color', color: 2, count: 8 }, { type: 'color', color: 5, count: 8 }],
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
      tip: 'YENİ! Köşelerdeki oyuk çukurlar geçilmez — şekilli tahtada çapraz koridoru kullan!',
      colorCount: 5, assist: 0.72, parMoves: 16,
      holes: [[0, 0], [3, 3]],
      goldTiles: [[1, 2], [2, 1]],
      objectives: [{ type: 'color', color: 3, count: 8 }, { type: 'color', color: 1, count: 8 }, { type: 'shell', count: 3 }],
      layout: [sh(1, 1, 3, 1), sh(1, 2, 1, 1), sh(2, 2, 4, 1), c(0, 2, 3), c(2, 0, 1), c(3, 1, 5)]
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
      tip: 'Buzul yarıklarının arasından ritmi bul, Altın ×2 karelere küp sür!',
      colorCount: 5, assist: 0.68, parMoves: 17,
      holes: [[1, 0], [2, 3]],
      goldTiles: [[1, 1], [2, 2]],
      objectives: [{ type: 'shell', count: 5 }, { type: 'color', color: 5, count: 8 }],
      layout: [sh(1, 1, 5, 1), sh(1, 2, 4, 2), sh(2, 1, 1, 1), sh(2, 2, 5, 1), c(0, 1, 5), c(3, 2, 2)]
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
      tip: 'Üst köşe lav çukurları arasındaki köprüde sandığı bomba ile kır!',
      colorCount: 5, assist: 0.64, parMoves: 17,
      holes: [[0, 0], [0, 3]],
      goldTiles: [[2, 1], [2, 2]],
      objectives: [{ type: 'chest', count: 1 }, { type: 'shell', count: 4 }],
      layout: [ch(1, 2, 2), sh(1, 1, 1, 1), sh(2, 1, 2, 1), sh(2, 2, 4, 2), c(3, 0, 1), c(3, 3, 2)]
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
      tip: 'Kum saati şekilli ocakta Altın ×2 karelerde kombo kur!',
      colorCount: 5, assist: 0.60, parMoves: 18,
      holes: [[1, 0], [1, 3]],
      goldTiles: [[2, 1], [2, 2]],
      objectives: [{ type: 'chest', count: 2 }, { type: 'color', color: 1, count: 10 }],
      layout: [ch(1, 1, 2), ch(2, 2, 2), c(0, 1, 1), c(0, 2, 1), c(3, 1, 2), c(3, 2, 4)]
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
      colorCount: 5, assist: 0.56, parMoves: 16, difficulty: 'boss',
      rescue: { maxDanger: 15, stepUp: 1.56, clearPush: 1.70 },
      objectives: [{ type: 'chest', count: 2 }, { type: 'shell', count: 6 }, { type: 'color', color: 2, count: 10 }],
      layout: [p(0, 0), p(3, 3), bm(1, 2), jk(2, 1), ch(0, 2, 2), ch(3, 1, 2), sh(1, 1, 2, 2), sh(2, 2, 4, 2), sh(1, 3, 2, 2)]
    }
  ];

  // =========================================================================
  // 500-LEVEL DETERMINISTIC LEVEL ARCHITECT (LEVELS 61 -> 500)
  // - Act II (L61-260): Worlds 7..10 (50 levels each), introducing all 6 new
  //   mechanics progressively:
  //     L61+  Zincirli Küp (chain)      | L86+  Yayılan Sarmaşık (vine)
  //     L111+ Bukalemun Küp (chameleon) | L136+ Saatli Küp (countdown)
  //     L161+ Işınlanma Geçiti (portal) | L211+ Kraliyet Taşı (relic)
  // - Act III (L261-500): Büyük Usta Seferi cycling Worlds 1..10 (24 each)
  //   remixing ALL mechanics + Epic Boss Milestones (100,150,200,250,300,350,400,450,500)
  // - Sawtooth 10-level pacing: x4 Hard, x5 Rescue, x8 Super Hard, x9 Relief, x10 Boss
  // =========================================================================
  const WORLD_TITLE_PARTS = {
    1:  { adj: ['Altın', 'Kızgın', 'Gizli', 'Güneşli', 'Kraliyet', 'Antik'], noun: ['Kumul', 'Vaha', 'Tapınak', 'Piramit', 'Kervan', 'Avlu'] },
    2:  { adj: ['Kristal', 'Kuzey', 'Donmuş', 'Buzul', 'Parlak', 'Gümüş'],   noun: ['Zirve', 'Köprü', 'Saray', 'Geçit', 'Şelale', 'Kule'] },
    3:  { adj: ['Kor', 'Ejderha', 'Volkanik', 'Alevli', 'Obsidyen', 'Sıcak'], noun: ['Krater', 'Ocak', 'Kalkan', 'Hazine', 'Kapı', 'Magma'] },
    4:  { adj: ['Mercan', 'İnci', 'Derin', 'Turkuaz', 'Okyanus', 'Batık'],   noun: ['Resif', 'Saray', 'Girdap', 'Lagün', 'Kemer', 'Kule'] },
    5:  { adj: ['Gökyüzü', 'Bulut', 'Altın', 'Kanatlı', 'Yıldızlı', 'Yüce'], noun: ['Kale', 'Köprü', 'Gözlemevi', 'Taç', 'Burç', 'Avlu'] },
    6:  { adj: ['Dolunay', 'Nebula', 'Şeker', 'Kozmik', 'Parlak', 'Sihirli'],noun: ['Tapınak', 'Çeşme', 'Merdiven', 'Vagon', 'Bahçe', 'Sandık'] },
    7:  { adj: ['Zümrüt', 'Yosunlu', 'Kadim', 'Fenerli', 'Sarmaşık', 'Yeşil'],noun: ['Geçit', 'Orman', 'Kök', 'Tapınak', 'Çağlayan', 'Koruluk'] },
    8:  { adj: ['Pirinç', 'Buharlı', 'Çarklı', 'Bakır', 'Mekanik', 'Saatçi'], noun: ['Kule', 'Atölye', 'Vana', 'Köprü', 'Saat', 'Teras'] },
    9:  { adj: ['Ametist', 'Kristal', 'Büyülü', 'Prizma', 'Derin', 'Işıltılı'],noun: ['Mağara', 'Geçit', 'Göl', 'Kemer', 'Dehliz', 'Oda'] },
    10: { adj: ['Sonsuz', 'Yıldız', 'Kozmos', 'Astral', 'Süpernova', 'Ebedi'],noun: ['Taht', 'Halka', 'Kapı', 'Yörünge', 'Burç', 'Evren'] }
  };

  function worldForLevel(id) {
    if (id <= 60) return Math.ceil(id / 10);
    if (id <= 110) return 7;
    if (id <= 160) return 8;
    if (id <= 210) return 9;
    if (id <= 260) return 10;
    // Act III (L261-500): 24 master levels per world across Worlds 1..10!
    return Math.min(10, Math.floor((id - 261) / 24) + 1);
  }

  function makeSeededRng(seed) {
    let s = (seed ^ 0x9E3779B9) >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Handcrafted Landmark / Mechanic Intro / Boss Milestone Overrides
  const MILESTONE_TIPS = {
    61:  { name: 'Zincirli Orman Kapısı',   tip: 'YENİ! Zincirli küpler hareket etmez; yanına aynı rengi getirip zinciri kır!' },
    86:  { name: 'Canlı Sarmaşık Kökü',     tip: 'YENİ! Sarmaşık her hamlede yayılır — komşu eşleşmeyle hemen temizle!' },
    100: { name: '100. BÖLÜM: ORMAN BOSSU!',tip: '100. Bölüm! Kök Fırtınasını yen, Zümrüt Ormanın koruyucusu ol!' },
    111: { name: 'Bukalemun Çarkı',         tip: 'YENİ! Bukalemun küp her hamlede renk değiştirir — büyük komboyu yakala!' },
    136: { name: 'Tik-Tak Saatli Küp',      tip: 'YENİ! Saatli küp sıfıra inmeden rengiyle eşle veya bombayla etkisizleştir!' },
    150: { name: '150. BÖLÜM: SAATÇİ BOSSU!',tip: '150. Bölüm! Buhar Patlaması ve Saatli Küpleri durdur!' },
    161: { name: 'Büyülü Kristal Geçidi',   tip: 'YENİ! Portala giren küp diğer portaldan çıkar — yeni açılar keşfet!' },
    200: { name: '200. BÖLÜM: MAĞARA BOSSU!',tip: '200. Bölüm! Kristal portallardan kombo fırtınası başlat!' },
    211: { name: 'Altın Kraliyet Taşı',     tip: 'YENİ! Altın Kraliyet Taşını en alt sıradaki çıkışa indir!' },
    250: { name: '250. BÖLÜM: KOZMOS BOSSU!',tip: '250. Bölüm! Yarı yoldasın — Kraliyet Taşlarını indir ve Kara Deliği yen!' },
    300: { name: '300. BÖLÜM: USTA SINAVI!', tip: '300. Bölüm! Tüm mekanikler bir arada — gerçek kraliyet ustalığı!' },
    350: { name: '350. BÖLÜM: EFSANE MÜHRÜ!',tip: '350. Bölüm! Portallar, zincirler ve hazine sandıkları seni bekliyor!' },
    400: { name: '400. BÖLÜM: GÖK TAHTI!',   tip: '400. Bölüm! Zirveye sadece 100 bölüm kaldı!' },
    450: { name: '450. BÖLÜM: KRİSTAL TAÇ!', tip: '450. Bölüm! Son düzlüğün dev kapısını aç!' },
    500: { name: '500. BÖLÜM: SONSUZ İMPARATOR!', tip: 'BÜYÜK 500. BÖLÜM FİNALİ! Sonsuz Kozmos Tahtının tek hükümdarı ol!' }
  };

  const PORTAL_PAIRS = [
    [[0, 0], [3, 3]],
    [[0, 3], [3, 0]],
    [[0, 1], [3, 2]],
    [[1, 0], [2, 3]],
    [[0, 2], [2, 0]]
  ];

  // Shaped 3D Temple Board Void-Hole Templates (Always >= 12 connected playable cells!)
  const HOLE_SHAPES = [
    [[0, 0], [3, 3]],                 // Diagonal Diamond Corridor
    [[0, 3], [3, 0]],                 // Reverse Diagonal Corridor
    [[0, 0], [0, 3]],                 // Crown Arch Bridge
    [[3, 0], [3, 3]],                 // Royal Pedestal
    [[1, 0], [2, 3]],                 // S-Curve Canyon
    [[0, 0], [0, 3], [3, 0], [3, 3]]  // Classic Diamond Cross (12 cells!)
  ];

  for (let id = 61; id <= 500; id++) {
    const world = worldForLevel(id);
    const rng = makeSeededRng(id * 2654435761);
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    const mod10 = id % 10;

    const isMilestoneBoss = id % 50 === 0;
    const isIntro = id === 61 || id === 86 || id === 111 || id === 136 || id === 161 || id === 211;
    const isRelief = mod10 === 9 && !isMilestoneBoss;
    const isRescue = mod10 === 5 || mod10 === 0;
    const isHard = mod10 === 4 && !isIntro;
    const isSuper = (mod10 === 8 && !isIntro) || isMilestoneBoss;
    const difficulty = isMilestoneBoss || mod10 === 0 ? 'boss' : isSuper ? 'super' : isHard ? 'hard' : null;

    // Pick which new mechanics are featured in this level
    const feat = {
      chain: false,
      vine: false,
      chameleon: false,
      countdown: false,
      portal: false,
      relic: false,
      chest: false,
      shell: false,
      pillar: false
    };

    if (id === 61) { feat.chain = true; }
    else if (id === 86) { feat.vine = true; }
    else if (id === 111) { feat.chameleon = true; }
    else if (id === 136) { feat.countdown = true; }
    else if (id === 161) { feat.portal = true; }
    else if (id === 211) { feat.relic = true; }
    else if (isRelief) {
      // Feel-good Power Combo Relief stage!
      feat.chest = true;
      if (id >= 61 && rng() < 0.45) feat.chain = true;
      if (id >= 161 && rng() < 0.45) feat.portal = true;
    } else {
      // Progressive mechanic unlocks + rich remixes in Act II & Act III!
      if (id >= 61 && id < 86) {
        feat.chain = true;
        feat.shell = rng() < 0.55;
        feat.chest = mod10 === 6 || mod10 === 0 || rng() < 0.30;
        feat.pillar = (isHard || isSuper) && rng() < 0.5;
      } else if (id >= 86 && id < 111) {
        feat.vine = mod10 !== 2 || id === 86;
        feat.chain = rng() < 0.55;
        feat.shell = rng() < 0.40;
        feat.chest = mod10 === 6 || mod10 === 0;
      } else if (id >= 111 && id < 136) {
        feat.chameleon = true;
        feat.chain = rng() < 0.48;
        feat.vine = rng() < 0.38;
        feat.chest = mod10 === 6 || mod10 === 0 || rng() < 0.25;
      } else if (id >= 136 && id < 161) {
        feat.countdown = true;
        feat.chameleon = rng() < 0.45;
        feat.chain = rng() < 0.45;
        feat.shell = rng() < 0.40;
      } else if (id >= 161 && id < 211) {
        feat.portal = true;
        feat.chain = rng() < 0.40;
        feat.vine = rng() < 0.35;
        feat.chameleon = rng() < 0.42;
        feat.countdown = rng() < 0.35;
        feat.chest = mod10 === 6 || mod10 === 0 || rng() < 0.30;
      } else if (id >= 211 && id < 261) {
        feat.relic = mod10 !== 3;
        feat.portal = rng() < 0.48;
        feat.chain = rng() < 0.38;
        feat.countdown = rng() < 0.32;
        feat.chameleon = rng() < 0.38;
        feat.shell = rng() < 0.35;
      } else {
        // Act III (L261-500): Grand Master Remixes across all 10 Worlds!
        const pool = ['chain', 'vine', 'chameleon', 'countdown', 'portal', 'relic', 'chest', 'shell'];
        const pickCount = isMilestoneBoss ? 3 : (isSuper || isHard ? 3 : 2);
        const shuffled = pool.slice().sort(() => rng() - 0.5);
        for (let k = 0; k < pickCount; k++) feat[shuffled[k]] = true;
        if (isMilestoneBoss) { feat.relic = true; feat.portal = true; feat.chain = true; }
      }
    }

    // Never combine pillars with relics so relics always have clean vertical descent lanes!
    if (feat.relic) feat.pillar = false;
    // Cap simultaneous heavy board-occupiers to keep 4x4 board fluid and fun!
    if (feat.relic && feat.vine && feat.chest) feat.chest = false;

    const occupied = new Set();
    const layout = [];
    const portals = feat.portal ? PORTAL_PAIRS[Math.floor(rng() * PORTAL_PAIRS.length)] : null;
    const portalSet = new Set(portals ? portals.map(([r, col]) => `${r},${col}`) : []);

    // Shaped Void-Hole Boards (~28% of levels 61..500; never block portals or relic exits!)
    let holes = null;
    if (!isIntro && !feat.relic && !feat.pillar && rng() < 0.28) {
      const candShapes = HOLE_SHAPES.filter((shape) => {
        if (shape.length > 2 && (feat.vine || isMilestoneBoss)) return false;
        return shape.every(([hr, hc]) => !portalSet.has(`${hr},${hc}`));
      });
      if (candShapes.length) {
        holes = pick(candShapes).map(([hr, hc]) => [hr, hc]);
        holes.forEach(([hr, hc]) => occupied.add(`${hr},${hc}`));
      }
    }

    // Golden x2 Floor Tiles (~42% of levels 61..500, always on playable non-hole tiles!)
    let goldTiles = null;
    if (rng() < 0.42) {
      const goldPool = [[1, 1], [1, 2], [2, 1], [2, 2], [0, 1], [3, 2]].filter(([gr, gc]) => !occupied.has(`${gr},${gc}`) && !portalSet.has(`${gr},${gc}`));
      if (goldPool.length >= 2) {
        const gA = goldPool[Math.floor(rng() * Math.min(4, goldPool.length))];
        const rest = goldPool.filter(([gr, gc]) => gr !== gA[0] || gc !== gA[1]);
        const gB = rest[Math.floor(rng() * rest.length)];
        goldTiles = [gA, gB];
      }
    }

    function takeCell(candidates) {
      const avail = candidates.filter(([r, col]) => !occupied.has(`${r},${col}`));
      if (!avail.length) return null;
      const cell = avail[Math.floor(rng() * avail.length)];
      occupied.add(`${cell[0]},${cell[1]}`);
      return cell;
    }

    const allCells = [];
    for (let r = 0; r < 4; r++) for (let col = 0; col < 4; col++) allCells.push([r, col]);
    const innerCells = [[1, 1], [1, 2], [2, 1], [2, 2]];
    const topCells = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3]];
    const nonPortalCells = allCells.filter(([r, col]) => !portalSet.has(`${r},${col}`));

    const colorCount = isRelief ? 4 : (isIntro ? 4 : 5);
    const colors = colorCount === 4 ? [1, 2, 4, 5] : [1, 2, 3, 4, 5];
    const mainColor = colors[(id - 1) % colors.length];
    const secondColor = colors[(id + 1) % colors.length];

    // 1. Starting Boosters on Relief / Boss / Intro stages
    if (isRelief) {
      const b1 = takeCell(innerCells); if (b1) layout.push(bm(b1[0], b1[1]));
      const b2 = takeCell(innerCells); if (b2) layout.push(jk(b2[0], b2[1]));
      const b3 = takeCell(nonPortalCells); if (b3) layout.push((id % 2 === 0 ? bh : bv)(b3[0], b3[1]));
    } else if (isMilestoneBoss || mod10 === 0 || isIntro) {
      const b1 = takeCell(innerCells); if (b1) layout.push(isMilestoneBoss ? jk(b1[0], b1[1]) : bm(b1[0], b1[1]));
    } else if (rng() < 0.35) {
      const b1 = takeCell(nonPortalCells);
      if (b1) layout.push(pick([bm, bh, bv])(b1[0], b1[1]));
    }

    // 2. Place Relics (always row 0 or 1, never row 3!)
    let relicCount = 0;
    if (feat.relic) {
      const targetRelics = isIntro ? 1 : (isMilestoneBoss || isSuper ? 2 : 1);
      const relicSpots = topCells.filter(([r, col]) => r === 0 && !portalSet.has(`${r},${col}`));
      for (let k = 0; k < targetRelics; k++) {
        const pt = takeCell(relicSpots);
        if (pt) { layout.push(rel(pt[0], pt[1])); relicCount++; }
      }
    }

    // 3. Place Pillars (at most 1-2 on non-relic, non-portal corners)
    if (feat.pillar && layout.length < 7) {
      const corners = [[0, 0], [0, 3], [3, 0], [3, 3]].filter(([r, col]) => !portalSet.has(`${r},${col}`));
      const pt = takeCell(corners);
      if (pt) layout.push(p(pt[0], pt[1]));
    }

    // 4. Place Treasure Chests (1-2)
    let chestCount = 0;
    if (feat.chest && layout.length < 8) {
      const targetChests = isRelief || isSuper ? 2 : 1;
      for (let k = 0; k < targetChests && layout.length < 9; k++) {
        const pt = takeCell(innerCells.filter(([r, col]) => !portalSet.has(`${r},${col}`))) || takeCell(nonPortalCells);
        if (pt) { layout.push(ch(pt[0], pt[1], 2)); chestCount++; }
      }
    }

    // 5. Place Chained Gems (2-3)
    let chainCount = 0;
    if (feat.chain && layout.length < 9) {
      const targetChains = isIntro ? 2 : (isSuper || isHard ? 3 : 2);
      for (let k = 0; k < targetChains && layout.length < 9; k++) {
        const pt = takeCell(nonPortalCells);
        if (pt) {
          const colId = k === 0 ? mainColor : (k === 1 ? secondColor : colors[k % colors.length]);
          layout.push(chn(pt[0], pt[1], colId));
          chainCount++;
        }
      }
    }

    // 6. Place Spreading Vines (2-3)
    let vineCount = 0;
    if (feat.vine && layout.length < 9) {
      const targetVines = isIntro ? 2 : (isSuper ? 3 : 2);
      for (let k = 0; k < targetVines && layout.length < 9; k++) {
        const pt = takeCell(nonPortalCells);
        if (pt) { layout.push(vn(pt[0], pt[1])); vineCount++; }
      }
    }

    // 7. Place Chameleon Gems (2-3)
    let chameleonCount = 0;
    if (feat.chameleon && layout.length < 9) {
      const targetCham = isIntro ? 2 : (isSuper ? 3 : 2);
      for (let k = 0; k < targetCham && layout.length < 9; k++) {
        const pt = takeCell(nonPortalCells);
        if (pt) { layout.push(chm(pt[0], pt[1], colors[(k + id) % colors.length])); chameleonCount++; }
      }
    }

    // 8. Place Countdown Clock Gems (1-2, timer 7-9 moves so always fair!)
    let countdownCount = 0;
    if (feat.countdown && layout.length < 9) {
      const targetCd = isIntro ? 1 : (isSuper || isMilestoneBoss ? 2 : 1);
      for (let k = 0; k < targetCd && layout.length < 9; k++) {
        const pt = takeCell(nonPortalCells);
        if (pt) {
          const timerVal = isIntro ? 8 : (isSuper ? 6 : 7) + (k % 2);
          layout.push(tm(pt[0], pt[1], k === 0 ? mainColor : secondColor, timerVal));
          countdownCount++;
        }
      }
    }

    // 9. Place Crusted Shell Gems (2-3)
    let shellLayers = 0;
    if (feat.shell && layout.length < 9) {
      const targetSh = isSuper || isHard ? 3 : 2;
      for (let k = 0; k < targetSh && layout.length < 9; k++) {
        const pt = takeCell(nonPortalCells);
        if (pt) {
          const layers = (isSuper || k === 0 && id > 120) ? 2 : 1;
          layout.push(sh(pt[0], pt[1], k === 0 ? mainColor : secondColor, layers));
          shellLayers += layers;
        }
      }
    }

    // 10. Always seed at least 2 free matching-color gems so turn 1 has an immediate gratifying move!
    const seedTarget = Math.min(10, Math.max(layout.length + 2, 7));
    for (let k = 0; layout.length < seedTarget; k++) {
      const pt = takeCell(nonPortalCells);
      if (!pt) break;
      const colId = k < 2 ? mainColor : colors[(k + id) % colors.length];
      layout.push(c(pt[0], pt[1], colId));
    }

    // Build 2-3 Crisp, Balanced Objectives matching tiles actually on this board!
    const objectives = [];
    if (relicCount > 0) objectives.push({ type: 'relic', count: relicCount });
    if (countdownCount > 0) objectives.push({ type: 'countdown', count: countdownCount });
    if (chainCount > 0 && objectives.length < 3) objectives.push({ type: 'chain', count: chainCount });
    if (vineCount > 0 && objectives.length < 3) objectives.push({ type: 'vine', count: vineCount });
    if (chameleonCount > 0 && objectives.length < 3) objectives.push({ type: 'chameleon', count: chameleonCount });
    if (portals && objectives.length < 2) objectives.push({ type: 'portal', count: isIntro ? 2 : 3 });
    if (chestCount > 0 && objectives.length < 3) objectives.push({ type: 'chest', count: chestCount });
    if (shellLayers > 0 && objectives.length < 3) objectives.push({ type: 'shell', count: shellLayers });
    if (isRelief && objectives.length < 3) {
      objectives.push({ type: 'booster', count: 2 });
      if (objectives.length < 3) objectives.push({ type: 'any', count: 28 });
    }
    if (objectives.length < 2) {
      const colorQty = isRelief ? 14 : (isIntro ? 8 : (isSuper ? 12 : 10));
      objectives.push({ type: 'color', color: mainColor, count: colorQty });
    }
    if (objectives.length < 2) {
      objectives.push({ type: 'color', color: secondColor, count: 8 });
    }

    // Balanced Pacing Parameters (Sawtooth Difficulty Curve)
    const parMoves = isRelief ? 13 : isIntro ? 14 : isMilestoneBoss ? 19 : isSuper ? 18 : isHard ? 17 : 15;
    const assist = isRelief ? 0.78 : isIntro ? 0.72 : isSuper ? 0.45 : isHard ? 0.48 : 0.54;
    const maxMoves = parMoves + (isIntro ? 7 : isRelief ? 6 : isRescue ? 6 : isSuper ? 4 : 5);

    const wParts = WORLD_TITLE_PARTS[world] || WORLD_TITLE_PARTS[1];
    const autoName = `${wParts.adj[(id * 3 + world) % wParts.adj.length]} ${wParts.noun[(id * 5 + 2) % wParts.noun.length]}`;
    const milestone = MILESTONE_TIPS[id];
    const wObj = window.KRAL_WORLDS[world - 1];

    const autoTip = isRescue
      ? `${wObj.hazardName} yaklaşıyor! Hızlı kombolarla Kralı kurtar!`
      : feat.relic ? 'Altın Kraliyet Taşını alt sıraya indirerek hazineye ulaştır!'
      : feat.countdown ? 'Saatli küp sıfıra inmeden rengiyle eşle veya patlat!'
      : feat.portal ? 'Küpü portal halkasına kaydır, karşı portaldan kombo kur!'
      : feat.vine ? 'Sarmaşıkları her hamlede temizle ki tahtaya yayılmasınlar!'
      : feat.chameleon ? 'Bukalemun küpün renk değişimini takip edip 4’lü kombo kur!'
      : feat.chain ? 'Zincirli küplerin yanına kendi rengini kaydırıp kilitleri kır!'
      : isRelief ? 'Patlama Şöleni! Güç küplerini zincirleme patlat!'
      : '3’lü ve 4’lü kombolarla Asanı doldurup tahtayı fethet!';

    const def = {
      id,
      world,
      name: milestone ? milestone.name : (isRescue ? `Kralı Kurtar: ${autoName}!` : autoName),
      tip: milestone ? milestone.tip : autoTip,
      colorCount,
      colors: colorCount === 4 ? colors : undefined,
      assist,
      parMoves,
      maxMoves,
      emptySpawnCount: isRelief || isIntro ? 1 : 2,
      difficulty,
      portals,
      holes,
      goldTiles,
      objectives,
      layout
    };

    if (isRescue) {
      def.rescue = {
        maxDanger: isMilestoneBoss ? 16 : 14,
        stepUp: isMilestoneBoss ? 1.58 : 1.48,
        clearPush: 1.72
      };
    }

    window.KRAL_LEVELS.push(def);
  }

  // Progressive Tactical Rules & Curated Gold x2 / Shaped Boards for Levels 1–60
  window.KRAL_LEVELS.forEach((lv) => {
    if (lv.id <= 60) {
      if (lv.world >= 2) {
        const bonusByWorld = { 2: 8, 3: 6, 4: 5, 5: 4, 6: 4 };
        const rescueExtra = lv.rescue ? 2 : 0;
        lv.maxMoves = lv.parMoves + (bonusByWorld[lv.world] || 5) + rescueExtra;
      } else {
        lv.maxMoves = null;
      }
      lv.emptySpawnCount = lv.world >= 3 ? 2 : 1;
      if (!lv.difficulty && lv.id > 10) {
        if (lv.id % 10 === 0) lv.difficulty = 'boss';
        else if (lv.id % 10 === 8) lv.difficulty = 'super';
        else if (lv.id % 10 === 4) lv.difficulty = 'hard';
      }
      // Sprinkle curated Golden x2 tiles & Shaped Void-Hole boards on Worlds 4..6 (L31..60)
      if (lv.id >= 31 && !lv.goldTiles && lv.id % 3 === 1) {
        const pillarKeys = new Set((lv.layout || []).filter((it) => it.kind === 'pillar').map((it) => `${it.r},${it.c}`));
        const goldCands = [[1, 1], [2, 2], [1, 2], [2, 1]].filter(([r, c]) => !pillarKeys.has(`${r},${c}`));
        if (goldCands.length >= 2) lv.goldTiles = [goldCands[0], goldCands[1]];
      }
      if (lv.id >= 32 && !lv.holes && (lv.id === 32 || lv.id === 37 || lv.id === 43 || lv.id === 48 || lv.id === 54 || lv.id === 58)) {
        const used = new Set((lv.layout || []).map((it) => `${it.r},${it.c}`));
        const shapeOpts = [[[0, 0], [3, 3]], [[0, 3], [3, 0]], [[0, 0], [0, 3]], [[3, 0], [3, 3]]];
        for (let s = 0; s < shapeOpts.length; s++) {
          if (shapeOpts[s].every(([r, c]) => !used.has(`${r},${c}`))) {
            lv.holes = shapeOpts[s];
            break;
          }
        }
      }
    }
  });
})();
