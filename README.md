# Future Survival: Community Workshop Simulator

An open-source interactive simulator and demo to visualize and explore "community workshop" models of production and living — small-scale, distributed, collaborative manufacturing that raises material resilience and community capacity.

This repository contains a web-based prototype (Three.js) and resources to help contributors build a richer simulator: scenarios, governance mechanics, economic models, and AI-assisted design.

## 🎮 Try the Interactive Demo ⭐ NEW

**Story-Driven Immersive Experience!**

Open the interactive demo inspired by educational tools like Promi. Guided by Vera (the workshop manager), explore three production models in real-time with:
- 🎯 Story-driven dialogue system
- 🎨 Beautiful gradient UI with game-style HUD  
- 📊 Real-time KPI monitoring
- 🔄 Compare three scenarios
- 📥 CSV data export

### Quick Start
```bash
cd web
python -m http.server 8000
# Open: http://localhost:8000/interactive.html
```

**[Full Interactive Demo Guide →](docs/INTERACTIVE_DEMO.md)**

---

## 📚 What This Project Does

### Goals
- Demonstrate how community workshops (shared tools, cooperative governance, training, and local markets) can increase physical production and resilience.
- Provide an open, extensible simulator for education, policy exploration, exhibitions, and research.
- Bootstrap an open-source community around the idea: designers, developers, local organizers, and researchers.

### Three Production Models Included
1. **🏘️ Community Workshop** — Collaborative, low-cost, high resilience (has cooperation bonus)
2. **🏭 Factory** — Centralized, high-efficiency, high-cost (no cooperation bonus)
3. **🌐 Distributed Individuals** — Independent, flexible, lacks scale (no coordination bonus)

---

## 🚀 Quick Start (Classic Version)

1. Clone this repository:
   ```bash
   git clone https://github.com/lianhch/Future-Survival-Community-Workshop-Simulator.git
   ```

2. Serve the `web/` folder:
   ```bash
   cd web
   python -m http.server 8000
   ```

3. Open your browser to `http://localhost:8000`
   - Classic demo: `index.html`
   - **Interactive demo: `interactive.html`** ⭐ (recommended)

---

## 📁 What is Included

- **`web/`** — Web-based prototype
  - `interactive.html` — Story-driven interactive demo ⭐ NEW
  - `app-interactive.js` — Interactive simulation engine with Vera dialogue
  - `index.html` — Classic demo
  - `app.js` — Original simulation engine

- **`scenarios/`** — Example scenario data (JSON)
  - `community.json` — Community workshop model
  - `factory.json` — Industrial factory model
  - `distributed.json` — Distributed individuals model

- **`docs/`** — Documentation
  - `INTERACTIVE_DEMO.md` — How to use the interactive version
  
- **`CONTRIBUTING.md`** — How to contribute
- **`LICENSE`** — MIT License

---

## 🎓 Key Features

### Interactive Demo Highlights
✅ **Vera's Guidance** — NPC character explains each production model  
✅ **Real-Time KPI Monitoring** — Watch efficiency, profit, cooperation bonuses  
✅ **3D Visualization** — See machines and production in action  
✅ **Data Export** — Download results as CSV  
✅ **No Dependencies** — Pure HTML/CSS/JavaScript + Three.js (CDN)  
✅ **Responsive Design** — Desktop, tablet, mobile  

### Educational Applications
- 💼 Economics & business model exploration
- 🏘️ Community studies and cooperative learning
- 🌱 Sustainable production discussion
- 📊 Data-driven decision making

---

## 🛠️ Ways to Contribute

### Good First Issues
- Add new scenario types (e.g., "urban-community.json")
- Improve KPI calculations (add energy, waste, resilience metrics)
- Create 3D models and replace placeholder boxes
- Build CSV/PNG export feature
- Add first-time user tutorial overlay
- Implement machine scheduling UI
- Add governance voting mechanics

See **[CONTRIBUTING.md](CONTRIBUTING.md)** for detailed guidelines.

---

## 💡 How It Works

### Simulation Loop (Per Tick)
```
1. Calculate total production from all machines
2. Calculate revenue = production × market_price
3. Calculate costs = operating costs + wages
4. Apply cooperation bonus (if applicable)
5. Calculate profit = revenue - costs + bonus
6. Update KPI display
```

### Key Insight
The **cooperation bonus** in the community model shows that collaborative approaches can outperform high-cost centralized production, especially for long-term resilience.

---

## 📄 License

MIT License — See [LICENSE](LICENSE) for details.

---

**Project Name:** Future Survival: Community Workshop Simulator  
**Created:** 2026 | **Status:** Active Development ✨