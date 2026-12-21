import { ENCOUNTERS } from './data/encounters.js';
import {
  renderTitle, renderPlay, renderOutcome, renderEnd,
  showToast
} from './ui.js';

const STORAGE_KEY = 'cave-runner-best-v1';
const GOAL_DEPTH = 300;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function loadBest() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { depth: 0, treasure: 0, wins: 0 };
    const parsed = JSON.parse(raw);
    return {
      depth: Number(parsed.depth) || 0,
      treasure: Number(parsed.treasure) || 0,
      wins: Number(parsed.wins) || 0
    };
  } catch {
    return { depth: 0, treasure: 0, wins: 0 };
  }
}

function saveBest(best) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(best));
  } catch {
    // storage unavailable; game still works
  }
}

function pickWeighted(items, weights) {
  const total = items.reduce((sum, item) => sum + (weights[item.id] || 1), 0);
  let roll = Math.random() * total;
  for (const item of items) {
    roll -= (weights[item.id] || 1);
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

export function createGame(root) {
  let state = null;
  let best = loadBest();
  let soundOn = true;

  function freshState() {
    return {
      screen: 'title',
      depth: 0,
      goal: GOAL_DEPTH,
      hp: 6,
      maxHp: 6,
      light: 8,
      maxLight: 10,
      gear: 2,
      maxGear: 5,
      treasure: 0,
      turns: 0,
      current: null,
      lastOutcome: null,
      journey: [],
      ended: false,
      won: false,
      endReason: '',
      newRecord: false
    };
  }

  function setScreen(screen) {
    state.screen = screen;
    render();
  }

  function render() {
    if (!state) state = freshState();
    updateTopbar();
    if (state.screen === 'title') {
      renderTitle(root, { best, onStart: startRun });
    } else if (state.screen === 'play') {
      renderPlay(root, state, onChoose);
    } else if (state.screen === 'outcome') {
      renderOutcome(root, state, onContinue);
    } else if (state.screen === 'end') {
      renderEnd(root, state, best, { onAgain: startRun, onTitle: goTitle });
    }
  }

  function updateTopbar() {
    const depthValue = document.getElementById('depthValue');
    if (depthValue) depthValue.textContent = `${state ? state.depth : 0} m`;
    const note = document.getElementById('footerNote');
    if (note) note.textContent = `Best depth: ${best.depth} m`;
  }

  function tone(freq, duration = 0.08, type = 'sine', gain = 0.04) {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = gain;
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.stop(ctx.currentTime + duration);
      setTimeout(() => ctx.close(), duration * 1000 + 50);
    } catch {
      // ignore audio errors
    }
  }

  function playTick() { tone(420, 0.05, 'triangle', 0.025); }
  function playGood() { tone(660, 0.09, 'sine', 0.035); setTimeout(() => tone(880, 0.09, 'sine', 0.03), 90); }
  function playBad() { tone(180, 0.16, 'sawtooth', 0.035); }
  function playWin() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.16, 'sine', 0.04), i * 120)); }

  function startRun() {
    state = freshState();
    state.screen = 'play';
    nextEncounter();
    tone(520, 0.08, 'triangle', 0.03);
  }

  function goTitle() {
    state = freshState();
    render();
  }

  function nextEncounter() {
    if (state.depth >= state.goal) {
      finish(true, 'You reached the bottom of the known caves.');
      return;
    }
    const pool = ENCOUNTERS.filter(e => e.id !== (state.current && state.current.id));
    const weights = {};
    for (const e of pool) {
      if (e.id === 'glowing-doorway') {
        weights[e.id] = state.depth >= 260 ? 8 : 0;
      } else if (state.depth >= 220 && e.id === 'bone-pit') {
        weights[e.id] = 2;
      } else {
        weights[e.id] = 1;
      }
    }
    const available = pool.filter(e => (weights[e.id] || 0) > 0);
    state.current = pickWeighted(available.length ? available : ENCOUNTERS, weights);
    state.screen = 'play';
    render();
  }

  function onChoose(choiceIndex) {
    if (!state.current) return;
    const choice = state.current.choices[choiceIndex];
    if (!choice) return;
    const out = choice.outcome;

    // If it uses gear but none is left, block the choice.
    if (out.gear < 0 && state.gear < Math.abs(out.gear)) {
      showToast('Not enough gear for that choice.');
      return;
    }

    const before = { depth: state.depth, hp: state.hp, light: state.light, gear: state.gear, treasure: state.treasure };
    const depthGain = Math.round(out.depth * (1 + Math.floor(state.depth / 120) * 0.18));
    state.depth = clamp(state.depth + depthGain, 0, state.goal);
    state.hp = clamp(state.hp + out.hp, 0, state.maxHp);
    state.light = clamp(state.light + out.light, 0, state.maxLight);
    state.gear = clamp(state.gear + out.gear, 0, state.maxGear);
    state.treasure = Math.max(0, state.treasure + out.treasure);
    state.turns += 1;

    const deltas = [];
    if (out.depth) deltas.push({ label: `+${depthGain} m depth`, kind: 'gold' });
    if (out.hp) deltas.push({ label: `${out.hp > 0 ? '+' : ''}${out.hp} health`, kind: out.hp > 0 ? 'plus' : 'minus' });
    if (out.light) deltas.push({ label: `${out.light > 0 ? '+' : ''}${out.light} torch`, kind: out.light > 0 ? 'plus' : 'minus' });
    if (out.gear) deltas.push({ label: `${out.gear > 0 ? '+' : ''}${out.gear} gear`, kind: out.gear > 0 ? 'plus' : 'minus' });
    if (out.treasure) deltas.push({ label: `+${out.treasure} treasure`, kind: 'gold' });

    state.lastOutcome = {
      title: out.title,
      text: out.text,
      quality: out.quality,
      deltas,
      choiceLabel: choice.label,
      final: !!out.final
    };
    state.journey.push({
      depth: before.depth,
      text: `${choice.label} → ${out.title}`
    });
    if (state.journey.length > 8) state.journey.shift();

    if (out.quality === 'good') playGood(); else playBad();

    // Death/check end conditions
    if (state.hp <= 0) {
      finish(false, 'Your injuries finally caught up with you. The cave claims another runner.');
    } else if (state.light <= 0) {
      finish(false, 'Your torch dies. In absolute darkness, every step becomes a gamble — and the cave wins.');
    } else if (state.depth >= state.goal) {
      finish(true, 'You reached the bottom of the known caves and found a route back up.');
    } else {
      state.screen = 'outcome';
      render();
    }
  }

  function onContinue() {
    if (state.lastOutcome && state.lastOutcome.final) {
      finish(true, 'The old maps reveal a way out. You reached the deepest chamber and survived.');
      return;
    }
    nextEncounter();
  }

  function finish(won, reason) {
    state.ended = true;
    state.won = won;
    state.endReason = reason;
    state.screen = 'end';
    if (won) playWin();

    if (state.depth > best.depth) {
      best.depth = state.depth;
      state.newRecord = true;
    } else {
      state.newRecord = false;
    }
    if (state.treasure > best.treasure) best.treasure = state.treasure;
    if (won) best.wins += 1;
    saveBest(best);
    render();
  }

  function toggleSound() {
    soundOn = !soundOn;
    const btn = document.getElementById('btnSound');
    if (btn) btn.textContent = soundOn ? '🔊' : '🔇';
    if (soundOn) tone(600, 0.06, 'sine', 0.03);
  }

  // public
  return {
    startAtTitle() {
      state = freshState();
      render();
    },
    toggleSound
  };
}
