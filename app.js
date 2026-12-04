const byId = (id) => document.getElementById(id);
const models = ['Ctrl-World (w/o text)', 'Ctrl-World (+ text)', 'Cosmos-Predict2.5', 'WoVR', 'ABot-PhysWorld'];
const groups = {
  A: 'Approach & localization',
  B: 'Contact & grasping',
  C: 'Motion & bimanual coordination',
  D: 'Placement',
};
const leadSentences = {A1: 1, A2: 1, A4: 1, B3: 1, B4: 1, C2: 2, C4: 1, D1: 1};
function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

function modeFrame({file, highlight}, alt) {
  const frame = element('div', '', 'mode-frame');
  const image = document.createElement('img');
  image.dataset.src = `assets/failure-mode-frames/${file}`;
  image.alt = alt;
  image.width = 640;
  image.height = 480;
  frame.append(image);
  if (highlight) {
    const namespace = 'http://www.w3.org/2000/svg';
    const overlay = document.createElementNS(namespace, 'svg');
    overlay.setAttribute('viewBox', '0 0 640 480');
    overlay.setAttribute('aria-hidden', 'true');
    const ring = document.createElementNS(namespace, 'circle');
    ring.setAttribute('cx', highlight[0]);
    ring.setAttribute('cy', highlight[1]);
    ring.setAttribute('r', highlight[2]);
    overlay.append(ring.cloneNode(), ring);
    frame.append(overlay);
  }
  return frame;
}

function modePanel(mode, {definition, task, frames}, template) {
  const panel = template.content.firstElementChild.cloneNode(true);
  const title = panel.querySelector('.mode-title');
  title.id = `mode-title-${mode.code}`;
  title.textContent = `${mode.code} · ${mode.name}`;
  panel.setAttribute('aria-labelledby', title.id);
  const sentences = definition.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const lead = leadSentences[mode.code] ?? sentences.length;
  panel.querySelector('.mode-description .mode-definition').textContent = sentences.slice(0, lead).join(' ');
  const continuation = panel.querySelector('.mode-continuation');
  const followUp = sentences.slice(lead).join(' ');
  if (followUp) {
    const ending = followUp.split(' ').slice(-4).join(' ');
    continuation.hidden = false;
    continuation.replaceChildren(
      followUp.slice(0, followUp.length - ending.length),
      element('span', ending, 'mode-line-end'),
    );
  }
  panel.querySelector('.mode-frames').append(...frames.map((frame, index) => modeFrame(
    frame, `${mode.name} in ${task}, ${index === 0 ? 'earlier' : 'later'} frame`
  )));
  return panel;
}

function startKeyframeReel() {
  const reel = byId('keyframe-reel');
  const viewport = byId('reel-window');
  const track = byId('reel-track');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pixelsPerMillisecond = 0.04;
  let visible = false;
  let animationId = null;
  let lastTime = null;
  let position = 0;
  let cycleWidth = 0;

  function scrollReel(time) {
    const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 50);
    lastTime = time;
    position = (position + elapsed * pixelsPerMillisecond) % cycleWidth;
    viewport.scrollLeft = position;
    animationId = requestAnimationFrame(scrollReel);
  }

  function updatePlayback() {
    const paused = reducedMotion.matches || reel.matches(':hover') || viewport.matches(':focus-visible');
    if (!paused && visible && cycleWidth > 0) {
      if (animationId === null) {
        position = viewport.scrollLeft;
        lastTime = null;
        animationId = requestAnimationFrame(scrollReel);
      }
    } else if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function measureReel() {
    const sequence = track.firstElementChild;
    if (!sequence) return;
    const width = parseFloat(getComputedStyle(sequence).width);
    if (!width || width === cycleWidth) return;
    const progress = cycleWidth ? (viewport.scrollLeft / cycleWidth) % 1 : 0;
    cycleWidth = width;
    position = progress * cycleWidth;
    viewport.scrollLeft = position;
    updatePlayback();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(reel);
  new ResizeObserver(measureReel).observe(viewport);
  reducedMotion.addEventListener('change', updatePlayback);
  reel.addEventListener('mouseenter', updatePlayback);
  reel.addEventListener('mouseleave', updatePlayback);
  viewport.addEventListener('focus', updatePlayback);
  viewport.addEventListener('blur', updatePlayback);
  viewport.addEventListener('keydown', (event) => {
    const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
    if (!direction || !cycleWidth) return;
    event.preventDefault();
    const total = track.firstElementChild.children.length;
    const frameWidth = cycleWidth / total;
    const firstVisible = Math.floor((viewport.scrollLeft + 0.5) / frameWidth);
    viewport.scrollLeft = ((firstVisible + direction + total) % total) * frameWidth;
  });

  return function renderReel(reference, prediction, taskName, modelName) {
    const sequence = element('div', '', 'reel-sequence');
    reference.forEach((source, index) => {
      const column = element('div', '', 'reel-column');
      for (const [path, label] of [[source, 'reference (GT)'], [prediction[index], modelName]]) {
        const image = document.createElement('img');
        image.src = path;
        image.alt = `${taskName}, ${label}, keyframe ${index + 1}`;
        image.decoding = 'async';
        image.draggable = false;
        column.append(image);
      }
      sequence.append(column);
    });
    const repeated = sequence.cloneNode(true);
    repeated.setAttribute('aria-hidden', 'true');
    track.replaceChildren(sequence, repeated);
    position = 0;
    viewport.scrollLeft = 0;
    reel.hidden = false;
    measureReel();
    updatePlayback();
  };
}

function startExplorer(cases, specifications) {
  const conditioning = byId('case-track');
  const textModels = ['LTX-Video', 'CogVideoX', 'HunyuanVideo 1.5', 'LongCat-Video', 'Wan 2.2 (27B)'];
  const isTextTrack = () => conditioning.value === 'T';
  const activeModels = () => isTextTrack() ? textModels : models;
  const modeList = byId('modes');
  const task = byId('task');
  const model = byId('model');
  const renderReel = startKeyframeReel();
  let selectedMode = cases.find(({code}) => code === 'A2');
  const modeButtons = [];
  const panelContainer = byId('mode-specification');
  const panelTemplate = byId('mode-specification-template');
  const panels = new Map(cases.map(mode => [mode.code, modePanel(mode, specifications[mode.code], panelTemplate)]));
  panelContainer.append(...panels.values());

  function showCase() {
    const example = selectedMode.examples[task.selectedIndex];
    const modelIndex = model.selectedIndex;
    const series = isTextTrack() ? example.textSeries : example.series;
    renderReel(series[0], series[modelIndex + 1], example.task, activeModels()[modelIndex]);
  }

  function selectMode(mode) {
    panels.get(selectedMode.code).inert = true;
    selectedMode = mode;
    const panel = panels.get(mode.code);
    for (const image of panel.querySelectorAll('img[data-src]')) {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    }
    panel.inert = false;
    panelContainer.hidden = false;
    task.replaceChildren(...mode.examples.map(({task: name}) => new Option(name)));
    task.selectedIndex = 0;
    modeButtons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.mode === mode.code));
    showCase();
  }

  function renderModes() {
    for (const [prefix, label] of Object.entries(groups)) {
      const matching = cases.filter((mode) => mode.code.startsWith(prefix));
      if (!matching.length) continue;
      const group = element('div', '', 'mode-group');
      group.style.setProperty('--mode-rows', matching.length);
      group.append(element('p', label, 'group-title'));
      for (const mode of matching) {
        const button = element('button', '', 'mode');
        button.type = 'button';
        button.dataset.mode = mode.code;
        button.setAttribute('aria-pressed', mode.code === selectedMode.code);
        button.append(element('span', mode.code, 'mode-code'), element('span', mode.name), element('span', mode.count, 'mode-count'));
        button.addEventListener('click', () => selectMode(mode));
        modeButtons.push(button);
        group.append(button);
      }
      modeList.append(group);
    }
  }

  model.replaceChildren(...models.map((name) => new Option(name)));
  model.selectedIndex = 1;
  renderModes();
  selectMode(selectedMode);
  function openLinkedCase() {
    if (location.hash !== '#case-viewer') return;
    const params = new URLSearchParams(location.search);
    const group = params.get('group');
    if (Object.hasOwn(groups, group)) {
      const mode = selectedMode.code.startsWith(group)
        ? selectedMode : cases.find(item => item.code.startsWith(group));
      if (mode) selectMode(mode);
      return;
    }
    const mode = cases.find(item => item.code === params.get('mode'));
    if (!mode || !models.includes(params.get('model'))) return;
    conditioning.value = 'A';
    model.replaceChildren(...models.map(name => new Option(name)));
    model.value = params.get('model');
    selectMode(mode);
  }
  addEventListener('popstate', openLinkedCase);
  openLinkedCase();
  [model, task].forEach((control) => control.addEventListener('change', showCase));
  conditioning.addEventListener('change', () => {
    model.replaceChildren(...activeModels().map(name => new Option(name)));
    model.selectedIndex = 0;
    showCase();
  });
}

if (typeof worldTruthCases === 'undefined' || typeof worldTruthFailureModes === 'undefined') {
  byId('load-error').hidden = false;
} else {
  startExplorer(worldTruthCases, worldTruthFailureModes);
}
