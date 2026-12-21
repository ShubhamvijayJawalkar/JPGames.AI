function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderTitle(container, ctx) {
  const { best, onStart } = ctx;
  container.innerHTML = `
    <section class="title-screen" aria-labelledby="title-main">
      <div class="title-copy">
        <p class="title-kicker">A descent adventure</p>
        <h1 class="title-main" id="title-main">CAVE<br><span class="accent">RUNNER</span></h1>
        <p class="title-lead">
          You are a cave runner descending into the unknown. Every tunnel forks. Every choice has a cost.
          Dodge traps, gather treasure, keep your torch alive, and see how deep you can go.
        </p>
        <div class="title-actions">
          <button class="btn btn-primary" id="btnStartRun">Start descent</button>
        </div>
        <div class="title-rules" aria-label="How to play">
          <span class="title-rule"><span class="title-rule-icon">🕳️</span> Choose a tunnel</span>
          <span class="title-rule"><span class="title-rule-icon">🩸</span> Manage health &amp; light</span>
          <span class="title-rule"><span class="title-rule-icon">💎</span> Collect treasure</span>
          <span class="title-rule"><span class="title-rule-icon">🏆</span> Beat your depth record</span>
        </div>
      </div>

      <div class="title-card">
        <div class="cave-illustration" aria-hidden="true">
          <div class="cave-rope"></div>
          <span class="cave-hero">🧗</span>
        </div>
        <p class="title-card-label">Expedition log</p>
        <p class="title-card-text">
          The caves shift after every storm. No two descents are the same. Past runners left behind maps,
          broken ropes, and warnings carved into the stone.
        </p>
        <div class="best-line">
          <span>YOUR BEST</span>
          <strong>${best.depth} m · ${best.treasure}💎</strong>
        </div>
      </div>
    </section>
  `;
  container.querySelector('#btnStartRun')?.addEventListener('click', onStart);
}

export function renderPlay(container, state, onChoose) {
  const pct = Math.min(100, (state.depth / state.goal) * 100);
  const c = state.current;

  container.innerHTML = `
    <section class="play-screen" aria-labelledby="encounter-title">
      <div class="play-header">
        <div>
          <p class="play-kicker">Descent in progress</p>
          <h2 class="play-title">Choose your path</h2>
          <p class="play-sub">Depth ${state.depth} m / ${state.goal} m · Turn ${state.turns + 1}</p>
        </div>
        <div class="depth-track-wrap">
          <div class="depth-track-label"><span>SURFACE</span><strong>${state.depth} m</strong><span>THE DEEP</span></div>
          <div class="depth-track" role="progressbar" aria-valuenow="${state.depth}" aria-valuemin="0" aria-valuemax="${state.goal}" aria-label="Descent depth">
            <div class="depth-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <div class="stat-bar" aria-label="Runner stats">
        ${stat('hp', '🩸', 'Health', state.hp, state.maxHp)}
        ${stat('light', '🔦', 'Torch', state.light, state.maxLight)}
        ${stat('gear', '🎒', 'Gear', state.gear, state.maxGear)}
        <div class="stat treasure">
          <div class="stat-top"><span class="stat-label">Treasure</span><span class="stat-icon">💎</span></div>
          <p class="stat-value">${state.treasure}</p>
          <div class="stat-track"><div class="stat-fill" style="width:${Math.min(100, state.treasure * 20)}%"></div></div>
        </div>
      </div>

      <article class="encounter">
        <div class="encounter-head">
          <div class="encounter-icon" aria-hidden="true">${c.icon}</div>
          <div>
            <p class="encounter-tag">${escapeHtml(c.tag)}</p>
            <h3 class="encounter-title" id="encounter-title">${escapeHtml(c.title)}</h3>
          </div>
        </div>
        <p class="encounter-story">${c.story}</p>
        <div class="choices">
          ${c.choices.map((choice, i) => {
            const needsGear = choice.outcome.gear < 0 && state.gear < Math.abs(choice.outcome.gear);
            const riskClass = `risk-${choice.risk}`;
            return `
              <button class="choice-card" data-choice-index="${i}" ${needsGear ? 'disabled' : ''} aria-label="${escapeHtml(choice.label)}">
                <span class="choice-num">${String.fromCharCode(65 + i)}</span>
                <span class="choice-body">
                  <span class="choice-label">${escapeHtml(choice.label)}${needsGear ? ' — needs gear' : ''}</span>
                  <span class="choice-hint">${escapeHtml(choice.hint)}</span>
                </span>
                <span class="choice-risk ${riskClass}">${choice.risk}</span>
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <p class="play-note">Tip: risky choices go deeper. Safe choices preserve health and light.</p>
    </section>
  `;

  container.querySelectorAll('[data-choice-index]').forEach(btn => {
    btn.addEventListener('click', () => onChoose(Number(btn.getAttribute('data-choice-index'))));
  });
}

function stat(cls, icon, label, value, maxValue) {
  const pct = Math.max(0, Math.min(100, (value / maxValue) * 100));
  return `
    <div class="stat ${cls}">
      <div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon}</span></div>
      <p class="stat-value">${value}<small> / ${maxValue}</small></p>
      <div class="stat-track"><div class="stat-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

export function renderOutcome(container, state, onContinue) {
  const o = state.lastOutcome;
  if (!o) return;

  container.innerHTML = `
    <section class="outcome-screen" aria-labelledby="outcome-title">
      <article class="outcome-card ${o.quality === 'good' ? 'good' : 'bad'}">
        <span class="outcome-badge ${o.quality === 'good' ? 'good' : 'bad'}">${o.quality === 'good' ? 'Good choice' : 'Costly choice'}</span>
        <h2 class="outcome-title" id="outcome-title">${escapeHtml(o.title)}</h2>
        <p class="outcome-text">${escapeHtml(o.text)}</p>
        <div class="delta-list">
          ${o.deltas.map(d => `<span class="delta ${d.kind}">${escapeHtml(d.label)}</span>`).join('')}
        </div>
      </article>

      <div class="journey">
        <p class="journey-title">Recent steps</p>
        <div class="journey-list">
          ${state.journey.slice().reverse().map(j => `
            <div class="journey-item"><span class="journey-depth">${j.depth} m</span><span>${escapeHtml(j.text)}</span></div>
          `).join('')}
        </div>
      </div>

      <div class="outcome-actions" style="margin-top:20px;">
        <span class="outcome-hint">Your choice: ${escapeHtml(o.choiceLabel)}</span>
        <button class="btn btn-primary" id="btnContinue">${o.final ? 'Face the final chamber' : 'Continue deeper'}</button>
      </div>
    </section>
  `;

  container.querySelector('#btnContinue')?.addEventListener('click', onContinue);
}

export function renderEnd(container, state, best, handlers) {
  const won = state.won;
  container.innerHTML = `
    <section class="end-screen" aria-labelledby="end-title">
      <div class="end-hero">
        <span class="end-icon" aria-hidden="true">${won ? '🏆' : '💀'}</span>
        <p class="title-kicker" style="justify-content:center;">${won ? 'Expedition complete' : 'Expedition ended'}</p>
        <h2 class="end-title ${won ? 'win' : 'loss'}" id="end-title">${won ? 'You reached the deep' : 'The cave won'}</h2>
        <p class="end-lead">${escapeHtml(state.endReason)} You descended ${state.depth} m in ${state.turns} choices and collected ${state.treasure} treasure.</p>
      </div>

      ${state.newRecord ? `<div class="record-banner">★ NEW DEPTH RECORD: ${state.depth} m ★</div>` : ''}

      <div class="end-stats">
        <div class="end-stat"><p class="end-stat-value">${state.depth} m</p><p class="end-stat-label">Depth reached</p></div>
        <div class="end-stat"><p class="end-stat-value">${state.treasure}</p><p class="end-stat-label">Treasure</p></div>
        <div class="end-stat"><p class="end-stat-value">${state.turns}</p><p class="end-stat-label">Choices made</p></div>
        <div class="end-stat"><p class="end-stat-value">${best.depth} m</p><p class="end-stat-label">Best depth</p></div>
      </div>

      <div class="end-actions">
        <button class="btn btn-primary" id="btnAgain">Descend again</button>
        <button class="btn btn-ghost" id="btnTitle">Back to title</button>
      </div>
    </section>
  `;

  container.querySelector('#btnAgain')?.addEventListener('click', handlers.onAgain);
  container.querySelector('#btnTitle')?.addEventListener('click', handlers.onTitle);
}

export function showToast(message) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}
