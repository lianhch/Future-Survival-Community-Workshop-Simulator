# Future Survival: Community Workshop Simulator

An open-source interactive simulator and demo to visualize and explore "community workshop" models of production and living — small-scale, distributed, collaborative manufacturing that raises material production capacity for local communities.

This repository contains a minimal web-based prototype (Three.js) and resources to help contributors build a richer simulator: scenarios, governance mechanics, economic models, and AI-assisted design integrations.

Goals
- Demonstrate how community workshops (shared tools, cooperative governance, training, and local markets) can increase physical production and resilience.
- Provide an open, extensible simulator for education, policy exploration, exhibitions, and research.
- Bootstrap an open-source community around the idea: designers, developers, local organizers, and researchers.

Quick demo (first-run)
1. Clone this repository:
   git clone https://github.com/lianhch/Future-Survival-Community-Workshop-Simulator.git
2. Serve the `web/` folder with a static server (recommended):
   - Python 3: `cd web && python -m http.server 8000` and open http://localhost:8000
   - Or any static host / GitHub Pages.
3. Open the page and try the scenario switcher and simple KPI panel.

What is included
- `web/` - a minimal Three.js-based prototype (index.html + app.js). No build step required.
- `scenarios/` - example scenario data (JSON) for the simulator (community, factory, distributed).
- `README.md` - this file.
- `CONTRIBUTING.md` - how to contribute and first issues list.
- `LICENSE` - MIT

Next steps and ways to help
- Improve the simulation engine (resource flows, scheduling, worker skills, repairs).
- Add richer 3D assets and UI/UX polish (React + react-three-fiber version, VR mode).
- Integrate AI-assisted design: parameterized templates + LLM-based guidance.
- Create educational scenarios and real-world case data.

If you want me to push more advanced prototypes (React / r3f version) or connect LLM demos, tell me and I'll prepare the next branch.

---

Project name: Future Survival: Community Workshop Simulator

License: MIT
