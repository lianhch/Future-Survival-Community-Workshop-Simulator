// Minimal Three.js prototype + simple simulation loop
// Purpose: visual placeholder for machines and basic KPI display.

let scene, camera, renderer;
let boxes = [];
let currentScenario = null;
let state = { tick: 0 };
let auto = false;
let autoInterval = null;

async function loadScenario(url) {
  const res = await fetch(url);
  const json = await res.json();
  currentScenario = json;
  state.tick = 0;
  resetScene();
  buildSceneFromScenario(json);
  updateKPI();
}

function resetScene(){
  boxes.forEach(b=>scene.remove(b));
  boxes = [];
}

function buildSceneFromScenario(s){
  const machines = s.machines || [];
  machines.forEach((m, i)=>{
    const g = new THREE.BoxGeometry(1.2,1.2,1.2);
    const mat = new THREE.MeshStandardMaterial({ color: m.color||0x6699cc });
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set((i%5)-2, 0.6, Math.floor(i/5)*2 - 2);
    mesh.userData = { id: m.id, throughput: m.throughput_per_tick };
    scene.add(mesh);
    boxes.push(mesh);

    // label (basic)
  });
}

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
  camera.position.set(0,6,8);
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 0.9);
  light.position.set(5,10,7);
  scene.add(light);
  const amb = new THREE.AmbientLight(0x888888);
  scene.add(amb);

  const grid = new THREE.GridHelper(10,10);
  scene.add(grid);

  animate();
}

function animate(){
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

function runTick(){
  if(!currentScenario) return;
  state.tick += 1;
  // simple production: each machine produces throughput_per_tick units
  const machines = currentScenario.machines || [];
  let totalProduced = 0;
  machines.forEach(m=>{ totalProduced += m.throughput_per_tick; });
  // simple economy: revenue = produced * price_per_unit
  const price = currentScenario.market_price || 1;
  const revenue = totalProduced * price;
  // simple cost: sum(machine.op_cost)
  let cost = 0; machines.forEach(m=>{ cost += (m.op_cost_per_tick||0); });
  // distribute to community (if coop bonus)
  const coopBonus = currentScenario.coop_bonus || 0;

  state.last = { produced: totalProduced, revenue, cost, coopBonus };
  updateKPI();
}

function updateKPI(){
  const el = document.getElementById('kpi-output');
  if(!state.last){ el.innerHTML = 'No ticks run yet'; return; }
  el.innerHTML = `Tick: ${state.tick}<br>Produced: ${state.last.produced}<br>Revenue: ${state.last.revenue.toFixed(2)}<br>Cost: ${state.last.cost.toFixed(2)}<br>Coop bonus: ${state.last.coopBonus}`;
}

window.addEventListener('DOMContentLoaded', ()=>{
  init();
  const selector = document.getElementById('scenario');
  const run = document.getElementById('run');
  const autorun = document.getElementById('autorun');

  selector.addEventListener('change', (e)=>loadScenario(e.target.value));
  run.addEventListener('click', ()=>runTick());
  autorun.addEventListener('click', ()=>{
    auto = !auto;
    if(auto){ autoInterval = setInterval(()=>runTick(), 800); autorun.innerText='Stop Auto Run'; }
    else { clearInterval(autoInterval); autorun.innerText='Toggle Auto Run'; }
  });

  // load default
  loadScenario('scenarios/community.json');
});
