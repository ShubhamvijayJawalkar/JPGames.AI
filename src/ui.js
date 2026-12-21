import { PLANETS } from './data/planets.js';
import { PARTS, getPart } from './data/parts.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function starsHtml(score, total = 3) {
  let out = '';
  for (let i = 0; i < total; i++) {
    const earned = i < score ? ' earned' : '';
    out += `<span class="star-icon${earned}" aria-hidden="true">⭐</span>`;
  }
  return out;
}

export function renderHome(container) {
  const p = PLANETS[0];
  container.innerHTML = `
    <section class="home" aria-labelledby="home-title">
      <div class="home-left">
        <p class="eyebrow">A science survival game</p>
        <h1 class="home-title" id="home-title">Build a bot.<br><span class="hl">Beat the planet.</span></h1>
        <p class="home-lead">
          Each planet has a different science challenge. Pick 3 parts, run the test, and see what happens.
          When something fails, you’ll learn exactly why.
        </p>
        <div class="home-actions btn-row">
          <button class="btn btn-primary" id="btnStart">Start mission</button>
        </div>
        <div class="home-steps" aria-label="How to play">
          <div class="home-step"><span class="home-step-num">1</span><span>Read the planet rule</span></div>
          <div class="home-step"><span class="home-step-num">2</span><span>Pick 3 parts</span></div>
          <div class="home-step"><span class="home-step-num">3</span><span>Run the test &amp; learn</span></div>
        </div>
      </div>
      <div class="home-right">
        <div class="planet-preview">
          <p class="preview-label">Mission preview</p>
          <div class="preview-planet">
            <div class="preview-orb" style="background:${p.orb};"></div>
            <div>
              <p class="preview-planet-name">${escapeHtml(p.name)}</p>
              <p class="preview-planet-field">${escapeHtml(p.field)}</p>
            </div>
          </div>
          <div class="preview-rule">
            <p class="preview-rule-label">PLANET RULE</p>
            <p class="preview-rule-text">${p.rule}</p>
          </div>
          <div class="preview-parts" aria-label="Example parts">
            <span class="preview-part-chip">🥾 Heavy Boots</span>
            <span class="preview-part-chip">🧲 Grip Pads</span>
            <span class="preview-part-chip">🔆 Solar Panel</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderBuild(container, state) {
  const planet = PLANETS[state.planetIndex];
  const roundNum = state.planetIndex + 1;
  const totalRounds = PLANETS.length;
  const progress = (roundNum / totalRounds) * 100;
  const selected = state.selectedParts;
  const remaining = 3 - selected.length;

  container.innerHTML = `
    <section class="build" aria-labelledby="round-title">
      <div class="round-meta">
        <div>
          <p class="round-kicker">Mission ${roundNum} of ${totalRounds}</p>
          <h2 class="round-title" id="round-title">Build your bot</h2>
        </div>
        <div class="round-progress">
          <p class="round-progress-label">Planet ${roundNum} / ${totalRounds}</p>
          <div class="progress-track" role="progressbar" aria-valuenow="${roundNum}" aria-valuemin="1" aria-valuemax="${totalRounds}" aria-label="Mission progress">
            <div class="progress-fill" style="width:${progress}%"></div>
          </div>
        </div>
      </div>

      <div class="planet-card">
        <div class="planet-orb" style="background:${planet.orb}; box-shadow: inset -10px -10px 20px rgba(0,0,0,0.35), 0 0 0 4px rgba(255,255,255,0.05), 0 10px 24px rgba(0,0,0,0.3);"></div>
        <div class="planet-card-body">
          <span class="planet-field-badge ${planet.fieldClass}">${escapeHtml(planet.field)}</span>
          <h3 class="planet-name">${escapeHtml(planet.name)}</h3>
          <p class="planet-rule-text">${planet.rule}</p>
          <p class="planet-hint"><span class="hint-label">SCIENCE HINT</span>${escapeHtml(planet.hint)}</p>
        </div>
      </div>

      <div class="parts-section">
        <div class="parts-header">
          <div>
            <h3 class="parts-title">Choose 3 parts</h3>
            <p class="parts-sub">Pick the parts that will help your bot survive this planet.</p>
          </div>
          <div class="pick-counter" aria-live="polite">
            Picked <strong id="pickCount">${selected.length}</strong> / 3
          </div>
        </div>

        <div class="parts-grid" id="partsGrid">
          ${PARTS.map(part => {
            const isSelected = selected.includes(part.id);
            const isDimmed = !isSelected && selected.length >= 3;
            const cls = ['part-card', isSelected ? 'selected' : '', isDimmed ? 'dimmed' : ''].filter(Boolean).join(' ');
            return `
              <button class="${cls}" data-part-id="${escapeHtml(part.id)}" aria-pressed="${isSelected ? 'true' : 'false'}" aria-label="${escapeHtml(part.name)}: ${escapeHtml(part.desc)}">
                <div class="part-top">
                  <span class="part-icon" aria-hidden="true">${part.icon}</span>
                  <span class="part-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>
                </div>
                <p class="part-name">${escapeHtml(part.name)}</p>
                <p class="part-desc">${escapeHtml(part.desc)}</p>
                <span class="part-tag">${escapeHtml(part.tag)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="build-actions">
        <div class="build-actions-left">
          <button class="btn btn-ghost" id="btnResetPicks">Reset picks</button>
          <span class="build-note" id="buildNote">${remaining > 0 ? `Pick ${remaining} more part${remaining === 1 ? '' : 's'} to run the test.` : 'Ready to test your build.'}</span>
        </div>
        <button class="btn btn-primary" id="btnRunTest" ${selected.length !== 3 ? 'disabled' : ''}>Run test</button>
      </div>
    </section>
  `;
}

export function renderTest(container, state) {
  const planet = PLANETS[state.planetIndex];
  const roundNum = state.planetIndex + 1;
  const totalRounds = PLANETS.length;
  const parts = state.selectedParts.map(getPart).filter(Boolean);

  container.innerHTML = `
    <section class="test-screen" aria-labelledby="test-title">
      <div class="test-header">
        <p class="test-kicker">Mission ${roundNum} of ${totalRounds} &middot; ${escapeHtml(planet.name)}</p>
        <h2 class="test-title" id="test-title">Running the test...</h2>
        <p class="test-sub">Watching how your build handles: ${escapeHtml(planet.name)}</p>
      </div>

      <div class="sim-viewport" aria-label="Simulation view">
        <div class="sim-sky" style="background:${planet.sky};"></div>
        <div class="sim-hazard-layer" id="simHazards">
          ${planet.hazards.map(h => `<span class="sim-hazard" style="${h.style}">${h.icon}</span>`).join('')}
        </div>
        <div class="sim-status">
          <span class="sim-status-badge live" id="simStatusBadge">● TESTING</span>
          <span class="sim-status-badge">${escapeHtml(planet.field)}</span>
        </div>
        <div class="sim-bot" id="simBot">
          <span class="sim-bot-body" aria-hidden="true">${planet.botIcon}</span>
          <div class="sim-bot-parts" aria-label="Your parts">
            ${parts.map(p => `<span class="sim-bot-part" title="${escapeHtml(p.name)}">${p.icon}</span>`).join('')}
          </div>
          <div class="sim-bot-shadow"></div>
        </div>
        <div class="sim-ground">
          <div class="sim-ground-shape" style="background:${planet.ground};"></div>
        </div>
      </div>

      <div class="sim-log" aria-live="polite">
        <p class="sim-log-label">Test log</p>
        <div class="sim-log-entries" id="simLog">
          <p class="log-entry info">Deploying build to ${escapeHtml(planet.name)}...</p>
        </div>
      </div>
    </section>
  `;
}

export function renderResult(container, state, evaluation) {
  const planet = PLANETS[state.planetIndex];
  const roundNum = state.planetIndex + 1;
  const totalRounds = PLANETS.length;
  const parts = state.selectedParts.map(getPart).filter(Boolean);
  const isLast = state.planetIndex >= totalRounds - 1;

  container.innerHTML = `
    <section class="result-screen" aria-labelledby="result-title">
      <div class="result-top">
        <div class="result-verdict">
          <span class="verdict-badge ${evaluation.verdictClass}">${evaluation.verdictLabel}</span>
          <p class="result-planet-label">Mission ${roundNum} of ${totalRounds} &middot; ${escapeHtml(planet.name)}</p>
          <h2 class="result-title" id="result-title">${escapeHtml(verdictHeadline(evaluation.verdict, planet.name))}</h2>
          <div class="stars" aria-label="${evaluation.score} out of ${evaluation.total} stars">
            ${starsHtml(evaluation.score, evaluation.total)}
          </div>
          <p class="result-score-text">${evaluation.score} / ${evaluation.total} checks passed</p>

          <div class="result-build">
            <p class="result-build-label">Your build</p>
            <div class="result-build-parts">
              ${parts.map(p => `
                <span class="build-part-chip"><span class="chip-icon" aria-hidden="true">${p.icon}</span>${escapeHtml(p.name)}</span>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="result-report">
          <h3 class="report-title">What happened</h3>
          <div class="report-list">
            ${evaluation.results.map(r => `
              <div class="report-item ${r.passed ? 'good' : 'bad'}">
                <span class="report-icon" aria-hidden="true">${r.passed ? '✓' : '✕'}</span>
                <div class="report-item-body">
                  <p class="report-item-title">${escapeHtml(r.label)}</p>
                  <p class="report-item-text">${escapeHtml(r.text)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="science-note">
        <span class="science-note-icon" aria-hidden="true">💡</span>
        <div>
          <p class="science-note-label">The science</p>
          <p class="science-note-text"><strong>${escapeHtml(evaluation.mainLabel)}:</strong> ${escapeHtml(evaluation.mainScience)}</p>
        </div>
      </div>

      <div class="result-actions">
        <p class="result-actions-left">${isLast ? 'That was the final planet.' : `Next up: ${escapeHtml(PLANETS[state.planetIndex + 1].name)}`}</p>
        <div class="btn-row">
          <button class="btn btn-ghost" id="btnRetry">Try this planet again</button>
          <button class="btn btn-primary" id="btnNext">${isLast ? 'See mission summary' : 'Next planet'}</button>
        </div>
      </div>
    </section>
  `;
}

function verdictHeadline(verdict, planetName) {
  if (verdict === 'survived') return `${planetName}: Success!`;
  if (verdict === 'barely') return `${planetName}: Close call`;
  return `${planetName}: Build failed`;
}

export function renderSummary(container, state, rank) {
  const maxStars = PLANETS.length * 3;
  const rows = state.history.map((h) => {
    const planet = PLANETS.find(p => p.id === h.planetId);
    return `
      <div class="mission-row">
        <div class="mission-planet">
          <div class="mission-orb" style="background:${planet.orb};"></div>
          <div style="min-width:0;">
            <p class="mission-name">${escapeHtml(planet.name)}</p>
            <p class="mission-field">${escapeHtml(planet.field)}</p>
          </div>
        </div>
        <div class="mission-stars" aria-label="${h.score} out of 3 stars">${starsHtml(h.score, 3)}</div>
        <p class="mission-verdict ${h.verdictClass}">${h.verdictLabel}</p>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <section class="summary-screen" aria-labelledby="summary-title">
      <div class="summary-hero">
        <span class="summary-icon" aria-hidden="true">🪐</span>
        <p class="eyebrow" style="justify-content:center;">Mission complete</p>
        <h2 class="summary-title" id="summary-title">Your Planet Lab report</h2>
        <p class="summary-lead">You tested builds across ${PLANETS.length} planets. Each one followed a real science idea &mdash; and now you’ve seen them in action.</p>
      </div>

      <div class="summary-score-card">
        <div>
          <div class="summary-score-big">
            <span class="summary-score-num">${state.totalStars}</span>
            <span class="summary-score-denom">/ ${maxStars} stars</span>
          </div>
          <p class="summary-score-label">Total survival score</p>
        </div>
        <div class="summary-rank">
          <p class="summary-rank-badge">${escapeHtml(rank.title)}</p>
          <p class="summary-rank-sub">${escapeHtml(rank.sub)}</p>
        </div>
      </div>

      <div class="summary-missions" aria-label="Mission results">
        ${rows}
      </div>

      <div class="summary-actions">
        <button class="btn btn-primary" id="btnPlayAgain">Play again</button>
      </div>
    </section>
  `;
}
