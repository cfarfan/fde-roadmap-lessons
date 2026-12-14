# cfarfan.github.io: crash courses as animated lessons

An offline, interactive home for short crash courses. Each lesson is a diagram you step through:
requests, tokens and documents move between boxes, numbers change, and a short quiz closes it.
One engine runs every course; each course is a folder under `courses/`.

| Course | Folder | Based on |
|---|---|---|
| Forward Deployed Engineer | `courses/fde/` | the 15 steps of the [Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap) |

## Run it

Open `index.html` in a browser. There is no build step and no server, and it works offline
(only the "Go deeper" and reading-list links go online). `index.html?course=<id>` opens a given course;
without it the first course in `courses/index.js` opens.

```sh
xdg-open index.html            # or: python3 -m http.server and visit http://localhost:8000
```

- **Home:** the course's landing page: its steps, your progress, and a course picker once there is more than one course.
- **Sidebar:** the course's steps; the current step expands to its lessons. `/` searches.
- **Lesson:** `←` / `→` or Back / Next; the ↻ button replays the animation; the bars jump to a step.
- **Step pages:** the full reading list for that step, with checkboxes to track what you've read.
- **Themes:** `Alt+T` cycles light, dark, citrus, bubblegum, synthwave, volt and 8-bit (`Alt+Shift+T` goes back).
- **Progress** is saved in the browser's localStorage, per course. Theme and language are shared by all courses.

## Layout

```
index.html, app.js, styles.css   the engine (vanilla JS, SVG diagrams, hash routing)
layout.js                        node text layout, shared by the app and the validator
themes.css                       color themes
landing.css                      the home page (#/): hero, step cards, how-it-works; landing colors per theme
assets/pixel-font.css            "Field Pixel", the 8-bit theme's font, embedded (built by scripts/make_pixel_font.py)
icons.js                         the icon set and the rules that pick an icon for each node
i18n/core.js                     picks the course and language, loads the course, overlays translations
i18n/ui.js                       interface strings shared by every course
courses/index.js                 the site name and the list of courses
courses/<id>/course.js           course settings: number of lesson files, translations, landing picture, step icons
courses/<id>/ui.js               the course's own text: tab title, sidebar subtitle, landing copy
courses/<id>/roadmap.js          steps, phases, intros and reading lists
courses/<id>/lessons/stepNN.js   lessons for step NN (schema in CONTENT.md)
courses/<id>/i18n/<lang>/        translated roadmap and lessons
courses/fde/gen_roadmap.py       regenerate the FDE roadmap.js when the upstream roadmap changes
scripts/validate.js              check lesson files (references, bounds, overlaps, quiz answers), every course
scripts/i18n.js                  print English source for translators; check translations
scripts/shot.sh                  headless-Chromium screenshot of any route, prints console errors
```

## Adding or editing lessons

See [CONTENT.md](CONTENT.md) for the lesson schema, the style guide and how to add a course, then:

```sh
node scripts/validate.js                       # every course; or: node scripts/validate.js fde
scripts/shot.sh '#/l/rag-request-path/3' /tmp/rag.png
```

## Credits

The FDE course's structure, step intros and reading list come from the
[Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap)
by Amit Shekhar / Outcome School, licensed under Apache-2.0 (see `NOTICE`). The lesson text and
diagrams in `courses/fde/lessons/` are original to this repository. Linked blog posts and videos are
the work of their authors and are not copied here.
