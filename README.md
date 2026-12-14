# Field Ready: the FDE roadmap as animated lessons

An offline, interactive course that follows the 15 steps of the
[Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap).
Each lesson is a diagram you step through: requests, tokens and documents move between boxes,
numbers change, and a short quiz closes it.

## Run it

Open `index.html` in a browser. There is no build step and no server, and it works offline
(only the "Go deeper" and reading-list links go online).

```sh
xdg-open index.html            # or: python3 -m http.server and visit http://localhost:8000
```

- **Sidebar:** the 15 roadmap steps; the current step expands to its lessons. `/` searches.
- **Lesson:** `←` / `→` or Back / Next; the ↻ button replays the animation; the bars jump to a step.
- **Step pages:** the roadmap's full reading list for that step, with checkboxes to track what you've read.
- **Progress** is saved in the browser's localStorage (per browser, per profile).

## Layout

```
index.html, app.js, styles.css   the player (vanilla JS, SVG diagrams, hash routing)
layout.js                        node text layout, shared by the app and the validator
themes.css                       extra color themes (Alt+T cycles: light, dark, citrus, bubblegum, synthwave, volt, 8-bit)
landing.css                      the home page (#/): hero, step cards, how-it-works; landing colors per theme
assets/pixel-font.css            "Field Pixel", the 8-bit theme's font, embedded (built by scripts/make_pixel_font.py)
icons.js                         the icon set and the rules that pick an icon for each node
i18n/core.js, i18n/ui.js         language choice, translation overlay, interface strings
content/i18n/<lang>/             translated roadmap and lessons (es, pt-BR, de, ja)
scripts/i18n.js                  print English source for translators; check translations
content/roadmap.js               generated from the roadmap README: steps, intros, 206 reading links
content/lessons/stepNN.js        lessons for roadmap step NN (schema in CONTENT.md)
scripts/gen_roadmap.py           regenerate roadmap.js when the upstream roadmap changes
scripts/validate.js              check lesson files (references, bounds, overlaps, quiz answers)
scripts/shot.sh                  headless-Chromium screenshot of any route, prints console errors
```

## Adding or editing lessons

See [CONTENT.md](CONTENT.md) for the lesson schema and style guide, then:

```sh
node scripts/validate.js
scripts/shot.sh '#/l/rag-request-path/3' /tmp/rag.png
```

## Credits

The curriculum structure, step intros and reading list come from the
[Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap)
by Amit Shekhar / Outcome School, licensed under Apache-2.0 (see `NOTICE`). The lesson text and
diagrams in `content/lessons/` are original to this repository. Linked blog posts and videos are
the work of their authors and are not copied here.
