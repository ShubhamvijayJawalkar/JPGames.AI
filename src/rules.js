import { sumStats } from './data/parts.js';

export function evaluatePlanet(planet, partIds) {
  const stats = sumStats(partIds);
  const results = planet.checks.map((check) => {
    const passed = !!check.test(stats);
    return {
      id: check.id,
      label: check.label,
      passed,
      text: passed ? check.passText : check.failText,
      science: check.science
    };
  });

  const score = results.filter(r => r.passed).length;
  const total = results.length;

  let verdict, verdictClass, verdictLabel;
  if (score === total) {
    verdict = 'survived';
    verdictClass = 'survived';
    verdictLabel = 'SURVIVED';
  } else if (score >= 2) {
    verdict = 'barely';
    verdictClass = 'barely';
    verdictLabel = 'BARELY MADE IT';
  } else {
    verdict = 'wrecked';
    verdictClass = 'wrecked';
    verdictLabel = 'WRECKED';
  }

  // Pick the main science note: prefer the most relevant failed check, else the first pass.
  const main = results.find(r => !r.passed) || results[0];

  return { score, total, verdict, verdictClass, verdictLabel, results, stats, mainScience: main.science, mainLabel: main.label };
}

export function rankFor(totalStars, maxStars) {
  const pct = maxStars === 0 ? 0 : totalStars / maxStars;
  if (pct === 1) return { title: 'Master Scientist', sub: 'Perfect run. Every planet survived.' };
  if (pct >= 0.75) return { title: 'Planet Pro', sub: 'Strong science instincts. Most builds held up.' };
  if (pct >= 0.5) return { title: 'Field Researcher', sub: 'Solid start. A few tweaks could save more missions.' };
  return { title: 'Curious Explorer', sub: 'Great experiments. Try different parts to beat each planet.' };
}
