/* Laboratorio de regresión. Las escenas se dibujan con sus propios datos, sin dependencias. */
(() => {
  'use strict';

  const lab = document.getElementById('rl-lab');
  if (!lab) return;

  // Bloque I, 02:00–03:08. Un par [artículos, minutos] por pedido, en el orden del vídeo.
  const orders = [[2, 11], [3, 11], [4, 12], [4, 16], [5, 15], [6, 19]];
  const center = { x: 4, y: 14 };
  const videoSlope = 2;
  const months = ['Octubre', 'Noviembre', 'Diciembre'];
  const videoErrors = [[200, 100], [-400, -200], [600, 300]];
  const number = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2, useGrouping: 'always' });
  const fmt = n => number.format(Math.abs(n) < 1e-8 ? 0 : n).replace('-', '−');
  const signed = n => (n > 0 ? '+' : '') + fmt(n);
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  const orderTime = (x, slope) => center.y + slope * (x - center.x);
  const sumSquares = slope => orders.reduce((sum, [x, y]) => sum + (y - orderTime(x, slope)) ** 2, 0);
  const simpleSales = ad => 5000 + 3 * ad;
  const multipleSales = (s, price = s.price) => 5000 + 3 * s.ad - 200 * price + 800 * s.team + 15 * s.clients;
  const mae = (s, model) => months.reduce((sum, _, i) => sum + Math.abs(s[model + i]), 0) / months.length;
  const icons = {
    ajuste: '<path d="M3 17 20 7M7 16v-5m5 3V9m5 1V5"/><circle cx="7" cy="10" r="1"/>',
    prediccion: '<path d="m3 17 17-9m-6 10v-6"/><path d="m14 8 3 3-3 3-3-3z"/>',
    ventas: '<path d="m3 17 17-8m-6 2v-6"/><circle cx="14" cy="4" r="1.5"/>',
    multiple: '<path d="M3 19h18M5 16v-6h3v6m2-6V6h3v4m2 3V8h3v5"/>',
    validacion: '<path d="M2 12h20M5 12V6h3v6m2 0v6h3v-6m2 0V4h3v8"/>',
    play: '<path d="m7 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" stroke="none"/>',
    reset: '<path d="M5 9a7 7 0 1 1-.2 6M5 4v5h5"/>'
  };
  const icon = key => '<svg class="rl-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>';
  const field = (key, label, min, max, step, unit, limits = false) => ({ key, label, min, max, step, unit, limits });
  const metric = (label, unit) => ({ label, unit });
  const monthFields = months.flatMap((month, i) => [
    { ...field('simple' + i, 'Modelo simple', -1000, 1000, 10, '€'), month: i },
    { ...field('multiple' + i, 'Modelo múltiple', -1000, 1000, 10, '€'), month: i }
  ]);
  const errorDefaults = {};
  videoErrors.forEach(([simple, multiple], i) => {
    errorDefaults['simple' + i] = simple;
    errorDefaults['multiple' + i] = multiple;
  });

  const scenes = [
    {
      id: 'ajuste', tab: 'Ajuste', title: 'Gira la recta',
      source: 'Bloque I · Almacén · 02:24',
      lead: 'Arrastra el extremo de la recta o cambia la pendiente. Los seis pedidos y su centro quedan fijos.',
      axis: 'Tiempo de preparación (min)', fields: [field('slope', 'Pendiente', 0, 3, .05, 'min/artículo', true)],
      metrics: [metric('Suma de cuadrados', 'min²')], initial: { slope: 1 },
      frames: () => [{ slope: 0 }, { slope: 2 }, { slope: 3 }, { slope: 2 }],
      draw: drawFit
    },
    {
      id: 'prediccion', tab: 'Predicción', title: 'Una regla para otro pedido',
      source: 'Bloque I · Almacén · 02:44', tone: 'light',
      lead: 'Elige cuántos artículos lleva el pedido. Puedes pulsar en el gráfico o usar el control.',
      axis: 'Tiempo de preparación (min)', fields: [field('items', 'Artículos por pedido', 2, 6, 1, 'art.', true)],
      metrics: [metric('Tiempo estimado', 'min')], initial: { items: 4 },
      frames: () => [2, 3, 4, 5, 6, 5].map(items => ({ items })), draw: drawPrediction
    },
    {
      id: 'ventas', tab: 'Ventas y residuos', title: 'Del dato observado al residuo',
      source: 'Miniclase · Ventas · 00:09', tone: 'light',
      lead: 'Cambia la inversión publicitaria o arrastra el punto observado. El segmento vertical mide la diferencia entre la venta observada y su estimación.',
      axis: 'Ventas mensuales (€)',
      fields: [field('ad', 'Publicidad', 0, 3000, 10, '€'), field('observed', 'Ventas observadas', 5000, 15000, 10, '€')],
      metrics: [metric('Venta estimada', '€'), metric('Residuo', '€')], initial: { ad: 2000, observed: 11600 },
      frames: () => [{ ad: 1500 }, { ad: 2000, observed: 11000 }, { observed: 10400 }, { observed: 11600 }],
      draw: drawSales
    },
    {
      id: 'multiple', tab: 'Modelo múltiple', title: 'Cuatro predictores, una estimación',
      source: 'Miniclase · Ventas · 00:44',
      lead: 'Descompón las ventas estimadas en cuatro aportaciones o explora cómo varían con el precio.',
      axis: 'Ventas mensuales (€)',
      fields: [field('ad', 'Publicidad', 0, 5000, 10, '€'), field('price', 'Precio', 19, 22, .1, '€'),
        field('team', 'Comerciales', 0, 10, 1, ''), field('clients', 'Clientes activos', 0, 300, 10, '')],
      metrics: [metric('Ventas estimadas', '€')], initial: { ad: 2000, price: 20, team: 3, clients: 100 },
      frames: () => [{ ad: 2000, price: 20, team: 3, clients: 100 }, { price: 21 }, { ad: 2500 }, { team: 4 }, { clients: 150 }],
      draw: drawMultiple
    },
    {
      id: 'validacion', tab: 'Validación temporal', title: 'Pon a prueba los dos modelos',
      source: 'Miniclase · Ventas · 01:22',
      lead: 'El ejemplo reserva enero–septiembre para el ajuste y octubre–diciembre para la prueba. Elige un mes y cambia sus errores.',
      axis: 'Error mensual (€)', fields: monthFields,
      metrics: [metric('MAE simple', '€'), metric('MAE múltiple', '€')], initial: errorDefaults,
      frames: view => [[-600, 400], [0, 0], videoErrors[view.month]].map(([simple, multiple]) => ({
        ['simple' + view.month]: simple, ['multiple' + view.month]: multiple
      })),
      draw: drawValidation
    }
  ];

  const template = document.getElementById('rl-scene');
  const tabs = lab.querySelector('.rl-tabs');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active;
  let playback = null;

  function makeButton(text, handler) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', handler);
    return button;
  }

  function buildView(scene) {
    const el = template.content.firstElementChild.cloneNode(true);
    const get = cls => el.querySelector('.rl-' + cls);
    el.hidden = true;
    el.id = 'rl-panel-' + scene.id;
    el.dataset.scene = scene.id;
    el.dataset.tone = scene.tone || 'dark';
    const tab = makeButton('', () => activate(view));
    tab.innerHTML = icon(scene.id) + scene.tab;
    tab.className = 'rl-tab';
    tab.id = 'rl-tab-' + scene.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', el.id);
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
    el.setAttribute('aria-labelledby', tab.id);
    tabs.append(tab);

    const view = {
      scene, el, tab, state: { ...scene.initial }, month: 0, mode: 'aportes', fields: new Map(),
      chart: get('chart'), equation: get('equation'), legend: get('legend'), reading: get('reading'),
      controls: get('controls'), detail: get('detail'), status: get('sr'), play: get('play'),
      metricNumbers: [], get
    };
    get('source').textContent = scene.source;
    get('title').textContent = scene.title;
    get('lead').textContent = scene.lead;
    get('axis-title').textContent = scene.axis;
    const metrics = get('metrics');
    scene.metrics.forEach(({ label, unit }) => {
      const div = document.createElement('div');
      div.innerHTML = '<span class="rl-metric-label"></span><strong class="rl-metric-value"><span></span> <small></small></strong>';
      div.firstElementChild.textContent = label;
      div.querySelector('small').textContent = unit;
      view.metricNumbers.push(div.querySelector('strong span'));
      metrics.append(div);
    });
    get('reset').innerHTML = icon('reset') + 'Restablecer';
    get('reset').addEventListener('click', () => reset(view));
    view.play.addEventListener('click', () => togglePlay(view));
    playLabel(view, 'Reproducir');
    buildSceneTools(view);
    scene.fields.forEach(spec => buildSlider(view, spec));
    setupPointer(view);
    lab.append(el);
    return view;
  }

  function buildSlider(view, spec) {
    const group = document.createElement('div');
    group.className = 'rl-field';
    const id = 'rl-' + view.scene.id + '-' + spec.key;
    group.innerHTML = '<label><span></span><span class="rl-field-value" aria-hidden="true"></span></label><input type="range">';
    const label = group.querySelector('label');
    label.htmlFor = id;
    label.firstElementChild.textContent = spec.label;
    const input = group.querySelector('input');
    input.id = id;
    input.min = spec.min;
    input.max = spec.max;
    input.step = spec.step;
    if (spec.month !== undefined) input.setAttribute('aria-label', months[spec.month] + ' · ' + spec.label);
    if (spec.limits) {
      const limits = document.createElement('div');
      limits.className = 'rl-limits';
      limits.setAttribute('aria-hidden', 'true');
      limits.innerHTML = '<span>' + fmt(spec.min) + '</span><span>' + fmt(spec.max) + '</span>';
      group.append(limits);
    }
    input.addEventListener('input', () => setValue(view, spec.key, Number(input.value)));
    input.addEventListener('change', () => announce(view));
    view.fields.set(spec.key, { spec, group, input, value: label.lastElementChild });
    view.controls.append(group);
  }

  function segments(parent, label, options, onSelect) {
    const group = document.createElement('div');
    group.className = 'rl-segments';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const buttons = options.map((name, i) => {
      const button = makeButton(name, () => onSelect(i));
      group.append(button);
      return button;
    });
    parent.append(group);
    return buttons;
  }

  function buildSceneTools(view) {
    const id = view.scene.id;
    if (id === 'ajuste' || id === 'prediccion') {
      const rows = orders.map(([x, y], i) => '<tr><th scope="row">' + (i + 1) + '</th><td>' + x + '</td><td>' + y + '</td></tr>').join('');
      view.get('data').innerHTML = '<details><summary>Consultar los seis pedidos</summary><table aria-label="Datos simulados del almacén"><thead><tr><th scope="col">Pedido</th><th scope="col">Artículos</th><th scope="col">Tiempo (min)</th></tr></thead><tbody>' + rows + '</tbody></table></details>';
    }
    if (id === 'ajuste') {
      view.detail.innerHTML = '<p class="rl-detail-title">Error según la pendiente</p><svg class="rl-loss" role="img"></svg>';
      const best = makeButton('Ver el mínimo', () => { setValue(view, 'slope', videoSlope); announce(view); });
      best.className = 'rl-preset';
      view.detail.append(best);
    }
    if (id === 'prediccion') {
      view.detail.innerHTML = '<p class="rl-detail-title">Regla del vídeo</p><p class="rl-equation-block">Tiempo = 6 + 2 × artículos</p>';
    }
    if (id === 'ventas') {
      view.detail.innerHTML = '<p class="rl-detail-title">Residuo al cuadrado</p><p class="rl-equation-block"></p>';
    }
    if (id === 'multiple') {
      view.modeButtons = segments(view.get('chart-options'), 'Vista del modelo múltiple', ['Aportaciones', 'Corte por precio'], i => {
        cancelPlay();
        view.mode = i === 0 ? 'aportes' : 'precio';
        render(view);
        announce(view);
      });
      view.detail.innerHTML = '<p class="rl-detail-title">Ecuación de ventas</p><p class="rl-equation-block">ŷ = 5.000 + 3A − 200P + 800C + 15N</p><p class="rl-extra-text">A publicidad · P precio · C comerciales · N clientes activos</p>';
    }
    if (id === 'validacion') {
      view.controls.innerHTML = '<span class="rl-controls-title">Mes de prueba</span>';
      view.monthButtons = segments(view.controls, 'Mes cuyos errores se editan', months.map(m => m.slice(0, 3)), i => selectMonth(view, i));
      view.detail.innerHTML = '<p class="rl-detail-title">Error absoluto medio (MAE)</p><p class="rl-equation-block">MAE = (|e₁| + |e₂| + |e₃|) / 3</p><p class="rl-extra-text">Estos resultados describen únicamente los tres meses simulados de prueba.</p>';
    }
  }

  function selectMonth(view, i) {
    cancelPlay();
    view.month = i;
    render(view);
    announce(view);
  }

  function activate(view, focus = false) {
    if (active !== view) {
      cancelPlay();
      if (active) {
        active.el.hidden = true;
        active.tab.tabIndex = -1;
        active.tab.setAttribute('aria-selected', 'false');
      }
      active = view;
      view.el.hidden = false;
      view.tab.tabIndex = 0;
      view.tab.setAttribute('aria-selected', 'true');
      render(view);
    }
    if (focus) view.tab.focus();
  }

  function snap(value, spec) {
    const steps = Math.round((clamp(value, spec.min, spec.max) - spec.min) / spec.step);
    return Number((spec.min + steps * spec.step).toFixed(4));
  }

  function setValue(view, key, value) {
    cancelPlay();
    const next = snap(value, view.fields.get(key).spec);
    if (view.state[key] === next) return;
    view.state[key] = next;
    render(view);
  }

  function reset(view) {
    cancelPlay();
    view.state = { ...view.scene.initial };
    view.month = 0;
    view.mode = 'aportes';
    render(view);
    announce(view, 'Ejemplo restablecido. ');
  }

  function render(view) {
    for (const [key, { spec, group, input, value }] of view.fields) {
      const n = view.state[key];
      group.hidden = spec.month !== undefined && spec.month !== view.month;
      const label = fmt(n) + (spec.unit ? ' ' + spec.unit : '');
      input.value = String(n);
      input.style.setProperty('--fill', (100 * (n - spec.min) / (spec.max - spec.min)) + '%');
      input.setAttribute('aria-valuetext', label);
      value.textContent = label;
    }
    view.monthButtons?.forEach((b, i) => b.setAttribute('aria-pressed', String(i === view.month)));
    view.modeButtons?.forEach((b, i) => b.setAttribute('aria-pressed', String((i === 0) === (view.mode === 'aportes'))));
    view.scene.draw(view);
  }

  function readout(view, values, equation, reading) {
    values.forEach((value, i) => { view.metricNumbers[i].textContent = value; });
    view.equation.textContent = equation;
    view.reading.textContent = reading;
  }

  function announce(view, prefix = '') {
    view.status.textContent = prefix + view.scene.metrics.map((m, i) => m.label + ' ' + view.metricNumbers[i].textContent + ' ' + m.unit).join('. ') + '. ' + view.reading.textContent;
  }

  function legend(view, entries) {
    const key = entries.map(e => e.join(' ')).join('|');
    if (view.legend.dataset.key === key) return;
    view.legend.dataset.key = key;
    view.legend.innerHTML = entries.map(([mark, name]) => '<span><i aria-hidden="true" class="rl-key" data-mark="' + mark + '"></i>' + name + '</span>').join('');
  }

  function line(x1, y1, x2, y2, cls) {
    return '<line class="' + cls + '" x1="' + x1 + '" x2="' + x2 + '" y1="' + y1 + '" y2="' + y2 + '"/>';
  }
  function dot(cx, cy, r, cls) {
    return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
  }
  function diamond(x, y, r = 6) {
    return '<path class="rl-diamond" d="M' + x + ' ' + (y-r) + 'l' + r + ' ' + r + ' -' + r + ' ' + r + ' -' + r + ' -' + r + 'Z"/>';
  }
  function label(x, y, content, anchor = 'middle', cls = 'rl-tick') {
    return '<text class="' + cls + '" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '">' + content + '</text>';
  }
  function valueTag(f, px, py, text) {
    const w = 17 + text.length * 7.6, h = 22;
    const left = px + 13 + w < f.right ? px + 13 : px - 13 - w;
    const top = clamp(py - h/2, f.top - 4, f.bottom - h + 4);
    return '<g aria-hidden="true"><rect class="rl-tag-bg" x="' + left + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="4"/>' +
      label(left + w/2, top + 15.5, text, 'middle', 'rl-chart-label') + '</g>';
  }
  function dragTarget(x, y, key) {
    return '<circle data-drag="' + key + '" cx="' + x + '" cy="' + y + '" r="19" fill="transparent"/>';
  }

  function axes(view, { xRange, yRange, xTicks, yTicks, xLabel, xFormat = fmt, showXGrid = true, left = 44 }) {
    const width = Math.max(150, view.chart.clientWidth);
    const height = Math.max(140, view.chart.clientHeight);
    const right = width - 18, top = 16, bottom = height - 48;
    const [xa, xb] = xRange, [ya, yb] = yRange;
    const x = n => left + (n-xa) * (right-left) / (xb-xa);
    const y = n => bottom - (n-ya) * (bottom-top) / (yb-ya);
    view.chart.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    const grid = [];
    for (const t of yTicks) {
      grid.push(line(left, y(t), right, y(t), t === 0 ? 'rl-axis' : 'rl-grid'), label(left-8, y(t)+4, fmt(t), 'end'));
    }
    for (const t of xTicks) {
      if (showXGrid) grid.push(line(x(t), top, x(t), bottom, 'rl-grid'));
      grid.push(label(x(t), bottom+19, xFormat(t)));
    }
    grid.push(line(left, top, left, bottom, 'rl-axis'), line(left, bottom, right, bottom, 'rl-axis'));
    if (xLabel) grid.push(label(right, height-6, xLabel, 'end'));
    const frame = { x, y, left, right, top, bottom, width, height, grid: grid.join(''),
      fromX: px => xa + (px-left)*(xb-xa)/(right-left),
      fromY: py => ya + (bottom-py)*(yb-ya)/(bottom-top) };
    view.frame = frame;
    return frame;
  }

  function finishChart(view, frame, marks, description) {
    view.chart.setAttribute('aria-label', description);
    view.chart.innerHTML = frame.grid + marks.join('');
  }

  function orderAxes(view) {
    return axes(view, { xRange: [1.6, 6.4], yRange: [6, 22], xTicks: [2,3,4,5,6], yTicks: [6,10,14,18,22], xLabel: 'Artículos por pedido', left: 36 });
  }

  function orderLine(f, slope) {
    return line(f.left, f.y(orderTime(1.6, slope)), f.right, f.y(orderTime(6.4, slope)), 'rl-line');
  }

  function drawFit(view) {
    const b = view.state.slope, sse = sumSquares(b);
    const f = orderAxes(view), marks = [];
    for (const [x, y] of orders) marks.push(line(f.x(x), f.y(y), f.x(x), f.y(orderTime(x, b)), 'rl-residual'));
    marks.push(orderLine(f, b));
    for (const [x, y] of orders) marks.push(dot(f.x(x), f.y(y), 4.9, 'rl-dot'));
    marks.push(diamond(f.x(center.x), f.y(center.y)));
    const handleX = 6.25, hx = f.x(handleX), hy = f.y(orderTime(handleX, b));
    marks.push(dot(hx, hy, 8, 'rl-halo'), dot(hx, hy, 3.2, 'rl-diamond'), dragTarget(hx, hy, 'slope'));
    finishChart(view, f, marks, 'Seis pedidos y una recta con pendiente ' + fmt(b) + '. Suma de residuos al cuadrado ' + fmt(sse) + ' minutos cuadrados.');
    legend(view, [['dot','Pedido'], ['line','Recta'], ['residual','Residuo'], ['estimate','Centro fijo']]);
    let reading = 'La recta gira alrededor de 4 artículos y 14 minutos. Cada segmento vertical mide la diferencia entre un tiempo observado y el que estima la recta.';
    if (b === 0) reading = 'La recta horizontal estima 14 minutos para todos los pedidos. Al elevar cada residuo al cuadrado y sumar los seis resultados se obtienen 52 min².';
    if (b === videoSlope) reading = 'Con 2 minutos por artículo, la suma alcanza su mínimo de 12 min² para estos seis pedidos.';
    if (b > videoSlope) reading = 'Al superar los 2 minutos por artículo, la recta se inclina más y el error total vuelve a subir. Ahora suma ' + fmt(sse) + ' min².';
    const slopeTerm = b === 0 ? '' : ' + ' + (b === 1 ? '' : fmt(b)) + 'x';
    readout(view, [fmt(sse)], 'ŷ = ' + fmt(orderTime(0,b)) + slopeTerm, reading);
    drawLoss(view, b, sse);
  }

  function drawLoss(view, slope, sse) {
    const svg = view.detail.querySelector('svg');
    const w = Math.max(120, svg.clientWidth), h = 82, x = b => 27 + (w-41)*b/3, y = sum => 56 - (sum-12)*.95;
    const points = Array.from({ length: 61 }, (_, i) => x(i/20) + ',' + y(sumSquares(i/20))).join(' ');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('aria-label', 'Suma de cuadrados frente a pendiente. En ' + fmt(slope) + ', el valor es ' + fmt(sse) + '. El mínimo se alcanza en 2.');
    svg.innerHTML = line(x(0), y(12), x(3), y(12), 'rl-grid') + line(x(2), 8, x(2), y(12), 'rl-grid') +
      label(20, y(52)+4, '52', 'end') + label(20, y(12)+4, '12', 'end') +
      '<polyline class="rl-line" points="' + points + '"/>' + [0,2,3].map(b => label(x(b), 76, b)).join('') +
      dot(x(slope), y(sse), 7.5, 'rl-halo') + diamond(x(slope), y(sse), 4.5);
  }

  function drawPrediction(view) {
    const n = view.state.items, estimate = orderTime(n, videoSlope);
    const observed = orders.filter(([x]) => x === n).map(([, y]) => y);
    const f = orderAxes(view);
    const marks = [line(f.x(n), f.bottom, f.x(n), f.y(estimate), 'rl-guide'), orderLine(f, videoSlope)];
    for (const [x, y] of orders) {
      if (x === n) {
        marks.push(dot(f.x(x), f.y(y), 8, 'rl-halo'));
        marks.push(line(f.x(x), f.y(y), f.x(x), f.y(estimate), 'rl-residual'));
      }
    }
    for (const [x, y] of orders) marks.push(dot(f.x(x), f.y(y), 4.9, 'rl-dot'));
    marks.push(diamond(f.x(n), f.y(estimate), 6.7), valueTag(f, f.x(n), f.y(estimate), fmt(estimate) + ' min'));
    if (observed.length > 1) {
      for (const y of observed) marks.push(label(f.x(n)-13, f.y(y)+4, y + ' min', 'end', 'rl-observed-label'));
    }
    const reading = observed.length === 2
      ? 'Los dos pedidos de 4 artículos tardaron 12 y 16 minutos. La recta estima 14 minutos para un pedido de ese tamaño.'
      : 'Para ' + n + ' artículos, el pedido observado tardó ' + observed[0] + ' min. Su residuo es ' + signed(observed[0] - estimate) + ' min.';
    finishChart(view, f, marks, 'Recta de predicción. Para ' + n + ' artículos se estiman ' + estimate + ' minutos. ' + reading);
    legend(view, [['dot','Pedido observado'], ['line','Recta'], ['estimate','Predicción'], ['residual','Residuo']]);
    readout(view, [fmt(estimate)], 'ŷ = 6 + 2 × ' + n, reading);
  }

  function drawSales(view) {
    const { ad, observed } = view.state;
    const estimate = simpleSales(ad), error = observed - estimate;
    const f = axes(view, { xRange: [-100, 3100], yRange: [4000, 16000], xTicks: [0,1000,2000,3000],
      yTicks: [4000,8000,12000,16000], xLabel: 'Inversión publicitaria (€)', left: 58 });
    const px = f.x(ad), oy = f.y(observed), py = f.y(estimate);
    const marks = [line(f.x(0), f.y(simpleSales(0)), f.x(3000), f.y(simpleSales(3000)), 'rl-line'),
      line(px, f.bottom, px, py, 'rl-guide'), line(px, py, px, oy, 'rl-residual'), diamond(px, py, 7)];
    if (error === 0) marks.push('<circle cx="' + px + '" cy="' + oy + '" r="9" fill="none" stroke="var(--fg)" stroke-width="1.8"/>');
    else marks.push(dot(px, oy, 5.5, 'rl-dot'));
    marks.push(valueTag(f, px, (py+oy)/2, signed(error) + ' €'), dragTarget(px, oy, 'observed'));
    finishChart(view, f, marks, 'Publicidad ' + fmt(ad) + ' euros. Venta observada ' + fmt(observed) + ' euros, estimada ' + fmt(estimate) + ' euros. Residuo ' + signed(error) + ' euros.');
    legend(view, [['dot','Venta observada'], ['line','Recta'], ['estimate','Estimación'], ['residual','Residuo']]);
    const reading = error ? 'La venta observada queda ' + fmt(Math.abs(error)) + ' € ' + (error > 0 ? 'por encima' : 'por debajo') + ' de la recta. El residuo conserva ese signo al restar la estimación al dato observado.'
      : 'La observación coincide con la predicción. El residuo y su cuadrado valen cero.';
    readout(view, [fmt(estimate), signed(error)], 'ŷ = 5.000 + 3x', reading);
    view.detail.querySelector('.rl-equation-block').textContent = '(' + fmt(observed) + ' − ' + fmt(estimate) + ')² = ' + fmt(error**2) + ' €²';
  }

  function bar(x, width, y1, y2, fill, extra = '') {
    return '<rect x="' + (x-width/2) + '" width="' + width + '" y="' + Math.min(y1,y2) + '" height="' + Math.max(.9, Math.abs(y2-y1)) + '" rx="2" fill="' + fill + '" ' + extra + '/>';
  }

  function drawMultiple(view) {
    const s = view.state, total = multipleSales(s);
    const equation = 'ŷ = ' + fmt(total) + ' €';
    if (view.mode === 'precio') {
      const lowest = Math.floor(multipleSales(s,22)/200)*200 - 200;
      const highest = Math.ceil(multipleSales(s,19)/200)*200 + 200;
      const ticks = Array.from({ length: 1 + (highest-lowest)/200 }, (_, i) => lowest + i*200);
      const f = axes(view, { xRange: [18.85,22.15], yRange: [lowest,highest], xTicks: [19,20,21,22],
        yTicks: ticks, xLabel: 'Precio unitario (€)', left: 58 });
      const marks = [line(f.x(19), f.y(multipleSales(s,19)), f.x(22), f.y(multipleSales(s,22)), 'rl-line'),
        line(f.x(s.price), f.bottom, f.x(s.price), f.y(total), 'rl-guide'), dot(f.x(s.price), f.y(total), 10, 'rl-halo'), diamond(f.x(s.price), f.y(total))];
      finishChart(view, f, marks, 'Corte del modelo múltiple según el precio con las otras tres entradas fijas. Para un precio de ' + fmt(s.price) + ' euros se estiman ' + fmt(total) + ' euros.');
      legend(view, [['line','Otros tres predictores fijos'], ['estimate','Escenario elegido']]);
      readout(view, [fmt(total)], equation, 'Con los demás valores actuales, pasar de 20 a 21 € de precio cambia la estimación de ' + fmt(multipleSales(s,20)) + ' a ' + fmt(multipleSales(s,21)) + ' €.');
      return;
    }
    const parts = [5000, 3*s.ad, -200*s.price, 800*s.team, 15*s.clients];
    const totals = [0];
    for (const part of parts) totals.push(totals[totals.length-1] + part);
    const maximum = Math.max(...totals), tick = maximum <= 12000 ? 2000 : 5000;
    const ceil = Math.ceil(maximum/tick)*tick;
    const labels = view.chart.clientWidth < 430 ? ['Base','Publ.','Precio','Eq.','Cli.','Total'] : ['Base','Publicidad','Precio','Equipo','Clientes','Total'];
    const f = axes(view, { xRange: [-.55,5.55], yRange: [0,ceil], xTicks: [0,1,2,3,4,5],
      yTicks: Array.from({ length: ceil/tick+1 }, (_, i) => i*tick), xFormat: i => labels[i],
      xLabel: 'Componentes de la estimación', showXGrid: false, left: 56 });
    const bw = Math.min(42, (f.x(1)-f.x(0))*.54), marks = [];
    parts.forEach((value,i) => {
      const y1 = f.y(totals[i]), y2 = f.y(totals[i+1]);
      marks.push(line(f.x(i)+bw/2, y2, f.x(i+1)-bw/2, y2, 'rl-axis'));
      marks.push(bar(f.x(i), bw, y1, y2, value < 0 ? 'var(--violet)' : 'var(--accent)'));
    });
    marks.push(bar(f.x(5), bw, f.bottom, f.y(total), 'var(--fg)'));
    const reading = 'A la base de 5.000 € se suman ' + fmt(parts[1]) + ' € por publicidad, ' + fmt(parts[3]) + ' € por comerciales y ' + fmt(parts[4]) + ' € por clientes. El término del precio resta ' + fmt(-parts[2]) + ' €.';
    finishChart(view, f, marks, 'Descomposición de ventas. ' + reading + ' Resultado ' + fmt(total) + ' euros.');
    legend(view, [['positive','Suma'], ['negative','Resta'], ['total','Total']]);
    readout(view, [fmt(total)], equation, reading);
  }

  function drawValidation(view) {
    const s = view.state;
    const monthLabel = i => view.chart.clientWidth < 440 ? months[i].slice(0,3) : months[i];
    const f = axes(view, { xRange: [-.52,2.52], yRange: [-1000,1000], xTicks: [0,1,2], yTicks: [-1000,-500,0,500,1000],
      xFormat: monthLabel, xLabel: 'Mes de prueba', showXGrid: false, left: 55 });
    const marks = [], bw = Math.min(26,(f.x(1)-f.x(0))*.24);
    const half = .45*(f.x(1)-f.x(0));
    marks.push('<rect x="' + (f.x(view.month)-half) + '" y="' + f.top + '" width="' + 2*half + '" height="' + (f.bottom-f.top) + '" rx="5" fill="var(--accent)" fill-opacity=".06"/>');
    for (let i=0; i<months.length; i++) {
      const simple = s['simple'+i], multiple = s['multiple'+i];
      marks.push(bar(f.x(i)-bw*.64, bw, f.y(0), f.y(simple), 'var(--accent)'));
      marks.push(bar(f.x(i)+bw*.64, bw, f.y(0), f.y(multiple), 'var(--violet)'));
      marks.push('<rect data-select="' + i + '" x="' + (f.x(i)-half) + '" y="' + f.top + '" width="' + (2*half) + '" height="' + (f.bottom-f.top+25) + '" fill="transparent"/>');
    }
    const simpleMAE = mae(s, 'simple'), multiMAE = mae(s, 'multiple');
    const reading = months[view.month] + ' aporta ' + fmt(Math.abs(s['simple'+view.month])) + ' € al total de errores absolutos del modelo simple y ' + fmt(Math.abs(s['multiple'+view.month])) + ' € al del múltiple. Cada MAE promedia los tres meses de prueba.';
    finishChart(view, f, marks, months.map((m,i) => m + ', simple ' + signed(s['simple'+i]) + ', múltiple ' + signed(s['multiple'+i]) + ' euros').join('. ') + '. MAE simple ' + fmt(simpleMAE) + ' y múltiple ' + fmt(multiMAE) + ' euros.');
    legend(view, [['positive','Modelo simple'], ['negative','Modelo múltiple']]);
    readout(view, [fmt(simpleMAE),fmt(multiMAE)], 'e = observado − estimado', reading);
  }

  function chartPoint(view, event) {
    const rect = view.chart.getBoundingClientRect();
    return { x: (event.clientX - rect.left)*view.frame.width/rect.width, y: (event.clientY - rect.top)*view.frame.height/rect.height };
  }

  function setupPointer(view) {
    const svg = view.chart;
    let drag = null;
    svg.addEventListener('pointerdown', event => {
      const key = event.target.getAttribute('data-drag');
      if (!key || !event.isPrimary || event.button !== 0) return;
      cancelPlay();
      drag = { key, pointer: event.pointerId, initial: view.state[key], y: view.frame.fromY(chartPoint(view,event).y) };
      svg.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    svg.addEventListener('pointermove', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const delta = view.frame.fromY(chartPoint(view,event).y) - drag.y;
      const scale = drag.key === 'slope' ? 6.25 - center.x : 1;
      setValue(view, drag.key, drag.initial + delta/scale);
    });
    const finishDrag = event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      drag = null;
      announce(view);
    };
    svg.addEventListener('pointerup', finishDrag);
    svg.addEventListener('lostpointercapture', finishDrag);
    svg.addEventListener('pointercancel', finishDrag);
    svg.addEventListener('click', event => {
      if (view.scene.id === 'prediccion') {
        const { x, y } = chartPoint(view,event);
        if (x < view.frame.left || x > view.frame.right || y < view.frame.top || y > view.frame.bottom + 25) return;
        setValue(view, 'items', Math.round(view.frame.fromX(x)));
        announce(view);
      }
      const month = event.target.getAttribute('data-select');
      if (month !== null) selectMonth(view, Number(month));
    });
  }

  function playLabel(view, text) {
    view.play.innerHTML = icon(text === 'Pausar' ? 'pause' : 'play') + text;
  }

  function cancelPlay() {
    if (!playback) return;
    cancelAnimationFrame(playback.frameId);
    playLabel(playback.view, 'Reproducir');
    playback = null;
  }

  function pausePlay() {
    if (!playback || playback.paused) return;
    cancelAnimationFrame(playback.frameId);
    playback.elapsed = performance.now() - playback.started;
    playback.paused = true;
    playLabel(playback.view, 'Continuar');
  }

  function togglePlay(view) {
    if (playback && !playback.paused) {
      pausePlay();
      announce(view, 'Animación en pausa. ');
      return;
    }
    if (!playback) {
      const frames = [{ ...view.state }];
      view.scene.frames(view).forEach(changes => {
        const next = { ...frames[frames.length-1], ...changes };
        if (Object.keys(next).some(key => next[key] !== frames[frames.length-1][key])) frames.push(next);
      });
      playback = { view, frames, elapsed: 0 };
    }
    playback.paused = false;
    playback.started = performance.now() - playback.elapsed;
    playLabel(view, 'Pausar');
    playback.frameId = requestAnimationFrame(advance);
  }

  function advance(now) {
    if (!playback || playback.paused) return;
    const { view, frames, started } = playback;
    const stepDuration = 1500;
    const t = Math.max(0, now - started) / stepDuration;
    const i = Math.floor(t);
    if (i >= frames.length-1) {
      Object.assign(view.state, frames[frames.length-1]);
      render(view);
      cancelPlay();
      announce(view, 'Recorrido completado. ');
      return;
    }
    const fraction = Math.min(1, (t-i)/.72);
    const eased = motionPreference.matches ? Number(fraction === 1) : fraction*fraction*(3-2*fraction);
    let changed = false;
    for (const [key, { spec }] of view.fields) {
      const from = frames[i][key], to = frames[i+1][key];
      const value = snap(from + (to-from)*eased, spec);
      if (view.state[key] !== value) {
        view.state[key] = value;
        changed = true;
      }
    }
    if (changed) render(view);
    playback.frameId = requestAnimationFrame(advance);
  }

  const views = scenes.map(buildView);
  tabs.hidden = false;
  activate(views[0]);
  tabs.addEventListener('keydown', event => {
    const i = views.indexOf(active);
    const indices = { ArrowRight: (i+1)%views.length, ArrowLeft: (i+views.length-1)%views.length, Home: 0, End: views.length-1 };
    if (Object.hasOwn(indices, event.key)) {
      event.preventDefault();
      activate(views[indices[event.key]], true);
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausePlay(); });
  if ('ResizeObserver' in window) {
    let lastWidth = lab.clientWidth;
    new ResizeObserver(() => {
      if (lab.clientWidth !== lastWidth) {
        lastWidth = lab.clientWidth;
        render(active);
      }
    }).observe(lab);
  } else {
    window.addEventListener('resize', () => render(active));
  }
})();
