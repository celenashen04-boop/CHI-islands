import { islands } from '/islands.mjs';
import { specimenPoint } from '/island-kit/specimen-points.mjs';

const phases = [
  { id: 'seed', label: 'Seed', growth: 0, seconds: .75 },
  { id: 'sprout', label: 'Sprout', growth: 1, seconds: .75 },
  { id: 'sapling', label: 'Sapling', growth: 2, seconds: .85 },
  { id: 'young', label: 'Young tree', growth: 2, seconds: .85 },
  { id: 'mature', label: 'Mature tree', growth: 4, seconds: 1 },
  { id: 'dormant-mature', model: 'mature', label: 'Dormant mature tree', growth: 4, seconds: 1, dormant: true },
];
// Keep the authored withered model available without exposing it in this preview.
const archivedPhases = [{ id: 'withered', label: 'Withered', growth: 4, seconds: 1, dormant: true }];
const phaseOptions = [
  { id: 'resident', label: 'Resident growth stage' },
  { id: 'auto', label: 'Auto cycle' },
  ...phases,
  ...phases.slice(1, 4).map(phase => ({ ...phase, id: 'dormant-' + phase.id, model: phase.id,
    label: 'Dormant ' + phase.label.toLowerCase(), dormant: true })),
  { id: 'revived', label: 'Revived', growth: 4 },
];
export { archivedPhases };

function make(tag, label) {
  const item = document.createElement(tag);
  if (label) item.textContent = label;
  return item;
}

function link(label, path) {
  const item = make('a', label);
  item.href = path;
  return item;
}

export function installWorkbench({ jump, focusSpecimen, setLocked, resetProgress, updateSpecimen, metrics }) {
  const points = new Map(islands.map(({ id }) => [id, specimenPoint(id)]));
  // Preview-only origin. A saved plant gets originalIsland from /api/garden.
  const specimenOrigins = new Map(islands.map(({ id }) => {
    const others = islands.filter(island => island.id !== id);
    return [id, others[Math.floor(Math.random() * others.length)].id];
  }));
  const panel = make('details');
  panel.id = 'modeling-workbench';
  panel.open = true;
  const body = make('div');
  const summary = make('summary', 'Modeling workbench · Local admin');
  panel.append(summary, body);
  document.body.append(panel);

  const islandSelect = make('select');
  islandSelect.setAttribute('aria-label', 'Jump to island');
  for (const {id,name} of islands) {
    islandSelect.add(new Option(name,id));
  }
  const stageSelect = make('select');
  stageSelect.setAttribute('aria-label', 'Preview plant stage');
  stageSelect.replaceChildren(...phaseOptions.map(phase => new Option(phase.label, phase.id)));
  const duration = phases.reduce((sum,phase)=>sum+phase.seconds,0);
  const bridgeLock = make('input');
  bridgeLock.type = 'checkbox';
  const lockLabel = make('label', ' Simulate locked bridges');
  lockLabel.prepend(bridgeLock);
  const stageReadout = make('output');
  const stats = make('output');
  const feedback = make('div');
  feedback.setAttribute('role', 'status');

  const run = async action => {
    feedback.textContent = '';
    try { await action(); }
    catch (error) { feedback.textContent = error.message; }
  };
  const button = (label, action) => {
    const control = make('button');
    control.className = 'ui-btn ui-btn--secondary';
    const caption = make('span', label);
    caption.className = 'ui-btn__label';
    control.append(caption);
    control.type = 'button';
    control.addEventListener('click', () => run(action));
    return control;
  };
  const row = (...children) => {
    const container = make('div');
    container.className = 'workbench-row';
    container.append(...children);
    body.append(container);
  };

  row(islandSelect, button('Go to spawn', () => jump(Number(islandSelect.value))), lockLabel);
  row(stageSelect, button('Find specimen', () => {
    const point = points.get(currentIsland);
    if (!point) throw new Error('No unobstructed specimen location found on this island.');
    panel.open = false;
    focusSpecimen(point);
  }), stageReadout);
  row(stats);
  const url = new URL(location.href);
  const links = [
    ['Default light', '/workbench?mood=off' + (url.searchParams.get('preview') === 'mobile-game' ? '&preview=mobile-game' : '')],
    ['Clear Noon', '/workbench?mood=noon' + (url.searchParams.get('preview') === 'mobile-game' ? '&preview=mobile-game' : '')],
    ['Phone layout', '/workbench?preview=mobile' + (url.searchParams.get('mood') === 'noon' ? '&mood=noon' : '')],
    ['Island Studio', '/studios'],
    ['UI gallery', '/ui/preview.html'],
    ['Lighting gallery', '/ui/mood-preview.html'],
    ['Resident mode', '/'],
  ];
  row(...links.map(([label, path]) => link(label, path)));
  body.append(feedback);

  let currentIsland = 0;
  let start = performance.now();
  let currentSpecimen = null;
  let lastKey = '';
  let selection = 'resident';

  function refresh() {
    let phase = phaseOptions.find(item => item.id === selection && item.growth !== undefined);
    let previewStarted = null;
    if (selection === 'auto') {
      const now = performance.now();
      let elapsed = ((now - start) / 1000) % duration;
      phase = phases.find(item => {
        if (elapsed < item.seconds) return true;
        elapsed -= item.seconds;
        return false;
      }) ?? phases[0];
      previewStarted = now - elapsed * 1000;
    }
    const point = points.get(currentIsland);
    const key = [currentIsland, selection, phase?.id, start].join(':');
    if (key === lastKey) return;
    lastKey = key;
    stageReadout.textContent = phase ? 'Specimen · ' + phase.label : '';
    currentSpecimen = point && phase ? {
      id: 'workbench-specimen', specimen: true, island: currentIsland,
      previewOriginIsland: specimenOrigins.get(currentIsland),
      emblemYaw: -point.view.yaw,
      x: point.x, z: point.z, growth: phase.growth, dormant: Boolean(phase.dormant), displayScale: 1,
      previewStage: phase.model ?? phase.id, previewLabel: phase.label, previewStarted, previewDuration: phase.seconds * 1000,
    } : null;
    updateSpecimen();
  }
  stageSelect.addEventListener('change', () => run(async () => {
    const next = stageSelect.value;
    if (next === selection) return;
    if (next === 'resident') {
      stageSelect.disabled = true;
      try {
        await resetProgress();
      } catch (error) {
        stageSelect.value = selection;
        throw error;
      } finally {
        stageSelect.disabled = false;
      }
    }
    selection = next;
    start = performance.now();
    refresh();
  }));
  bridgeLock.addEventListener('change', () => run(async () => {
    bridgeLock.disabled = true;
    try { await setLocked(bridgeLock.checked); }
    catch (error) { bridgeLock.checked = !bridgeLock.checked; throw error; }
    finally { bridgeLock.disabled = false; }
  }));
  setInterval(() => {
    refresh();
    const frame = metrics();
    stats.textContent = frame ? frame.view + ' · ' + frame.calls + ' draw calls · ' + frame.ms.toFixed(1) + ' ms/frame' : 'WebGL metrics unavailable';
  }, 250);

  return {
    get specimen() { return currentSpecimen; },
    setIsland(id, locked) {
      bridgeLock.checked = locked;
      if (currentIsland !== id) {
        currentIsland = id;
        islandSelect.value = String(id);
      }
      refresh();
    },
  };
}
