// ============================================================================
// KRAL KÜP 3D — HANDCRAFTED GAME ART VECTOR ICONS (ZERO SYSTEM EMOJIS!)
// Unique per-instance gradient IDs prevent Safari/Chrome display:none URL bugs.
// ============================================================================

(() => {
  let _gid = 0;
  const uid = (prefix) => `${prefix}_${++_gid}`;

  window.KRAL_ICONS = {
    // Royal Gold Crown with faceted crimson ruby diamond (matches our 3D King!)
    crown(size = 24) {
      const g1 = uid('crG'), g2 = uid('crR');
      return `<svg width="${size}" height="${size}" viewBox="0 0 40 34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF2A6"/>
            <stop offset="48%" stop-color="#F7BA2A"/>
            <stop offset="100%" stop-color="#C96D08"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FF7B89"/>
            <stop offset="50%" stop-color="#E11D38"/>
            <stop offset="100%" stop-color="#8A091E"/>
          </linearGradient>
        </defs>
        <path d="M5 27L3 10L12.5 16.5L20 5L27.5 16.5L37 10L35 27C35 29.2 33.2 30.8 31 30.8H9C6.8 30.8 5 29.2 5 27Z" fill="url(#${g1})" stroke="#5C2B06" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="6" y="25.5" width="28" height="4.5" rx="2.2" fill="#D97B0C" stroke="#5C2B06" stroke-width="1.8"/>
        <path d="M20 13.5L24.5 19L20 24L15.5 19L20 13.5Z" fill="url(#${g2})" stroke="#5C2B06" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M20 15.2L22 18.2L20 19.2L18 18.2Z" fill="#FFD6DC" opacity="0.85"/>
        <circle cx="3.2" cy="9.2" r="2.6" fill="#FFE87C" stroke="#5C2B06" stroke-width="1.6"/>
        <circle cx="20" cy="4.2" r="3" fill="#FFF3B0" stroke="#5C2B06" stroke-width="1.6"/>
        <circle cx="36.8" cy="9.2" r="2.6" fill="#FFE87C" stroke="#5C2B06" stroke-width="1.6"/>
      </svg>`;
    },

    // Juicy Glossy 3D Star (lit = gleaming gold, empty = carved dark wood socket)
    star(lit = true, size = 28) {
      if (!lit) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 3.5L22.3 12.2L31.9 13.6L24.9 20.4L26.6 30L18 25.4L9.4 30L11.1 20.4L4.1 13.6L13.7 12.2L18 3.5Z" fill="#6F4A2B" fill-opacity="0.45" stroke="#4A2A12" stroke-width="2.2" stroke-linejoin="round"/>
        </svg>`;
      }
      const g = uid('stG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF7B3"/>
            <stop offset="45%" stop-color="#FFC72C"/>
            <stop offset="100%" stop-color="#D97207"/>
          </linearGradient>
        </defs>
        <path d="M18 3.5L22.3 12.2L31.9 13.6L24.9 20.4L26.6 30L18 25.4L9.4 30L11.1 20.4L4.1 13.6L13.7 12.2L18 3.5Z" fill="url(#${g})" stroke="#683006" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M18 6.8L20.8 13L27.5 14L22.2 18.6L18 16.5L13.8 18.6L8.5 14L15.2 13L18 6.8Z" fill="#FFFBE0" opacity="0.52"/>
      </svg>`;
    },

    // Emerald Glossy Checkmark Badge
    checkBadge(size = 20) {
      const g = uid('chkG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7EF55C"/>
            <stop offset="55%" stop-color="#29B82C"/>
            <stop offset="100%" stop-color="#147A19"/>
          </linearGradient>
        </defs>
        <circle cx="14" cy="14" r="11.5" fill="url(#${g})" stroke="#114C14" stroke-width="2.4"/>
        <path d="M8.5 14.5L12.3 18.3L19.8 10.2" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Royal Golden Scepter Emblem
    scepter(size = 24) {
      const g = uid('scG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF5B3"/>
            <stop offset="50%" stop-color="#F6B522"/>
            <stop offset="100%" stop-color="#B95F05"/>
          </linearGradient>
        </defs>
        <path d="M8 28L20 16" stroke="#5E2B07" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M8 28L20 16" stroke="url(#${g})" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M24 5L26.5 10.5L32 13L26.5 15.5L24 21L21.5 15.5L16 13L21.5 10.5L24 5Z" fill="url(#${g})" stroke="#5E2B07" stroke-width="2.1" stroke-linejoin="round"/>
        <circle cx="24" cy="13" r="3" fill="#FF4D5E" stroke="#5E2B07" stroke-width="1.3"/>
      </svg>`;
    },

    // World-Themed Crusted Shell Objective Icon
    shell(shellType = 'sand', size = 26) {
      const pal = {
        sand:  { hi: '#F6D392', mid: '#C89552', crack: '#4A2B0E', gem: '#F7C948' },
        ice:   { hi: '#E0F7FF', mid: '#7ED4F8', crack: '#1A4E78', gem: '#38BDF8' },
        magma: { hi: '#785046', mid: '#482D28', crack: '#FF6A1A', gem: '#FB923C' },
        coral: { hi: '#FFB4B8', mid: '#E3747E', crack: '#5E1B26', gem: '#2DD4BF' },
        cloud: { hi: '#FFFDF5', mid: '#E5DCC6', crack: '#6D5F44', gem: '#FACC15' },
        nebula: { hi: '#F5D0FE', mid: '#7E22CE', crack: '#2E1065', gem: '#67E8F9' },
        moss:  { hi: '#BBF7D0', mid: '#22C55E', crack: '#14532D', gem: '#FDE047' },
        brass: { hi: '#FDE68A', mid: '#B45309', crack: '#451A03', gem: '#38BDF8' },
        geode: { hi: '#E9D5FF', mid: '#9333EA', crack: '#3B0764', gem: '#2DD4BF' },
        astral:{ hi: '#FEF08A', mid: '#4338CA', crack: '#1E1B4B', gem: '#F472B6' }
      }[shellType] || { hi: '#F6D392', mid: '#C89552', crack: '#4A2B0E', gem: '#F7C948' };
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="26" height="26" rx="7" fill="${pal.mid}" stroke="#3F210A" stroke-width="2.4"/>
        <path d="M7 8C7 6.3 8.3 5 10 5H24C25.7 5 27 6.3 27 8V14H7V8Z" fill="${pal.hi}" opacity="0.58"/>
        <path d="M5 17L12 14L17 20L24 13L29 17" stroke="${pal.crack}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17 11L22 17L17 23L12 17L17 11Z" fill="${pal.gem}" stroke="#5C2B06" stroke-width="1.6"/>
        <path d="M17 13L19.5 16.5L17 17.5L14.5 16.5Z" fill="#FFFFFF" opacity="0.65"/>
      </svg>`;
    },

    // Banded Royal Treasure Chest Icon
    chest(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="4" y="7" width="26" height="21" rx="5.5" fill="#8B4A1E" stroke="#3F1E08" stroke-width="2.4"/>
        <path d="M4 15.5H30" stroke="#3F1E08" stroke-width="2.6"/>
        <rect x="9.5" y="7.5" width="4" height="20" fill="#F5B82E" stroke="#3F1E08" stroke-width="1.4"/>
        <rect x="20.5" y="7.5" width="4" height="20" fill="#F5B82E" stroke="#3F1E08" stroke-width="1.4"/>
        <rect x="13.5" y="12.5" width="7" height="7" rx="2" fill="#FFE066" stroke="#3F1E08" stroke-width="1.8"/>
        <circle cx="17" cy="16" r="2" fill="#E11D38"/>
      </svg>`;
    },

    // AAA Armored Royal Forge Bomb Icon (Hammered Iron + Gold Armor Belt + Ruby Crystal Spikes + Flame!)
    booster(size = 26) {
      const gBall = uid('bmB'), gGold = uid('bmG'), gRed = uid('bmR'), gFlame = uid('bmF');
      return `<svg width="${size}" height="${size}" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="${gBall}" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#5B6578"/>
            <stop offset="48%" stop-color="#252B36"/>
            <stop offset="100%" stop-color="#0E1118"/>
          </radialGradient>
          <linearGradient id="${gGold}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF2A6"/>
            <stop offset="50%" stop-color="#F5B82E"/>
            <stop offset="100%" stop-color="#A65806"/>
          </linearGradient>
          <linearGradient id="${gRed}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FF7B5C"/>
            <stop offset="45%" stop-color="#EB152A"/>
            <stop offset="100%" stop-color="#8A0716"/>
          </linearGradient>
          <radialGradient id="${gFlame}" cx="50%" cy="62%" r="54%">
            <stop offset="0%" stop-color="#FFFCE0"/>
            <stop offset="45%" stop-color="#FFD038"/>
            <stop offset="100%" stop-color="#F9640A"/>
          </radialGradient>
        </defs>
        <!-- Faceted ruby-ember crystal spikes -->
        <polygon points="14.5,11.2 12.8,5.2 18.2,10.5" fill="url(#${gRed})" stroke="#3D0A0E" stroke-width="1.1" stroke-linejoin="round"/>
        <polygon points="8.6,15.4 3.4,12.2 10.6,12.2" fill="url(#${gRed})" stroke="#3D0A0E" stroke-width="1.1" stroke-linejoin="round"/>
        <polygon points="9.2,26.0 4.6,30.2 12.2,28.4" fill="url(#${gRed})" stroke="#3D0A0E" stroke-width="1.1" stroke-linejoin="round"/>
        <polygon points="21.4,28.2 25.0,33.4 24.4,26.0" fill="url(#${gRed})" stroke="#3D0A0E" stroke-width="1.1" stroke-linejoin="round"/>
        <!-- Machined Brass Fuse Turret + Braided Rope Wick -->
        <path d="M20.8 14.2L23.6 11.2L27.0 14.4L24.2 17.4Z" fill="url(#${gGold})" stroke="#3E1E06" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M25.4 12.8C27.0 10.6 28.8 9.6 31.2 9.5" stroke="#362417" stroke-width="3.0" stroke-linecap="round"/>
        <path d="M25.4 12.8C27.0 10.6 28.8 9.6 31.2 9.5" stroke="#EFE4CE" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="2.0 2.0"/>
        <!-- Hammered Cast-Iron Sphere -->
        <circle cx="16.8" cy="20.4" r="9.6" fill="url(#${gBall})" stroke="#10131B" stroke-width="1.5"/>
        <ellipse cx="14.2" cy="15.8" rx="3.2" ry="1.8" transform="rotate(-24 14.2 15.8)" fill="#FFFFFF" opacity="0.24"/>
        <!-- Sculpted Brushed-Gold Equatorial Armor Belt & Rivets -->
        <path d="M7.3 19.6C11.2 21.8 22.4 21.8 26.3 19.6L26.2 22.6C22.2 24.8 11.4 24.8 7.4 22.6Z" fill="url(#${gGold})" stroke="#4A2406" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="11.2" cy="22.1" r="1.15" fill="#FFF4B8" stroke="#4A2406" stroke-width="0.7"/>
        <circle cx="16.8" cy="22.8" r="1.25" fill="#FFF4B8" stroke="#4A2406" stroke-width="0.7"/>
        <circle cx="22.4" cy="22.1" r="1.15" fill="#FFF4B8" stroke="#4A2406" stroke-width="0.7"/>
        <!-- Volumetric Flame Plume -->
        <path d="M31.6 11.6C29.0 11.2 28.2 8.4 30.2 6.4C31.2 5.4 31.6 3.6 31.8 2.8C33.4 4.8 35.4 7.4 34.4 9.8C33.8 11.0 32.8 11.8 31.6 11.6Z" fill="url(#${gFlame})"/>
        <circle cx="31.6" cy="9.4" r="1.6" fill="#FFFCE8"/>
      </svg>`;
    },

    // Faceted Diamond (Any-Color Gem Objective Icon)
    anyGem(size = 26) {
      const g = uid('anyG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#A5F3FC"/>
            <stop offset="50%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#6366F1"/>
          </linearGradient>
        </defs>
        <path d="M17 4L29 15L17 30L5 15L17 4Z" fill="url(#${g})" stroke="#23225A" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M17 4L22 15L17 27L12 15L17 4Z" fill="#FFFFFF" opacity="0.32"/>
        <path d="M6 15H28" stroke="#E0F2FE" stroke-width="1.6" opacity="0.7"/>
      </svg>`;
    },

    // Metallic Royal Padlock (locked or unlocked)
    lock(unlocked = false, size = 16) {
      if (unlocked) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 10V7.5C8 5.2 9.8 3.5 12 3.5C13.9 3.5 15.4 4.8 15.9 6.5" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="5" y="10" width="14" height="11" rx="3" fill="#F5B82E" stroke="#5C2B06" stroke-width="2"/>
          <circle cx="12" cy="15.5" r="1.6" fill="#5C2B06"/>
        </svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 10V7.5C8 5.2 9.8 3.5 12 3.5C14.2 3.5 16 5.2 16 7.5V10" stroke="#E2D3BC" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="5" y="10" width="14" height="11" rx="3" fill="#8C7A68" stroke="#3D2B1F" stroke-width="2"/>
        <circle cx="12" cy="15.5" r="1.6" fill="#2A1C12"/>
      </svg>`;
    },

    // Royal Hazard Crest
    hazard(worldKey = 'desert', size = 20) {
      const color = {
        desert: '#FBBF24', glacier: '#7DD3FC', volcano: '#FB923C', atlantis: '#5EEAD4', sky: '#C4B5FD', moonlight: '#F472B6',
        forest: '#4ADE80', clockwork: '#F59E0B', crystal: '#E879F9', cosmos: '#FDE047'
      }[worldKey] || '#FBBF24';
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3L26 24H2L14 3Z" fill="${color}" stroke="#5A1809" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M14 10V16.5" stroke="#5A1809" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="14" cy="20.5" r="1.7" fill="#5A1809"/>
      </svg>`;
    },

    // Royal Golden Trophy
    trophy(size = 34) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M11 8H29V18C29 23.2 25 27 20 27C15 27 11 23.2 11 18V8Z" fill="#FFC82C" stroke="#5C2B06" stroke-width="2.5"/>
        <path d="M11 11H6.5C6.5 16 8.2 19 11.5 19.5" stroke="#5C2B06" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M29 11H33.5C33.5 16 31.8 19 28.5 19.5" stroke="#5C2B06" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="17" y="27" width="6" height="5" fill="#E28B10" stroke="#5C2B06" stroke-width="2"/>
        <rect x="12" y="31.5" width="16" height="4.5" rx="2" fill="#F7B825" stroke="#5C2B06" stroke-width="2"/>
        <path d="M16 12H24L20 19Z" fill="#FFF7B3" opacity="0.55"/>
      </svg>`;
    },

    sound(on = true, size = 18) {
      if (on) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
    },

    close(size = 16) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`;
    },

    menu(size = 18) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="3.6" rx="1.8" fill="#FFF8E1" stroke="#4A2208" stroke-width="1.4"/>
        <rect x="3" y="10.2" width="18" height="3.6" rx="1.8" fill="#FFF8E1" stroke="#4A2208" stroke-width="1.4"/>
        <rect x="3" y="15.9" width="18" height="3.6" rx="1.8" fill="#FFF8E1" stroke="#4A2208" stroke-width="1.4"/>
      </svg>`;
    },

    // Daily Challenge Ribbon Calendar Medallion
    daily(size = 20) {
      const g = uid('dlG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF4A8"/>
            <stop offset="55%" stop-color="#F7B728"/>
            <stop offset="100%" stop-color="#C86D06"/>
          </linearGradient>
        </defs>
        <rect x="4" y="6" width="24" height="22" rx="5.5" fill="url(#${g})" stroke="#542606" stroke-width="2.4"/>
        <path d="M4 12.5H28" stroke="#542606" stroke-width="2.2"/>
        <path d="M10.5 3.5V8.5M21.5 3.5V8.5" stroke="#542606" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M16 15.2L17.8 18.8L21.8 19.3L18.9 22L19.6 25.8L16 24L12.4 25.8L13.1 22L10.2 19.3L14.2 18.8L16 15.2Z" fill="#FFFDF5" stroke="#542606" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`;
    },

    // Share / Send Score Card Icon
    share(size = 16) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3" fill="currentColor"/>
        <circle cx="6" cy="12" r="3" fill="currentColor"/>
        <circle cx="18" cy="19" r="3" fill="currentColor"/>
        <line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/>
        <line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>
      </svg>`;
    },

    // Royal Moves Shield Emblem (for Tutorial Card L11)
    movesShield(size = 34) {
      const g = uid('mvG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5EC0FF"/>
            <stop offset="55%" stop-color="#1E74E0"/>
            <stop offset="100%" stop-color="#10449E"/>
          </linearGradient>
        </defs>
        <path d="M18 3L31 8V18C31 25.4 25.2 30.8 18 33.5C10.8 30.8 5 25.4 5 18V8L18 3Z" fill="url(#${g})" stroke="#F4B92A" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M18 11V19L23 22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Royal Golden Hammer Tool Icon
    hammer(size = 20) {
      const g = uid('hmG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF5A8"/>
            <stop offset="50%" stop-color="#F7B728"/>
            <stop offset="100%" stop-color="#C66B08"/>
          </linearGradient>
        </defs>
        <path d="M14.5 14.5L6.5 22.5C5.6 23.4 5.6 24.8 6.5 25.7C7.4 26.6 8.8 26.6 9.7 25.7L17.7 17.7" fill="#9E5622" stroke="#451D05" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="13" y="4.5" width="13.5" height="9.2" rx="3" transform="rotate(45 19.7 9.1)" fill="url(#${g})" stroke="#451D05" stroke-width="2.3"/>
        <path d="M17.8 8.2L22.2 12.6" stroke="#FFFCE0" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
      </svg>`;
    },

    // Royal Board Shuffle Cyclone Arrows Icon
    shuffle(size = 20) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4.5 9.5H10C12.2 9.5 13.8 11 15 13.5C16.2 16 17.8 18.5 20.2 18.5H23" stroke="#FFFDF5" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M19.8 15.2L23.5 18.5L19.8 21.8" stroke="#FFFDF5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4.5 18.5H10C12.2 18.5 13.8 17 15 14.5C16.2 12 17.8 9.5 20.2 9.5H23" stroke="#FFE785" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M19.8 6.2L23.5 9.5L19.8 12.8" stroke="#FFE785" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Royal Streak / Combo Flame Crest Icon
    flame(size = 18) {
      const g = uid('flG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF59D"/>
            <stop offset="45%" stop-color="#FB923C"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
        </defs>
        <path d="M14.8 3.2C14.8 3.2 21.5 8.2 21.5 15.4C21.5 20.4 18.2 24.4 14 24.4C9.8 24.4 6.5 20.4 6.5 15.6C6.5 12.3 8.2 9.4 10 7.7C9.9 10 11 11.4 11.8 11.8C11.4 8.5 12.8 5.2 14.8 3.2Z" fill="url(#${g})" stroke="#541605" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M14 13.5C14 13.5 17 16 17 18.8C17 20.9 15.7 22.2 14 22.2C12.3 22.2 11 20.9 11 18.8C11 16.5 14 13.5 14 13.5Z" fill="#FFFBEB"/>
      </svg>`;
    },

    // Crossed Royal Duel Swords Icon
    swords(size = 18) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M6 5L19 18M17 20L21 16M19.5 18.5L22.5 21.5" stroke="#FFFDF5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22 5L9 18M11 20L7 16M8.5 18.5L5.5 21.5" stroke="#FFE785" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6 5L9.5 5.5L6.5 8.5Z" fill="#FFFDF5"/>
        <path d="M22 5L18.5 5.5L21.5 8.5Z" fill="#FFE785"/>
      </svg>`;
    },

    // Musical Note Toggle Icon (On / Off)
    music(on = true, size = 18) {
      if (on) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18V6l11-2v12"/>
          <circle cx="6.5" cy="18" r="2.8" fill="currentColor"/>
          <circle cx="17.5" cy="16" r="2.8" fill="currentColor"/>
        </svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 18V6l11-2v8"/>
        <circle cx="6.5" cy="18" r="2.8" fill="currentColor"/>
        <line x1="15" y1="14" x2="21" y2="20"/>
        <line x1="21" y1="14" x2="15" y2="20"/>
      </svg>`;
    },

    // Royal Palace Castle Icon (for Palaces Tab)
    castle(size = 18) {
      const g = uid('csG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF4B0"/>
            <stop offset="55%" stop-color="#F5B82E"/>
            <stop offset="100%" stop-color="#BA6506"/>
          </linearGradient>
        </defs>
        <path d="M5 27V13H9V16H12V9L16 5L20 9V16H23V13H27V27H5Z" fill="url(#${g})" stroke="#4D2105" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M13 27V21C13 19.3 14.3 18 16 18C17.7 18 19 19.3 19 21V27H13Z" fill="#5C2808"/>
        <path d="M16 5V2.5M16 2.5L20 4L16 5.5" stroke="#E11D38" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Handcrafted Royal Palace Monument Miniatures (fountain | arch | throne | tower | citadel)
    monument(kind = 'citadel', built = true, accent = '#F5B82E', size = 34) {
      const stroke = built ? '#4A2107' : '#6B5844';
      const fillMain = built ? accent : '#B8A68E';
      const fillGold = built ? '#FFE270' : '#CFC0AA';
      const fillDark = built ? '#5E2B0A' : '#85735F';
      if (kind === 'fountain') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 26H30L28 31H8L6 26Z" fill="${fillGold}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M10 19H26L24 25H12L10 19Z" fill="${fillMain}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M18 19V11M18 11C15 11 13 13 12 16M18 11C21 11 23 13 24 16" stroke="${built ? '#7DD3FC' : '#A89B8B'}" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="18" cy="8.5" r="2.2" fill="${built ? '#E0F2FE' : '#CFC0AA'}"/>
        </svg>`;
      }
      if (kind === 'arch') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 31V14C6 8.5 11.4 5 18 5C24.6 5 30 8.5 30 14V31H23V18C23 15.2 20.8 13 18 13C15.2 13 13 15.2 13 18V31H6Z" fill="${fillMain}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M18 5L20.5 9.5H15.5L18 5Z" fill="${fillGold}" stroke="${stroke}" stroke-width="1.6"/>
          <rect x="4.5" y="28" width="27" height="3.5" rx="1.5" fill="${fillGold}" stroke="${stroke}" stroke-width="1.8"/>
        </svg>`;
      }
      if (kind === 'throne') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M9 11L13 6L18 10L23 6L27 11V24H9V11Z" fill="${fillGold}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="12" y="13" width="12" height="9" rx="2.5" fill="${fillMain}" stroke="${stroke}" stroke-width="1.8"/>
          <rect x="7" y="22" width="22" height="5" rx="2" fill="${fillGold}" stroke="${stroke}" stroke-width="2.2"/>
          <path d="M10 27V31M26 27V31" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round"/>
        </svg>`;
      }
      if (kind === 'tower') {
        return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 4L26 14H10L18 4Z" fill="${fillMain}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="11.5" y="14" width="13" height="17" rx="1.5" fill="${fillGold}" stroke="${stroke}" stroke-width="2.2"/>
          <path d="M15.5 31V24.5C15.5 23.1 16.6 22 18 22C19.4 22 20.5 23.1 20.5 24.5V31H15.5Z" fill="${fillDark}"/>
          <circle cx="18" cy="18" r="2" fill="${fillMain}" stroke="${stroke}" stroke-width="1.4"/>
        </svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M5 31V15H10V18H13V10L18 5L23 10V18H26V15H31V31H5Z" fill="${fillGold}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M14.5 31V24C14.5 22 16 20.5 18 20.5C20 20.5 21.5 22 21.5 24V31H14.5Z" fill="${fillDark}"/>
        <circle cx="18" cy="13.5" r="2.4" fill="${fillMain}" stroke="${stroke}" stroke-width="1.6"/>
      </svg>`;
    },

    // Compact Open Book Icon (for 1-tap HUD shortcut)
    book(size = 18) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M3.5 7.5C6.5 5.8 11 6.2 14 8.2C17 6.2 21.5 5.8 24.5 7.5V21.5C21.5 19.8 17 20.2 14 22.2C11 20.2 6.5 19.8 3.5 21.5V7.5Z" fill="#FFF2C6" stroke="#4D2105" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M14 8.2V22.2" stroke="#9B5B20" stroke-width="2" stroke-linecap="round"/>
        <path d="M7 11.2H11M7 14.6H11M17 11.2H21M17 14.6H21" stroke="#B67230" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    },

    // Top Glowing Circular Spellbook Header Icons (Return, Check/Palace, Diamond/Explore, Gear/Sound)
    bookBack(size = 24) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M12.5 7.5L5.2 14L12.5 20.5V16.6C17.4 16.6 20.4 18 22.6 21C22.2 15.2 18.8 11.4 12.5 11.1V7.5Z" fill="#FFF078" stroke="#6E3B08" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`;
    },

    bookCheck(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4.5" y="4.5" width="19" height="19" rx="5.5" fill="#FFF078" stroke="#6E3B08" stroke-width="1.4"/>
        <path d="M9.2 14.2L12.6 17.6L19 10.6" stroke="#6E3B08" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    bookDiamond(active = false, size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="9.5" fill="${active ? '#7CF55C' : '#FFF078'}" stroke="#6E3B08" stroke-width="1.4"/>
        <path d="M14 8.2L19.4 14L14 19.8L8.6 14L14 8.2Z" fill="#6E3B08"/>
      </svg>`;
    },

    bookGear(soundOn = true, size = 24) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M11.6 3.8H16.4L17.2 6.7C18 7 18.7 7.4 19.3 7.9L22.2 7L24.6 11.2L22.4 13.2C22.5 13.7 22.5 14.3 22.4 14.8L24.6 16.8L22.2 21L19.3 20.1C18.7 20.6 18 21 17.2 21.3L16.4 24.2H11.6L10.8 21.3C10 21 9.3 20.6 8.7 20.1L5.8 21L3.4 16.8L5.6 14.8C5.5 14.3 5.5 13.7 5.6 13.2L3.4 11.2L5.8 7L8.7 7.9C9.3 7.4 10 7 10.8 6.7L11.6 3.8Z" fill="${soundOn ? '#FFF078' : '#D5BA8A'}" stroke="#6E3B08" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="14" cy="14" r="3.8" fill="#6E3B08"/>
        ${soundOn ? '' : '<line x1="6" y1="6" x2="22" y2="22" stroke="#991B1B" stroke-width="3" stroke-linecap="round"/>'}
      </svg>`;
    },

    bookBolt(size = 18) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.5 2L4.5 13.5H11.5L10.2 22L19.5 10.2H12.6L13.5 2Z" fill="#FFF8B8" stroke="#146308" stroke-width="1.3" stroke-linejoin="round"/>
      </svg>`;
    },

    // Hand-Drawn Vintage Sepia Ink Illustrations for the 6-Node Parchment Book Map!
    // Matches the warm hand-inked spellbook sketch look (unlocked = warm cream highlight + dark sepia ink; locked = faded tan ink).
    bookSketch(kind = 'crown', unlocked = true, size = 54) {
      const ink = unlocked ? '#6B3E1E' : '#B8875B';
      const fill = unlocked ? '#FFF3D1' : '#E7BC84';
      const shade = unlocked ? '#E4B77C' : '#D49E66';
      const sw = 1.65;

      const sketches = {
        // 1. Royal Crown & Scroll (Intro / Classic levels)
        crown: `
          <path d="M15 39L12 19L23 26L32 13L41 26L52 19L49 39C49 41.5 46.5 43 44 43H20C17.5 43 15 41.5 15 39Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M16 37H48V42H16V37Z" fill="${shade}" stroke="${ink}" stroke-width="${sw}"/>
          <path d="M32 23L36 29L32 34L28 29L32 23Z" fill="${shade}" stroke="${ink}" stroke-width="1.4"/>
          <circle cx="12" cy="17.5" r="2.3" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>
          <circle cx="32" cy="11.5" r="2.7" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>
          <circle cx="52" cy="17.5" r="2.3" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>
          <path d="M21 47C26 45.2 38 45.2 43 47" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>`,

        // 2. Desert Pyramid & Twin Feathers/Palms
        pyramid: `
          <path d="M10 44L29 14L48 44H10Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M29 14L48 44H34L29 14Z" fill="${shade}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M38 44L47 28L56 44H38Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M17 34H41M22 26H36" stroke="${ink}" stroke-width="1.1" opacity="0.65"/>
          <circle cx="46" cy="15" r="4.5" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>
          <path d="M46 8V6M53 15H55M51 10L52.5 8.5M41 10L39.5 8.5" stroke="${ink}" stroke-width="1.2" stroke-linecap="round"/>`,

        // 3. Sun Bomb / Explosive Medallion
        bomb: `
          <path d="M32 9L36 17L45 14L42 23L51 27L42 31L45 40L36 37L32 45L28 37L19 40L22 31L13 27L22 23L19 14L28 17L32 9Z" fill="${shade}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>
          <circle cx="32" cy="27" r="10.5" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>
          <circle cx="29" cy="24" r="3" fill="${shade}" opacity="0.7"/>
          <path d="M32 16.5C34 11 38 9 43 9.5" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M45 7L46.5 9.5L49 10L46.5 11.5L45 14L43.5 11.5L41 10L43.5 9.5L45 7Z" fill="${fill}" stroke="${ink}" stroke-width="1.1"/>`,

        // 4. King's Golden Scepter & Magic Horn
        scepter: `
          <path d="M16 46L37 25" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M16 46L37 25" stroke="${fill}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M42 10L45.5 17.5L53 21L45.5 24.5L42 32L38.5 24.5L31 21L38.5 17.5L42 10Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <circle cx="42" cy="21" r="3.4" fill="${shade}" stroke="${ink}" stroke-width="1.3"/>
          <path d="M22 18L23.5 21L26.5 22L23.5 23.5L22 26.5L20.5 23.5L17.5 22L20.5 21L22 18Z" fill="${fill}" stroke="${ink}" stroke-width="1.1"/>`,

        // 5. Royal Treasure Chest
        chest: `
          <path d="M13 24C13 18 19 15 32 15C45 15 51 18 51 24V42C51 44 49 45 47 45H17C15 45 13 44 13 42V24Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M13 28H51" stroke="${ink}" stroke-width="${sw}"/>
          <path d="M21 16V45M43 16V45" stroke="${ink}" stroke-width="1.6"/>
          <rect x="27.5" y="24.5" width="9" height="9" rx="2" fill="${shade}" stroke="${ink}" stroke-width="1.5"/>
          <circle cx="32" cy="29" r="1.8" fill="${ink}"/>
          <path d="M20 11L22 13M32 9V12M44 11L42 13" stroke="${ink}" stroke-width="1.3" stroke-linecap="round"/>`,

        // 6. Glacier Crystal Cluster (matches the Dazzling Crystal reference!)
        crystal: `
          <path d="M25 44L22 22L32 10L41 21L38 44H25Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M32 10L34 44M22 22L32 25L41 21" stroke="${ink}" stroke-width="1.2" opacity="0.8"/>
          <path d="M13 44L11 29L18 22L24 30L23 44H13Z" fill="${shade}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M40 44L41 27L49 21L53 31L49 44H40Z" fill="${shade}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M19 14L20.5 16.5L23 17.5L20.5 18.5L19 21L17.5 18.5L15 17.5L17.5 16.5L19 14Z" fill="${fill}" stroke="${ink}" stroke-width="1"/>`,

        // 7. Glacier Snowflake & Ice Spire
        glacier: `
          <path d="M32 10V46M16 19L48 37M48 19L16 37" stroke="${ink}" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M32 10L28 15M32 10L36 15M32 46L28 41M32 46L36 41" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M16 19L22 18M16 19L18 25M48 37L42 38M48 37L46 31" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M48 19L42 18M48 19L46 25M16 37L22 38M16 37L18 31" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>
          <polygon points="32,20 39,24 39,32 32,36 25,32 25,24" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`,

        // 8. Dragon Flame Shield (Volcano World)
        dragon: `
          <path d="M32 11L49 17V30C49 38.5 41.5 44.2 32 47C22.5 44.2 15 38.5 15 30V17L32 11Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M32 15L44 19.5V29.5C44 35.8 38.6 40.2 32 42.5C25.4 40.2 20 35.8 20 29.5V19.5L32 15Z" fill="${shade}" stroke="${ink}" stroke-width="1.2"/>
          <path d="M33 20C33 20 39 24.5 39 30.5C39 34.8 36 38 32 38C28 38 25 34.8 25 30.5C25 27.5 27 25 29 23.5C28.8 26 30 27.4 31 27.8C30.6 24.8 31.8 21.8 33 20Z" fill="${fill}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>`,

        // 9. Atlantis Pearl Shell & Trident
        shell: `
          <path d="M12 36C12 22 20 14 32 14C44 14 52 22 52 36L43 43H21L12 36Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M32 14V43M23 16L27 43M41 16L37 43M16 24L23 43M48 24L41 43" stroke="${ink}" stroke-width="1.2" opacity="0.75"/>
          <circle cx="32" cy="31" r="5" fill="${shade}" stroke="${ink}" stroke-width="1.5"/>
          <circle cx="30.5" cy="29.5" r="1.4" fill="${fill}"/>`,

        // 10. Sky Citadel Winged Tower
        tower: `
          <path d="M23 45V24H41V45H23Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M20 24L32 10L44 24H20Z" fill="${shade}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M28 45V35C28 32.8 29.8 31 32 31C34.2 31 36 32.8 36 35V45H28Z" fill="${shade}" stroke="${ink}" stroke-width="1.4"/>
          <path d="M23 30C16 29 12 25 10 21C15 21 19 23 23 26M41 30C48 29 52 25 54 21C49 21 45 23 41 26" fill="${fill}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>`,

        // 11. Moonlight Crescent & Brick Star (World 6)
        moon: `
          <path d="M38 13C28 13 21 20 21 29C21 38 28 45 38 45C42.5 45 46.5 43.2 49.5 40.4C46.8 41.2 44 41.2 41.2 40.2C34 37.8 30.2 30 32.6 22.8C33.8 19.2 36.4 16.2 39.8 14.5C39.2 13.5 38.6 13 38 13Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M44 17L46 21.5L51 23L46 24.8L44 29.5L42 24.8L37 23L42 21.5L44 17Z" fill="${shade}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>
          <rect x="13" y="34" width="14" height="9" rx="2" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>
          <rect x="15.5" y="31.5" width="3.5" height="2.5" rx="0.8" fill="${shade}" stroke="${ink}" stroke-width="1.2"/>
          <rect x="21" y="31.5" width="3.5" height="2.5" rx="0.8" fill="${shade}" stroke="${ink}" stroke-width="1.2"/>`,

        // 12. Rescue Crisis Crest (Royal Shield + Warning Crown for Save-the-King levels!)
        rescue: `
          <path d="M32 10L50 42H14L32 10Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M32 17L44 38.5H20L32 17Z" fill="${shade}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M32 23V31.5" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="32" cy="35.2" r="1.8" fill="${ink}"/>`,

        // 13. Emerald Forest Leaf & Lantern (World 7)
        leaf: `
          <path d="M16 44C16 24 27 12 48 11C47 32 36 45 16 44Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M16 44C26 34 36 24 47 12" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M27 33L25 24M35 25L33 18M27 33L36 33" stroke="${ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
          <circle cx="19" cy="18" r="3" fill="${shade}" stroke="${ink}" stroke-width="1.2"/>`,

        // 14. Clockwork Brass Gear (World 8)
        gear: `
          <path d="M28 10H36L37.5 15.5L43 13.5L47 19L42.5 23.5L48 27V33L42.5 35.5L46 41L41 45L36 41.5L35 47H29L28 41.5L23 45L18 41L21.5 35.5L16 33V27L21.5 23.5L17 19L21 13.5L26.5 15.5L28 10Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <circle cx="32" cy="29" r="7.5" fill="${shade}" stroke="${ink}" stroke-width="1.5"/>
          <path d="M32 24.5V29L35.5 31" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`,

        // 15. Portal & Geode Arch (World 9)
        geode: `
          <ellipse cx="32" cy="29" rx="18" ry="15" fill="${shade}" stroke="${ink}" stroke-width="${sw}"/>
          <ellipse cx="32" cy="29" rx="12" ry="9.5" fill="${fill}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>
          <path d="M32 21L35 27L41 29L35 31L32 37L29 31L23 29L29 27L32 21Z" fill="${shade}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`,

        // 16. Eternal Cosmos Armillary Ring (World 10)
        cosmos: `
          <circle cx="32" cy="28" r="14" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>
          <ellipse cx="32" cy="28" rx="22" ry="7.5" transform="rotate(-22 32 28)" fill="none" stroke="${ink}" stroke-width="1.8"/>
          <path d="M32 18L34.8 25.2L42 28L34.8 30.8L32 38L29.2 30.8L22 28L29.2 25.2L32 18Z" fill="${shade}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`
      };

      const body = sketches[kind] || sketches.crown;
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 56" fill="none" aria-hidden="true">${body}</svg>`;
    },

    // Chunky 3D Glossy Bottom Dock Prop Illustrations (Matching Reference Bottom Bar!)
    dockProp(kind = 'daily', size = 58) {
      const g1 = uid('dkA'), g2 = uid('dkB'), g3 = uid('dkC');
      if (kind === 'daily') {
        // 3D Royal Golden Sun-Clock / Crown Compass (Daily Challenge!)
        return `<svg width="${size}" height="${size}" viewBox="0 0 68 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFF5A8"/><stop offset="50%" stop-color="#F6B21E"/><stop offset="100%" stop-color="#B85605"/>
            </linearGradient>
            <radialGradient id="${g2}" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#FFFDF0"/><stop offset="55%" stop-color="#FCE09B"/><stop offset="100%" stop-color="#CF8E3E"/>
            </radialGradient>
            <linearGradient id="${g3}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FF5E9C"/><stop offset="100%" stop-color="#B80D58"/>
            </linearGradient>
          </defs>
          <ellipse cx="34" cy="58" rx="22" ry="4.5" fill="#2A041E" opacity="0.58"/>
          <path d="M24 11C24 7 28 5 34 5C40 5 44 7 44 11" stroke="url(#${g1})" stroke-width="5" stroke-linecap="round"/>
          <circle cx="34" cy="35" r="21" fill="url(#${g1})" stroke="#542105" stroke-width="2.6"/>
          <circle cx="34" cy="35" r="15.5" fill="url(#${g2})" stroke="#8C480D" stroke-width="2"/>
          <path d="M34 23.5L36.8 30.8L44.5 31.5L38.6 36.5L40.4 44L34 40L27.6 44L29.4 36.5L23.5 31.5L31.2 30.8L34 23.5Z" fill="url(#${g3})" stroke="#5E082D" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="26" cy="24" r="3" fill="#FFFFFF" opacity="0.72"/>
        </svg>`;
      }
      if (kind === 'palace') {
        // 3D Royal Leather Satchel / Golden Palace Chest Bag (Matches Gift Bag!)
        return `<svg width="${size}" height="${size}" viewBox="0 0 68 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#D4742C"/><stop offset="55%" stop-color="#8C3E14"/><stop offset="100%" stop-color="#521F08"/>
            </linearGradient>
            <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFF28A"/><stop offset="55%" stop-color="#F5AD1B"/><stop offset="100%" stop-color="#B55906"/>
            </linearGradient>
          </defs>
          <ellipse cx="34" cy="58" rx="23" ry="4.5" fill="#2A041E" opacity="0.58"/>
          <path d="M25 18V12C25 9.2 28.5 7.5 34 7.5C39.5 7.5 43 9.2 43 12V18" stroke="#6E3010" stroke-width="5.5" stroke-linecap="round"/>
          <rect x="12" y="19" width="44" height="36" rx="10" fill="url(#${g1})" stroke="#421606" stroke-width="2.6"/>
          <path d="M12 24C12 19 16 17 21 17H47C52 17 56 19 56 24V31C56 35 45 41 34 41C23 41 12 35 12 31V24Z" fill="#B5541E" stroke="#421606" stroke-width="2.4"/>
          <path d="M12 24C12 19 16 17 21 17H47C52 17 56 19 56 24V27H12V24Z" fill="#F29B4B" opacity="0.45"/>
          <rect x="27" y="31" width="14" height="14" rx="4" fill="url(#${g2})" stroke="#4A1E05" stroke-width="2.2"/>
          <circle cx="34" cy="36.8" r="2.2" fill="#4A1E05"/>
          <path d="M34 38.5V41.5" stroke="#4A1E05" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      }
      if (kind === 'duel') {
        // 3D Wax-Sealed Royal Challenge Scroll (Matches Scroll Prop!)
        return `<svg width="${size}" height="${size}" viewBox="0 0 68 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${g1}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFF7DC"/><stop offset="55%" stop-color="#F2D29A"/><stop offset="100%" stop-color="#C98E52"/>
            </linearGradient>
            <radialGradient id="${g2}" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#FF7888"/><stop offset="55%" stop-color="#E11D38"/><stop offset="100%" stop-color="#8A091E"/>
            </radialGradient>
          </defs>
          <ellipse cx="34" cy="58" rx="22" ry="4.5" fill="#2A041E" opacity="0.58"/>
          <path d="M16 15C16 11.5 19.5 9.5 24 9.5H48C51.5 9.5 54 12 54 15.5V44C54 47.5 51 50 47 50H23C19 50 16 47 16 43V15Z" fill="url(#${g1})" stroke="#54270B" stroke-width="2.5"/>
          <rect x="12" y="45" width="44" height="9" rx="4.5" fill="#D49A5E" stroke="#54270B" stroke-width="2.4"/>
          <path d="M23 19H46M23 26H46M23 33H37" stroke="#A66A36" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="38" cy="36" r="10.5" fill="url(#${g2})" stroke="#590617" stroke-width="2.2"/>
          <path d="M35 31.5L43 36L35 40.5V31.5Z" fill="#FFF7D6"/>
        </svg>`;
      }
      // 4. 'worlds' — 3D Royal Magic Potion & Hammer Basket (Matches Hint Shop Basket!)
      return `<svg width="${size}" height="${size}" viewBox="0 0 68 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E28B3C"/><stop offset="55%" stop-color="#9E4B16"/><stop offset="100%" stop-color="#5E2608"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#80F8FF"/><stop offset="55%" stop-color="#22C55E"/><stop offset="100%" stop-color="#0E7490"/>
          </linearGradient>
          <linearGradient id="${g3}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF28A"/><stop offset="100%" stop-color="#EA8A0C"/>
          </linearGradient>
        </defs>
        <ellipse cx="34" cy="58" rx="22" ry="4.5" fill="#2A041E" opacity="0.58"/>
        <path d="M18 33C18 19 25 11 34 11C43 11 50 19 50 33" stroke="#C97028" stroke-width="5.2" stroke-linecap="round"/>
        <circle cx="42" cy="29" r="10.5" fill="url(#${g2})" stroke="#0C4A5E" stroke-width="2.2"/>
        <rect x="44" y="14" width="6" height="8" rx="2" transform="rotate(24 44 14)" fill="#BAE6FD" stroke="#0C4A5E" stroke-width="2"/>
        <circle cx="26" cy="29" r="8.5" fill="url(#${g3})" stroke="#542205" stroke-width="2.2"/>
        <path d="M11 32H57L52 52C51 54.5 48.8 56 46 56H22C19.2 56 17 54.5 16 52L11 32Z" fill="url(#${g1})" stroke="#4A1B05" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="9" y="29" width="50" height="7" rx="3.5" fill="#F29E4C" stroke="#4A1B05" stroke-width="2.4"/>
        <path d="M24 36V55M34 36V55M44 36V55" stroke="#5E2608" stroke-width="2" opacity="0.55"/>
      </svg>`;
    },

    // =========================================================================
    // 7 NEW 500-LEVEL MECHANIC OBJECTIVE & TUTORIAL ICONS (ZERO EMOJIS!)
    // =========================================================================
    chain(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="26" height="26" rx="7" fill="#475569" stroke="#1E293B" stroke-width="2.4"/>
        <path d="M7 7L27 27M27 7L7 27" stroke="#CBD5E1" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M7 7L27 27M27 7L7 27" stroke="#334155" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/>
        <circle cx="17" cy="17" r="4.8" fill="#F5B82E" stroke="#451A03" stroke-width="1.9"/>
        <circle cx="17" cy="17" r="1.7" fill="#451A03"/>
      </svg>`;
    },

    vine(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="26" height="26" rx="7" fill="#15803D" stroke="#052E16" stroke-width="2.4"/>
        <path d="M9 24C9 15 15 9 25 9C25 19 19 25 9 24Z" fill="#4ADE80" stroke="#064E3B" stroke-width="2" stroke-linejoin="round"/>
        <path d="M9 24L24 10" stroke="#065F46" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="12" cy="12" r="2.6" fill="#BEF264" stroke="#064E3B" stroke-width="1.4"/>
        <circle cx="22.5" cy="22.5" r="2.3" fill="#BEF264" stroke="#064E3B" stroke-width="1.4"/>
      </svg>`;
    },

    chameleon(size = 26) {
      const g = uid('chmG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FDE047"/><stop offset="35%" stop-color="#F43F5E"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#38BDF8"/>
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="26" height="26" rx="7" fill="url(#${g})" stroke="#3B0764" stroke-width="2.4"/>
        <path d="M11.5 14A6 6 0 0 1 22 12.5M22.5 20A6 6 0 0 1 12 21.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M22.5 9.5L23 13.5L19 13.2M11.5 24.5L11 20.5L15 20.8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    countdown(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <circle cx="17" cy="18" r="11.5" fill="#DC2626" stroke="#450A0A" stroke-width="2.4"/>
        <circle cx="17" cy="18" r="8" fill="#FEF2F2" stroke="#991B1B" stroke-width="1.6"/>
        <path d="M13 4.5H21M17 4.5V7" stroke="#F5B82E" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M17 13V18.5L21 20.5" stroke="#B91C1C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    portal(size = 26) {
      const g = uid('ptG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#A855F7"/><stop offset="100%" stop-color="#EC4899"/>
          </linearGradient>
        </defs>
        <circle cx="17" cy="17" r="12" fill="#1E1B4B" stroke="url(#${g})" stroke-width="3.2"/>
        <circle cx="17" cy="17" r="6.8" fill="none" stroke="#67E8F9" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="17" cy="17" r="2.8" fill="#FFFDF5"/>
      </svg>`;
    },

    relic(size = 26) {
      const g = uid('rlG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF7B2"/><stop offset="50%" stop-color="#F5B82E"/><stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
        </defs>
        <rect x="4" y="3.5" width="26" height="22" rx="6.5" fill="url(#${g})" stroke="#542105" stroke-width="2.3"/>
        <path d="M10 18L9 10L13.5 13L17 8L20.5 13L25 10L24 18H10Z" fill="#FFFBE0" stroke="#78350F" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M17 24.5V31M13 28L17 31.5L21 28" stroke="#FFE066" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Royal Quest Scroll Icon (for Quests Tab & Header!)
    questScroll(size = 24) {
      const g1 = uid('qsP'), g2 = uid('qsG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFDF2"/>
            <stop offset="60%" stop-color="#F6E0A8"/>
            <stop offset="100%" stop-color="#D4A15A"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF08A"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>
        <rect x="7" y="6" width="22" height="24" rx="4.5" fill="url(#${g1})" stroke="#4D2106" stroke-width="2.4"/>
        <rect x="4.5" y="4.5" width="27" height="5.5" rx="2.7" fill="url(#${g2})" stroke="#4D2106" stroke-width="2.1"/>
        <rect x="4.5" y="26" width="27" height="5.5" rx="2.7" fill="url(#${g2})" stroke="#4D2106" stroke-width="2.1"/>
        <path d="M11.5 15H22.5M11.5 19.5H19.5" stroke="#8C4B16" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="24" cy="21" r="4.6" fill="#E11D38" stroke="#540814" stroke-width="1.8"/>
        <path d="M22.2 21L23.5 22.3L26 19.6" stroke="#FFFBEB" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Animated Royal Reward Chest (closed | ready | opened with golden star burst!)
    royalChest(opened = false, size = 50) {
      const gW = uid('rcW'), gG = uid('rcG'), gR = uid('rcR');
      if (opened) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 64 58" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${gW}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#B85D22"/><stop offset="100%" stop-color="#5E280A"/>
            </linearGradient>
            <linearGradient id="${gG}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFF7B3"/><stop offset="50%" stop-color="#F5B82E"/><stop offset="100%" stop-color="#B55D06"/>
            </linearGradient>
            <radialGradient id="${gR}" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#FEF08A"/><stop offset="100%" stop-color="rgba(250,204,21,0)"/>
            </radialGradient>
          </defs>
          <circle cx="32" cy="26" r="24" fill="url(#${gR})"/>
          <path d="M12 22L16 10C18 7 24 6 32 6C40 6 46 7 48 10L52 22H12Z" fill="#7D3B14" stroke="#3D1705" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M18 26L22 18L28 24L32 14L36 24L42 18L46 26H18Z" fill="url(#${gG})" stroke="#6B3204" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="10" y="26" width="44" height="24" rx="6" fill="url(#${gW})" stroke="#3D1705" stroke-width="2.6"/>
          <rect x="17" y="26" width="6" height="24" fill="url(#${gG})" stroke="#3D1705" stroke-width="1.8"/>
          <rect x="41" y="26" width="6" height="24" fill="url(#${gG})" stroke="#3D1705" stroke-width="1.8"/>
          <rect x="27" y="29" width="10" height="10" rx="2.8" fill="url(#${gG})" stroke="#3D1705" stroke-width="2"/>
          <circle cx="32" cy="34" r="2.6" fill="#E11D38"/>
          <path d="M32 4L33.8 8.2L38 10L33.8 11.8L32 16L30.2 11.8L26 10L30.2 8.2L32 4Z" fill="#FFFDF0"/>
        </svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 58" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gW}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C96A2A"/><stop offset="55%" stop-color="#8C4116"/><stop offset="100%" stop-color="#542208"/>
          </linearGradient>
          <linearGradient id="${gG}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF5A8"/><stop offset="50%" stop-color="#F5B82E"/><stop offset="100%" stop-color="#B85C06"/>
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="53" rx="23" ry="3.8" fill="rgba(42,16,5,0.34)"/>
        <path d="M10 25C10 16 17 12 32 12C47 12 54 16 54 25V44C54 47.5 51.2 50 47.5 50H16.5C12.8 50 10 47.5 10 44V25Z" fill="url(#${gW})" stroke="#3D1705" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M10 28.5H54" stroke="#3D1705" stroke-width="2.8"/>
        <rect x="17" y="13.5" width="6" height="36" fill="url(#${gG})" stroke="#3D1705" stroke-width="1.8"/>
        <rect x="41" y="13.5" width="6" height="36" fill="url(#${gG})" stroke="#3D1705" stroke-width="1.8"/>
        <rect x="26" y="23.5" width="12" height="12" rx="3.2" fill="url(#${gG})" stroke="#3D1705" stroke-width="2.2"/>
        <path d="M32 26.5L35 29.5L32 32.8L29 29.5L32 26.5Z" fill="#E11D38" stroke="#4D0A14" stroke-width="1.2"/>
        <path d="M16 18C21 15.5 27 14.8 32 14.8" stroke="#FFF6C8" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      </svg>`;
    },

    // AAA 4-Winged Royal Golden Seeker / Propeller Icon
    seeker(size = 26) {
      const g = uid('skG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF7B3"/><stop offset="50%" stop-color="#F5B82E"/><stop offset="100%" stop-color="#B85C06"/>
          </linearGradient>
        </defs>
        <ellipse cx="18" cy="8.2" rx="4.2" ry="6.2" fill="url(#${g})" stroke="#4D2105" stroke-width="2"/>
        <ellipse cx="18" cy="27.8" rx="4.2" ry="6.2" fill="url(#${g})" stroke="#4D2105" stroke-width="2"/>
        <ellipse cx="8.2" cy="18" rx="6.2" ry="4.2" fill="url(#${g})" stroke="#4D2105" stroke-width="2"/>
        <ellipse cx="27.8" cy="18" rx="6.2" ry="4.2" fill="url(#${g})" stroke="#4D2105" stroke-width="2"/>
        <circle cx="18" cy="18" r="5.6" fill="#E11D38" stroke="#4D2105" stroke-width="2.1"/>
        <circle cx="16.4" cy="16.4" r="1.8" fill="#FFD6DC"/>
      </svg>`;
    },

    // Fierce Sculpted Kingdom Boss Crest Emblem (10 World Variants!)
    bossCrest(worldId = 1, size = 30) {
      const g = uid('bsG');
      const cols = {
        1: ['#FDE047', '#B45309'], 2: ['#7DD3FC', '#1D4ED8'], 3: ['#FB923C', '#991B1B'],
        4: ['#5EEAD4', '#0F766E'], 5: ['#FDE68A', '#3B82F6'], 6: ['#F472B6', '#6D28D9'],
        7: ['#4ADE80', '#166534'], 8: ['#FBBF24', '#78350F'], 9: ['#E879F9', '#581C87'],
        10: ['#FEF08A', '#312E81']
      }[worldId] || ['#FB923C', '#991B1B'];
      return `<svg width="${size}" height="${size}" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${cols[0]}"/><stop offset="100%" stop-color="${cols[1]}"/>
          </linearGradient>
        </defs>
        <path d="M7 10L13 15L19 5L25 15L31 10L33 23C33 29.5 26.8 34 19 35C11.2 34 5 29.5 5 23L7 10Z" fill="url(#${g})" stroke="#2B0906" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M11.5 20L16.5 22.5L13 24.5Z" fill="#FFFDF0" stroke="#2B0906" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M26.5 20L21.5 22.5L25 24.5Z" fill="#FFFDF0" stroke="#2B0906" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M14.5 28.5H23.5" stroke="#2B0906" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    },

    // Royal Fox Wardrobe Cloak & Crown Icon
    wardrobe(size = 24) {
      const g1 = uid('wdR'), g2 = uid('wdG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F43F5E"/><stop offset="100%" stop-color="#881337"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF2A6"/><stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>
        <path d="M11 14L6 29C9 31.2 13.5 32 18 32C22.5 32 27 31.2 30 29L25 14H11Z" fill="url(#${g1})" stroke="#4A101D" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M10 14C12 17.5 15 18.5 18 18.5C21 18.5 24 17.5 26 14C24.5 11.5 21.5 11 18 11C14.5 11 11.5 11.5 10 14Z" fill="#FFFDF5" stroke="#4A101D" stroke-width="2"/>
        <circle cx="18" cy="18.2" r="2.6" fill="url(#${g2})" stroke="#4A101D" stroke-width="1.5"/>
        <path d="M13 10L12 5.5L15.8 7.8L18 4L20.2 7.8L24 5.5L23 10H13Z" fill="url(#${g2})" stroke="#542205" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
    },

    // Endless Royal Marathon Golden Infinity Crest Icon
    marathon(size = 22) {
      const g = uid('mrG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF7B3"/><stop offset="50%" stop-color="#F5B82E"/><stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
        </defs>
        <path d="M10.2 6.2C6.4 6.2 3.8 8.8 3.8 12C3.8 15.2 6.4 17.8 10.2 17.8C13.8 17.8 16.2 14.4 18 12C19.8 9.6 22.2 6.2 25.8 6.2C29.6 6.2 32.2 8.8 32.2 12C32.2 15.2 29.6 17.8 25.8 17.8C22.2 17.8 19.8 14.4 18 12C16.2 9.6 13.8 6.2 10.2 6.2Z" stroke="#4D1A04" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M10.2 6.2C6.4 6.2 3.8 8.8 3.8 12C3.8 15.2 6.4 17.8 10.2 17.8C13.8 17.8 16.2 14.4 18 12C19.8 9.6 22.2 6.2 25.8 6.2C29.6 6.2 32.2 8.8 32.2 12C32.2 15.2 29.6 17.8 25.8 17.8C22.2 17.8 19.8 14.4 18 12C16.2 9.6 13.8 6.2 10.2 6.2Z" stroke="url(#${g})" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    // Embossed Burnished Gold Royal Coin with Beveled Crown Crest
    coin(size = 20) {
      const g1 = uid('cnO'), g2 = uid('cnI');
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF5B8"/><stop offset="48%" stop-color="#F6B828"/><stop offset="100%" stop-color="#B86008"/>
          </linearGradient>
          <linearGradient id="${g2}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE270"/><stop offset="100%" stop-color="#D47B0A"/>
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="13.5" fill="url(#${g1})" stroke="#4D2105" stroke-width="2.4"/>
        <circle cx="16" cy="16" r="9.6" fill="url(#${g2})" stroke="#8C4606" stroke-width="1.4"/>
        <path d="M10.5 19.5L9.5 13L13.2 15.4L16 11.2L18.8 15.4L22.5 13L21.5 19.5H10.5Z" fill="#FFF8D0" stroke="#5C2806" stroke-width="1.3" stroke-linejoin="round"/>
        <ellipse cx="12.5" cy="9.5" rx="3.4" ry="1.4" transform="rotate(-24 12.5 9.5)" fill="#FFFFFF" opacity="0.58"/>
      </svg>`;
    },

    // Sculpted 7-Day Royal Gift Box / Login Calendar Crest
    calendarGift(size = 24) {
      const gR = uid('cgR'), gG = uid('cgG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gR}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F85469"/><stop offset="100%" stop-color="#A8132B"/>
          </linearGradient>
          <linearGradient id="${gG}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF5B3"/><stop offset="55%" stop-color="#F6B828"/><stop offset="100%" stop-color="#C66D06"/>
          </linearGradient>
        </defs>
        <rect x="6" y="15" width="24" height="16" rx="3.6" fill="url(#${gR})" stroke="#4A0D18" stroke-width="2.2"/>
        <rect x="4.5" y="11" width="27" height="6.2" rx="2.4" fill="url(#${gR})" stroke="#4A0D18" stroke-width="2.2"/>
        <rect x="15.2" y="11" width="5.6" height="20" fill="url(#${gG})" stroke="#4A0D18" stroke-width="1.6"/>
        <path d="M18 11C14.5 11 10.5 9 11 6.2C11.5 3.6 15.6 4.8 18 8.8C20.4 4.8 24.5 3.6 25 6.2C25.5 9 21.5 11 18 11Z" fill="url(#${gG})" stroke="#4A0D18" stroke-width="2" stroke-linejoin="round"/>
      </svg>`;
    },

    // Heraldic Weekly Royal League Tier Shield (bronze | silver | gold | diamond | cosmos)
    leagueShield(tier = 'gold', size = 26) {
      const g = uid('lgS'), gRim = uid('lgR');
      const pal = {
        bronze:  { hi: '#F4B684', mid: '#C26D32', low: '#6B3012', rim: '#FBD5A8', gem: '#F97316' },
        silver:  { hi: '#F1F5F9', mid: '#94A3B8', low: '#475569', rim: '#FFFFFF', gem: '#38BDF8' },
        gold:    { hi: '#FFF3A8', mid: '#F5B82E', low: '#A85C06', rim: '#FFF8D0', gem: '#E11D38' },
        diamond: { hi: '#E0F7FF', mid: '#38BDF8', low: '#1D4ED8', rim: '#BAE6FD', gem: '#F472B6' },
        cosmos:  { hi: '#F5D0FE', mid: '#9333EA', low: '#312E81', rim: '#FDE047', gem: '#FDE047' }
      }[tier] || { hi: '#FFF3A8', mid: '#F5B82E', low: '#A85C06', rim: '#FFF8D0', gem: '#E11D38' };
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 38" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${pal.hi}"/><stop offset="52%" stop-color="${pal.mid}"/><stop offset="100%" stop-color="${pal.low}"/>
          </linearGradient>
          <linearGradient id="${gRim}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${pal.rim}"/><stop offset="100%" stop-color="${pal.low}"/>
          </linearGradient>
        </defs>
        <path d="M18 3L31 7.8V18.2C31 26.2 25.2 31.8 18 35C10.8 31.8 5 26.2 5 18.2V7.8L18 3Z" fill="url(#${g})" stroke="#2C1306" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M18 6.4L27.8 10V18.2C27.8 24.4 23.4 28.9 18 31.5C12.6 28.9 8.2 24.4 8.2 18.2V10L18 6.4Z" stroke="url(#${gRim})" stroke-width="1.7" opacity="0.88"/>
        <path d="M18 11.5L20.4 16.4L25.8 17.2L21.9 21L22.8 26.3L18 23.8L13.2 26.3L14.1 21L10.2 17.2L15.6 16.4L18 11.5Z" fill="${pal.gem}" stroke="#3B1306" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M18 13.8L19.4 17.2L18 18.2L16.6 17.2Z" fill="#FFFFFF" opacity="0.72"/>
      </svg>`;
    },

    // Handcrafted Royal Gloved Pointing Hand (For Interactive First-3-Levels Onboarding!)
    handPointer(size = 44) {
      const g = uid('hpG');
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 52" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFDF8"/><stop offset="65%" stop-color="#F6E9D2"/><stop offset="100%" stop-color="#DFC49A"/>
          </linearGradient>
        </defs>
        <path d="M18.5 7C18.5 4.2 20.6 2.5 22.8 2.5C25 2.5 27.1 4.2 27.1 7V20.5H29.4C31.5 20.5 33.2 22 33.5 23.8H35.5C37.5 23.8 39.2 25.3 39.5 27.2H40.4C42.4 27.2 44 28.8 44 30.8V36.4C44 43.2 38.4 48.5 31.2 48.5H23.2C18.6 48.5 14.8 46.1 12.2 42.2L6.8 33.8C5.4 31.6 6 28.6 8.2 27.2C10.2 25.9 13 26.6 14.4 28.6L18.5 33.6V7Z" fill="url(#${g})" stroke="#3E1E08" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M27.1 20.5V28.5M33.5 23.8V30.5M39.5 27.2V32.5" stroke="#8C6239" stroke-width="2.1" stroke-linecap="round"/>
        <rect x="17" y="42.5" width="21" height="5.5" rx="2.7" fill="#F5B82E" stroke="#3E1E08" stroke-width="2.2"/>
        <circle cx="22.8" cy="7.5" r="2.2" fill="#FFFFFF" opacity="0.8"/>
      </svg>`;
    }
  };
})();
