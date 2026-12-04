(() => {
  const table = document.querySelector('#table-3 table');
  const toolbar = document.getElementById('leaderboard-toolbar');
  const status = document.getElementById('leaderboard-status');
  const preview = document.getElementById('leaderboard-preview');
  const chart = document.getElementById('leaderboard-fep');
  const filters = Array.from(toolbar.querySelectorAll('[data-track]'));
  const metrics = Array.from(table.tHead.rows[1].cells, (header, index) => {
    const text = header.textContent.trim();
    const label = text.replace(/\s+[↑↓]$/, '');
    return {
      header, label, column: index + 2,
      preferredOrder: text.endsWith('↓') ? 'ascending' : 'descending',
    };
  });
  const tracks = Array.from(table.tBodies, (body) => {
    const header = body.rows[0];
    const rows = Array.from(body.rows).slice(1).map((row) => {
      const model = row.querySelector('.leaderboard-model');
      const rank = document.createElement('span');
      rank.className = 'leaderboard-rank';
      model.before(rank);
      const values = Array.from(row.cells, cell => cell.textContent.trim());
      return {row, model, rank, values};
    });
    return {body, header, rows};
  });
  const fep = metrics.find((metric) => metric.label === 'FEP (%)');
  let activeMetric = fep;
  let order = fep.preferredOrder;
  let activeTrack = 'all';

  function orderedRows(track, metric, direction) {
    const sign = direction === 'ascending' ? 1 : -1;
    return track.rows.map((entry) => {
      const value = Number(entry.values[metric.column]);
      return {...entry, value: Number.isFinite(value) ? value : null};
    }).sort((left, right) => {
      if (left.value === null) return right.value === null ? 0 : 1;
      if (right.value === null) return -1;
      return sign * (left.value - right.value);
    });
  }

  function fepPanel(track) {
    const panel = document.createElement('section');
    panel.className = 'leaderboard-fep-track';
    const heading = document.createElement('h4');
    heading.textContent = track.header.textContent.trim().replace(' world models', '');
    const list = document.createElement('ol');
    list.className = 'leaderboard-bars';
    for (const entry of orderedRows(track, fep, 'descending').filter(row => row.value !== null).slice(0, 3)) {
      const item = document.createElement('li');
      const bar = document.createElement('span');
      bar.className = 'leaderboard-bar';
      bar.setAttribute('aria-hidden', 'true');
      bar.style.setProperty('--score', `${entry.value}%`);
      const score = document.createElement('strong');
      score.textContent = `${entry.values[fep.column]}%`;
      const modelLink = entry.model.cloneNode(true);
      if (track.rows.some(other => other.row !== entry.row && other.values[0] === entry.values[0])) {
        modelLink.querySelector('span').append(` (${entry.values[1]})`);
      }
      item.append(modelLink, bar, score);
      list.append(item);
    }
    panel.append(heading, list);
    return panel;
  }

  function updateTable() {
    let visibleCount = 0;
    for (const track of tracks) {
      track.body.hidden = activeTrack !== 'all' && activeTrack !== track.body.id;
      if (!track.body.hidden) visibleCount += track.rows.length;
      let rank = 0;
      let previous = null;
      const rankedRows = orderedRows(track, activeMetric, activeMetric.preferredOrder);
      rankedRows.forEach((entry, index) => {
        if (entry.value !== previous) rank = index + 1;
        entry.rank.textContent = entry.value === null ? '–' : rank;
        entry.rank.title = entry.value === null ? 'Unranked' : `Rank ${rank} in ${track.header.textContent.trim()}`;
        previous = entry.value;
      });
      const displayedRows = order === activeMetric.preferredOrder
        ? rankedRows : orderedRows(track, activeMetric, order);
      track.body.append(...displayedRows.map(entry => entry.row));
    }
    for (const {header} of metrics) header.removeAttribute('aria-sort');
    activeMetric.header.setAttribute('aria-sort', order);
    status.textContent = `${visibleCount} models · ${activeMetric.label} · ${order === 'ascending' ? 'Low to high' : 'High to low'}`;
  }

  for (const metric of metrics) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = metric.header.textContent.trim();
    button.title = `Sort by ${metric.label}`;
    button.addEventListener('click', () => {
      order = metric === activeMetric
        ? (order === 'ascending' ? 'descending' : 'ascending')
        : metric.preferredOrder;
      activeMetric = metric;
      updateTable();
    });
    metric.header.replaceChildren(button);
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      activeTrack = filter.dataset.track;
      for (const button of filters) button.setAttribute('aria-pressed', button === filter);
      updateTable();
      chart.replaceChildren(...tracks.filter(track => !track.body.hidden).map(fepPanel));
    });
  }
  updateTable();
  chart.append(...tracks.map(fepPanel));
  toolbar.hidden = false;
  preview.hidden = false;
})();
