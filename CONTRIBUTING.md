# Contributing to Future Survival: Community Workshop Simulator

Thanks for wanting to contribute! This project is intentionally kept minimal so contributors can quickly add simulation features, UI polish, assets, scenarios and educational content.

How to get started (local dev)
1. Clone the repo and serve the `web/` folder as a static site (no build step needed):
   - git clone https://github.com/lianhch/Future-Survival-Community-Workshop-Simulator.git
   - cd Future-Survival-Community-Workshop-Simulator/web
   - python -m http.server 8000
   - open http://localhost:8000
2. Edit `web/app.js` and refresh the page. The demo is intentionally small so changes are visible quickly.

Project structure
- web/ — minimal front-end demo (index.html + app.js)
- scenarios/ — JSON scenario files used by the demo
- docs/ — (future) educational materials and spec

Coding conventions
- Keep JavaScript plain and dependency-free for the minimal demo.
- Use clear, short commits and a descriptive commit message.
- Add tests or example scenarios when adding simulation logic.

Good first issues (suggested tasks)
- Add a new scenario JSON (e.g., "urban-community.json") with different demand profiles.
- Improve KPI calculations in `web/app.js` (add energy, waste, and resilience metrics).
- Replace placeholder 3D boxes with glTF models in `web/` and update scene placement.
- Implement a CSV/PNG export of KPI report from the UI.
- Add a small tutorial overlay guiding first-time users through the simulator.

How to contribute code
1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-thing`
3. Commit and push: `git push origin feature/your-thing`
4. Open a pull request and describe the change and why it's helpful.

Community & Communication
- Open issues for bugs and feature requests
- Use PR descriptions to explain design decisions

License
This project uses the MIT License — see LICENSE in the repository.
