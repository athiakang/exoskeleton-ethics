# Exo / Ethics

A public-facing interactive website about **The Ethics of Robotic Exoskeletons**, designed for a general audience and grounded in technical evidence, uncertainty, and practical safeguards. The build is a static GitHub Pages site; the Technology section loads the uploaded `main.stl` mesh with a CSS fallback, and the `assets/` folder contains the wired page imagery.

## Run locally

From this directory:

```bash
python -m http.server 4173
```

Open `http://localhost:4173/`.

## Structure

- `styles.css` — shared charcoal editorial tokens, warm off-white type, teal/amber accents, responsive layouts, focus states, and reduced-motion rules
- `index.html` — semantic page sections, explicit audience/purpose framing, source trail, and accessible interaction targets
- `script.js` — sticky section state, direct section navigation, section back/next links, component dropdowns, ethical accordion, three-step scenario, role lens, reflection copy/print actions, principles accordion, and keyboard labels
- `stl-viewer.js` — Three.js STL loader, orbit controls, resize handling, and unlabelled fallback behavior
- `assets/` — uploaded page imagery used by the hero, technology comparison, and application cards
- `exoskeleton-homepage.svg` — original visual starting point retained as a Figma-importable concept reference

The page includes the main narrative sections: `Homepage`, `Technology`, `Applications`, `Evidence`, `Ethical Dilemmas`, `Scenario`, `Access`, and `Future`. The homepage uses `assets/mainpage.jpg` behind the original thesis text. The Technology section uses the uploaded passive and active exoskeleton images plus a privacy-conscious YouTube demonstration embed with an accessible “what to watch for” reflection panel; the video is framed as demonstration context, not evidence of long-term safety. Application cards use `assets/rehabilitation.jpg`, `assets/industrial.png`, and `assets/enhancement.png`. The technical diagram loads the uploaded STL without annotations; the explanatory component list stays outside the model.

## Interaction notes

- The component list explains typical exoskeleton parts outside the model. The uploaded STL remains unlabelled; the only model controls are rotate, zoom, and reset.
- Scenario answers reveal a neutral reflection before the next question is enabled. Back, restart, selected states, and keyboard activation are supported.
- Homepage role lens offers four neutral starting perspectives without replacing the directory.
- Technology includes a native five-term glossary and four expandable planning notes covering human control, evidence boundaries, workload and targets, and shared responsibility; the site ends after the Future section (07).
- The completed scenario can copy a plain-text reflection or open a print-focused reflection layout; neither action scores answers.
- Layout references are tuned for 1440px, 834px, and 390px widths.
