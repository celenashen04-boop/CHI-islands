import { Vector3 } from './three.module.min.js';
import { createTreeLifecycle } from './specimen-willow.mjs';
import { islands, islandScale } from '../islands.mjs';
import { sceneryPlantId } from './specimen-points.mjs';

const mature = { growth:4,previewStage:'mature' };
const stageNames = ['seed','sprout','young','young','mature'];
const placementKey = (island,id) => island+':'+id;

function recordedStage(plant) {
  if (plant.previewStage) return plant;
  return {...plant,previewStage:stageNames[plant.growth]??'mature'};
}

export function createTreePreviews(scene,models) {
  const spawns=models.map(model=>model.spawn());
  const scenery=models.map((model,displayIsland)=>{
    const sources=[];
    model.group.traverse(node=>{if(node.userData.lifecycleTree)sources.push(node);});
    model.setTreePreview(true);
    const otherIslands=islands.filter(({id})=>id!==displayIsland);
    const offset=Math.floor(Math.random()*otherIslands.length);
    return sources.map((source,index)=>{
      const {x,y,z}=source.userData.lifecycleTree;
      const point=model.group.localToWorld(new Vector3(x,y,z));
      source.visible=false;
      const previewOriginIsland=otherIslands[(index+offset)%otherIslands.length].id;
      const [localX,localZ]=model.localToIsland(x,z);
      const spawn=spawns[displayIsland];
      const emblemYaw=Math.atan2(spawn.x-localX,spawn.z-localZ);
      const id=sceneryPlantId(displayIsland,index);
      const mesh=createTreeLifecycle(scene,source,islandScale,model);
      mesh.object.userData.tagId=id;
      return {id,source,point,previewOriginIsland,emblemYaw,mesh,plant:null};
    });
  });
  const favorites=scenery.map(trees=>trees.find(entry=>entry.source.name==='Greenhouse approach willow')
    ?? trees.find(entry=>entry.source.userData.lifecycleTree.style==='blossom')??trees[0]);
  const planted=new Map();
  const sceneryIds=new Set(scenery.flatMap((trees,island)=>trees.map(entry=>placementKey(island,entry.id))));
  let activeIsland=null;

  function plantedModel(island,plant) {
    const source=favorites[island]?.source;
    if (!source) return null;
    const key=placementKey(island,plant.id);
    if (!planted.has(key)) {
      const mesh=createTreeLifecycle(scene,source,.88,models[island]);
      mesh.object.userData.tagId=plant.id;
      planted.set(key,{island,mesh});
    }
    return planted.get(key).mesh;
  }

  return {
    drawScenery(island,origin,preview,now,garden=[]) {
      activeIsland=island;
      const seeds=[];
      const records=new Map(garden.map(plant=>[placementKey(plant.island,plant.id),plant]));
      scenery.forEach((trees,modelIsland)=>{
        trees.forEach(entry=>{
          const p=entry.point;
          const record=records.get(placementKey(modelIsland,entry.id));
          const phase=record?recordedStage(record):preview??mature;
          const plant={...phase,id:entry.id,island:modelIsland,previewOriginIsland:entry.previewOriginIsland,
            emblemYaw:record?.emblemYaw??entry.emblemYaw,
            x:p.x-origin[0],y:p.y-origin[1],z:p.z-origin[2]};
          entry.plant=plant;
          entry.linked=Boolean(record);
          entry.mesh.draw(plant,origin,now);
          if (!plant.growth) {
            seeds.push({...plant,seedY:.105+Math.sin(now*.003)*.038,scenerySeed:true});
          }
        });
      });
      return seeds;
    },
    drawPlanted(garden,origin,now) {
      const native=new Set(), keep=new Set();
      for (const plant of garden) {
        const island=plant.island;
        const key=placementKey(island,plant.id);
        if(sceneryIds.has(key)){
          native.add(plant);
          continue;
        }
        const mesh=plantedModel(island,plant);
        if (!mesh) continue;
        keep.add(key);
        const phase=recordedStage(plant);
        const spawn=spawns[island];
        const position=models[island].group.position;
        const emblemYaw=plant.emblemYaw??Math.atan2(
          spawn.x+position.x-origin[0]-plant.x,spawn.z+position.z-origin[2]-plant.z);
        mesh.draw({...phase,emblemYaw},origin,now);
        if (plant.growth) native.add(plant);
      }
      for (const [id,{mesh}] of planted) {
        if (keep.has(id)) continue;
        mesh.remove();
        planted.delete(id);
      }
      return native;
    },
    tagTargets() {
      const localPlanted=[...planted.values()].filter(entry=>entry.island===activeIsland);
      return [...(scenery[activeIsland]??[]),...localPlanted].map(entry=>entry.mesh)
        .map(mesh=>mesh.object).filter(root=>root.visible);
    },
    sceneryPlants() {
      return (scenery[activeIsland]??[]).filter(entry=>!entry.linked).map(entry=>entry.plant).filter(Boolean);
    },
    blocksScenery(island,x,z,nextX,nextZ,feet,radius,height) {
      if (island!==activeIsland) return false;
      return scenery[island]?.some(entry=>{
        const plant=entry.plant;
        return plant?.growth>0 && Math.hypot(nextX-plant.x,nextZ-plant.z)<1.5 &&
          entry.mesh.blocksMovement(plant,x,z,nextX,nextZ,feet,radius,height);
      })??false;
    },
    blocksPlanted(island,plant,...motion) {
      if(sceneryIds.has(placementKey(island,plant.id)))return false;
      return plantedModel(island,plant)?.blocksMovement(recordedStage(plant),...motion)??false;
    },
  };
}
