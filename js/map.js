// ============================================
// INTERACTIVE ROUTE MAP
// Tariq & Brothers Transport Company
// SVG Animated Map — Pakistan & Afghanistan
// ============================================

(function() {
  'use strict';

  // Location coordinates on SVG viewBox (0 0 800 600)
  // Approximate geographic positions
  const LOCATIONS = {
    karachi:    { x: 110, y: 390, label: 'Karachi',    country: 'Pakistan',    num: 1 },
    chaman:     { x: 160, y: 240, label: 'Chaman',     country: 'Pakistan',    num: 2 },
    kandahar:   { x: 240, y: 190, label: 'Kandahar',   country: 'Afghanistan', num: 3 },
    torkham:    { x: 420, y: 155, label: 'Torkham',    country: 'Pakistan',    num: 4 },
    kabul:      { x: 490, y: 130, label: 'Kabul',      country: 'Afghanistan', num: 5 },
    portqasim:  { x: 165, y: 420, label: 'Port Qasim', country: 'Pakistan',    num: 6 },
    ghulamkhan: { x: 460, y: 215, label: 'Ghulam Khan',country: 'Pakistan',    num: 7 },
    khost:      { x: 540, y: 220, label: 'Khost',      country: 'Afghanistan', num: 8 },
  };

  const ROUTES = [
    {
      id: 'route1',
      name: 'Route 1: Karachi → Kandahar',
      color: '#1568D6',
      segments: ['karachi', 'chaman', 'kandahar'],
      description: 'Karachi → Chaman → Kandahar'
    },
    {
      id: 'route2',
      name: 'Route 2: Karachi → Kabul',
      color: '#00c6ff',
      segments: ['karachi', 'torkham', 'kabul'],
      description: 'Karachi → Torkham → Kabul'
    },
    {
      id: 'route3',
      name: 'Route 3: Port Qasim → Khost',
      color: '#f0a500',
      segments: ['portqasim', 'ghulamkhan', 'khost'],
      description: 'Port Qasim → Ghulam Khan → Khost'
    }
  ];

  function createMapSVG() {
    const container = document.getElementById('route-map-svg');
    if (!container) return;

    const svgNS = 'http://www.w3.org/2000/svg';

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 800 600');
    svg.setAttribute('xmlns', svgNS);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Animated transport route map showing Pakistan and Afghanistan');
    svg.style.cssText = 'width:100%;height:auto;max-height:520px;';

    // ---- Background ----
    const defs = document.createElementNS(svgNS, 'defs');

    // Gradient for background
    const bgGrad = document.createElementNS(svgNS, 'radialGradient');
    bgGrad.setAttribute('id', 'mapBg');
    bgGrad.setAttribute('cx', '50%'); bgGrad.setAttribute('cy', '50%'); bgGrad.setAttribute('r', '50%');
    addStop(svgNS, bgGrad, '0%', 'rgba(21,104,214,0.08)');
    addStop(svgNS, bgGrad, '100%', 'rgba(10,22,40,0)');
    defs.appendChild(bgGrad);

    // Glow filter
    const filter = document.createElementNS(svgNS, 'filter');
    filter.setAttribute('id', 'glow');
    const feGaussian = document.createElementNS(svgNS, 'feGaussianBlur');
    feGaussian.setAttribute('stdDeviation', '3');
    feGaussian.setAttribute('result', 'coloredBlur');
    const feMerge = document.createElementNS(svgNS, 'feMerge');
    ['coloredBlur', 'SourceGraphic'].forEach(inVal => {
      const node = document.createElementNS(svgNS, 'feMergeNode');
      node.setAttribute('in', inVal);
      feMerge.appendChild(node);
    });
    filter.appendChild(feGaussian);
    filter.appendChild(feMerge);
    defs.appendChild(filter);

    // Marker arrowhead
    ROUTES.forEach(route => {
      const marker = document.createElementNS(svgNS, 'marker');
      marker.setAttribute('id', `arrow-${route.id}`);
      marker.setAttribute('markerWidth', '8');
      marker.setAttribute('markerHeight', '8');
      marker.setAttribute('refX', '4');
      marker.setAttribute('refY', '4');
      marker.setAttribute('orient', 'auto');
      const arrowPath = document.createElementNS(svgNS, 'path');
      arrowPath.setAttribute('d', 'M0,0 L8,4 L0,8 Z');
      arrowPath.setAttribute('fill', route.color);
      marker.appendChild(arrowPath);
      defs.appendChild(marker);
    });

    svg.appendChild(defs);

    // ---- Map Background Shapes (Simplified Country Outlines) ----
    // Pakistan territory shape (simplified polygon)
    const pakistanPath = document.createElementNS(svgNS, 'path');
    pakistanPath.setAttribute('d',
      'M60,480 L80,430 L100,400 L110,390 L120,370 L115,340 L125,310 ' +
      'L130,280 L140,260 L150,240 L165,220 L180,200 L195,185 ' +
      'L220,165 L240,150 L270,140 L300,135 L330,130 L360,130 ' +
      'L390,135 L420,145 L440,155 L460,165 L475,180 ' +
      'L480,200 L470,220 L460,240 L450,260 L440,280 ' +
      'L430,310 L420,340 L410,370 L390,400 L370,420 ' +
      'L340,440 L300,455 L260,465 L220,470 L180,475 L140,478 Z'
    );
    pakistanPath.setAttribute('fill', 'rgba(21,104,214,0.12)');
    pakistanPath.setAttribute('stroke', 'rgba(21,104,214,0.3)');
    pakistanPath.setAttribute('stroke-width', '1.5');
    pakistanPath.setAttribute('stroke-dasharray', '4,3');
    svg.appendChild(pakistanPath);

    // Afghanistan territory shape (simplified)
    const afghPath = document.createElementNS(svgNS, 'path');
    afghPath.setAttribute('d',
      'M200,160 L240,145 L270,135 L310,130 L350,128 L380,125 L420,130 ' +
      'L450,135 L480,145 L510,130 L540,120 L580,115 L620,118 ' +
      'L650,125 L670,135 L680,150 L670,165 L650,175 L630,180 ' +
      'L620,195 L610,215 L600,235 L590,250 L570,260 L550,255 ' +
      'L530,245 L510,240 L490,245 L475,255 L465,245 L455,230 ' +
      'L445,215 L430,200 L415,185 L395,170 L370,160 L340,155 ' +
      'L310,153 L280,155 L255,160 L230,165 Z'
    );
    afghPath.setAttribute('fill', 'rgba(0,198,255,0.08)');
    afghPath.setAttribute('stroke', 'rgba(0,198,255,0.25)');
    afghPath.setAttribute('stroke-width', '1.5');
    afghPath.setAttribute('stroke-dasharray', '4,3');
    svg.appendChild(afghPath);

    // Country labels
    const countryLabels = [
      { text: 'PAKISTAN', x: 250, y: 380, color: 'rgba(21,104,214,0.6)' },
      { text: 'AFGHANISTAN', x: 500, y: 165, color: 'rgba(0,198,255,0.6)' }
    ];
    countryLabels.forEach(cl => {
      const t = document.createElementNS(svgNS, 'text');
      t.setAttribute('x', cl.x);
      t.setAttribute('y', cl.y);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-family', 'Poppins, sans-serif');
      t.setAttribute('font-size', '14');
      t.setAttribute('font-weight', '700');
      t.setAttribute('fill', cl.color);
      t.setAttribute('letter-spacing', '3');
      t.textContent = cl.text;
      svg.appendChild(t);
    });

    // ---- Grid Lines (subtle) ----
    const gridG = document.createElementNS(svgNS, 'g');
    gridG.setAttribute('opacity', '0.08');
    for (let x = 0; x <= 800; x += 80) {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x); line.setAttribute('y1', 0);
      line.setAttribute('x2', x); line.setAttribute('y2', 600);
      line.setAttribute('stroke', '#1568D6'); line.setAttribute('stroke-width', '0.5');
      gridG.appendChild(line);
    }
    for (let y = 0; y <= 600; y += 60) {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', 0); line.setAttribute('y1', y);
      line.setAttribute('x2', 800); line.setAttribute('y2', y);
      line.setAttribute('stroke', '#1568D6'); line.setAttribute('stroke-width', '0.5');
      gridG.appendChild(line);
    }
    svg.appendChild(gridG);

    // ---- Route Lines ----
    ROUTES.forEach((route, ri) => {
      const locs = route.segments.map(s => LOCATIONS[s]);

      for (let i = 0; i < locs.length - 1; i++) {
        const from = locs[i];
        const to = locs[i + 1];

        // Control point for curve
        const cpx = (from.x + to.x) / 2 + (ri - 1) * 30;
        const cpy = (from.y + to.y) / 2 - 40;

        const pathD = `M${from.x},${from.y} Q${cpx},${cpy} ${to.x},${to.y}`;

        // Shadow/glow path
        const glowPath = document.createElementNS(svgNS, 'path');
        glowPath.setAttribute('d', pathD);
        glowPath.setAttribute('stroke', route.color);
        glowPath.setAttribute('stroke-width', '6');
        glowPath.setAttribute('stroke-opacity', '0.2');
        glowPath.setAttribute('fill', 'none');
        glowPath.setAttribute('filter', 'url(#glow)');
        svg.appendChild(glowPath);

        // Main dotted route path
        const routePath = document.createElementNS(svgNS, 'path');
        routePath.setAttribute('id', `${route.id}-seg${i}`);
        routePath.setAttribute('d', pathD);
        routePath.setAttribute('stroke', route.color);
        routePath.setAttribute('stroke-width', '2.5');
        routePath.setAttribute('stroke-dasharray', '10,6');
        routePath.setAttribute('fill', 'none');
        routePath.setAttribute('marker-end', `url(#arrow-${route.id})`);
        routePath.setAttribute('opacity', '0.85');

        // Animated stroke dash offset
        const length = estimatePathLength(from, to);
        routePath.style.strokeDashoffset = length;
        routePath.style.animation = `drawRoute 2s ease ${ri * 0.5 + i * 0.3}s forwards`;

        svg.appendChild(routePath);

        // Animated dash travel (pulsing dots moving along path)
        const animPath = document.createElementNS(svgNS, 'path');
        animPath.setAttribute('d', pathD);
        animPath.setAttribute('stroke', route.color);
        animPath.setAttribute('stroke-width', '3');
        animPath.setAttribute('stroke-dasharray', '4,30');
        animPath.setAttribute('fill', 'none');
        animPath.setAttribute('opacity', '0.6');
        const dashAnim = document.createElementNS(svgNS, 'animate');
        dashAnim.setAttribute('attributeName', 'stroke-dashoffset');
        dashAnim.setAttribute('values', '34;0');
        dashAnim.setAttribute('dur', '1.5s');
        dashAnim.setAttribute('repeatCount', 'indefinite');
        animPath.appendChild(dashAnim);
        svg.appendChild(animPath);

        // ---- Airplane Icon (animateMotion) ----
        const airplaneG = document.createElementNS(svgNS, 'g');
        airplaneG.setAttribute('filter', 'url(#glow)');

        const airplane = document.createElementNS(svgNS, 'text');
        airplane.textContent = '✈';
        airplane.setAttribute('font-size', '20');
        airplane.setAttribute('fill', route.color);
        airplane.setAttribute('text-anchor', 'middle');
        airplane.setAttribute('dominant-baseline', 'middle');
        airplaneG.appendChild(airplane);

        const motionAnim = document.createElementNS(svgNS, 'animateMotion');
        motionAnim.setAttribute('dur', `${3 + ri * 0.8}s`);
        motionAnim.setAttribute('repeatCount', 'indefinite');
        motionAnim.setAttribute('rotate', 'auto');

        const mpath = document.createElementNS(svgNS, 'mpath');
        mpath.setAttributeNS('http://www.w3.org/1999/xlink', 'href', `#${route.id}-seg${i}`);
        motionAnim.appendChild(mpath);
        airplaneG.appendChild(motionAnim);
        svg.appendChild(airplaneG);
      }
    });

    // ---- Location Pins ----
    Object.entries(LOCATIONS).forEach(([key, loc]) => {
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'map-pin');
      g.setAttribute('cursor', 'pointer');

      // Pulse ring
      const pulse = document.createElementNS(svgNS, 'circle');
      pulse.setAttribute('cx', loc.x); pulse.setAttribute('cy', loc.y);
      pulse.setAttribute('r', '14');
      pulse.setAttribute('fill', 'none');
      pulse.setAttribute('stroke', '#1568D6');
      pulse.setAttribute('stroke-width', '2');
      pulse.setAttribute('opacity', '0.4');
      const pulseAnim = document.createElementNS(svgNS, 'animate');
      pulseAnim.setAttribute('attributeName', 'r');
      pulseAnim.setAttribute('values', '8;18;8');
      pulseAnim.setAttribute('dur', '2.5s');
      pulseAnim.setAttribute('repeatCount', 'indefinite');
      const pulseOpacity = document.createElementNS(svgNS, 'animate');
      pulseOpacity.setAttribute('attributeName', 'opacity');
      pulseOpacity.setAttribute('values', '0.6;0;0.6');
      pulseOpacity.setAttribute('dur', '2.5s');
      pulseOpacity.setAttribute('repeatCount', 'indefinite');
      pulse.appendChild(pulseAnim);
      pulse.appendChild(pulseOpacity);
      g.appendChild(pulse);

      // Pin circle
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', loc.x); circle.setAttribute('cy', loc.y);
      circle.setAttribute('r', '10');
      circle.setAttribute('fill', '#1568D6');
      circle.setAttribute('stroke', 'white');
      circle.setAttribute('stroke-width', '2');
      circle.setAttribute('filter', 'url(#glow)');
      g.appendChild(circle);

      // Number label
      const num = document.createElementNS(svgNS, 'text');
      num.setAttribute('x', loc.x); num.setAttribute('y', loc.y);
      num.setAttribute('text-anchor', 'middle');
      num.setAttribute('dominant-baseline', 'central');
      num.setAttribute('font-family', 'Poppins, sans-serif');
      num.setAttribute('font-size', '8');
      num.setAttribute('font-weight', '800');
      num.setAttribute('fill', 'white');
      num.textContent = loc.num;
      g.appendChild(num);

      // City label
      const labelY = loc.y > 350 ? loc.y + 22 : loc.y - 18;
      const label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', loc.x);
      label.setAttribute('y', labelY);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('font-family', 'Poppins, sans-serif');
      label.setAttribute('font-size', '10');
      label.setAttribute('font-weight', '700');
      label.setAttribute('fill', 'white');
      label.textContent = loc.label;
      g.appendChild(label);

      // Country sub-label
      const sublabel = document.createElementNS(svgNS, 'text');
      sublabel.setAttribute('x', loc.x);
      sublabel.setAttribute('y', labelY + 12);
      sublabel.setAttribute('text-anchor', 'middle');
      sublabel.setAttribute('font-family', 'Inter, sans-serif');
      sublabel.setAttribute('font-size', '8');
      sublabel.setAttribute('fill', 'rgba(255,255,255,0.55)');
      sublabel.textContent = loc.country;
      g.appendChild(sublabel);

      svg.appendChild(g);
    });

    // ---- Legend ----
    const legendG = document.createElementNS(svgNS, 'g');
    legendG.setAttribute('transform', 'translate(20, 20)');

    const legendBg = document.createElementNS(svgNS, 'rect');
    legendBg.setAttribute('width', '185'); legendBg.setAttribute('height', '95');
    legendBg.setAttribute('rx', '10');
    legendBg.setAttribute('fill', 'rgba(10,22,40,0.75)');
    legendBg.setAttribute('stroke', 'rgba(21,104,214,0.3)');
    legendBg.setAttribute('stroke-width', '1');
    legendG.appendChild(legendBg);

    const legendTitle = document.createElementNS(svgNS, 'text');
    legendTitle.setAttribute('x', '12'); legendTitle.setAttribute('y', '20');
    legendTitle.setAttribute('font-family', 'Poppins, sans-serif');
    legendTitle.setAttribute('font-size', '10');
    legendTitle.setAttribute('font-weight', '700');
    legendTitle.setAttribute('fill', 'white');
    legendTitle.textContent = '✈ Transport Routes';
    legendG.appendChild(legendTitle);

    ROUTES.forEach((route, i) => {
      const y = 36 + i * 20;
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', '20'); dot.setAttribute('cy', y);
      dot.setAttribute('r', '5');
      dot.setAttribute('fill', route.color);
      legendG.appendChild(dot);

      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', '30'); text.setAttribute('y', y + 4);
      text.setAttribute('font-family', 'Inter, sans-serif');
      text.setAttribute('font-size', '9');
      text.setAttribute('fill', 'rgba(255,255,255,0.8)');
      text.textContent = route.description;
      legendG.appendChild(text);
    });

    svg.appendChild(legendG);

    // Add CSS for route drawing animation
    const style = document.createElementNS(svgNS, 'style');
    style.textContent = `
      @keyframes drawRoute {
        to { stroke-dashoffset: 0; }
      }
      .map-pin circle { transition: r 0.3s ease; }
      .map-pin:hover circle:not(:first-child) { r: 13; }
    `;
    svg.appendChild(style);

    container.appendChild(svg);

    // Route card interaction
    document.querySelectorAll('.route-info-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.route-info-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });
  }

  function addStop(svgNS, grad, offset, color) {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    grad.appendChild(stop);
  }

  function estimatePathLength(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    return Math.sqrt(dx * dx + dy * dy) * 1.3;
  }

  // Initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createMapSVG);
  } else {
    createMapSVG();
  }

})();
