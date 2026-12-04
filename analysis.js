(() => {
  function enableHeatmapSelection(table, selector) {
    const bands = Array.from(table.querySelectorAll(selector));
    const rows = Array.from(table.tBodies[0].rows);
    let start = 1;
    let selected = null;
    const groups = bands.map(band => {
      const end = start + band.colSpan;
      const cells = rows.flatMap(row => Array.from(row.cells).slice(start, end));
      start = end;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = band.textContent;
      button.setAttribute('aria-pressed', 'false');
      button.className = 'analysis-band-button';
      band.replaceChildren(button);
      return {button, cells};
    });
    for (const group of groups) {
      group.button.addEventListener('click', () => {
        selected = selected === group ? null : group;
        for (const item of groups) {
          item.button.setAttribute('aria-pressed', String(item === selected));
          for (const cell of item.cells) {
            cell.classList.toggle('analysis-muted', selected !== null && item !== selected);
            cell.classList.toggle('analysis-selected-cell', item === selected);
          }
        }
      });
    }
  }

  const fep = document.querySelector('#fig-4 table');
  enableHeatmapSelection(fep, '.analysis-mode-group');

  const correlation = document.querySelector('#fig-5 table');
  const correlationColumns = Array.from(correlation.tHead.rows[1].cells).slice(1);
  for (const row of correlation.tBodies[0].rows) {
    Array.from(row.cells).slice(1).forEach((cell, index) => {
      cell.title = `${row.cells[0].textContent} × ${correlationColumns[index].textContent}: ρ = ${cell.textContent}`;
    });
  }
  enableHeatmapSelection(correlation, '.analysis-dataset');

  const rates = document.querySelector('#fig-6 table');
  const headings = Array.from(rates.tHead.rows[1].cells).slice(1);
  const models = Array.from(rates.tBodies[0].rows, row => ({
    name: row.cells[0].textContent,
    values: Array.from(row.cells).slice(1).map(cell =>
      Array.from(cell.querySelectorAll('[data-value]'), marker => Number(marker.dataset.value))
    ),
  }));
  const series = [
    {name: 'WorldTruth', className: 'analysis-worldtruth'},
    {name: 'RoboTwin-Clean50', className: 'analysis-clean50'},
  ];

  const chart = document.createElement('div');
  chart.className = 'rate-chart';
  const controls = document.createElement('div');
  controls.className = 'rate-metric-switch';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Anomaly metric');
  const legend = rates.querySelector('.analysis-bar-legend').cloneNode(true);
  const plot = document.createElement('div');
  plot.className = 'rate-plot';
  plot.setAttribute('role', 'group');
  const axis = document.createElement('div');
  axis.className = 'rate-gridlines';
  axis.setAttribute('aria-hidden', 'true');
  const labels = document.createElement('div');
  labels.className = 'rate-model-labels';
  labels.setAttribute('aria-hidden', 'true');
  const detail = document.createElement('p');
  detail.className = 'rate-detail';
  detail.setAttribute('role', 'status');
  chart.append(controls, legend, plot, labels);
  plot.append(axis, detail);
  let selectedBar = null;
  const bars = [];

  for (const [modelIndex, model] of models.entries()) {
    const group = document.createElement('div');
    group.className = 'rate-model-bars';
    plot.append(group);
    const label = document.createElement('span');
    const variant = model.name.match(/^(.*) \((.*)\)$/);
    label.textContent = variant ? variant[1] : model.name;
    if (variant) {
      const qualifier = document.createElement('small');
      qualifier.textContent = variant[2];
      label.append(qualifier);
    }
    labels.append(label);
    for (const [seriesIndex, dataset] of series.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `rate-bar ${dataset.className}`;
      button.setAttribute('aria-pressed', 'false');
      const fill = document.createElement('span');
      fill.className = 'rate-bar-fill';
      fill.setAttribute('aria-hidden', 'true');
      button.append(fill);
      group.append(button);
      const bar = {button, modelIndex, seriesIndex};
      bars.push(bar);
      button.addEventListener('pointerenter', () => showDetail(bar));
      button.addEventListener('pointerleave', () => showDetail(selectedBar));
      button.addEventListener('focus', () => showDetail(bar));
      button.addEventListener('blur', () => showDetail(selectedBar));
      button.addEventListener('click', () => {
        selectedBar = selectedBar === bar ? null : bar;
        updateSelection();
        showDetail(selectedBar);
      });
    }
  }

  function showDetail(bar) {
    detail.textContent = bar ? bar.button.getAttribute('aria-label') : '';
  }

  function updateSelection() {
    for (const bar of bars) {
      bar.button.setAttribute('aria-pressed', String(bar === selectedBar));
      bar.button.classList.toggle('analysis-muted', selectedBar !== null && bar !== selectedBar);
    }
  }

  const metricButtons = headings.map((heading, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = heading.title;
    button.addEventListener('click', () => setMetric(index));
    controls.append(button);
    return button;
  });

  function setMetric(index) {
    selectedBar = null;
    const values = models.map(model => model.values[index]);
    const ceiling = Math.max(2, 2 * Math.ceil(Math.max(...values.flat()) / 2));
    const step = ceiling <= 4 ? 1 : 2;
    plot.setAttribute('aria-label', `${headings[index].title} rate (%)`);
    axis.replaceChildren();
    for (let tick = 0; tick <= ceiling; tick += step) {
      const line = document.createElement('div');
      line.className = 'rate-gridline';
      line.style.bottom = `${100 * tick / ceiling}%`;
      const label = document.createElement('span');
      label.textContent = `${tick}%`;
      line.append(label);
      axis.append(line);
    }
    for (const {button, modelIndex, seriesIndex} of bars) {
      const value = values[modelIndex][seriesIndex];
      const percent = value.toFixed(value > 0 && value < .005 ? 3 : 2);
      const description = `${models[modelIndex].name} · ${series[seriesIndex].name} · ${percent}%`;
      button.style.setProperty('--rate-height', `${100 * value / ceiling}%`);
      button.setAttribute('aria-label', description);
    }
    metricButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    updateSelection();
    showDetail(null);
  }

  setMetric(0);
  rates.after(chart);
  rates.hidden = true;
})();
