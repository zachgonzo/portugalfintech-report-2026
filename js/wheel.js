// Renders the "Fintechs" ecosystem wheel (chapter 02) as an SVG donut,
// reading category/company data from data/ecosystem-wheel.json.
//
// To update the wheel for real 2026 data: regenerate that JSON file
// (e.g. export categories + startup names from Airtable) and keep the
// same shape — no HTML/CSS changes needed.

(function () {
  const svg = document.getElementById('ecosystemWheel');
  if (!svg) return;

  const SIZE = 600;
  const CENTER = SIZE / 2;
  const OUTER_R = 280;
  const INNER_R = 70;
  const NS = 'http://www.w3.org/2000/svg';

  function polar(radius, angleDeg) {
    const a = (angleDeg - 90) * (Math.PI / 180);
    return [CENTER + radius * Math.cos(a), CENTER + radius * Math.sin(a)];
  }

  function wedgePath(startAngle, endAngle) {
    const [x1, y1] = polar(OUTER_R, startAngle);
    const [x2, y2] = polar(OUTER_R, endAngle);
    const [x3, y3] = polar(INNER_R, endAngle);
    const [x4, y4] = polar(INNER_R, startAngle);
    const large = endAngle - startAngle > 180 ? 1 : 0;
    return [
      `M ${x1} ${y1}`,
      `A ${OUTER_R} ${OUTER_R} 0 ${large} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${INNER_R} ${INNER_R} 0 ${large} 0 ${x4} ${y4}`,
      'Z',
    ].join(' ');
  }

  function el(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
    if (text != null) node.textContent = text;
    return node;
  }

  function render(data) {
    const categories = data.categories || [];
    const step = 360 / categories.length;

    svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);
    svg.innerHTML = '';

    categories.forEach((cat, i) => {
      const start = i * step;
      const end = start + step;
      const mid = (start + end) / 2;

      // wedge
      svg.appendChild(el('path', {
        d: wedgePath(start, end),
        fill: cat.color || '#eee',
        stroke: '#fff',
        'stroke-width': 2,
      }));

      // category label (curved feel skipped for simplicity — placed along mid-radius)
      const [lx, ly] = polar(OUTER_R + 18, mid);
      const label = el('text', {
        x: lx, y: ly,
        'text-anchor': 'middle',
        'font-size': '10',
        'font-family': 'Inter, sans-serif',
        'font-weight': '700',
        fill: '#7a7263',
      }, cat.name);
      svg.appendChild(label);

      // company chips inside the wedge
      const companies = cat.companies || [];
      companies.forEach((name, ci) => {
        const r = INNER_R + 30 + ci * 42;
        if (r > OUTER_R - 20) return;
        const [cx, cy] = polar(r, mid);
        const chipW = 70, chipH = 22;
        svg.appendChild(el('rect', {
          x: cx - chipW / 2, y: cy - chipH / 2,
          width: chipW, height: chipH, rx: 11,
          fill: '#ffffff', stroke: '#d8d2c4',
        }));
        svg.appendChild(el('text', {
          x: cx, y: cy + 3,
          'text-anchor': 'middle',
          'font-size': '8',
          'font-family': 'Inter, sans-serif',
          fill: '#3a352b',
        }, name));
      });
    });

    // center badge
    svg.appendChild(el('circle', {
      cx: CENTER, cy: CENTER, r: INNER_R - 4,
      fill: '#ffffff', stroke: '#c9ab86', 'stroke-width': 1.5,
    }));
    const lines = (data.centerLabel || 'PORTUGAL\nFINTECH').split('\n');
    lines.forEach((line, i) => {
      svg.appendChild(el('text', {
        x: CENTER, y: CENTER - ((lines.length - 1) * 6) + i * 12 + 4,
        'text-anchor': 'middle',
        'font-size': '10',
        'font-family': 'Inter, sans-serif',
        'font-weight': '800',
        fill: '#392c22',
      }, line));
    });
  }

  fetch('data/ecosystem-wheel.json')
    .then(r => r.json())
    .then(render)
    .catch(err => {
      console.warn('Could not load ecosystem-wheel.json (are you opening index.html directly? run a local server instead):', err);
    });
})();
