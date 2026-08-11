// Interactive Demo - Community Workshop Simulator
// Features: Story-driven experience with Vera (NPC guide), real-time 3D visualization, KPI monitoring

const SCENARIOS_CONFIG = {
  community: {
    title: '社区工坊',
    emoji: '🏘️',
    description: '小型共享工坊，强调合作、培训和本地经济',
    file: 'scenarios/community.json',
    color: 0x667eea,
  },
  factory: {
    title: '工厂',
    emoji: '🏭',
    description: '集中式工业生产，高通量但成本高',
    file: 'scenarios/factory.json',
    color: 0x764ba2,
  },
  distributed: {
    title: '分布式个体',
    emoji: '🌐',
    description: '多个独立个体生产者，低协调度',
    file: 'scenarios/distributed.json',
    color: 0xf093fb,
  },
};

const VERA_DIALOGUES = {
  welcome: '欢迎来到未来生存社区工坊！我是 Vera。让我们一起探索如何构建一个充满韧性的社区。',
  loading: '加载场景中... 稍等一下！',
  ready_community:
    '👋 这是社区工坊！3个3D打印机和1台激光切割机。他们共享工具、培训和利润。看看合作能带来什么。',
  ready_factory:
    '⚙️ 这是工厂！两条高效生产线。生产量很高，但成本也很高，而且工作是分散的。',
  ready_distributed:
    '👥 这是分布式模式。许多小个体生产者独立工作。灵活但缺乏规模和合作优势。',
  tick_done: '又运行了一步！看看数据有什么变化。继续运行来看长期趋势。',
  auto_running: '自动运行中... 每800毫秒运行一步。按"暂停"来停止。',
  auto_stopped: '自动运行已停止。你可以手动运行步数或再次启动自动模式。',
  comparison:
    '💡 提示：注意这三种模式的收入、成本和合作奖励。哪一种对社区来说最具可持续性？',
  export_ready: '📊 数据已导出！检查你的下载文件夹。',
};

let scene, camera, renderer;
let boxes = [];
let currentScenario = null;
let currentScenarioKey = 'community';
let state = {
  tick: 0,
  history: [],
  last: null,
};
let autoRunning = false;
let autoInterval = null;

// ===== 初始化 =====
function init() {
  // Three.js 场景设置
  const container = document.getElementById('canvas-container');
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0e27);

  camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 8, 12);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowShadowMap;
  container.appendChild(renderer.domElement);

  // 灯光
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(10, 15, 8);
  dirLight.castShadow = true;
  dirLight.shadow.camera.far = 50;
  scene.add(dirLight);

  const ambLight = new THREE.AmbientLight(0x4488aa, 0.6);
  scene.add(ambLight);

  // 网格
  const grid = new THREE.GridHelper(20, 20, 0x1a1a4d, 0x0a0e27);
  scene.add(grid);

  // 简单的地面
  const groundGeo = new THREE.PlaneGeometry(20, 20);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x1a2847 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  // 启动动画循环
  animate();

  // 绑定事件
  setupEventListeners();

  // 设置窗口大小调整
  window.addEventListener('resize', onWindowResize);

  // 显示欢迎消息
  updateDialogue(VERA_DIALOGUES.welcome);
}

function setupEventListeners() {
  const scenarioSelect = document.getElementById('scenario-select');
  const btnLoad = document.getElementById('btn-load');
  const btnReset = document.getElementById('btn-reset');
  const btnTick = document.getElementById('btn-tick');
  const btnAuto = document.getElementById('btn-auto');
  const btnPause = document.getElementById('btn-pause');
  const btnExport = document.getElementById('btn-export');

  scenarioSelect.addEventListener('change', (e) => {
    currentScenarioKey = e.target.value;
    updateDialogue(`📂 已选择：${SCENARIOS_CONFIG[currentScenarioKey].title}`);
  });

  btnLoad.addEventListener('click', loadCurrentScenario);
  btnReset.addEventListener('click', resetSimulation);
  btnTick.addEventListener('click', runTick);
  btnAuto.addEventListener('click', toggleAutoRun);
  btnPause.addEventListener('click', () => {
    autoRunning = false;
    clearInterval(autoInterval);
    btnAuto.classList.remove('hidden');
    btnPause.classList.add('hidden');
    updateDialogue(VERA_DIALOGUES.auto_stopped);
  });
  btnExport.addEventListener('click', exportData);
}

// ===== 场景加载 =====
async function loadCurrentScenario() {
  const config = SCENARIOS_CONFIG[currentScenarioKey];
  showLoading(true, '加载场景中...');
  updateDialogue(VERA_DIALOGUES.loading);

  try {
    await loadScenario(config.file);
    showLoading(false);

    const dialogueKey = `ready_${currentScenarioKey}`;
    updateDialogue(VERA_DIALOGUES[dialogueKey] || VERA_DIALOGUES.welcome);

    // 显示 HUD
    document.getElementById('hud').classList.remove('hidden');
  } catch (error) {
    console.error('Failed to load scenario:', error);
    showLoading(false);
    updateDialogue('❌ 加载失败。请检查网络连��。');
  }
}

async function loadScenario(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  currentScenario = json;
  state.tick = 0;
  state.history = [];
  state.last = null;
  resetScene();
  buildSceneFromScenario(json);
  updateKPI();
}

function resetScene() {
  boxes.forEach((b) => scene.remove(b));
  boxes = [];
}

function buildSceneFromScenario(scenario) {
  const machines = scenario.machines || [];
  const cols = Math.ceil(Math.sqrt(machines.length));

  machines.forEach((m, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;

    // 创建机器立方体
    const geo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const mat = new THREE.MeshStandardMaterial({
      color: m.color || 0x667eea,
      metalness: 0.3,
      roughness: 0.5,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(col * 2.5 - cols, 0.6, row * 2.5 - 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      id: m.id,
      type: m.type,
      throughput: m.throughput_per_tick,
      cost: m.op_cost_per_tick,
    };

    // 添加旋转动画
    mesh.userData.rotationSpeed = (Math.random() - 0.5) * 0.02;

    scene.add(mesh);
    boxes.push(mesh);

    // 创建标签（文本贴图）
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.id.split('-')[0], canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    const labelGeo = new THREE.PlaneGeometry(1.5, 0.75);
    const labelMat = new THREE.MeshBasicMaterial({ map: texture });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.copy(mesh.position);
    label.position.y += 1.2;
    label.position.z -= 0.01;
    scene.add(label);
  });
}

// ===== 模拟循环 =====
function runTick() {
  if (!currentScenario) {
    updateDialogue('⚠️ 请先加载一个场景！');
    return;
  }

  state.tick += 1;
  const machines = currentScenario.machines || [];
  const people = currentScenario.people || [];

  // 计算生产
  let totalProduced = 0;
  machines.forEach((m) => {
    totalProduced += m.throughput_per_tick;
  });

  // 计算经济
  const marketPrice = currentScenario.market_price || 1;
  const revenue = totalProduced * marketPrice;

  let totalCost = 0;
  machines.forEach((m) => {
    totalCost += m.op_cost_per_tick || 0;
  });
  people.forEach((p) => {
    totalCost += p.wage_per_tick || 0;
  });

  // 合作奖励
  const coopBonus = currentScenario.coop_bonus || 0;
  const totalBonus = revenue * coopBonus;

  // 利润
  const profit = revenue - totalCost + totalBonus;

  state.last = {
    produced: totalProduced,
    revenue,
    cost: totalCost,
    bonus: totalBonus,
    profit,
    efficiency: totalProduced / Math.max(machines.length, 1),
  };

  state.history.push({ tick: state.tick, ...state.last });

  updateKPI();
  updateDialogue(VERA_DIALOGUES.tick_done);

  // 机器动画反应
  animateMachines();
}

function resetSimulation() {
  autoRunning = false;
  clearInterval(autoInterval);
  document.getElementById('btn-auto').classList.remove('hidden');
  document.getElementById('btn-pause').classList.add('hidden');

  state.tick = 0;
  state.history = [];
  state.last = null;
  updateKPI();
  updateDialogue('🔄 模拟已重置！');
}

function toggleAutoRun() {
  if (autoRunning) {
    autoRunning = false;
    clearInterval(autoInterval);
    document.getElementById('btn-auto').classList.remove('hidden');
    document.getElementById('btn-pause').classList.add('hidden');
    updateDialogue(VERA_DIALOGUES.auto_stopped);
  } else {
    autoRunning = true;
    document.getElementById('btn-auto').classList.add('hidden');
    document.getElementById('btn-pause').classList.remove('hidden');
    updateDialogue(VERA_DIALOGUES.auto_running);

    autoInterval = setInterval(() => {
      runTick();
    }, 800);
  }
}

// ===== KPI 更新 =====
function updateKPI() {
  const hud = document.getElementById('hud');
  if (!state.last) {
    hud.classList.add('hidden');
    return;
  }

  hud.classList.remove('hidden');
  document.getElementById('hud-tick').textContent = state.tick;
  document.getElementById('hud-produced').textContent = `${state.last.produced.toFixed(0)} 单位`;
  document.getElementById('hud-revenue').textContent = `$${state.last.revenue.toFixed(2)}`;
  document.getElementById('hud-cost').textContent = `$${state.last.cost.toFixed(2)}`;
  document.getElementById('hud-profit').textContent = `$${state.last.profit.toFixed(2)}`;
  document.getElementById('hud-bonus').textContent = `$${state.last.bonus.toFixed(2)}`;

  const efficiency = Math.min(100, (state.last.efficiency / 20) * 100);
  document.getElementById('hud-efficiency').textContent = `${efficiency.toFixed(0)}%`;
  document.getElementById('hud-bar-efficiency').style.width = `${efficiency}%`;
}

// ===== 数据导出 =====
function exportData() {
  if (state.history.length === 0) {
    updateDialogue('⚠️ 没有数据可导出。请先运行模拟！');
    return;
  }

  const csv = generateCSV();
  downloadCSV(csv, `simulation_${currentScenarioKey}_${Date.now()}.csv`);
  updateDialogue(VERA_DIALOGUES.export_ready);
}

function generateCSV() {
  const headers = ['Tick', 'Produced', 'Revenue', 'Cost', 'Bonus', 'Profit', 'Efficiency'];
  const rows = state.history.map((h) => [
    h.tick,
    h.produced.toFixed(2),
    h.revenue.toFixed(2),
    h.cost.toFixed(2),
    h.bonus.toFixed(2),
    h.profit.toFixed(2),
    h.efficiency.toFixed(2),
  ]);

  let csv = headers.join(',') + '\n';
  rows.forEach((row) => {
    csv += row.join(',') + '\n';
  });

  // 添加元数据
  csv += '\n# Metadata\n';
  csv += `# Scenario: ${currentScenarioKey}\n`;
  csv += `# Title: ${SCENARIOS_CONFIG[currentScenarioKey].title}\n`;
  csv += `# Export Date: ${new Date().toISOString()}\n`;

  return csv;
}

function downloadCSV(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.setAttribute('href', URL.createObjectURL(blob));
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ===== 对话更新 =====
function updateDialogue(text) {
  const elem = document.getElementById('dialogue-text');
  elem.style.animation = 'none';
  setTimeout(() => {
    elem.style.animation = '';
    elem.textContent = text;
  }, 10);
}

// ===== 辅助函数 =====
function showLoading(show, text = '加载中...') {
  const loader = document.getElementById('loading-indicator');
  const loaderText = document.getElementById('loading-text');
  if (show) {
    loader.classList.add('active');
    loaderText.textContent = text;
  } else {
    loader.classList.remove('active');
  }
}

function animateMachines() {
  boxes.forEach((box) => {
    box.rotation.x += 0.03;
    box.rotation.y += 0.04;
  });
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  const width = container.clientWidth;
  const height = container.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function animate() {
  requestAnimationFrame(animate);

  // 持续旋转机器（缓慢）
  boxes.forEach((box) => {
    box.rotation.x += box.userData.rotationSpeed * 0.5;
    box.rotation.y += box.userData.rotationSpeed * 0.8;
  });

  renderer.render(scene, camera);
}

// ===== 启动应用 =====
window.addEventListener('DOMContentLoaded', () => {
  init();
});