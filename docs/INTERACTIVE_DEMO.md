# 交互式演示说明

## 🎯 概述

这是 **未来生存社区工坊模拟器** 的交互式演示版本，灵感来自 Promi 教学系统的沉浸式体验。

### 特色

✨ **故事驱动的设计**
- 由 Vera（工坊管理员）角色引导用户
- 每个操作都有相应的对话和反馈
- 营造沉浸式探索氛围

🎮 **实时交互**
- 3D Three.js 可视化场景
- 实时 KPI 监控 HUD（仿游戏风格）
- 3 种可选的生产模式对比

📊 **数据导出**
- CSV 格式导出模拟数据
- 便于进一步分析和对比

---

## 🚀 快速开始

### 1. 访问演示

最简单的方式：在浏览器中打开 `web/interactive.html`

```bash
cd Future-Survival-Community-Workshop-Simulator/web
python -m http.server 8000
# 然后访问 http://localhost:8000/interactive.html
```

### 2. 使用说明

#### 左侧面板（交互区）
- **选择场景**：从 3 种生产模式中选择
  - 🏘️ **社区工坊** - 合作共享，小规模但有奖励
  - 🏭 **工厂** - 高效率但高成本，无合作奖励
  - 🌐 **分布式个体** - 独立生产者，缺乏规模优势

- **按钮功能**
  - 📂 **加载场景** - 初始化选定场景
  - 🔄 **重置** - 清除所有数据，重新开始
  - ▶️ **运行1步** - 执行一个模拟周期（Tick）
  - ⏯️ **自动运行** - 每 800ms 自动运行一步
  - ⏸ **暂停** - 停止自动运行
  - 📊 **导出数据** - 下载 CSV 数据文件

#### 右侧面板（3D 场景）
- **3D 可视化** - 显示机器和生产设备
- **HUD 面板** - 实时显示
  - 运行步数
  - 总产量、收入、成本、利润
  - 合作奖励
  - 效率指标（带进度条）

#### Vera 的对话
- 在每个操作后提供上下文反馈
- 引导用户理解不同生产模式的差异
- 提示用户比较和分析

---

## 📋 场景对比

### 社区工坊 (Community)
```json
{
  "machines": [
    {"id": "printer-1", "throughput_per_tick": 5, "op_cost_per_tick": 0.2},
    {"id": "printer-2", "throughput_per_tick": 4, "op_cost_per_tick": 0.2},
    {"id": "laser-1", "throughput_per_tick": 6, "op_cost_per_tick": 0.3}
  ],
  "people": 2,
  "market_price": 1.2,
  "coop_bonus": 0.3  // 30% 合作奖励
}
```
**特点**：中等产量，低成本，**高合作奖励**，最具可持续性

### 工厂 (Factory)
```json
{
  "machines": [
    {"id": "line-1", "throughput_per_tick": 40, "op_cost_per_tick": 5},
    {"id": "line-2", "throughput_per_tick": 35, "op_cost_per_tick": 4.5}
  ],
  "people": 1,
  "market_price": 1.0,
  "coop_bonus": 0.0  // 无奖励
}
```
**特点**：高产量，**高成本**，无合作奖励，缺乏韧性

### 分布式个体 (Distributed)
```json
{
  "machines": [
    {"id": "ind-1", "throughput_per_tick": 1, "op_cost_per_tick": 0.05},
    {"id": "ind-2", "throughput_per_tick": 1, "op_cost_per_tick": 0.05},
    {"id": "ind-3", "throughput_per_tick": 1, "op_cost_per_tick": 0.05}
  ],
  "people": 3,
  "market_price": 1.1,
  "coop_bonus": 0.0
}
```
**特点**：低产量，低成本，但**无协调优势**

---

## 🛠️ 技术堆栈

- **前端框架**：纯 HTML/CSS/JavaScript（无依赖）
- **3D 图形**：Three.js (CDN)
- **风格**：现代渐变 UI + 游戏风格 HUD
- **响应式**：支持桌面和平板

---

## 📊 KPI 计算逻辑

每个 Tick（模拟步）的计算：

```javascript
totalProduced = sum(machine.throughput_per_tick)
revenue = totalProduced * market_price
totalCost = sum(machine.op_cost_per_tick + worker.wage_per_tick)
coopBonus = revenue * coop_bonus_rate
profit = revenue - totalCost + coopBonus
efficiency = totalProduced / num_machines
```

**关键洞察**：
- 社区工坊的合作奖励弥补了较低的产量
- 工厂高产但成本高，长期利润不一定最优
- 分布式模式灵活但缺乏规模

---

## 🎓 教学应用

这个演示可用于：

1. **经济学课程** - 对比生产模式
2. **社会学研究** - 探索合作vs竞争
3. **可持续发展** - 讨论韧性和本地化
4. **商业模拟** - 学生决策实验

---

## 🔮 未来扩展

- [ ] 添加更多场景类型
- [ ] 支持场景参数自定义
- [ ] 多人对比视图（并排三种模式）
- [ ] 高级图表和数据可视化
- [ ] 移动端优化
- [ ] 多语言支持

---

## 💬 反馈

有建议？在 Issues 中创建讨论或 Pull Request！

## 许可证

MIT
