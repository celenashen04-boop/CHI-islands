import { islandScale } from '../islands.mjs';
import { canPlantOnIsland, islandModel } from './navigation.mjs';

export const examplePlantId = island => 'dec0de00-0000-4000-8000-00000000000' + island;
export const sceneryPlantId = (island, index) =>
  'dec0de01-0000-4000-8000-' + String(island * 1000 + index).padStart(12, '0');
export const supplementalPlantId = (island, index) =>
  'dec0de02-0000-4000-8000-' + String(island * 1000 + index).padStart(12, '0');

export const isExamplePlant = id => /^dec0de0[012]-0000-4000-8000-\d{12}$/.test(id);

export function sceneryPlantPoints(island) {
  const model = islandModel(island);
  const points = [];
  model.group.traverse(node => {
    const tree = node.userData.lifecycleTree;
    if (!tree) return;
    const [x, z] = model.localToIsland(tree.x, tree.z);
    points.push({x: x / islandScale, z: z / islandScale});
  });
  return points;
}

export function specimenPoint(id, occupied = []) {
  const model = islandModel(id);
  const spawn = model.spawn();
  const treeRoots=[];
  model.group.traverse(node=>{
    const tree=node.userData.lifecycleTree;
    if(tree)treeRoots.push(model.localToIsland(tree.x,tree.z));
  });
  function inspectFrom(x, z, viewX, viewZ) {
    if (occupied.some(point => Math.hypot(x - point.x * islandScale, z - point.z * islandScale) < 1.25)) return null;
    if (!canPlantOnIsland(id, x, z) || !canPlantOnIsland(id, viewX, viewZ)) return null;
    if(treeRoots.some(([tx,tz])=>{
      const dx=x-viewX,dz=z-viewZ;
      const t=Math.max(0,Math.min(1,((tx-viewX)*dx+(tz-viewZ)*dz)/(dx*dx+dz*dz)));
      return Math.hypot(tx-x,tz-z)<.9 || Math.hypot(tx-viewX-dx*t,tz-viewZ-dz*t)<.40;
    }))return null;
    const nav = model.queryIsland(x, z);
    const view = model.queryIsland(viewX, viewZ);
    if (model.blocksMovement(x, z, x, z, nav.height, .2, 1.6) ||
        model.blocksMovement(viewX, viewZ, viewX, viewZ, view.height, .15, 1.12)) return null;
    const eye = view.height + 1.05;
    for (let step = 1; step < 20; step++) {
      const t = step / 20;
      const px = viewX + (x - viewX) * t;
      const pz = viewZ + (z - viewZ) * t;
      const py = eye + (nav.height + .035 - eye) * t;
      const sample = model.queryIsland(px, pz, 0);
      if (sample.blockedBy || py < sample.height || model.blocksMovement(px,pz,px,pz,py,.06,.10,0)) return null;
    }
    return {
      x: x / islandScale, z: z / islandScale,
      view: {
        x: viewX, z: viewZ, feet: view.height, yaw: Math.atan2(x - viewX, viewZ - z),
        pitch: Math.atan2(nav.height + 1.18 - eye, Math.hypot(x - viewX, z - viewZ))
      }
    };
  }
  if (id === 1) {
    const [x, z] = model.localToIsland(2.5, 3.35);
    // Use the open meadow for the willow so even the seed can be inspected.
    for (const [vx, vz] of [[4.55, 4.3], [4.7, 4.1], [.25, 4.33], [3.95, 4.35], [4.95, 3.1]]) {
      const result = inspectFrom(x, z, ...model.localToIsland(vx, vz));
      if (result) return result;
    }
  }
  for (const distance of [2, 2.7, 3.4, 4.2, 5]) {
    for (const angle of [.58, -.58, .95, -.95, 1.4, -1.4, 2, -2, Math.PI]) {
      const yaw = spawn.yaw + angle;
      const x = spawn.x + Math.sin(yaw) * distance;
      const z = spawn.z - Math.cos(yaw) * distance;
      for (const viewDistance of [2.85, 2.5, 2.1]) {
        for (const offset of [0, .9, -.9, 1.8, -1.8, Math.PI]) {
          const result = inspectFrom(x, z, x - Math.sin(yaw + offset) * viewDistance, z + Math.cos(yaw + offset) * viewDistance);
          if (result) return result;
        }
      }
    }
  }
  for (let z = -8; z <= 8; z += .5) {
    for (let x = -8; x <= 8; x += .5) {
      const result = inspectFrom(x, z, x, z + 2.1) ?? inspectFrom(x, z, x + 2.1, z);
      if (result) return result;
    }
  }
  return null;
}
