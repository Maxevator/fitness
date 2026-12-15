# FORM — Calisthenics
A static, mobile-first, original calisthenics progression and training web app.
No dependencies, API keys, build or backend.

## Deploy to GitHub Pages
1. Create a GitHub repository (e.g. `calisthenics`). For a free GitHub account, choose public.
2. Upload the contents of this folder to the repository root (not the folder itself). Ensure index.html is at root.
3. In the repo, Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
4. Use the URL shown in Settings → Pages, typically https://YOUR-USERNAME.github.io/calisthenics/.
5. Open the app and go to Profile → Import backup. Import your **separate personal profile JSON** from your device. Do not upload personal backup files to a public repository.
6. On iPhone, open the site in Safari → Share → Add to Home Screen → Open as Web App. A service worker caches the core app for offline use following a successful online visit.

For an existing personal Pages website, copy the app files into a `calisthenics/` directory and commit them. Relative asset paths support either layout.

## Run locally
From this directory: `python3 -m http.server 8000`, then open http://localhost:8000.
Directly opening index.html also works for basic use, but offline installation requires HTTPS or localhost.

## How the system works
- Explore nine branches and 66 skills. Locked milestones are visible.
- Open a skill for its requirements, practice target, technique cue and prerequisite pathway.
- Save a clean assessment to earn mastery only after meeting the target and prerequisites with the equipment specified. Self-reported baseline estimates are not mastery.
- Workout generator: 15–45 minutes, six focus choices, three readiness levels; estimated time includes warmup and rest. It favors unmastered prerequisites, recent exercise variety and accessible equipment.
- Log actual sets/reps/holds, RIR and notes; workout data records personal bests without automatic mastery.
- Profile includes equipment, baseline, goal and coaching setting. Advanced skills require appropriate equipment and are excluded from normal automatic training unless supported by readiness and the coaching setting.
- Export backups regularly. Browser localStorage is not cross-device sync. Different browsers, devices, or an installed web app may use different local stores; import the most recent backup to transfer progress. Import and reset replace the current local data.
- No sign-in, ads, analytics, or network calls except static site loading and optional visits to the external guidance link.

## Safety / exercise guidance
These are original progression heuristics, not scientifically validated prerequisites or medical clearance. Train within comfortable ranges, avoid training to failure on high skill work, progress gradually, account for your lifting, and seek qualified coaching for inversion or advanced skills. Stop on pain or poor control. The generator makes estimates, not fixed clinical prescriptions. General guidance: [ACSM 2026 resistance training recommendations](https://acsm.org/resistance-training-guidelines-update-2026/).

## Files
index.html — shell; style.css — responsive UI; data.js — skill library; app.js — app logic; sw.js / manifest.webmanifest / icon.svg — offline and installable app.
