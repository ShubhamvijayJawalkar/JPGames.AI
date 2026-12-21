import { PLANETS } from './data/planets.js';
import { evaluatePlanet, rankFor } from './rules.js';
import { renderHome, renderBuild, renderTest, renderResult, renderSummary } from './ui.js';

export function createGame(root) {
  const state = {
    screen: 'home', // home | build | test | result | summary
    planetIndex: 0,
    selectedParts: [],
    totalStars: 0,
    history: [], // { planetId, score, verdict, verdictClass, verdictLabel }
    lastEvaluation: null,
  };

  let runToken = 0;

  function setScreen(screen) {
    state.screen = screen;
    render();
  }

  function resetAll() {
    runToken++;
    state.screen = 'home';
    state.planetIndex = 0;
    state.selectedParts = [];
    state.totalStars = 0;
    state.history = [];
    state.lastEvaluation = null;
    render();
    syncTopbar();
  }

  function start() {
    state.planetIndex = 0;
    state.selectedParts = [];
    state.totalStars = 0;
    state.history = [];
    state.lastEvaluation = null;
    state.screen = 'build';
    render();
    syncTopbar();
  }

  function syncTopbar() {
    const el = document.getElementById('totalStars');
    if (el) el.textContent = String(state.totalStars);
    const note = document.getElementById('footerNote');
    if (note) {
      if (state.screen === 'home') note.textContent = `${PLANETS.length} planets to explore`;
      else if (state.screen === 'summary') note.textContent = 'Mission complete';
      else note.textContent = `Planet ${Math.min(state.planetIndex + 1, PLANETS.length)} of ${PLANETS.length}`;
    }
  }

  function render() {
    syncTopbar();
    if (state.screen === 'home') {
      renderHome(root);
      wireHome();
    } else if (state.screen === 'build') {
      renderBuild(root, state);
      wireBuild();
    } else if (state.screen === 'test') {
      renderTest(root, state);
      // test is wired by runTest()
    } else if (state.screen === 'result') {
      renderResult(root, state, state.lastEvaluation);
      wireResult();
    } else if (state.screen === 'summary') {
      renderSummary(root, state, rankFor(state.totalStars, PLANETS.length * 3));
      wireSummary();
    }
  }

  function wireHome() {
    root.querySelector('#btnStart')?.addEventListener('click', start);
  }

  function wireBuild() {
    root.querySelectorAll('[data-part-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-part-id');
        togglePart(id);
      });
    });
    root.querySelector('#btnResetPicks')?.addEventListener('click', () => {
      state.selectedParts = [];
      render();
    });
    root.querySelector('#btnRunTest')?.addEventListener('click', () => {
      if (state.selectedParts.length === 3) runTest();
    });
  }

  function togglePart(id) {
    const idx = state.selectedParts.indexOf(id);
    if (idx >= 0) {
      state.selectedParts.splice(idx, 1);
    } else {
      if (state.selectedParts.length >= 3) return; // limit 3
      state.selectedParts.push(id);
    }
    // Re-render build to update UI state
    render();
    // preserve scroll position feel by focusing nothing disruptive; keep simple
  }

  function runTest() {
    const planet = PLANETS[state.planetIndex];
    const evaluation = evaluatePlanet(planet, state.selectedParts);
    state.lastEvaluation = evaluation;
    state.screen = 'test';
    render();
    runSimulation(planet, evaluation);
  }

  function runSimulation(planet, evaluation) {
    const token = ++runToken;
    const logEl = root.querySelector('#simLog');
    const botEl = root.querySelector('#simBot');
    const statusEl = root.querySelector('#simStatusBadge');
    const hazards = Array.from(root.querySelectorAll('.sim-hazard'));

    function addLog(text, kind = 'info') {
      if (!logEl) return;
      const p = document.createElement('p');
      p.className = `log-entry ${kind}`;
      p.textContent = text;
      logEl.appendChild(p);
    }

    function showHazards() {
      hazards.forEach((h, i) => {
        setTimeout(() => { if (token === runToken) h.classList.add('show'); }, 200 + i * 250);
      });
    }

    function applyBotEffect() {
      if (!botEl) return;
      // Visual hint based on first failed check, else success glow
      const failed = evaluation.results.find(r => !r.passed);
      if (!failed) {
        botEl.classList.add('safe-glow');
        return;
      }
      const id = failed.id;
      if (id === 'wind' || id === 'current') {
        botEl.classList.add('blow-away');
      } else if (id === 'corrosion' || id === 'uv' || id === 'heat') {
        botEl.classList.add('shake');
        if (id === 'heat') botEl.classList.add('overheat');
      } else if (id === 'oxygen' || id === 'water' || id === 'endurance' || id === 'energy' || id === 'power') {
        botEl.classList.add('sink');
      } else if (id === 'mobility' || id === 'grip' || id === 'move' || id === 'control') {
        botEl.classList.add('tumble');
      } else if (id === 'defense' || id === 'detect') {
        botEl.classList.add('shake');
      } else {
        botEl.classList.add('shake');
      }
    }

    // Timeline
    showHazards();

    const steps = [];
    steps.push({ delay: 700, text: `Planet condition: ${plainRule(planet)}`, kind: 'info' });
    // Per-check reveals
    evaluation.results.forEach((r, i) => {
      steps.push({
        delay: 1700 + i * 1500,
        text: `${r.label}: ${r.passed ? 'PASS' : 'FAIL'} — ${r.text}`,
        kind: r.passed ? 'good' : 'bad'
      });
    });
    const doneDelay = 1700 + evaluation.results.length * 1500 + 900;
    steps.push({ delay: doneDelay, text: verdictLine(evaluation), kind: evaluation.score === evaluation.total ? 'good' : (evaluation.score >= 2 ? 'info' : 'bad') });

    steps.forEach(step => {
      setTimeout(() => {
        if (token !== runToken) return;
        addLog(step.text, step.kind);
      }, step.delay);
    });

    // apply effect around the time first fail/pass is known
    setTimeout(() => {
      if (token !== runToken) return;
      applyBotEffect();
    }, 1600);

    // finish
    setTimeout(() => {
      if (token !== runToken) return;
      if (statusEl) { statusEl.textContent = '✓ TEST COMPLETE'; statusEl.classList.remove('live'); statusEl.classList.add('done'); }
    }, doneDelay + 200);

    setTimeout(() => {
      if (token !== runToken) return;
      // record result and go to result screen
      recordResult(planet, evaluation);
      state.screen = 'result';
      render();
    }, doneDelay + 1300);
  }

  function plainRule(planet) {
    return planet.rule.replace(/<[^>]*>/g, '');
  }

  function verdictLine(evaluation) {
    if (evaluation.score === evaluation.total) return 'Result: SURVIVED. All checks passed.';
    if (evaluation.score >= 2) return `Result: BARELY MADE IT. ${evaluation.score}/${evaluation.total} checks passed.`;
    return `Result: WRECKED. Only ${evaluation.score}/${evaluation.total} checks passed.`;
  }

  function recordResult(planet, evaluation) {
    // If retrying same planet, replace the last record for this planet
    const existingIdx = state.history.findIndex(h => h.planetId === planet.id);
    const record = {
      planetId: planet.id,
      score: evaluation.score,
      verdict: evaluation.verdict,
      verdictClass: evaluation.verdictClass,
      verdictLabel: evaluation.verdictLabel
    };
    if (existingIdx >= 0) {
      // adjust total stars
      state.totalStars -= state.history[existingIdx].score;
      state.history[existingIdx] = record;
    } else {
      state.history.push(record);
    }
    state.totalStars += evaluation.score;
    syncTopbar();
  }

  function wireResult() {
    root.querySelector('#btnRetry')?.addEventListener('click', () => {
      // keep same planet, clear picks? keep picks so they can tweak; but easier to retry fresh
      state.selectedParts = [];
      state.screen = 'build';
      render();
    });
    root.querySelector('#btnNext')?.addEventListener('click', () => {
      const isLast = state.planetIndex >= PLANETS.length - 1;
      if (isLast) {
        state.screen = 'summary';
        render();
      } else {
        state.planetIndex += 1;
        state.selectedParts = [];
        state.screen = 'build';
        render();
      }
    });
  }

  function wireSummary() {
    root.querySelector('#btnPlayAgain')?.addEventListener('click', () => {
      resetAll();
      start();
    });
  }

  // public
  return {
    startAtHome() { resetAll(); },
    goHome() { resetAll(); },
    getState() { return state; }
  };
}
