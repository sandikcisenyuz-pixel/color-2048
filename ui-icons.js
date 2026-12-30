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
        nebula: { hi: '#F5D0FE', mid: '#7E22CE', crack: '#2E1065', gem: '#67E8F9' }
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

    // World-Themed Bomb / Booster Objective Icon (W1-W6!)
    booster(size = 26, worldId = 1) {
      if (worldId === 2) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M17 2.5L20 9.5L27.5 6.5L24.5 14L31.5 17L24.5 20L27.5 27.5L20 24.5L17 31.5L14 24.5L6.5 27.5L9.5 20L2.5 17L9.5 14L6.5 6.5L14 9.5L17 2.5Z" fill="#BAE6FD" stroke="#0C4A6E" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="7.5" fill="#0284C7" stroke="#E0F2FE" stroke-width="1.8"/>
          <circle cx="17" cy="17" r="3.2" fill="#FFFFFF"/>
        </svg>`;
      }
      if (worldId === 3) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M17 3L20.5 9.5L27.5 6.5L24.5 13.5L31 17L24.5 20.5L27.5 27.5L20.5 24.5L17 31L13.5 24.5L6.5 27.5L9.5 20.5L3 17L9.5 13.5L6.5 6.5L13.5 9.5L17 3Z" fill="#F97316" stroke="#450A0A" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="7.5" fill="#291210" stroke="#FDBA74" stroke-width="1.8"/>
          <circle cx="17" cy="17" r="3.4" fill="#FEF08A"/>
        </svg>`;
      }
      if (worldId === 4) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M17 2.5L20 10H14L17 2.5ZM17 31.5L14 24H20L17 31.5ZM2.5 17L10 14V20L2.5 17ZM31.5 17L24 20V14L31.5 17Z" fill="#F5B82E" stroke="#451A03" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="8.2" fill="#0E7490" stroke="#5EEAD4" stroke-width="2"/>
          <circle cx="17" cy="17" r="3.5" fill="#CCFBF1"/>
        </svg>`;
      }
      if (worldId === 5) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M17 2.5L19.8 10.2L27.5 6.5L23.8 14.2L31.5 17L23.8 19.8L27.5 27.5L19.8 23.8L17 31.5L14.2 23.8L6.5 27.5L10.2 19.8L2.5 17L10.2 14.2L6.5 6.5L14.2 10.2L17 2.5Z" fill="#FDE047" stroke="#4C1D95" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="7.2" fill="#6D28D9" stroke="#FEF08A" stroke-width="1.8"/>
          <circle cx="17" cy="17" r="3.2" fill="#FFFBEB"/>
        </svg>`;
      }
      if (worldId === 6) {
        return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M17 2.5L20 9.5L27.5 6.5L24.5 14L31.5 17L24.5 20L27.5 27.5L20 24.5L17 31.5L14 24.5L6.5 27.5L9.5 20L2.5 17L9.5 14L6.5 6.5L14 9.5L17 2.5Z" fill="#67E8F9" stroke="#831843" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="17" cy="17" r="7.5" fill="#312E81" stroke="#F472B6" stroke-width="2"/>
          <circle cx="17" cy="17" r="3.4" fill="#FDE047"/>
        </svg>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="26" height="26" rx="7.5" fill="#3D2014" stroke="#F5B82E" stroke-width="2.4"/>
        <path d="M17 7.5L19.6 13.4L26 14.2L21.2 18.6L22.5 25L17 21.8L11.5 25L12.8 18.6L8 14.2L14.4 13.4L17 7.5Z" fill="#FF9F1C" stroke="#FFF4B0" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="17" cy="17" r="3.4" fill="#FFFBE0"/>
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
        desert: '#FBBF24', glacier: '#7DD3FC', volcano: '#FB923C', atlantis: '#5EEAD4', sky: '#C4B5FD', moonlight: '#F472B6'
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
    }
  };
})();
