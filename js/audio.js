/* ==========================================================================
   PICHWAI ROYALE — CLASSICAL INDIAN WEDDING SOUNDSCAPE (WEB AUDIO API)
   Synthesizes an authentic soothing Tanpura drone (D3-A3-D4) with gentle
   Raag Yaman Kalyan bansuri/sitar motifs and soft chime accents. Zero
   external audio files required — works cleanly offline and online.
   ========================================================================== */

(function (global) {
  "use strict";

  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let isPlaying = false;
  let volume = 0.55;
  let droneNodes = [];
  let melodyTimer = null;
  let droneTimer = null;

  // Raag Yaman Kalyan scale frequencies (Root D4 = 293.66 Hz; Tivra Ma = F#4/G#4 feel -> G#4 = 415.30 Hz)
  // Using D3=146.83, A3=220.00, D4=293.66, E4=329.63, F#4=369.99, G#4=415.30, A4=440.00, B4=493.88, C#5=554.37, D5=587.33
  const YAMAN_NOTES = [293.66, 329.63, 369.99, 415.30, 440.0, 493.88, 554.37, 587.33];
  const MOTIFS = [
    [1, 2, 3, 4, 2, 1, 0],
    [4, 5, 6, 7, 6, 4, 3, 2],
    [0, 1, 2, 4, 3, 2, 1, 0],
    [2, 3, 4, 6, 5, 4, 2, 1]
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      // Warm hall echo delay
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.42;
      const fb = ctx.createGain();
      fb.gain.value = 0.32;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1800;

      delayNode.connect(lp);
      lp.connect(fb);
      fb.connect(delayNode);
      lp.connect(masterGain);

      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    return true;
  }

  function pluckTanpuraString(freq, startOffset, duration) {
    if (!ctx || !isPlaying) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now);
    harm.type = "triangle";
    harm.frequency.setValueAtTime(freq * 2.003, now); // subtle jivari shimmer

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(920, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.095, now + 0.25);
    env.gain.exponentialRampToValueAtTime(0.002, now + duration);

    osc.connect(filter);
    harm.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    env.connect(delayNode);

    osc.start(now);
    harm.start(now);
    osc.stop(now + duration + 0.1);
    harm.stop(now + duration + 0.1);
  }

  function scheduleTanpuraCycle() {
    if (!isPlaying) return;
    // Classic Pa - Sa' - Sa' - Sa cycle
    pluckTanpuraString(220.0, 0.0, 3.6);
    pluckTanpuraString(293.66, 0.85, 3.6);
    pluckTanpuraString(293.66, 1.7, 3.6);
    pluckTanpuraString(146.83, 2.55, 4.0);
    droneTimer = setTimeout(scheduleTanpuraCycle, 3400);
  }

  function playBansuriPhrase() {
    if (!isPlaying || !ctx) return;
    const motif = MOTIFS[Math.floor(Math.random() * MOTIFS.length)];
    let offset = 0;

    motif.forEach((idx, pos) => {
      const freq = YAMAN_NOTES[idx];
      const dur = pos === motif.length - 1 ? 1.55 : 0.42 + Math.random() * 0.25;
      const t0 = ctx.currentTime + offset;

      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);

      // Gentle breath vibrato
      lfo.frequency.value = 4.6;
      lfoGain.gain.value = 3.2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = "lowpass";
      filter.frequency.value = 1600;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.075, t0 + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      gain.connect(delayNode);

      osc.start(t0);
      lfo.start(t0);
      osc.stop(t0 + dur + 0.05);
      lfo.stop(t0 + dur + 0.05);

      offset += dur * 0.88;
    });

    melodyTimer = setTimeout(playBansuriPhrase, (offset + 2.2 + Math.random() * 2.0) * 1000);
  }

  function start() {
    if (!ensureContext()) return;
    if (isPlaying) return;
    isPlaying = true;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(volume, now + 0.9);

    scheduleTanpuraCycle();
    melodyTimer = setTimeout(playBansuriPhrase, 750);
    updateUI();
  }

  function stop() {
    if (!isPlaying || !ctx) return;
    isPlaying = false;
    clearTimeout(droneTimer);
    clearTimeout(melodyTimer);
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
    updateUI();
  }

  function toggle() {
    if (isPlaying) stop();
    else start();
  }

  function setVolume(val) {
    volume = Math.max(0, Math.min(1, val));
    if (masterGain && ctx && isPlaying) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.1);
    }
  }

  function playChime() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime;
    [587.33, 880.0].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.045 / (i + 1), now + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1 + i * 0.08);
      o.connect(g);
      g.connect(masterGain);
      o.start(now + i * 0.08);
      o.stop(now + 1.2 + i * 0.08);
    });
  }

  function updateUI() {
    const toggleBtn = document.getElementById("music-toggle");
    const statusLabel = document.getElementById("music-status-label");
    const heroMusicBtn = document.getElementById("enter-with-music-btn");
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", String(isPlaying));
    if (statusLabel) statusLabel.textContent = isPlaying ? "Raag Playing" : "Play Raag";
    if (heroMusicBtn) {
      heroMusicBtn.innerHTML = isPlaying
        ? '<span aria-hidden="true">♪</span> Pause Soundscape'
        : '<span aria-hidden="true">♪</span> Enable Classical Soundscape';
    }
  }

  function init() {
    const toggleBtn = document.getElementById("music-toggle");
    const heroMusicBtn = document.getElementById("enter-with-music-btn");
    const volSlider = document.getElementById("music-volume");

    if (toggleBtn) toggleBtn.addEventListener("click", toggle);
    if (heroMusicBtn) heroMusicBtn.addEventListener("click", toggle);
    if (volSlider) {
      volSlider.addEventListener("input", (e) => {
        setVolume(Number(e.target.value) / 100);
      });
    }
    updateUI();
  }

  global.PichwaiAudio = {
    init,
    start,
    stop,
    toggle,
    playChime
  };
})(window);
