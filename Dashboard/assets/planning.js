/* Approved planning references; never use milestones as actual handicap observations. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const html = (tag, value, className) => {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (className) node.className = className;
    return node;
  };
  const svgNode = (tag, attributes, value) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attributes).forEach(([key, val]) => node.setAttribute(key, String(val)));
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const read = async path => {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Planning data unavailable');
    return response.json();
  };
  const monthLabel = month => new Date(`${month}-01T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });

  function renderMilestones(points) {
    if (!Array.isArray(points) || points.length < 2 || points.some(p => !Number.isFinite(p.index) || !/^\d{4}-\d{2}$/.test(p.month))) throw new Error('Invalid planning milestones');
    const svg = svgNode('svg', { viewBox: '0 0 420 220', role: 'img', 'aria-label': points.map(p => `${monthLabel(p.month)} ${p.index.toFixed(1)} ${p.kind === 'verified' ? 'verified' : 'planning reference'}`).join('; ') });
    const low = Math.floor(Math.min(...points.map(p => p.index)));
    const high = Math.ceil(Math.max(...points.map(p => p.index)));
    const y = value => 22 + (high - value) / Math.max(1, high - low) * 151;
    const x = i => 36 + i * 350 / (points.length - 1);
    for (let tick = low; tick <= high; tick++) {
      svg.append(svgNode('line', { x1: 30, y1: y(tick), x2: 396, y2: y(tick), class: 'milestone-grid' }),
        svgNode('text', { x: 24, y: y(tick) + 4, 'text-anchor': 'end', class: 'milestone-axis' }, tick));
    }
    svg.append(svgNode('path', { d: points.map((p, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(p.index)}`).join(' '), class: 'milestone-path' }));
    points.forEach((p, i) => {
      svg.append(svgNode('circle', { cx: x(i), cy: y(p.index), r: 4.5, class: p.kind === 'verified' ? 'milestone-verified' : 'milestone-planned' }),
        svgNode('text', { x: x(i), y: y(p.index) - 11, 'text-anchor': 'middle', class: 'milestone-value' }, p.index.toFixed(1)),
        svgNode('text', { x: x(i), y: 194, 'text-anchor': 'middle', class: 'milestone-axis' }, monthLabel(p.month)));
    });
    svg.append(svgNode('circle', { cx: 44, cy: 211, r: 4, class: 'milestone-verified' }),
      svgNode('text', { x: 54, y: 215, class: 'milestone-axis' }, 'Verified · Dec 3'),
      svgNode('line', { x1: 220, y1: 211, x2: 246, y2: 211, class: 'milestone-path' }),
      svgNode('text', { x: 252, y: 215, class: 'milestone-axis' }, 'Planning reference'));
    $('#milestones-chart').replaceChildren(svg);
  }

  function renderCadence(policy, roundMetrics) {
    const c = policy.monthly_cadence, start = c.effective_date.slice(0, 7), end = c.review_through.slice(0, 7);
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: policy.timezone, year: 'numeric', month: '2-digit' }).formatToParts(new Date());
    const currentMonth = `${today.find(part => part.type === 'year').value}-${today.find(part => part.type === 'month').value}`;
    const months = policy.index_planning_milestones.map(p => p.month).filter(month => month >= start && month <= end);
    const guidance = $('#standing-planning-cadence');
    guidance.replaceChildren(html('h3', 'Standing planning commitments'), html('p', `Protect one outdoor short-game session per week. From January 2027, plan about ${c.outdoor_18_hole_round_target} full outdoor 18-hole rounds and ${c.deliberate_practice_target} deliberate practice sessions per month. A round usually replaces one practice session; review the balance each Sunday. Adapt for family, travel, readiness and weather. Play for enjoyment and skill transfer, not to prove a handicap target.`));
    guidance.hidden = false;
    $('#cadence-target').textContent = `${c.outdoor_18_hole_round_target} rounds/month target · ${c.outdoor_18_hole_round_minimum} planning minimum · ${c.outdoor_18_hole_round_stretch} stretch · ${c.deliberate_practice_target} practice sessions/month`;
    const grid = $('#monthly-round-frequency'); grid.replaceChildren();
    const available = Array.isArray(roundMetrics?.rounds);
    months.forEach(month => {
      const future = month > currentMonth;
      // The post-round workflow supplies only eligible outdoor evidence to this file.
      // Count canonical full rounds, not simulator sessions or partial rounds.
      const count = available ? roundMetrics.rounds.filter(r => r.holes === 18 && typeof r.date === 'string' && r.date.slice(0, 7) === month).length : null;
      const card = html('article', undefined, 'round-frequency-month');
      card.append(html('span', `${monthLabel(month)} ${month.slice(0, 4)}`),
        html('strong', future || count === null ? '—' : `${count} / ${c.outdoor_18_hole_round_target}`),
        html('p', future ? 'Not started' : count === null ? 'Records unavailable' : 'Recorded rounds'));
      grid.append(card);
    });
  }

  Promise.allSettled([read('data/planning-policy.json?v=20261222'), read('data/round-metrics.json?v=20261222')]).then(([policy, rounds]) => {
    if (policy.status !== 'fulfilled') throw new Error('Planning policy unavailable');
    renderMilestones(policy.value.index_planning_milestones);
    renderCadence(policy.value, rounds.status === 'fulfilled' ? rounds.value : null);
  }).catch(() => {
    $('#milestones-chart').replaceChildren(html('p', 'Planning milestones unavailable.', 'count'));
    $('#monthly-round-frequency').replaceChildren(html('p', 'Round-frequency plan unavailable.', 'count'));
    $('#cadence-target').textContent = '';
  });
})();
