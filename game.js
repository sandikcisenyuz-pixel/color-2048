// ============================================================================
// BLOCK ROLL — 500-LEVEL 10-KINGDOM 3D PUZZLE ENGINE
// Native iOS Capacitor Bridge (Taptic Engine, StatusBar, Splash, Lifecycle),
// 10-World Material Foley SFX, Shaped Boards & Gold x2 Tiles, Gold Economy,
// Daily Calendar, Weekly Royal League & Interactive Guided Onboarding!
// ============================================================================

(() => {
  const WORLDS = window.KRAL_WORLDS;
  const LEVELS = window.KRAL_LEVELS;
  const ICONS = window.KRAL_ICONS;

  const SIZE = 4;
  const MIN_CLEAR = 2;
  const MAX_CLEAR = 4;
  const SPAWN_PER_MOVE = 1;
  const KING_CHARGE_MAX = 10;
  const PROGRESS_KEY = 'kral_kup_50_progress_v1';

  const CUBE_SIDE = 1.0;
  const HALF_S = 0.5;
  const CUBE_BEVEL = 0.178;
  const CELL_GAP = 0.17;
  const PITCH = CUBE_SIDE + CELL_GAP;
  const BOARD_SPAN = SIZE * CUBE_SIDE + (SIZE - 1) * CELL_GAP + 0.52;
  const BOARD_THICKNESS = 0.34;
  const BASE_CAM = [0, 8.15, 6.20];
  const CAM_TARGET = [0, 0.24, 0.12];

  const CLEAR_NOTES = [329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5, 1174.66];
  const GAME_PUBLIC_URL = 'https://sandikcisenyuz-pixel.github.io/color-2048/';

  // ---- DOM References ----
  const sceneEl = document.getElementById('worldScene');
  const ambientCanvas = document.getElementById('ambientCanvas');
  const stageWrap = document.getElementById('stageWrap');
  let canvas = document.getElementById('glCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const globalFxCanvas = document.getElementById('globalFxCanvas');

  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const menuToggleIconEl = document.getElementById('menuToggleIcon');
  const menuLevelPillEl = document.getElementById('menuLevelPill');
  const menuRescuePipEl = document.getElementById('menuRescuePip');
  const hudBookBtn = document.getElementById('hudBookBtn');
  const hudBookIconEl = document.getElementById('hudBookIcon');
  const hudBookPipEl = document.getElementById('hudBookPip');
  const miniObjectivesEl = document.getElementById('miniObjectives');
  const movesCrestEl = document.getElementById('movesCrest');
  const movesCrestLabelEl = document.getElementById('movesCrestLabel');
  const movesLeftNumEl = document.getElementById('movesLeftNum');
  const royalMenuPanel = document.getElementById('royalMenuPanel');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const menuDailyBtn = document.getElementById('menuDailyBtn');
  const menuDailyIconEl = document.getElementById('menuDailyIcon');
  const menuPalaceBtn = document.getElementById('menuPalaceBtn');
  const menuPalaceIconEl = document.getElementById('menuPalaceIcon');
  const menuPalacePipEl = document.getElementById('menuPalacePip');
  const menuQuestsBtn = document.getElementById('menuQuestsBtn');
  const menuQuestsIconEl = document.getElementById('menuQuestsIcon');
  const menuQuestsPipEl = document.getElementById('menuQuestsPip');
  const menuWardrobeBtn = document.getElementById('menuWardrobeBtn');
  const menuWardrobeIconEl = document.getElementById('menuWardrobeIcon');
  const menuEndlessBtn = document.getElementById('menuEndlessBtn');
  const menuEndlessIconEl = document.getElementById('menuEndlessIcon');
  const menuCalendarBtn = document.getElementById('menuCalendarBtn');
  const menuCalendarIconEl = document.getElementById('menuCalendarIcon');
  const menuCalendarPipEl = document.getElementById('menuCalendarPip');
  const menuLeagueBtn = document.getElementById('menuLeagueBtn');
  const menuLeagueIconEl = document.getElementById('menuLeagueIcon');
  const menuLobbyBtn = document.getElementById('menuLobbyBtn');
  const menuStreakPlaqueEl = document.getElementById('menuStreakPlaque');
  const menuStreakIconEl = document.getElementById('menuStreakIcon');
  const menuStreakTitleEl = document.getElementById('menuStreakTitle');
  const menuStreakSubEl = document.getElementById('menuStreakSub');

  const duelBannerEl = document.getElementById('duelBanner');
  const duelBannerIconEl = document.getElementById('duelBannerIcon');
  const duelBannerTextEl = document.getElementById('duelBannerText');
  const duelExitBtn = document.getElementById('duelExitBtn');

  // Interactive Kingdom Boss Battle Plaque DOM
  const bossBarWrap = document.getElementById('bossBarWrap');
  const bossCrestSlot = document.getElementById('bossCrestSlot');
  const bossNameEl = document.getElementById('bossNameEl');
  const bossHpTextEl = document.getElementById('bossHpText');
  const bossHpFillEl = document.getElementById('bossHpFill');
  const bossAtkBadgeEl = document.getElementById('bossAtkBadge');
  const bossAtkNumEl = document.getElementById('bossAtkNum');

  const mapBtn = document.getElementById('mapBtn');
  const crestCrownSlot = document.getElementById('crestCrownSlot');
  const levelBadgeEl = document.getElementById('levelBadge');
  const worldNameEl = document.getElementById('worldNameEl');
  const soundBtn = document.getElementById('soundBtn');
  const undoBtn = document.getElementById('undoBtn');
  const resetBtn = document.getElementById('resetBtn');

  const objectivesBarEl = document.getElementById('objectivesBar');
  const rescueBarWrap = document.getElementById('rescueBarWrap');
  const rescueEmblemEl = document.getElementById('rescueEmblem');
  const rescueLabelEl = document.getElementById('rescueLabel');
  const rescueFillEl = document.getElementById('rescueFill');

  const nextQueueEl = document.getElementById('nextQueueEl');
  const hudUndoBtn = document.getElementById('hudUndoBtn');
  const clearMeterEl = document.getElementById('clearMeterEl');
  const scepterOrbBtn = document.getElementById('scepterOrbBtn');
  const scepterRingProgEl = document.getElementById('scepterRingProg');
  const scepterLiquidFillEl = document.getElementById('scepterLiquidFill');
  const scepterOrbIconEl = document.getElementById('scepterOrbIcon');
  const scepterPctLabelEl = document.getElementById('scepterPctLabel');
  const kingReadyRibbonEl = document.getElementById('kingReadyRibbon');

  const hammerBtn = document.getElementById('hammerBtn');
  const hammerIconEl = document.getElementById('hammerIcon');
  const hammerCountEl = document.getElementById('hammerCount');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const shuffleIconEl = document.getElementById('shuffleIcon');
  const shuffleCountEl = document.getElementById('shuffleCount');

  const comboFlameBadgeEl = document.getElementById('comboFlameBadge');
  const comboFlameIconEl = document.getElementById('comboFlameIcon');
  const comboFlameTextEl = document.getElementById('comboFlameText');

  const overlayEl = document.getElementById('overlay');
  const overlayRibbonEl = document.getElementById('overlayRibbon');
  const overlayBadgeEl = document.getElementById('overlayBadge');
  const overlayStarsEl = document.getElementById('overlayStars');
  const overlayStreakPillEl = document.getElementById('overlayStreakPill');
  const overlaySubtitleEl = document.getElementById('overlaySubtitle');
  const overlayContinueBtn = document.getElementById('overlayContinueBtn');
  const overlayHallBtn = document.getElementById('overlayHallBtn');
  const overlayShareBtn = document.getElementById('overlayShareBtn');
  const overlayPrimaryBtn = document.getElementById('overlayPrimaryBtn');
  const overlaySecondaryBtn = document.getElementById('overlaySecondaryBtn');

  const tutorialOverlayEl = document.getElementById('tutorialOverlay');
  const tutorialRibbonEl = document.getElementById('tutorialRibbon');
  const tutorialIconEl = document.getElementById('tutorialIcon');
  const tutorialTitleEl = document.getElementById('tutorialTitle');
  const tutorialBodyEl = document.getElementById('tutorialBody');
  const tutorialOkBtn = document.getElementById('tutorialOkBtn');

  const kingPanelEl = document.getElementById('kingPanel');
  const kingTrailLayerEl = document.getElementById('kingTrailLayer');
  const foxCallBadgeEl = document.getElementById('foxCallBadge');
  const foxCallImgEl = document.getElementById('foxCallImg');
  const kingSpeechWrapEl = document.getElementById('kingSpeechWrap');
  const foxDiscoveryBtn = document.getElementById('foxDiscoveryBtn');
  const kingBtn = document.getElementById('kingBtn');
  const kingLeanEl = document.getElementById('kingLean');
  const kingFacingEl = document.getElementById('kingFacing');
  const kingRigEl = document.getElementById('kingRig');
  const kingBubbleEl = document.getElementById('kingBubble');
  const kingFxLayerEl = document.getElementById('kingFxLayer');
  const kingSpriteEls = {
    idle: document.getElementById('kingImgIdle'),
    cheer: document.getElementById('kingImgCheer'),
    panic: document.getElementById('kingImgPanic'),
    gameover: document.getElementById('kingImgOver')
  };

  // Illuminated Royal Spellbook / Map Modal DOM
  const mapModalEl = document.getElementById('mapModal');
  const atlasStarIconEl = document.getElementById('atlasStarIcon');
  const mapCloseBtn = document.getElementById('mapCloseBtn');
  const mapContentEl = document.getElementById('mapContent');
  const mapStarsTotalEl = document.getElementById('mapStarsTotal');
  const bookPowerBannerBtn = document.getElementById('bookPowerBanner');
  const bookPowerSubEl = document.getElementById('bookPowerSub');
  const exploreToggleBtn = document.getElementById('exploreToggleBtn');
  const bookExploreIconEl = document.getElementById('bookExploreIcon');
  const bookExplorePipEl = document.getElementById('bookExplorePip');
  const bookSoundBtn = document.getElementById('bookSoundBtn');
  const bookWorldPickerEl = document.getElementById('bookWorldPicker');
  const bookPrevBtn = document.getElementById('bookPrevBtn');
  const bookNextBtn = document.getElementById('bookNextBtn');
  const bookChapterLabelEl = document.getElementById('bookChapterLabel');
  const bookPagePillEl = document.getElementById('bookPagePill');
  const bookSliderPopEl = document.getElementById('bookSliderPop');
  const bookSliderLabelEl = document.getElementById('bookSliderLabel');
  const bookPageRangeEl = document.getElementById('bookPageRange');
  const bookToolsCountEl = document.getElementById('bookToolsCount');

  // Royal Match 9:16 Painterly CGI Home Lobby + Pre-Level Mission Briefing DOM
  const homeLobbyEl = document.getElementById('homeLobby');
  const throneHallViewportEl = document.getElementById('throneHallViewport');
  const hallSceneBoxEl = document.getElementById('hallSceneBox');
  const hallLayerEls = {
    carpet:     document.getElementById('hallLayerCarpet'),
    palms:      document.getElementById('hallLayerPalms'),
    banners:    document.getElementById('hallLayerBanners'),
    candelabra: document.getElementById('hallLayerCandelabra'),
    canopy:     document.getElementById('hallLayerCanopy'),
    throne:     document.getElementById('hallLayerThrone'),
    armrests:   document.getElementById('hallLayerArmrests'),
    chandelier: document.getElementById('hallLayerChandelier'),
    chest:      document.getElementById('hallLayerChest')
  };
  const hallCandleFlamesEl = document.getElementById('hallCandleFlames');
  const lobbyFoxAnchorEl = document.getElementById('lobbyFoxAnchor');
  const lobbyKingImgEl = document.getElementById('lobbyKingImg');
  const lobbyKingFxEl = document.getElementById('lobbyKingFx');
  const hallChandHitEl = document.getElementById('hallChandHit');
  const hallPinChandEl = document.getElementById('hallPinChand');
  const hallPinWardrobeEl = document.getElementById('hallPinWardrobe');
  const hallPinChestEl = document.getElementById('hallPinChest');
  const hallPinChestIconEl = document.getElementById('hallPinChestIcon');
  const hallChestPipEl = document.getElementById('hallChestPip');
  const hallBuildPinEl = document.getElementById('hallBuildPin');
  const hallBuildPinIconEl = document.getElementById('hallBuildPinIcon');
  const hallBuildPinTextEl = document.getElementById('hallBuildPinText');
  const hallBuildFxEl = document.getElementById('hallBuildFx');
  const throneHallModalEl = document.getElementById('throneHallModal');
  const throneHallCloseBtn = document.getElementById('throneHallCloseBtn');
  const throneHallRibbonEl = document.getElementById('throneHallRibbon');
  const hallModalCountEl = document.getElementById('hallModalCount');
  const hallOpenKingdomsBtn = document.getElementById('hallOpenKingdomsBtn');
  const hallModalFillEl = document.getElementById('hallModalFill');
  const hallModalBonusSummaryEl = document.getElementById('hallModalBonusSummary');
  const throneHallListEl = document.getElementById('throneHallList');
  const lobbyRankChipBtn = document.getElementById('lobbyRankChip');
  const lobbyStarIconEl = document.getElementById('lobbyStarIcon');
  const lobbyStarsNumEl = document.getElementById('lobbyStarsNum');
  const lobbyCoinChipBtn = document.getElementById('lobbyCoinChip');
  const lobbyCoinIconEl = document.getElementById('lobbyCoinIcon');
  const lobbyCoinsNumEl = document.getElementById('lobbyCoinsNum');
  const lobbyCalendarBtn = document.getElementById('lobbyCalendarBtn');
  const lobbyCalendarIconEl = document.getElementById('lobbyCalendarIcon');
  const lobbyCalendarPipEl = document.getElementById('lobbyCalendarPip');
  const lobbyLeagueBtn = document.getElementById('lobbyLeagueBtn');
  const lobbyLeagueIconEl = document.getElementById('lobbyLeagueIcon');
  const lobbyLeagueRankTagEl = document.getElementById('lobbyLeagueRankTag');
  const lobbyLeaguePipEl = document.getElementById('lobbyLeaguePip');
  const lobbyStreakChipEl = document.getElementById('lobbyStreakChip');

  // 7-Day Daily Login Calendar, Weekly Royal League & First-3-Levels Hand Coach DOM
  const calendarModalEl = document.getElementById('calendarModal');
  const calendarCloseBtn = document.getElementById('calendarCloseBtn');
  const calendarSubEl = document.getElementById('calendarSub');
  const calendarGridEl = document.getElementById('calendarGrid');
  const calendarClaimBtn = document.getElementById('calendarClaimBtn');

  const leagueModalEl = document.getElementById('leagueModal');
  const leagueCloseBtn = document.getElementById('leagueCloseBtn');
  const leagueRibbonEl = document.getElementById('leagueRibbon');
  const leagueTierIconEl = document.getElementById('leagueTierIcon');
  const leagueTierTitleEl = document.getElementById('leagueTierTitle');
  const leagueCountdownEl = document.getElementById('leagueCountdown');
  const leaguePrizeLineEl = document.getElementById('leaguePrizeLine');
  const leagueMyRankNumEl = document.getElementById('leagueMyRankNum');
  const leagueRewardBannerEl = document.getElementById('leagueRewardBanner');
  const leagueRewardTextEl = document.getElementById('leagueRewardText');
  const leagueClaimBtn = document.getElementById('leagueClaimBtn');
  const leagueBoardEl = document.getElementById('leagueBoard');

  const coachLayerEl = document.getElementById('coachLayer');
  const coachBannerEl = document.getElementById('coachBanner');
  const coachPulseEl = document.getElementById('coachPulse');
  const coachSwipeTrackEl = document.getElementById('coachSwipeTrack');
  const coachHandEl = document.getElementById('coachHand');
  const lobbyFlameIconEl = document.getElementById('lobbyFlameIcon');
  const lobbyStreakNumEl = document.getElementById('lobbyStreakNum');
  const lobbyHammerIconEl = document.getElementById('lobbyHammerIcon');
  const lobbyToolsNumEl = document.getElementById('lobbyToolsNum');
  const lobbySoundBtn = document.getElementById('lobbySoundBtn');
  const lobbyKingBubbleEl = document.getElementById('lobbyKingBubble');
  const swipeHintCueEl = document.getElementById('swipeHintCue');
  const lobbyWardrobeIconEl = document.getElementById('lobbyWardrobeIcon');
  const lobbyPlayDiffTagEl = document.getElementById('lobbyPlayDiffTag');
  const lobbyPlayBtn = document.getElementById('lobbyPlayBtn');
  const lobbyPlayLabelEl = document.getElementById('lobbyPlayLabel');
  const lobbyStreakGiftHintEl = document.getElementById('lobbyStreakGiftHint');
  const lobbyNavBookBtn = document.getElementById('lobbyNavBook');
  const lobbyNavBookIconEl = document.getElementById('lobbyNavBookIcon');
  const lobbyNavBookPipEl = document.getElementById('lobbyNavBookPip');
  const lobbyBookSubTagEl = document.getElementById('lobbyBookSubTag');
  const lobbyNavPalaceBtn = document.getElementById('lobbyNavPalace');
  const lobbyNavPalaceIconEl = document.getElementById('lobbyNavPalaceIcon');
  const lobbyNavPalacePipEl = document.getElementById('lobbyNavPalacePip');
  const lobbyHallCountTagEl = document.getElementById('lobbyHallCountTag');
  const lobbyTabWardrobeBtn = document.getElementById('lobbyTabWardrobe');
  const lobbyTabWardrobeIconEl = document.getElementById('lobbyTabWardrobeIcon');
  const lobbyTabDailyBtn = document.getElementById('lobbyTabDaily');
  const lobbyTabDailyIconEl = document.getElementById('lobbyTabDailyIcon');
  const lobbyTabHomeBtn = document.getElementById('lobbyTabHome');
  const lobbyTabHomeIconEl = document.getElementById('lobbyTabHomeIcon');
  const lobbyTabQuestsBtn = document.getElementById('lobbyTabQuests');
  const lobbyTabQuestsIconEl = document.getElementById('lobbyTabQuestsIcon');
  const lobbyTabQuestsPipEl = document.getElementById('lobbyTabQuestsPip');

  // Royal Quests & Reward Chest Modal DOM
  const questsModalEl = document.getElementById('questsModal');
  const questsCloseBtn = document.getElementById('questsCloseBtn');
  const questsWaveRibbonEl = document.getElementById('questsWaveRibbon');
  const questsChestBoxEl = document.getElementById('questsChestBox');
  const questsChestIconEl = document.getElementById('questsChestIcon');
  const questsChestTitleEl = document.getElementById('questsChestTitle');
  const questsChestSubEl = document.getElementById('questsChestSub');
  const questsChestFillEl = document.getElementById('questsChestFill');
  const questsChestBtnEl = document.getElementById('questsChestBtn');
  const questsListEl = document.getElementById('questsList');

  // Royal Collection Studio Modal DOM (Fox Skins + 3D Board Frames + Celebration VFX!)
  const wardrobeModalEl = document.getElementById('wardrobeModal');
  const wardrobeCloseBtn = document.getElementById('wardrobeCloseBtn');
  const wardrobeTabsEl = document.getElementById('wardrobeTabs');
  const wardrobeCoinIconEl = document.getElementById('wardrobeCoinIcon');
  const wardrobeCoinsNumEl = document.getElementById('wardrobeCoinsNum');
  const wardrobePreviewImgEl = document.getElementById('wardrobePreviewImg');
  const wardrobePreviewCustomEl = document.getElementById('wardrobePreviewCustom');
  const wardrobePreviewNameEl = document.getElementById('wardrobePreviewName');
  const wardrobePreviewDescEl = document.getElementById('wardrobePreviewDesc');
  const wardrobePerkPillEl = document.getElementById('wardrobePerkPill');
  const wardrobeGridEl = document.getElementById('wardrobeGrid');

  const preLevelOverlayEl = document.getElementById('preLevelOverlay');
  const preLevelCloseBtn = document.getElementById('preLevelCloseBtn');
  const preLevelRibbonEl = document.getElementById('preLevelRibbon');
  const preLevelTitleEl = document.getElementById('preLevelTitle');
  const preLevelWorldSubEl = document.getElementById('preLevelWorldSub');
  const preLevelStarsEl = document.getElementById('preLevelStars');
  const preLevelGoalsEl = document.getElementById('preLevelGoals');
  const preLevelStreakGiftEl = document.getElementById('preLevelStreakGift');
  const preLevelTipEl = document.getElementById('preLevelTip');
  const preLevelStartBtn = document.getElementById('preLevelStartBtn');
  const atlasDailyBtn = document.getElementById('atlasDailyBtn');
  const atlasDailyIconEl = document.getElementById('atlasDailyIcon');
  const atlasDailyTagEl = document.getElementById('atlasDailyTag');
  const dockPalaceBtn = document.getElementById('dockPalaceBtn');
  const dockPalaceIconEl = document.getElementById('dockPalaceIcon');
  const dockDuelBtn = document.getElementById('dockDuelBtn');
  const dockDuelIconEl = document.getElementById('dockDuelIcon');
  const dockWorldsBtn = document.getElementById('dockWorldsBtn');
  const dockWorldsIconEl = document.getElementById('dockWorldsIcon');
  const atlasTabMapBtn = document.getElementById('atlasTabMap');
  const atlasTabPalaceBtn = document.getElementById('atlasTabPalace');
  const atlasTabPalaceIconEl = document.getElementById('atlasTabPalaceIcon');
  const palaceTabPipEl = document.getElementById('palaceTabPip');
  const atlasMapPaneEl = document.getElementById('atlasMapPane');
  const atlasPalacePaneEl = document.getElementById('atlasPalacePane');
  const palaceRankCrownEl = document.getElementById('palaceRankCrown');
  const palaceRankTitleEl = document.getElementById('palaceRankTitle');
  const palaceCountPillEl = document.getElementById('palaceCountPill');
  const palaceContentEl = document.getElementById('palaceContent');

  // ---- Persistent Campaign Progress ----
  let progress = {
    currentLevel: 1,
    maxUnlocked: 1,
    stars: {},          // { "1": 3, "2": 2, ... }
    sound: true,
    exploreAll: false,
    seenTutorials: {},  // { "1": true, "3": true, ... }
    dailyBest: {},      // { "YYYY-MM-DD": { moves: 15, stars: 3 } }
    winStreak: 0,
    tools: { hammer: 2, shuffle: 2 },
    rewardedLevels: {},
    builtMonuments: {}, // { "w1_1": true, ... }
    quests: null,       // { wave: 1, items: [...], chestClaimed: false, bonusStars: 0 }
    foxSkin: 'royal',   // 'royal' | 'glacier' | 'volcano' | 'cosmos'
    endlessBest: 0,
    endlessBestWorld: 1,
    mapTreasuresClaimed: {},
    throneHall: {},     // { throne: true, carpet: true, ... }
    chandelierWins: 0,
    chandelierReady: false,
    coins: 250,         // Royal Gold Coin currency (+5 Moves Continue, Rewards & Economy!)
    haptics: true,
    calendar: { streak: 0, lastClaimKey: '' },
    league: { weekKey: '', tier: 0, trophies: 0, pendingReward: null },
    onboarding: { swipe: false, booster: false, scepter: false },
    boardTheme: 'world',
    ownedBoards: { world: true },
    fxTheme: 'classic',
    ownedFx: { classic: true }
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d && typeof d === 'object') {
        if (d.currentLevel >= 1 && d.currentLevel <= LEVELS.length) progress.currentLevel = d.currentLevel;
        if (d.maxUnlocked >= 1 && d.maxUnlocked <= LEVELS.length) progress.maxUnlocked = d.maxUnlocked;
        if (d.stars && typeof d.stars === 'object') progress.stars = d.stars;
        if (typeof d.sound === 'boolean') progress.sound = d.sound;
        if (typeof d.haptics === 'boolean') progress.haptics = d.haptics;
        if (typeof d.exploreAll === 'boolean') progress.exploreAll = d.exploreAll;
        if (d.seenTutorials && typeof d.seenTutorials === 'object') progress.seenTutorials = d.seenTutorials;
        if (d.dailyBest && typeof d.dailyBest === 'object') progress.dailyBest = d.dailyBest;
        if (typeof d.winStreak === 'number' && d.winStreak >= 0) progress.winStreak = Math.min(99, Math.floor(d.winStreak));
        if (d.tools && typeof d.tools === 'object') {
          if (typeof d.tools.hammer === 'number') progress.tools.hammer = Math.max(0, Math.min(9, Math.floor(d.tools.hammer)));
          if (typeof d.tools.shuffle === 'number') progress.tools.shuffle = Math.max(0, Math.min(9, Math.floor(d.tools.shuffle)));
        }
        if (d.rewardedLevels && typeof d.rewardedLevels === 'object') progress.rewardedLevels = d.rewardedLevels;
        if (d.builtMonuments && typeof d.builtMonuments === 'object') progress.builtMonuments = d.builtMonuments;
        if (d.quests && typeof d.quests === 'object' && Array.isArray(d.quests.items) && d.quests.items.length === 3) {
          progress.quests = d.quests;
        }
        if (typeof d.foxSkin === 'string' && ['royal', 'glacier', 'volcano', 'cosmos'].includes(d.foxSkin)) {
          progress.foxSkin = d.foxSkin;
        }
        if (typeof d.endlessBest === 'number' && d.endlessBest >= 0) {
          progress.endlessBest = Math.floor(d.endlessBest);
        }
        if (typeof d.endlessBestWorld === 'number' && d.endlessBestWorld >= 1) {
          progress.endlessBestWorld = Math.floor(d.endlessBestWorld);
        }
        if (d.mapTreasuresClaimed && typeof d.mapTreasuresClaimed === 'object') {
          progress.mapTreasuresClaimed = d.mapTreasuresClaimed;
        }
        if (d.throneHall && typeof d.throneHall === 'object') {
          progress.throneHall = d.throneHall;
        }
        if (typeof d.chandelierWins === 'number' && d.chandelierWins >= 0) {
          progress.chandelierWins = Math.min(99, Math.floor(d.chandelierWins));
        }
        if (typeof d.chandelierReady === 'boolean') {
          progress.chandelierReady = d.chandelierReady;
        }
        if (typeof d.coins === 'number' && d.coins >= 0) {
          progress.coins = Math.min(999999, Math.floor(d.coins));
        }
        if (d.calendar && typeof d.calendar === 'object') {
          progress.calendar = {
            streak: Math.max(0, Math.min(7, Math.floor(Number(d.calendar.streak) || 0))),
            lastClaimKey: typeof d.calendar.lastClaimKey === 'string' ? d.calendar.lastClaimKey : ''
          };
        }
        if (d.league && typeof d.league === 'object') {
          progress.league = {
            weekKey: typeof d.league.weekKey === 'string' ? d.league.weekKey : '',
            tier: Math.max(0, Math.min(4, Math.floor(Number(d.league.tier) || 0))),
            trophies: Math.max(0, Math.floor(Number(d.league.trophies) || 0)),
            pendingReward: d.league.pendingReward || null
          };
        }
        if (d.onboarding && typeof d.onboarding === 'object') {
          progress.onboarding = {
            swipe: Boolean(d.onboarding.swipe),
            booster: Boolean(d.onboarding.booster),
            scepter: Boolean(d.onboarding.scepter)
          };
        }
        if (typeof d.boardTheme === 'string') progress.boardTheme = d.boardTheme;
        if (d.ownedBoards && typeof d.ownedBoards === 'object') {
          progress.ownedBoards = { world: true, ...d.ownedBoards };
        }
        if (typeof d.fxTheme === 'string') progress.fxTheme = d.fxTheme;
        if (d.ownedFx && typeof d.ownedFx === 'object') {
          progress.ownedFx = { classic: true, ...d.ownedFx };
        }
      }
    } catch (_) {}
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  // ---- Active Level State ----
  let levelDef = LEVELS[0];
  let worldDef = WORLDS[0];
  let grid = [];
  let nextQueue = [];
  let objProgress = [];    // parallel array to levelDef.objectives
  let movesUsed = 0;
  let kingCharge = 0;
  let kingChargeColors = [];
  let kingReady = false;
  let rescueDanger = 0;
  let levelStatus = 'playing'; // 'playing' | 'celebrating' | 'won' | 'lost'
  let history = [];
  let nextTileId = 1;
  const levelFailStreaks = {}; // Invisible dynamic mercy/pity tracker per level
  let isDailyMode = false;
  let dailyMeta = null;
  let duelTarget = null;       // { mode: 'D'|'L', seed, levelId?, dateKey?, displayDate?, targetMoves, targetStars }
  let dailyRngState = 1;
  let runTools = { hammer: 1, shuffle: 1 }; // Equal tools for Daily & Friend Duel runs
  let hammerMode = false;
  let comboStreak = 0;
  let lostStreakBackup = 0;
  let failCountedOnLoss = false;
  let runMaxMoves = null;
  let runContinueCount = 0;
  let lastCoinsEarned = 0;
  let lastRewardNotice = '';
  let boardLockHintShown = false;
  let bossState = null;        // { active, worldId, name, curse, hp, maxHp, atkEvery, atkLeft }
  let isEndlessMode = false;
  let endlessScore = 0;
  let endlessWorldStep = 1;
  let endlessNextWorldAt = 1500;
  let endlessNewBestRun = false;
  let feverTurnsLeft = 0;      // Ateş Modu (Fever Time x2!) active turns remaining

  function isSeededRun() {
    return isDailyMode || Boolean(duelTarget);
  }

  function getActiveTools() {
    return (isSeededRun() || isEndlessMode) ? runTools : progress.tools;
  }

  function nextSeededRand() {
    let t = (dailyRngState = (dailyRngState + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function rand() {
    return isSeededRun() ? nextSeededRand() : Math.random();
  }

  // ---- Native iOS Capacitor Bridge (Apple Taptic Engine + Lifecycle + StatusBar) ----
  const capPlugins = (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.Plugins)
    ? window.Capacitor.Plugins
    : null;
  const capHaptics = capPlugins && capPlugins.Haptics ? capPlugins.Haptics : null;
  let lastHapticAt = 0;

  function initCapacitorNative() {
    if (!capPlugins) return;
    try {
      if (capPlugins.StatusBar) {
        if (capPlugins.StatusBar.setStyle) capPlugins.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
        if (capPlugins.StatusBar.setOverlaysWebView) capPlugins.StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
      }
      if (capPlugins.SplashScreen && capPlugins.SplashScreen.hide) {
        setTimeout(() => { capPlugins.SplashScreen.hide({ fadeOutDuration: 260 }).catch(() => {}); }, 220);
      }
      if (capPlugins.App && capPlugins.App.addListener) {
        capPlugins.App.addListener('appStateChange', ({ isActive }) => {
          if (!isActive) {
            if (ambient && ambient.setPaused) ambient.setPaused(true);
            if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
          } else if (typeof syncActiveLoops === 'function') {
            syncActiveLoops();
          }
        });
      }
    } catch (_) {}
  }

  function haptic(pattern, kind = null) {
    if (progress.haptics === false) return;
    const now = performance.now();
    if (!kind && now - lastHapticAt < 28) return;
    lastHapticAt = now;
    try {
      if (capHaptics) {
        if (kind === 'success') {
          capHaptics.notification({ type: 'SUCCESS' }).catch(() => {});
          return;
        }
        if (kind === 'warning') {
          capHaptics.notification({ type: 'WARNING' }).catch(() => {});
          return;
        }
        if (kind === 'error') {
          capHaptics.notification({ type: 'ERROR' }).catch(() => {});
          return;
        }
        if (kind === 'select') {
          capHaptics.selectionChanged().catch(() => {});
          return;
        }
        if (Array.isArray(pattern)) {
          if (pattern.length >= 4) {
            capHaptics.notification({ type: 'SUCCESS' }).catch(() => {});
          } else if (pattern[0] >= 22) {
            capHaptics.impact({ style: 'HEAVY' }).catch(() => {});
          } else {
            capHaptics.impact({ style: 'MEDIUM' }).catch(() => {});
          }
          return;
        }
        const ms = Number(pattern) || 10;
        if (ms <= 8) capHaptics.impact({ style: 'LIGHT' }).catch(() => {});
        else if (ms <= 18) capHaptics.impact({ style: 'MEDIUM' }).catch(() => {});
        else capHaptics.impact({ style: 'HEAVY' }).catch(() => {});
        return;
      }
      if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } catch (_) {}
  }

  function rgbToRgba(rgb, alpha = 0.88) {
    if (!rgb) return `rgba(250, 204, 21, ${alpha})`;
    return `rgba(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}, ${alpha})`;
  }

  // Animation Queues
  let rollAnims = [];
  let squashAnims = [];
  let pendingClears = [];
  let vanishAnims = [];
  let spawnAnims = [];
  let hopAnims = [];
  let shardAnims = [];
  let ringAnims = [];
  let beamAnims = [];
  let delayedActions = [];
  let pendingPostMoveCheck = false;
  let queuedScepterCast = false;

  // Camera Tilt, Shake, Intro Swoop, Zoom-Punch, Micro Hit-Stop & 3D Blast Preview
  let tiltX = 0, tiltZ = 0, targetTiltX = 0, targetTiltZ = 0;
  let shakeAmp = 0, shakeX = 0, shakeY = 0;
  let camIntroStart = 0;
  const CAM_INTRO_DUR = 420;
  let camPunchPos = 0, camPunchVel = 0;
  let hitStopRemain = 0;
  let previewBooster = null;
  let rafId = null;
  let lastFrameTs = 0;

  // Renderer, Cinematic Magic VFX & 10-World Ambient Engine Instances
  const renderer = window.createKralRenderer(
    stageWrap,
    () => canvas,
    (nextCanvas) => { canvas = nextCanvas; },
    { SIZE, CUBE_SIDE, HALF_S, CUBE_BEVEL, PITCH, BOARD_SPAN, BOARD_THICKNESS, BASE_CAM, CAM_TARGET }
  );
  const vfx = window.createKralVFX(fxCanvas, stageWrap, renderer.projectWorldPoint, globalFxCanvas, sceneEl);
  const ambient = window.createKralAmbient ? window.createKralAmbient(ambientCanvas) : { setWorld() {} };

  // ---- Helpers ----
  function getWorld(worldId) {
    return WORLDS.find((w) => w.id === worldId) || WORLDS[0];
  }

  function getColorDef(colorId) {
    const pal = worldDef.palette;
    return pal.colors[colorId] || pal.colors[1];
  }

  function getAllowedColors() {
    if (levelDef.colors && levelDef.colors.length) return levelDef.colors;
    const arr = [];
    for (let i = 1; i <= (levelDef.colorCount || 5); i++) arr.push(i);
    return arr;
  }

  function cellXZ(r, c) {
    return {
      x: (c - (SIZE - 1) / 2) * PITCH,
      z: (r - (SIZE - 1) / 2) * PITCH
    };
  }

  let holeSet = new Set();
  let goldTileSet = new Set();
  let lastGold2xToastAt = 0;

  function isHole(r, c) {
    return holeSet.has(`${r},${c}`);
  }

  function isGoldTile(r, c) {
    return goldTileSet.has(`${r},${c}`);
  }

  function isTileAnchored(tile) {
    if (!tile) return false;
    return tile.kind === 'hole' || tile.kind === 'pillar' || tile.kind === 'chest' || tile.kind === 'vine' || (tile.kind === 'gem' && (tile.shell > 0 || tile.chained));
  }

  function isBooster(tile) {
    return tile && (tile.kind === 'bomb' || tile.kind === 'beam_h' || tile.kind === 'beam_v' || tile.kind === 'joker' || tile.kind === 'seeker');
  }

  function resolveBoosterCombo(k1, k2) {
    const pair = [k1, k2].sort().join('+');
    if (pair === 'bomb+bomb') return 'mega_5x5';
    if (pair === 'joker+joker') return 'mega_prism';
    if (pair === 'bomb+joker') return 'joker_bomb';
    if (pair === 'beam_h+joker' || pair === 'beam_v+joker') return 'joker_beam';
    if (pair === 'joker+seeker') return 'joker_seeker';
    if (pair === 'beam_h+bomb' || pair === 'beam_v+bomb') return 'mega_3x3_cross';
    if (pair === 'bomb+seeker') return 'seeker_bomb';
    if (pair === 'beam_h+seeker' || pair === 'beam_v+seeker') return 'seeker_beam';
    if (pair === 'seeker+seeker') return 'seeker_swarm';
    return 'mega_cross';
  }

  function pickSeekerTarget(excludeSet = null) {
    let best = null;
    let bestScore = -1;
    const neededColors = new Set();
    if (levelDef && levelDef.objectives) {
      levelDef.objectives.forEach((obj, idx) => {
        if (obj.type === 'color' && (objProgress[idx] || 0) < obj.count) neededColors.add(obj.color);
      });
    }
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (excludeSet && excludeSet.has(`${r},${c}`)) continue;
        const t = grid[r][c];
        if (!t || t.kind === 'hole' || t.kind === 'pillar' || t.kind === 'relic') continue;
        let score = 10;
        if (t.countdown > 0) score = 120 - t.countdown * 5;
        else if (t.kind === 'chest') score = 95;
        else if (t.kind === 'vine') score = 88;
        else if (t.kind === 'gem' && (t.chained || t.shell > 0)) score = 78 + (t.shell || 0) * 4;
        else if (t.kind === 'gem' && neededColors.has(t.color)) score = 58;
        else if (t.kind === 'gem') score = 28;
        else if (isBooster(t)) score = 44;
        if (score > bestScore) {
          bestScore = score;
          best = { r, c, tile: t };
        }
      }
    }
    return best;
  }

  function cloneGridState() {
    return grid.map((row) => row.map((t) => (t ? { ...t } : null)));
  }

  function triggerShake(strength) {
    shakeAmp = Math.max(shakeAmp, strength);
    ensureLoop();
  }

  function triggerHitStop(ms = 44) {
    hitStopRemain = Math.max(hitStopRemain, Math.min(0.065, ms / 1000));
    ensureLoop();
  }

  function triggerCamPunch(strength = 0.048) {
    camPunchVel = Math.max(camPunchVel, strength * 11.5);
    camPunchPos = Math.max(camPunchPos, strength * 0.35);
    ensureLoop();
  }

  function triggerCamIntro() {
    camIntroStart = performance.now();
    ensureLoop();
  }

  function computeBlastPreview(pb) {
    if (!pb || levelStatus !== 'playing' || hammerMode) return null;
    if (!grid[pb.r] || !grid[pb.r][pb.c]) return null;
    const t = grid[pb.r][pb.c];
    if (!isBooster(t)) return null;
    const cells = [];
    const addCell = (rr, cc) => {
      if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE || isHole(rr, cc)) return;
      const p = cellXZ(rr, cc);
      cells.push({ x: p.x, z: p.z, isOrigin: rr === pb.r && cc === pb.c });
    };
    if (t.kind === 'bomb') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) addCell(pb.r + dr, pb.c + dc);
      return { cells, theme: 'bomb' };
    }
    if (t.kind === 'beam_h') {
      for (let cc = 0; cc < SIZE; cc++) addCell(pb.r, cc);
      return { cells, theme: 'electric' };
    }
    if (t.kind === 'beam_v') {
      for (let rr = 0; rr < SIZE; rr++) addCell(rr, pb.c);
      return { cells, theme: 'electric' };
    }
    if (t.kind === 'seeker') {
      addCell(pb.r, pb.c);
      const ex = new Set([`${pb.r},${pb.c}`]);
      const tgt = pickSeekerTarget(ex);
      if (tgt) addCell(tgt.r, tgt.c);
      return { cells, theme: 'seeker' };
    }
    if (t.kind === 'joker') {
      const targetCol = pickTopObjectiveColorOnBoard();
      addCell(pb.r, pb.c);
      for (let rr = 0; rr < SIZE; rr++) {
        for (let cc = 0; cc < SIZE; cc++) {
          if (rr === pb.r && cc === pb.c) continue;
          const cell = grid[rr][cc];
          if (cell && cell.kind === 'gem' && cell.color === targetCol) addCell(rr, cc);
        }
      }
      return { cells, theme: 'prism' };
    }
    return null;
  }

  // ---- 10-World Rich Material-Specific WebAudio Foley Synthesizer ----
  const WORLD_AUDIO_PROFILES = {
    1:  { mat: 'sand',    rollWave: 'triangle', rollBase: 152, rollDrop: 0.56, rollFilter: 960,  noiseFreq: 2800, noiseVol: 0.028, clearA: 'triangle', clearB: 'sine',     pitch: 0.96, tail: 0.20, shimmer: 0,    overtone: 1.5,  crackFreq: 480 }, // Desert warm sandstone + sand hiss
    2:  { mat: 'ice',     rollWave: 'sine',     rollBase: 340, rollDrop: 0.86, rollFilter: 3600, noiseFreq: 4400, noiseVol: 0.024, clearA: 'sine',     clearB: 'sine',     pitch: 1.24, tail: 0.27, shimmer: 2.0,  overtone: 2.76, crackFreq: 1080 }, // Glacier crisp crystal ice chime
    3:  { mat: 'volcano', rollWave: 'sawtooth', rollBase: 108, rollDrop: 0.42, rollFilter: 480,  noiseFreq: 1650, noiseVol: 0.036, clearA: 'triangle', clearB: 'sawtooth', pitch: 0.80, tail: 0.22, shimmer: 0,    overtone: 1.5,  crackFreq: 295 }, // Volcano deep obsidian rumble + cinder
    4:  { mat: 'water',   rollWave: 'sine',     rollBase: 215, rollDrop: 1.32, rollFilter: 1900, noiseFreq: 2200, noiseVol: 0.018, clearA: 'sine',     clearB: 'triangle', pitch: 1.08, tail: 0.25, shimmer: 1.5,  overtone: 2.0,  crackFreq: 660 }, // Atlantis liquid droplet marimba
    5:  { mat: 'marble',  rollWave: 'sine',     rollBase: 300, rollDrop: 0.92, rollFilter: 3100, noiseFreq: 3400, noiseVol: 0.016, clearA: 'sine',     clearB: 'sine',     pitch: 1.30, tail: 0.28, shimmer: 2.0,  overtone: 1.5,  crackFreq: 880 }, // Sky Citadel marble clack + celestial bell
    6:  { mat: 'crystal', rollWave: 'triangle', rollBase: 255, rollDrop: 1.16, rollFilter: 2400, noiseFreq: 3600, noiseVol: 0.016, clearA: 'sine',     clearB: 'triangle', pitch: 1.16, tail: 0.20, shimmer: 1.5,  overtone: 2.0,  crackFreq: 740 }, // Moonlight celesta pop
    7:  { mat: 'wood',    rollWave: 'triangle', rollBase: 192, rollDrop: 0.66, rollFilter: 1380, noiseFreq: 2400, noiseVol: 0.022, clearA: 'triangle', clearB: 'sine',     pitch: 1.02, tail: 0.21, shimmer: 0,    overtone: 2.0,  crackFreq: 560 }, // Emerald Forest rosewood marimba knock
    8:  { mat: 'brass',   rollWave: 'square',   rollBase: 285, rollDrop: 0.74, rollFilter: 1850, noiseFreq: 3800, noiseVol: 0.026, clearA: 'triangle', clearB: 'square',   pitch: 1.10, tail: 0.17, shimmer: 0,    overtone: 1.42, crackFreq: 820 }, // Clockwork brass gear ratchet + ping
    9:  { mat: 'quartz',  rollWave: 'sine',     rollBase: 375, rollDrop: 0.90, rollFilter: 4000, noiseFreq: 4800, noiseVol: 0.020, clearA: 'sine',     clearB: 'sine',     pitch: 1.34, tail: 0.30, shimmer: 2.5,  overtone: 2.0,  crackFreq: 1180 }, // Crystal Cavern singing quartz
    10: { mat: 'cosmos',  rollWave: 'sine',     rollBase: 268, rollDrop: 1.08, rollFilter: 2900, noiseFreq: 3200, noiseVol: 0.018, clearA: 'sine',     clearB: 'triangle', pitch: 1.22, tail: 0.32, shimmer: 2.0,  overtone: 1.5,  crackFreq: 920 }  // Eternal Cosmos astral shimmer
  };

  let audioCtx = null;
  let noiseBufCache = null;
  function getAudio() {
    if (!progress.sound) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function getNoiseBuffer(ctx) {
    if (noiseBufCache && noiseBufCache.sampleRate === ctx.sampleRate) return noiseBufCache;
    const len = Math.floor(ctx.sampleRate * 0.35);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    noiseBufCache = buf;
    return buf;
  }

  function getWorldAudio() {
    return WORLD_AUDIO_PROFILES[(worldDef && worldDef.id) || 1] || WORLD_AUDIO_PROFILES[1];
  }

  function playFoleyBurst(ctx, now, freq, q, vol, dur) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freq, now);
    bp.Q.value = q;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(vol, now);
    ng.gain.exponentialRampToValueAtTime(0.0006, now + dur);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.01);
  }

  function playRollSound(count) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const wa = getWorldAudio();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(wa.rollFilter, now);
      filter.connect(ctx.destination);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wa.rollWave;
      const base = wa.rollBase + Math.min(count, 6) * 14;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(45, base * wa.rollDrop), now + 0.082);
      gain.gain.setValueAtTime(wa.rollWave === 'square' || wa.rollWave === 'sawtooth' ? 0.044 : 0.068, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.088);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 0.095);

      // Material-specific physical transient foley (ice clink, brass gear double-click, sand hiss, basalt thump!)
      playFoleyBurst(ctx, now, wa.noiseFreq, wa.mat === 'ice' || wa.mat === 'quartz' ? 3.2 : 1.4, wa.noiseVol, 0.032);
      if (wa.mat === 'brass') {
        playFoleyBurst(ctx, now + 0.026, wa.noiseFreq * 1.18, 2.8, wa.noiseVol * 0.85, 0.022);
      } else if (wa.mat === 'ice' || wa.mat === 'quartz' || wa.mat === 'marble') {
        const ring = ctx.createOscillator();
        const rg = ctx.createGain();
        ring.type = 'sine';
        ring.frequency.setValueAtTime(base * wa.overtone, now);
        rg.gain.setValueAtTime(0.020, now);
        rg.gain.exponentialRampToValueAtTime(0.0005, now + 0.075);
        ring.connect(rg);
        rg.connect(ctx.destination);
        ring.start(now);
        ring.stop(now + 0.08);
      } else if (wa.mat === 'volcano') {
        const sub = ctx.createOscillator();
        const sg = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(92, now);
        sub.frequency.exponentialRampToValueAtTime(42, now + 0.075);
        sg.gain.setValueAtTime(0.062, now);
        sg.gain.exponentialRampToValueAtTime(0.0008, now + 0.082);
        sub.connect(sg);
        sg.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.088);
      }
    } catch (_) {}
  }

  function playClearChord(clearedCount, groupCount, streakBoost = 0) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const wa = getWorldAudio();
      const rootIdx = Math.min(
        CLEAR_NOTES.length - 1,
        Math.max(0, clearedCount - 2 + (groupCount - 1) + Math.min(5, streakBoost))
      );
      const notes = [CLEAR_NOTES[rootIdx], CLEAR_NOTES[Math.min(CLEAR_NOTES.length - 1, rootIdx + 2)]];
      if (clearedCount >= 3 || groupCount >= 2 || streakBoost >= 2) {
        notes.push(CLEAR_NOTES[Math.min(CLEAR_NOTES.length - 1, rootIdx + 4)]);
      }
      if (clearedCount >= 4 || streakBoost >= 4) {
        notes.push(CLEAR_NOTES[Math.min(CLEAR_NOTES.length - 1, rootIdx + 5)]);
      }
      // Crisp material-matched mallet attack transient
      playFoleyBurst(ctx, now, wa.crackFreq * 1.8, 2.2, 0.022, 0.026);
      notes.forEach((rawFreq, idx) => {
        const freq = rawFreq * wa.pitch;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? wa.clearA : wa.clearB;
        const t = now + idx * 0.034;
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.022, t + wa.tail * 0.85);
        const vol = (osc.type === 'sawtooth' || osc.type === 'square' ? 0.045 : 0.076) / (idx * 0.36 + 1);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + wa.tail);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + wa.tail + 0.02);

        if ((wa.shimmer > 0 || streakBoost >= 2) && idx === 0) {
          const ov = ctx.createOscillator();
          const og = ctx.createGain();
          ov.type = 'sine';
          ov.frequency.setValueAtTime(freq * (wa.shimmer || 2.0), t);
          og.gain.setValueAtTime(0.028, t);
          og.gain.exponentialRampToValueAtTime(0.0006, t + wa.tail * 1.18);
          ov.connect(og);
          og.connect(ctx.destination);
          ov.start(t);
          ov.stop(t + wa.tail * 1.22);
        }
      });
    } catch (_) {}
  }

  function playGoldCoinDrop() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [1567.98, 2093.0, 2637.02].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.018, t + 0.14);
        gain.gain.setValueAtTime(0.055 / (idx * 0.25 + 1), t);
        gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.19);
      });
    } catch (_) {}
  }

  function playShuffleSweep() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const freqs = [392.0, 523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.038;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.08, t + 0.12);
        gain.gain.setValueAtTime(0.055, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.16);
      });
    } catch (_) {}
  }

  function playBoomSound(big = false) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const dur = big ? 0.36 : 0.25;
      // 1) Deep sub-bass punch
      const sub = ctx.createOscillator();
      const subG = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(big ? 138 : 118, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + dur);
      subG.gain.setValueAtTime(big ? 0.18 : 0.13, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.02);
      sub.connect(subG);
      subG.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + dur + 0.03);

      // 2) Filtered blast crunch + metallic scatter noise burst
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(big ? 620 : 840, now);
      bp.frequency.exponentialRampToValueAtTime(180, now + dur * 0.85);
      bp.Q.value = 0.85;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(big ? 0.14 : 0.095, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.9);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur);
    } catch (_) {}
  }

  function playCrackSound() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const wa = getWorldAudio();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wa.pitch > 1.2 ? 'triangle' : 'square';
      osc.frequency.setValueAtTime(wa.crackFreq, now);
      osc.frequency.exponentialRampToValueAtTime(wa.crackFreq * 0.36, now + 0.075);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
      // Crisp material-matched shatter crackle transient
      playFoleyBurst(ctx, now, wa.crackFreq * 2.4, wa.mat === 'ice' || wa.mat === 'quartz' ? 3.5 : 1.6, 0.042, 0.048);
    } catch (_) {}
  }

  function playFanfare(win = true) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const seq = win ? [523.25, 659.25, 783.99, 1046.5] : [349.23, 311.13, 261.63];
      seq.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.095;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.30);
      });
    } catch (_) {}
  }

  function playBumpSound() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.07);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    } catch (_) {}
  }

  // Playful synthesized Fennec Fox happy chirp when petted or giving a smart hint!
  function playFoxChirp(excited = false) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = excited ? [740, 1080, 1420] : [680, 1020];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + idx * 0.052;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f * 0.92, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.12, t + 0.055);
        gain.gain.setValueAtTime(0.068, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.075);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.082);
      });
    } catch (_) {}
  }

  function playLightningZap() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      // Sharp Tesla high-voltage pitch sweep + filtered plasma sizzle
      [960, 1580].forEach((startFreq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sawtooth' : 'square';
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 150 : 380, now + 0.22);
        gain.gain.setValueAtTime(idx === 0 ? 0.085 : 0.042, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      });
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2400, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.068, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.17);
      src.connect(hp);
      hp.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.18);
    } catch (_) {}
  }

  function playPrismHarp() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const arp = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
      arp.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        const t = now + idx * 0.044;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.015, t + 0.28);
        gain.gain.setValueAtTime(0.065 / (idx * 0.12 + 1), t);
        gain.gain.exponentialRampToValueAtTime(0.0007, t + 0.30);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.32);
      });
    } catch (_) {}
  }

  function playQuestClaim() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [659.25, 880.0, 1046.5, 1318.5].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.072, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    } catch (_) {}
  }

  // Handcrafted Tactile Royal Wood/Crystal UI Tap Foley (Royal Match feel!)
  function playUiClick(soft = false) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const f0 = soft ? 560 : 680;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f0 * 0.52, now + 0.036);
      gain.gain.setValueAtTime(soft ? 0.032 : 0.044, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.042);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    } catch (_) {}
  }

  // Ascending Crystalline 1-2-3 Victory Star-Slam Impact Chime!
  function playStarSlam(starIdx) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const freqs = [587.33, 739.99, 1046.5];
      const f = freqs[Math.min(2, starIdx)] || 587.33;
      [f, f * 1.5].forEach((hz, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(hz, now);
        osc.frequency.exponentialRampToValueAtTime(hz * 1.02, now + 0.22);
        gain.gain.setValueAtTime(i === 0 ? 0.082 : 0.038, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
      });
    } catch (_) {}
  }

  function playScepterChime(stepIdx = 0) {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
      const freq = notes[Math.min(notes.length - 1, stepIdx)];
      [freq, freq * 1.5].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(i === 0 ? 0.08 : 0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
      });
    } catch (_) {}
  }

  function playCoinShimmer() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const freqs = [1318.5, 1760.0, 2093.0, 2637.0];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        const t = now + idx * 0.042;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.04, t + 0.14);
        gain.gain.setValueAtTime(0.042 / (idx * 0.22 + 1), t);
        gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.20);
      });
    } catch (_) {}
  }

  function playRoyalTrumpet() {
    const ctx = getAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1950, now);
      filter.connect(ctx.destination);

      const phrases = [
        { f: 523.25, t: 0.00, d: 0.14, v: 0.065 },
        { f: 659.25, t: 0.11, d: 0.14, v: 0.072 },
        { f: 783.99, t: 0.22, d: 0.16, v: 0.078 },
        { f: 1046.5, t: 0.35, d: 0.48, v: 0.090 },
        { f: 783.99, t: 0.35, d: 0.46, v: 0.045 },
        { f: 659.25, t: 0.35, d: 0.44, v: 0.036 }
      ];
      phrases.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        const st = now + n.t;
        osc.frequency.setValueAtTime(n.f, st);
        gain.gain.setValueAtTime(0.001, st);
        gain.gain.linearRampToValueAtTime(n.v, st + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, st + n.d);
        osc.connect(gain);
        gain.connect(filter);
        osc.start(st);
        osc.stop(st + n.d + 0.02);
      });
    } catch (_) {}
  }

  // ---- Royal 3D King Companion Controller (Zero System Emojis!) ----
  const KING_LINES = {
    clear2:   ['Harika hamle!', 'Aynen devam!', 'Tertemiz!', 'Güzel yakaladın!'],
    clear3:   ['Üçlü patlama! Bravo!', 'Krallara layık!', 'Muhteşem!'],
    clear4:   ['DÖRTLÜ! Güneş Bombası!', 'Şahane 4’lü!', 'Bomba hazır!'],
    combo:    ['ZİNCİRLEME KOMBO!', 'Yıldırım gibi!', 'Efsane hamle!'],
    bomb:     ['BÜYÜK PATLAMA!', 'Güneş Bombası uçurdu!'],
    beam:     ['Yıldırım Işını temizledi!', 'Boydan boya tertemiz!'],
    joker:    ['Gökkuşağı Mucizesi!', 'Mücevher yağmuru!'],
    chest:    ['Hazine açıldı! Joker geldi!', 'Kraliyet ganimeti!'],
    scepter:  ['Altın Asam konuştu!', 'Kraliyet yardımı tamam!'],
    ready:    ['Altın Asam hazır! Bana dokun!', 'Gücüm doldu! Asayı kullan!'],
    panic:    ['Çabuk! Tehlike yaklaşıyor!', 'Eyvah, acele et!', 'Hızlı bir kombo lazım!'],
    blocked:  ['O yönde yol kapalı!', 'Başka yön dene!'],
    poke:     ['Ben buradayım, devam!', 'Taç bizde kalacak!', 'Bir bomba daha patlatalım!']
  };

  let kingReactionTimer = null;
  let kingResetLeanTimer = null;
  let kingBubbleHideTimer = null;
  let currentKingMood = 'idle';

  function pickLine(key) {
    const arr = KING_LINES[key] || KING_LINES.clear2;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function setKingBubble(text, sticky = false) {
    if (!text) return;
    if (!foxOnStage && levelStatus === 'playing') return;
    clearTimeout(kingBubbleHideTimer);
    kingBubbleEl.textContent = text;
    kingBubbleEl.classList.remove('bubble-hidden', 'pop');
    void kingBubbleEl.offsetWidth;
    kingBubbleEl.classList.add('pop');
    if (!sticky) {
      kingBubbleHideTimer = setTimeout(() => {
        if (levelStatus === 'playing') {
          kingBubbleEl.classList.add('bubble-hidden');
        }
      }, 3400);
    }
  }

  function setKingSpritePose(pose) {
    const key = kingSpriteEls[pose] ? pose : 'idle';
    for (const k in kingSpriteEls) {
      kingSpriteEls[k].classList.toggle('active', k === key);
    }
  }

  function setKingMoodClass(mood) {
    currentKingMood = mood;
    kingRigEl.classList.remove('mood-cheer', 'mood-ecstatic', 'mood-boop', 'mood-cast', 'mood-nervous', 'mood-panic', 'mood-blocked', 'mood-gameover');
    if (mood !== 'idle') {
      void kingRigEl.offsetWidth;
      kingRigEl.classList.add('mood-' + mood);
    }
    if (mood === 'cheer' || mood === 'ecstatic' || mood === 'boop' || mood === 'cast') setKingSpritePose('cheer');
    else if (mood === 'nervous' || mood === 'panic') setKingSpritePose('panic');
    else if (mood === 'gameover') setKingSpritePose('gameover');
    else setKingSpritePose('idle');
  }

  function setKingLook(dx, dy, rotDeg) {
    const cx = Math.max(-8, Math.min(8, dx));
    const cy = Math.max(-5.5, Math.min(5.5, dy));
    const r = Math.max(-9, Math.min(9, rotDeg));
    kingLeanEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) rotate(${r.toFixed(1)}deg)`;
  }

  function glanceKingDirection(dir) {
    if (dir === 'left') setKingLook(-7, 0, -7);
    else if (dir === 'right') setKingLook(7, 0, 7);
    else if (dir === 'up') setKingLook(0, -5, -2.5);
    else if (dir === 'down') setKingLook(0, 4.8, 2.5);
    clearTimeout(kingResetLeanTimer);
    kingResetLeanTimer = setTimeout(() => setKingLook(0, 0, 0), 290);
  }

  const HEART_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 21.2C12 21.2 3.2 15.2 3.2 8.8C3.2 5.7 5.6 3.5 8.4 3.5C10.2 3.5 11.4 4.5 12 5.7C12.6 4.5 13.8 3.5 15.6 3.5C18.4 3.5 20.8 5.7 20.8 8.8C20.8 15.2 12 21.2 12 21.2Z" fill="#FB7185" stroke="#881337" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 7.4C7.8 6.4 8.6 5.9 9.5 6" stroke="#FFF1F2" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function spawnKingFx(count = 6, withHearts = false, targetLayer = kingFxLayerEl) {
    if (!targetLayer) return;
    if (count >= 8 && !withHearts) playCoinShimmer();
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const isHeart = withHearts && i % 2 === 0;
      el.className = isHeart ? 'king-heart' : (i % 2 === 0 ? 'king-coin' : 'king-star');
      if (isHeart) el.innerHTML = HEART_SVG;
      const angle = (-158 + (136 * i) / Math.max(1, count - 1)) * (Math.PI / 180);
      const dist = 36 + Math.random() * 38;
      el.style.left = `${30 + Math.random() * 40}%`;
      el.style.top = `${24 + Math.random() * 24}%`;
      el.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      el.style.setProperty('--dy', `${(Math.sin(angle) * dist - 16).toFixed(1)}px`);
      targetLayer.appendChild(el);
      setTimeout(() => el.remove(), 880);
    }
  }

  function spawnFoxStaffFlash() {
    if (!kingFxLayerEl) return;
    const fl = document.createElement('span');
    fl.className = 'king-staff-flash';
    kingFxLayerEl.appendChild(fl);
    setTimeout(() => fl.remove(), 440);
  }

  function syncKingBoardMood(withLine = false) {
    if (levelStatus === 'won' || levelStatus === 'celebrating') {
      kingPanelEl.classList.remove('danger-glow', 'show-sweat');
      setKingMoodClass('ecstatic');
      return;
    }
    if (levelStatus === 'lost') {
      kingPanelEl.classList.remove('danger-glow', 'show-sweat');
      setKingMoodClass('gameover');
      return;
    }

    const rescueRatio = levelDef.rescue ? rescueDanger / levelDef.rescue.maxDanger : 0;
    let filled = 0;
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (grid[r][c]) filled++;
    const maxM = getEffectiveMaxMoves();
    const movesLeft = maxM ? Math.max(0, maxM - movesUsed) : null;
    const lowMoves = movesLeft !== null && movesLeft <= 3;

    const inPanic = rescueRatio >= 0.62 || filled >= 14 || (lowMoves && movesLeft <= 2);
    const inNervous = !inPanic && (rescueRatio >= 0.42 || filled >= 12 || lowMoves);

    kingPanelEl.classList.toggle('danger-glow', inPanic);
    kingPanelEl.classList.toggle('show-sweat', inPanic || lowMoves);
    kingPanelEl.classList.toggle('king-power-ready', kingReady);

    if (kingReady && !inPanic) {
      setKingMoodClass('cheer');
      if (withLine) setKingBubble(pickLine('ready'));
      return;
    }
    if (inPanic) {
      if (currentKingMood !== 'panic') setKingMoodClass('panic');
      if (withLine) setKingBubble(pickLine('panic'));
    } else if (inNervous) {
      if (currentKingMood !== 'nervous') setKingMoodClass('nervous');
    } else {
      setKingMoodClass('idle');
    }
  }

  // ---- Fox Smart Move Analyzer & Non-Intrusive Board Swipe Hint ----
  let idleHintTimer = null;
  let hintClearTimer = null;

  function clearFoxHint() {
    clearTimeout(hintClearTimer);
    if (swipeHintCueEl) {
      swipeHintCueEl.className = 'swipe-hint-cue hidden';
      swipeHintCueEl.innerHTML = '';
    }
  }

  function resetIdleHintTimer() {
    clearTimeout(idleHintTimer);
    clearFoxHint();
    if (levelStatus !== 'playing') return;
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) return;
    idleHintTimer = setTimeout(() => {
      if (levelStatus !== 'playing') return;
      if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) return;
      if (!overlayEl.classList.contains('hidden') || !tutorialOverlayEl.classList.contains('hidden')) return;
      if (mapModalEl && !mapModalEl.classList.contains('hidden')) return;
      if (questsModalEl && !questsModalEl.classList.contains('hidden')) return;
      if (wardrobeModalEl && !wardrobeModalEl.classList.contains('hidden')) return;
      showFoxHint(false);
    }, 11500);
  }

  function evaluateSwipeDirection(dir) {
    let moved = false;
    let score = 0;
    let maxGroup = 0;
    let boosterCombo = false;
    let objColorBonus = 0;

    // Collect remaining objective gem colors for priority weighting
    const needColors = new Set();
    if (levelDef && levelDef.objectives) {
      levelDef.objectives.forEach((o, i) => {
        if (o.type === 'color' && (objProgress[i] || 0) < o.count) needColors.add(o.color);
      });
    }

    for (let lineIdx = 0; lineIdx < SIZE; lineIdx++) {
      const coords = [];
      for (let i = 0; i < SIZE; i++) {
        if (dir === 'left')       coords.push([lineIdx, i]);
        else if (dir === 'right') coords.push([lineIdx, SIZE - 1 - i]);
        else if (dir === 'up')    coords.push([i, lineIdx]);
        else                      coords.push([SIZE - 1 - i, lineIdx]);
      }
      const line = coords.map(([r, c]) => grid[r][c]);
      let segStart = 0;
      while (segStart < SIZE) {
        while (segStart < SIZE && isTileAnchored(line[segStart])) segStart++;
        let segEnd = segStart;
        while (segEnd < SIZE && !isTileAnchored(line[segEnd])) segEnd++;
        if (segEnd > segStart) {
          const items = [];
          for (let i = segStart; i < segEnd; i++) {
            if (line[i]) items.push({ tile: line[i], fromIdx: i });
          }
          if (items.length > 0 && segStart > 0) {
            const ahead = line[segStart - 1];
            const lead = items[0].tile;
            if (ahead && ahead.kind === 'gem' && (ahead.shell > 0 || ahead.chained) &&
               (lead.kind === 'joker' || (lead.kind === 'gem' && lead.color === ahead.color))) {
              moved = true;
              score += 24;
            }
          }
          let outIdx = segStart;
          let i = 0;
          while (i < items.length) {
            const cur = items[i];
            if (i + 1 < items.length && isBooster(cur.tile) && isBooster(items[i + 1].tile)) {
              moved = true;
              boosterCombo = true;
              score += 110;
              outIdx++;
              i += 2;
              continue;
            }
            if (cur.tile.kind === 'gem' || cur.tile.kind === 'joker') {
              let gCol = cur.tile.kind === 'gem' ? cur.tile.color : 0;
              let runEnd = i + 1;
              while (runEnd < items.length && (runEnd - i) < MAX_CLEAR) {
                const nxt = items[runEnd].tile;
                if (nxt.kind === 'joker') runEnd++;
                else if (nxt.kind === 'gem' && (gCol === 0 || nxt.color === gCol)) {
                  if (gCol === 0) gCol = nxt.color;
                  runEnd++;
                } else break;
              }
              const len = runEnd - i;
              if (len >= MIN_CLEAR) {
                moved = true;
                maxGroup = Math.max(maxGroup, len);
                score += len >= 4 ? 54 : len === 3 ? 30 : 14;
                if (gCol && needColors.has(gCol)) {
                  score += 10;
                  objColorBonus++;
                }
                outIdx++;
                i = runEnd;
                continue;
              }
            }
            if (cur.fromIdx !== outIdx) {
              moved = true;
              if (cur.tile.kind === 'relic' && dir === 'down') score += 20;
              else score += 1;
            }
            outIdx++;
            i++;
          }
        }
        segStart = segEnd + 1;
      }
    }
    return { dir, moved, score, maxGroup, boosterCombo, objColorBonus };
  }

  function findBestSmartMove() {
    const dirs = ['left', 'right', 'up', 'down'];
    const labels = { left: 'Sola', right: 'Sağa', up: 'Yukarı', down: 'Aşağı' };
    let best = null;
    for (let i = 0; i < dirs.length; i++) {
      const ev = evaluateSwipeDirection(dirs[i]);
      if (ev.moved && (!best || ev.score > best.score)) best = ev;
    }
    let anyBooster = null;
    for (let r = 0; r < SIZE && !anyBooster; r++) {
      for (let c = 0; c < SIZE && !anyBooster; c++) {
        if (isBooster(grid[r][c])) anyBooster = { r, c, kind: grid[r][c].kind };
      }
    }
    if (anyBooster && (!best || best.score < 16)) {
      return { isBoosterTap: true, booster: anyBooster, score: 40 };
    }
    if (!best) return null;
    return { ...best, label: labels[best.dir], isBoosterTap: false };
  }

  function buildHintArrowSvg(dir) {
    const paths = {
      left:  'M16 4 L6 12 L16 20 M11 4 L2 12 L11 20',
      right: 'M8 4 L18 12 L8 20 M13 4 L22 12 L13 20',
      up:    'M4 16 L12 6 L20 16 M4 11 L12 2 L20 11',
      down:  'M4 8 L12 18 L20 8 M4 13 L12 22 L20 13'
    };
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFDF5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[dir] || paths.right}"/></svg>`;
  }

  function showFoxHint(fromPet = false) {
    if (levelStatus !== 'playing') return;
    if (kingReady) {
      setKingBubble('Altın Asam doldu! Dokun da tahtayı temizleyelim!');
      return;
    }
    const hint = findBestSmartMove();
    if (!hint) return;

    if (hint.isBoosterTap) {
      const msg = fromPet ? 'Hehe! Güç Küpüne dokunup ortalığı patlatalım!' : 'İpucu: Parlayan Güç Küpüne dokunabilirsin!';
      summonFoxCameo('walk', { side: 'left', line: msg, mood: fromPet ? 'boop' : 'cheer', stayMs: 3200, fxCount: fromPet ? 8 : 0, withHearts: fromPet, forceWalk: true });
      if (swipeHintCueEl) {
        swipeHintCueEl.className = 'swipe-hint-cue hint-tap';
        swipeHintCueEl.innerHTML = `<span class="txt-outline">GÜÇ KÜPÜNE DOKUN!</span>`;
      }
    } else {
      let msg;
      if (hint.boosterCombo) msg = `${hint.label} kaydır! Efsane Güç Birleşimi hazır!`;
      else if (hint.maxGroup >= 4) msg = `${hint.label} kaydır! 4’lü dev kombo hazır!`;
      else if (hint.maxGroup === 3) msg = `${hint.label} kaydır, 3’lü harika eşleşme var!`;
      else if (hint.score >= 14) msg = `${hint.label} kaydırıp renkleri patlatalım!`;
      else msg = `${hint.label} kaydırarak yeni alan açabilirsin!`;
      summonFoxCameo('walk', { side: 'left', line: msg, mood: fromPet ? 'boop' : 'idle', stayMs: 3200, fxCount: fromPet ? 8 : 0, withHearts: fromPet, forceWalk: true });
      glanceKingDirection(hint.dir);
      if (swipeHintCueEl) {
        swipeHintCueEl.className = `swipe-hint-cue hint-${hint.dir}`;
        swipeHintCueEl.innerHTML = `${buildHintArrowSvg(hint.dir)}<span class="txt-outline">${hint.label.toUpperCase()} KAYDIR</span>`;
      }
    }
    clearTimeout(hintClearTimer);
    hintClearTimer = setTimeout(() => clearFoxHint(), 2700);
  }

  function petGameplayFox() {
    if (levelStatus !== 'playing') return;
    if (!tutorialOverlayEl.classList.contains('hidden')) return;
    if (discoveryActive) {
      catchFoxDiscovery();
      return;
    }
    if (kingReady) {
      castKingScepter();
      return;
    }
    playFoxChirp(true);
    haptic([10, 18, 12]);
    showFoxHint(true);
  }

  // ---- ELEGANT 3D CAMEO FOX ENGINE (Serene Sky by Default; 3D Depth-Walk & Curved Swoop-Flight Cameos!) ----
  const PAW_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="15.5" rx="5.2" ry="4.4" fill="#FDE047" stroke="#78350F" stroke-width="1.6"/><circle cx="6.2" cy="9.4" r="2.3" fill="#FEF08A" stroke="#78350F" stroke-width="1.4"/><circle cx="10.2" cy="6.6" r="2.3" fill="#FEF08A" stroke="#78350F" stroke-width="1.4"/><circle cx="14.2" cy="6.6" r="2.3" fill="#FEF08A" stroke="#78350F" stroke-width="1.4"/><circle cx="18.0" cy="9.4" r="2.3" fill="#FEF08A" stroke="#78350F" stroke-width="1.4"/></svg>';
  const FROST_TRAIL_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19" stroke="#BAE6FD" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="3" fill="#FFFFFF"/></svg>';
  const BUBBLE_TRAIL_SVG = '<svg width="13" height="13" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.5" fill="rgba(153,246,228,0.42)" stroke="#5EEAD4" stroke-width="1.8"/><circle cx="7.4" cy="7.2" r="2" fill="#FFFFFF"/></svg>';
  const STAR_TRAIL_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#FEF08A" stroke="#A855F7" stroke-width="1.4"/></svg>';
  const FLIGHT_STAR_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2Z" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/></svg>';
  const BUTTERFLY_SVG = '<svg width="38" height="38" viewBox="0 0 44 44" fill="none"><defs><linearGradient id="bfWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="45%" stop-color="#FACC15"/><stop offset="100%" stop-color="#F97316"/></linearGradient></defs><path d="M22 22C16 10 4 9 5 20C6 28 15 27 22 22Z" fill="url(#bfWing)" stroke="#7C2D12" stroke-width="2" stroke-linejoin="round"/><path d="M22 22C28 10 40 9 39 20C38 28 29 27 22 22Z" fill="url(#bfWing)" stroke="#7C2D12" stroke-width="2" stroke-linejoin="round"/><path d="M22 23C16 25 9 31 12 36C16 39 21 33 22 25Z" fill="#FDE047" stroke="#7C2D12" stroke-width="1.8"/><path d="M22 23C28 25 35 31 32 36C28 39 23 33 22 25Z" fill="#FDE047" stroke="#7C2D12" stroke-width="1.8"/><ellipse cx="22" cy="24" rx="2.6" ry="7.2" fill="#FFF7ED" stroke="#7C2D12" stroke-width="1.8"/><circle cx="13" cy="18" r="2.2" fill="#FFFFFF" opacity="0.88"/><circle cx="31" cy="18" r="2.2" fill="#FFFFFF" opacity="0.88"/></svg>';
  const MAP_TREASURE_SVG = '<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path d="M14 2L17.2 10.6L26 14L17.2 17.4L14 26L10.8 17.4L2 14L10.8 10.6Z" fill="#FEF08A" stroke="#92400E" stroke-width="2" stroke-linejoin="round"/><circle cx="14" cy="14" r="3.4" fill="#FFFFFF"/></svg>';

  function getWorldTrailSvg(worldId) {
    if (worldId === 2 || worldId === 9) return FROST_TRAIL_SVG;
    if (worldId === 4) return BUBBLE_TRAIL_SVG;
    if (worldId === 5 || worldId === 6 || worldId === 10) return STAR_TRAIL_SVG;
    return PAW_SVG;
  }

  function spawnTrailMark(layerEl, xPx, yPx, worldId, customSvg = null) {
    if (!layerEl) return;
    const el = document.createElement('span');
    el.className = 'fox-paw-step';
    el.innerHTML = customSvg || getWorldTrailSvg(worldId);
    el.style.left = `${xPx.toFixed(1)}px`;
    el.style.top = `${yPx.toFixed(1)}px`;
    layerEl.appendChild(el);
    setTimeout(() => el.remove(), 1180);
  }

  function spawnFlightRibbon(fromX, toX, enter = true) {
    if (!kingTrailLayerEl || !kingPanelEl) return;
    const wId = worldDef ? worldDef.id : 1;
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const f = i / (steps - 1);
      setTimeout(() => {
        const x = fromX + (toX - fromX) * f;
        const arcY = enter
          ? (16 + Math.sin((1 - f) * Math.PI * 0.5) * 4 + (1 - f) * 20)
          : (42 - f * 38);
        spawnTrailMark(kingTrailLayerEl, x, Math.max(8, arcY), wId, FLIGHT_STAR_SVG);
      }, Math.round(f * 540));
    }
  }

  let arenaFoxX = 0;
  let foxOnStage = false;
  let foxCameoMode = 'walk'; // 'walk' | 'fly'
  let foxCameoSide = 'left'; // 'left' | 'right'
  let foxDepartTimer = null;
  let foxAnimTimer = null;
  let arenaWalkEndTimer = null;
  let discoveryActive = false;
  let discoveryTimer = null;
  let movesSinceDiscovery = 0;

  const CAMEO_ANIM_CLASSES = [
    'cameo-walk-in', 'cameo-walk-in-right',
    'cameo-walk-out', 'cameo-walk-out-right',
    'cameo-fly-in', 'cameo-fly-in-right',
    'cameo-fly-out', 'cameo-fly-out-right'
  ];

  function getArenaFoxMaxX() {
    const pw = (kingPanelEl && kingPanelEl.clientWidth) || 360;
    const fw = (kingBtn && kingBtn.offsetWidth) || 100;
    return Math.max(40, pw - fw - 10);
  }

  function syncArenaBubblePlacement(targetX) {
    if (!kingPanelEl || !kingSpeechWrapEl) return;
    const pw = kingPanelEl.clientWidth || 360;
    const fw = (kingBtn && kingBtn.offsetWidth) || 100;
    const maxX = Math.max(40, pw - fw - 10);
    const onRight = targetX > maxX * 0.48;
    kingPanelEl.classList.toggle('fox-on-right', onRight);
    if (onRight) {
      const rightPad = Math.max(fw + 12, Math.min(pw - 156, pw - targetX + 4));
      kingSpeechWrapEl.style.left = '6px';
      kingSpeechWrapEl.style.right = `${Math.round(rightPad)}px`;
    } else {
      const leftPad = Math.max(fw + 12, Math.min(pw - 156, targetX + fw + 10));
      kingSpeechWrapEl.style.left = `${Math.round(leftPad)}px`;
      kingSpeechWrapEl.style.right = '6px';
    }
  }

  function setFoxInstantAway() {
    clearTimeout(foxDepartTimer);
    clearTimeout(foxAnimTimer);
    clearTimeout(arenaWalkEndTimer);
    foxOnStage = false;
    if (kingBtn) {
      kingBtn.classList.remove(...CAMEO_ANIM_CLASSES, 'fox-flying');
    }
    if (kingRigEl) kingRigEl.classList.remove('is-roaming');
    if (kingPanelEl) kingPanelEl.classList.add('fox-away');
    if (kingBubbleEl) kingBubbleEl.classList.add('bubble-hidden');
  }

  function dismissFoxCameo(overrideMode = null) {
    if (!foxOnStage) return;
    if (levelStatus === 'won' || levelStatus === 'celebrating' || levelStatus === 'lost') return;
    if (discoveryActive) return;

    clearTimeout(foxDepartTimer);
    clearTimeout(foxAnimTimer);
    const mode = overrideMode || foxCameoMode;
    const onRight = foxCameoSide === 'right';
    const pw = (kingPanelEl && kingPanelEl.clientWidth) || 360;
    const fw = (kingBtn && kingBtn.offsetWidth) || 100;

    if (kingBubbleEl) kingBubbleEl.classList.add('bubble-hidden');
    if (kingBtn) {
      kingBtn.classList.remove(...CAMEO_ANIM_CLASSES);
      void kingBtn.offsetWidth;
      const outCls = mode === 'fly'
        ? (onRight ? 'cameo-fly-out-right' : 'cameo-fly-out')
        : (onRight ? 'cameo-walk-out-right' : 'cameo-walk-out');
      kingBtn.classList.add(outCls);
      if (mode === 'fly') {
        kingBtn.classList.add('fox-flying');
        spawnFlightRibbon(arenaFoxX + fw * 0.5, onRight ? pw + 40 : -30, false);
      } else if (kingRigEl) {
        if (kingFacingEl) kingFacingEl.classList.toggle('face-left', !onRight);
        kingRigEl.classList.add('is-roaming');
      }
    }

    foxAnimTimer = setTimeout(() => {
      foxOnStage = false;
      if (kingBtn) kingBtn.classList.remove(...CAMEO_ANIM_CLASSES, 'fox-flying');
      if (kingRigEl) kingRigEl.classList.remove('is-roaming');
      if (kingPanelEl) kingPanelEl.classList.add('fox-away');
    }, mode === 'fly' ? 790 : 750);
  }

  function summonFoxCameo(mode = 'walk', opts = {}) {
    if (!kingBtn || !kingPanelEl) return;
    const wId = worldDef ? worldDef.id : 1;
    // In celestial / sky / cosmos worlds, regular walks naturally glide in 3D flight unless forceWalk is set!
    const effMode = (!opts.forceWalk && (wId === 5 || wId === 6 || wId === 10)) ? 'fly' : (mode === 'fly' ? 'fly' : 'walk');
    const maxX = getArenaFoxMaxX();
    const chosenSide = opts.side === 'right'
      ? 'right'
      : opts.side === 'left'
        ? 'left'
        : (foxOnStage ? foxCameoSide : (foxCameoSide === 'left' ? 'right' : 'left'));
    const targetX = chosenSide === 'right' ? maxX : 0;

    clearTimeout(foxDepartTimer);
    clearTimeout(foxAnimTimer);
    clearTimeout(arenaWalkEndTimer);

    const alreadySameSpot = foxOnStage && foxCameoSide === chosenSide && !kingPanelEl.classList.contains('fox-away');
    foxOnStage = true;
    foxCameoMode = effMode;
    foxCameoSide = chosenSide;
    arenaFoxX = targetX;

    kingBtn.style.setProperty('--fox-move-ms', '0ms');
    kingBtn.style.setProperty('--fox-x', `${targetX.toFixed(1)}px`);
    syncArenaBubblePlacement(targetX);
    if (kingFacingEl) kingFacingEl.classList.toggle('face-left', chosenSide === 'right');

    kingPanelEl.classList.remove('fox-away');
    kingBtn.classList.toggle('fox-flying', effMode === 'fly');

    if (!alreadySameSpot) {
      kingBtn.classList.remove(...CAMEO_ANIM_CLASSES);
      void kingBtn.offsetWidth;
      const inCls = effMode === 'fly'
        ? (chosenSide === 'right' ? 'cameo-fly-in-right' : 'cameo-fly-in')
        : (chosenSide === 'right' ? 'cameo-walk-in-right' : 'cameo-walk-in');
      kingBtn.classList.add(inCls);

      const pw = kingPanelEl.clientWidth || 360;
      const fw = kingBtn.offsetWidth || 100;
      const baseY = (kingPanelEl.clientHeight || 100) - 10;

      if (effMode === 'fly') {
        spawnFlightRibbon(chosenSide === 'right' ? pw * 0.25 : pw * 0.75, targetX + fw * 0.5, true);
      } else if (kingRigEl) {
        kingRigEl.classList.add('is-roaming');
        // Perspective-approaching pawprints from horizon to perch!
        const startX = chosenSide === 'right' ? pw + 10 : -10;
        const endX = targetX + fw * 0.5;
        [0.25, 0.55, 0.82].forEach((f, idx) => {
          setTimeout(() => {
            if (!foxOnStage) return;
            spawnTrailMark(kingTrailLayerEl, startX + (endX - startX) * f, baseY - (idx % 2) * 4, wId);
          }, Math.round(780 * f));
        });
        arenaWalkEndTimer = setTimeout(() => {
          if (kingRigEl) kingRigEl.classList.remove('is-roaming');
        }, 840);
      }

      foxAnimTimer = setTimeout(() => {
        if (kingBtn) kingBtn.classList.remove(...CAMEO_ANIM_CLASSES);
      }, 900);
    }

    if (opts.mood) setKingMoodClass(opts.mood);
    if (opts.line) setKingBubble(KING_LINES[opts.line] ? pickLine(opts.line) : opts.line);
    if (opts.fxCount > 0) spawnKingFx(opts.fxCount, Boolean(opts.withHearts), kingFxLayerEl);

    if (!opts.keepStaying) {
      const stay = opts.stayMs || 2800;
      foxDepartTimer = setTimeout(() => dismissFoxCameo(effMode), stay);
    }
  }

  function clearFoxDiscovery(animated = false) {
    clearTimeout(discoveryTimer);
    discoveryActive = false;
    if (!foxDiscoveryBtn) return;
    if (animated && !foxDiscoveryBtn.classList.contains('hidden')) {
      foxDiscoveryBtn.classList.add('disc-leave');
      setTimeout(() => {
        foxDiscoveryBtn.classList.add('hidden');
        foxDiscoveryBtn.classList.remove('disc-leave');
      }, 390);
    } else {
      foxDiscoveryBtn.classList.add('hidden');
      foxDiscoveryBtn.classList.remove('disc-leave');
    }
  }

  function spawnFoxDiscovery() {
    if (!foxDiscoveryBtn || levelStatus !== 'playing') return;
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) return;
    if (!overlayEl.classList.contains('hidden') || !tutorialOverlayEl.classList.contains('hidden')) return;
    if (discoveryActive) return;

    discoveryActive = true;
    movesSinceDiscovery = 0;
    const onRightSide = foxCameoSide === 'left';
    const discPct = onRightSide ? 58 : 42;
    foxDiscoveryBtn.innerHTML = BUTTERFLY_SVG;
    foxDiscoveryBtn.style.setProperty('--disc-x', `${discPct}%`);
    foxDiscoveryBtn.classList.remove('hidden', 'disc-leave');

    // Fox swoops gracefully in 3D flight beside the fluttering Golden Butterfly!
    summonFoxCameo('fly', {
      side: onRightSide ? 'right' : 'left',
      mood: 'cheer',
      line: 'Bak! Altın kelebek — çabuk dokun!',
      keepStaying: true
    });
    playFoxChirp(false);

    clearTimeout(discoveryTimer);
    discoveryTimer = setTimeout(() => {
      if (discoveryActive) {
        clearFoxDiscovery(true);
        dismissFoxCameo('fly');
      }
    }, 4500);
  }

  function catchFoxDiscovery() {
    if (!discoveryActive) return;
    clearFoxDiscovery(false);
    playFoxChirp(true);
    playCoinShimmer();
    haptic([14, 22, 24]);
    spawnKingFx(12, true, kingFxLayerEl);
    spawnFoxStaffFlash();
    addKingCharge(1, 2);
    if (isEndlessMode) {
      addEndlessScore(300);
      showToast('TİLKİ KEŞFİ! +2 ASA & +300 PUAN!');
    } else {
      showToast('TİLKİ KEŞFİ! +2 ALTIN ASA!');
    }
    summonFoxCameo('fly', {
      side: foxCameoSide,
      mood: 'ecstatic',
      line: 'Yaşasın! Altın kelebeği yakaladık!',
      stayMs: 2200,
      fxCount: 10
    });
  }

  function triggerKingReaction(mood, lineOrKey, durationMs = 1350, fxCount = 0) {
    clearTimeout(kingReactionTimer);
    const bigFlightEvent = (mood === 'ecstatic' || mood === 'cast' || lineOrKey === 'scepter' || lineOrKey === 'ready' || lineOrKey === 'clear4' || lineOrKey === 'combo' || lineOrKey === 'chest');
    const warnEvent = (mood === 'panic');

    // Keep the sky completely SERENE on routine 2-matches & minor bumps unless Fox is already on stage!
    if (!bigFlightEvent && !warnEvent && !foxOnStage) {
      return;
    }

    if (bigFlightEvent) {
      summonFoxCameo('fly', {
        side: foxCameoSide,
        mood,
        line: lineOrKey,
        stayMs: Math.max(2400, durationMs + 700),
        fxCount
      });
    } else if (warnEvent) {
      summonFoxCameo('walk', {
        side: 'left',
        mood: 'panic',
        line: lineOrKey,
        stayMs: Math.max(2600, durationMs + 800),
        forceWalk: true
      });
    } else {
      setKingMoodClass(mood);
      if (lineOrKey) setKingBubble(KING_LINES[lineOrKey] ? pickLine(lineOrKey) : lineOrKey);
      if (fxCount > 0) spawnKingFx(fxCount);
    }

    kingReactionTimer = setTimeout(() => {
      if (levelStatus === 'playing' && foxOnStage) syncKingBoardMood(false);
    }, durationMs);
  }

  function showToast(text) {
    stageWrap.querySelectorAll('.combo-toast').forEach((old) => old.remove());
    const el = document.createElement('div');
    el.className = 'combo-toast';
    el.textContent = text;
    stageWrap.appendChild(el);
    setTimeout(() => el.remove(), 820);
  }

  // ---- World Environment & 10-World Live 60fps Atmospheric Particles ----
  function applyWorldTheme(world) {
    worldDef = world;
    sceneEl.dataset.world = `${world.id}`;
    document.body.style.background = world.pageBg;
    document.documentElement.style.setProperty('--world-accent', world.accent);
    document.documentElement.style.setProperty('--world-accent-soft', world.accentSoft);
    sceneEl.style.backgroundImage = `linear-gradient(180deg, rgba(16, 12, 10, 0.42) 0%, rgba(16, 12, 10, 0.05) 22%, rgba(16, 12, 10, 0.04) 76%, rgba(16, 12, 10, 0.44) 100%), url("${world.bg}")`;
    worldNameEl.textContent = world.shortName;
    ambient.setWorld(world.id);
  }

  // ---- HUD Rendering (Handcrafted Royal Match Plaques & Vector Icons!) ----
  function renderObjectives(popIndices = null) {
    if (isEndlessMode) {
      const bestShown = Math.max(endlessScore, progress.endlessBest || 0);
      const prevThreshold = endlessWorldStep <= 1 ? 0 : (endlessNextWorldAt - (1500 + (endlessWorldStep - 2) * 350));
      const span = Math.max(1, endlessNextWorldAt - prevThreshold);
      const pct = Math.max(0, Math.min(100, Math.round(((endlessScore - prevThreshold) / span) * 100)));
      const nextWorldNum = (endlessWorldStep % WORLDS.length) + 1;
      const scoreFmt = endlessScore.toLocaleString('tr-TR');
      const bestFmt = bestShown.toLocaleString('tr-TR');
      objectivesBarEl.innerHTML = `<span class="well-label">MARATON</span><span class="txt-outline" style="color:#FFE878;font-size:14px;">${scoreFmt} PUAN · REKOR: ${bestFmt}</span>`;
      miniObjectivesEl.innerHTML = `
        <div class="endless-hud-cluster">
          <div class="endless-stat-col">
            <span class="endless-stat-kicker">SKOR</span>
            <span class="endless-stat-val txt-outline ${endlessNewBestRun ? 'is-new-best' : ''}">${scoreFmt}</span>
          </div>
          <span class="endless-divider"></span>
          <div class="endless-stat-col">
            <span class="endless-stat-kicker">REKOR</span>
            <span class="endless-stat-val txt-outline">${bestFmt}</span>
          </div>
          <span class="endless-divider"></span>
          <div class="endless-next-col">
            <span class="endless-stat-kicker">D${nextWorldNum}</span>
            <div class="endless-next-track"><div class="endless-next-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
      `;
      return;
    }
    objectivesBarEl.innerHTML = '<span class="well-label">HEDEF</span>';
    miniObjectivesEl.innerHTML = '';
    levelDef.objectives.forEach((obj, idx) => {
      const cur = Math.min(obj.count, objProgress[idx] || 0);
      const rem = Math.max(0, obj.count - cur);
      const done = rem === 0;
      const shouldPop = Array.isArray(popIndices) && popIndices.includes(idx);

      function buildToken(isMini) {
        const token = document.createElement('div');
        token.className = `${isMini ? 'mini-obj' : 'obj-token'} ${done ? 'obj-done' : ''} ${isMini && shouldPop ? 'mini-pop' : ''}`;
        if (isMini) token.dataset.objIdx = `${idx}`;

        const iconSize = isMini ? 22 : 28;
        const iconWrap = document.createElement('span');
        iconWrap.className = 'obj-token-icon';
        if (obj.type === 'color') {
          const gem = document.createElement('span');
          gem.className = 'obj-gem-cube';
          gem.style.background = getColorDef(obj.color).css;
          iconWrap.appendChild(gem);
        } else if (obj.type === 'shell') {
          iconWrap.innerHTML = ICONS.shell(worldDef.shellType, iconSize);
        } else if (obj.type === 'chest') {
          iconWrap.innerHTML = ICONS.chest(iconSize);
        } else if (obj.type === 'booster') {
          iconWrap.innerHTML = ICONS.booster(iconSize, worldDef.id);
        } else if (obj.type === 'chain') {
          iconWrap.innerHTML = ICONS.chain(iconSize);
        } else if (obj.type === 'vine') {
          iconWrap.innerHTML = ICONS.vine(iconSize);
        } else if (obj.type === 'chameleon') {
          iconWrap.innerHTML = ICONS.chameleon(iconSize);
        } else if (obj.type === 'countdown') {
          iconWrap.innerHTML = ICONS.countdown(iconSize);
        } else if (obj.type === 'portal') {
          iconWrap.innerHTML = ICONS.portal(iconSize);
        } else if (obj.type === 'relic') {
          iconWrap.innerHTML = ICONS.relic(iconSize);
        } else {
          iconWrap.innerHTML = ICONS.anyGem(iconSize);
        }
        token.appendChild(iconWrap);

        if (done) {
          const chk = document.createElement('span');
          chk.className = 'obj-check-wrap';
          chk.innerHTML = ICONS.checkBadge(isMini ? 16 : 20);
          token.appendChild(chk);
        } else {
          const badge = document.createElement('span');
          badge.className = 'obj-count-badge txt-outline';
          badge.textContent = `${rem}`;
          token.appendChild(badge);
        }
        return token;
      }

      objectivesBarEl.appendChild(buildToken(false));
      miniObjectivesEl.appendChild(buildToken(true));
    });
  }

  function renderRescueBar() {
    if (!levelDef.rescue) {
      rescueBarWrap.classList.add('hidden');
      menuRescuePipEl.classList.add('hidden');
      return;
    }
    rescueBarWrap.classList.remove('hidden');
    const ratio = Math.max(0, Math.min(1, rescueDanger / levelDef.rescue.maxDanger));
    rescueEmblemEl.innerHTML = ICONS.hazard(worldDef.key, 22);
    rescueLabelEl.textContent = worldDef.hazardName;
    rescueFillEl.style.width = `${Math.round(ratio * 100)}%`;
    rescueFillEl.style.background = worldDef.hazardColor;
    rescueBarWrap.classList.toggle('rescue-critical', ratio >= 0.62);
    menuRescuePipEl.classList.toggle('hidden', ratio < 0.45);
  }

  function buildMini3DCubeSvg(rgb) {
    const r = Math.round((rgb[0] || 0.8) * 255);
    const g = Math.round((rgb[1] || 0.6) * 255);
    const b = Math.round((rgb[2] || 0.2) * 255);
    const cl = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const topCol   = `rgb(${cl(r * 1.22 + 38)},${cl(g * 1.22 + 38)},${cl(b * 1.22 + 38)})`;
    const leftCol  = `rgb(${cl(r * 0.96)},${cl(g * 0.96)},${cl(b * 0.96)})`;
    const rightCol = `rgb(${cl(r * 0.64)},${cl(g * 0.64)},${cl(b * 0.64)})`;
    return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <polygon points="14,3 24.5,8.6 14,14.2 3.5,8.6" fill="${topCol}" stroke="#FFF5C8" stroke-width="1.1" stroke-linejoin="round"/>
      <polygon points="3.5,8.6 14,14.2 14,25.2 3.5,19.6" fill="${leftCol}" stroke="#4A2105" stroke-width="1.1" stroke-linejoin="round"/>
      <polygon points="24.5,8.6 14,14.2 14,25.2 24.5,19.6" fill="${rightCol}" stroke="#4A2105" stroke-width="1.1" stroke-linejoin="round"/>
      <polygon points="14,6.2 18.2,8.6 14,11 9.8,8.6" fill="#FFFFFF" opacity="0.52"/>
    </svg>`;
  }

  function renderNextQueue() {
    nextQueueEl.innerHTML = '';
    for (let i = 0; i < nextQueue.length; i++) {
      const def = getColorDef(nextQueue[i]);
      const cubeWrap = document.createElement('span');
      cubeWrap.className = 'next-iso-cube';
      cubeWrap.innerHTML = buildMini3DCubeSvg(def.rgb);
      nextQueueEl.appendChild(cubeWrap);
    }
  }

  function renderKingMeter(flash = false) {
    clearMeterEl.innerHTML = '';
    const pct = kingReady ? 100 : Math.round((kingCharge / KING_CHARGE_MAX) * 100);
    if (scepterLiquidFillEl) scepterLiquidFillEl.style.height = `${pct}%`;
    if (scepterRingProgEl) scepterRingProgEl.style.strokeDashoffset = `${(188.5 * (1 - pct / 100)).toFixed(1)}`;
    if (scepterPctLabelEl) scepterPctLabelEl.textContent = kingReady ? 'HAZIR!' : `${kingCharge}/${KING_CHARGE_MAX}`;
    if (flash && scepterOrbBtn) {
      scepterOrbBtn.style.animation = 'none';
      void scepterOrbBtn.offsetWidth;
      scepterOrbBtn.style.animation = '';
    }
    scepterOrbBtn.classList.toggle('ready', kingReady);
    kingReadyRibbonEl.classList.toggle('hidden', !kingReady);
    kingPanelEl.classList.toggle('king-power-ready', kingReady);
    if (foxCallBadgeEl) foxCallBadgeEl.classList.toggle('is-ready', kingReady);
  }

  function updateSoundButton() {
    soundBtn.innerHTML = `${ICONS.sound(progress.sound, 16)}<span class="txt-outline">${progress.sound ? 'Ses' : 'Sessiz'}</span>`;
    soundBtn.style.opacity = progress.sound ? '1' : '0.78';
    if (bookSoundBtn) {
      bookSoundBtn.innerHTML = ICONS.bookGear(progress.sound, 23);
      bookSoundBtn.title = progress.sound ? 'Ses: Açık (kapatmak için tıkla)' : 'Ses: Kapalı (açmak için tıkla)';
    }
    if (lobbySoundBtn) {
      lobbySoundBtn.innerHTML = ICONS.sound(progress.sound, 16);
      lobbySoundBtn.style.opacity = progress.sound ? '1' : '0.74';
    }
  }

  function getEffectiveMaxMoves() {
    return runMaxMoves;
  }

  function renderMovesCrest() {
    if (isEndlessMode) {
      movesCrestEl.classList.remove('hidden', 'moves-low');
      movesCrestEl.classList.add('moves-unlimited');
      if (movesCrestLabelEl) movesCrestLabelEl.textContent = 'DÜNYA';
      movesLeftNumEl.textContent = `${endlessWorldStep}`;
      return;
    }
    const maxM = getEffectiveMaxMoves();
    movesCrestEl.classList.remove('hidden');
    if (!maxM) {
      if (movesCrestLabelEl) movesCrestLabelEl.textContent = 'BÖLÜM';
      movesLeftNumEl.textContent = `${levelDef.id}`;
      movesCrestEl.classList.add('moves-unlimited');
      movesCrestEl.classList.remove('moves-low');
      return;
    }
    const left = Math.max(0, maxM - movesUsed);
    if (movesCrestLabelEl) movesCrestLabelEl.textContent = 'HAMLE';
    movesLeftNumEl.textContent = `${left}`;
    movesCrestEl.classList.remove('moves-unlimited');
    movesCrestEl.classList.toggle('moves-low', left <= 4);
  }

  function renderStreakPlaque() {
    const s = progress.winStreak || 0;
    menuStreakTitleEl.textContent = `Galibiyet Serisi: ${s}`;
    menuStreakPlaqueEl.classList.toggle('streak-active', s >= 1);
    if (s === 0) {
      menuStreakSubEl.textContent = '1: Yıldırım · 2: Bomba · 3+: Joker + Asa';
    } else if (s === 1) {
      menuStreakSubEl.textContent = 'Aktif Hediye: Yıldırım · Sıradaki: Güneş Bombası';
    } else if (s === 2) {
      menuStreakSubEl.textContent = 'Aktif Hediye: Bomba · Sıradaki: Joker + Asa!';
    } else {
      menuStreakSubEl.textContent = 'MAKSİMUM SERİ! Joker + Yarı Dolu Altın Asa';
    }
  }

  function renderToolbelt() {
    const tools = getActiveTools();
    hammerCountEl.textContent = `${tools.hammer}`;
    shuffleCountEl.textContent = `${tools.shuffle}`;
    const canUse = levelStatus === 'playing';
    hammerBtn.disabled = !canUse || tools.hammer <= 0;
    shuffleBtn.disabled = !canUse || tools.shuffle <= 0;
    hammerBtn.classList.toggle('tool-armed', hammerMode);
    stageWrap.classList.toggle('hammer-aim', hammerMode);
  }

  function renderComboFlame(pop = false) {
    if (sceneEl) sceneEl.classList.toggle('fever-active', feverTurnsLeft > 0);
    if (feverTurnsLeft > 0) {
      comboFlameBadgeEl.classList.remove('hidden');
      comboFlameBadgeEl.classList.add('flame-hot', 'fever-super');
      comboFlameTextEl.textContent = `ATEŞ x2 · ${feverTurnsLeft}`;
      if (pop) {
        comboFlameBadgeEl.style.animation = 'none';
        void comboFlameBadgeEl.offsetWidth;
        comboFlameBadgeEl.style.animation = '';
      }
      return;
    }
    comboFlameBadgeEl.classList.remove('fever-super');
    if (comboStreak < 2) {
      comboFlameBadgeEl.classList.add('hidden');
      return;
    }
    comboFlameBadgeEl.classList.remove('hidden');
    const isHot = comboStreak >= 3;
    comboFlameBadgeEl.classList.toggle('flame-hot', isHot);
    comboFlameTextEl.textContent = isHot ? `ALEV x${comboStreak}!` : `KOMBO x${comboStreak}`;
    if (pop) {
      comboFlameBadgeEl.style.animation = 'none';
      void comboFlameBadgeEl.offsetWidth;
      comboFlameBadgeEl.style.animation = '';
    }
  }

  function activateFeverMode(turns = 3) {
    feverTurnsLeft = Math.max(feverTurnsLeft, turns);
    renderComboFlame(true);
    vfx.spawnFeverBurst();
    vfx.spawnFloatingText(0, 0, 'ATEŞ MODU x2!', 'fire', 1.24);
    playRoyalTrumpet();
    triggerShake(0.20);
    haptic([18, 22, 30]);
    showToast(`ATEŞ MODU! ${feverTurnsLeft} HAMLE x2 GÜÇ!`);
    triggerKingReaction('ecstatic', `ATEŞ MODU AÇILDI! ${feverTurnsLeft} hamle boyunca 2x hasar, 2x asa ve 2x skor!`, 1900, 12);
  }

  function addEndlessScore(basePoints) {
    if (!isEndlessMode || !basePoints || basePoints <= 0) return;
    const mult = feverTurnsLeft > 0 ? 2 : 1;
    const hallMult = hasHallUpgrade('chandelier') ? 1.15 : 1;
    const gained = Math.round(basePoints * mult * hallMult);
    endlessScore += gained;

    if (endlessScore > (progress.endlessBest || 0)) {
      const wasFirstBreak = !endlessNewBestRun && (progress.endlessBest || 0) > 0;
      progress.endlessBest = endlessScore;
      endlessNewBestRun = true;
      saveProgress();
      if (wasFirstBreak) {
        playQuestClaim();
        showToast('YENİ MARATON REKORU!');
      }
    }

    // Live World Transition every threshold (1500, 3350, 5550, ...)
    while (endlessScore >= endlessNextWorldAt) {
      endlessWorldStep++;
      const stepDelta = 1500 + (endlessWorldStep - 2) * 350;
      endlessNextWorldAt += stepDelta;
      if (endlessWorldStep > (progress.endlessBestWorld || 1)) {
        progress.endlessBestWorld = endlessWorldStep;
        saveProgress();
      }
      const nextW = WORLDS[(endlessWorldStep - 1) % WORLDS.length];
      levelDef.world = nextW.id;
      if (endlessWorldStep >= 4) {
        levelDef.colorCount = 5;
        levelDef.colors = [1, 2, 3, 4, 5];
      }
      applyWorldTheme(nextW);

      // Award +1 Hammer or +1 Shuffle on every new World milestone!
      if (endlessWorldStep % 2 === 0) {
        runTools.hammer = Math.min(9, runTools.hammer + 1);
      } else {
        runTools.shuffle = Math.min(9, runTools.shuffle + 1);
      }
      renderToolbelt();

      // Drop a surprise Treasure Chest every 2nd world shift for bonus Rainbow Jokers!
      if (endlessWorldStep % 2 === 1) {
        const empty = getEmptyCells();
        if (empty.length > 0) {
          const slot = empty[Math.floor(Math.random() * empty.length)];
          const chest = { id: nextTileId++, kind: 'chest', color: 0, shell: 0, hp: 2, row: slot.r, col: slot.c };
          grid[slot.r][slot.c] = chest;
          spawnHopAnim(chest, slot.r, slot.c, 90);
        }
      }

      vfx.spawnShuffleSwirl();
      vfx.spawnFloatingText(0, 0, `${nextW.shortName.toUpperCase()}!`, 'gold', 1.20);
      playRoyalTrumpet();
      haptic([18, 26, 36]);
      showToast(`DÜNYA ${endlessWorldStep}: ${nextW.shortName.toUpperCase()}! +1 ARAÇ!`);
      triggerKingReaction('ecstatic', `${nextW.name} diyarına ulaştık! +1 araç kazandın!`, 1850, 10);
    }

    renderObjectives();
    renderMovesCrest();
  }

  function updateUndoButton() {
    const isDisabled = history.length === 0 || levelStatus !== 'playing';
    undoBtn.disabled = isDisabled;
    if (hudUndoBtn) hudUndoBtn.disabled = isDisabled;
    renderToolbelt();
  }

  // ---- Objective & Charge Accounting (With Illuminated Gold x2 Floor Tile Multiplier!) ----
  function recordObjective(type, colorId = 0, amount = 1, srcRow = null, srcCol = null) {
    let effAmount = amount;
    let triggeredGold2x = false;
    if (
      srcRow !== null && srcCol !== null &&
      isGoldTile(srcRow, srcCol) &&
      (type === 'gem' || type === 'shell' || type === 'chain' || type === 'vine' || type === 'chest' || type === 'chameleon' || type === 'countdown')
    ) {
      effAmount = amount * 2;
      triggeredGold2x = true;
    }
    const hitIndices = [];
    for (let i = 0; i < levelDef.objectives.length; i++) {
      const obj = levelDef.objectives[i];
      if (objProgress[i] >= obj.count) continue;
      if (
        (obj.type === 'any' && type === 'gem') ||
        (obj.type === 'color' && type === 'gem' && obj.color === colorId) ||
        (obj.type === type && type !== 'color' && type !== 'any')
      ) {
        objProgress[i] = Math.min(obj.count, objProgress[i] + effAmount);
        hitIndices.push(i);
      }
    }
    if (triggeredGold2x && hitIndices.length) {
      const now = performance.now();
      if (now - lastGold2xToastAt > 260) {
        lastGold2xToastAt = now;
        const gp = cellXZ(srcRow, srcCol);
        vfx.spawnFloatingText(gp.x, gp.z, 'x2 ALTIN!', 'gold', 0.96);
        playGoldCoinDrop();
      }
    }
    if (hitIndices.length) {
      renderObjectives(hitIndices);
      if (srcRow !== null && srcCol !== null) {
        const p = cellXZ(srcRow, srcCol);
        const orbColor =
          type === 'gem' && colorId ? rgbToRgba(getColorDef(colorId).rgb, 0.90) :
          type === 'shell' ? rgbToRgba(worldDef.shellRgb, 0.92) :
          type === 'vine' ? 'rgba(74, 222, 128, 0.94)' :
          type === 'chain' ? 'rgba(203, 213, 225, 0.94)' :
          type === 'portal' ? 'rgba(232, 121, 249, 0.94)' :
          type === 'countdown' ? 'rgba(248, 113, 113, 0.94)' :
          type === 'booster' ? 'rgba(56, 189, 248, 0.92)' :
          'rgba(250, 204, 21, 0.94)';
        hitIndices.forEach((idx) => {
          const targetEl = miniObjectivesEl.querySelector(`[data-obj-idx="${idx}"]`);
          vfx.spawnCollectOrb(p.x, p.z, targetEl, orbColor, () => {
            const curEl = miniObjectivesEl.querySelector(`[data-obj-idx="${idx}"]`);
            if (curEl) {
              curEl.classList.remove('obj-hit-pop');
              void curEl.offsetWidth;
              curEl.classList.add('obj-hit-pop');
              setTimeout(() => curEl.classList.remove('obj-hit-pop'), 320);
            }
            haptic(6);
          });
        });
        ensureLoop();
      }
    }
  }

  function addKingCharge(colorId, amount) {
    if (kingReady) return false;
    const effAmount = feverTurnsLeft > 0 ? amount * 2 : amount;
    let justReady = false;
    for (let i = 0; i < effAmount; i++) {
      kingCharge = Math.min(KING_CHARGE_MAX, kingCharge + 1);
      kingChargeColors.push(colorId || 1);
      if (kingCharge >= KING_CHARGE_MAX && !kingReady) {
        kingReady = true;
        justReady = true;
      }
    }
    renderKingMeter(justReady);
    if (justReady) {
      playFanfare(true);
      showToast('ALTIN ASA HAZIR!');
      triggerKingReaction('cheer', 'ready', 2200, 8);
      setTimeout(() => updateCoachGuide(), 260);
    }
    return justReady;
  }

  function allObjectivesMet() {
    if (isEndlessMode) return false;
    return levelDef.objectives.every((obj, idx) => (objProgress[idx] || 0) >= obj.count);
  }

  // ---- Smart Anti-Frustration Color Spawner (Scales by Level Difficulty + Invisible Pity) ----
  function getLevelAssistFactor() {
    const base = typeof levelDef.assist === 'number' ? levelDef.assist : 0.70;
    if (isSeededRun()) return base;
    const fails = levelFailStreaks[levelDef.id] || 0;
    const pityBoost = fails >= 2 ? 0.18 : fails === 1 ? 0.08 : 0;
    return Math.max(0.35, Math.min(0.95, base + pityBoost));
  }

  function pickSmartColor() {
    const allowed = getAllowedColors();
    const assist = getLevelAssistFactor();
    const neededColors = [];
    levelDef.objectives.forEach((obj, idx) => {
      if (obj.type === 'color' && (objProgress[idx] || 0) < obj.count && allowed.includes(obj.color)) {
        neededColors.push(obj.color);
      }
    });

    const boardCounts = new Map();
    let gemTotal = 0;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem') {
          gemTotal++;
          boardCounts.set(t.color, (boardCounts.get(t.color) || 0) + 1);
        }
      }
    }

    // Smoothly scales from generous onboarding (assist ~0.90) to strategic late-game (assist ~0.46)
    const objBoost = 2.6 * assist;
    const matchBoost = 2.4 * assist;
    const weights = allowed.map((cid) => {
      let w = 1.0;
      if (neededColors.includes(cid)) w += objBoost;
      const cnt = boardCounts.get(cid) || 0;
      if (gemTotal >= 3 && cnt > 0) w += Math.min(matchBoost, cnt * 0.72 * assist);
      return w;
    });
    const sum = weights.reduce((a, b) => a + b, 0);
    let roll = rand() * sum;
    for (let i = 0; i < allowed.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return allowed[i];
    }
    return allowed[0];
  }

  function refillNextQueue() {
    while (nextQueue.length < 1) nextQueue.push(pickSmartColor());
    renderNextQueue();
  }

  function getEmptyCells() {
    const empty = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (!grid[r][c]) empty.push({ r, c });
      }
    }
    return empty;
  }

  // ---- Visual FX Spawners ----
  function spawnShatterFX(row, col, rgb, shardCount = 9, ringScale = 1.9, skipGemPop = false) {
    const now = performance.now();
    const p = cellXZ(row, col);
    if (!skipGemPop && vfx.spawnGemPopFX) {
      vfx.spawnGemPopFX(p.x, p.z, rgb, shardCount >= 11 ? 2 : 1);
    }
    ringAnims.push({ x: p.x, z: p.z, rgb, start: now, duration: 340, scale: 0.55, maxScale: ringScale, alpha: 0.92 });
    for (let i = 0; i < shardCount; i++) {
      const ang = (Math.PI * 2 * i) / shardCount + (Math.random() - 0.5) * 0.55;
      const spd = 1.55 + Math.random() * 2.25;
      shardAnims.push({
        x: p.x + (Math.random() - 0.5) * 0.28,
        y: HALF_S + (Math.random() - 0.3) * 0.24,
        z: p.z + (Math.random() - 0.5) * 0.28,
        vx: Math.cos(ang) * spd,
        vy: 2.7 + Math.random() * 2.8,
        vz: Math.sin(ang) * spd,
        rx: Math.random() * Math.PI, ry: Math.random() * Math.PI, rz: Math.random() * Math.PI,
        vrx: (Math.random() - 0.5) * 14, vry: (Math.random() - 0.5) * 14, vrz: (Math.random() - 0.5) * 14,
        sc: 0.16 + Math.random() * 0.12,
        rgb,
        flash: 0.14,
        start: now,
        duration: 420 + Math.random() * 200
      });
    }
    ensureLoop();
  }

  function spawnBeamFX(row, col, axis) {
    const p = cellXZ(row, col);
    vfx.spawnLightningBolt(p.x, p.z, axis, BOARD_SPAN / 2);
    playLightningZap();
    ensureLoop();
  }

  function spawnHopAnim(tile, row, col, delayMs = 0) {
    const now = performance.now();
    const p = cellXZ(row, col);
    hopAnims.push({
      tile, row, col,
      start: now + delayMs,
      duration: 260,
      started: delayMs <= 0,
      pose: {
        x: p.x, y: HALF_S, z: p.z,
        rx: 0, ry: 0, rz: 0, sx: 0.25, sy: 0.25, sz: 0.25,
        kind: tile.kind, color: tile.color, shell: tile.shell || tile.hp || 0,
        chained: Boolean(tile.chained), chameleon: Boolean(tile.chameleon), countdown: tile.countdown || 0,
        flash: 0.35
      }
    });
    ensureLoop();
  }

  function spawnFromQueue(count, baseDelayMs) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const empty = getEmptyCells();
      if (!empty.length) break;
      refillNextQueue();
      const color = nextQueue.shift();
      const pick = empty[Math.floor(rand() * empty.length)];
      const tile = { id: nextTileId++, kind: 'gem', color, shell: 0, row: pick.r, col: pick.c };
      grid[pick.r][pick.c] = tile;

      const p = cellXZ(pick.r, pick.c);
      spawnAnims.push({
        tile,
        row: pick.r,
        col: pick.c,
        start: now + baseDelayMs + i * 70,
        duration: 270,
        started: false,
        pose: {
          x: p.x, y: HALF_S + 1.5, z: p.z,
          rx: 0, ry: 0, rz: 0, sx: 0.3, sy: 0.3, sz: 0.3,
          kind: 'gem', color, shell: 0, flash: 0
        }
      });
    }
    refillNextQueue();
    ensureLoop();
  }

  // ---- Obstacle & 500-Level Mechanic Helpers (Shells, Chains, Vines, Relics, Chests!) ----
  let vineClearedThisTurn = false;

  function hitShellAt(r, c) {
    const t = grid[r][c];
    if (!t || t.kind !== 'gem' || !t.shell || t.shell <= 0) return false;
    t.shell -= 1;
    recordObjective('shell', 0, 1, r, c);
    recordQuest('obstacle', 1);
    addEndlessScore(110);
    const glacierBonus = getActiveFoxSkin().id === 'glacier';
    const palmBonus = hasHallUpgrade('palms') ? 1 : 0;
    addKingCharge(t.color, (glacierBonus ? 2 : 1) + palmBonus);
    if (glacierBonus) {
      const gp = cellXZ(r, c);
      vfx.spawnFloatingText(gp.x, gp.z, 'BUZUL +1 ASA!', 'prism', 0.86);
    }
    playCrackSound();
    haptic(16);
    const sp = cellXZ(r, c);
    if (vfx.spawnShellShatterFX) vfx.spawnShellShatterFX(sp.x, sp.z, worldDef.shellRgb, worldDef.id);
    spawnShatterFX(r, c, worldDef.shellRgb, 7, 1.35, true);
    spawnHopAnim(t, r, c, 0);
    return true;
  }

  function hitChainAt(r, c) {
    const t = grid[r][c];
    if (!t || t.kind !== 'gem' || !t.chained) return false;
    t.chained = false;
    recordObjective('chain', 0, 1, r, c);
    recordQuest('obstacle', 1);
    const glacierBonus = getActiveFoxSkin().id === 'glacier';
    const palmBonus = hasHallUpgrade('palms') ? 1 : 0;
    addKingCharge(t.color, (glacierBonus ? 2 : 1) + palmBonus);
    if (glacierBonus) {
      const gp = cellXZ(r, c);
      vfx.spawnFloatingText(gp.x, gp.z, 'BUZUL +1 ASA!', 'prism', 0.86);
    }
    playCrackSound();
    haptic(16);
    const p = cellXZ(r, c);
    vfx.spawnChainBreak(p.x, p.z);
    spawnShatterFX(r, c, [0.76, 0.82, 0.88], 8, 1.45);
    spawnHopAnim(t, r, c, 0);
    showToast('ZİNCİR KIRILDI!');
    return true;
  }

  function hitVineAt(r, c) {
    const t = grid[r][c];
    if (!t || t.kind !== 'vine') return false;
    grid[r][c] = null;
    vineClearedThisTurn = true;
    recordObjective('vine', 0, 1, r, c);
    recordQuest('obstacle', 1);
    addKingCharge(5, 1 + (hasHallUpgrade('palms') ? 1 : 0));
    playCrackSound();
    haptic(14);
    const p = cellXZ(r, c);
    vfx.spawnVineBurst(p.x, p.z);
    spawnShatterFX(r, c, [0.22, 0.84, 0.34], 9, 1.55);
    // Guarantee zero softlock: if all vines are wiped from board, auto-finish any vine objective!
    let anyVineLeft = false;
    for (let rr = 0; rr < SIZE && !anyVineLeft; rr++) {
      for (let cc = 0; cc < SIZE && !anyVineLeft; cc++) {
        if (grid[rr][cc] && grid[rr][cc].kind === 'vine') anyVineLeft = true;
      }
    }
    if (!anyVineLeft) {
      levelDef.objectives.forEach((obj, idx) => {
        if (obj.type === 'vine' && objProgress[idx] < obj.count) {
          objProgress[idx] = obj.count;
          renderObjectives([idx]);
        }
      });
    }
    return true;
  }

  function checkRelicEscapes() {
    let escaped = 0;
    for (let c = 0; c < SIZE; c++) {
      const t = grid[SIZE - 1][c];
      if (t && t.kind === 'relic') {
        grid[SIZE - 1][c] = null;
        escaped++;
        const p = cellXZ(SIZE - 1, c);
        vfx.spawnRelicEscape(p.x, p.z);
        spawnShatterFX(SIZE - 1, c, [1.0, 0.84, 0.25], 14, 2.2);
        playRoyalTrumpet();
        playCoinShimmer();
        haptic([18, 28, 36]);
        recordObjective('relic', 0, 1, SIZE - 1, c);
        addKingCharge(1, 3);
        showToast('KRALİYET TAŞI KURTARILDI!');
        triggerKingReaction('ecstatic', 'Harika! Kraliyet Taşı hazineye ulaştı!', 1500, 10);
      }
    }
    return escaped;
  }

  function recordSpecialGemClear(tile, r, c) {
    if (!tile) return;
    if (tile.chameleon) recordObjective('chameleon', 0, 1, r, c);
    if (tile.countdown > 0) {
      recordObjective('countdown', 0, 1, r, c);
      addKingCharge(tile.color || 1, 2);
      showToast('SAATLİ KÜP ETKİSİZ!');
    }
  }

  function hitChestAt(r, c) {
    const t = grid[r][c];
    if (!t || t.kind !== 'chest') return false;
    t.hp = (t.hp || 2) - 1;
    playCrackSound();
    haptic(16);
    const cp = cellXZ(r, c);
    if (vfx.spawnChestOpenFX) vfx.spawnChestOpenFX(cp.x, cp.z, t.hp <= 0);
    spawnShatterFX(r, c, [0.98, 0.80, 0.25], 9, 1.55, true);
    if (t.hp <= 0) {
      // Treasure Chest bursts open -> turns into a Rainbow Joker Gem!!
      recordObjective('chest', 0, 1, r, c);
      recordQuest('obstacle', 1);
      addCoins(20);
      addEndlessScore(260);
      addKingCharge(1, 2);
      playFanfare(true);
      playCoinShimmer();
      haptic([20, 26, 32]);
      triggerShake(0.18);
      showToast('HAZİNE AÇILDI! JOKER!');
      triggerKingReaction('ecstatic', 'chest', 1800, 10);
      const jokerTile = { id: nextTileId++, kind: 'joker', color: 0, shell: 0, row: r, col: c };
      grid[r][c] = jokerTile;
      spawnHopAnim(jokerTile, r, c, 40);
    } else {
      showToast('SANDIK ÇATLADI!');
      spawnHopAnim(t, r, c, 0);
    }
    return true;
  }

  function splashDamageNeighbors(cells, canBreakChest = true) {
    const visited = new Set();
    let hits = 0;
    let bouncedChest = false;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let i = 0; i < cells.length; i++) {
      const [r, c] = cells[i];
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0];
        const nc = c + dirs[d][1];
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;
        const key = `${nr},${nc}`;
        if (visited.has(key)) continue;
        visited.add(key);
        const nt = grid[nr][nc];
        if (!nt) continue;
        if (nt.kind === 'chest') {
          if (canBreakChest) {
            if (hitChestAt(nr, nc)) hits++;
          } else {
            bouncedChest = true;
            playBumpSound();
            spawnHopAnim(nt, nr, nc, 0);
          }
        } else if (nt.kind === 'vine') {
          if (hitVineAt(nr, nc)) hits++;
        } else if (nt.kind === 'gem' && nt.chained) {
          if (hitChainAt(nr, nc)) hits++;
        } else if (nt.kind === 'gem' && nt.shell > 0) {
          if (hitShellAt(nr, nc)) hits++;
        }
      }
    }
    if (bouncedChest) {
      showToast('SANDIK İÇİN 3’LÜ VEYA GÜÇ KÜPÜ GEREK!');
    }
    return hits;
  }

  // ---- 10-Kingdom Interactive Boss Battle Engine ----
  const BOSS_ROSTER = {
    1:  { name: 'Kum Firavunu',            curse: 'shell',     color: 'rgba(250, 204, 21, 0.92)' },
    2:  { name: 'Buzul Devi',              curse: 'shell',     color: 'rgba(125, 211, 252, 0.92)' },
    3:  { name: 'Lav Ejderhası',           curse: 'countdown', color: 'rgba(251, 146, 60, 0.92)' },
    4:  { name: 'Derinlik Leviathanı',     curse: 'chain',     color: 'rgba(45, 212, 191, 0.92)' },
    5:  { name: 'Fırtına Kartalı',         curse: 'chain',     color: 'rgba(253, 224, 71, 0.92)' },
    6:  { name: 'Gece Sihirbazı',          curse: 'chameleon', color: 'rgba(244, 114, 182, 0.92)' },
    7:  { name: 'Kadim Orman Golemi',      curse: 'vine',      color: 'rgba(74, 222, 128, 0.92)' },
    8:  { name: 'Büyük Saatçi Otomatı',    curse: 'countdown', color: 'rgba(245, 158, 11, 0.92)' },
    9:  { name: 'Ametist Kristal Ejderi',  curse: 'chain',     color: 'rgba(232, 121, 249, 0.92)' },
    10: { name: 'Sonsuz Kozmos Hükümdarı', curse: 'mixed',     color: 'rgba(254, 240, 138, 0.95)' }
  };

  function initBossForLevel() {
    if (isSeededRun() || !(levelDef.difficulty === 'boss' || levelDef.id === 10)) {
      bossState = null;
      renderBossBar();
      return;
    }
    const wId = levelDef.world || 1;
    const def = BOSS_ROSTER[wId] || BOSS_ROSTER[1];
    const isMega50 = levelDef.id % 50 === 0;
    const maxHp = levelDef.id === 10
      ? 65
      : isMega50
        ? Math.min(240, 115 + Math.floor(levelDef.id / 50) * 14)
        : Math.min(160, 82 + wId * 8);
    bossState = {
      active: true,
      worldId: wId,
      name: def.name,
      curse: def.curse,
      color: def.color,
      hp: maxHp,
      maxHp,
      atkEvery: 4,
      atkLeft: 4
    };
    renderBossBar();
  }

  function renderBossBar() {
    if (!bossBarWrap) return;
    if (!bossState || !bossState.active) {
      bossBarWrap.classList.add('hidden');
      return;
    }
    bossBarWrap.classList.remove('hidden');
    if (bossCrestSlot) bossCrestSlot.innerHTML = ICONS.bossCrest(bossState.worldId, 30);
    if (bossNameEl) bossNameEl.textContent = bossState.name;
    const curHp = Math.max(0, Math.round(bossState.hp));
    if (bossHpTextEl) bossHpTextEl.textContent = `${curHp} / ${bossState.maxHp}`;
    if (bossHpFillEl) bossHpFillEl.style.width = `${Math.max(0, Math.min(100, (curHp / bossState.maxHp) * 100))}%`;
    if (bossAtkNumEl) bossAtkNumEl.textContent = `${bossState.atkLeft}`;
    if (bossAtkBadgeEl) bossAtkBadgeEl.classList.toggle('atk-urgent', bossState.atkLeft <= 1);
  }

  function damageBoss(amount, fromR = 1, fromC = 1, colorCss = null) {
    if (!bossState || !bossState.active || bossState.hp <= 0 || amount <= 0) return;
    const isFever = feverTurnsLeft > 0;
    const isVolcano = getActiveFoxSkin().id === 'volcano';
    let effDmg = isFever ? amount * 2 : amount;
    if (isVolcano) effDmg = Math.ceil(effDmg * 1.20);
    if (hasHallUpgrade('banners')) effDmg = Math.ceil(effDmg * 1.15);
    bossState.hp = Math.max(0, bossState.hp - effDmg);
    const p = cellXZ(fromR, fromC);
    vfx.spawnBossHitBolt(p.x, p.z, bossBarWrap, colorCss || bossState.color);
    if (effDmg >= 24) {
      spawnFoxStaffFlash();
      vfx.spawnFoxStaffBeam(kingBtn, p.x, p.z, colorCss || bossState.color);
    }
    renderBossBar();
    if (bossBarWrap) {
      bossBarWrap.classList.remove('boss-hit');
      void bossBarWrap.offsetWidth;
      bossBarWrap.classList.add('boss-hit');
      const pop = document.createElement('span');
      pop.className = 'boss-dmg-float';
      pop.textContent = isFever ? `-${effDmg} x2!` : (isVolcano ? `-${effDmg}!` : `-${effDmg}`);
      bossBarWrap.appendChild(pop);
      setTimeout(() => pop.remove(), 780);
    }
    if (bossState.hp <= 0) {
      objProgress = levelDef.objectives.map((o) => o.count);
      renderObjectives();
      showToast(`${bossState.name.toUpperCase()} YENİLDİ!`);
      vfx.spawnFloatingText(0, 0, 'BOSS YENİLDİ!', 'gold', 1.24);
      triggerCamPunch(0.076);
      playRoyalTrumpet();
    }
  }

  function tickBossCounterAttack() {
    if (!bossState || !bossState.active || bossState.hp <= 0 || levelStatus !== 'playing') return;
    bossState.atkLeft -= 1;
    if (bossState.atkLeft > 0) {
      renderBossBar();
      return;
    }
    bossState.atkLeft = bossState.atkEvery;
    renderBossBar();

    const freeGems = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem' && !t.shell && !t.chained && !t.countdown) freeGems.push({ r, c, t });
      }
    }
    const emptyCells = getEmptyCells();
    if (!freeGems.length && !emptyCells.length) return;

    if (bossBarWrap) {
      bossBarWrap.classList.add('boss-attacking');
      setTimeout(() => bossBarWrap.classList.remove('boss-attacking'), 460);
    }
    playBoomSound(false);
    triggerShake(0.20);
    haptic([20, 20, 24]);

    let curse = bossState.curse;
    if (curse === 'mixed') {
      const pool = ['shell', 'chain', 'countdown'];
      curse = pool[movesUsed % pool.length];
    }

    if (curse === 'vine' && emptyCells.length > 0) {
      const pick = emptyCells[Math.floor(rand() * emptyCells.length)];
      const p = cellXZ(pick.r, pick.c);
      vfx.spawnBossCounterBolt(bossBarWrap, p.x, p.z, bossState.color);
      const newVine = { id: nextTileId++, kind: 'vine', color: 0, shell: 0, row: pick.r, col: pick.c };
      grid[pick.r][pick.c] = newVine;
      spawnHopAnim(newVine, pick.r, pick.c, 160);
      showToast(`${bossState.name.toUpperCase()} SARMAŞIK ATTI!`);
    } else if (freeGems.length > 0) {
      const pick = freeGems[Math.floor(rand() * freeGems.length)];
      const p = cellXZ(pick.r, pick.c);
      vfx.spawnBossCounterBolt(bossBarWrap, p.x, p.z, bossState.color);
      if (curse === 'chain') {
        pick.t.chained = true;
        showToast(`${bossState.name.toUpperCase()} ZİNCİRLEDİ!`);
      } else if (curse === 'countdown') {
        pick.t.countdown = 5;
        showToast(`${bossState.name.toUpperCase()} SAATLİ KÜP ATTI!`);
      } else if (curse === 'chameleon') {
        pick.t.chameleon = true;
        showToast(`${bossState.name.toUpperCase()} RENK BÜYÜSÜ YAPTI!`);
      } else {
        pick.t.shell = 1;
        showToast(`${bossState.name.toUpperCase()} KABUK ATTI!`);
      }
      spawnHopAnim(pick.t, pick.r, pick.c, 160);
    }
    triggerKingReaction('panic', `${bossState.name} saldırdı! Güçlü kombolarla karşılık ver!`, 1600, 0);
  }

  // ---- 2x2 Square Auto-Craft into 3D Winged Golden Seeker ----
  function tryCraft2x2Seeker() {
    if (levelStatus !== 'playing') return 0;
    for (let r = 0; r < SIZE - 1; r++) {
      for (let c = 0; c < SIZE - 1; c++) {
        const a = grid[r][c], b = grid[r][c + 1], d = grid[r + 1][c], e = grid[r + 1][c + 1];
        if (!a || !b || !d || !e) continue;
        if (a.kind !== 'gem' || b.kind !== 'gem' || d.kind !== 'gem' || e.kind !== 'gem') continue;
        if (a.shell || b.shell || d.shell || e.shell || a.chained || b.chained || d.chained || e.chained) continue;
        if (a.color === b.color && a.color === d.color && a.color === e.color) {
          const colId = a.color;
          const cRgb = getColorDef(colId).rgb;
          [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]].forEach(([rr, cc]) => {
            const gt = grid[rr][cc];
            recordSpecialGemClear(gt, rr, cc);
            grid[rr][cc] = null;
            spawnShatterFX(rr, cc, cRgb, 6, 1.5);
          });
          recordObjective('gem', colId, 4, r, c);
          recordQuest('clear', 4);
          addEndlessScore(220);
          addKingCharge(colId, 4);
          const seekerTile = { id: nextTileId++, kind: 'seeker', color: 0, shell: 0, row: r, col: c };
          grid[r][c] = seekerTile;
          spawnHopAnim(seekerTile, r, c, 40);
          const sp = cellXZ(r, c);
          vfx.spawnFloatingText(sp.x, sp.z, '2x2 ALTIN ARAYICI!', 'gold', 1.14);
          playPrismHarp();
          triggerHitStop(44);
          triggerShake(0.16);
          damageBoss(16, r, c, 'rgba(250, 204, 21, 0.92)');
          showToast('2x2 KARE! ALTIN ARAYICI!');
          triggerKingReaction('ecstatic', 'Harika 2x2 kare! Altın Arayıcı hedefi bulacak!', 1550, 9);
          return 4;
        }
      }
    }
    return 0;
  }

  // ---- Power Cube Detonation & Chain Reaction Engine ----
  function pickTopObjectiveColorOnBoard() {
    // Prefer an uncompleted color objective that has at least 1 gem on board
    const counts = new Map();
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem') counts.set(t.color, (counts.get(t.color) || 0) + 1);
      }
    }
    for (let i = 0; i < levelDef.objectives.length; i++) {
      const obj = levelDef.objectives[i];
      if (obj.type === 'color' && (objProgress[i] || 0) < obj.count && (counts.get(obj.color) || 0) > 0) {
        return obj.color;
      }
    }
    // Otherwise pick most abundant color on board
    let bestC = getAllowedColors()[0], bestN = -1;
    counts.forEach((n, cid) => { if (n > bestN) { bestN = n; bestC = cid; } });
    return bestC;
  }

  function blastCell(r, c, chainQueue, impactCounter) {
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return;
    const t = grid[r][c];
    if (!t || t.kind === 'hole' || t.kind === 'pillar' || t.kind === 'relic') return;
    if (t.kind === 'chest') {
      if (hitChestAt(r, c)) impactCounter.count += 1;
      return;
    }
    if (t.kind === 'vine') {
      if (hitVineAt(r, c)) impactCounter.count += 1;
      return;
    }
    if (t.kind === 'gem' && t.chained) {
      if (hitChainAt(r, c)) impactCounter.count += 1;
      return;
    }
    if (t.kind === 'gem' && t.shell > 0) {
      if (hitShellAt(r, c)) impactCounter.count += 1;
      return;
    }
    if (isBooster(t)) {
      chainQueue.push({ r, c, tile: t });
      return;
    }
    // Normal gem cleared by a Power Cube booster -> earns Scepter charge!
    grid[r][c] = null;
    recordObjective('gem', t.color, 1, r, c);
    recordSpecialGemClear(t, r, c);
    recordQuest('clear', 1);
    addEndlessScore(35);
    addKingCharge(t.color, 1);
    spawnShatterFX(r, c, getColorDef(t.color).rgb, 8, 1.85);
    impactCounter.count += 1;
  }

  function executeBoosterChain(initialEntries, isUserAction = true) {
    previewBooster = null;
    if (isUserAction) dismissCoach('booster');
    const processedIds = new Set();
    const queue = initialEntries.slice();
    const impact = { count: 0 };
    let stepIndex = 0;

    function runStep() {
      if (!queue.length) {
        if (isUserAction) finalizeTurn(impact.count, true);
        return;
      }
      const entry = queue.shift();
      const { r, c, tile, comboKind } = entry;
      if (!tile || processedIds.has(tile.id)) { runStep(); return; }
      processedIds.add(tile.id);

      // Remove booster from board if still sitting there
      if (grid[r] && grid[r][c] && grid[r][c].id === tile.id) {
        grid[r][c] = null;
      }
      recordObjective('booster', 0, 1, r, c);
      recordQuest('booster', 1);
      addEndlessScore(comboKind ? 380 : 140);
      impact.count += 2;

      const kind = comboKind || tile.kind;
      const nextChains = [];

      if (kind === 'mega_5x5') {
        playBoomSound(true);
        haptic([24, 28, 42]);
        triggerShake(0.32);
        triggerHitStop(58);
        triggerCamPunch(0.068);
        const bp = cellXZ(r, c);
        vfx.spawnBombBlastFX(bp.x, bp.z, true);
        vfx.spawnFloatingText(bp.x, bp.z, 'MEGA PATLAMA!', 'fire', 1.20);
        spawnShatterFX(r, c, [1.0, 0.80, 0.22], 20, 3.6);
        damageBoss(32, r, c, 'rgba(249, 115, 22, 0.95)');
        showToast('MEGA GÜNEŞ PATLAMASI!');
        triggerKingReaction('ecstatic', 'bomb', 1700, 12);
        for (let rr = r - 2; rr <= r + 2; rr++) {
          for (let cc = c - 2; cc <= c + 2; cc++) blastCell(rr, cc, nextChains, impact);
        }
      } else if (kind === 'mega_3x3_cross') {
        playBoomSound(true);
        haptic([24, 28, 44]);
        triggerShake(0.34);
        triggerHitStop(58);
        triggerCamPunch(0.072);
        const bp = cellXZ(r, c);
        for (let d = -1; d <= 1; d++) {
          if (r + d >= 0 && r + d < SIZE) spawnBeamFX(r + d, c, 'h');
          if (c + d >= 0 && c + d < SIZE) spawnBeamFX(r, c + d, 'v');
        }
        vfx.spawnBombBlastFX(bp.x, bp.z, true);
        vfx.spawnFloatingText(bp.x, bp.z, '3x3 SÜPER LAZER!', 'electric', 1.24);
        damageBoss(34, r, c, 'rgba(45, 212, 191, 0.95)');
        showToast('3x3 DEV SÜPER LAZER!');
        triggerKingReaction('ecstatic', 'beam', 1750, 14);
        for (let d = -1; d <= 1; d++) {
          for (let i = 0; i < SIZE; i++) {
            if (r + d >= 0 && r + d < SIZE) blastCell(r + d, i, nextChains, impact);
            if (c + d >= 0 && c + d < SIZE) blastCell(i, c + d, nextChains, impact);
          }
        }
      } else if (kind === 'mega_prism') {
        playPrismHarp();
        playBoomSound(true);
        haptic([24, 28, 44]);
        triggerShake(0.36);
        triggerHitStop(60);
        triggerCamPunch(0.080);
        const originP = cellXZ(r, c);
        vfx.spawnFloatingText(originP.x, originP.z, 'KOZMİK PRİZMA!', 'prism', 1.26);
        vfx.spawnBombBlastFX(originP.x, originP.z, true);
        damageBoss(40, r, c, 'rgba(217, 70, 239, 0.96)');
        showToast('KOZMİK PRİZMA! TÜM TAHTA!');
        triggerKingReaction('ecstatic', 'joker', 1900, 16);
        for (let rr = 0; rr < SIZE; rr++) {
          for (let cc = 0; cc < SIZE; cc++) {
            const tp = cellXZ(rr, cc);
            vfx.spawnRainbowRibbon(originP.x, originP.z, tp.x, tp.z, 'rgba(217, 70, 239, 0.85)');
            blastCell(rr, cc, nextChains, impact);
          }
        }
      } else if (kind === 'joker_bomb' || kind === 'joker_beam') {
        const isBombStorm = kind === 'joker_bomb';
        const targetColor = entry.targetColor || pickTopObjectiveColorOnBoard();
        const targetRgb = getColorDef(targetColor).rgb;
        const originP = cellXZ(r, c);
        const ribbonHue = rgbToRgba(targetRgb, 0.86);
        playPrismHarp();
        haptic([22, 26, 38]);
        triggerShake(0.28);
        triggerHitStop(56);
        triggerCamPunch(0.062);
        vfx.spawnFloatingText(originP.x, originP.z, isBombStorm ? 'PRİZMA BOMBA!' : 'PRİZMA TESLA!', isBombStorm ? 'fire' : 'electric', 1.22);
        damageBoss(34, r, c, ribbonHue);
        showToast(isBombStorm ? 'PRİZMA BOMBA FIRTINASI!' : 'PRİZMA TESLA FIRTINASI!');
        triggerKingReaction('ecstatic', isBombStorm ? 'bomb' : 'beam', 1850, 14);
        let alt = 0;
        for (let rr = 0; rr < SIZE; rr++) {
          for (let cc = 0; cc < SIZE; cc++) {
            const cell = grid[rr][cc];
            if (cell && cell.kind === 'gem' && cell.color === targetColor && !cell.shell && !cell.chained) {
              const tp = cellXZ(rr, cc);
              vfx.spawnRainbowRibbon(originP.x, originP.z, tp.x, tp.z, ribbonHue);
              const newKind = isBombStorm ? 'bomb' : ((alt++ % 2 === 0) ? 'beam_h' : 'beam_v');
              const bTile = { id: nextTileId++, kind: newKind, color: 0, shell: 0, row: rr, col: cc };
              grid[rr][cc] = bTile;
              spawnHopAnim(bTile, rr, cc, 20);
              nextChains.push({ r: rr, c: cc, tile: bTile });
              impact.count += 1;
            }
          }
        }
        if (nextChains.length === 0) {
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) blastCell(r + dr, c + dc, nextChains, impact);
        }
      } else if (kind === 'seeker' || kind === 'seeker_bomb' || kind === 'seeker_beam' || kind === 'seeker_swarm' || kind === 'joker_seeker') {
        const launchCount = kind === 'joker_seeker' ? 4 : kind === 'seeker_swarm' ? 3 : 1;
        const originP = cellXZ(r, c);
        playPrismHarp();
        haptic([18, 22, 26]);
        triggerShake(0.20);
        triggerHitStop(46);
        const callTxt =
          kind === 'joker_seeker' ? 'KRALİYET FİLOSU!' :
          kind === 'seeker_swarm' ? '3x ALTIN FİLO!' :
          kind === 'seeker_bomb'  ? 'ARAYICI BOMBA!' :
          kind === 'seeker_beam'  ? 'ARAYICI TESLA!' :
          'ALTIN ARAYICI!';
        if (stepIndex === 0) {
          vfx.spawnFloatingText(originP.x, originP.z, callTxt, 'gold', launchCount > 1 ? 1.18 : 1.08);
          showToast(callTxt);
          triggerKingReaction('ecstatic', 'combo', 1550, 9);
        }
        damageBoss(launchCount > 1 ? 28 : 18, r, c, 'rgba(250, 204, 21, 0.94)');
        const chosen = new Set([`${r},${c}`]);
        const targets = [];
        for (let k = 0; k < launchCount; k++) {
          const tgt = pickSeekerTarget(chosen);
          if (!tgt) break;
          chosen.add(`${tgt.r},${tgt.c}`);
          targets.push(tgt);
          const tp = cellXZ(tgt.r, tgt.c);
          vfx.spawnSeekerFlight(originP.x, originP.z, tp.x, tp.z, 260 + k * 55);
        }
        targets.forEach((tgt) => {
          const tp = cellXZ(tgt.r, tgt.c);
          if (kind === 'seeker_bomb') {
            playBoomSound(false);
            vfx.spawnBombBlastFX(tp.x, tp.z, false);
            for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) blastCell(tgt.r + dr, tgt.c + dc, nextChains, impact);
          } else if (kind === 'seeker_beam') {
            spawnBeamFX(tgt.r, tgt.c, 'h');
            spawnBeamFX(tgt.r, tgt.c, 'v');
            for (let i = 0; i < SIZE; i++) {
              blastCell(tgt.r, i, nextChains, impact);
              blastCell(i, tgt.c, nextChains, impact);
            }
          } else {
            vfx.spawnHammerStrike(tp.x, tp.z);
            blastCell(tgt.r, tgt.c, nextChains, impact);
            splashDamageNeighbors([[tgt.r, tgt.c]], true);
          }
        });
      } else if (kind === 'mega_cross') {
        haptic([24, 28, 42]);
        triggerShake(0.28);
        triggerHitStop(54);
        triggerCamPunch(0.056);
        const bp = cellXZ(r, c);
        spawnBeamFX(r, c, 'h');
        spawnBeamFX(r, c, 'v');
        vfx.spawnFloatingText(bp.x, bp.z, 'SÜPER KOMBO!', 'electric', 1.18);
        spawnShatterFX(r, c, [0.45, 0.92, 1.0], 16, 2.8);
        damageBoss(28, r, c, 'rgba(45, 212, 191, 0.92)');
        showToast('ÇAPRAZ SÜPER IŞIN!');
        triggerKingReaction('ecstatic', 'beam', 1600, 10);
        for (let i = 0; i < SIZE; i++) {
          blastCell(r, i, nextChains, impact);
          blastCell(i, c, nextChains, impact);
        }
      } else if (kind === 'bomb') {
        playBoomSound(false);
        haptic([24, 28, 42]);
        triggerShake(0.24);
        triggerHitStop(46);
        triggerCamPunch(0.042);
        const bp = cellXZ(r, c);
        vfx.spawnBombBlastFX(bp.x, bp.z, false);
        spawnShatterFX(r, c, [1.0, 0.72, 0.16], 16, 2.9);
        damageBoss(18, r, c, 'rgba(249, 115, 22, 0.92)');
        if (stepIndex === 0) {
          vfx.spawnFloatingText(bp.x, bp.z, 'BOMBA!', 'fire', 1.12);
          showToast('GÜNEŞ BOMBASI!');
          triggerKingReaction('cheer', 'bomb', 1450, 7);
        }
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) blastCell(r + dr, c + dc, nextChains, impact);
        }
      } else if (kind === 'beam_h') {
        haptic([18, 22, 26]);
        triggerShake(0.18);
        triggerHitStop(44);
        triggerCamPunch(0.036);
        const bp = cellXZ(r, c);
        spawnBeamFX(r, c, 'h');
        damageBoss(18, r, c, 'rgba(45, 212, 191, 0.92)');
        if (stepIndex === 0) {
          vfx.spawnFloatingText(bp.x, bp.z, 'TESLA ŞİMŞEĞİ!', 'electric', 1.06);
          showToast('YATAY YILDIRIM!');
          triggerKingReaction('cheer', 'beam', 1400, 6);
        }
        for (let cc = 0; cc < SIZE; cc++) blastCell(r, cc, nextChains, impact);
      } else if (kind === 'beam_v') {
        haptic([18, 22, 26]);
        triggerShake(0.18);
        triggerHitStop(44);
        triggerCamPunch(0.036);
        const bp = cellXZ(r, c);
        spawnBeamFX(r, c, 'v');
        damageBoss(18, r, c, 'rgba(45, 212, 191, 0.92)');
        if (stepIndex === 0) {
          vfx.spawnFloatingText(bp.x, bp.z, 'TESLA ŞİMŞEĞİ!', 'electric', 1.06);
          showToast('DİKEY YILDIRIM!');
          triggerKingReaction('cheer', 'beam', 1400, 6);
        }
        for (let rr = 0; rr < SIZE; rr++) blastCell(rr, c, nextChains, impact);
      } else if (kind === 'joker') {
        const targetColor = entry.targetColor || pickTopObjectiveColorOnBoard();
        const targetRgb = getColorDef(targetColor).rgb;
        const originP = cellXZ(r, c);
        const ribbonHue = `rgba(${Math.round(targetRgb[0]*255)},${Math.round(targetRgb[1]*255)},${Math.round(targetRgb[2]*255)},0.82)`;
        playPrismHarp();
        haptic([18, 22, 26]);
        triggerShake(0.22);
        triggerHitStop(48);
        triggerCamPunch(0.048);
        vfx.spawnFloatingText(originP.x, originP.z, 'ELMAS PRİZMA!', 'prism', 1.14);
        damageBoss(24, r, c, ribbonHue);
        spawnShatterFX(r, c, [1.0, 0.94, 0.72], 14, 2.6);
        showToast('GÖKKUŞAĞI PATLAMASI!');
        triggerKingReaction('ecstatic', 'joker', 1650, 10);
        const clearedPos = [];
        for (let rr = 0; rr < SIZE; rr++) {
          for (let cc = 0; cc < SIZE; cc++) {
            const cell = grid[rr][cc];
            if (cell && cell.kind === 'gem' && cell.color === targetColor) {
              const tp = cellXZ(rr, cc);
              vfx.spawnRainbowRibbon(originP.x, originP.z, tp.x, tp.z, ribbonHue);
              if (cell.chained) {
                hitChainAt(rr, cc);
                impact.count += 1;
              } else if (cell.shell > 0) {
                hitShellAt(rr, cc);
                impact.count += 1;
              } else {
                grid[rr][cc] = null;
                recordObjective('gem', targetColor, 1, rr, cc);
                recordSpecialGemClear(cell, rr, cc);
                recordQuest('clear', 1);
                addKingCharge(targetColor, 1);
                spawnShatterFX(rr, cc, targetRgb, 8, 1.9);
                clearedPos.push([rr, cc]);
                impact.count += 1;
              }
            }
          }
        }
        splashDamageNeighbors(clearedPos);
      }

      nextChains.forEach((nc) => {
        if (!processedIds.has(nc.tile.id)) queue.push(nc);
      });
      stepIndex++;
      if (queue.length > 0) {
        delayedActions.push({ at: performance.now() + 125, fn: runStep });
        ensureLoop();
      } else {
        if (isUserAction) finalizeTurn(impact.count, true);
      }
    }

    runStep();
  }

  // ---- KRAL'IN AKTİF ALTIN ASASI (Unclipped Full-Screen Forked Lightning Bolts + Celestial Strikes!) ----
  function castKingScepter() {
    if (!kingReady || levelStatus !== 'playing') return;
    if (!tutorialOverlayEl.classList.contains('hidden')) return;
    // Never silently drop a Scepter tap while animations are winding down — queue it immediately!
    if (rollAnims.length || vanishAnims.length || pendingClears.length || delayedActions.length) {
      queuedScepterCast = true;
      ensureLoop();
      return;
    }
    queuedScepterCast = false;

    saveSnapshot();
    dismissCoach('scepter');
    hammerMode = false;
    kingReady = false;
    kingCharge = 0;
    kingChargeColors = [];
    renderKingMeter(false);

    triggerKingReaction('cast', 'scepter', 2100, 14);
    spawnFoxStaffFlash();
    clearFoxHint();
    resetIdleHintTimer();
    showToast('KRALIN ALTIN ASASI!');
    recordQuest('scepter', 1);
    playLightningZap();
    playScepterChime(0);
    triggerCamPunch(0.044);
    haptic([18, 25, 24]);

    // Collect ordered magic strike plan: up to 2 chests/vines/chains/shells + up to 3 priority gems (countdown first!)
    const strikes = [];
    for (let r = 0; r < SIZE && strikes.length < 2; r++) {
      for (let c = 0; c < SIZE && strikes.length < 2; c++) {
        const t = grid[r][c];
        if (t && (t.kind === 'chest' || t.kind === 'vine' || (t.kind === 'gem' && (t.shell > 0 || t.chained)))) {
          const stType = t.kind === 'chest' ? 'chest' : t.kind === 'vine' ? 'vine' : t.chained ? 'chain' : 'shell';
          strikes.push({ type: stType, r, c });
        }
      }
    }

    const targetColor = pickTopObjectiveColorOnBoard();
    const urgentCd = [];
    const candidates = [];
    const fallback = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem' && !t.shell && !t.chained) {
          if (t.countdown > 0) urgentCd.push({ type: 'gem', r, c });
          else if (t.color === targetColor) candidates.push({ type: 'gem', r, c });
          else fallback.push({ type: 'gem', r, c });
        }
      }
    }
    urgentCd.concat(candidates, fallback).slice(0, 3).forEach((s) => strikes.push(s));

    // Launch blazing full-screen forked golden lightning bolt + royal comet straight from Fox's Staff / Scepter Orb!
    const firstTarget = strikes.length ? cellXZ(strikes[0].r, strikes[0].c) : { x: 0, z: 0 };
    vfx.spawnScepterComet(kingBtn, firstTarget.x, firstTarget.z, 210, scepterOrbBtn);
    vfx.spawnFoxStaffBeam(kingBtn, firstTarget.x, firstTarget.z, 'rgba(250, 204, 21, 0.88)', 'rgba(255, 250, 190, 0.99)', scepterOrbBtn);
    vfx.spawnFloatingText(firstTarget.x, firstTarget.z, 'ALTIN ASA!', 'gold', 1.18);
    damageBoss(26, strikes.length ? strikes[0].r : 1, strikes.length ? strikes[0].c : 1, 'rgba(250, 204, 21, 0.95)');

    const now = performance.now();
    const clearedGemCells = [];

    // Execute staggered full-screen forked lightning strikes + celestial ground runes (115ms apart!)
    strikes.forEach((st, idx) => {
      const fireAt = now + 185 + idx * 115;
      delayedActions.push({
        at: fireAt,
        fn: () => {
          const p = cellXZ(st.r, st.c);
          vfx.spawnFoxStaffBeam(kingBtn, p.x, p.z, 'rgba(250, 204, 21, 0.86)', 'rgba(255, 250, 192, 0.99)', scepterOrbBtn);
          vfx.spawnScepterStrike(p.x, p.z, false);
          playLightningZap();
          playScepterChime(idx + 1);
          haptic(14);
          triggerShake(0.14);
          const cur = grid[st.r][st.c];
          if (!cur) return;
          if (st.type === 'chest' && cur.kind === 'chest') {
            hitChestAt(st.r, st.c);
          } else if (st.type === 'vine' && cur.kind === 'vine') {
            hitVineAt(st.r, st.c);
          } else if (st.type === 'chain' && cur.kind === 'gem' && cur.chained) {
            hitChainAt(st.r, st.c);
          } else if (st.type === 'shell' && cur.kind === 'gem' && cur.shell > 0) {
            hitShellAt(st.r, st.c);
          } else if (st.type === 'gem' && cur.kind === 'gem' && !cur.shell && !cur.chained) {
            grid[st.r][st.c] = null;
            recordObjective('gem', cur.color, 1, st.r, st.c);
            recordSpecialGemClear(cur, st.r, st.c);
            recordQuest('clear', 1);
            spawnShatterFX(st.r, st.c, [1.0, 0.86, 0.30], 10, 2.0);
            clearedGemCells.push([st.r, st.c]);
          }
        }
      });
    });

    // Final celestial beat: splash neighbors + lightning-forge bonus Sun Bomb + push back Rescue hazard!
    const finaleAt = now + 225 + strikes.length * 115;
    delayedActions.push({
      at: finaleAt,
      fn: () => {
        if (clearedGemCells.length) splashDamageNeighbors(clearedGemCells);
        const empty = getEmptyCells();
        if (empty.length > 0) {
          const slot = empty[Math.floor(rand() * empty.length)];
          const p = cellXZ(slot.r, slot.c);
          vfx.spawnFoxStaffBeam(kingBtn, p.x, p.z, 'rgba(249, 115, 22, 0.88)', 'rgba(255, 248, 178, 0.99)', scepterOrbBtn);
          vfx.spawnScepterStrike(p.x, p.z, true);
          playLightningZap();
          playFanfare(true);
          haptic([15, 25, 20]);
          triggerShake(0.18);
          triggerCamPunch(0.036);
          const bombTile = { id: nextTileId++, kind: 'bomb', color: 0, shell: 0, row: slot.r, col: slot.c };
          grid[slot.r][slot.c] = bombTile;
          spawnHopAnim(bombTile, slot.r, slot.c, 30);
        }
        if (levelDef.rescue) {
          rescueDanger = Math.max(0, rescueDanger - 2.8);
          renderRescueBar();
        }
        pendingPostMoveCheck = true;
      }
    });

    updateUndoButton();
    ensureLoop();
  }

  // ---- Royal Skill-Earned Toolbelt Actions (Altın Çekiç & Karıştırıcı) ----
  function setHammerMode(on) {
    const tools = getActiveTools();
    const next = Boolean(on && levelStatus === 'playing' && tools.hammer > 0 && tutorialOverlayEl.classList.contains('hidden'));
    hammerMode = next;
    renderToolbelt();
    if (hammerMode) {
      playScepterChime(2);
      haptic(10);
      showToast('ALTIN ÇEKİÇ: BİR KÜPE DOKUN!');
      setKingBubble('Kırmak istediğin küpe veya sandığa dokun!');
    }
  }

  function applyHammerAt(r, c) {
    const t = grid[r][c];
    if (!t || t.kind === 'hole' || t.kind === 'pillar' || t.kind === 'relic') {
      playBumpSound();
      haptic(10);
      showToast(t && t.kind === 'relic' ? 'KRALİYET TAŞINI ALTA İNDİR!' : (t && t.kind === 'pillar') ? 'TAŞ SÜTUN KIRILAMAZ!' : 'BİR KÜPE DOKUN!');
      return false;
    }

    saveSnapshot();
    const tools = getActiveTools();
    tools.hammer = Math.max(0, tools.hammer - 1);
    if (!isSeededRun()) saveProgress();
    hammerMode = false;
    boardLockHintShown = false;
    renderToolbelt();

    const p = cellXZ(r, c);
    vfx.spawnHammerStrike(p.x, p.z);
    playBoomSound(false);
    haptic([22, 24, 30]);
    triggerShake(0.22);

    if (t.kind === 'chest') {
      hitChestAt(r, c);
      pendingPostMoveCheck = true;
    } else if (t.kind === 'vine') {
      hitVineAt(r, c);
      pendingPostMoveCheck = true;
    } else if (t.kind === 'gem' && t.chained) {
      hitChainAt(r, c);
      pendingPostMoveCheck = true;
    } else if (t.kind === 'gem' && t.shell > 0) {
      hitShellAt(r, c);
      pendingPostMoveCheck = true;
    } else if (isBooster(t)) {
      executeBoosterChain([{ r, c, tile: t }], false);
      pendingPostMoveCheck = true;
    } else {
      grid[r][c] = null;
      recordObjective('gem', t.color, 1, r, c);
      recordSpecialGemClear(t, r, c);
      recordQuest('clear', 1);
      spawnShatterFX(r, c, getColorDef(t.color).rgb, 12, 2.2);
      showToast('ALTIN ÇEKİÇ!');
      triggerKingReaction('cheer', 'Tam isabet! Tertemiz kırdık!', 1300, 6);
      pendingPostMoveCheck = true;
    }

    updateUndoButton();
    ensureLoop();
    return true;
  }

  function useBoardShuffle() {
    if (levelStatus !== 'playing') return;
    if (!tutorialOverlayEl.classList.contains('hidden')) return;
    if (rollAnims.length || vanishAnims.length || pendingClears.length || delayedActions.length) return;
    const tools = getActiveTools();
    if (tools.shuffle <= 0) return;

    hammerMode = false;
    const slots = [];
    const tiles = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && !isTileAnchored(t)) {
          slots.push({ r, c });
          tiles.push(t);
        }
      }
    }
    if (tiles.length < 2) {
      playBumpSound();
      haptic(10);
      showToast('KARIŞTIRILACAK KÜP YOK!');
      renderToolbelt();
      return;
    }

    saveSnapshot();
    tools.shuffle = Math.max(0, tools.shuffle - 1);
    if (!isSeededRun()) saveProgress();
    boardLockHintShown = false;

    // Shuffle with Fisher-Yates (retry up to 6 times to ensure visible rearrangement)
    const origOrder = tiles.map((t) => t.id).join(',');
    for (let attempt = 0; attempt < 6; attempt++) {
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = tiles[i]; tiles[i] = tiles[j]; tiles[j] = tmp;
      }
      if (tiles.map((t) => t.id).join(',') !== origOrder) break;
    }

    slots.forEach((slot, idx) => {
      const tile = tiles[idx];
      tile.row = slot.r;
      tile.col = slot.c;
      grid[slot.r][slot.c] = tile;
      spawnHopAnim(tile, slot.r, slot.c, idx * 18);
    });

    vfx.spawnShuffleSwirl();
    playShuffleSweep();
    haptic([14, 18, 22]);
    triggerShake(0.12);
    showToast('KRALİYET KARIŞTIRICISI!');
    triggerKingReaction('cheer', 'Tahtayı yeniledik, şimdi kombo zamanı!', 1400, 7);
    pendingPostMoveCheck = true;
    updateUndoButton();
    resetIdleHintTimer();
    setTimeout(() => updateCoachGuide(), 280);
    movesSinceDiscovery++;
    if (movesSinceDiscovery >= 12 && !discoveryActive && levelStatus === 'playing') {
      setTimeout(() => {
        if (levelStatus === 'playing' && !discoveryActive && !foxOnStage) spawnFoxDiscovery();
      }, 450);
    }
    ensureLoop();
  }

  // ---- Turn Snapshot (Undo) & Turn Finalization ----
  function saveSnapshot() {
    const tools = getActiveTools();
    history.push({
      grid: cloneGridState(),
      nextQueue: nextQueue.slice(),
      objProgress: objProgress.slice(),
      movesUsed,
      kingCharge,
      kingChargeColors: kingChargeColors.slice(),
      kingReady,
      rescueDanger,
      dailyRngState,
      comboStreak,
      feverTurnsLeft,
      endlessScore,
      endlessWorldStep,
      endlessNextWorldAt,
      bossSnap: bossState ? { ...bossState } : null,
      toolsSnap: { hammer: tools.hammer, shuffle: tools.shuffle }
    });
    if (history.length > 20) history.shift();
  }

  function undoMove() {
    if (!history.length || levelStatus === 'celebrating') return;
    const wasLost = levelStatus === 'lost';
    const snap = history.pop();
    clearAllAnims();
    hammerMode = false;
    boardLockHintShown = false;
    levelStatus = 'playing';
    if (wasLost && failCountedOnLoss && !isSeededRun()) {
      levelFailStreaks[levelDef.id] = Math.max(0, (levelFailStreaks[levelDef.id] || 1) - 1);
      failCountedOnLoss = false;
    }
    grid = snap.grid;
    nextQueue = snap.nextQueue;
    objProgress = snap.objProgress;
    movesUsed = snap.movesUsed;
    kingCharge = snap.kingCharge;
    kingChargeColors = snap.kingChargeColors;
    kingReady = snap.kingReady;
    rescueDanger = snap.rescueDanger;
    if (typeof snap.dailyRngState === 'number') dailyRngState = snap.dailyRngState;
    comboStreak = snap.comboStreak || 0;
    feverTurnsLeft = snap.feverTurnsLeft || 0;
    if (isEndlessMode && typeof snap.endlessScore === 'number') {
      endlessScore = snap.endlessScore;
      endlessWorldStep = snap.endlessWorldStep || 1;
      endlessNextWorldAt = snap.endlessNextWorldAt || 1500;
      applyWorldTheme(WORLDS[(endlessWorldStep - 1) % WORLDS.length]);
    }
    bossState = snap.bossSnap ? { ...snap.bossSnap } : null;
    renderBossBar();
    if (snap.toolsSnap) {
      const tools = getActiveTools();
      tools.hammer = snap.toolsSnap.hammer;
      tools.shuffle = snap.toolsSnap.shuffle;
      if (!isSeededRun()) saveProgress();
    }
    if (lostStreakBackup > 0 && !isSeededRun()) {
      progress.winStreak = lostStreakBackup;
      lostStreakBackup = 0;
      saveProgress();
    }
    overlayEl.classList.add('hidden');
    renderObjectives();
    renderRescueBar();
    initBossForLevel();
    renderMovesCrest();
    renderNextQueue();
    renderKingMeter(false);
    renderStreakPlaque();
    renderComboFlame(false);
    updateUndoButton();
    syncKingBoardMood(false);
    setKingBubble('Bir hamle geri aldık!');
    renderNow();
  }

  function finalizeTurn(impactCount, skipSpawnIfWon = true) {
    movesUsed++;
    boardLockHintShown = false;

    // 1) Check if any Golden Crown Relic reached the bottom exit row!
    impactCount += checkRelicEscapes() * 2;

    // 1b) Check for 2x2 matching gem square -> auto-craft 3D Winged Golden Seeker!
    impactCount += tryCraft2x2Seeker();

    // 2) Tick Countdown Clock Gems (dark pulse steals 2 moves or spikes danger if hits 0!)
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem' && t.countdown > 0) {
          t.countdown -= 1;
          if (t.countdown <= 0) {
            t.countdown = 5;
            playBoomSound(false);
            haptic([24, 24, 32]);
            triggerShake(0.24);
            spawnShatterFX(r, c, [0.95, 0.16, 0.22], 12, 2.1);
            if (levelDef.rescue) {
              rescueDanger = Math.min(levelDef.rescue.maxDanger, rescueDanger + 3.2);
              renderRescueBar();
              showToast('SAAT DOLDU! TEHLİKE ARTTI!');
            } else {
              movesUsed += 2;
              showToast('SAAT DOLDU! -2 HAMLE!');
            }
            triggerKingReaction('panic', 'Saatli küp patladı! Çabuk onu rengiyle eşle!', 1500, 0);
          }
        }
      }
    }

    // 3) Morph Chameleon Cubes to next palette color!
    const allowedCols = getAllowedColors();
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind === 'gem' && t.chameleon) {
          const ci = allowedCols.indexOf(t.color);
          t.color = allowedCols[(ci + 1) % allowedCols.length];
          spawnHopAnim(t, r, c, 35);
        }
      }
    }

    // 4) Spreading Vines grow onto 1 adjacent empty cell if NO vine was cleared this turn!
    if (!vineClearedThisTurn) {
      const vines = [];
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (grid[r][c] && grid[r][c].kind === 'vine') vines.push([r, c]);
        }
      }
      if (vines.length > 0 && vines.length < 6) {
        const spreadTargets = [];
        const dirs4 = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        vines.forEach(([vr, vc]) => {
          dirs4.forEach(([dr, dc]) => {
            const nr = vr + dr, nc = vc + dc;
            if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && !grid[nr][nc]) {
              spreadTargets.push([nr, nc]);
            }
          });
        });
        if (spreadTargets.length > 0) {
          const [sr, sc] = spreadTargets[Math.floor(rand() * spreadTargets.length)];
          const newVine = { id: nextTileId++, kind: 'vine', color: 0, shell: 0, row: sr, col: sc };
          grid[sr][sc] = newVine;
          spawnHopAnim(newVine, sr, sc, 70);
          const vp = cellXZ(sr, sc);
          vfx.spawnVineBurst(vp.x, vp.z);
          showToast('SARMAŞIK YAYILDI!');
        }
      }
    }
    vineClearedThisTurn = false;
    renderMovesCrest();

    // Consecutive Match Combo Chain & Ateş Modu (Fever Time x2! Cosmos Fox triggers every 3 combos!)
    const hadFever = feverTurnsLeft > 0;
    const feverThreshold = getActiveFoxSkin().id === 'cosmos' ? 3 : 4;
    if (feverTurnsLeft > 0) {
      feverTurnsLeft = Math.max(0, feverTurnsLeft - 1);
    }
    if (impactCount > 0) {
      comboStreak++;
      if (comboStreak >= feverThreshold && comboStreak % feverThreshold === 0) {
        activateFeverMode(hasHallUpgrade('candelabra') ? 4 : 3);
        spawnFoxStaffFlash();
      } else {
        renderComboFlame(true);
        if (comboStreak === feverThreshold - 1 && !hadFever) {
          const bonusCol = getAllowedColors()[comboStreak % getAllowedColors().length];
          addKingCharge(bonusCol, 1);
          showToast(`ALEV MODU x${comboStreak}! 1 KOMBO DAHA: ATEŞ MODU x2!`);
          spawnKingFx(8);
        }
      }
    } else {
      comboStreak = 0;
      renderComboFlame(false);
    }

    // Update Rescue Crisis Danger Gauge (with subtle dynamic mercy after 2+ retries)
    if (levelDef.rescue) {
      const fails = isSeededRun() ? 0 : (levelFailStreaks[levelDef.id] || 0);
      const mercyScale = fails >= 2 ? 0.88 : fails === 1 ? 0.94 : 1.0;
      const stepUp = levelDef.rescue.stepUp * mercyScale;
      if (impactCount > 0) {
        const push = levelDef.rescue.clearPush * (1 + Math.min(1.2, Math.max(0, impactCount - 2) * 0.22));
        rescueDanger = Math.max(0, rescueDanger + stepUp * 0.45 - push);
      } else {
        rescueDanger = Math.min(levelDef.rescue.maxDanger, rescueDanger + stepUp);
      }
      renderRescueBar();
    }

    if (allObjectivesMet()) {
      handleLevelWin();
      return;
    }

    // Interactive Boss Counter-Attack every 4 moves (if Boss is still alive!)
    tickBossCounterAttack();

    if (levelDef.rescue && rescueDanger >= levelDef.rescue.maxDanger) {
      handleLevelLoss('rescue');
      return;
    }

    // Move Limit Check (Active on World 2–5, Levels 11–50!)
    const maxM = getEffectiveMaxMoves();
    if (maxM && movesUsed >= maxM) {
      handleLevelLoss('moves');
      return;
    }

    if (skipSpawnIfWon) {
      // Empty-Move Penalty (Active on World 3–5, Levels 21–50!): 2 cubes drop if swipe cleared nothing!
      const dropCount = (impactCount === 0 && (levelDef.emptySpawnCount || 1) > 1)
        ? levelDef.emptySpawnCount
        : SPAWN_PER_MOVE;
      if (dropCount > 1) {
        showToast('BOŞ HAMLE! +2 KÜP');
      }
      spawnFromQueue(dropCount, 130);
    }

    pendingPostMoveCheck = true;
    updateUndoButton();
    resetIdleHintTimer();
    setTimeout(() => updateCoachGuide(), 280);
    movesSinceDiscovery++;
    if (movesSinceDiscovery >= 12 && !discoveryActive && levelStatus === 'playing') {
      setTimeout(() => {
        if (levelStatus === 'playing' && !discoveryActive && !foxOnStage) spawnFoxDiscovery();
      }, 450);
    }
    ensureLoop();
  }

  // ---- Core 4x4 Segment-Aware Swipe + Tumbling + Match Logic ----
  function canLineMove(line) {
    // Check if any mobile tile can shift or match or collide with booster/matching shell
    let segStart = 0;
    while (segStart < SIZE) {
      while (segStart < SIZE && isTileAnchored(line[segStart])) segStart++;
      let segEnd = segStart;
      while (segEnd < SIZE && !isTileAnchored(line[segEnd])) segEnd++;
      if (segEnd > segStart) {
        let seenEmpty = false;
        let prev = null;
        for (let i = segStart; i < segEnd; i++) {
          const t = line[i];
          if (!t) { seenEmpty = true; continue; }
          if (seenEmpty) return true;
          if (prev) {
            if (isBooster(prev) && isBooster(t)) return true;
            if (prev.kind === 'joker' && t.kind === 'gem') return true;
            if (t.kind === 'joker' && prev.kind === 'gem') return true;
            if (prev.kind === 'gem' && t.kind === 'gem' && prev.color === t.color) return true;
          }
          prev = t;
        }
        // Check if first mobile tile can crash into an anchored matching shell OR chained cube right ahead (at segStart - 1)
        if (segStart > 0 && line[segStart - 1] && line[segStart - 1].kind === 'gem' && (line[segStart - 1].shell > 0 || line[segStart - 1].chained)) {
          const firstMob = line.slice(segStart, segEnd).find(Boolean);
          if (firstMob && (firstMob.kind === 'joker' || (firstMob.kind === 'gem' && firstMob.color === line[segStart - 1].color))) {
            return true;
          }
        }
      }
      segStart = segEnd + 1;
    }
    return false;
  }

  function hasAnyValidAction() {
    if (kingReady) return true;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (isBooster(grid[r][c])) return true;
      }
    }
    for (let i = 0; i < SIZE; i++) {
      const row = [grid[i][0], grid[i][1], grid[i][2], grid[i][3]];
      const col = [grid[0][i], grid[1][i], grid[2][i], grid[3][i]];
      if (canLineMove(row) || canLineMove(row.slice().reverse()) || canLineMove(col) || canLineMove(col.slice().reverse())) {
        return true;
      }
    }
    return false;
  }

  function clearAllAnims() {
    rollAnims = [];
    squashAnims = [];
    pendingClears = [];
    vanishAnims = [];
    spawnAnims = [];
    hopAnims = [];
    shardAnims = [];
    ringAnims = [];
    beamAnims = [];
    delayedActions = [];
    pendingPostMoveCheck = false;
    queuedScepterCast = false;
    hitStopRemain = 0;
    camPunchPos = 0;
    camPunchVel = 0;
    previewBooster = null;
    queuedMoveDir = null;
    queuedMoveAt = 0;
    vfx.clear();
  }

  // ---- Mobile Input Buffer (Hamle Kuyruğu — zero dropped fast swipes!) ----
  let queuedMoveDir = null;
  let queuedMoveAt = 0;

  function flushInstantAnims() {
    if (!rollAnims.length && !squashAnims.length && !pendingClears.length && !vanishAnims.length && !spawnAnims.length && !hopAnims.length) return;
    for (let i = 0; i < pendingClears.length; i++) {
      const pc = pendingClears[i];
      if (pc.onResolve) pc.onResolve();
    }
    rollAnims = [];
    squashAnims = [];
    pendingClears = [];
    vanishAnims = [];
    spawnAnims = [];
    hopAnims = [];
    while (delayedActions.length) {
      const act = delayedActions.shift();
      act.fn();
    }
  }

  function move(dir) {
    if (levelStatus !== 'playing') return;
    if (!tutorialOverlayEl.classList.contains('hidden')) return;
    // Queue rapid consecutive swipes while a roll/clear/blast sequence is animating
    if (rollAnims.length > 0 || pendingClears.length > 0 || delayedActions.length > 0) {
      queuedMoveDir = dir;
      queuedMoveAt = performance.now();
      ensureLoop();
      return;
    }
    queuedMoveDir = null;
    previewBooster = null;
    clearFoxHint();
    if (hammerMode) setHammerMode(false);
    flushInstantAnims();
    if (levelStatus !== 'playing') return;

    const tools = getActiveTools();
    const snap = {
      grid: cloneGridState(),
      nextQueue: nextQueue.slice(),
      objProgress: objProgress.slice(),
      movesUsed,
      kingCharge,
      kingChargeColors: kingChargeColors.slice(),
      kingReady,
      rescueDanger,
      dailyRngState,
      comboStreak,
      feverTurnsLeft,
      endlessScore,
      endlessWorldStep,
      endlessNextWorldAt,
      bossSnap: bossState ? { ...bossState } : null,
      toolsSnap: { hammer: tools.hammer, shuffle: tools.shuffle }
    };

    const nextGrid = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
    const now = performance.now();
    let moved = false;
    let maxRollEnd = now;
    let movingCount = 0;

    const turnClearedCells = [];
    const turnBoosterCombos = [];
    const spawnedRewards = []; // { r, c, kind }
    const shellCrashHits = []; // [r, c]
    const chainCrashHits = []; // [r, c]
    const portalArrivals = []; // { tile, atR, atC }
    vineClearedThisTurn = false;
    let totalClearedGems = 0;
    let groupCount = 0;
    let largestGroup = 0;

    for (let lineIdx = 0; lineIdx < SIZE; lineIdx++) {
      const coords = [];
      for (let i = 0; i < SIZE; i++) {
        if (dir === 'left')       coords.push([lineIdx, i]);
        else if (dir === 'right') coords.push([lineIdx, SIZE - 1 - i]);
        else if (dir === 'up')    coords.push([i, lineIdx]);
        else                      coords.push([SIZE - 1 - i, lineIdx]);
      }

      const lineTiles = coords.map(([r, c]) => grid[r][c]);

      // Copy anchored tiles straight to nextGrid
      for (let i = 0; i < SIZE; i++) {
        if (isTileAnchored(lineTiles[i])) {
          const [r, c] = coords[i];
          nextGrid[r][c] = lineTiles[i];
        }
      }

      // Process open segments between anchored obstacles
      let segStart = 0;
      while (segStart < SIZE) {
        while (segStart < SIZE && isTileAnchored(lineTiles[segStart])) segStart++;
        let segEnd = segStart;
        while (segEnd < SIZE && !isTileAnchored(lineTiles[segEnd])) segEnd++;

        if (segEnd > segStart) {
          const items = [];
          for (let i = segStart; i < segEnd; i++) {
            if (lineTiles[i]) items.push({ tile: lineTiles[i], fromIdx: i });
          }

          // Special check: if first mobile item matches an anchored shell OR chained cube directly at segStart - 1!
          if (items.length > 0 && segStart > 0) {
            const ahead = lineTiles[segStart - 1];
            const lead = items[0];
            if (ahead && ahead.kind === 'gem' && (ahead.shell > 0 || ahead.chained) &&
               (lead.tile.kind === 'joker' || (lead.tile.kind === 'gem' && lead.tile.color === ahead.color))) {
              if (ahead.chained) chainCrashHits.push(coords[segStart - 1]);
              else shellCrashHits.push(coords[segStart - 1]);
              moved = true;
            }
          }

          let outIdx = segStart;
          let i = 0;
          while (i < items.length) {
            const cur = items[i];

            // 1) Booster + Booster Collision -> LEGENDARY SUPER COMBO!
            if (i + 1 < items.length && isBooster(cur.tile) && isBooster(items[i + 1].tile)) {
              const b1 = cur, b2 = items[i + 1];
              const [tr, tc] = coords[outIdx];
              moved = true;
              const comboKind = resolveBoosterCombo(b1.tile.kind, b2.tile.kind);

              [b1, b2].forEach((m) => {
                const steps = Math.abs(m.fromIdx - outIdx);
                const [fr, fc] = coords[m.fromIdx];
                if (steps > 0) {
                  movingCount++;
                  const dur = 115 + steps * 58;
                  maxRollEnd = Math.max(maxRollEnd, now + dur);
                  rollAnims.push({
                    tile: m.tile, fromR: fr, fromC: fc, toR: tr, toC: tc,
                    dir, steps, start: now, duration: dur, isGhost: true,
                    pose: makeStaticPose(fr, fc, m.tile)
                  });
                }
              });

              turnBoosterCombos.push({ r: tr, c: tc, tile: b1.tile, comboKind });
              outIdx++;
              i += 2;
              continue;
            }

            // 2) Gem / Joker Group Match (2..4 consecutive matching tiles)
            if (cur.tile.kind === 'gem' || cur.tile.kind === 'joker') {
              let groupColor = cur.tile.kind === 'gem' ? cur.tile.color : 0;
              let runEnd = i + 1;
              while (runEnd < items.length && (runEnd - i) < MAX_CLEAR) {
                const nxt = items[runEnd].tile;
                if (nxt.kind === 'joker') {
                  runEnd++;
                } else if (nxt.kind === 'gem') {
                  if (groupColor === 0) { groupColor = nxt.color; runEnd++; }
                  else if (nxt.color === groupColor) { runEnd++; }
                  else break;
                } else break;
              }
              const runLen = runEnd - i;

              if (runLen >= MIN_CLEAR && groupColor > 0) {
                moved = true;
                const [tr, tc] = coords[outIdx];
                let groupMaxEnd = now;
                let anchorStatic = false;
                const groupTiles = [];

                for (let k = i; k < runEnd; k++) {
                  const m = items[k];
                  groupTiles.push(m.tile);
                  const steps = Math.abs(m.fromIdx - outIdx);
                  const [fr, fc] = coords[m.fromIdx];
                  if (steps > 0) {
                    movingCount++;
                    const dur = 115 + steps * 58;
                    groupMaxEnd = Math.max(groupMaxEnd, now + dur);
                    maxRollEnd = Math.max(maxRollEnd, now + dur);
                    rollAnims.push({
                      tile: m.tile, fromR: fr, fromC: fc, toR: tr, toC: tc,
                      dir, steps, start: now, duration: dur, isGhost: true,
                      pose: makeStaticPose(fr, fc, m.tile)
                    });
                  } else {
                    anchorStatic = true;
                  }
                }

                // Reward: 4-in-a-row match spawns a Sun Bomb!
                let rewardKind = null;
                if (runLen >= 4) rewardKind = 'bomb';
                if (rewardKind) spawnedRewards.push({ r: tr, c: tc, kind: rewardKind, at: groupMaxEnd + 145 });

                const turnGroupCleared = { r: tr, c: tc, runLen };
                totalClearedGems += runLen;
                groupCount++;
                largestGroup = Math.max(largestGroup, runLen);
                turnClearedCells.push(turnGroupCleared);

                const cRgb = getColorDef(groupColor).rgb;
                pendingClears.push({
                  row: tr, col: tc,
                  color: groupColor, rgb: cRgb,
                  count: runLen,
                  tiles: groupTiles,
                  anchorStatic,
                  at: groupMaxEnd,
                  onResolve: () => {
                    let gemHits = 0;
                    let jokerHits = 0;
                    groupTiles.forEach((gt) => {
                      if (gt.kind === 'joker') jokerHits++;
                      else {
                        gemHits++;
                        recordSpecialGemClear(gt, tr, tc);
                      }
                    });
                    if (gemHits > 0) {
                      recordObjective('gem', groupColor, gemHits, tr, tc);
                      recordQuest('clear', gemHits);
                      addEndlessScore(Math.round(gemHits * 30 * (1 + comboStreak * 0.25) + (runLen >= 4 ? 140 : runLen === 3 ? 60 : 0)));
                    }
                    if (jokerHits > 0) {
                      recordObjective('booster', 0, jokerHits, tr, tc);
                      recordQuest('booster', jokerHits);
                    }
                    // Combo-Focused Scepter Economy (Active from Level 1!):
                    // Plain 2-matches give 0 Scepter charge; 3-matches give +3, 4-matches give +5 (+1 with Canopy!)
                    if (runLen >= 3) {
                      addKingCharge(groupColor, (runLen >= 4 ? 5 : 3) + (hasHallUpgrade('canopy') ? 1 : 0));
                      if (runLen >= 4) triggerCamPunch(0.032);
                    }
                    spawnShatterFX(tr, tc, cRgb, 7 + runLen * 3, 1.7 + runLen * 0.35);
                    vanishAnims.push({
                      row: tr, col: tc, rgb: cRgb, color: groupColor,
                      start: performance.now(), duration: 195,
                      pose: {
                        x: cellXZ(tr, tc).x, y: HALF_S, z: cellXZ(tr, tc).z,
                        rx: 0, ry: 0, rz: 0, sx: 1.12, sy: 1.12, sz: 1.12,
                        kind: 'gem', color: groupColor, shell: 0, flash: 0.55
                      }
                    });
                  }
                });

                outIdx++;
                i = runEnd;
                continue;
              }
            }

            // 3) Single Mobile Tile (Gem or Booster) rolls normally
            const [fr, fc] = coords[cur.fromIdx];
            const [tr, tc] = coords[outIdx];
            const steps = Math.abs(cur.fromIdx - outIdx);
            const tile = cur.tile;
            tile.row = tr;
            tile.col = tc;
            nextGrid[tr][tc] = tile;

            if (steps > 0) {
              moved = true;
              movingCount++;
              const dur = 115 + steps * 58;
              maxRollEnd = Math.max(maxRollEnd, now + dur);
              rollAnims.push({
                tile, fromR: fr, fromC: fc, toR: tr, toC: tc,
                dir, steps, start: now, duration: dur, isGhost: false,
                pose: makeStaticPose(fr, fc, tile)
              });
              if (levelDef.portals && levelDef.portals.length === 2) {
                const [pA, pB] = levelDef.portals;
                if ((tr === pA[0] && tc === pA[1]) || (tr === pB[0] && tc === pB[1])) {
                  portalArrivals.push({ tile, atR: tr, atC: tc });
                }
              }
            }
            outIdx++;
            i++;
          }
        }
        segStart = segEnd + 1;
      }
    }

    if (!moved) {
      playBumpSound();
      haptic(10);
      triggerKingReaction('blocked', 'blocked', 750, 0);
      if (dir === 'left') targetTiltZ = 0.08;
      else if (dir === 'right') targetTiltZ = -0.08;
      else if (dir === 'up') targetTiltX = -0.07;
      else targetTiltX = 0.07;
      setTimeout(() => { targetTiltX = 0; targetTiltZ = 0; ensureLoop(); }, 130);
      ensureLoop();
      return;
    }

    // Multi-group combo reward -> Lightning Beam or Rainbow Joker!
    if ((groupCount >= 2 || totalClearedGems >= 5) && spawnedRewards.length === 0 && turnClearedCells.length > 0) {
      const firstHit = turnClearedCells[0];
      const rewardKind = totalClearedGems >= 6 ? 'joker' : (dir === 'left' || dir === 'right' ? 'beam_h' : 'beam_v');
      spawnedRewards.push({ r: firstHit.r, c: firstHit.c, kind: rewardKind, at: maxRollEnd + 150 });
    }

    history.push(snap);
    if (history.length > 20) history.shift();

    grid = nextGrid;
    dismissCoach('swipe');
    glanceKingDirection(dir);
    playRollSound(movingCount);
    haptic(8);

    // Subtle directional impulse tilt
    if (dir === 'left') targetTiltZ = 0.055;
    else if (dir === 'right') targetTiltZ = -0.055;
    else if (dir === 'up') targetTiltX = -0.048;
    else targetTiltX = 0.048;
    setTimeout(() => { targetTiltX = 0; targetTiltZ = 0; ensureLoop(); }, 145);

    const resolveDelay = Math.max(90, maxRollEnd - now);

    // Trigger post-roll audio, splash damage on shells/chests, booster rewards & booster combos!
    delayedActions.push({
      at: now + resolveDelay + 15,
      fn: () => {
        let totalImpact = totalClearedGems;

        if (totalClearedGems > 0) {
          playClearChord(totalClearedGems, groupCount, comboStreak);
          haptic(largestGroup >= 4 || groupCount >= 2 ? [18, 22, 26] : 14);
          const focusCell = turnClearedCells[0];
          const fp = focusCell ? cellXZ(focusCell.r, focusCell.c) : { x: 0, z: 0 };
          // Multi-group double/triple combos also award +2 bonus King Scepter charge & League Trophies!
          if (groupCount >= 2) {
            addKingCharge(1, 2);
          }
          if (largestGroup >= 3 || groupCount >= 2) {
            addLeagueTrophies(3);
            if (vfx.spawnThemeBurst) vfx.spawnThemeBurst(fp.x, fp.z, largestGroup >= 4 || groupCount >= 2);
          }
          const bossDmg = (largestGroup >= 4 ? 24 : largestGroup === 3 ? 14 : 6) + (groupCount >= 2 ? 12 : 0);
          damageBoss(bossDmg, focusCell ? focusCell.r : 1, focusCell ? focusCell.c : 1, 'rgba(250, 204, 21, 0.92)');
          if (largestGroup >= 4) {
            triggerShake(0.16);
            triggerHitStop(48);
            vfx.spawnFloatingText(fp.x, fp.z, 'EFSANE x4!', 'fire', 1.16);
            showToast('DÖRTLÜ! GÜNEŞ BOMBASI!');
            summonFoxCameo('fly', {
              side: focusCell && focusCell.c >= 2 ? 'right' : 'left',
              mood: 'ecstatic',
              line: 'clear4',
              stayMs: 2600,
              fxCount: 9
            });
          } else if (groupCount >= 2 || totalClearedGems >= 5) {
            triggerShake(0.14);
            triggerHitStop(46);
            vfx.spawnFloatingText(fp.x, fp.z, 'MUHTEŞEM!', 'prism', 1.12);
            showToast(totalClearedGems >= 6 ? 'MEGA KOMBO! JOKER!' : 'ÇİFTE KOMBO! YILDIRIM!');
            summonFoxCameo('fly', {
              side: focusCell && focusCell.c >= 2 ? 'right' : 'left',
              mood: 'ecstatic',
              line: 'combo',
              stayMs: 2500,
              fxCount: 8
            });
          } else if (largestGroup === 3) {
            triggerHitStop(36);
            vfx.spawnFloatingText(fp.x, fp.z, comboStreak >= 2 ? `SÜPER x${comboStreak + 1}!` : 'HARİKA!', comboStreak >= 2 ? 'fire' : 'gold', comboStreak >= 2 ? 1.06 : 0.96);
            showToast('ÜÇLÜ PATLAMA!');
            if (foxOnStage) triggerKingReaction('cheer', 'clear3', 1200, 5);
          } else {
            if (comboStreak >= 2) {
              vfx.spawnFloatingText(fp.x, fp.z, `KOMBO x${comboStreak + 1}!`, 'gold', 0.92);
            }
            triggerKingReaction('cheer', 'clear2', 950, 3);
          }
          // Treasure Chests require 3+/4-match or double-combo (NOT blind 2-matches!)
          const heavyCells = turnClearedCells.filter((g) => g.runLen >= 3 || groupCount >= 2).map((g) => [g.r, g.c]);
          const lightCells = turnClearedCells.filter((g) => g.runLen < 3 && groupCount < 2).map((g) => [g.r, g.c]);
          if (heavyCells.length) totalImpact += splashDamageNeighbors(heavyCells, true);
          if (lightCells.length) totalImpact += splashDamageNeighbors(lightCells, false);
        }

        // Direct same-color crashes into shell & chained cubes
        const hitKeys = new Set();
        shellCrashHits.forEach(([sr, sc]) => {
          const k = `${sr},${sc}`;
          if (!hitKeys.has(k)) {
            hitKeys.add(k);
            if (hitShellAt(sr, sc)) totalImpact += 1;
          }
        });
        chainCrashHits.forEach(([cr, cc]) => {
          const k = `c:${cr},${cc}`;
          if (!hitKeys.has(k)) {
            hitKeys.add(k);
            if (hitChainAt(cr, cc)) totalImpact += 1;
          }
        });

        // Arcane Floor Portal Teleportation! (A <-> B)
        if (portalArrivals.length > 0 && levelDef.portals && levelDef.portals.length === 2) {
          const [pA, pB] = levelDef.portals;
          for (let pi = 0; pi < portalArrivals.length; pi++) {
            const arr = portalArrivals[pi];
            if (grid[arr.atR][arr.atC] !== arr.tile) continue;
            const isAtA = arr.atR === pA[0] && arr.atC === pA[1];
            const dst = isAtA ? pB : pA;
            if (!grid[dst[0]][dst[1]]) {
              grid[arr.atR][arr.atC] = null;
              arr.tile.row = dst[0];
              arr.tile.col = dst[1];
              grid[dst[0]][dst[1]] = arr.tile;
              const srcP = cellXZ(arr.atR, arr.atC);
              const dstP = cellXZ(dst[0], dst[1]);
              vfx.spawnPortalWarp(srcP.x, srcP.z, dstP.x, dstP.z);
              playScepterChime(3);
              haptic(14);
              spawnHopAnim(arr.tile, dst[0], dst[1], 0);
              recordObjective('portal', 0, 1, dst[0], dst[1]);
              showToast('PORTAL IŞINLAMASI!');
              totalImpact += 1;
            }
          }
        }

        // Spawn earned Power Cube rewards on empty landing spots!
        spawnedRewards.forEach((rw) => {
          if (!grid[rw.r][rw.c]) {
            const bTile = { id: nextTileId++, kind: rw.kind, color: 0, shell: 0, row: rw.r, col: rw.c };
            grid[rw.r][rw.c] = bTile;
            spawnHopAnim(bTile, rw.r, rw.c, 90);
          }
        });

        // Trigger any Booster+Booster collision combos!
        if (turnBoosterCombos.length > 0) {
          executeBoosterChain(turnBoosterCombos, true);
        } else {
          finalizeTurn(totalImpact, true);
        }
      }
    });

    updateUndoButton();
    ensureLoop();
  }

  function makeStaticPose(r, c, tile) {
    const p = cellXZ(r, c);
    return {
      x: p.x, y: tile.kind === 'pillar' ? HALF_S * 1.24 : HALF_S, z: p.z,
      rx: 0, ry: 0, rz: 0,
      sx: tile.kind === 'pillar' ? 0.88 : 1,
      sy: tile.kind === 'pillar' ? 1.24 : 1,
      sz: tile.kind === 'pillar' ? 0.88 : 1,
      kind: tile.kind, color: tile.color, shell: tile.shell || tile.hp || 0,
      chained: Boolean(tile.chained), chameleon: Boolean(tile.chameleon), countdown: tile.countdown || 0,
      flash: 0
    };
  }

  // ---- Tap-to-Activate Power Cube OR Armed Golden Hammer on 3D Board ----
  function handleBoardTap(clientX, clientY) {
    if (levelStatus !== 'playing') return false;
    if (!tutorialOverlayEl.classList.contains('hidden')) return false;
    flushInstantAnims();
    const cell = renderer.pickCellAtClientPos(clientX, clientY, cellXZ);
    if (!cell) return false;
    if (hammerMode) return applyHammerAt(cell.r, cell.c);
    const tile = grid[cell.r][cell.c];
    if (!isBooster(tile)) return false;

    saveSnapshot();
    executeBoosterChain([{ r: cell.r, c: cell.c, tile }], true);
    updateUndoButton();
    return true;
  }

  // ---- Milestone "Yeni Kural!" Royal Parchment Tutorial Cards ----
  const TUTORIALS = {
    1: {
      ribbon: 'HOŞ GELDİN!',
      icon: () => ICONS.scepter(44),
      title: 'Kombo Kur, Altın Asayı Doldur!',
      body: 'Kaydırarak 2–4 aynı rengi patlat. 3’lü ve 4’lü kombolar Kralın Altın Asasını doldurur ve Güç Küpü üretir!'
    },
    3: {
      ribbon: 'YENİ ENGEL!',
      icon: () => ICONS.shell(worldDef.shellType, 44),
      title: 'Kilitli Kabuklar',
      body: 'Kabuklu küpler yerinden kaymaz. Yanında eşleştirme yap, aynı renkle çarp ya da Güç Küpüyle kır!'
    },
    6: {
      ribbon: 'YENİ KURAL!',
      icon: () => ICONS.chest(44),
      title: 'Hazine Sandıkları',
      body: 'Sandıklar yalnızca 3’lü/4’lü kombo, çifte eşleşme veya Güç Küpüyle çatlar. Açıldığında Gökkuşağı Jokeri verir!'
    },
    7: {
      ribbon: 'YENİ KARE!',
      icon: () => ICONS.star(true, 44),
      title: 'Altın ×2 Zemin Kareleri!',
      body: 'Parlayan Altın ×2 karelerin üstünde patlatılan her küp ve kırılan her engel hedefe ÇİFT sayılır!'
    },
    11: {
      ribbon: 'YENİ KURAL!',
      icon: () => ICONS.movesShield(44),
      title: 'Hamle Limiti Başladı!',
      body: 'Sağ üstteki kalkan kalan hamleni gösterir. Her hamleyi planla, 3’lü ve 4’lü kombolarla hedefi tamamla!'
    },
    16: {
      ribbon: 'ŞEKİLLİ TAHTA!',
      icon: () => ICONS.portal(44),
      title: 'Oyuk Çukurlar & Özel Tahtalar!',
      body: 'Bazı bölümlerde tahtanın köşelerinde derin çukurlar bulunur. Küpler bu oyuklara girmez — koridorları akıllıca kullan!'
    },
    21: {
      ribbon: 'USTALIK KURALI!',
      icon: () => ICONS.booster(44),
      title: 'Boş Hamlede +2 Küp!',
      body: 'Eşleşme yapmayan her kaydırmada tahtaya 2 yeni küp düşer. Her hamlede mutlaka kombo veya güç kur!'
    },
    61: {
      ribbon: 'YENİ MEKANİK!',
      icon: () => ICONS.chain(44),
      title: 'Zincirli Küpler',
      body: 'Demir zincirli küpler kaymaz. Yanında eşleşme kur, aynı renkle çarp ya da Güç Küpüyle zincirini kır!'
    },
    86: {
      ribbon: 'YENİ ENGEL!',
      icon: () => ICONS.vine(44),
      title: 'Yayılan Sarmaşık',
      body: 'Sarmaşık temizlemediğin her hamlede yanındaki boş kareye yayılır! Komşu eşleşmelerle hemen kontrol altına al!'
    },
    111: {
      ribbon: 'YENİ KÜP!',
      icon: () => ICONS.chameleon(44),
      title: 'Bukalemun Küp',
      body: 'Bukalemun küp her hamleden sonra sıradaki renge dönüşür! Zamanlamayı tutturup dev kombolar kur!'
    },
    136: {
      ribbon: 'DİKKAT!',
      icon: () => ICONS.countdown(44),
      title: 'Saatli Küpler',
      body: 'Üzerindeki sayaç 0’a inmeden rengiyle eşle veya bombayla patlat; yoksa patlayıp hamle çalar!'
    },
    161: {
      ribbon: 'BÜYÜLÜ GEÇİT!',
      icon: () => ICONS.portal(44),
      title: 'Işınlanma Portalları',
      body: 'Mavi veya mor portal halkasına giren küp anında karşı portaldan çıkar! Portalları kombo köprüsü yap!'
    },
    211: {
      ribbon: 'KRALİYET GÖREVİ!',
      icon: () => ICONS.relic(44),
      title: 'Altın Kraliyet Taşı',
      body: 'Altın Kraliyet Taşı eşleşmez — onu kaydırarak altın okların gösterdiği en alt sıraya indir!'
    }
  };

  function showTutorialIfNeeded(levelId) {
    // Level 1 uses interactive hand-pointer onboarding directly on the 3D board (zero blocking popup!)
    if (levelId === 1) return;
    if (isDailyMode || !TUTORIALS[levelId] || progress.seenTutorials[levelId]) return;
    hideCoachGuide();
    const t = TUTORIALS[levelId];
    tutorialRibbonEl.textContent = t.ribbon;
    tutorialIconEl.innerHTML = t.icon();
    tutorialTitleEl.textContent = t.title;
    tutorialBodyEl.textContent = t.body;
    tutorialOverlayEl.classList.remove('hidden');
  }

  function dismissTutorial() {
    if (tutorialOverlayEl.classList.contains('hidden')) return;
    tutorialOverlayEl.classList.add('hidden');
    if (!isDailyMode && levelDef && levelDef.id) {
      progress.seenTutorials[levelDef.id] = true;
      saveProgress();
    }
    stageWrap.focus({ preventScroll: true });
    setTimeout(() => updateCoachGuide(), 220);
  }

  // ---- Daily Seeded Challenge Generator + 1-Tap Shareable Result Card ----
  function getDailyDateInfo() {
    const d = new Date();
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    return {
      dateKey: `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      displayDate: `${String(day).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y}`,
      seed: (y * 10000 + m * 100 + day) >>> 0
    };
  }

  function buildDailyLevel(info) {
    let s = (info.seed ^ 0x9E3779B9) >>> 0;
    function drand() {
      let t = (s = (s + 0x6D2B79F5) >>> 0);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    const worldId = (info.seed % WORLDS.length) + 1;
    const pool = [1, 2, 3, 4, 5];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(drand() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    const colors = pool.slice(0, 4);
    const pickCol = (idx) => colors[idx % colors.length];

    const tpl = Math.floor(drand() * 4);
    let layout = [];
    let shellCount = 2;

    if (tpl === 0) {
      shellCount = 2;
      layout = [
        { r: 0, c: 3, kind: 'gem', color: pickCol(0), shell: 1 },
        { r: 3, c: 0, kind: 'gem', color: pickCol(1), shell: 1 },
        { r: 1, c: 1, kind: 'chest', hp: 2 },
        { r: 2, c: 2, kind: 'bomb' },
        { r: 0, c: 0, kind: 'gem', color: pickCol(0) },
        { r: 0, c: 1, kind: 'gem', color: pickCol(2) },
        { r: 2, c: 0, kind: 'gem', color: pickCol(3) },
        { r: 1, c: 3, kind: 'gem', color: pickCol(1) },
        { r: 3, c: 2, kind: 'gem', color: pickCol(0) }
      ];
    } else if (tpl === 1) {
      shellCount = 2;
      layout = [
        { r: 0, c: 0, kind: 'gem', color: pickCol(0), shell: 1 },
        { r: 3, c: 3, kind: 'gem', color: pickCol(2), shell: 1 },
        { r: 1, c: 2, kind: 'pillar' },
        { r: 2, c: 1, kind: 'chest', hp: 2 },
        { r: 1, c: 1, kind: 'beam_h' },
        { r: 0, c: 2, kind: 'gem', color: pickCol(0) },
        { r: 2, c: 3, kind: 'gem', color: pickCol(1) },
        { r: 3, c: 1, kind: 'gem', color: pickCol(3) },
        { r: 1, c: 0, kind: 'gem', color: pickCol(0) }
      ];
    } else if (tpl === 2) {
      shellCount = 2;
      layout = [
        { r: 1, c: 1, kind: 'gem', color: pickCol(0), shell: 1 },
        { r: 2, c: 2, kind: 'gem', color: pickCol(1), shell: 1 },
        { r: 0, c: 3, kind: 'chest', hp: 2 },
        { r: 3, c: 0, kind: 'beam_v' },
        { r: 0, c: 1, kind: 'gem', color: pickCol(0) },
        { r: 1, c: 3, kind: 'gem', color: pickCol(2) },
        { r: 2, c: 0, kind: 'gem', color: pickCol(3) },
        { r: 3, c: 2, kind: 'gem', color: pickCol(1) },
        { r: 0, c: 0, kind: 'gem', color: pickCol(0) }
      ];
    } else {
      shellCount = 3;
      layout = [
        { r: 0, c: 1, kind: 'gem', color: pickCol(0), shell: 1 },
        { r: 2, c: 0, kind: 'gem', color: pickCol(1), shell: 1 },
        { r: 3, c: 2, kind: 'gem', color: pickCol(2), shell: 1 },
        { r: 1, c: 2, kind: 'chest', hp: 2 },
        { r: 2, c: 3, kind: 'bomb' },
        { r: 0, c: 3, kind: 'gem', color: pickCol(0) },
        { r: 1, c: 0, kind: 'gem', color: pickCol(3) },
        { r: 3, c: 0, kind: 'gem', color: pickCol(0) },
        { r: 1, c: 1, kind: 'gem', color: pickCol(1) }
      ];
    }

    return {
      id: 0,
      world: worldId,
      name: `Günlük Yarış · ${info.displayDate}`,
      colorCount: 4,
      colors,
      assist: 0.64,
      maxMoves: 22,
      parMoves: 15,
      emptySpawnCount: 2,
      rescue: null,
      objectives: [
        { type: 'color', color: colors[0], count: 10 },
        { type: 'shell', count: shellCount },
        { type: 'chest', count: 1 }
      ],
      tip: 'Herkese aynı harita! En az hamlede bitirip arkadaşınla paylaş!',
      layout
    };
  }

  // ---- Friend Duel Link Encoder/Parser (?duel=D-YYYYMMDD-M-S or L-ID-M-S) ----
  function parseDuelFromUrl() {
    try {
      const raw = new URLSearchParams(window.location.search).get('duel');
      if (!raw) return null;
      const m = /^([DL])-(\d+)-(\d+)-([123])$/.exec(raw.trim());
      if (!m) return null;
      const mode = m[1];
      const num = Number(m[2]);
      const targetMoves = Number(m[3]);
      const targetStars = Number(m[4]);
      if (targetMoves < 1 || targetMoves > 99) return null;
      if (mode === 'D') {
        if (num < 20200101 || num > 20991231) return null;
        const y = Math.floor(num / 10000);
        const mo = Math.floor((num % 10000) / 100);
        const day = num % 100;
        if (mo < 1 || mo > 12 || day < 1 || day > 31) return null;
        return {
          mode: 'D',
          seed: num >>> 0,
          dateKey: `${y}-${String(mo).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
          displayDate: `${String(day).padStart(2, '0')}.${String(mo).padStart(2, '0')}.${y}`,
          targetMoves,
          targetStars
        };
      }
      if (num < 1 || num > LEVELS.length) return null;
      return {
        mode: 'L',
        levelId: num,
        seed: (num * 2654435761) >>> 0,
        targetMoves,
        targetStars
      };
    } catch (_) {
      return null;
    }
  }

  function getDuelShareUrl(stars) {
    const base = (window.location && window.location.protocol && window.location.protocol.startsWith('http'))
      ? `${window.location.origin}${window.location.pathname}`
      : GAME_PUBLIC_URL;
    const code = (isDailyMode && dailyMeta)
      ? `D-${dailyMeta.seed}-${movesUsed}-${stars}`
      : `L-${levelDef.id}-${movesUsed}-${stars}`;
    return `${base}?duel=${code}`;
  }

  function shareDuelLink(stars) {
    const duelUrl = getDuelShareUrl(stars);
    const shareText = (isDailyMode && dailyMeta)
      ? [
          `Block Roll — Günlük Yarış Düellosu (${dailyMeta.displayDate})`,
          `${worldDef.name} haritasını ${movesUsed} hamlede (${stars}/3 Yıldız) geçtim!`,
          `Aynı tahtada rekorumu kırabilir misin?`,
          duelUrl
        ].join('\n')
      : [
          `Block Roll — Bölüm ${levelDef.id} Düellosu (${levelDef.name})`,
          `Bu bölümü ${movesUsed} hamlede (${stars}/3 Yıldız) geçtim!`,
          `Rekorumu kırabilir misin?`,
          duelUrl
        ].join('\n');

    function copyFallback() {
      const done = () => {
        showToast('DÜELLO LİNKİ KOPYALANDI!');
        setKingBubble('Düello linki kopyalandı! Arkadaşına gönder!');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(done).catch(() => {
          legacyCopy();
          done();
        });
      } else {
        legacyCopy();
        done();
      }
    }

    function legacyCopy() {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      } catch (_) {}
    }

    if (navigator.share) {
      navigator.share({
        title: 'Block Roll — Arkadaş Düellosu',
        text: shareText
      }).catch((err) => {
        if (!err || err.name !== 'AbortError') copyFallback();
      });
    } else {
      copyFallback();
    }
  }

  function startDuel(target) {
    hideHomeLobby();
    mapModalEl.classList.add('hidden');
    closeRoyalMenu();
    duelTarget = target;
    duelBannerEl.classList.remove('hidden');
    duelBannerTextEl.textContent = target.mode === 'D'
      ? `GÜNLÜK DÜELLO · Hedef: ${target.targetMoves} Hamleyi Geç!`
      : `BÖLÜM ${target.levelId} DÜELLOSU · Hedef: ${target.targetMoves} Hamleyi Geç!`;

    if (target.mode === 'D') {
      dailyMeta = { seed: target.seed, dateKey: target.dateKey, displayDate: target.displayDate };
      dailyRngState = (target.seed ^ 0x3C6EF372) >>> 0;
      initLevelState(buildDailyLevel(dailyMeta), true);
    } else {
      dailyMeta = null;
      dailyRngState = (target.seed ^ 0x3C6EF372) >>> 0;
      initLevelState(LEVELS[target.levelId - 1], false);
    }
  }

  function exitDuel() {
    duelTarget = null;
    duelBannerEl.classList.add('hidden');
    try {
      if (window.history && window.history.replaceState && window.location.search.includes('duel=')) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    } catch (_) {}
    loadLevel(progress.currentLevel);
  }

  // ---- Victory Fireworks Celebration & Royal Parchment Dialogs ----
  function showVictoryDialog(stars) {
    playRoyalTrumpet();
    playCoinShimmer();
    haptic([20, 35, 25, 35, 50]);
    spawnKingFx(14);
    syncKingBoardMood(false);

    overlayRibbonEl.className = 'dialog-ribbon ribbon-win txt-outline';
    overlayBadgeEl.classList.add('has-sunburst');
    overlayStarsEl.innerHTML = [1, 2, 3]
      .map((n) => `<span class="overlay-star-slot">${ICONS.star(n <= stars, 38)}</span>`)
      .join('');
    overlayStarsEl.classList.remove('hidden');
    for (let sIdx = 0; sIdx < stars; sIdx++) {
      setTimeout(() => playStarSlam(sIdx), 150 + sIdx * 220);
    }
    overlayStreakPillEl.classList.add('hidden');
    if (overlayContinueBtn) overlayContinueBtn.classList.add('hidden');
    if (overlayHallBtn) overlayHallBtn.classList.add('hidden');
    hideCoachGuide();

    if (duelTarget) {
      const beat = movesUsed < duelTarget.targetMoves;
      const tied = movesUsed === duelTarget.targetMoves;
      overlayBadgeEl.innerHTML = beat ? ICONS.trophy(42) : ICONS.swords(42);
      if (beat) {
        overlayRibbonEl.textContent = 'DÜELLOYU KAZANDIN!';
        overlaySubtitleEl.textContent = `${movesUsed} hamleyle arkadaşının ${duelTarget.targetMoves} hamle rekorunu kırdın!`;
        setKingBubble('Rekoru paramparça ettin! Şimdi karşı meydan oku!');
      } else if (tied) {
        overlayRibbonEl.textContent = 'DÜELLO BERABERE!';
        overlaySubtitleEl.textContent = `${movesUsed} hamleyle arkadaşının rekorunu eşitledin!`;
        setKingBubble('Baş başa! Bir hamle daha hızlı bitirebilirsin!');
      } else {
        overlayRibbonEl.textContent = 'BÖLÜM GEÇİLDİ!';
        overlaySubtitleEl.textContent = `${movesUsed} hamle (Düello hedefi: ${duelTarget.targetMoves} hamle)`;
        setKingBubble('Bölümü geçtin! Rekoru kırmak için bir tur daha dene!');
      }
      overlayShareBtn.innerHTML = `${ICONS.swords(15)}<span class="txt-outline">${beat ? 'KARŞI DÜELLO GÖNDER' : 'DÜELLO LİNKİ GÖNDER'}</span>`;
      overlayShareBtn.classList.remove('hidden');
      overlayShareBtn.onclick = () => shareDuelLink(stars);
      overlaySecondaryBtn.textContent = 'TEKRAR';
      overlaySecondaryBtn.onclick = () => startDuel(duelTarget);
      overlayPrimaryBtn.textContent = 'SEFERE DÖN';
      overlayPrimaryBtn.onclick = () => exitDuel();
    } else if (isDailyMode) {
      setKingBubble('Günlük yarışı fethettin! Düello linkini arkadaşına gönder!');
      overlayBadgeEl.innerHTML = ICONS.daily(42);
      overlayRibbonEl.textContent = 'GÜNLÜK ZAFER!';
      overlaySubtitleEl.textContent = `${dailyMeta.displayDate} · ${worldDef.shortName} (${movesUsed} hamle)`;
      overlayShareBtn.innerHTML = `${ICONS.swords(15)}<span class="txt-outline">DÜELLO LİNKİ PAYLAŞ</span>`;
      overlayShareBtn.classList.remove('hidden');
      overlayShareBtn.onclick = () => shareDuelLink(stars);
      overlaySecondaryBtn.textContent = 'TEKRAR';
      overlaySecondaryBtn.onclick = () => startDailyChallenge();
      overlayPrimaryBtn.textContent = 'SEFERE DÖN';
      overlayPrimaryBtn.onclick = () => loadLevel(progress.currentLevel);
    } else {
      setKingBubble(levelDef.rescue ? 'Beni kurtardın! Yaşasın!' : 'Harika zafer! Sıradaki bölüme geçelim!');
      const isWorldFinale = levelDef.id % 10 === 0 && levelDef.id < LEVELS.length;
      const isGrandFinale = levelDef.id === LEVELS.length;
      overlayBadgeEl.innerHTML = isGrandFinale ? ICONS.trophy(42) : ICONS.crown(42);

      if (progress.winStreak >= 1 || lastCoinsEarned > 0) {
        const coinBit = lastCoinsEarned > 0 ? `+${lastCoinsEarned} Altın` : '';
        const streakBit = progress.winStreak >= 1 ? `Seri: ${progress.winStreak}` : '';
        const rewardSuffix = lastRewardNotice ? ` · ${lastRewardNotice}` : '';
        const combined = [coinBit, streakBit].filter(Boolean).join(' · ') + rewardSuffix;
        overlayStreakPillEl.className = 'overlay-streak-pill';
        overlayStreakPillEl.innerHTML = `${ICONS.coin(15)}<span>${combined}</span>`;
        overlayStreakPillEl.classList.remove('hidden');
      }

      if (isGrandFinale) {
        overlayRibbonEl.textContent = 'KRALLIK ŞAMPİYONU!';
        overlaySubtitleEl.textContent = `Tüm ${LEVELS.length} bölümü ve ${WORLDS.length} krallığı fethettin!`;
      } else if (isWorldFinale) {
        const nextW = getWorld(levelDef.world + 1);
        overlayRibbonEl.textContent = `${worldDef.shortName} Tamam!`;
        overlaySubtitleEl.textContent = `Yeni Dünya Açıldı: ${nextW.name}`;
      } else {
        overlayRibbonEl.textContent = levelDef.rescue ? 'KRAL KURTULDU!' : `BÖLÜM ${levelDef.id} GEÇİLDİ!`;
        overlaySubtitleEl.textContent = `${levelDef.name} (${movesUsed} hamle)`;
      }

      overlayShareBtn.innerHTML = `${ICONS.swords(15)}<span class="txt-outline">ARKADAŞA MEYDAN OKU</span>`;
      overlayShareBtn.classList.remove('hidden');
      overlayShareBtn.onclick = () => shareDuelLink(stars);

      const nextHallReady = getNextHallItem();
      if (overlayHallBtn && nextHallReady && getTotalStars() >= nextHallReady.starsReq) {
        overlayHallBtn.innerHTML = `${ICONS.castle(16)}<span class="txt-outline">SALONDA YENİ EKLENTİ HAZIR: ${nextHallReady.name.toUpperCase()}!</span>`;
        overlayHallBtn.classList.remove('hidden');
        overlayHallBtn.onclick = () => {
          overlayEl.classList.add('hidden');
          showHomeLobby();
        };
      }

      overlaySecondaryBtn.textContent = 'TEKRAR';
      overlaySecondaryBtn.onclick = () => loadLevel(levelDef.id);
      if (levelDef.id < LEVELS.length) {
        overlayPrimaryBtn.textContent = isWorldFinale ? 'YENİ DÜNYA' : `BÖLÜM ${levelDef.id + 1}`;
        overlayPrimaryBtn.onclick = () => loadLevel(levelDef.id + 1);
      } else {
        overlayPrimaryBtn.textContent = 'HARİTA';
        overlayPrimaryBtn.onclick = () => { overlayEl.classList.add('hidden'); openMapModal(); };
      }
    }

    overlayEl.classList.remove('hidden');
    renderStreakPlaque();
    updateUndoButton();
  }

  function runVictoryFireworks(stars, bonusBlasts, leftoverMoves, hasMaxMoves) {
    levelStatus = 'celebrating';
    clearFoxDiscovery(false);
    updateUndoButton();
    summonFoxCameo('fly', { side: 'left', mood: 'ecstatic', line: 'Zafer şöleni başlasın!', keepStaying: true, fxCount: 12 });
    showToast('ZAFER ŞÖLENİ!');
    playScepterChime(0);

    // Pick diverse board targets (prefer occupied non-pillar tiles so fireworks shatter remaining cubes)
    const occupied = [];
    const others = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && t.kind !== 'hole' && t.kind !== 'pillar') occupied.push([r, c]);
        else if (!t) others.push([r, c]);
      }
    }
    const pool = occupied.concat(others);
    const fallbackTargets = [[1, 1], [2, 2], [1, 2], [2, 1], [0, 3]];

    let displayLeft = leftoverMoves;
    const now = performance.now();

    for (let i = 0; i < bonusBlasts; i++) {
      const target = pool.length ? pool[i % pool.length] : fallbackTargets[i % fallbackTargets.length];
      const [tr, tc] = target;
      const launchAt = now + 130 + i * 230;
      const detonateAt = launchAt + 185;
      const isBomb = i % 2 === 0;

      delayedActions.push({
        at: launchAt,
        fn: () => {
          if (levelStatus !== 'celebrating') return;
          if (hasMaxMoves && displayLeft > 0) {
            displayLeft--;
            movesLeftNumEl.textContent = `${displayLeft}`;
            movesCrestEl.classList.remove('moves-bump');
            void movesCrestEl.offsetWidth;
            movesCrestEl.classList.add('moves-bump');
          }
          const p = cellXZ(tr, tc);
          vfx.spawnFireworkArc(hasMaxMoves ? movesCrestEl : kingBtn, p.x, p.z, 190);
          playScepterChime(Math.min(5, i));
        }
      });

      delayedActions.push({
        at: detonateAt,
        fn: () => {
          if (levelStatus !== 'celebrating') return;
          const p = cellXZ(tr, tc);
          haptic(18);
          triggerShake(0.19);
          if (vfx.spawnThemeBurst) vfx.spawnThemeBurst(p.x, p.z, true);
          if (isBomb) {
            playBoomSound(false);
            vfx.spawnBombBlastFX(p.x, p.z, false);
            spawnShatterFX(tr, tc, [1.0, 0.78, 0.22], 14, 2.7);
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const rr = tr + dr, cc = tc + dc;
                if (rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE && grid[rr][cc] && grid[rr][cc].kind !== 'hole' && grid[rr][cc].kind !== 'pillar') {
                  const colRgb = grid[rr][cc].color ? getColorDef(grid[rr][cc].color).rgb : [1.0, 0.82, 0.28];
                  grid[rr][cc] = null;
                  spawnShatterFX(rr, cc, colRgb, 6, 1.6);
                }
              }
            }
          } else {
            const axis = i % 4 === 1 ? 'h' : 'v';
            spawnBeamFX(tr, tc, axis);
            spawnShatterFX(tr, tc, [0.48, 0.92, 1.0], 12, 2.4);
            for (let k = 0; k < SIZE; k++) {
              const rr = axis === 'h' ? tr : k;
              const cc = axis === 'h' ? k : tc;
              if (grid[rr][cc] && grid[rr][cc].kind !== 'hole' && grid[rr][cc].kind !== 'pillar') {
                const colRgb = grid[rr][cc].color ? getColorDef(grid[rr][cc].color).rgb : [0.55, 0.90, 1.0];
                grid[rr][cc] = null;
                spawnShatterFX(rr, cc, colRgb, 6, 1.6);
              }
            }
          }
        }
      });
    }

    delayedActions.push({
      at: now + 130 + bonusBlasts * 230 + 440,
      fn: () => {
        if (levelStatus !== 'celebrating') return;
        levelStatus = 'won';
        showVictoryDialog(stars);
      }
    });

    ensureLoop();
  }

  function handleLevelWin() {
    if (levelStatus !== 'playing') return;
    hammerMode = false;
    previewBooster = null;
    lastRewardNotice = '';
    lostStreakBackup = 0;
    recordQuest('win', 1);
    const wasBossLevel = Boolean(bossState && bossState.active);
    if (bossState && bossState.active && bossState.hp > 0) {
      bossState.hp = 0;
      renderBossBar();
    }

    const stars = movesUsed <= levelDef.parMoves ? 3
      : movesUsed <= Math.ceil(levelDef.parMoves * 1.48) ? 2 : 1;

    if (isDailyMode && dailyMeta) {
      const prev = progress.dailyBest[dailyMeta.dateKey];
      if (!prev || stars > prev.stars || (stars === prev.stars && movesUsed < prev.moves)) {
        progress.dailyBest[dailyMeta.dateKey] = { moves: movesUsed, stars };
      }
      saveProgress();
    } else if (!duelTarget) {
      levelFailStreaks[levelDef.id] = 0;
      const prevStars = progress.stars[levelDef.id] || 0;
      if (stars > prevStars) progress.stars[levelDef.id] = stars;
      if (levelDef.id < LEVELS.length && progress.maxUnlocked < levelDef.id + 1) {
        progress.maxUnlocked = levelDef.id + 1;
      }
      progress.winStreak = Math.min(99, (progress.winStreak || 0) + 1);

      // Chandelier Blessing progression: every 3 campaign wins recharges free royal tool gift!
      if (hasHallUpgrade('chandelier') && !progress.chandelierReady) {
        progress.chandelierWins = (progress.chandelierWins || 0) + 1;
        if (progress.chandelierWins >= 3) {
          progress.chandelierReady = true;
          progress.chandelierWins = 0;
        }
      }

      // Skill-earned Royal Toolbelt rewards (zero pay-to-win!)
      const mKey = `m${levelDef.id}`;
      const sKey = `s${levelDef.id}`;
      if (wasBossLevel && !progress.rewardedLevels[`b${levelDef.id}`]) {
        progress.rewardedLevels[`b${levelDef.id}`] = true;
        progress.tools.hammer = Math.min(9, progress.tools.hammer + 2);
        progress.tools.shuffle = Math.min(9, progress.tools.shuffle + 2);
        lastRewardNotice = 'BOSS GANİMETİ: +2 Çekiç & +2 Karıştırıcı!';
      } else if (levelDef.id % 5 === 0 && !progress.rewardedLevels[mKey]) {
        progress.rewardedLevels[mKey] = true;
        progress.tools.hammer = Math.min(9, progress.tools.hammer + 1);
        progress.tools.shuffle = Math.min(9, progress.tools.shuffle + 1);
        lastRewardNotice = '+1 Çekiç & +1 Karıştırıcı!';
      } else if (stars === 3 && !progress.rewardedLevels[sKey]) {
        progress.rewardedLevels[sKey] = true;
        if (levelDef.id % 2 === 1) {
          progress.tools.hammer = Math.min(9, progress.tools.hammer + 1);
          lastRewardNotice = '+1 Altın Çekiç!';
        } else {
          progress.tools.shuffle = Math.min(9, progress.tools.shuffle + 1);
          lastRewardNotice = '+1 Karıştırıcı!';
        }
      }
      saveProgress();
      renderStreakPlaque();
      updatePalaceBadges();
    }

    const maxM = getEffectiveMaxMoves();
    const leftoverMoves = maxM ? Math.max(0, maxM - movesUsed) : 0;
    lastCoinsEarned = 35 + stars * 15 + Math.min(8, leftoverMoves) * 8 + (wasBossLevel ? 40 : 0);
    addCoins(lastCoinsEarned);
    addLeagueTrophies(isDailyMode ? 30 : (15 + stars * 5 + (wasBossLevel ? 25 : 0)));
    const bonusBlasts = maxM ? Math.min(5, leftoverMoves) : (stars === 3 ? 3 : 2);

    if (bonusBlasts > 0) {
      runVictoryFireworks(stars, bonusBlasts, leftoverMoves, Boolean(maxM));
    } else {
      levelStatus = 'won';
      showVictoryDialog(stars);
    }
  }

  function handleLevelLoss(reason) {
    if (levelStatus !== 'playing') return;
    hammerMode = false;
    levelStatus = 'lost';
    hideCoachGuide();
    if (overlayContinueBtn) overlayContinueBtn.classList.add('hidden');

    if (isEndlessMode) {
      playRoyalTrumpet();
      haptic([24, 30, 24]);
      syncKingBoardMood(false);
      const bestFinal = Math.max(endlessScore, progress.endlessBest || 0);
      if (endlessScore > (progress.endlessBest || 0)) {
        progress.endlessBest = endlessScore;
        endlessNewBestRun = true;
      }
      if (endlessWorldStep > (progress.endlessBestWorld || 1)) {
        progress.endlessBestWorld = endlessWorldStep;
      }
      saveProgress();
      setKingBubble(endlessNewBestRun ? 'Muhteşem! Yeni Maraton rekoru kırdın!' : 'Harika maratondu! Bir tur daha dene!');
      overlayRibbonEl.className = `dialog-ribbon ${endlessNewBestRun ? 'ribbon-win' : 'ribbon-boss'} txt-outline`;
      overlayRibbonEl.textContent = endlessNewBestRun ? 'YENİ MARATON REKORU!' : 'MARATON TAMAMLANDI!';
      overlayBadgeEl.innerHTML = ICONS.trophy(44);
      overlayBadgeEl.classList.add('has-sunburst');
      overlayStarsEl.classList.add('hidden');
      overlayStreakPillEl.className = 'overlay-streak-pill';
      overlayStreakPillEl.innerHTML = `${ICONS.marathon(16)}<span>Skor: ${endlessScore.toLocaleString('tr-TR')} · Rekor: ${bestFinal.toLocaleString('tr-TR')}</span>`;
      overlayStreakPillEl.classList.remove('hidden');
      overlaySubtitleEl.textContent = `Ulaşılan Dünya: D${endlessWorldStep} (${worldDef.shortName}) · ${movesUsed} hamle`;
      overlayShareBtn.innerHTML = `${ICONS.share(15)}<span class="txt-outline">MARATON SKORUNU PAYLAŞ</span>`;
      overlayShareBtn.classList.remove('hidden');
      if (overlayHallBtn) overlayHallBtn.classList.add('hidden');
      overlayShareBtn.onclick = () => shareEndlessScore();
      overlaySecondaryBtn.textContent = 'SEFERE DÖN';
      overlaySecondaryBtn.onclick = () => loadLevel(progress.currentLevel);
      overlayPrimaryBtn.textContent = 'TEKRAR OYNA';
      overlayPrimaryBtn.onclick = () => startEndlessMarathon();
      overlayEl.classList.remove('hidden');
      updateUndoButton();
      return;
    }

    if (!isSeededRun()) {
      levelFailStreaks[levelDef.id] = (levelFailStreaks[levelDef.id] || 0) + 1;
      failCountedOnLoss = true;
      lostStreakBackup = progress.winStreak || 0;
      if (progress.winStreak > 0) {
        progress.winStreak = 0;
        saveProgress();
        renderStreakPlaque();
      }
    } else {
      failCountedOnLoss = false;
      lostStreakBackup = 0;
    }

    playFanfare(false);
    haptic([24, 30, 24]);
    clearFoxDiscovery(false);
    summonFoxCameo('walk', {
      side: 'left',
      mood: 'gameover',
      line:
        reason === 'rescue' ? `${worldDef.hazardName} yetişti! Tekrar deneyelim!` :
        reason === 'moves' ? 'Hamlemiz bitti! 3’lü ve 4’lü kombo kuralım!' :
        'Tahta kilitlendi! Bir hamle geri alabiliriz.',
      keepStaying: true,
      forceWalk: true
    });

    overlayShareBtn.classList.add('hidden');
    if (overlayHallBtn) overlayHallBtn.classList.add('hidden');
    if (lostStreakBackup > 0 && !isSeededRun()) {
      overlayStreakPillEl.className = 'overlay-streak-pill streak-lost';
      overlayStreakPillEl.innerHTML = `${ICONS.flame(14)}<span>${lostStreakBackup} Galibiyet Serisi Sıfırlandı</span>`;
      overlayStreakPillEl.classList.remove('hidden');
    } else {
      overlayStreakPillEl.classList.add('hidden');
    }

    overlayRibbonEl.className = 'dialog-ribbon ribbon-loss txt-outline';
    overlayRibbonEl.textContent =
      reason === 'rescue' ? 'KRAL KURTARILAMADI' :
      reason === 'moves' ? 'HAMLE BİTTİ!' :
      'HAMLE KALMADI';
    overlayBadgeEl.innerHTML = reason === 'rescue' ? ICONS.hazard(worldDef.key, 42) : ICONS.shell(worldDef.shellType, 42);
    overlayBadgeEl.classList.remove('has-sunburst');
    overlayStarsEl.classList.add('hidden');
    overlaySubtitleEl.textContent =
      reason === 'rescue' ? `${worldDef.hazardName} doldu — hızlı kombolarla geri it!` :
      reason === 'moves' ? 'Daha az hamlede geçmek için 3’lü/4’lü ve Güç Küpü kur!' :
      'Geri alıp farklı bir yön deneyebilirsin.';

    // Royal Gold "+5 Hamle ile Devam Et" Rescue Option when moves run out (non-Duel runs!)
    if (overlayContinueBtn) {
      if (reason === 'moves' && !duelTarget && !isEndlessMode) {
        const contCost = runContinueCount === 0 ? 100 : runContinueCount === 1 ? 180 : 280;
        const canAfford = (progress.coins || 0) >= contCost;
        overlayContinueBtn.className = `royal-btn btn-gold overlay-continue-btn${canAfford ? '' : ' is-short'}`;
        overlayContinueBtn.innerHTML = `<span class="txt-outline">+5 HAMLE DEVAM ET</span><span class="continue-price-pill">${ICONS.coin(14)}<span>${contCost}</span></span>`;
        overlayContinueBtn.classList.remove('hidden');
        overlayContinueBtn.onclick = () => {
          if ((progress.coins || 0) < contCost) {
            playBumpSound();
            haptic(14, 'warning');
            showToast(`YETERSİZ ALTIN! (${progress.coins || 0}/${contCost})`);
            return;
          }
          progress.coins = Math.max(0, (progress.coins || 0) - contCost);
          runContinueCount++;
          if (runMaxMoves !== null) runMaxMoves += 5;
          if (failCountedOnLoss && levelFailStreaks[levelDef.id] > 0) {
            levelFailStreaks[levelDef.id]--;
            failCountedOnLoss = false;
          }
          if (lostStreakBackup > 0 && !isSeededRun()) {
            progress.winStreak = lostStreakBackup;
            lostStreakBackup = 0;
            renderStreakPlaque();
          }
          saveProgress();
          syncLobbyCoinsUI();
          levelStatus = 'playing';
          overlayEl.classList.add('hidden');
          overlayContinueBtn.classList.add('hidden');
          renderMovesCrest();
          movesCrestEl.classList.remove('moves-bump');
          void movesCrestEl.offsetWidth;
          movesCrestEl.classList.add('moves-bump');
          updateUndoButton();
          playGoldCoinDrop();
          playRoyalTrumpet();
          haptic([18, 28, 36], 'success');
          vfx.spawnFeverBurst();
          showToast('+5 HAMLE EKLENDİ! DEVAM!');
          summonFoxCameo('fly', { side: 'right', mood: 'ecstatic', line: 'Harika! +5 hamleyle bu bölümü alıyoruz!', stayMs: 2600, fxCount: 10 });
          ensureLoop();
        };
      } else {
        overlayContinueBtn.classList.add('hidden');
      }
    }

    overlaySecondaryBtn.textContent = 'GERİ AL';
    overlaySecondaryBtn.onclick = () => undoMove();
    overlayPrimaryBtn.textContent = 'TEKRAR DENE';
    overlayPrimaryBtn.onclick = () => {
      if (duelTarget) startDuel(duelTarget);
      else if (isDailyMode) startDailyChallenge();
      else loadLevel(levelDef.id);
    };
    overlayEl.classList.remove('hidden');
    updateUndoButton();
  }

  // ---- Shared Level Initializer (50 Campaign Levels + Daily + Friend Duel) ----
  function initLevelState(def, daily) {
    isDailyMode = daily;
    levelDef = def;
    hammerMode = false;
    comboStreak = 0;
    feverTurnsLeft = 0;
    lostStreakBackup = 0;
    failCountedOnLoss = false;
    runContinueCount = 0;
    lastCoinsEarned = 0;
    boardLockHintShown = false;
    if (isSeededRun()) {
      runTools = { hammer: 1, shuffle: 1 };
    } else if (isEndlessMode) {
      runTools = { hammer: 2, shuffle: 2 };
    }

    // Lock effective move limit once for this attempt so Undo can never add extra moves mid-run
    if (!levelDef.maxMoves) {
      runMaxMoves = null;
    } else if (isSeededRun()) {
      runMaxMoves = levelDef.maxMoves;
    } else {
      const failsForMoves = levelFailStreaks[levelDef.id] || 0;
      const mercyExtra = failsForMoves >= 3 ? 5 : failsForMoves >= 2 ? 3 : failsForMoves === 1 ? 1 : 0;
      runMaxMoves = levelDef.maxMoves + mercyExtra;
    }

    applyWorldTheme(getWorld(levelDef.world));
    clearAllAnims();
    triggerCamIntro();
    overlayEl.classList.add('hidden');
    tutorialOverlayEl.classList.add('hidden');
    if (overlayContinueBtn) overlayContinueBtn.classList.add('hidden');
    overlayShareBtn.classList.add('hidden');
    if (overlayHallBtn) overlayHallBtn.classList.add('hidden');
    overlayStreakPillEl.classList.add('hidden');

    grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
    holeSet = new Set((levelDef.holes || []).map(([hr, hc]) => `${hr},${hc}`));
    goldTileSet = new Set((levelDef.goldTiles || []).map(([gr, gc]) => `${gr},${gc}`));
    if (levelDef.holes) {
      levelDef.holes.forEach(([hr, hc]) => {
        if (hr >= 0 && hr < SIZE && hc >= 0 && hc < SIZE) {
          grid[hr][hc] = { id: -(hr * SIZE + hc + 1), kind: 'hole', color: 0, row: hr, col: hc };
        }
      });
    }
    objProgress = levelDef.objectives.map(() => 0);
    movesUsed = 0;

    // Invisible mercy boost on 2+ campaign retries + Royal Explorer Fox + Throne Hall permanent Scepter perks!
    const fails = isSeededRun() ? 0 : (levelFailStreaks[levelDef.id] || 0);
    const royalPerkCharge = (!isSeededRun() && getActiveFoxSkin().id === 'royal') ? 2 : 0;
    const hallThroneCharge = (!isSeededRun() && hasHallUpgrade('throne')) ? 1 : 0;
    const hallCarpetCharge = (!isSeededRun() && !isEndlessMode && progress.winStreak >= 1 && hasHallUpgrade('carpet')) ? 1 : 0;
    const starterCharge = Math.min(
      KING_CHARGE_MAX - 1,
      Math.max(royalPerkCharge, fails >= 2 ? Math.min(4, fails + 1) : 0) + hallThroneCharge + hallCarpetCharge
    );
    kingCharge = starterCharge;
    kingChargeColors = Array.from({ length: starterCharge }, (_, i) => getAllowedColors()[i % getAllowedColors().length]);
    kingReady = false;
    rescueDanger = 0;
    levelStatus = 'playing';
    history = [];
    nextQueue = [];

    // Populate starting layout (supports all 500-level mechanics; never places inside void holes!)
    vineClearedThisTurn = false;
    levelDef.layout.forEach((item, i) => {
      if (isHole(item.r, item.c)) return;
      const tile = {
        id: nextTileId++,
        kind: item.kind || 'gem',
        color: item.color || 0,
        shell: item.shell || 0,
        hp: item.hp || 0,
        chained: Boolean(item.chained),
        chameleon: Boolean(item.chameleon),
        countdown: item.countdown || 0,
        row: item.r,
        col: item.c
      };
      grid[item.r][item.c] = tile;
      spawnHopAnim(tile, item.r, item.c, i * 28);
    });

    // Royal Win Streak Starting Gift ("Kralın Hediyesi" on Campaign Levels!)
    let streakGiftToast = '';
    if (!isSeededRun() && !isEndlessMode && progress.winStreak >= 1) {
      const empty = getEmptyCells();
      if (empty.length > 0) {
        // Prefer center cells for maximum immediate combo delight
        const centerPref = empty.find((e) => (e.r === 1 || e.r === 2) && (e.c === 1 || e.c === 2)) || empty[0];
        const s = progress.winStreak;
        const giftKind = s >= 3 ? 'joker' : s === 2 ? 'bomb' : (levelDef.id % 2 === 0 ? 'beam_v' : 'beam_h');
        const giftTile = { id: nextTileId++, kind: giftKind, color: 0, shell: 0, row: centerPref.r, col: centerPref.c };
        grid[centerPref.r][centerPref.c] = giftTile;
        spawnHopAnim(giftTile, centerPref.r, centerPref.c, 260);
        if (s >= 3) {
          kingCharge = Math.max(kingCharge, 5);
          kingChargeColors = Array.from({ length: kingCharge }, (_, i) => getAllowedColors()[i % getAllowedColors().length]);
          streakGiftToast = `SERİ x${s}! JOKER + ASA ŞARJI!`;
        } else if (s === 2) {
          streakGiftToast = 'SERİ x2! GÜNEŞ BOMBASI HEDİYESİ!';
        } else {
          streakGiftToast = 'SERİ x1! YILDIRIM HEDİYESİ!';
        }
      }
    }

    refillNextQueue();
    if (isEndlessMode) {
      levelBadgeEl.textContent = 'Sonsuz Maraton';
      menuLevelPillEl.textContent = '∞';
    } else if (duelTarget) {
      levelBadgeEl.textContent = duelTarget.mode === 'D' ? 'Günlük Düello' : `Bölüm ${levelDef.id} Düello`;
      menuLevelPillEl.textContent = 'VS';
    } else if (isDailyMode) {
      levelBadgeEl.textContent = 'Günlük Yarış';
      menuLevelPillEl.textContent = 'GÜN';
    } else {
      levelBadgeEl.textContent = `Bölüm ${levelDef.id}`;
      menuLevelPillEl.textContent = `${levelDef.id}`;
    }
    closeRoyalMenu();
    renderObjectives();
    renderRescueBar();
    initBossForLevel();
    renderMovesCrest();
    renderKingMeter(false);
    renderStreakPlaque();
    renderComboFlame(false);
    updateUndoButton();
    syncKingBoardMood(false);
    setKingBubble(duelTarget ? `Hedef: ${duelTarget.targetMoves} hamleyi geçip düelloyu kazan!` : levelDef.tip);

    if (duelTarget) {
      showToast(`DÜELLO! HEDEF: ${duelTarget.targetMoves} HAMLE`);
    } else if (isDailyMode && dailyMeta) {
      showToast(`GÜNLÜK YARIŞ · ${dailyMeta.displayDate}`);
    } else if (levelDef.rescue) {
      showToast(`KRALI KURTAR: ${worldDef.hazardName.toUpperCase()}!`);
      triggerKingReaction('panic', levelDef.tip, 1600, 0);
    } else if (levelDef.difficulty === 'boss') {
      showToast(`BOSS BÖLÜMÜ · BÖLÜM ${levelDef.id}!`);
    } else if (levelDef.difficulty === 'super') {
      showToast('SÜPER ZOR BÖLÜM!');
    } else if (levelDef.difficulty === 'hard') {
      showToast('ZOR BÖLÜM!');
    } else if (streakGiftToast) {
      showToast(streakGiftToast);
    }

    if (typeof loadLevel === 'function') {
      // keep clean sync
    }
    clearFoxDiscovery(false);
    movesSinceDiscovery = 0;
    setFoxInstantAway();
    if (!homeLobbyEl || homeLobbyEl.classList.contains('hidden')) {
      if (!isSeededRun()) showTutorialIfNeeded(levelDef.id);
      resetIdleHintTimer();
      // Graceful 3D Depth-Walk welcome cameo on level start -> smoothly steps back off-stage!
      const introLine = duelTarget ? `Hedef: ${duelTarget.targetMoves} hamleyi geçip düelloyu kazan!` : levelDef.tip;
      summonFoxCameo(levelDef.rescue ? 'walk' : 'walk', {
        side: 'left',
        mood: levelDef.rescue ? 'panic' : 'cheer',
        line: introLine,
        stayMs: 2900,
        forceWalk: true
      });
      setTimeout(() => updateCoachGuide(), 420);
    }
    ensureLoop();
  }

  // ---- 9:16 Painterly CGI Royal Throne Hall Progression Engine (8 Live Upgrades + Perks!) ----
  let lobbyBubbleHideTimer = null;
  let lobbyFoxCheerTimer = null;
  let lobbyQuipIndex = 0;

  function triggerLobbyFoxCelebrate(withHearts = true, ms = 1600) {
    if (!lobbyKingImgEl) return;
    const sk = getActiveFoxSkin();
    if (sk && sk.sprites && sk.sprites.cheer) {
      lobbyKingImgEl.src = sk.sprites.cheer;
    }
    lobbyKingImgEl.classList.remove('lobby-king-boop');
    void lobbyKingImgEl.offsetWidth;
    lobbyKingImgEl.classList.add('lobby-king-boop');
    spawnKingFx(withHearts ? 10 : 12, withHearts, lobbyKingFxEl);
    clearTimeout(lobbyFoxCheerTimer);
    lobbyFoxCheerTimer = setTimeout(() => {
      const curSk = getActiveFoxSkin();
      if (lobbyKingImgEl && curSk && curSk.sprites) {
        lobbyKingImgEl.src = curSk.sprites.idle;
      }
    }, ms);
  }

  function spawnHallBuildFX(uPct = 50, vPct = 56) {
    if (!hallBuildFxEl) return;
    const ring = document.createElement('span');
    ring.className = 'hall-burst-ring';
    ring.style.left = `${uPct}%`;
    ring.style.top = `${vPct}%`;
    hallBuildFxEl.appendChild(ring);
    setTimeout(() => ring.remove(), 820);

    const count = 14;
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = i % 2 === 0 ? 'king-star' : 'king-coin';
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 42 + Math.random() * 54;
      sp.style.left = `${uPct}%`;
      sp.style.top = `${vPct}%`;
      sp.style.setProperty('--dx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
      sp.style.setProperty('--dy', `${(Math.sin(ang) * dist - 14).toFixed(1)}px`);
      hallBuildFxEl.appendChild(sp);
      setTimeout(() => sp.remove(), 880);
    }
  }

  const THRONE_HALL_ITEMS = [
    {
      id: 'throne',
      name: 'Kraliyet Tahtı',
      starsReq: 1,
      pinU: 68,
      pinV: 56,
      icon: 'crown',
      perkShort: 'Taht Gücü',
      perkDesc: '+1 Çekiç & bölüm başı kalıcı +1 Asa şarjı',
      foxLine: 'Yaşasın! Altın Tahtıma kuruldum! Her bölüme +1 Asa şarjıyla başlıyoruz!'
    },
    {
      id: 'carpet',
      name: 'Kırmızı Kadife Halı',
      starsReq: 3,
      pinU: 30,
      pinV: 71,
      icon: 'flame',
      perkShort: 'Kraliyet Serisi',
      perkDesc: 'Galibiyet serisinde +1 ekstra başlangıç Asa şarjı',
      foxLine: 'Kırmızı halı serildi! Seri yaptıkça Altın Asam daha hızlı dolacak!'
    },
    {
      id: 'chandelier',
      name: 'Büyük Kristal Avize',
      starsReq: 6,
      pinU: 50,
      pinV: 23,
      icon: 'scepter',
      perkShort: 'Avize Bereketi',
      perkDesc: '+%15 Maraton skoru & her 3 zaferde avizeden bedava araç',
      foxLine: 'Kristal Avize ışıldıyor! Hemen avizeye dokun ve ilk Bereketi topla!'
    },
    {
      id: 'canopy',
      name: 'Altın Kubbe & Perdeler',
      starsReq: 10,
      pinU: 50,
      pinV: 40,
      icon: 'castle',
      perkShort: 'Hızlı Asa',
      perkDesc: "3'lü & 4'lü kombolarda +1 ekstra Asa şarjı",
      foxLine: "Muhteşem altın kubbe! Artık 3'lü ve 4'lü kombolar Asamı turbo dolduruyor!"
    },
    {
      id: 'candelabra',
      name: 'Yanan Altın Şamdanlar',
      starsReq: 15,
      pinU: 86,
      pinV: 62,
      icon: 'flame',
      perkShort: 'Uzun Ateş',
      perkDesc: 'Ateş Modu (x2) 3 yerine 4 hamle sürer',
      foxLine: 'Altın şamdanlar yandı! Ateş Modu (x2) artık 4 hamle boyunca sürecek!'
    },
    {
      id: 'banners',
      name: 'Kraliyet Sancakları',
      starsReq: 21,
      pinU: 70,
      pinV: 51,
      icon: 'swords',
      perkShort: 'Boss Kırıcı',
      perkDesc: 'Boss savaşlarında kalıcı +%15 ekstra hasar',
      foxLine: 'Kraliyet sancakları dalgalanıyor! Boss savaşlarında +%15 güçlü vuruyoruz!'
    },
    {
      id: 'palms',
      name: 'Saray Palmiyeleri',
      starsReq: 28,
      pinU: 68,
      pinV: 59,
      icon: 'star',
      perkShort: 'Vaha Koruması',
      perkDesc: 'Engel (kabuk/zincir/sarmaşık) kırarken +1 ekstra Asa şarjı',
      foxLine: 'Zümrüt palmiyeler harika! Engel kırdıkça ekstra Asa gücü kazanacağız!'
    },
    {
      id: 'chest',
      name: 'Kraliyet Hazine Sandığı',
      starsReq: 36,
      pinU: 82,
      pinV: 75,
      icon: 'chest',
      perkShort: 'Büyük Final',
      perkDesc: '+3 Çekiç, +3 Karıştırıcı & salondan hızlı görev erişimi',
      foxLine: 'TAHT SALONU 8/8 TAMAMLANDI! +3 Çekiç ve +3 Karıştırıcı ganimetin hazır!'
    }
  ];

  function hasHallUpgrade(id) {
    return Boolean(progress.throneHall && progress.throneHall[id]);
  }

  function getBuiltHallCount() {
    let n = 0;
    for (let i = 0; i < THRONE_HALL_ITEMS.length; i++) {
      if (hasHallUpgrade(THRONE_HALL_ITEMS[i].id)) n++;
    }
    return n;
  }

  function getNextHallItem() {
    for (let i = 0; i < THRONE_HALL_ITEMS.length; i++) {
      if (!hasHallUpgrade(THRONE_HALL_ITEMS[i].id)) return THRONE_HALL_ITEMS[i];
    }
    return null;
  }

  function getReadyHallCount() {
    const total = getTotalStars();
    let ready = 0;
    for (let i = 0; i < THRONE_HALL_ITEMS.length; i++) {
      const it = THRONE_HALL_ITEMS[i];
      if (!hasHallUpgrade(it.id) && total >= it.starsReq) ready++;
    }
    return ready;
  }

  function getHallIconHtml(item, size = 22) {
    if (!item) return ICONS.castle(size);
    if (item.icon === 'crown') return ICONS.crown(size);
    if (item.icon === 'flame') return ICONS.flame(size);
    if (item.icon === 'scepter') return ICONS.scepter(size);
    if (item.icon === 'castle') return ICONS.castle(size);
    if (item.icon === 'swords') return ICONS.swords(size);
    if (item.icon === 'star') return ICONS.star(true, size);
    if (item.icon === 'chest') return ICONS.chest(size);
    return ICONS.castle(size);
  }

  function renderThroneHall(justBuiltId = null) {
    const totalStars = getTotalStars();
    const builtCount = getBuiltHallCount();
    const nextItem = getNextHallItem();
    const hasThrone = hasHallUpgrade('throne');
    const hasChand = hasHallUpgrade('chandelier');
    const claimableQ = getClaimableQuestCount();

    // Toggle all 8 pixel-locked 9:16 CGI upgrade layers (+ front armrests paired with throne!)
    Object.keys(hallLayerEls).forEach((key) => {
      const el = hallLayerEls[key];
      if (!el) return;
      const built = key === 'armrests' ? hasThrone : hasHallUpgrade(key);
      el.classList.toggle('is-built', built);
      if (justBuiltId === key && built) {
        el.classList.remove('just-built');
        void el.offsetWidth;
        el.classList.add('just-built');
        setTimeout(() => el.classList.remove('just-built'), 820);
      }
    });

    if (hallCandleFlamesEl) {
      hallCandleFlamesEl.classList.toggle('hidden', !hasHallUpgrade('candelabra'));
    }

    if (lobbyFoxAnchorEl) {
      lobbyFoxAnchorEl.classList.remove('fox-on-throne');
    }

    if (hallChandHitEl) {
      hallChandHitEl.classList.toggle('hidden', !hasChand);
      hallChandHitEl.classList.toggle('chand-blessing', hasChand && Boolean(progress.chandelierReady));
    }
    if (hallPinChandEl) {
      hallPinChandEl.classList.toggle('hidden', !(hasChand && progress.chandelierReady));
    }

    if (hallPinChestEl) {
      hallPinChestEl.classList.toggle('chest-has-reward', claimableQ > 0);
    }
    if (hallChestPipEl) {
      hallChestPipEl.textContent = `${claimableQ}`;
      hallChestPipEl.classList.toggle('hidden', claimableQ <= 0);
    }

    if (hallBuildPinEl) {
      if (!nextItem) {
        hallBuildPinEl.classList.add('hidden');
      } else {
        const ready = totalStars >= nextItem.starsReq;
        hallBuildPinEl.classList.remove('hidden');
        hallBuildPinEl.classList.toggle('pin-ready', ready);
        hallBuildPinEl.style.setProperty('--pin-u', `${nextItem.pinU}%`);
        hallBuildPinEl.style.setProperty('--pin-v', `${nextItem.pinV}%`);
        hallBuildPinEl.title = `${nextItem.name} (${nextItem.starsReq} Yıldız) — ${nextItem.perkDesc}`;
        if (hallBuildPinIconEl) hallBuildPinIconEl.innerHTML = ICONS.star(ready, 14);
        if (hallBuildPinTextEl) hallBuildPinTextEl.textContent = ready ? 'İNŞA ET!' : `${nextItem.starsReq}`;
      }
    }

    if (lobbyHallCountTagEl) {
      lobbyHallCountTagEl.textContent = `${builtCount}/8`;
    }
  }

  function buildThroneHallItem(id, opts = {}) {
    const item = THRONE_HALL_ITEMS.find((x) => x.id === id);
    if (!item || hasHallUpgrade(id)) return false;
    const totalStars = getTotalStars();
    if (!opts.force && totalStars < item.starsReq) {
      playBumpSound();
      showLobbyFoxBubble(`${item.name} için ${item.starsReq - totalStars} yıldız daha gerekli!`);
      return false;
    }

    if (!progress.throneHall || typeof progress.throneHall !== 'object') progress.throneHall = {};
    progress.throneHall[id] = true;

    let bonusToast = '';
    if (id === 'throne') {
      progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + 1);
      bonusToast = ' · +1 ALTIN ÇEKİÇ!';
    } else if (id === 'chandelier') {
      progress.chandelierReady = true;
      progress.chandelierWins = 0;
      bonusToast = ' · AVİZE BEREKETİ HAZIR!';
    } else if (id === 'chest') {
      progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + 3);
      progress.tools.shuffle = Math.min(9, (progress.tools.shuffle || 0) + 3);
      bonusToast = ' · +3 ÇEKİÇ & +3 KARIŞTIRICI!';
    }

    saveProgress();
    playRoyalTrumpet();
    playCoinShimmer();
    haptic([18, 28, 22, 38]);
    spawnHallBuildFX(item.pinU, item.pinV);
    triggerLobbyFoxCelebrate(true, 2200);
    playFoxChirp(true);
    showLobbyFoxBubble(item.foxLine, 3800);
    showToast(`${item.name.toUpperCase()} İNŞA EDİLDİ${bonusToast}`);

    renderHomeLobby(id);
    if (calendarModalEl && !calendarModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeCalendarModal();
      return;
    }
    if (leagueModalEl && !leagueModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLeagueModal();
      return;
    }
    if (throneHallModalEl && !throneHallModalEl.classList.contains('hidden')) {
      renderThroneHallModal();
    }
    return true;
  }

  function collectChandelierBlessing() {
    if (!hasHallUpgrade('chandelier')) return;
    if (!progress.chandelierReady) {
      playFoxChirp(false);
      const rem = Math.max(1, 3 - (progress.chandelierWins || 0));
      showLobbyFoxBubble(`Avize Bereketi için ${rem} bölüm zaferi kaldı!`);
      return;
    }
    const giveHammer = (progress.tools.hammer || 0) <= (progress.tools.shuffle || 0);
    if (giveHammer) {
      progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + 1);
    } else {
      progress.tools.shuffle = Math.min(9, (progress.tools.shuffle || 0) + 1);
    }
    progress.chandelierReady = false;
    progress.chandelierWins = 0;
    saveProgress();

    playRoyalTrumpet();
    playCoinShimmer();
    haptic([16, 24, 30]);
    spawnHallBuildFX(50, 23);
    triggerLobbyFoxCelebrate(false, 1800);
    playFoxChirp(true);
    const rewardLabel = giveHammer ? '+1 ALTIN ÇEKİÇ' : '+1 KARIŞTIRICI';
    showToast(`AVİZE BEREKETİ! ${rewardLabel}!`);
    showLobbyFoxBubble(`Avize Bereketi toplandı: ${rewardLabel}!`);
    renderHomeLobby();
  }

  function renderThroneHallModal() {
    if (!throneHallListEl) return;
    const totalStars = getTotalStars();
    const builtCount = getBuiltHallCount();
    const pct = Math.round((builtCount / THRONE_HALL_ITEMS.length) * 100);
    if (hallModalCountEl) hallModalCountEl.textContent = `${builtCount} / ${THRONE_HALL_ITEMS.length} EKLENTİ`;
    if (hallModalFillEl) hallModalFillEl.style.width = `${pct}%`;
    if (hallModalBonusSummaryEl) {
      hallModalBonusSummaryEl.textContent = builtCount === 0
        ? 'Bölümlerden yıldız kazan, salonu adım adım dekore et ve kalıcı oyun güçleri aç!'
        : builtCount >= THRONE_HALL_ITEMS.length
          ? 'Tüm 8 kraliyet eklentisi ve kalıcı güçleri aktif! Salondaki avize & sandık hizmetinde!'
          : `${builtCount} kalıcı salon gücü aktif · Toplam ${totalStars} yıldızın var!`;
    }

    throneHallListEl.innerHTML = '';
    THRONE_HALL_ITEMS.forEach((item) => {
      const built = hasHallUpgrade(item.id);
      const ready = !built && totalStars >= item.starsReq;
      const row = document.createElement('div');
      row.className = `hall-upgrade-row${built ? ' is-built' : (ready ? ' is-ready' : '')}`;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'hall-up-icon';
      iconWrap.innerHTML = getHallIconHtml(item, 22);

      const info = document.createElement('div');
      info.className = 'hall-up-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'hall-up-name';
      nameEl.textContent = item.name;
      const perkEl = document.createElement('div');
      perkEl.className = 'hall-up-perk';
      perkEl.textContent = `${item.perkShort}: ${item.perkDesc}`;
      info.appendChild(nameEl);
      info.appendChild(perkEl);

      row.appendChild(iconWrap);
      row.appendChild(info);

      if (built) {
        const doneTag = document.createElement('span');
        doneTag.className = 'monument-done-tag';
        doneTag.innerHTML = `${ICONS.checkBadge(13)}<span>AKTİF</span>`;
        row.appendChild(doneTag);
      } else if (ready) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'royal-btn btn-green monument-btn txt-outline';
        btn.textContent = 'İNŞA ET!';
        btn.addEventListener('click', () => {
          closeThroneHallModal();
          setTimeout(() => buildThroneHallItem(item.id), 90);
        });
        row.appendChild(btn);
      } else {
        const costTag = document.createElement('span');
        costTag.className = 'monument-cost-tag';
        costTag.innerHTML = `${ICONS.star(true, 13)}<span>${Math.min(totalStars, item.starsReq)}/${item.starsReq}</span>`;
        row.appendChild(costTag);
      }

      throneHallListEl.appendChild(row);
    });
  }

  function openThroneHallModal() {
    if (!throneHallModalEl) return;
    closeRoyalMenu();
    renderThroneHallModal();
    throneHallModalEl.classList.remove('hidden');
  }

  function closeThroneHallModal() {
    if (!throneHallModalEl) return;
    throneHallModalEl.classList.add('hidden');
  }

  function showLobbyFoxBubble(text, durationMs = 3400) {
    if (!lobbyKingBubbleEl || !text) return;
    clearTimeout(lobbyBubbleHideTimer);
    lobbyKingBubbleEl.textContent = text;
    lobbyKingBubbleEl.classList.remove('hidden', 'pop');
    void lobbyKingBubbleEl.offsetWidth;
    lobbyKingBubbleEl.classList.add('pop');
    lobbyBubbleHideTimer = setTimeout(() => {
      if (lobbyKingBubbleEl) lobbyKingBubbleEl.classList.add('hidden');
    }, durationMs);
  }

  function startLobbyQuipCycle() {
    // Keep the 3D Throne Hall clean and unobstructed by default; Fox speaks only on tap or build!
    if (lobbyKingBubbleEl) lobbyKingBubbleEl.classList.add('hidden');
  }

  function petLobbyFox() {
    playFoxChirp(true);
    haptic([10, 18, 12]);
    triggerLobbyFoxCelebrate(true, 1600);
    const petLines = hasHallUpgrade('throne')
      ? [
          'Altın Tahtım arkamda parlıyor! Birlikte 3 yıldız toplayalım!',
          `${getActiveFoxSkin().name} emrinde! Hemen maceraya çıkalım!`,
          'Hehe! Kulaklarım gıdıklandı, salonumuz harika görünüyor!',
          'Altın Asam parlıyor, bugünün şampiyonu sensin!'
        ]
      : [
          'İlk yıldızını kazan, hemen Altın Tahtımı kuralım!',
          'Hehe! Kulaklarım gıdıklandı, hadi Bölüme geçelim!',
          `${getActiveFoxSkin().name} göreve hazır!`
        ];
    lobbyQuipIndex = (lobbyQuipIndex + 1) % petLines.length;
    showLobbyFoxBubble(petLines[lobbyQuipIndex], 3200);
  }

  function isBoardObscured() {
    return Boolean(
      (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) ||
      (mapModalEl && !mapModalEl.classList.contains('hidden'))
    );
  }

  function syncActiveLoops() {
    const obscured = isBoardObscured();
    if (ambient && ambient.setPaused) ambient.setPaused(obscured);
    if (obscured) {
      if (rafId !== null && !rollAnims.length && !pendingClears.length && !delayedActions.length) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      if (renderer && renderer.invalidateSize) renderer.invalidateSize();
      if (vfx && vfx.invalidateLayout) vfx.invalidateLayout();
      renderNow();
      ensureLoop();
    }
  }

  function hideHomeLobby() {
    clearTimeout(lobbyBubbleHideTimer);
    clearTimeout(lobbyFoxCheerTimer);
    sceneEl.classList.remove('in-lobby');
    if (homeLobbyEl) homeLobbyEl.classList.add('hidden');
    if (preLevelOverlayEl) preLevelOverlayEl.classList.add('hidden');
    triggerCamIntro();
    syncActiveLoops();
    setTimeout(() => updateCoachGuide(), 420);
  }

  function renderHomeLobby(justBuiltHallId = null) {
    if (!homeLobbyEl) return;
    const curLv = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, (progress.currentLevel || 1) - 1))];
    const curW = getWorld(curLv.world);
    applyWorldTheme(curW);

    const totalStars = getTotalStars();
    if (lobbyStarsNumEl) lobbyStarsNumEl.textContent = `${totalStars}`;
    syncLobbyCoinsUI();
    syncCalendarAndLeagueBadges();
    const s = progress.winStreak || 0;
    if (lobbyStreakNumEl) lobbyStreakNumEl.textContent = `${s}`;
    if (lobbyStreakChipEl) lobbyStreakChipEl.classList.toggle('streak-hot', s >= 1);
    const tools = progress.tools || { hammer: 2, shuffle: 2 };
    if (lobbyToolsNumEl) lobbyToolsNumEl.textContent = `${(tools.hammer || 0) + (tools.shuffle || 0)}`;
    if (lobbyBookSubTagEl) lobbyBookSubTagEl.textContent = `D${curW.id}`;

    renderThroneHall(justBuiltHallId);

    if (lobbyPlayLabelEl) lobbyPlayLabelEl.textContent = `BÖLÜM ${curLv.id}`;
    if (lobbyPlayDiffTagEl) {
      if (curLv.difficulty === 'boss') {
        lobbyPlayDiffTagEl.className = 'lobby-play-diff diff-boss';
        lobbyPlayDiffTagEl.textContent = 'BOSS FİNALİ';
      } else if (curLv.difficulty === 'super') {
        lobbyPlayDiffTagEl.className = 'lobby-play-diff diff-super';
        lobbyPlayDiffTagEl.textContent = 'SÜPER ZOR';
      } else if (curLv.difficulty === 'hard') {
        lobbyPlayDiffTagEl.className = 'lobby-play-diff diff-hard';
        lobbyPlayDiffTagEl.textContent = 'ZOR BÖLÜM';
      } else {
        lobbyPlayDiffTagEl.className = 'lobby-play-diff hidden';
      }
    }
    if (lobbyStreakGiftHintEl) {
      if (s >= 1) {
        const giftLabel = s >= 3 ? 'Seri x' + s + ': Joker + Asa Hediyeli!' : s === 2 ? 'Seri x2: Güneş Bombası Hediyeli!' : 'Seri x1: Yıldırım Hediyeli!';
        lobbyStreakGiftHintEl.innerHTML = `${ICONS.flame(13)}<span>${giftLabel}</span>`;
        lobbyStreakGiftHintEl.classList.remove('hidden');
      } else {
        lobbyStreakGiftHintEl.classList.add('hidden');
      }
    }
    updatePalaceBadges();
    updateQuestBadges();
    updateSoundButton();
  }

  function showHomeLobby() {
    closeRoyalMenu();
    hideCoachGuide();
    setFoxInstantAway();
    clearFoxDiscovery(false);
    clearTimeout(idleHintTimer);
    clearFoxHint();
    if (preLevelOverlayEl) preLevelOverlayEl.classList.add('hidden');
    if (overlayEl) overlayEl.classList.add('hidden');
    sceneEl.classList.add('in-lobby');
    if (homeLobbyEl) homeLobbyEl.classList.remove('hidden');
    if (hallSceneBoxEl) hallSceneBoxEl.style.setProperty('--hall-pan-x', '0px');
    renderHomeLobby();
    startLobbyQuipCycle();
    syncActiveLoops();
  }

  let pendingBriefingLevelId = 1;

  function openPreLevelBriefing(lvId) {
    const idx = Math.max(0, Math.min(LEVELS.length - 1, lvId - 1));
    const lv = LEVELS[idx];
    const w = getWorld(lv.world);
    pendingBriefingLevelId = lv.id;

    if (preLevelRibbonEl) {
      const diffCls = lv.difficulty === 'boss' ? 'ribbon-boss' : lv.difficulty === 'super' ? 'ribbon-super' : lv.difficulty === 'hard' ? 'ribbon-hard' : '';
      const diffPre = lv.difficulty === 'boss' ? 'BOSS · ' : lv.difficulty === 'super' ? 'SÜPER ZOR · ' : lv.difficulty === 'hard' ? 'ZOR · ' : '';
      preLevelRibbonEl.className = `dialog-ribbon ${diffCls} txt-outline`;
      preLevelRibbonEl.textContent = `${diffPre}BÖLÜM ${lv.id}`;
    }
    if (preLevelTitleEl) preLevelTitleEl.textContent = lv.name;
    if (preLevelWorldSubEl) {
      const mvTxt = lv.maxMoves ? ` · ${lv.maxMoves} Hamle` : ' · Sınırsız Hamle';
      preLevelWorldSubEl.textContent = `Dünya ${w.id} · ${w.shortName}${mvTxt}`;
    }
    if (preLevelStarsEl) {
      const earned = progress.stars[lv.id] || 0;
      preLevelStarsEl.innerHTML = [1, 2, 3].map((n) => ICONS.star(n <= earned, 24)).join('');
    }
    if (preLevelGoalsEl) {
      preLevelGoalsEl.innerHTML = '';
      lv.objectives.forEach((obj) => {
        const tok = document.createElement('div');
        tok.className = 'obj-token';
        const iw = document.createElement('span');
        iw.className = 'obj-token-icon';
        if (obj.type === 'color') {
          const g = document.createElement('span');
          g.className = 'obj-gem-cube';
          const cDef = (w.palette.colors && w.palette.colors[obj.color]) || w.palette.colors[1];
          g.style.background = cDef.css;
          iw.appendChild(g);
        } else if (obj.type === 'shell') iw.innerHTML = ICONS.shell(w.shellType, 28);
        else if (obj.type === 'chest') iw.innerHTML = ICONS.chest(28);
        else if (obj.type === 'booster') iw.innerHTML = ICONS.booster(28, w.id);
        else if (obj.type === 'chain') iw.innerHTML = ICONS.chain(28);
        else if (obj.type === 'vine') iw.innerHTML = ICONS.vine(28);
        else if (obj.type === 'chameleon') iw.innerHTML = ICONS.chameleon(28);
        else if (obj.type === 'countdown') iw.innerHTML = ICONS.countdown(28);
        else if (obj.type === 'portal') iw.innerHTML = ICONS.portal(28);
        else if (obj.type === 'relic') iw.innerHTML = ICONS.relic(28);
        else iw.innerHTML = ICONS.anyGem(28);
        tok.appendChild(iw);
        const bd = document.createElement('span');
        bd.className = 'obj-count-badge txt-outline';
        bd.textContent = `${obj.count}`;
        tok.appendChild(bd);
        preLevelGoalsEl.appendChild(tok);
      });
    }
    if (preLevelStreakGiftEl) {
      const s = progress.winStreak || 0;
      if (s >= 1) {
        const gTxt = s >= 3 ? `Seri x${s} Hediyesi: Joker + Asa Şarjı!` : s === 2 ? 'Seri x2 Hediyesi: Güneş Bombası!' : 'Seri x1 Hediyesi: Yıldırım Küpü!';
        preLevelStreakGiftEl.innerHTML = `${ICONS.flame(15)}<span>${gTxt}</span>`;
        preLevelStreakGiftEl.classList.remove('hidden');
      } else {
        preLevelStreakGiftEl.classList.add('hidden');
      }
    }
    if (preLevelTipEl) preLevelTipEl.textContent = lv.tip;
    if (preLevelOverlayEl) preLevelOverlayEl.classList.remove('hidden');
  }

  function loadLevel(levelId, keepLobby = false) {
    if (!keepLobby) hideHomeLobby();
    isEndlessMode = false;
    duelTarget = null;
    duelBannerEl.classList.add('hidden');
    const idx = Math.max(0, Math.min(LEVELS.length - 1, levelId - 1));
    const targetDef = LEVELS[idx];
    progress.currentLevel = targetDef.id;
    saveProgress();
    dailyMeta = null;
    initLevelState(targetDef, false);
  }

  function startEndlessMarathon() {
    hideHomeLobby();
    mapModalEl.classList.add('hidden');
    closeRoyalMenu();
    isEndlessMode = true;
    duelTarget = null;
    dailyMeta = null;
    duelBannerEl.classList.add('hidden');
    endlessScore = 0;
    endlessWorldStep = 1;
    endlessNextWorldAt = 1500;
    endlessNewBestRun = false;
    const endlessDef = {
      id: 0,
      world: 1,
      name: 'Sonsuz Kraliyet Maratonu',
      colorCount: 4,
      colors: [1, 2, 3, 4],
      assist: 0.62,
      maxMoves: null,
      parMoves: 99,
      emptySpawnCount: 1,
      rescue: null,
      objectives: [],
      tip: 'Her 1.500 puanda yeni dünyaya geç! 4 kombo = Ateş Modu x2!',
      layout: [
        { r: 0, c: 0, kind: 'gem', color: 1 },
        { r: 0, c: 1, kind: 'gem', color: 2 },
        { r: 1, c: 2, kind: 'gem', color: 3 },
        { r: 2, c: 1, kind: 'gem', color: 1 },
        { r: 2, c: 3, kind: 'gem', color: 4 },
        { r: 3, c: 2, kind: 'gem', color: 2 },
        { r: 1, c: 1, kind: 'seeker' }
      ]
    };
    initLevelState(endlessDef, false);
    showToast('SONSUZ MARATON BAŞLADI!');
  }

  function shareEndlessScore() {
    const shareText = [
      `Block Roll — Sonsuz Kraliyet Maratonu!`,
      `Skorum: ${endlessScore.toLocaleString('tr-TR')} puan (Dünya ${endlessWorldStep} · ${worldDef.shortName})!`,
      `Rekorumu geçebilir misin?`,
      GAME_PUBLIC_URL
    ].join('\n');
    if (navigator.share) {
      navigator.share({ title: 'Block Roll — Maraton Skorum', text: shareText }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).then(() => showToast('SKOR KOPYALANDI!')).catch(() => {});
    } else {
      showToast('SKOR PAYLAŞIMA HAZIR!');
    }
  }

  function startDailyChallenge() {
    hideHomeLobby();
    isEndlessMode = false;
    duelTarget = null;
    duelBannerEl.classList.add('hidden');
    mapModalEl.classList.add('hidden');
    closeRoyalMenu();
    dailyMeta = getDailyDateInfo();
    dailyRngState = (dailyMeta.seed ^ 0x3C6EF372) >>> 0;
    const def = buildDailyLevel(dailyMeta);
    initLevelState(def, true);
  }

  // ---- 1.500-Star Royal Palace Restoration (10 Kingdoms x 3 Monuments = 30 Landmarks) ----
  const PALACE_RANKS = [
    'Gezgin',
    'Çöl Şövalyesi',
    'Buzul Dükü',
    'Ejderha Lordu',
    'Atlantis İmparatoru',
    'Efsanevi Kral',
    'Dolunay Hükümdarı',
    'Orman Koruyucusu',
    'Saatçi Efendisi',
    'Kristal Hükümdar',
    'Kozmos İmparatoru'
  ];

  const PALACE_MONUMENTS = [
    { id: 'w1_1',  world: 1,  name: 'Altın Vaha Çeşmesi',      kind: 'fountain', starsReq: 3,    hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w1_2',  world: 1,  name: 'Güneş Avlusu Kemeri',     kind: 'arch',     starsReq: 9,    hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w1_3',  world: 1,  name: 'Zümrüt Kubbe Sarayı',     kind: 'citadel',  starsReq: 18,   hammer: 1, shuffle: 1, rewardText: '+1 Çekiç, +1 Karıştırıcı · Çöl Şövalyesi' },

    { id: 'w2_1',  world: 2,  name: 'Buzul Kristal Kemeri',    kind: 'arch',     starsReq: 28,   hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w2_2',  world: 2,  name: 'Kristal Taht Salonu',     kind: 'throne',   starsReq: 40,   hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w2_3',  world: 2,  name: 'Kuzey Işıkları Kulesi',   kind: 'tower',    starsReq: 52,   hammer: 1, shuffle: 1, rewardText: '+1 Çekiç, +1 Karıştırıcı · Buzul Dükü' },

    { id: 'w3_1',  world: 3,  name: 'Obsidyen Ateş Çeşmesi',   kind: 'fountain', starsReq: 64,   hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w3_2',  world: 3,  name: 'Ejderha Kapısı',          kind: 'arch',     starsReq: 76,   hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w3_3',  world: 3,  name: 'Kor Hazine Tahtı',        kind: 'throne',   starsReq: 88,   hammer: 1, shuffle: 1, rewardText: '+1 Çekiç, +1 Karıştırıcı · Ejderha Lordu' },

    { id: 'w4_1',  world: 4,  name: 'İnci Şelale Çeşmesi',     kind: 'fountain', starsReq: 100,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w4_2',  world: 4,  name: 'Mercan Gözetleme Kulesi', kind: 'tower',    starsReq: 112,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w4_3',  world: 4,  name: 'Atlantis Taht Sarayı',    kind: 'citadel',  starsReq: 122,  hammer: 1, shuffle: 1, rewardText: '+1 Çekiç, +1 Karıştırıcı · Atlantis İmparatoru' },

    { id: 'w5_1',  world: 5,  name: 'Gökkuşağı Takı',          kind: 'arch',     starsReq: 130,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w5_2',  world: 5,  name: 'Yıldız Gözlemevi',        kind: 'tower',    starsReq: 138,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w5_3',  world: 5,  name: 'Efsanevi Taç Kalesi',     kind: 'citadel',  starsReq: 146,  hammer: 2, shuffle: 2, rewardText: '+2 Çekiç, +2 Karıştırıcı · Efsanevi Kral' },

    { id: 'w6_1',  world: 6,  name: 'Mavi Şurup Çeşmesi',      kind: 'fountain', starsReq: 152,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w6_2',  world: 6,  name: 'Ejder Meyvesi Kemeri',    kind: 'arch',     starsReq: 162,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w6_3',  world: 6,  name: 'Dolunay Tuğla Tapınağı',  kind: 'citadel',  starsReq: 172,  hammer: 2, shuffle: 2, rewardText: '+2 Çekiç, +2 Karıştırıcı · Dolunay Hükümdarı' },

    { id: 'w7_1',  world: 7,  name: 'Peri Feneri Çağlayanı',   kind: 'fountain', starsReq: 210,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w7_2',  world: 7,  name: 'Kadim Yosun Kemeri',      kind: 'arch',     starsReq: 260,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w7_3',  world: 7,  name: 'Zümrüt Orman Mabedi',     kind: 'citadel',  starsReq: 310,  hammer: 2, shuffle: 2, rewardText: '+2 Çekiç, +2 Karıştırıcı · Orman Koruyucusu' },

    { id: 'w8_1',  world: 8,  name: 'Altın Dişli Çeşmesi',     kind: 'fountain', starsReq: 380,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w8_2',  world: 8,  name: 'Buharlı Saat Kulesi',     kind: 'tower',    starsReq: 450,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w8_3',  world: 8,  name: 'Pirinç Kraliyet Tahtı',   kind: 'throne',   starsReq: 520,  hammer: 2, shuffle: 2, rewardText: '+2 Çekiç, +2 Karıştırıcı · Saatçi Efendisi' },

    { id: 'w9_1',  world: 9,  name: 'Turkuaz Mağara Köprüsü',  kind: 'arch',     starsReq: 620,  hammer: 1, shuffle: 0, rewardText: '+1 Altın Çekiç' },
    { id: 'w9_2',  world: 9,  name: 'Ametist Işık Kulesi',     kind: 'tower',    starsReq: 740,  hammer: 0, shuffle: 1, rewardText: '+1 Karıştırıcı' },
    { id: 'w9_3',  world: 9,  name: 'Kristal Göl Sarayı',      kind: 'citadel',  starsReq: 860,  hammer: 2, shuffle: 2, rewardText: '+2 Çekiç, +2 Karıştırıcı · Kristal Hükümdar' },

    { id: 'w10_1', world: 10, name: 'Yıldız Halkası Kapısı',   kind: 'arch',     starsReq: 1000, hammer: 2, shuffle: 1, rewardText: '+2 Çekiç, +1 Karıştırıcı' },
    { id: 'w10_2', world: 10, name: 'Astral Gözlem Burcu',     kind: 'tower',    starsReq: 1180, hammer: 1, shuffle: 2, rewardText: '+1 Çekiç, +2 Karıştırıcı' },
    { id: 'w10_3', world: 10, name: 'Sonsuz Kozmos Tahtı',     kind: 'throne',   starsReq: 1380, hammer: 3, shuffle: 3, rewardText: '+3 Çekiç, +3 Karıştırıcı · Kozmos İmparatoru' }
  ];

  let activeAtlasTab = 'map';

  function getTotalStars() {
    let total = 0;
    Object.values(progress.stars).forEach((s) => { total += s; });
    if (progress.quests && typeof progress.quests.bonusStars === 'number') {
      total += progress.quests.bonusStars;
    }
    return total;
  }

  function getReadyMonumentCount() {
    const total = getTotalStars();
    let ready = 0;
    for (let i = 0; i < PALACE_MONUMENTS.length; i++) {
      const m = PALACE_MONUMENTS[i];
      if (!progress.builtMonuments[m.id] && total >= m.starsReq) ready++;
    }
    return ready;
  }

  function getCompletedPalaceCount() {
    let done = 0;
    for (let w = 1; w <= WORLDS.length; w++) {
      const wMons = PALACE_MONUMENTS.filter((m) => m.world === w);
      if (wMons.length && wMons.every((m) => progress.builtMonuments[m.id])) done++;
    }
    return done;
  }

  function getRoyalRankTitle() {
    const idx = Math.min(PALACE_RANKS.length - 1, getCompletedPalaceCount());
    return PALACE_RANKS[idx];
  }

  function updatePalaceBadges() {
    const monReady = getReadyMonumentCount();
    const hallReady = getReadyHallCount() + (hasHallUpgrade('chandelier') && progress.chandelierReady ? 1 : 0);
    [menuPalacePipEl, palaceTabPipEl, hudBookPipEl, lobbyNavBookPipEl].forEach((el) => {
      if (!el) return;
      el.textContent = el === palaceTabPipEl ? '!' : `${monReady}`;
      el.classList.toggle('hidden', monReady <= 0);
    });
    if (lobbyNavPalacePipEl) {
      lobbyNavPalacePipEl.textContent = `${hallReady}`;
      lobbyNavPalacePipEl.classList.toggle('hidden', hallReady <= 0);
    }
  }

  // ---- Royal Quests & Animated Reward Chest ("Kraliyet Görevleri") ----
  function buildQuestWave(waveNum) {
    const w = Math.max(1, Number(waveNum) || 1);
    if (w === 1) {
      return [
        { id: 'w1_clear',   type: 'clear',   label: '16 Mücevher Patlat', cur: 0, target: 16, claimed: false, reward: 'hammer',  rewardLabel: '+1 Çekiç' },
        { id: 'w1_booster', type: 'booster', label: '2 Güç Küpü Patlat',  cur: 0, target: 2,  claimed: false, reward: 'shuffle', rewardLabel: '+1 Karıştırıcı' },
        { id: 'w1_win',     type: 'win',     label: '1 Bölüm Geç',        cur: 0, target: 1,  claimed: false, reward: 'star',    rewardLabel: '+1 Yıldız' }
      ];
    }
    const clearT = 18 + Math.min(36, (w - 1) * 6);
    const boostT = 2 + Math.min(5, Math.floor(w / 2));
    const obstT  = 3 + Math.min(8, w);
    const scepT  = w >= 4 ? 2 : 1;
    const winT   = w >= 3 ? 2 : 1;

    const midQuest = (w % 3 === 2)
      ? { id: `w${w}_obst`, type: 'obstacle', label: `${obstT} Engel / Sandık Kır`, cur: 0, target: obstT, claimed: false, reward: 'shuffle', rewardLabel: '+1 Karıştırıcı' }
      : (w % 3 === 0)
        ? { id: `w${w}_scep`, type: 'scepter', label: `${scepT} Kez Altın Asa Kullan`, cur: 0, target: scepT, claimed: false, reward: 'shuffle', rewardLabel: '+1 Karıştırıcı' }
        : { id: `w${w}_boost`, type: 'booster', label: `${boostT} Güç Küpü Patlat`, cur: 0, target: boostT, claimed: false, reward: 'shuffle', rewardLabel: '+1 Karıştırıcı' };

    return [
      { id: `w${w}_clear`, type: 'clear', label: `${clearT} Mücevher Patlat`, cur: 0, target: clearT, claimed: false, reward: 'hammer', rewardLabel: '+1 Çekiç' },
      midQuest,
      { id: `w${w}_win`,   type: 'win',   label: `${winT} Bölüm Geç`,         cur: 0, target: winT,   claimed: false, reward: 'star',   rewardLabel: '+1 Yıldız' }
    ];
  }

  function ensureQuestsState() {
    if (!progress.quests || !Array.isArray(progress.quests.items) || progress.quests.items.length !== 3) {
      progress.quests = {
        wave: 1,
        items: buildQuestWave(1),
        chestClaimed: false,
        bonusStars: (progress.quests && progress.quests.bonusStars) || 0
      };
    }
    return progress.quests;
  }

  function getClaimableQuestCount() {
    const q = ensureQuestsState();
    let ready = 0;
    let claimedCount = 0;
    q.items.forEach((it) => {
      if (it.claimed) claimedCount++;
      else if (it.cur >= it.target) ready++;
    });
    if (claimedCount >= 3 && !q.chestClaimed) ready++;
    return ready;
  }

  function updateQuestBadges() {
    const ready = getClaimableQuestCount();
    if (menuQuestsPipEl) {
      menuQuestsPipEl.textContent = `${ready}`;
      menuQuestsPipEl.classList.toggle('hidden', ready <= 0);
    }
    if (hallPinChestEl) {
      hallPinChestEl.classList.toggle('chest-has-reward', ready > 0);
    }
    if (hallChestPipEl) {
      hallChestPipEl.textContent = `${ready}`;
      hallChestPipEl.classList.toggle('hidden', ready <= 0);
    }
    if (lobbyTabQuestsPipEl) {
      lobbyTabQuestsPipEl.textContent = `${ready}`;
      lobbyTabQuestsPipEl.classList.toggle('hidden', ready <= 0);
    }
  }

  function recordQuest(type, amount = 1) {
    if (!amount || amount <= 0) return;
    const q = ensureQuestsState();
    let changed = false;
    let newlyDone = false;
    for (let i = 0; i < q.items.length; i++) {
      const it = q.items[i];
      if (it.type === type && !it.claimed && it.cur < it.target) {
        it.cur = Math.min(it.target, it.cur + amount);
        changed = true;
        if (it.cur >= it.target) newlyDone = true;
      }
    }
    if (changed) {
      saveProgress();
      updateQuestBadges();
      if (newlyDone) {
        playQuestClaim();
        showToast('GÖREV TAMAMLANDI! ÖDÜLÜNÜ AL!');
      }
      if (questsModalEl && !questsModalEl.classList.contains('hidden')) {
        renderQuestsModal();
      }
    }
  }

  function claimQuest(questId) {
    const q = ensureQuestsState();
    const it = q.items.find((x) => x.id === questId);
    if (!it || it.claimed || it.cur < it.target) return;
    it.claimed = true;
    if (it.reward === 'hammer') {
      progress.tools.hammer = Math.min(9, progress.tools.hammer + 1);
    } else if (it.reward === 'shuffle') {
      progress.tools.shuffle = Math.min(9, progress.tools.shuffle + 1);
    } else if (it.reward === 'star') {
      q.bonusStars = (q.bonusStars || 0) + 1;
    }
    progress.coins = (progress.coins || 0) + 60;
    saveProgress();
    playQuestClaim();
    playGoldCoinDrop();
    haptic([14, 18, 24], 'success');
    syncLobbyCoinsUI();
    renderToolbelt();
    updatePalaceBadges();
    updateQuestBadges();
    renderQuestsModal();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();
    showToast(`GÖREV ÖDÜLÜ: ${it.rewardLabel.toUpperCase()} + 60 ALTIN!`);
  }

  function openQuestChest() {
    const q = ensureQuestsState();
    const claimedCount = q.items.filter((x) => x.claimed).length;
    if (q.chestClaimed || claimedCount < 3) return;
    q.chestClaimed = true;
    progress.tools.hammer = Math.min(9, progress.tools.hammer + 2);
    progress.tools.shuffle = Math.min(9, progress.tools.shuffle + 2);
    progress.coins = (progress.coins || 0) + 150;
    q.bonusStars = (q.bonusStars || 0) + 3;
    saveProgress();

    playRoyalTrumpet();
    playQuestClaim();
    playGoldCoinDrop();
    haptic([20, 30, 45], 'success');
    spawnKingFx(14);
    syncLobbyCoinsUI();
    renderToolbelt();
    updatePalaceBadges();
    updateQuestBadges();
    renderQuestsModal();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();
    showToast('KRALİYET SANDIĞI! +150 ALTIN · +2 ÇEKİÇ · +2 KARIŞTIRICI!');
  }

  function startNextQuestWave() {
    const q = ensureQuestsState();
    q.wave = (q.wave || 1) + 1;
    q.items = buildQuestWave(q.wave);
    q.chestClaimed = false;
    saveProgress();
    playScepterChime(2);
    updateQuestBadges();
    renderQuestsModal();
  }

  function getQuestIconSvg(type) {
    if (type === 'clear') return ICONS.anyGem(24);
    if (type === 'booster') return ICONS.booster(24);
    if (type === 'obstacle') return ICONS.chest(24);
    if (type === 'scepter') return ICONS.scepter(24);
    return ICONS.crown(24);
  }

  function renderQuestsModal() {
    if (!questsModalEl) return;
    const q = ensureQuestsState();
    const claimedCount = q.items.filter((x) => x.claimed).length;
    const chestReady = claimedCount >= 3 && !q.chestClaimed;

    if (questsWaveRibbonEl) questsWaveRibbonEl.textContent = `KRALİYET GÖREVLERİ · TUR ${q.wave}`;
    if (questsChestIconEl) questsChestIconEl.innerHTML = ICONS.royalChest(q.chestClaimed, 50);
    if (questsChestBoxEl) {
      questsChestBoxEl.classList.toggle('chest-ready', chestReady);
      questsChestBoxEl.classList.toggle('chest-opened', q.chestClaimed);
    }
    if (questsChestTitleEl) {
      questsChestTitleEl.textContent = q.chestClaimed
        ? 'Hazine Sandığı Açıldı!'
        : chestReady
          ? 'Sandık Açılmaya Hazır!'
          : `Kraliyet Hazine Sandığı (${claimedCount}/3)`;
    }
    if (questsChestSubEl) {
      questsChestSubEl.textContent = q.chestClaimed
        ? '+2 Çekiç, +2 Karıştırıcı, +3 Yıldız eklendi!'
        : '+2 Çekiç · +2 Karıştırıcı · +3 Yıldız';
    }
    if (questsChestFillEl) {
      questsChestFillEl.style.width = `${Math.round((claimedCount / 3) * 100)}%`;
    }
    if (questsChestBtnEl) {
      if (chestReady) {
        questsChestBtnEl.className = 'royal-btn btn-green quests-chest-btn txt-outline';
        questsChestBtnEl.textContent = 'AÇ!';
        questsChestBtnEl.onclick = () => openQuestChest();
      } else if (q.chestClaimed) {
        questsChestBtnEl.className = 'royal-btn btn-gold quests-chest-btn txt-outline';
        questsChestBtnEl.textContent = 'YENİ TUR!';
        questsChestBtnEl.onclick = () => startNextQuestWave();
      } else {
        questsChestBtnEl.className = 'royal-btn btn-green quests-chest-btn hidden txt-outline';
        questsChestBtnEl.onclick = null;
      }
    }

    if (questsListEl) {
      questsListEl.innerHTML = '';
      q.items.forEach((it) => {
        const isReady = !it.claimed && it.cur >= it.target;
        const pct = Math.min(100, Math.round((it.cur / Math.max(1, it.target)) * 100));
        const row = document.createElement('div');
        row.className = `quest-row ${isReady ? 'quest-ready' : ''} ${it.claimed ? 'quest-claimed' : ''}`;

        const ico = document.createElement('div');
        ico.className = 'quest-icon-slot';
        ico.innerHTML = getQuestIconSvg(it.type);
        row.appendChild(ico);

        const body = document.createElement('div');
        body.className = 'quest-body';
        body.innerHTML = `
          <div class="quest-title-row">
            <span class="quest-label">${it.label}</span>
            <span class="quest-reward-tag">${it.rewardLabel}</span>
          </div>
          <div class="quest-bar-wrap">
            <div class="quest-bar-track"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
            <span class="quest-count-txt">${Math.min(it.cur, it.target)}/${it.target}</span>
          </div>
        `;
        row.appendChild(body);

        if (it.claimed) {
          const tag = document.createElement('span');
          tag.className = 'monument-done-tag';
          tag.innerHTML = `${ICONS.checkBadge(14)}<span>TAMAM</span>`;
          row.appendChild(tag);
        } else if (isReady) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'royal-btn btn-green quest-claim-btn txt-outline';
          btn.textContent = 'AL!';
          btn.addEventListener('click', () => claimQuest(it.id));
          row.appendChild(btn);
        }
        questsListEl.appendChild(row);
      });
    }
  }

  function openQuestsModal() {
    closeRoyalMenu();
    renderQuestsModal();
    if (questsModalEl) questsModalEl.classList.remove('hidden');
  }

  function closeQuestsModal() {
    if (questsModalEl) questsModalEl.classList.add('hidden');
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();
  }

  // ---- Royal Fennec Fox Wardrobe ("Tilki Gardırobu" — Unlockable 3D Costumes + Passive Perks!) ----
  const FOX_SKINS = [
    {
      id: 'royal',
      name: 'Kraliyet Kaşifi',
      desc: 'Krallığın efsanevi yakut pelerini ve altın tacı',
      perkTitle: 'Hızlı Başlangıç',
      perkShort: 'Bölüme %20 Asa ile başla',
      perkDesc: 'Her bölüme %20 dolu Altın Asa ile başlar',
      starsReq: 0,
      sprites: {
        idle:     'assets/king_idle.png?v=fox2',
        cheer:    'assets/king_cheer.png?v=fox2',
        panic:    'assets/king_panic.png?v=fox2',
        gameover: 'assets/king_gameover.png?v=fox2',
        lobby:    'assets/king_cheer.png?v=fox2'
      }
    },
    {
      id: 'glacier',
      name: 'Buzul Kaşifi',
      desc: 'Safir kutup pelerini, platin taç ve buzul elması asası',
      perkTitle: 'Buzul Kıvılcımı',
      perkShort: 'Engel kırınca +1 ekstra Asa',
      perkDesc: 'Kabuk ve zincir kırarken +1 ekstra Asa şarjı',
      starsReq: 15,
      sprites: {
        idle:     'assets/fox_glacier_idle.png?v=fox2',
        cheer:    'assets/fox_glacier_cheer.png?v=fox2',
        panic:    'assets/fox_glacier_panic.png?v=fox2',
        gameover: 'assets/fox_glacier_gameover.png?v=fox2',
        lobby:    'assets/fox_glacier_cheer.png?v=fox2'
      }
    },
    {
      id: 'volcano',
      name: 'Ejder Şövalyesi',
      desc: 'Obsidyen kraliyet zırhı ve kor alevli magma asası',
      perkTitle: 'Ejder Öfkesi',
      perkShort: 'Bosslara +%20 hasar',
      perkDesc: 'Boss savaşlarında %20 ekstra hasar vurur',
      starsReq: 45,
      sprites: {
        idle:     'assets/fox_volcano_idle.png?v=fox2',
        cheer:    'assets/fox_volcano_cheer.png?v=fox2',
        panic:    'assets/fox_volcano_panic.png?v=fox2',
        gameover: 'assets/fox_volcano_gameover.png?v=fox2',
        lobby:    'assets/fox_volcano_cheer.png?v=fox2'
      }
    },
    {
      id: 'cosmos',
      name: 'Kozmos İmparatoru',
      desc: 'Yıldız işlemeli astral pelerin, güneş tacı ve usturlap asası',
      perkTitle: 'Kozmik Ateş',
      perkShort: 'Ateş Modu 3 komboda açılır',
      perkDesc: 'Ateş Modu (x2) 4 yerine 3 kombo serisinde açılır',
      starsReq: 90,
      sprites: {
        idle:     'assets/fox_cosmos.png?v=fox2',
        cheer:    'assets/fox_cosmos.png?v=fox2',
        panic:    'assets/fox_cosmos.png?v=fox2',
        gameover: 'assets/fox_cosmos.png?v=fox2',
        lobby:    'assets/fox_cosmos.png?v=fox2'
      }
    }
  ];

  function getFoxSkinDef(id) {
    return FOX_SKINS.find((s) => s.id === id) || FOX_SKINS[0];
  }

  function getActiveFoxSkin() {
    const sk = getFoxSkinDef(progress.foxSkin);
    return isFoxSkinUnlocked(sk) ? sk : FOX_SKINS[0];
  }

  function isFoxSkinUnlocked(skin) {
    if (!skin || skin.starsReq <= 0) return true;
    if (progress.exploreAll) return true;
    return getTotalStars() >= skin.starsReq;
  }

  function applyFoxSkin(skinId) {
    const skin = getFoxSkinDef(skinId);
    const activeSkin = isFoxSkinUnlocked(skin) ? skin : FOX_SKINS[0];
    progress.foxSkin = activeSkin.id;
    if (kingSpriteEls.idle) kingSpriteEls.idle.src = activeSkin.sprites.idle;
    if (kingSpriteEls.cheer) kingSpriteEls.cheer.src = activeSkin.sprites.cheer;
    if (kingSpriteEls.panic) kingSpriteEls.panic.src = activeSkin.sprites.panic;
    if (kingSpriteEls.gameover) kingSpriteEls.gameover.src = activeSkin.sprites.gameover;
    if (lobbyKingImgEl) lobbyKingImgEl.src = activeSkin.sprites.idle;
    if (foxCallImgEl) foxCallImgEl.src = activeSkin.sprites.idle;
  }

  function equipFoxSkin(skinId) {
    const skin = getFoxSkinDef(skinId);
    if (!isFoxSkinUnlocked(skin)) {
      playBumpSound();
      showToast(`${skin.starsReq} YILDIZLA AÇILIR!`);
      return;
    }
    applyFoxSkin(skin.id);
    saveProgress();
    playQuestClaim();
    haptic([12, 18, 22]);
    renderWardrobeModal();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) startLobbyQuipCycle();
    showToast(`${skin.name.toUpperCase()} GİYİLDİ!`);
  }

  // ---- Gold-Unlockable 3D Board Frames & Celebration VFX Collection ----
  const BOARD_THEMES = [
    {
      id: 'world',
      name: 'Dünya Teması',
      desc: 'Her krallığın kendi özgün 3D taş ve çerçeve tasarımı',
      tag: 'Otomatik 10 Dünya',
      cost: 0,
      boardRgb: [0.255, 0.190, 0.138],
      slotRgb: [0.122, 0.086, 0.058],
      borderRgb: [0.560, 0.415, 0.255],
      trimRgb: [0.95, 0.74, 0.25],
      shimmer: false
    },
    {
      id: 'obsidian',
      name: 'Kraliyet Obsidyeni',
      desc: 'Cilalı kara obsidyen gövde ve 24 ayar som altın çerçeve',
      tag: 'Yüksek Kontrast',
      cost: 300,
      boardRgb: [0.085, 0.078, 0.112],
      slotRgb: [0.036, 0.034, 0.052],
      borderRgb: [0.880, 0.680, 0.240],
      trimRgb: [1.00, 0.86, 0.34],
      shimmer: false
    },
    {
      id: 'glacier',
      name: 'Saf Buzul Kristali',
      desc: 'Yarı saydam elmas buzul tahtası ve gümüş-turkuaz kenar',
      tag: 'Kristal Buzul',
      cost: 450,
      boardRgb: [0.160, 0.340, 0.500],
      slotRgb: [0.055, 0.155, 0.265],
      borderRgb: [0.640, 0.900, 1.000],
      trimRgb: [0.84, 0.97, 1.00],
      shimmer: false
    },
    {
      id: 'emerald',
      name: 'Zümrüt Mermer',
      desc: 'Kraliyet zümrüt taşı yatağı ve antika pirinç kabartma',
      tag: 'İmparator Mermeri',
      cost: 600,
      boardRgb: [0.075, 0.265, 0.200],
      slotRgb: [0.032, 0.128, 0.095],
      borderRgb: [0.860, 0.720, 0.300],
      trimRgb: [1.00, 0.88, 0.42],
      shimmer: false
    },
    {
      id: 'ivory',
      name: 'Altın Fildişi Taht',
      desc: 'Oyma krem mermer gövde, sıcak bronz yuvalar ve taç altını',
      tag: 'Saray Mermeri',
      cost: 750,
      boardRgb: [0.560, 0.485, 0.385],
      slotRgb: [0.175, 0.125, 0.088],
      borderRgb: [0.960, 0.780, 0.300],
      trimRgb: [1.00, 0.92, 0.52],
      shimmer: true
    },
    {
      id: 'cosmos',
      name: 'Kozmos Nebulası',
      desc: 'Yıldızlı ametist-çivit tahta ve canlı parlayan nebula çerçeve',
      tag: 'Canlı Parıltılı',
      cost: 1000,
      boardRgb: [0.140, 0.090, 0.340],
      slotRgb: [0.055, 0.035, 0.165],
      borderRgb: [0.820, 0.480, 1.000],
      trimRgb: [1.00, 0.82, 0.48],
      shimmer: true
    }
  ];

  const FX_THEMES = [
    {
      id: 'classic',
      name: 'Kraliyet Fişeği',
      desc: 'Klasik sıcak altın-yakut patlamalar ve zafer havai fişekleri',
      tag: 'Klasik Efekt',
      cost: 0,
      colors: ['#FACC15', '#F97316', '#EF4444']
    },
    {
      id: 'goldrain',
      name: 'Altın Sikke Yağmuru',
      desc: '3’lü/4’lü kombolarda ve zaferlerde dönen Altın Sikkeler yağar!',
      tag: 'Altın Yağmuru',
      cost: 350,
      colors: ['#FFFBEB', '#FDE047', '#D97706']
    },
    {
      id: 'aurora',
      name: 'Kuzey Işıkları',
      desc: 'Turkuaz-mor buzul kristalleri ve çift halkalı aurora dalgaları!',
      tag: 'Aurora Dalga',
      cost: 500,
      colors: ['#5EEAD4', '#38BDF8', '#C084FC']
    },
    {
      id: 'supernova',
      name: 'Kozmik Süpernova',
      desc: 'Dönen astral rünler, prizma ışınları ve yıldız patlaması şöleni!',
      tag: 'Astral Patlama',
      cost: 800,
      colors: ['#FEF08A', '#E879F9', '#67E8F9']
    }
  ];

  let activeWardrobeTab = 'fox'; // 'fox' | 'board' | 'fx'
  const _effectiveWorld = {};
  const _dynTrimRgb = [0.95, 0.74, 0.25];

  function getBoardThemeDef(id) {
    return BOARD_THEMES.find((b) => b.id === id) || BOARD_THEMES[0];
  }

  function getFxThemeDef(id) {
    return FX_THEMES.find((f) => f.id === id) || FX_THEMES[0];
  }

  function isBoardOwned(id) {
    const def = getBoardThemeDef(id);
    if (def.cost <= 0) return true;
    return Boolean(progress.ownedBoards && progress.ownedBoards[id]);
  }

  function isFxOwned(id) {
    const def = getFxThemeDef(id);
    if (def.cost <= 0) return true;
    return Boolean(progress.ownedFx && progress.ownedFx[id]);
  }

  function getEffectiveRenderWorld(timeSec) {
    const themeId = progress.boardTheme || 'world';
    if (themeId === 'world' || !isBoardOwned(themeId)) return worldDef;
    const bt = getBoardThemeDef(themeId);
    Object.assign(_effectiveWorld, worldDef);
    _effectiveWorld.boardRgb = bt.boardRgb;
    _effectiveWorld.slotRgb = bt.slotRgb;
    _effectiveWorld.borderRgb = bt.borderRgb;
    if (bt.shimmer) {
      const pulse = 0.88 + 0.14 * Math.sin(timeSec * 2.8);
      _dynTrimRgb[0] = Math.min(1, bt.trimRgb[0] * pulse);
      _dynTrimRgb[1] = Math.min(1, bt.trimRgb[1] * pulse);
      _dynTrimRgb[2] = Math.min(1, bt.trimRgb[2] * (bt.id === 'cosmos' ? (0.86 + 0.22 * Math.cos(timeSec * 2.2)) : pulse));
      _effectiveWorld.trimRgb = _dynTrimRgb;
    } else {
      _effectiveWorld.trimRgb = bt.trimRgb;
    }
    return _effectiveWorld;
  }

  function rgb3Css(rgb) {
    return `rgb(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)})`;
  }

  function renderBoardSwatchSvg(bt, size = 66) {
    const useRef = bt.id === 'world' && worldDef ? worldDef : bt;
    const bodyCol = rgb3Css(useRef.boardRgb);
    const slotCol = rgb3Css(useRef.slotRgb);
    const rimCol = rgb3Css(useRef.borderRgb);
    const trimCol = rgb3Css(useRef.trimRgb);
    return `<svg width="${size}" height="${Math.round(size * 0.82)}" viewBox="0 0 88 72" fill="none" aria-hidden="true">
      <rect x="6" y="14" width="76" height="52" rx="12" fill="#160B06" opacity="0.55"/>
      <rect x="6" y="8" width="76" height="52" rx="11" fill="${bodyCol}" stroke="${trimCol}" stroke-width="3.2"/>
      <rect x="11" y="13" width="66" height="42" rx="7" fill="none" stroke="${rimCol}" stroke-width="1.3" opacity="0.72"/>
      <rect x="16" y="17" width="12" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="31" y="17" width="12" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="46" y="17" width="12" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="61" y="17" width="11" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="16" y="30" width="12" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="31" y="30" width="12" height="10" rx="2.6" fill="#F5B82E" stroke="#FFF4B8" stroke-width="1.1"/>
      <rect x="46" y="30" width="12" height="10" rx="2.6" fill="#E11D38" stroke="#FFD6DC" stroke-width="1.1"/>
      <rect x="61" y="30" width="11" height="10" rx="2.6" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="16" y="43" width="12" height="9" rx="2.4" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="31" y="43" width="12" height="9" rx="2.4" fill="#38BDF8" stroke="#E0F7FF" stroke-width="1.1"/>
      <rect x="46" y="43" width="12" height="9" rx="2.4" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
      <rect x="61" y="43" width="11" height="9" rx="2.4" fill="${slotCol}" stroke="${rimCol}" stroke-width="1.1"/>
    </svg>`;
  }

  function renderFxSwatchSvg(fx, size = 56) {
    const [c0, c1, c2] = fx.colors;
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="${c2}" fill-opacity="0.22" stroke="${c1}" stroke-width="2.4" stroke-dasharray="6 4"/>
      <circle cx="32" cy="32" r="15" fill="${c1}" fill-opacity="0.34" stroke="${c0}" stroke-width="2"/>
      <path d="M32 7L35.8 23.2L52 27L35.8 30.8L32 47L28.2 30.8L12 27L28.2 23.2L32 7Z" fill="${c0}" stroke="#3D1705" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="48" cy="16" r="4.5" fill="${c1}" stroke="#3D1705" stroke-width="1.5"/>
      <circle cx="16" cy="46" r="3.8" fill="${c2}" stroke="#3D1705" stroke-width="1.5"/>
      <circle cx="49" cy="45" r="3.2" fill="${c0}" stroke="#3D1705" stroke-width="1.3"/>
    </svg>`;
  }

  function selectOrBuyBoardTheme(themeId) {
    const bt = getBoardThemeDef(themeId);
    if (!isBoardOwned(bt.id)) {
      if ((progress.coins || 0) < bt.cost) {
        playBumpSound();
        haptic(14, 'warning');
        showToast(`YETERSİZ ALTIN! (${progress.coins || 0}/${bt.cost})`);
        return;
      }
      progress.coins = Math.max(0, (progress.coins || 0) - bt.cost);
      if (!progress.ownedBoards) progress.ownedBoards = { world: true };
      progress.ownedBoards[bt.id] = true;
      progress.boardTheme = bt.id;
      saveProgress();
      playRoyalTrumpet();
      playGoldCoinDrop();
      haptic([18, 26, 36], 'success');
      syncLobbyCoinsUI();
      if (!isBoardObscured()) renderNow();
      if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) triggerLobbyFoxCelebrate(true, 1600);
      renderWardrobeModal();
      showToast(`${bt.name.toUpperCase()} AÇILDI VE SEÇİLDİ!`);
      return;
    }
    progress.boardTheme = bt.id;
    saveProgress();
    playQuestClaim();
    haptic([12, 18, 22], 'select');
    if (!isBoardObscured()) renderNow();
    renderWardrobeModal();
    showToast(`${bt.name.toUpperCase()} SEÇİLDİ!`);
  }

  function selectOrBuyFxTheme(themeId) {
    const fx = getFxThemeDef(themeId);
    if (!isFxOwned(fx.id)) {
      if ((progress.coins || 0) < fx.cost) {
        playBumpSound();
        haptic(14, 'warning');
        showToast(`YETERSİZ ALTIN! (${progress.coins || 0}/${fx.cost})`);
        return;
      }
      progress.coins = Math.max(0, (progress.coins || 0) - fx.cost);
      if (!progress.ownedFx) progress.ownedFx = { classic: true };
      progress.ownedFx[fx.id] = true;
      progress.fxTheme = fx.id;
      if (vfx.setFxTheme) vfx.setFxTheme(fx.id);
      saveProgress();
      playRoyalTrumpet();
      playGoldCoinDrop();
      haptic([18, 26, 36], 'success');
      syncLobbyCoinsUI();
      if (!isBoardObscured() && vfx.spawnThemeBurst) {
        vfx.spawnThemeBurst(0, 0, true);
        ensureLoop();
      }
      if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) triggerLobbyFoxCelebrate(true, 1600);
      renderWardrobeModal();
      showToast(`${fx.name.toUpperCase()} AÇILDI!`);
      return;
    }
    progress.fxTheme = fx.id;
    if (vfx.setFxTheme) vfx.setFxTheme(fx.id);
    saveProgress();
    playQuestClaim();
    haptic([12, 18, 22], 'select');
    if (!isBoardObscured() && vfx.spawnThemeBurst) {
      vfx.spawnThemeBurst(0, 0, true);
      ensureLoop();
    }
    renderWardrobeModal();
    showToast(`${fx.name.toUpperCase()} AKTİF!`);
  }

  function renderWardrobeModal() {
    if (!wardrobeModalEl) return;
    if (wardrobeCoinsNumEl) wardrobeCoinsNumEl.textContent = `${(progress.coins || 0).toLocaleString('tr-TR')}`;
    if (wardrobeTabsEl) {
      wardrobeTabsEl.querySelectorAll('.collection-tab').forEach((btn) => {
        const active = btn.dataset.wtab === activeWardrobeTab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    if (activeWardrobeTab === 'fox') {
      const cur = getFoxSkinDef(progress.foxSkin);
      const totalStars = getTotalStars();
      if (wardrobePreviewImgEl) { wardrobePreviewImgEl.src = cur.sprites.idle; wardrobePreviewImgEl.classList.remove('hidden'); }
      if (wardrobePreviewCustomEl) wardrobePreviewCustomEl.classList.add('hidden');
      if (wardrobePreviewNameEl) wardrobePreviewNameEl.textContent = cur.name;
      if (wardrobePreviewDescEl) wardrobePreviewDescEl.textContent = cur.desc;
      if (wardrobePerkPillEl) wardrobePerkPillEl.textContent = `${cur.perkTitle}: ${cur.perkDesc}`;

      if (wardrobeGridEl) {
        wardrobeGridEl.innerHTML = '';
        FOX_SKINS.forEach((sk) => {
          const unlocked = isFoxSkinUnlocked(sk);
          const equipped = progress.foxSkin === sk.id;
          const card = document.createElement('div');
          card.className = `wardrobe-card ${equipped ? 'skin-equipped' : ''} ${!unlocked ? 'skin-locked' : ''}`;

          const img = document.createElement('img');
          img.className = 'wardrobe-thumb';
          img.src = sk.sprites.idle;
          img.alt = sk.name;
          card.appendChild(img);

          const nm = document.createElement('div');
          nm.className = 'wardrobe-card-name';
          nm.textContent = sk.name;
          card.appendChild(nm);

          const pk = document.createElement('div');
          pk.className = 'wardrobe-card-perk';
          pk.textContent = sk.perkShort;
          card.appendChild(pk);

          if (equipped) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'royal-btn btn-green wardrobe-card-btn txt-outline';
            btn.textContent = 'GİYİLİ';
            btn.disabled = true;
            card.appendChild(btn);
          } else if (unlocked) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'royal-btn btn-gold wardrobe-card-btn txt-outline';
            btn.textContent = 'GİY';
            btn.addEventListener('click', () => equipFoxSkin(sk.id));
            card.appendChild(btn);
          } else {
            const lock = document.createElement('div');
            lock.className = 'wardrobe-lock-tag';
            lock.innerHTML = `${ICONS.star(true, 13)}<span>${Math.min(totalStars, sk.starsReq)} / ${sk.starsReq}</span>`;
            card.appendChild(lock);
          }
          wardrobeGridEl.appendChild(card);
        });
      }
      return;
    }

    if (activeWardrobeTab === 'board') {
      const cur = getBoardThemeDef(progress.boardTheme);
      if (wardrobePreviewImgEl) wardrobePreviewImgEl.classList.add('hidden');
      if (wardrobePreviewCustomEl) {
        wardrobePreviewCustomEl.innerHTML = renderBoardSwatchSvg(cur, 86);
        wardrobePreviewCustomEl.classList.remove('hidden');
      }
      if (wardrobePreviewNameEl) wardrobePreviewNameEl.textContent = cur.name;
      if (wardrobePreviewDescEl) wardrobePreviewDescEl.textContent = cur.desc;
      if (wardrobePerkPillEl) wardrobePerkPillEl.textContent = `Aktif 3D Tahta · ${cur.tag}`;

      if (wardrobeGridEl) {
        wardrobeGridEl.innerHTML = '';
        BOARD_THEMES.forEach((bt) => {
          const owned = isBoardOwned(bt.id);
          const equipped = (progress.boardTheme || 'world') === bt.id;
          const canAfford = (progress.coins || 0) >= bt.cost;
          const card = document.createElement('div');
          card.className = `wardrobe-card ${equipped ? 'skin-equipped' : owned ? 'cosmetic-owned' : 'skin-locked'}`;
          card.innerHTML = `
            <div class="cosmetic-thumb-wrap">${renderBoardSwatchSvg(bt, 66)}</div>
            <div class="wardrobe-card-name">${bt.name}</div>
            <div class="wardrobe-card-perk">${bt.tag}</div>
          `;
          const btn = document.createElement('button');
          btn.type = 'button';
          if (equipped) {
            btn.className = 'royal-btn btn-green wardrobe-card-btn txt-outline';
            btn.textContent = 'SEÇİLİ';
            btn.disabled = true;
          } else if (owned) {
            btn.className = 'royal-btn btn-gold wardrobe-card-btn txt-outline';
            btn.textContent = 'SEÇ';
            btn.addEventListener('click', () => selectOrBuyBoardTheme(bt.id));
          } else {
            btn.className = `royal-btn btn-gold wardrobe-buy-btn txt-outline${canAfford ? '' : ' is-short'}`;
            btn.innerHTML = `${ICONS.coin(13)}<span>${bt.cost}</span>`;
            btn.addEventListener('click', () => selectOrBuyBoardTheme(bt.id));
          }
          card.appendChild(btn);
          wardrobeGridEl.appendChild(card);
        });
      }
      return;
    }

    // Tab 3: Celebration & Combo VFX Themes!
    const curFx = getFxThemeDef(progress.fxTheme);
    if (wardrobePreviewImgEl) wardrobePreviewImgEl.classList.add('hidden');
    if (wardrobePreviewCustomEl) {
      wardrobePreviewCustomEl.innerHTML = renderFxSwatchSvg(curFx, 76);
      wardrobePreviewCustomEl.classList.remove('hidden');
    }
    if (wardrobePreviewNameEl) wardrobePreviewNameEl.textContent = curFx.name;
    if (wardrobePreviewDescEl) wardrobePreviewDescEl.textContent = curFx.desc;
    if (wardrobePerkPillEl) wardrobePerkPillEl.textContent = `Aktif Efekt · ${curFx.tag}`;

    if (wardrobeGridEl) {
      wardrobeGridEl.innerHTML = '';
      FX_THEMES.forEach((fx) => {
        const owned = isFxOwned(fx.id);
        const equipped = (progress.fxTheme || 'classic') === fx.id;
        const canAfford = (progress.coins || 0) >= fx.cost;
        const card = document.createElement('div');
        card.className = `wardrobe-card ${equipped ? 'skin-equipped' : owned ? 'cosmetic-owned' : 'skin-locked'}`;
        card.innerHTML = `
          <div class="cosmetic-thumb-wrap">${renderFxSwatchSvg(fx, 54)}</div>
          <div class="wardrobe-card-name">${fx.name}</div>
          <div class="wardrobe-card-perk">${fx.tag}</div>
        `;
        const btn = document.createElement('button');
        btn.type = 'button';
        if (equipped) {
          btn.className = 'royal-btn btn-green wardrobe-card-btn txt-outline';
          btn.textContent = 'AKTİF';
          btn.disabled = true;
        } else if (owned) {
          btn.className = 'royal-btn btn-gold wardrobe-card-btn txt-outline';
          btn.textContent = 'SEÇ';
          btn.addEventListener('click', () => selectOrBuyFxTheme(fx.id));
        } else {
          btn.className = `royal-btn btn-gold wardrobe-buy-btn txt-outline${canAfford ? '' : ' is-short'}`;
          btn.innerHTML = `${ICONS.coin(13)}<span>${fx.cost}</span>`;
          btn.addEventListener('click', () => selectOrBuyFxTheme(fx.id));
        }
        card.appendChild(btn);
        wardrobeGridEl.appendChild(card);
      });
    }
  }

  function openWardrobeModal(initialTab = 'fox') {
    closeRoyalMenu();
    hideCoachGuide();
    if (initialTab === 'fox' || initialTab === 'board' || initialTab === 'fx') {
      activeWardrobeTab = initialTab;
    }
    renderWardrobeModal();
    if (wardrobeModalEl) wardrobeModalEl.classList.remove('hidden');
  }

  function closeWardrobeModal() {
    if (wardrobeModalEl) wardrobeModalEl.classList.add('hidden');
  }

  function buildMonument(monId) {
    const m = PALACE_MONUMENTS.find((x) => x.id === monId);
    if (!m || progress.builtMonuments[m.id]) return;
    if (getTotalStars() < m.starsReq) return;

    const prevPalaces = getCompletedPalaceCount();
    progress.builtMonuments[m.id] = true;
    if (m.hammer) progress.tools.hammer = Math.min(9, progress.tools.hammer + m.hammer);
    if (m.shuffle) progress.tools.shuffle = Math.min(9, progress.tools.shuffle + m.shuffle);
    saveProgress();

    renderToolbelt();
    updatePalaceBadges();
    renderPalaceTab();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();

    const newPalaces = getCompletedPalaceCount();
    playRoyalTrumpet();
    playCoinShimmer();
    haptic([18, 26, 36]);
    spawnKingFx(14);
    if (newPalaces > prevPalaces) {
      const rank = getRoyalRankTitle();
      triggerKingReaction('ecstatic', `Saray tamamlandı! Yeni ünvanın: ${rank}!`, 2600, 16);
      showToast(`YENİ ÜNVAN: ${rank.toUpperCase()}!`);
    } else {
      triggerKingReaction('ecstatic', `Harika! ${m.name} inşa edildi!`, 2200, 12);
      showToast(`${m.name.toUpperCase()} İNŞA EDİLDİ!`);
    }
  }

  function renderPalaceTab() {
    const totalStars = getTotalStars();
    mapStarsTotalEl.textContent = `${totalStars}`;
    if (bookPowerSubEl) bookPowerSubEl.textContent = getRoyalRankTitle().toUpperCase();
    const builtCount = PALACE_MONUMENTS.filter((m) => progress.builtMonuments[m.id]).length;
    palaceRankTitleEl.textContent = getRoyalRankTitle();
    palaceCountPillEl.textContent = `${builtCount} / ${PALACE_MONUMENTS.length}`;

    palaceContentEl.innerHTML = '';
    WORLDS.forEach((w) => {
      const wMons = PALACE_MONUMENTS.filter((m) => m.world === w.id);
      const wBuilt = wMons.filter((m) => progress.builtMonuments[m.id]).length;

      const card = document.createElement('div');
      card.className = 'world-card';

      const hdr = document.createElement('div');
      hdr.className = 'world-banner';
      hdr.style.backgroundImage = `linear-gradient(90deg, rgba(24,12,5,0.84) 0%, rgba(24,12,5,0.34) 100%), url("${w.bg}")`;
      hdr.innerHTML = `
        <div class="world-banner-title txt-outline">${w.id}. ${w.name}</div>
        <div class="world-banner-range">${wBuilt} / ${wMons.length} Yapı</div>
      `;
      card.appendChild(hdr);

      const list = document.createElement('div');
      list.className = 'palace-monuments-list';

      wMons.forEach((m) => {
        const isBuilt = Boolean(progress.builtMonuments[m.id]);
        const isReady = !isBuilt && totalStars >= m.starsReq;
        const row = document.createElement('div');
        row.className = `monument-row ${isBuilt ? 'monument-built' : ''} ${isReady ? 'monument-ready' : ''}`;

        const art = document.createElement('div');
        art.className = 'monument-art';
        art.innerHTML = ICONS.monument(m.kind, isBuilt, w.accent, 34);
        row.appendChild(art);

        const info = document.createElement('div');
        info.className = 'monument-info';
        info.innerHTML = `
          <span class="monument-name">${m.name}</span>
          <span class="monument-reward">${m.rewardText}</span>
        `;
        row.appendChild(info);

        if (isBuilt) {
          const doneTag = document.createElement('span');
          doneTag.className = 'monument-done-tag';
          doneTag.innerHTML = `${ICONS.checkBadge(14)}<span>AÇILDI</span>`;
          row.appendChild(doneTag);
        } else if (isReady) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'royal-btn btn-green monument-btn txt-outline';
          btn.textContent = 'İNŞA ET';
          btn.addEventListener('click', () => buildMonument(m.id));
          row.appendChild(btn);
        } else {
          const costTag = document.createElement('span');
          costTag.className = 'monument-cost-tag';
          costTag.innerHTML = `${ICONS.star(true, 13)}<span>${m.starsReq}</span>`;
          row.appendChild(costTag);
        }

        list.appendChild(row);
      });

      card.appendChild(list);
      palaceContentEl.appendChild(card);
    });
  }

  function setAtlasTab(tab) {
    activeAtlasTab = tab === 'palace' ? 'palace' : 'map';
    const isPalace = activeAtlasTab === 'palace';
    if (atlasTabPalaceBtn) {
      atlasTabPalaceBtn.classList.toggle('active', isPalace);
      atlasTabPalaceBtn.setAttribute('aria-selected', isPalace ? 'true' : 'false');
    }
    if (dockPalaceBtn) dockPalaceBtn.classList.toggle('dock-active', isPalace);
    atlasMapPaneEl.classList.toggle('hidden', isPalace);
    atlasPalacePaneEl.classList.toggle('hidden', !isPalace);
    if (bookPrevBtn) bookPrevBtn.classList.toggle('hidden', isPalace);
    if (bookNextBtn) bookNextBtn.classList.toggle('hidden', isPalace);
    if (bookWorldPickerEl) bookWorldPickerEl.classList.add('hidden');
    if (dockWorldsBtn) dockWorldsBtn.classList.remove('dock-active');
    if (isPalace) renderPalaceTab();
    else renderBookPage(bookCurrentPage);
  }

  // ---- 60-Level Illuminated Royal Spellbook / Krallık Kitabı (10 Pages x 6 Nodes) ----
  const BOOK_PER_PAGE = 6;
  const BOOK_TOTAL_PAGES = Math.ceil(LEVELS.length / BOOK_PER_PAGE);
  let bookCurrentPage = 0;

  // Winding S-Curve Coordinates matching the Spellbook Reference (viewBox 360 x 440)
  const BOOK_NODE_SLOTS = [
    { x: 84,  y: 118 }, // Node 1: Upper-Left
    { x: 274, y: 100 }, // Node 2: Upper-Right
    { x: 178, y: 194 }, // Node 3: Center
    { x: 84,  y: 298 }, // Node 4: Lower-Left
    { x: 178, y: 362 }, // Node 5: Bottom-Center
    { x: 274, y: 266 }  // Node 6: Mid-Lower-Right
  ];

  const ROMAN_WORLDS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

  function pickBookSketch(lv) {
    if (lv.rescue) return 'rescue';
    if (lv.portals) return 'geode';
    if (lv.objectives && lv.objectives.some((o) => o.type === 'relic')) return 'crown';
    if (lv.objectives && lv.objectives.some((o) => o.type === 'vine')) return 'leaf';
    if (lv.objectives && lv.objectives.some((o) => o.type === 'countdown')) return 'gear';
    if (lv.objectives && lv.objectives.some((o) => o.type === 'chest')) return 'chest';
    if (lv.objectives && lv.objectives.some((o) => o.type === 'booster')) return 'bomb';
    const sets = {
      1:  ['crown', 'pyramid', 'bomb', 'scepter', 'chest', 'crown'],
      2:  ['glacier', 'crystal', 'bomb', 'scepter', 'glacier', 'crystal'],
      3:  ['dragon', 'bomb', 'crystal', 'scepter', 'dragon', 'chest'],
      4:  ['shell', 'crystal', 'bomb', 'scepter', 'shell', 'chest'],
      5:  ['tower', 'scepter', 'crown', 'bomb', 'tower', 'crystal'],
      6:  ['moon', 'crystal', 'bomb', 'chest', 'moon', 'crown'],
      7:  ['leaf', 'crystal', 'bomb', 'scepter', 'leaf', 'chest'],
      8:  ['gear', 'bomb', 'scepter', 'chest', 'gear', 'crown'],
      9:  ['geode', 'crystal', 'bomb', 'scepter', 'geode', 'chest'],
      10: ['cosmos', 'crown', 'scepter', 'bomb', 'cosmos', 'crystal']
    };
    const arr = sets[lv.world] || sets[1];
    return arr[(lv.id - 1) % arr.length];
  }

  function buildBookStarArcSvg(stars, unlocked) {
    // Arched celestial wreath matching the spellbook reference:
    // 3 hero stars (indices 1, 3, 5) reflect real 0..3 level stars; 4 accent mini-stars shimmer on unlocked levels!
    const pts = [
      { x: 14, y: 40, s: 0.62, hero: 0 },
      { x: 21, y: 21, s: 0.96, hero: 1 },
      { x: 35, y: 12, s: 0.66, hero: 0 },
      { x: 50, y: 9,  s: 1.06, hero: 2 },
      { x: 65, y: 12, s: 0.66, hero: 0 },
      { x: 79, y: 21, s: 0.96, hero: 3 },
      { x: 86, y: 40, s: 0.62, hero: 0 }
    ];
    const starPath = 'M0,-8 L2.2,-2.6 L8,-2.2 L3.5,1.6 L5,7.4 L0,4.2 L-5,7.4 L-3.5,1.6 L-8,-2.2 L-2.2,-2.6 Z';
    const parts = pts.map((pt) => {
      const lit = pt.hero > 0 ? (stars >= pt.hero) : (unlocked && stars >= 3);
      const softGlow = !lit && unlocked && pt.hero === 0 && stars >= 1;
      const fill = lit ? '#FFFBE0' : (softGlow ? 'rgba(255,248,214,0.68)' : 'none');
      const stroke = lit ? '#E2A642' : (unlocked ? '#BC8652' : '#CE9A6B');
      const sw = pt.hero > 0 ? 1.25 : 1.05;
      return `<g transform="translate(${pt.x} ${pt.y}) scale(${pt.s})"><path d="${starPath}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/></g>`;
    });
    return `<svg class="book-node-stars" viewBox="0 0 100 60" fill="none" aria-hidden="true">${parts.join('')}</svg>`;
  }

  function renderWorldPicker() {
    if (!bookWorldPickerEl) return;
    const pageStartLevel = bookCurrentPage * BOOK_PER_PAGE + 1;
    const activeWorldId = LEVELS[Math.min(LEVELS.length - 1, pageStartLevel - 1)].world;
    bookWorldPickerEl.innerHTML = '';
    const WORLD_RANGES = {
      1: [1, 10],   2: [11, 20],  3: [21, 30],  4: [31, 40],  5: [41, 50],
      6: [51, 60],  7: [61, 110], 8: [111, 160],9: [161, 210],10: [211, 260]
    };
    WORLDS.forEach((w) => {
      const [firstLv, lastLv] = WORLD_RANGES[w.id] || [1, 10];
      const targetPage = Math.floor((firstLv - 1) / BOOK_PER_PAGE);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `world-jump-btn ${w.id === activeWorldId && pageStartLevel <= 260 ? 'active-world' : ''}`;
      btn.style.backgroundImage = `linear-gradient(90deg, rgba(32,12,6,0.86) 0%, rgba(32,12,6,0.36) 100%), url("${w.bg}")`;
      btn.innerHTML = `
        <span class="world-jump-name txt-outline">${w.id}. ${w.shortName}</span>
        <span class="world-jump-range">Bölüm ${firstLv}–${lastLv}</span>
      `;
      btn.addEventListener('click', () => {
        bookWorldPickerEl.classList.add('hidden');
        if (dockWorldsBtn) dockWorldsBtn.classList.remove('dock-active');
        if (activeAtlasTab !== 'map') setAtlasTab('map');
        renderBookPage(targetPage);
      });
      bookWorldPickerEl.appendChild(btn);
    });
    // Quick Master Campaign & 500th Finale shortcuts!
    [
      { label: 'Usta Seferi', range: 'Bölüm 261–450', lv: 261, bg: 'assets/world9_crystal.jpg' },
      { label: '500. Büyük Final', range: 'Bölüm 451–500', lv: 495, bg: 'assets/world10_cosmos.jpg' }
    ].forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `world-jump-btn ${pageStartLevel >= m.lv ? 'active-world' : ''}`;
      btn.style.backgroundImage = `linear-gradient(90deg, rgba(42,10,36,0.88) 0%, rgba(42,10,36,0.42) 100%), url("${m.bg}")`;
      btn.innerHTML = `
        <span class="world-jump-name txt-outline">${m.label}</span>
        <span class="world-jump-range">${m.range}</span>
      `;
      btn.addEventListener('click', () => {
        bookWorldPickerEl.classList.add('hidden');
        if (dockWorldsBtn) dockWorldsBtn.classList.remove('dock-active');
        if (activeAtlasTab !== 'map') setAtlasTab('map');
        renderBookPage(Math.floor((m.lv - 1) / BOOK_PER_PAGE));
      });
      bookWorldPickerEl.appendChild(btn);
    });
  }

  function toggleWorldPicker() {
    if (!bookWorldPickerEl) return;
    const willShow = bookWorldPickerEl.classList.contains('hidden');
    if (willShow) renderWorldPicker();
    bookWorldPickerEl.classList.toggle('hidden', !willShow);
    if (dockWorldsBtn) dockWorldsBtn.classList.toggle('dock-active', willShow);
  }

  let mapFoxIdleTimer = null;

  function renderBookPage(pageIdx) {
    bookCurrentPage = Math.max(0, Math.min(BOOK_TOTAL_PAGES - 1, pageIdx));
    const startIdx = bookCurrentPage * BOOK_PER_PAGE;
    const pageLevels = LEVELS.slice(startIdx, startIdx + BOOK_PER_PAGE);
    if (!pageLevels.length) return;

    // Chapter header reflects the world(s) on this parchment spread
    const firstWorld = getWorld(pageLevels[0].world);
    const lastWorld = getWorld(pageLevels[pageLevels.length - 1].world);
    if (bookChapterLabelEl) {
      bookChapterLabelEl.textContent = firstWorld.id === lastWorld.id
        ? `BÖLÜM ${ROMAN_WORLDS[firstWorld.id]} · ${firstWorld.shortName.toUpperCase()}`
        : `${firstWorld.shortName.toUpperCase()} — ${lastWorld.shortName.toUpperCase()}`;
    }
    if (bookPagePillEl) {
      bookPagePillEl.textContent = `${bookCurrentPage + 1}/${BOOK_TOTAL_PAGES}`;
    }
    if (bookPageRangeEl) {
      bookPageRangeEl.max = `${BOOK_TOTAL_PAGES}`;
      bookPageRangeEl.value = `${bookCurrentPage + 1}`;
    }
    if (bookSliderLabelEl) {
      const fromLv = startIdx + 1;
      const toLv = Math.min(LEVELS.length, startIdx + BOOK_PER_PAGE);
      bookSliderLabelEl.textContent = `Sayfa ${bookCurrentPage + 1}/${BOOK_TOTAL_PAGES} · Bölüm ${fromLv}–${toLv} · ${firstWorld.shortName}`;
    }
    if (bookPrevBtn) bookPrevBtn.disabled = bookCurrentPage <= 0;
    if (bookNextBtn) bookNextBtn.disabled = bookCurrentPage >= BOOK_TOTAL_PAGES - 1;

    // Re-trigger gentle page fade animation
    mapContentEl.style.animation = 'none';
    void mapContentEl.offsetWidth;
    mapContentEl.style.animation = '';
    mapContentEl.innerHTML = '';

    // Winding Hand-Inked Parchment S-Curve Road SVG connecting the 6 Pearl Nodes
    const roadPath = 'M 84 118 C 142 74, 226 56, 274 100 C 314 134, 250 184, 178 194 C 94 206, 30 248, 84 298 C 118 332, 146 364, 178 362 C 244 358, 314 316, 274 266 C 252 240, 218 242, 206 258';
    const roadSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    roadSvg.setAttribute('class', 'book-road-svg');
    roadSvg.setAttribute('viewBox', '0 0 360 440');
    roadSvg.setAttribute('preserveAspectRatio', 'none');
    roadSvg.setAttribute('aria-hidden', 'true');
    roadSvg.innerHTML = `
      <path d="${roadPath}" fill="none" stroke="rgba(164, 96, 44, 0.16)" stroke-width="18" stroke-linecap="round"/>
      <path d="${roadPath}" fill="none" stroke="#DB9F6E" stroke-width="13" stroke-linecap="round"/>
    `;
    mapContentEl.appendChild(roadSvg);

    // Populate the 6 Winding Level Nodes on this page + Roaming Explorer Fox + Hidden Map Treasure!
    clearInterval(mapFoxIdleTimer);
    mapFoxIdleTimer = null;
    const unlockedSlots = [];
    let foxStartSlot = null;

    pageLevels.forEach((lv, i) => {
      const slot = BOOK_NODE_SLOTS[i] || BOOK_NODE_SLOTS[0];
      const unlocked = progress.exploreAll || lv.id <= progress.maxUnlocked;
      const stars = progress.stars[lv.id] || 0;
      const isCurrent = (!isDailyMode && lv.id === levelDef.id) || (lv.id === progress.maxUnlocked && stars === 0);

      if (unlocked) {
        const pt = { xPct: slot.x / 360 * 100, yPct: slot.y / 440 * 100, lv };
        unlockedSlots.push(pt);
        if (isCurrent) foxStartSlot = pt;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `book-node ${unlocked ? 'unlocked' : 'locked'} ${isCurrent && unlocked ? 'current' : ''} ${lv.rescue ? 'rescue-node' : ''}`;
      btn.style.left = `${(slot.x / 360 * 100).toFixed(2)}%`;
      btn.style.top = `${(slot.y / 440 * 100).toFixed(2)}%`;
      btn.disabled = !unlocked;
      btn.title = `${lv.id}. ${lv.name}`;

      const sketchKey = pickBookSketch(lv);
      const shortTitle = lv.name.replace(/^Kralı Kurtar:\s*/i, '');
      const diffHtml = lv.difficulty === 'boss'
        ? '<span class="book-diff-tag diff-boss">BOSS</span>'
        : lv.difficulty === 'super'
          ? '<span class="book-diff-tag diff-super">SÜPER</span>'
          : lv.difficulty === 'hard'
            ? '<span class="book-diff-tag diff-hard">ZOR</span>'
            : '';

      btn.innerHTML = `
        <span class="book-node-art">
          ${buildBookStarArcSvg(stars, unlocked)}
          <span class="book-node-sketch">${ICONS.bookSketch(sketchKey, unlocked, 54)}</span>
        </span>
        <span class="book-node-orb">${lv.id}${diffHtml}</span>
        <span class="book-node-title">${shortTitle}</span>
      `;

      if (unlocked) {
        btn.addEventListener('click', () => {
          const tx = slot.x / 360 * 100;
          const ty = slot.y / 440 * 100;
          walkMapFoxTo(tx, ty, () => {
            clearInterval(mapFoxIdleTimer);
            mapModalEl.classList.add('hidden');
            if (bookSliderPopEl) bookSliderPopEl.classList.add('hidden');
            syncActiveLoops();
            openPreLevelBriefing(lv.id);
          });
        });
      }
      mapContentEl.appendChild(btn);
    });

    // Spawn Roaming Explorer Fox on the active / highest unlocked node of this parchment spread!
    let mapFoxEl = null;
    let mapFoxPos = { x: 50, y: 50 };
    let mapFoxBusy = false;

    function walkMapFoxTo(tx, ty, onDone) {
      if (!mapFoxEl) { if (onDone) onDone(); return; }
      const dist = Math.hypot(tx - mapFoxPos.x, ty - mapFoxPos.y);
      if (dist < 2.5) {
        playFoxChirp(false);
        if (onDone) setTimeout(onDone, 140);
        return;
      }
      const prevX = mapFoxPos.x, prevY = mapFoxPos.y;
      mapFoxBusy = true;
      mapFoxEl.classList.toggle('face-left', tx < prevX);
      mapFoxEl.classList.add('is-walking');
      mapFoxPos = { x: tx, y: ty };
      mapFoxEl.style.left = `${tx.toFixed(2)}%`;
      mapFoxEl.style.top = `${ty.toFixed(2)}%`;
      playFoxChirp(false);

      // Leave 4 glowing golden pawprints along the parchment road!
      [0.20, 0.44, 0.68, 0.90].forEach((f, idx) => {
        setTimeout(() => {
          if (!mapContentEl || mapModalEl.classList.contains('hidden')) return;
          const paw = document.createElement('span');
          paw.className = 'map-pawprint';
          paw.innerHTML = PAW_SVG;
          paw.style.left = `${(prevX + (tx - prevX) * f).toFixed(2)}%`;
          paw.style.top = `${(prevY + (ty - prevY) * f - (idx % 2) * 1.4).toFixed(2)}%`;
          mapContentEl.appendChild(paw);
          setTimeout(() => paw.remove(), 1320);
        }, Math.round(450 * f));
      });

      setTimeout(() => {
        if (mapFoxEl) mapFoxEl.classList.remove('is-walking');
        mapFoxBusy = false;
        if (onDone) onDone();
      }, 490);
    }

    if (unlockedSlots.length > 0) {
      const startPt = foxStartSlot || unlockedSlots[unlockedSlots.length - 1];
      mapFoxPos = { x: startPt.xPct, y: startPt.yPct };
      mapFoxEl = document.createElement('div');
      mapFoxEl.className = 'map-fox-walker';
      mapFoxEl.style.left = `${startPt.xPct.toFixed(2)}%`;
      mapFoxEl.style.top = `${startPt.yPct.toFixed(2)}%`;
      mapFoxEl.innerHTML = `<span class="map-fox-shadow"></span><img class="map-fox-sprite" src="${getActiveFoxSkin().sprites.idle}" alt="Kaşif Tilki" />`;
      mapContentEl.appendChild(mapFoxEl);

      // Hidden Discoverable Map Treasure Sparkle on even pages (Page 1, 3, 5...)!
      if (!progress.mapTreasuresClaimed) progress.mapTreasuresClaimed = {};
      if (bookCurrentPage % 2 === 0 && !progress.mapTreasuresClaimed[bookCurrentPage]) {
        const spots = [
          { x: 182, y: 112 },
          { x: 286, y: 182 },
          { x: 86,  y: 204 }
        ];
        const sp = spots[bookCurrentPage % spots.length];
        const spX = sp.x / 360 * 100;
        const spY = sp.y / 440 * 100;
        const trBtn = document.createElement('button');
        trBtn.type = 'button';
        trBtn.className = 'map-secret-treasure';
        trBtn.style.left = `${spX.toFixed(2)}%`;
        trBtn.style.top = `${spY.toFixed(2)}%`;
        trBtn.title = 'Gizli Tilki Hazinesi! Dokun ve keşfet!';
        trBtn.setAttribute('aria-label', 'Gizli Tilki Hazinesi');
        trBtn.innerHTML = MAP_TREASURE_SVG;
        trBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (progress.mapTreasuresClaimed[bookCurrentPage]) return;
          trBtn.disabled = true;
          walkMapFoxTo(spX, spY, () => {
            progress.mapTreasuresClaimed[bookCurrentPage] = true;
            const kind = bookCurrentPage % 3;
            let rewardMsg = '+1 ALTIN ÇEKİÇ!';
            if (kind === 0) {
              progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + 1);
            } else if (kind === 1) {
              progress.tools.shuffle = Math.min(9, (progress.tools.shuffle || 0) + 1);
              rewardMsg = '+1 KARIŞTIRICI!';
            } else {
              const q = ensureQuestsState();
              q.bonusStars = (q.bonusStars || 0) + 1;
              rewardMsg = '+1 BONUS YILDIZ!';
            }
            saveProgress();
            playQuestClaim();
            playFoxChirp(true);
            haptic([14, 22, 26]);
            trBtn.remove();
            renderToolbelt();
            syncBookHeaderStats();
            showToast(`TİLKİ HAZİNESİ! ${rewardMsg}`);
          });
        });
        mapContentEl.appendChild(trBtn);
      }
      // Explorer Fox calmly rests on active node — only walks with golden pawprints when player clicks a node or treasure!
    }
  }

  function syncBookHeaderStats() {
    const totalStars = getTotalStars();
    mapStarsTotalEl.textContent = `${totalStars}`;
    if (bookPowerSubEl) {
      bookPowerSubEl.textContent = totalStars > 0 ? getRoyalRankTitle().toUpperCase() : 'KRALİYET GÜCÜ';
    }
    if (bookExploreIconEl) {
      bookExploreIconEl.innerHTML = ICONS.bookDiamond(progress.exploreAll, 23);
    }
    if (exploreToggleBtn) {
      exploreToggleBtn.classList.toggle('active', progress.exploreAll);
      exploreToggleBtn.title = progress.exploreAll
        ? 'Keşif Modu: AÇIK (500 bölüm serbest)'
        : 'Keşif Modu: KAPALI (tüm 500 bölümü açmak için tıkla)';
    }
    if (bookExplorePipEl) {
      bookExplorePipEl.classList.toggle('hidden', progress.exploreAll);
    }
    const tools = getActiveTools();
    if (bookToolsCountEl) {
      bookToolsCountEl.textContent = `${(tools.hammer || 0) + (tools.shuffle || 0)}`;
    }
    if (atlasDailyTagEl) {
      const today = getDailyDateInfo();
      const rec = progress.dailyBest[today.dateKey];
      atlasDailyTagEl.textContent = rec ? 'TEKRAR YARIŞ' : 'GÜNLÜK YARIŞ';
    }
    updateSoundButton();
    updatePalaceBadges();
  }

  function openMapModal(initialTab = 'map') {
    hideCoachGuide();
    syncBookHeaderStats();
    // Auto-open on the page containing the current level!
    bookCurrentPage = Math.floor((Math.max(1, levelDef.id) - 1) / BOOK_PER_PAGE);
    setAtlasTab(initialTab);
    mapModalEl.classList.remove('hidden');
    syncActiveLoops();
  }

  // ============================================================================
  // GOLD ECONOMY + 7-DAY DAILY LOGIN CALENDAR + WEEKLY ROYAL LEAGUE +
  // INTERACTIVE FIRST-3-LEVEL HAND-POINTER ONBOARDING COACH!
  // ============================================================================
  function syncLobbyCoinsUI() {
    const fmt = `${(progress.coins || 0).toLocaleString('tr-TR')}`;
    if (lobbyCoinsNumEl) lobbyCoinsNumEl.textContent = fmt;
    if (wardrobeCoinsNumEl) wardrobeCoinsNumEl.textContent = fmt;
  }

  function addCoins(amount) {
    const n = Math.max(0, Math.floor(Number(amount) || 0));
    if (!n) return;
    progress.coins = Math.min(999999, (progress.coins || 0) + n);
    saveProgress();
    syncLobbyCoinsUI();
  }

  function getLocalDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const DAILY_CALENDAR_REWARDS = [
    { day: 1, coins: 100, hammer: 0, shuffle: 0, label: '100 Altın',            icon: 'coin' },
    { day: 2, coins: 50,  hammer: 1, shuffle: 0, label: '+1 Çekiç · 50 Altın',  icon: 'hammer' },
    { day: 3, coins: 150, hammer: 0, shuffle: 0, label: '150 Altın',            icon: 'coin' },
    { day: 4, coins: 75,  hammer: 0, shuffle: 1, label: '+1 Karıştır · 75 Altın', icon: 'shuffle' },
    { day: 5, coins: 250, hammer: 1, shuffle: 0, label: '250 Altın · +1 Çekiç', icon: 'coin' },
    { day: 6, coins: 200, hammer: 0, shuffle: 2, label: '200 Altın · +2 Karıştır', icon: 'shuffle' },
    { day: 7, coins: 500, hammer: 2, shuffle: 2, label: 'KRALİYET SANDIĞI: 500 Altın · +2 Çekiç · +2 Karıştırıcı!', icon: 'chest' }
  ];

  function ensureCalendarState() {
    if (!progress.calendar || typeof progress.calendar !== 'object') {
      progress.calendar = { streak: 0, lastClaimKey: '' };
    }
    return progress.calendar;
  }

  function isCalendarClaimableToday() {
    const cal = ensureCalendarState();
    return cal.lastClaimKey !== getLocalDateKey();
  }

  function getCalendarCurrentDayIdx() {
    const cal = ensureCalendarState();
    const todayKey = getLocalDateKey();
    if (cal.lastClaimKey === todayKey) {
      return Math.max(0, ((cal.streak || 1) - 1) % 7);
    }
    return (cal.streak || 0) % 7;
  }

  function renderCalendarModal() {
    if (!calendarGridEl) return;
    const cal = ensureCalendarState();
    const claimable = isCalendarClaimableToday();
    const todayIdx = getCalendarCurrentDayIdx();
    const claimedCount = claimable ? (cal.streak % 7) : ((cal.streak % 7) || 7);

    if (calendarSubEl) {
      calendarSubEl.textContent = claimable
        ? `Gün ${todayIdx + 1} ödülün hazır! Her gün gel, 7. günde Kraliyet Sandığını aç!`
        : 'Bugünün ödülünü aldın! Yarın sıradaki ödül için tekrar uğra!';
    }

    calendarGridEl.innerHTML = '';
    DAILY_CALENDAR_REWARDS.forEach((rw, idx) => {
      const isClaimed = idx < claimedCount && !(claimable && idx === todayIdx);
      const isToday = claimable && idx === todayIdx;
      const card = document.createElement('div');
      card.className = `cal-day-card${rw.day === 7 ? ' cal-day-7' : ''}${isClaimed ? ' is-claimed' : ''}${isToday ? ' is-today' : ''}`;

      const iconHtml = rw.icon === 'hammer' ? ICONS.hammer(24)
        : rw.icon === 'shuffle' ? ICONS.shuffle(24)
        : rw.icon === 'chest' ? ICONS.royalChest(isClaimed, 42)
        : ICONS.coin(24);

      if (rw.day === 7) {
        card.innerHTML = `
          <div>
            <div class="cal-day-num">7. GÜN · BÜYÜK ÖDÜL</div>
            <div class="cal-day-reward">${rw.label}</div>
          </div>
          <div class="cal-day-icon">${iconHtml}</div>
          ${isClaimed ? `<span class="cal-check-stamp">${ICONS.checkBadge(18)}</span>` : ''}
        `;
      } else {
        card.innerHTML = `
          <div class="cal-day-num">GÜN ${rw.day}</div>
          <div class="cal-day-icon">${iconHtml}</div>
          <div class="cal-day-reward">${rw.label}</div>
          ${isClaimed ? `<span class="cal-check-stamp">${ICONS.checkBadge(16)}</span>` : ''}
        `;
      }
      calendarGridEl.appendChild(card);
    });

    if (calendarClaimBtn) {
      calendarClaimBtn.disabled = !claimable;
      calendarClaimBtn.textContent = claimable
        ? `GÜN ${todayIdx + 1} ÖDÜLÜNÜ AL!`
        : 'BUGÜN ALINDI · YARIN GÖRÜŞÜRÜZ!';
    }
  }

  function openCalendarModal() {
    closeRoyalMenu();
    hideCoachGuide();
    renderCalendarModal();
    if (calendarModalEl) calendarModalEl.classList.remove('hidden');
  }

  function closeCalendarModal() {
    if (calendarModalEl) calendarModalEl.classList.add('hidden');
  }

  function claimCalendarReward() {
    if (!isCalendarClaimableToday()) return;
    const cal = ensureCalendarState();
    const idx = (cal.streak || 0) % 7;
    const rw = DAILY_CALENDAR_REWARDS[idx];
    cal.streak = (idx + 1) >= 7 ? 7 : (idx + 1);
    cal.lastClaimKey = getLocalDateKey();

    if (rw.coins) progress.coins = Math.min(999999, (progress.coins || 0) + rw.coins);
    if (rw.hammer) progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + rw.hammer);
    if (rw.shuffle) progress.tools.shuffle = Math.min(9, (progress.tools.shuffle || 0) + rw.shuffle);
    saveProgress();

    playRoyalTrumpet();
    playGoldCoinDrop();
    haptic([18, 26, 36], 'success');
    syncLobbyCoinsUI();
    syncCalendarAndLeagueBadges();
    renderToolbelt();
    renderCalendarModal();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) {
      renderHomeLobby();
      triggerLobbyFoxCelebrate(true, 1700);
    }
    showToast(`GÜN ${rw.day} ÖDÜLÜ ALINDI!`);
  }

  // ---- WEEKLY ROYAL LEAGUE ENGINE (Bronze -> Silver -> Gold -> Diamond -> Cosmos) ----
  const LEAGUE_TIERS = [
    { key: 'bronze',  name: 'Bronz Ligi',  baseRival: 45,  prizes: [200, 120, 80],  tools: [0, 0] },
    { key: 'silver',  name: 'Gümüş Ligi',  baseRival: 85,  prizes: [300, 180, 120], tools: [1, 0] },
    { key: 'gold',    name: 'Altın Ligi',  baseRival: 140, prizes: [450, 260, 160], tools: [1, 1] },
    { key: 'diamond', name: 'Elmas Ligi',  baseRival: 210, prizes: [650, 380, 240], tools: [2, 1] },
    { key: 'cosmos',  name: 'Kozmos Ligi', baseRival: 300, prizes: [1000, 600, 350], tools: [2, 2] }
  ];

  const LEAGUE_RIVAL_NAMES = [
    'AltınTilki', 'ZeynepK', 'Kağan3D', 'ElifM', 'MertV', 'SelinAy', 'ArdaKral',
    'DefneB', 'CanerPro', 'NehirS', 'BoraT', 'İremY', 'KeremX', 'AsyaG',
    'Emirhan', 'MiraK', 'TunaR', 'EceN', 'KuzeyV', 'LinaZ'
  ];

  function getIsoWeekInfo(now = new Date()) {
    const tmp = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
    const weekKey = `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;

    // Calculate hours elapsed since Monday 00:00 local time & remaining until next Monday 00:00
    const localDay = now.getDay() === 0 ? 6 : now.getDay() - 1; // 0=Mon..6=Sun
    const hoursElapsed = localDay * 24 + now.getHours() + now.getMinutes() / 60;
    const totalWeekHours = 168;
    const remHours = Math.max(1, Math.ceil(totalWeekHours - hoursElapsed));
    const remDays = Math.floor(remHours / 24);
    const remH = remHours % 24;
    return {
      weekKey,
      weekFrac: Math.max(0.10, Math.min(1.0, hoursElapsed / totalWeekHours)),
      countdownText: remDays > 0 ? `${remDays}g ${remH}s` : `${remH} saat`
    };
  }

  function buildLeagueStandings(weekKey, tierIdx, myTrophies, weekFrac) {
    const tier = LEAGUE_TIERS[Math.max(0, Math.min(LEAGUE_TIERS.length - 1, tierIdx))];
    let hash = 2166136261;
    const seedStr = `${weekKey}|${tierIdx}`;
    for (let i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const rng = () => {
      hash = (hash + 0x6D2B79F5) >>> 0;
      let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const pool = LEAGUE_RIVAL_NAMES.slice().sort(() => rng() - 0.5).slice(0, 14);
    const entries = pool.map((name, i) => {
      const skill = 0.25 + (i / 13) * 1.15 + rng() * 0.22;
      const pts = Math.max(5, Math.round(tier.baseRival * skill * weekFrac));
      return { name, trophies: pts, isMe: false };
    });
    entries.push({ name: 'Sen (Kraliyet)', trophies: Math.max(0, myTrophies || 0), isMe: true });
    entries.sort((a, b) => (b.trophies - a.trophies) || (a.isMe ? -1 : 1));
    entries.forEach((e, idx) => { e.rank = idx + 1; });
    return entries;
  }

  function ensureLeagueWeek() {
    if (!progress.league || typeof progress.league !== 'object') {
      progress.league = { weekKey: '', tier: 0, trophies: 0, pendingReward: null };
    }
    const info = getIsoWeekInfo();
    const lg = progress.league;
    if (!lg.weekKey) {
      lg.weekKey = info.weekKey;
      saveProgress();
      return info;
    }
    if (lg.weekKey !== info.weekKey) {
      if (lg.trophies > 0) {
        const finalBoard = buildLeagueStandings(lg.weekKey, lg.tier, lg.trophies, 1.0);
        const me = finalBoard.find((x) => x.isMe);
        const tier = LEAGUE_TIERS[Math.min(LEAGUE_TIERS.length - 1, lg.tier)];
        if (me && me.rank <= 3) {
          const promoted = lg.tier < LEAGUE_TIERS.length - 1;
          lg.pendingReward = {
            rank: me.rank,
            tierName: tier.name,
            coins: tier.prizes[me.rank - 1] || 100,
            hammer: tier.tools[0] || 0,
            shuffle: tier.tools[1] || 0,
            promoted
          };
          if (promoted) lg.tier = Math.min(LEAGUE_TIERS.length - 1, lg.tier + 1);
        }
      }
      lg.weekKey = info.weekKey;
      lg.trophies = 0;
      saveProgress();
    }
    return info;
  }

  function addLeagueTrophies(pts) {
    const n = Math.max(0, Math.floor(Number(pts) || 0));
    if (!n) return;
    ensureLeagueWeek();
    progress.league.trophies = (progress.league.trophies || 0) + n;
    saveProgress();
    syncCalendarAndLeagueBadges();
  }

  function syncCalendarAndLeagueBadges() {
    const calReady = isCalendarClaimableToday();
    if (lobbyCalendarPipEl) lobbyCalendarPipEl.classList.toggle('hidden', !calReady);
    if (menuCalendarPipEl) menuCalendarPipEl.classList.toggle('hidden', !calReady);

    const info = ensureLeagueWeek();
    const lg = progress.league;
    const tier = LEAGUE_TIERS[Math.min(LEAGUE_TIERS.length - 1, lg.tier || 0)];
    const standings = buildLeagueStandings(info.weekKey, lg.tier || 0, lg.trophies || 0, info.weekFrac);
    const me = standings.find((x) => x.isMe);
    if (lobbyLeagueIconEl) lobbyLeagueIconEl.innerHTML = ICONS.leagueShield(tier.key, 26);
    if (lobbyLeagueRankTagEl) lobbyLeagueRankTagEl.textContent = me ? `#${me.rank}` : 'LİG';
    if (lobbyLeaguePipEl) lobbyLeaguePipEl.classList.toggle('hidden', !lg.pendingReward);
  }

  function renderLeagueModal() {
    if (!leagueBoardEl) return;
    const info = ensureLeagueWeek();
    const lg = progress.league;
    const tier = LEAGUE_TIERS[Math.min(LEAGUE_TIERS.length - 1, lg.tier || 0)];
    const standings = buildLeagueStandings(info.weekKey, lg.tier || 0, lg.trophies || 0, info.weekFrac);
    const me = standings.find((x) => x.isMe) || { rank: 15, trophies: 0 };

    if (leagueRibbonEl) leagueRibbonEl.textContent = 'HAFTALIK KRALİYET LİGİ';
    if (leagueTierIconEl) leagueTierIconEl.innerHTML = ICONS.leagueShield(tier.key, 32);
    if (leagueTierTitleEl) leagueTierTitleEl.textContent = tier.name;
    if (leagueCountdownEl) leagueCountdownEl.textContent = `Hafta bitimine: ${info.countdownText}`;
    if (leaguePrizeLineEl) {
      const nextNote = lg.tier < LEAGUE_TIERS.length - 1 ? 'İlk 3 Üst Lige Çıkar · ' : 'Zirve Ligi · ';
      leaguePrizeLineEl.textContent = `${nextNote}1. Ödül: ${tier.prizes[0]} Altın`;
    }
    if (leagueMyRankNumEl) leagueMyRankNumEl.textContent = `#${me.rank}`;

    if (leagueRewardBannerEl && leagueRewardTextEl) {
      if (lg.pendingReward) {
        const pr = lg.pendingReward;
        leagueRewardTextEl.textContent = `${pr.tierName} #${pr.rank}! +${pr.coins} Altın hazır!`;
        leagueRewardBannerEl.classList.remove('hidden');
      } else {
        leagueRewardBannerEl.classList.add('hidden');
      }
    }

    leagueBoardEl.innerHTML = '';
    standings.forEach((entry, idx) => {
      if (idx === 3) {
        const div = document.createElement('div');
        div.className = 'league-promo-divider';
        div.textContent = lg.tier < LEAGUE_TIERS.length - 1 ? 'YÜKSELME & ÖDÜL BÖLGESİ' : 'İLK 3 ÖDÜL BÖLGESİ';
        leagueBoardEl.appendChild(div);
      }
      const row = document.createElement('div');
      row.className = `league-row${entry.isMe ? ' is-me' : ''}${entry.rank <= 3 ? ' is-top3' : ''}`;
      const rankCls = entry.rank <= 3 ? ` r-${entry.rank}` : '';
      const prizeHtml = entry.rank <= 3
        ? `<span class="league-row-prize">${ICONS.coin(12)}<span>${tier.prizes[entry.rank - 1]}</span></span>`
        : '';
      row.innerHTML = `
        <span class="league-rank-badge${rankCls}">${entry.rank}</span>
        <span class="league-player-name">${entry.name}</span>
        ${prizeHtml}
        <span class="league-trophy-val">${ICONS.trophy(14)}<span>${entry.trophies}</span></span>
      `;
      leagueBoardEl.appendChild(row);
    });
  }

  function openLeagueModal() {
    closeRoyalMenu();
    hideCoachGuide();
    renderLeagueModal();
    if (leagueModalEl) leagueModalEl.classList.remove('hidden');
  }

  function closeLeagueModal() {
    if (leagueModalEl) leagueModalEl.classList.add('hidden');
  }

  function claimLeagueReward() {
    ensureLeagueWeek();
    const pr = progress.league.pendingReward;
    if (!pr) return;
    progress.coins = Math.min(999999, (progress.coins || 0) + (pr.coins || 0));
    if (pr.hammer) progress.tools.hammer = Math.min(9, (progress.tools.hammer || 0) + pr.hammer);
    if (pr.shuffle) progress.tools.shuffle = Math.min(9, (progress.tools.shuffle || 0) + pr.shuffle);
    progress.league.pendingReward = null;
    saveProgress();

    playRoyalTrumpet();
    playGoldCoinDrop();
    haptic([20, 30, 42], 'success');
    syncLobbyCoinsUI();
    syncCalendarAndLeagueBadges();
    renderToolbelt();
    renderLeagueModal();
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();
    showToast(`LİG ÖDÜLÜ ALINDI! +${pr.coins} ALTIN!`);
  }

  // ---- INTERACTIVE FIRST-3-LEVELS GUIDED HAND-POINTER ONBOARDING COACH ----
  let activeCoachMode = null;

  function hideCoachGuide() {
    activeCoachMode = null;
    if (coachLayerEl) coachLayerEl.classList.add('hidden');
  }

  function dismissCoach(stepKey) {
    if (!progress.onboarding) progress.onboarding = { swipe: false, booster: false, scepter: false };
    if (!progress.onboarding[stepKey]) {
      progress.onboarding[stepKey] = true;
      saveProgress();
    }
    if (activeCoachMode === stepKey) hideCoachGuide();
  }

  function findBestCoachSwipeDir() {
    const dirs = ['right', 'left', 'down', 'up'];
    let bestDir = 'right';
    let bestScore = -1;
    for (let d = 0; d < dirs.length; d++) {
      const dir = dirs[d];
      let score = 0;
      for (let lineIdx = 0; lineIdx < SIZE; lineIdx++) {
        const line = [];
        for (let i = 0; i < SIZE; i++) {
          const r = dir === 'left' || dir === 'right' ? lineIdx : (dir === 'up' ? i : SIZE - 1 - i);
          const c = dir === 'left' ? i : dir === 'right' ? SIZE - 1 - i : lineIdx;
          line.push(grid[r][c]);
        }
        const mob = [];
        for (let i = 0; i < SIZE; i++) {
          const t = line[i];
          if (isTileAnchored(t)) {
            if (mob.length >= 2) {
              for (let k = 0; k < mob.length - 1; k++) {
                if (mob[k].kind === 'gem' && mob[k + 1].kind === 'gem' && mob[k].color === mob[k + 1].color) score += 3;
              }
            }
            mob.length = 0;
          } else if (t) {
            mob.push(t);
          }
        }
        for (let k = 0; k < mob.length - 1; k++) {
          if (mob[k].kind === 'gem' && mob[k + 1].kind === 'gem' && mob[k].color === mob[k + 1].color) score += 3;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestDir = dir;
      }
    }
    return bestDir;
  }

  function updateCoachGuide() {
    if (!coachLayerEl || !coachHandEl || !sceneEl) return;
    if (
      levelStatus !== 'playing' || isDailyMode || isEndlessMode || duelTarget ||
      isBoardObscured() ||
      (overlayEl && !overlayEl.classList.contains('hidden')) ||
      (tutorialOverlayEl && !tutorialOverlayEl.classList.contains('hidden')) ||
      (preLevelOverlayEl && !preLevelOverlayEl.classList.contains('hidden'))
    ) {
      hideCoachGuide();
      return;
    }

    if (!progress.onboarding) progress.onboarding = { swipe: false, booster: false, scepter: false };
    const sr = stageWrap.getBoundingClientRect();
    const wr = sceneEl.getBoundingClientRect();
    if (sr.width < 40 || wr.width < 40) return;

    // Step 1 (Level 1): Interactive Directional Hand Swipe directly on the 3D Board!
    if (levelDef.id === 1 && !progress.onboarding.swipe && movesUsed === 0) {
      const dir = findBestCoachSwipeDir();
      const cx = (sr.left - wr.left) + sr.width * 0.50;
      const cy = (sr.top - wr.top) + sr.height * 0.46;
      const dist = 76;
      const dx = dir === 'right' ? dist : dir === 'left' ? -dist : 0;
      const dy = dir === 'down' ? dist : dir === 'up' ? -dist : 0;
      const startX = cx - dx * 0.52;
      const startY = cy - dy * 0.52;
      const angleDeg = dir === 'right' ? 0 : dir === 'left' ? 180 : dir === 'down' ? 90 : -90;

      activeCoachMode = 'swipe';
      coachBannerEl.textContent = dir === 'right' ? 'Sağa kaydır, aynı renkleri çarpıştır!'
        : dir === 'left' ? 'Sola kaydır, aynı renkleri çarpıştır!'
        : dir === 'down' ? 'Aşağı kaydır, aynı renkleri çarpıştır!'
        : 'Yukarı kaydır, aynı renkleri çarpıştır!';
      coachBannerEl.style.top = `${Math.max(106, (sr.top - wr.top) - 18)}px`;
      coachPulseEl.classList.add('hidden');
      coachSwipeTrackEl.classList.remove('hidden');
      coachSwipeTrackEl.style.left = `${startX}px`;
      coachSwipeTrackEl.style.top = `${startY}px`;
      coachSwipeTrackEl.style.transform = `translateY(-50%) rotate(${angleDeg}deg)`;
      coachHandEl.className = 'coach-hand mode-swipe';
      coachHandEl.style.left = `${startX - 14}px`;
      coachHandEl.style.top = `${startY - 6}px`;
      coachHandEl.style.setProperty('--swipe-dx', `${dx}px`);
      coachHandEl.style.setProperty('--swipe-dy', `${dy}px`);
      coachLayerEl.classList.remove('hidden');
      return;
    }

    // Step 2 (Levels 1-4): First Booster Spotlight + Tapping Finger right on the 3D Booster!
    if (levelDef.id <= 4 && !progress.onboarding.booster) {
      let bPos = null;
      for (let r = 0; r < SIZE && !bPos; r++) {
        for (let c = 0; c < SIZE && !bPos; c++) {
          if (isBooster(grid[r][c])) bPos = { r, c };
        }
      }
      if (bPos) {
        const wPt = cellXZ(bPos.r, bPos.c);
        const scr = renderer.projectWorldPoint(wPt.x, HALF_S, wPt.z);
        if (scr) {
          const tx = (sr.left - wr.left) + scr.x;
          const ty = (sr.top - wr.top) + scr.y;
          activeCoachMode = 'booster';
          coachBannerEl.textContent = 'Güçlendiriciye dokun ve patlat!';
          coachBannerEl.style.top = `${Math.max(106, (sr.top - wr.top) - 18)}px`;
          coachSwipeTrackEl.classList.add('hidden');
          coachPulseEl.classList.remove('hidden');
          coachPulseEl.style.left = `${tx}px`;
          coachPulseEl.style.top = `${ty}px`;
          coachHandEl.className = 'coach-hand mode-tap';
          coachHandEl.style.left = `${tx - 12}px`;
          coachHandEl.style.top = `${ty + 2}px`;
          coachLayerEl.classList.remove('hidden');
          return;
        }
      }
    }

    // Step 3 (Levels 1-6): First Royal Fox Scepter Ready Spotlight directly on #scepterOrbBtn!
    if (levelDef.id <= 6 && !progress.onboarding.scepter && kingReady && scepterOrbBtn) {
      const br = scepterOrbBtn.getBoundingClientRect();
      if (br.width > 10) {
        const tx = (br.left + br.width * 0.5) - wr.left;
        const ty = (br.top + br.height * 0.5) - wr.top;
        activeCoachMode = 'scepter';
        coachBannerEl.textContent = 'Altın Asa doldu — dokun ve ateşle!';
        coachBannerEl.style.top = `${Math.max(106, ty - 92)}px`;
        coachSwipeTrackEl.classList.add('hidden');
        coachPulseEl.classList.remove('hidden');
        coachPulseEl.style.left = `${tx}px`;
        coachPulseEl.style.top = `${ty}px`;
        coachHandEl.className = 'coach-hand mode-tap';
        coachHandEl.style.left = `${tx - 12}px`;
        coachHandEl.style.top = `${ty + 4}px`;
        coachLayerEl.classList.remove('hidden');
        return;
      }
    }

    hideCoachGuide();
  }

  // ---- Animation Loop & Draw Queue Assembly ----
  function easeRoll(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function hasLiveAnimatedTile() {
    if (levelDef && ((levelDef.portals && levelDef.portals.length) || (levelDef.goldTiles && levelDef.goldTiles.length))) return true;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const t = grid[r][c];
        if (t && (isBooster(t) || (t.kind === 'chest' && t.hp === 1) || t.kind === 'vine' || t.kind === 'relic' || t.chameleon || t.countdown > 0)) return true;
      }
    }
    return false;
  }

  // Reusable per-frame pools (zero Set/Array churn inside 60fps renderNow!)
  const _animatedIds = new Set();
  const _drawQueue = [];
  const _ovPortals = [];
  const _ovGoldTiles = [];
  const _ovRelicExits = [];
  const _ovRelicBadges = [];
  const _ovCountdowns = [];
  const _ovBombFuses = [];
  const _ovElectricCubes = [];
  const _ovJokerGems = [];
  const _vfxOverlays = {
    portals: _ovPortals,
    goldTiles: _ovGoldTiles,
    relicExits: _ovRelicExits,
    relicBadges: _ovRelicBadges,
    countdowns: _ovCountdowns,
    bombFuses: _ovBombFuses,
    electricCubes: _ovElectricCubes,
    jokerGems: _ovJokerGems,
    blastPreview: null
  };

  function buildDrawQueue(now = performance.now()) {
    _animatedIds.clear();
    _drawQueue.length = 0;

    for (let i = 0; i < rollAnims.length; i++) {
      const a = rollAnims[i];
      if (!a.isGhost) _animatedIds.add(a.tile.id);
      _drawQueue.push(a.pose);
    }

    for (let i = 0; i < pendingClears.length; i++) {
      const c = pendingClears[i];
      if (c.anchorStatic) {
        const p = cellXZ(c.row, c.col);
        // 65ms Pixar anticipation swell right before the merge shatter!
        const rem = c.at - now;
        let sc = 1.0;
        let fl = 0.0;
        if (rem < 65) {
          const uAnt = Math.max(0, Math.min(1, (65 - rem) / 65));
          sc = 1.0 + uAnt * uAnt * 0.16;
          fl = uAnt * 0.28;
        }
        _drawQueue.push({
          x: p.x, y: HALF_S * sc, z: p.z, rx: 0, ry: 0, rz: 0, sx: sc, sy: sc, sz: sc,
          kind: 'gem', color: c.color, rgb: c.rgb, shell: 0, flash: fl
        });
      }
    }

    for (let i = 0; i < vanishAnims.length; i++) _drawQueue.push(vanishAnims[i].pose);

    for (let i = 0; i < spawnAnims.length; i++) {
      const a = spawnAnims[i];
      _animatedIds.add(a.tile.id);
      if (a.started) _drawQueue.push(a.pose);
    }

    for (let i = 0; i < hopAnims.length; i++) {
      const a = hopAnims[i];
      _animatedIds.add(a.tile.id);
      if (a.started) _drawQueue.push(a.pose);
    }

    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const tile = grid[r][c];
        if (!tile || tile.kind === 'hole' || _animatedIds.has(tile.id)) continue;
        const pose = makeStaticPose(r, c, tile);
        if (squashAnims.length) {
          for (let k = 0; k < squashAnims.length; k++) {
            const sq = squashAnims[k];
            if (sq.tile.id === tile.id) {
              const u = Math.max(0, Math.min(1, (now - sq.start) / sq.duration));
              const env = Math.sin(u * Math.PI) * (1 - u * 0.35);
              const amp = (sq.steps >= 2 ? 0.145 : 0.095) * env;
              const isHoriz = sq.dir === 'left' || sq.dir === 'right';
              const sComp = 1 - amp * 0.92;
              const sBulge = 1 + amp * 0.68;
              const sVert = 1 - amp * 0.56;
              pose.sx *= isHoriz ? sComp : sBulge;
              pose.sz *= isHoriz ? sBulge : sComp;
              pose.sy *= sVert;
              pose.y = HALF_S * pose.sy;
              break;
            }
          }
        }
        _drawQueue.push(pose);
      }
    }

    // Attach RGB cleanly to every pose
    for (let i = 0; i < _drawQueue.length; i++) {
      const item = _drawQueue[i];
      if (!item.rgb) item.rgb = item.color ? getColorDef(item.color).rgb : [0.95, 0.78, 0.30];
    }
    return _drawQueue;
  }

  function renderNow(now = performance.now()) {
    const drawQueue = buildDrawQueue(now);
    const tSec = now * 0.001;
    let camZoom = 1.0;
    let camLift = 0.0;
    if (camIntroStart > 0) {
      const uIntro = (now - camIntroStart) / CAM_INTRO_DUR;
      if (uIntro < 1) {
        const easeInv = Math.pow(1 - Math.max(0, uIntro), 3);
        camZoom += 0.13 * easeInv;
        camLift += 0.66 * easeInv;
      } else {
        camIntroStart = 0;
      }
    }
    camZoom -= camPunchPos;
    renderer.render({
      world: getEffectiveRenderWorld(tSec),
      tiltX, tiltZ, shakeX, shakeY, camZoom, camLift,
      timeSec: tSec,
      cellXZ,
      holes: levelDef ? levelDef.holes : null,
      goldTiles: levelDef ? levelDef.goldTiles : null,
      drawQueue,
      shardAnims,
      ringAnims,
      beamAnims
    });

    _ovPortals.length = 0;
    if (levelDef && levelDef.portals) {
      for (let i = 0; i < levelDef.portals.length; i++) {
        const pr = levelDef.portals[i][0], pc = levelDef.portals[i][1];
        const p = cellXZ(pr, pc);
        _ovPortals.push({ x: p.x, z: p.z, occupied: Boolean(grid[pr] && grid[pr][pc]) });
      }
    }
    _ovGoldTiles.length = 0;
    if (levelDef && levelDef.goldTiles) {
      for (let i = 0; i < levelDef.goldTiles.length; i++) {
        const gr = levelDef.goldTiles[i][0], gc = levelDef.goldTiles[i][1];
        if (isHole(gr, gc)) continue;
        const p = cellXZ(gr, gc);
        _ovGoldTiles.push({ x: p.x, z: p.z, occupied: Boolean(grid[gr] && grid[gr][gc]) });
      }
    }
    let hasRelic = false;
    _ovRelicBadges.length = 0;
    _ovCountdowns.length = 0;
    _ovBombFuses.length = 0;
    _ovElectricCubes.length = 0;
    _ovJokerGems.length = 0;
    for (let i = 0; i < drawQueue.length; i++) {
      const it = drawQueue[i];
      if (it.kind === 'relic') {
        hasRelic = true;
        _ovRelicBadges.push({ x: it.x, y: it.y, z: it.z });
      }
      if (it.countdown > 0) _ovCountdowns.push({ x: it.x, y: it.y, z: it.z, num: it.countdown });
      if (it.kind === 'joker') {
        _ovJokerGems.push({ x: it.x, y: it.y, z: it.z, sc: Math.min(it.sx || 1, it.sy || 1), seed: i * 3.11 });
      }
      if (it.kind === 'beam_h' || it.kind === 'beam_v') {
        _ovElectricCubes.push({
          x: it.x, y: it.y, z: it.z,
          axis: it.kind === 'beam_h' ? 'h' : 'v',
          sc: Math.min(it.sx || 1, it.sy || 1),
          seed: i * 2.17
        });
      }
      if (it.kind === 'bomb') {
        const sxp = 0.515 * (it.sx || 1), syp = 0.435 * (it.sy || 1), szp = -0.245 * (it.sz || 1);
        const cx = Math.cos(it.rx || 0), sxr = Math.sin(it.rx || 0);
        const cy = Math.cos(it.ry || 0), syr = Math.sin(it.ry || 0);
        const cz = Math.cos(it.rz || 0), szr = Math.sin(it.rz || 0);
        const r00 = cz * cy,  r01 = -szr, r02 = cz * syr;
        const r10 = szr * cy, r11 = cz,   r12 = szr * syr;
        const r20 = -syr,     r21 = 0,    r22 = cy;
        _ovBombFuses.push({
          x: it.x + r00 * sxp + r01 * syp + r02 * szp,
          y: it.y + (cx * r10 - sxr * r20) * sxp + (cx * r11 - sxr * r21) * syp + (cx * r12 - sxr * r22) * szp,
          z: it.z + (sxr * r10 + cx * r20) * sxp + (sxr * r11 + cx * r21) * syp + (sxr * r12 + cx * r22) * szp,
          sc: Math.min(it.sx || 1, it.sy || 1),
          seed: i * 1.73
        });
      }
    }
    if (!hasRelic && levelDef && levelDef.objectives) {
      for (let i = 0; i < levelDef.objectives.length; i++) {
        if (levelDef.objectives[i].type === 'relic' && (objProgress[i] || 0) < levelDef.objectives[i].count) {
          hasRelic = true;
          break;
        }
      }
    }
    _ovRelicExits.length = 0;
    if (hasRelic) {
      for (let c = 0; c < SIZE; c++) _ovRelicExits.push(cellXZ(SIZE - 1, c));
    }
    _vfxOverlays.blastPreview = computeBlastPreview(previewBooster);
    vfx.updateAndRender(now, _vfxOverlays);
  }

  function ensureLoop() {
    if (rafId !== null) return;
    if (isBoardObscured() && !rollAnims.length && !pendingClears.length && !delayedActions.length) return;
    lastFrameTs = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (isBoardObscured() && !rollAnims.length && !pendingClears.length && !delayedActions.length) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) / 1000));
    lastFrameTs = now;

    // 0) 45ms Micro Hit-Stop (punchy impact freeze-frame on big combos & power blasts!)
    if (hitStopRemain > 0) {
      const step = Math.min(dt, hitStopRemain);
      hitStopRemain = Math.max(0, hitStopRemain - step);
      const shiftMs = step * 1000;
      for (let i = 0; i < rollAnims.length; i++) rollAnims[i].start += shiftMs;
      for (let i = 0; i < squashAnims.length; i++) squashAnims[i].start += shiftMs;
      for (let i = 0; i < vanishAnims.length; i++) vanishAnims[i].start += shiftMs;
      for (let i = 0; i < spawnAnims.length; i++) spawnAnims[i].start += shiftMs;
      for (let i = 0; i < hopAnims.length; i++) hopAnims[i].start += shiftMs;
      for (let i = 0; i < shardAnims.length; i++) shardAnims[i].start += shiftMs;
      for (let i = 0; i < ringAnims.length; i++) ringAnims[i].start += shiftMs;
      for (let i = 0; i < beamAnims.length; i++) beamAnims[i].start += shiftMs;
      for (let i = 0; i < pendingClears.length; i++) pendingClears[i].at += shiftMs;
      for (let i = 0; i < delayedActions.length; i++) delayedActions[i].at += shiftMs;
      if (shakeAmp > 0.002) {
        shakeX = (Math.random() - 0.5) * 2 * shakeAmp;
        shakeY = (Math.random() - 0.5) * 2 * shakeAmp;
      }
      renderNow(now);
      rafId = requestAnimationFrame(tick);
      return;
    }

    // 1) Delayed Actions
    if (delayedActions.length) {
      const ready = [];
      for (let i = delayedActions.length - 1; i >= 0; i--) {
        if (now >= delayedActions[i].at) {
          ready.unshift(delayedActions[i]);
          delayedActions.splice(i, 1);
        }
      }
      ready.forEach((a) => a.fn());
    }

    // 2) Smooth Camera Tilt, Screen Shake & Dynamic Zoom-Punch Spring
    tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 13);
    tiltZ += (targetTiltZ - tiltZ) * Math.min(1, dt * 13);
    if (Math.abs(camPunchPos) > 0.0004 || Math.abs(camPunchVel) > 0.002) {
      const springAcc = -160 * camPunchPos - 15.5 * camPunchVel;
      camPunchVel += springAcc * dt;
      camPunchPos = Math.max(-0.025, Math.min(0.11, camPunchPos + camPunchVel * dt));
    } else {
      camPunchPos = 0; camPunchVel = 0;
    }
    if (shakeAmp > 0.002) {
      shakeX = (Math.random() - 0.5) * 2 * shakeAmp;
      shakeY = (Math.random() - 0.5) * 2 * shakeAmp;
      shakeAmp *= Math.pow(0.002, dt);
    } else {
      shakeAmp = 0; shakeX = 0; shakeY = 0;
    }

    // 3) End-Over-End Tumbling Animations + Elastic Squash-Stretch & Landing Dust on Impact!
    for (let i = rollAnims.length - 1; i >= 0; i--) {
      const a = rollAnims[i];
      const u = Math.max(0, Math.min(1, (now - a.start) / a.duration));
      const prog = easeRoll(u) * a.steps;
      const stepIdx = Math.min(a.steps - 1, Math.floor(prog));
      const frac = prog - stepIdx;
      const theta = frac * (Math.PI / 2);

      const dr = a.dir === 'down' ? 1 : a.dir === 'up' ? -1 : 0;
      const dc = a.dir === 'right' ? 1 : a.dir === 'left' ? -1 : 0;
      const cellCenter = cellXZ(a.fromR + dr * stepIdx, a.fromC + dc * stepIdx);
      const halfSpan = PITCH / 2;
      const sinT = Math.sin(theta), cosT = Math.cos(theta);
      const horiz = halfSpan - halfSpan * cosT + HALF_S * sinT;
      const y = halfSpan * sinT + HALF_S * cosT;
      const totalAngle = stepIdx * (Math.PI / 2) + theta;

      let x = cellCenter.x, z = cellCenter.z, rx = 0, rz = 0;
      if (a.dir === 'right') { x += horiz; rz = -totalAngle; }
      else if (a.dir === 'left') { x -= horiz; rz = totalAngle; }
      else if (a.dir === 'down') { z += horiz; rx = totalAngle; }
      else { z -= horiz; rx = -totalAngle; }

      a.pose = {
        x, y, z, rx, ry: 0, rz, sx: 1, sy: 1, sz: 1,
        kind: a.tile.kind, color: a.tile.color, shell: a.tile.shell || 0,
        chained: Boolean(a.tile.chained), chameleon: Boolean(a.tile.chameleon), countdown: a.tile.countdown || 0,
        flash: 0
      };
      if (u >= 1) {
        rollAnims.splice(i, 1);
        if (!a.isGhost) {
          const toR = a.fromR + dr * a.steps;
          const toC = a.fromC + dc * a.steps;
          if (grid[toR] && grid[toR][toC] && grid[toR][toC].id === a.tile.id) {
            squashAnims.push({
              tile: a.tile, row: toR, col: toC, dir: a.dir, steps: a.steps,
              start: now, duration: 120
            });
            if (squashAnims.length <= 5 && vfx.spawnLandingDust) {
              const lp = cellXZ(toR, toC);
              vfx.spawnLandingDust(lp.x, lp.z, worldDef.id, a.steps);
            }
          }
        }
      }
    }

    for (let i = squashAnims.length - 1; i >= 0; i--) {
      if (now - squashAnims[i].start >= squashAnims[i].duration) squashAnims.splice(i, 1);
    }

    // 4) Pending Clears
    for (let i = pendingClears.length - 1; i >= 0; i--) {
      if (now >= pendingClears[i].at) {
        const pc = pendingClears.splice(i, 1)[0];
        if (pc.onResolve) pc.onResolve();
      }
    }

    // 5) Vanish Anims (Crisp 1.26x Elastic Anticipation Pop Before Crystal Shatter!)
    for (let i = vanishAnims.length - 1; i >= 0; i--) {
      const a = vanishAnims[i];
      const u = Math.max(0, Math.min(1, (now - a.start) / a.duration));
      const sc = u < 0.28 ? 1 + (u / 0.28) * 0.26 : 1.26 * (1 - (u - 0.28) / 0.72);
      const p = cellXZ(a.row, a.col);
      a.pose = {
        x: p.x, y: HALF_S * Math.max(0.05, sc) + u * 0.24, z: p.z,
        rx: u * 0.5, ry: u * 1.1, rz: 0,
        sx: Math.max(0.01, sc), sy: Math.max(0.01, sc), sz: Math.max(0.01, sc),
        kind: 'gem', color: a.color, rgb: a.rgb, shell: 0, flash: Math.min(1, 0.35 + u * 0.65)
      };
      if (u >= 1) vanishAnims.splice(i, 1);
    }

    // 6) Spawn Drop Anims
    for (let i = spawnAnims.length - 1; i >= 0; i--) {
      const a = spawnAnims[i];
      if (now < a.start) continue;
      a.started = true;
      const u = Math.max(0, Math.min(1, (now - a.start) / a.duration));
      const p = cellXZ(a.row, a.col);
      let y = HALF_S, sx = 1, sy = 1, sz = 1;
      if (u < 0.62) {
        const k = u / 0.62;
        y = HALF_S + 1.42 * (1 - k * k);
        const s = 0.35 + 0.65 * Math.min(1, k * 1.3);
        sx = s; sy = s * 1.07; sz = s;
      } else {
        const k = (u - 0.62) / 0.38;
        const sq = Math.sin(k * Math.PI) * 0.14;
        sx = 1 + sq; sz = 1 + sq; sy = 1 - sq * 1.15;
        y = HALF_S * sy;
      }
      a.pose = {
        x: p.x, y, z: p.z, rx: 0, ry: 0, rz: 0, sx, sy, sz,
        kind: a.tile.kind, color: a.tile.color, shell: a.tile.shell || 0, flash: Math.max(0, (1 - u * 2.2) * 0.25)
      };
      if (u >= 1) spawnAnims.splice(i, 1);
    }

    // 7) Hop / Spawn-In Pop Anims
    for (let i = hopAnims.length - 1; i >= 0; i--) {
      const a = hopAnims[i];
      if (now < a.start) continue;
      a.started = true;
      const u = Math.max(0, Math.min(1, (now - a.start) / a.duration));
      const p = cellXZ(a.row, a.col);
      const baseSx = a.tile.kind === 'pillar' ? 0.88 : 1;
      const baseSy = a.tile.kind === 'pillar' ? 1.24 : 1;
      const bounce = Math.sin(u * Math.PI) * 0.24;
      const pop = u < 0.45 ? 0.55 + (u / 0.45) * 0.57 : 1.12 - ((u - 0.45) / 0.55) * 0.12;
      a.pose = {
        x: p.x, y: HALF_S * baseSy + bounce, z: p.z,
        rx: 0, ry: 0, rz: 0,
        sx: baseSx * pop, sy: baseSy * pop, sz: baseSx * pop,
        kind: a.tile.kind, color: a.tile.color, shell: a.tile.shell || a.tile.hp || 0,
        chained: Boolean(a.tile.chained), chameleon: Boolean(a.tile.chameleon), countdown: a.tile.countdown || 0,
        flash: Math.max(0, (1 - u * 2) * 0.35)
      };
      if (u >= 1) hopAnims.splice(i, 1);
    }

    // 8) 3D Shards, Rings & Laser Beams
    for (let i = shardAnims.length - 1; i >= 0; i--) {
      const sp = shardAnims[i];
      const u = (now - sp.start) / sp.duration;
      if (u >= 1) { shardAnims.splice(i, 1); continue; }
      sp.vy -= 13.5 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.z += sp.vz * dt;
      if (sp.y < sp.sc * 0.5) { sp.y = sp.sc * 0.5; sp.vy = Math.abs(sp.vy) * 0.35; sp.vx *= 0.72; sp.vz *= 0.72; }
      sp.rx += sp.vrx * dt; sp.ry += sp.vry * dt; sp.rz += sp.vrz * dt;
      if (u > 0.58) sp.sc *= Math.max(0, 1 - dt * 5.2);
    }

    for (let i = ringAnims.length - 1; i >= 0; i--) {
      const rg = ringAnims[i];
      const u = (now - rg.start) / rg.duration;
      if (u >= 1) { ringAnims.splice(i, 1); continue; }
      rg.scale = 0.55 + (rg.maxScale - 0.55) * (1 - Math.pow(1 - u, 2));
      rg.alpha = 0.92 * (1 - u);
    }

    for (let i = beamAnims.length - 1; i >= 0; i--) {
      const bm = beamAnims[i];
      const u = (now - bm.start) / bm.duration;
      if (u >= 1) { beamAnims.splice(i, 1); continue; }
      bm.thickness = 0.85 * (1 - u * 0.65);
      bm.alpha = 1 - u * u;
    }

    // 9) Post-Move Win / Board-Lock Check (Rescue via Royal Toolbelt if tools available!)
    const settled = !rollAnims.length && !pendingClears.length && !vanishAnims.length && !spawnAnims.length && !delayedActions.length;
    if (pendingPostMoveCheck && settled) {
      pendingPostMoveCheck = false;
      if (levelStatus === 'playing') {
        if (allObjectivesMet()) {
          handleLevelWin();
        } else if (!hasAnyValidAction()) {
          const tools = getActiveTools();
          if (tools.hammer > 0 || tools.shuffle > 0) {
            if (!boardLockHintShown) {
              boardLockHintShown = true;
              showToast('TAHTA SIKIŞTI! ÇEKİÇ VEYA KARIŞTIRICI KULLAN!');
              triggerKingReaction('panic', 'Tahta kilitlendi! Çekiç veya Karıştırıcıyla kurtul!', 2200, 0);
            }
          } else {
            handleLevelLoss('locked');
          }
        } else {
          syncKingBoardMood(false);
        }
      }
    }

    // Drain Mobile Input Buffer & Queued Golden Scepter Cast immediately once animations settle!
    const coreBusy = rollAnims.length > 0 || pendingClears.length > 0 || delayedActions.length > 0;
    if (!coreBusy && !vanishAnims.length && queuedScepterCast && kingReady && levelStatus === 'playing' && tutorialOverlayEl.classList.contains('hidden')) {
      queuedScepterCast = false;
      castKingScepter();
    } else if (!coreBusy && queuedMoveDir && levelStatus === 'playing' && tutorialOverlayEl.classList.contains('hidden')) {
      const age = now - queuedMoveAt;
      const nextDir = queuedMoveDir;
      queuedMoveDir = null;
      queuedMoveAt = 0;
      if (age <= 580) {
        move(nextDir);
      }
    }

    renderNow(now);

    const active = !isBoardObscured() && (
      !settled || squashAnims.length || hopAnims.length || shardAnims.length || ringAnims.length || beamAnims.length
      || vfx.hasActive()
      || Boolean(previewBooster)
      || hitStopRemain > 0
      || camIntroStart > 0
      || Math.abs(camPunchPos) > 0.0004
      || Math.abs(camPunchVel) > 0.002
      || shakeAmp > 0.002
      || Math.abs(tiltX - targetTiltX) > 0.001
      || Math.abs(tiltZ - targetTiltZ) > 0.001
      || (!document.hidden && hasLiveAnimatedTile())
    );

    if (active || !settled) rafId = requestAnimationFrame(tick);
    else rafId = null;
  }

  // ---- Collapsible Royal Menu Drawer ----
  function setRoyalMenuOpen(open) {
    royalMenuPanel.classList.toggle('hidden', !open);
    menuToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function closeRoyalMenu() {
    setRoyalMenuOpen(false);
  }

  menuToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = royalMenuPanel.classList.contains('hidden');
    setRoyalMenuOpen(isHidden);
  });

  menuCloseBtn.addEventListener('click', () => closeRoyalMenu());

  document.addEventListener('pointerdown', (e) => {
    if (royalMenuPanel.classList.contains('hidden')) return;
    if (e.target.closest('#royalMenuPanel') || e.target.closest('#menuToggleBtn')) return;
    closeRoyalMenu();
  });

  // ---- Input Controls (Keyboard, Pointer Swipe + Tap-on-Booster, King Scepter Tap) ----
  window.addEventListener('keydown', (e) => {
    if (calendarModalEl && !calendarModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeCalendarModal();
      return;
    }
    if (leagueModalEl && !leagueModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLeagueModal();
      return;
    }
    if (throneHallModalEl && !throneHallModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeThroneHallModal();
      return;
    }
    if (wardrobeModalEl && !wardrobeModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeWardrobeModal();
      return;
    }
    if (questsModalEl && !questsModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') closeQuestsModal();
      return;
    }
    if (!tutorialOverlayEl.classList.contains('hidden')) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismissTutorial();
      }
      return;
    }
    if (!mapModalEl.classList.contains('hidden')) {
      if (e.key === 'Escape') {
        if (bookWorldPickerEl && !bookWorldPickerEl.classList.contains('hidden')) {
          bookWorldPickerEl.classList.add('hidden');
          if (dockWorldsBtn) dockWorldsBtn.classList.remove('dock-active');
        } else {
          mapModalEl.classList.add('hidden');
          syncActiveLoops();
        }
      } else if (activeAtlasTab === 'map' && e.key === 'ArrowLeft') {
        e.preventDefault();
        renderBookPage(bookCurrentPage - 1);
      } else if (activeAtlasTab === 'map' && e.key === 'ArrowRight') {
        e.preventDefault();
        renderBookPage(bookCurrentPage + 1);
      }
      return;
    }
    if (e.key === 'h' || e.key === 'H') {
      e.preventDefault();
      closeRoyalMenu();
      openMapModal('map');
      return;
    }
    if (e.key === 'Escape' && hammerMode) {
      setHammerMode(false);
      return;
    }
    if (e.key === 'Escape' && !royalMenuPanel.classList.contains('hidden')) {
      closeRoyalMenu();
      return;
    }
    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      setRoyalMenuOpen(royalMenuPanel.classList.contains('hidden'));
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undoMove(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const keyMap = {
      ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
      a: 'left', d: 'right', w: 'up', s: 'down', A: 'left', D: 'right', W: 'up', S: 'down'
    };
    if (keyMap[e.key]) { e.preventDefault(); move(keyMap[e.key]); }
    else if (e.key === 'z' || e.key === 'Z') { e.preventDefault(); undoMove(); }
    else if (e.key === ' ' && kingReady) { e.preventDefault(); castKingScepter(); }
  });

  let swipeStart = null;
  stageWrap.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    if (!overlayEl.classList.contains('hidden') || !tutorialOverlayEl.classList.contains('hidden')) return;
    stageWrap.focus({ preventScroll: true });
    swipeStart = { x: e.clientX, y: e.clientY, id: e.pointerId };
    if (levelStatus === 'playing' && !hammerMode) {
      const cell = renderer.pickCellAtClientPos(e.clientX, e.clientY, cellXZ);
      if (cell && grid[cell.r] && isBooster(grid[cell.r][cell.c])) {
        previewBooster = { r: cell.r, c: cell.c, kind: grid[cell.r][cell.c].kind };
        ensureLoop();
      }
    }
    try { stageWrap.setPointerCapture(e.pointerId); } catch (_) {}
  });

  stageWrap.addEventListener('pointermove', (e) => {
    if (!swipeStart) {
      // Desktop hover live 3D booster blast-zone preview!
      if (e.pointerType === 'mouse' && levelStatus === 'playing' && !hammerMode && overlayEl.classList.contains('hidden') && tutorialOverlayEl.classList.contains('hidden')) {
        const cell = renderer.pickCellAtClientPos(e.clientX, e.clientY, cellXZ);
        if (cell && grid[cell.r] && isBooster(grid[cell.r][cell.c])) {
          const t = grid[cell.r][cell.c];
          if (!previewBooster || previewBooster.r !== cell.r || previewBooster.c !== cell.c || previewBooster.kind !== t.kind) {
            previewBooster = { r: cell.r, c: cell.c, kind: t.kind };
            ensureLoop();
          }
        } else if (previewBooster) {
          previewBooster = null;
          renderNow();
        }
      }
      return;
    }
    if (swipeStart.id !== e.pointerId) return;
    const dx = e.clientX - swipeStart.x;
    const dy = e.clientY - swipeStart.y;
    if (previewBooster && Math.max(Math.abs(dx), Math.abs(dy)) > 14) {
      previewBooster = null;
    }
    targetTiltZ = Math.max(-0.085, Math.min(0.085, -dx * 0.0014));
    targetTiltX = Math.max(-0.070, Math.min(0.070, dy * 0.0012));
    setKingLook(dx * 0.05, dy * 0.04, Math.max(-6, Math.min(6, dx * 0.08)));
    ensureLoop();
  });

  stageWrap.addEventListener('pointerleave', () => {
    if (!swipeStart && previewBooster) {
      previewBooster = null;
      renderNow();
    }
  });

  function endSwipe(e, cancelled) {
    if (!swipeStart || (e && swipeStart.id !== e.pointerId)) return;
    const dx = e ? e.clientX - swipeStart.x : 0;
    const dy = e ? e.clientY - swipeStart.y : 0;
    const endX = e ? e.clientX : swipeStart.x;
    const endY = e ? e.clientY : swipeStart.y;
    swipeStart = null;
    previewBooster = null;
    targetTiltX = 0;
    targetTiltZ = 0;
    ensureLoop();
    if (cancelled) { setKingLook(0, 0, 0); return; }

    const absX = Math.abs(dx), absY = Math.abs(dy);
    if (Math.max(absX, absY) < 18) {
      setKingLook(0, 0, 0);
      handleBoardTap(endX, endY);
      return;
    }
    if (absX > absY) move(dx > 0 ? 'right' : 'left');
    else move(dy > 0 ? 'down' : 'up');
  }

  stageWrap.addEventListener('pointerup', (e) => endSwipe(e, false));
  stageWrap.addEventListener('pointercancel', (e) => endSwipe(e, true));

  // Toolbar & Illuminated Royal Spellbook Listeners
  mapBtn.addEventListener('click', () => { closeRoyalMenu(); openMapModal('map'); });
  if (hudBookBtn) hudBookBtn.addEventListener('click', () => { closeRoyalMenu(); openMapModal('map'); });
  menuPalaceBtn.addEventListener('click', () => { closeRoyalMenu(); openMapModal('palace'); });
  atlasTabMapBtn.addEventListener('click', () => setAtlasTab('map'));
  atlasTabPalaceBtn.addEventListener('click', () => setAtlasTab(activeAtlasTab === 'palace' ? 'map' : 'palace'));
  if (dockPalaceBtn) dockPalaceBtn.addEventListener('click', () => setAtlasTab(activeAtlasTab === 'palace' ? 'map' : 'palace'));
  if (bookPowerBannerBtn) bookPowerBannerBtn.addEventListener('click', () => toggleWorldPicker());
  if (dockWorldsBtn) dockWorldsBtn.addEventListener('click', () => toggleWorldPicker());
  if (bookPrevBtn) bookPrevBtn.addEventListener('click', () => renderBookPage(bookCurrentPage - 1));
  if (bookNextBtn) bookNextBtn.addEventListener('click', () => renderBookPage(bookCurrentPage + 1));
  if (bookPagePillEl && bookSliderPopEl) {
    bookPagePillEl.addEventListener('click', () => {
      bookSliderPopEl.classList.toggle('hidden');
    });
  }
  if (bookPageRangeEl) {
    bookPageRangeEl.addEventListener('input', () => {
      const targetPg = Math.max(0, Math.min(BOOK_TOTAL_PAGES - 1, (parseInt(bookPageRangeEl.value, 10) || 1) - 1));
      renderBookPage(targetPg);
    });
  }
  if (hudUndoBtn) {
    hudUndoBtn.addEventListener('click', () => {
      undoMove();
      stageWrap.focus({ preventScroll: true });
    });
  }
  if (menuLobbyBtn) {
    menuLobbyBtn.addEventListener('click', () => showHomeLobby());
  }
  if (menuQuestsBtn) {
    menuQuestsBtn.addEventListener('click', () => openQuestsModal());
  }
  if (questsCloseBtn) {
    questsCloseBtn.addEventListener('click', () => closeQuestsModal());
  }
  if (questsModalEl) {
    questsModalEl.addEventListener('click', (e) => {
      if (e.target === questsModalEl) closeQuestsModal();
    });
  }
  if (lobbyFoxAnchorEl) {
    lobbyFoxAnchorEl.addEventListener('click', () => petLobbyFox());
  }
  if (hallPinWardrobeEl) {
    hallPinWardrobeEl.addEventListener('click', () => openWardrobeModal());
  }
  if (hallPinChestEl) {
    hallPinChestEl.addEventListener('click', () => openQuestsModal());
  }
  if (hallChandHitEl) {
    hallChandHitEl.addEventListener('click', () => collectChandelierBlessing());
  }
  // Gentle horizontal touch-glance parallax across the 9:16 CGI Throne Hall!
  if (throneHallViewportEl && hallSceneBoxEl) {
    let hallDragStartX = null;
    throneHallViewportEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      hallDragStartX = e.clientX;
    });
    throneHallViewportEl.addEventListener('pointermove', (e) => {
      if (hallDragStartX === null) return;
      const dx = Math.max(-24, Math.min(24, (e.clientX - hallDragStartX) * 0.28));
      hallSceneBoxEl.style.setProperty('--hall-pan-x', `${dx.toFixed(1)}px`);
    });
    const resetHallPan = () => {
      if (hallDragStartX === null) return;
      hallDragStartX = null;
      hallSceneBoxEl.style.setProperty('--hall-pan-x', '0px');
    };
    throneHallViewportEl.addEventListener('pointerup', resetHallPan);
    throneHallViewportEl.addEventListener('pointercancel', resetHallPan);
  }
  if (foxCallBadgeEl) {
    foxCallBadgeEl.addEventListener('click', () => {
      if (levelStatus !== 'playing') return;
      petGameplayFox();
      stageWrap.focus({ preventScroll: true });
    });
  }
  if (foxDiscoveryBtn) {
    foxDiscoveryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      catchFoxDiscovery();
      stageWrap.focus({ preventScroll: true });
    });
  }
  if (menuWardrobeBtn) {
    menuWardrobeBtn.addEventListener('click', () => openWardrobeModal());
  }
  if (menuEndlessBtn) {
    menuEndlessBtn.addEventListener('click', () => startEndlessMarathon());
  }
  if (menuCalendarBtn) {
    menuCalendarBtn.addEventListener('click', () => openCalendarModal());
  }
  if (menuLeagueBtn) {
    menuLeagueBtn.addEventListener('click', () => openLeagueModal());
  }
  if (lobbyCoinChipBtn) {
    lobbyCoinChipBtn.addEventListener('click', () => openWardrobeModal('board'));
  }
  if (wardrobeTabsEl) {
    wardrobeTabsEl.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.collection-tab');
      if (!tabBtn || !tabBtn.dataset.wtab) return;
      activeWardrobeTab = tabBtn.dataset.wtab;
      renderWardrobeModal();
    });
  }
  if (lobbyCalendarBtn) {
    lobbyCalendarBtn.addEventListener('click', () => openCalendarModal());
  }
  if (lobbyLeagueBtn) {
    lobbyLeagueBtn.addEventListener('click', () => openLeagueModal());
  }
  if (calendarCloseBtn) {
    calendarCloseBtn.addEventListener('click', () => closeCalendarModal());
  }
  if (calendarModalEl) {
    calendarModalEl.addEventListener('click', (e) => {
      if (e.target === calendarModalEl) closeCalendarModal();
    });
  }
  if (calendarClaimBtn) {
    calendarClaimBtn.addEventListener('click', () => claimCalendarReward());
  }
  if (leagueCloseBtn) {
    leagueCloseBtn.addEventListener('click', () => closeLeagueModal());
  }
  if (leagueModalEl) {
    leagueModalEl.addEventListener('click', (e) => {
      if (e.target === leagueModalEl) closeLeagueModal();
    });
  }
  if (leagueClaimBtn) {
    leagueClaimBtn.addEventListener('click', () => claimLeagueReward());
  }
  if (wardrobeCloseBtn) {
    wardrobeCloseBtn.addEventListener('click', () => closeWardrobeModal());
  }
  if (wardrobeModalEl) {
    wardrobeModalEl.addEventListener('click', (e) => {
      if (e.target === wardrobeModalEl) closeWardrobeModal();
    });
  }
  if (lobbyPlayBtn) {
    lobbyPlayBtn.addEventListener('click', () => openPreLevelBriefing(progress.currentLevel || 1));
  }
  if (lobbyRankChipBtn) {
    lobbyRankChipBtn.addEventListener('click', () => openThroneHallModal());
  }
  if (hallBuildPinEl) {
    hallBuildPinEl.addEventListener('click', () => {
      const next = getNextHallItem();
      if (next && getTotalStars() >= next.starsReq) {
        buildThroneHallItem(next.id);
      } else {
        openThroneHallModal();
      }
    });
  }
  if (throneHallCloseBtn) {
    throneHallCloseBtn.addEventListener('click', () => closeThroneHallModal());
  }
  if (throneHallModalEl) {
    throneHallModalEl.addEventListener('click', (e) => {
      if (e.target === throneHallModalEl) closeThroneHallModal();
    });
  }
  if (hallOpenKingdomsBtn) {
    hallOpenKingdomsBtn.addEventListener('click', () => {
      closeThroneHallModal();
      openMapModal('palace');
    });
  }
  if (lobbyNavBookBtn) {
    lobbyNavBookBtn.addEventListener('click', () => openMapModal('map'));
  }
  if (lobbyNavPalaceBtn) {
    lobbyNavPalaceBtn.addEventListener('click', () => openThroneHallModal());
  }
  if (lobbyTabWardrobeBtn) {
    lobbyTabWardrobeBtn.addEventListener('click', () => openWardrobeModal());
  }
  if (lobbyTabDailyBtn) {
    lobbyTabDailyBtn.addEventListener('click', () => startDailyChallenge());
  }
  if (lobbyTabHomeBtn) {
    lobbyTabHomeBtn.addEventListener('click', () => petLobbyFox());
  }
  if (lobbyTabQuestsBtn) {
    lobbyTabQuestsBtn.addEventListener('click', () => openQuestsModal());
  }
  if (lobbySoundBtn) {
    lobbySoundBtn.addEventListener('click', () => {
      progress.sound = !progress.sound;
      updateSoundButton();
      if (progress.sound) playClearChord(3, 1);
      saveProgress();
    });
  }
  if (preLevelCloseBtn) {
    preLevelCloseBtn.addEventListener('click', () => preLevelOverlayEl.classList.add('hidden'));
  }
  if (preLevelOverlayEl) {
    preLevelOverlayEl.addEventListener('click', (e) => {
      if (e.target === preLevelOverlayEl) preLevelOverlayEl.classList.add('hidden');
    });
  }
  if (preLevelStartBtn) {
    preLevelStartBtn.addEventListener('click', () => {
      preLevelOverlayEl.classList.add('hidden');
      loadLevel(pendingBriefingLevelId);
    });
  }
  if (dockDuelBtn) {
    dockDuelBtn.addEventListener('click', () => {
      shareDuelLink(progress.stars[levelDef.id] || 3);
      const pill = dockDuelBtn.querySelector('.dock-pill');
      if (pill) {
        const orig = pill.textContent;
        pill.textContent = 'LİNK HAZIR!';
        setTimeout(() => { pill.textContent = orig; }, 1600);
      }
    });
  }
  if (bookSoundBtn) {
    bookSoundBtn.addEventListener('click', () => {
      progress.sound = !progress.sound;
      updateSoundButton();
      if (progress.sound) playClearChord(3, 1);
      saveProgress();
    });
  }
  mapCloseBtn.addEventListener('click', () => {
    clearInterval(mapFoxIdleTimer);
    mapModalEl.classList.add('hidden');
    if (bookSliderPopEl) bookSliderPopEl.classList.add('hidden');
    if (homeLobbyEl && !homeLobbyEl.classList.contains('hidden')) renderHomeLobby();
    syncActiveLoops();
  });
  mapModalEl.addEventListener('click', (e) => {
    if (e.target === mapModalEl) {
      clearInterval(mapFoxIdleTimer);
      mapModalEl.classList.add('hidden');
      syncActiveLoops();
    }
  });
  exploreToggleBtn.addEventListener('click', () => {
    progress.exploreAll = !progress.exploreAll;
    saveProgress();
    syncBookHeaderStats();
    if (activeAtlasTab === 'map') renderBookPage(bookCurrentPage);
    showToast(progress.exploreAll ? 'KEŞİF MODU: 500 BÖLÜM AÇIK!' : 'KEŞİF MODU KAPALI');
  });

  // Swipe Left/Right to flip Royal Spellbook pages on touch/desktop!
  let bookSwipeX = null;
  mapContentEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    bookSwipeX = e.clientX;
  });
  mapContentEl.addEventListener('pointerup', (e) => {
    if (bookSwipeX === null) return;
    const dx = e.clientX - bookSwipeX;
    bookSwipeX = null;
    if (Math.abs(dx) > 42) {
      if (dx < 0) renderBookPage(bookCurrentPage + 1);
      else renderBookPage(bookCurrentPage - 1);
    }
  });
  mapContentEl.addEventListener('pointercancel', () => { bookSwipeX = null; });

  soundBtn.addEventListener('click', () => {
    progress.sound = !progress.sound;
    updateSoundButton();
    if (progress.sound) playClearChord(3, 1);
    saveProgress();
  });

  undoBtn.addEventListener('click', () => { closeRoyalMenu(); undoMove(); });
  resetBtn.addEventListener('click', () => {
    closeRoyalMenu();
    if (isEndlessMode) startEndlessMarathon();
    else if (duelTarget) startDuel(duelTarget);
    else if (isDailyMode) startDailyChallenge();
    else loadLevel(levelDef.id);
  });
  menuDailyBtn.addEventListener('click', () => startDailyChallenge());
  atlasDailyBtn.addEventListener('click', () => startDailyChallenge());
  tutorialOkBtn.addEventListener('click', () => dismissTutorial());
  duelExitBtn.addEventListener('click', () => exitDuel());

  hammerBtn.addEventListener('click', () => {
    setHammerMode(!hammerMode);
    stageWrap.focus({ preventScroll: true });
  });

  shuffleBtn.addEventListener('click', () => {
    useBoardShuffle();
    stageWrap.focus({ preventScroll: true });
  });

  kingBtn.addEventListener('click', () => {
    if (levelStatus !== 'playing') return;
    petGameplayFox();
    stageWrap.focus({ preventScroll: true });
  });

  scepterOrbBtn.addEventListener('click', () => {
    if (levelStatus !== 'playing') return;
    if (kingReady) {
      castKingScepter();
    } else {
      playBumpSound();
      setKingBubble('Çubuk dolunca Altın Asam açılacak!');
    }
    stageWrap.focus({ preventScroll: true });
  });

  window.addEventListener('resize', () => {
    if (renderer.invalidateSize) renderer.invalidateSize();
    if (vfx.invalidateLayout) vfx.invalidateLayout();
    if (!isBoardObscured()) renderNow();
    syncArenaBubblePlacement(arenaFoxX);
    if (activeCoachMode) updateCoachGuide();
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !isBoardObscured()) {
      renderNow();
      ensureLoop();
    }
  });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (renderer.invalidateSize) renderer.invalidateSize();
      if (vfx.invalidateLayout) vfx.invalidateLayout();
      if (!isBoardObscured()) renderNow();
    }).observe(stageWrap);
  }

  // ---- Boot Static Handcrafted UI Icons ----
  menuToggleIconEl.innerHTML = ICONS.menu(17);
  if (hudBookIconEl) hudBookIconEl.innerHTML = ICONS.book(20);
  menuCloseBtn.innerHTML = ICONS.close(15);
  menuDailyIconEl.innerHTML = ICONS.daily(18);
  menuPalaceIconEl.innerHTML = ICONS.castle(18);
  if (menuQuestsIconEl) menuQuestsIconEl.innerHTML = ICONS.questScroll(18);
  if (menuWardrobeIconEl) menuWardrobeIconEl.innerHTML = ICONS.wardrobe(18);
  if (menuEndlessIconEl) menuEndlessIconEl.innerHTML = ICONS.marathon(18);
  if (menuCalendarIconEl) menuCalendarIconEl.innerHTML = ICONS.calendarGift(18);
  if (menuLeagueIconEl) menuLeagueIconEl.innerHTML = ICONS.leagueShield('gold', 18);
  if (lobbyCoinIconEl) lobbyCoinIconEl.innerHTML = ICONS.coin(17);
  if (wardrobeCoinIconEl) wardrobeCoinIconEl.innerHTML = ICONS.coin(15);
  if (lobbyCalendarIconEl) lobbyCalendarIconEl.innerHTML = ICONS.calendarGift(26);
  if (lobbyLeagueIconEl) lobbyLeagueIconEl.innerHTML = ICONS.leagueShield('bronze', 26);
  if (calendarCloseBtn) calendarCloseBtn.innerHTML = ICONS.close(14);
  if (leagueCloseBtn) leagueCloseBtn.innerHTML = ICONS.close(14);
  if (coachHandEl) coachHandEl.innerHTML = ICONS.handPointer(48);
  if (lobbyWardrobeIconEl) lobbyWardrobeIconEl.innerHTML = ICONS.wardrobe(13);
  if (hallPinChestIconEl) hallPinChestIconEl.innerHTML = ICONS.chest(14);
  if (wardrobeCloseBtn) wardrobeCloseBtn.innerHTML = ICONS.close(14);
  menuStreakIconEl.innerHTML = ICONS.flame(20);
  duelBannerIconEl.innerHTML = ICONS.swords(17);
  duelExitBtn.innerHTML = ICONS.close(12);
  crestCrownSlot.innerHTML = ICONS.crown(24);
  if (scepterOrbIconEl) scepterOrbIconEl.innerHTML = ICONS.scepter(26);
  else scepterOrbBtn.innerHTML = ICONS.scepter(22);
  if (lobbyStarIconEl) lobbyStarIconEl.innerHTML = ICONS.star(true, 17);
  if (lobbyFlameIconEl) lobbyFlameIconEl.innerHTML = ICONS.flame(16);
  if (lobbyHammerIconEl) lobbyHammerIconEl.innerHTML = ICONS.hammer(16);
  if (throneHallCloseBtn) throneHallCloseBtn.innerHTML = ICONS.close(14);
  if (lobbyNavBookIconEl) lobbyNavBookIconEl.innerHTML = ICONS.book(22);
  if (lobbyNavPalaceIconEl) lobbyNavPalaceIconEl.innerHTML = ICONS.castle(26);
  if (lobbyTabWardrobeIconEl) lobbyTabWardrobeIconEl.innerHTML = ICONS.wardrobe(22);
  if (lobbyTabDailyIconEl) lobbyTabDailyIconEl.innerHTML = ICONS.daily(22);
  if (lobbyTabHomeIconEl) lobbyTabHomeIconEl.innerHTML = ICONS.crown(26);
  if (lobbyTabQuestsIconEl) lobbyTabQuestsIconEl.innerHTML = ICONS.questScroll(22);
  if (questsCloseBtn) questsCloseBtn.innerHTML = ICONS.close(14);
  if (preLevelCloseBtn) preLevelCloseBtn.innerHTML = ICONS.close(14);
  hammerIconEl.innerHTML = ICONS.hammer(18);
  shuffleIconEl.innerHTML = ICONS.shuffle(18);
  comboFlameIconEl.innerHTML = ICONS.flame(15);
  atlasStarIconEl.innerHTML = ICONS.bookBolt(20);
  atlasDailyIconEl.innerHTML = ICONS.dockProp('daily', 56);
  if (dockPalaceIconEl) dockPalaceIconEl.innerHTML = ICONS.dockProp('palace', 56);
  if (dockDuelIconEl) dockDuelIconEl.innerHTML = ICONS.dockProp('duel', 56);
  if (dockWorldsIconEl) dockWorldsIconEl.innerHTML = ICONS.dockProp('worlds', 56);
  atlasTabPalaceIconEl.innerHTML = ICONS.bookCheck(22);
  if (bookExploreIconEl) bookExploreIconEl.innerHTML = ICONS.bookDiamond(false, 23);
  if (bookSoundBtn) bookSoundBtn.innerHTML = ICONS.bookGear(true, 23);
  palaceRankCrownEl.innerHTML = ICONS.trophy(28);
  mapCloseBtn.innerHTML = ICONS.bookBack(24);

  // Global Tactile Royal UI Click Foley on Interactive Buttons (Zero Overhead!)
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!btn || btn.disabled) return;
    if (btn.id === 'kingBtn' || btn.id === 'scepterOrbBtn' || btn.id === 'soundBtn' || btn.id === 'lobbySoundBtn') return;
    playUiClick(btn.classList.contains('lobby-nav-btn') || btn.classList.contains('book-turn-tab'));
  }, { passive: true });


  // ---- Boot ----
  initCapacitorNative();
  loadProgress();
  ensureQuestsState();
  ensureLeagueWeek();
  if (vfx.setFxTheme) vfx.setFxTheme(progress.fxTheme || 'classic');
  syncLobbyCoinsUI();
  syncCalendarAndLeagueBadges();
  applyFoxSkin(progress.foxSkin);
  renderer.init();
  updateSoundButton();
  renderStreakPlaque();
  updatePalaceBadges();
  updateQuestBadges();
  const initialDuel = parseDuelFromUrl();
  if (initialDuel) {
    hideHomeLobby();
    startDuel(initialDuel);
  } else {
    loadLevel(progress.currentLevel, true);
    showHomeLobby();
  }
  setTimeout(() => { if (!isBoardObscured()) renderNow(); }, 120);
  setTimeout(() => { if (!isBoardObscured()) renderNow(); }, 400);
})();
