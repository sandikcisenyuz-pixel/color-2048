// ============================================================================
// KRAL KÜP 3D — 5-WORLD DYNAMIC PROCEDURAL FAIRYTALE MUSIC ENGINE (WebAudio)
// Zero audio downloads · Warm acoustic harp/celesta/lute synthesis · Auto-ducks
// on tab hide & gently raises tempo during Rescue Crisis or last 4 moves!
// ============================================================================

window.createKralMusic = function createKralMusic() {
  let ctx = null;
  let masterGain = null;
  let lowpass = null;
  let enabled = true;
  let unlocked = false;
  let pausedByHidden = false;
  let currentWorldKey = 'desert';
  let tension = 0; // 0 = calm, 1 = urgent (rescue critical or <=4 moves left)
  let stepIdx = 0;
  let timerId = null;

  // Curated 16-step melodic phrases + harmonic bass roots per 3D CGI kingdom
  const THEMES = {
    desert: {
      // Warm golden Hijaz / Phrygian-Dominant oasis harp
      baseStepMs: 390,
      cutoff: 1380,
      wave: 'triangle',
      melody: [293.66, 369.99, 440.00, 392.00, 369.99, 311.13, 293.66, 0,
               440.00, 466.16, 587.33, 466.16, 440.00, 392.00, 369.99, 0],
      bass:   [146.83, 0, 0, 0, 155.56, 0, 0, 0, 146.83, 0, 0, 0, 110.00, 0, 0, 0],
      harmonicRatio: 2.0,
      harmonicGain: 0.16,
      decay: 0.68
    },
    glacier: {
      // Shimmering Lydian celesta / winter crystal music-box
      baseStepMs: 410,
      cutoff: 2150,
      wave: 'sine',
      melody: [523.25, 659.25, 739.99, 783.99, 987.77, 783.99, 659.25, 0,
               587.33, 739.99, 880.00, 987.77, 1046.50, 783.99, 659.25, 0],
      bass:   [130.81, 0, 0, 0, 196.00, 0, 0, 0, 146.83, 0, 0, 0, 196.00, 0, 0, 0],
      harmonicRatio: 3.0,
      harmonicGain: 0.12,
      decay: 0.92
    },
    volcano: {
      // Heroic Dorian dragon-vault folk lute + warm steady bass pulse
      baseStepMs: 360,
      cutoff: 1180,
      wave: 'triangle',
      melody: [293.66, 349.23, 440.00, 0, 392.00, 349.23, 329.63, 293.66,
               440.00, 493.88, 523.25, 440.00, 392.00, 349.23, 329.63, 0],
      bass:   [146.83, 0, 146.83, 0, 130.81, 0, 130.81, 0, 116.54, 0, 130.81, 0, 146.83, 0, 110.00, 0],
      harmonicRatio: 2.0,
      harmonicGain: 0.18,
      decay: 0.56
    },
    atlantis: {
      // Flowing aquatic F-major pentatonic harp waves
      baseStepMs: 420,
      cutoff: 1650,
      wave: 'sine',
      melody: [349.23, 440.00, 523.25, 587.33, 698.46, 587.33, 523.25, 440.00,
               392.00, 523.25, 587.33, 698.46, 783.99, 698.46, 523.25, 0],
      bass:   [174.61, 0, 0, 0, 130.81, 0, 0, 0, 146.83, 0, 0, 0, 130.81, 0, 0, 0],
      harmonicRatio: 2.0,
      harmonicGain: 0.14,
      decay: 0.88
    },
    sky: {
      // Majestic G-major royal cloud-citadel harp fanfare
      baseStepMs: 380,
      cutoff: 1850,
      wave: 'triangle',
      melody: [392.00, 493.88, 587.33, 739.99, 783.99, 659.25, 587.33, 0,
               659.25, 739.99, 783.99, 880.00, 783.99, 587.33, 493.88, 0],
      bass:   [196.00, 0, 0, 0, 146.83, 0, 0, 0, 164.81, 0, 0, 0, 146.83, 0, 196.00, 0],
      harmonicRatio: 2.0,
      harmonicGain: 0.15,
      decay: 0.78
    }
  };

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1500;
      lowpass.Q.value = 0.7;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      lowpass.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playPluck(freq, theme, now) {
    if (!ctx || !lowpass || !freq) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = theme.wave;
      osc.frequency.setValueAtTime(freq, now);

      const dur = theme.decay * (tension ? 0.82 : 1.0);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);

      osc.connect(gain);
      gain.connect(lowpass);
      osc.start(now);
      osc.stop(now + dur + 0.03);

      // Gentle upper shimmer overtone
      const over = ctx.createOscillator();
      const oGain = ctx.createGain();
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * theme.harmonicRatio, now);
      oGain.gain.setValueAtTime(0.0003, now);
      oGain.gain.linearRampToValueAtTime(0.11 * theme.harmonicGain, now + 0.012);
      oGain.gain.exponentialRampToValueAtTime(0.0003, now + dur * 0.62);
      over.connect(oGain);
      oGain.connect(lowpass);
      over.start(now);
      over.stop(now + dur * 0.65);
    } catch (_) {}
  }

  function playBass(freq, now, urgent) {
    if (!ctx || !lowpass || !freq) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const dur = urgent ? 0.55 : 1.25;
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(urgent ? 0.14 : 0.12, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);
      osc.connect(gain);
      gain.connect(lowpass);
      osc.start(now);
      osc.stop(now + dur + 0.04);
    } catch (_) {}
  }

  function scheduleNext() {
    clearTimeout(timerId);
    timerId = null;
    if (!enabled || !unlocked || pausedByHidden) return;
    const ac = ensureContext();
    if (!ac) return;

    const theme = THEMES[currentWorldKey] || THEMES.desert;
    const now = ac.currentTime + 0.02;
    lowpass.frequency.setTargetAtTime(tension ? theme.cutoff * 1.18 : theme.cutoff, now, 0.25);

    const idx = stepIdx % theme.melody.length;
    const mel = theme.melody[idx];
    const bass = theme.bass[idx];

    if (mel > 0) playPluck(mel, theme, now);
    if (bass > 0) {
      playBass(bass, now, Boolean(tension));
    } else if (tension && idx % 2 === 0) {
      // Subtle heartbeat bass pulse during Rescue Crisis / low moves!
      const anchorBass = theme.bass[0] || 146.83;
      playBass(anchorBass, now, true);
    }

    stepIdx = (stepIdx + 1) % theme.melody.length;
    const stepMs = Math.round(theme.baseStepMs * (tension ? 0.80 : 1.0));
    timerId = setTimeout(scheduleNext, stepMs);
  }

  function syncGain() {
    if (!ctx || !masterGain) return;
    const target = (enabled && unlocked && !pausedByHidden) ? 0.18 : 0.0001;
    try {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.14);
    } catch (_) {}
  }

  function unlock() {
    unlocked = true;
    if (enabled && !pausedByHidden) {
      ensureContext();
      syncGain();
      if (!timerId) scheduleNext();
    }
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (enabled) {
      if (unlocked && !pausedByHidden) {
        ensureContext();
        syncGain();
        if (!timerId) scheduleNext();
      }
    } else {
      clearTimeout(timerId);
      timerId = null;
      syncGain();
    }
  }

  function setWorld(worldKey) {
    if (THEMES[worldKey] && worldKey !== currentWorldKey) {
      currentWorldKey = worldKey;
      stepIdx = 0;
    }
  }

  function setTension(isUrgent) {
    tension = isUrgent ? 1 : 0;
  }

  function setPaused(hidden) {
    pausedByHidden = Boolean(hidden);
    if (pausedByHidden) {
      clearTimeout(timerId);
      timerId = null;
      syncGain();
    } else if (enabled && unlocked) {
      ensureContext();
      syncGain();
      if (!timerId) scheduleNext();
    }
  }

  return {
    unlock,
    setEnabled,
    setWorld,
    setTension,
    setPaused
  };
};
