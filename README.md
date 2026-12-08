# brutal.css

Brutalist CSS from [pavelfesenko.com](https://pavelfesenko.com): hard borders, hard
shadows, heavy uppercase type, electric cyan `#00d5ff` + amber `#ffb000`.

One plain CSS file, no JavaScript, no build step. Every colour, font and size is a
CSS custom property, so re-theming is a few lines.

**Live showcase: <https://brutalist.pavelfesenko.com>**

Open [`index.html`](index.html) for a showcase of every component. The bar at the
top switches between the six colour palettes and light / dark mode.

![Palettes](screenshots/palettes-light.png)

## 1. Add it to a page

```html
<!-- fonts (optional, falls back to Arial Black / system-ui) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;600;700&display=swap" rel="stylesheet">

<!-- the library -->
<link rel="stylesheet" href="brutal.min.css">

<!-- optional helpers: closing alerts, filter chips, palette switcher -->
<script src="brutal.js"></script>
```

Copy `dist/brutal.min.css` (minified, ~23 KB) or `brutal.css` (readable, commented)
next to your page. When the repository is public you can also load a fixed version from jsDelivr:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/profiiqus/brutal-theme@v1.1.0/dist/brutal.min.css">
<script src="https://cdn.jsdelivr.net/gh/profiiqus/brutal-theme@v1.1.0/brutal.js"></script>
```

Then a minimal page:

```html
<body class="b-dots">
  <main class="b-page">
    <p class="b-kicker">DevOps engineer · Prague</p>
    <h1 class="b-display">
      <span>Pavel</span>
      <span class="b-block">Fesenko</span>
    </h1>
    <p class="b-lead">Short intro text.</p>

    <section class="b-section">
      <h2 class="b-heading">About me</h2>
      <div class="b-prose"><p>…</p></div>
    </section>
  </main>
</body>
```

## 2. What it does without classes

Plain HTML already looks right: `h1`–`h6` (Archivo Black, uppercase), `p`, `a`
(thick cyan underline, amber on hover), `ul`/`ol` (square cyan bullets, amber
numbers), `blockquote`, `code`, `pre`, `kbd`, `mark`, `hr`, `::selection` and
focus outlines.

## 3. Classes

All classes start with `b-` so they don't clash with your own CSS.

| Area | Classes |
|---|---|
| Layout | `b-page` (centred 880px column), `b-section` (big top gap), `b-grid` + `b-grid--2/3/4`, `b-row` (wrapping flex row), `b-stack` (vertical spacing), `b-footer`, `b-dots` (dotted background, put it on `body`) |
| Text | `b-kicker`, `b-display` (giant title, each `<span>` on its own line), `b-block` / `--accent` / `--paper` (text on a coloured block with a hard shadow), `b-heading` / `--primary` (underlined section title), `b-lead`, `b-prose`, `b-muted`, `b-accent-text`, `b-upper`, `b-mono` |
| Links | `b-link--accent`, `b-link--plain`, `b-link--big`, `b-links` (vertical list of big links) |
| Buttons | `b-btn` + `--primary`, `--accent`, `--ghost`, `--danger`, `--sm`, `--lg`, `--block`; `disabled` or `aria-disabled="true"` |
| Cards | `b-card` + `--link` (clickable, lifts on hover), `--shadow`, `--primary`, `--accent`, `--dark`; parts `b-card__title` (`--sm`), `b-card__sub`, `b-card__arrow`, `b-card__footer` |
| Chips & tags | `b-chip` (active with `aria-pressed="true"` or `.is-active`), `b-tags` + `b-tag` (`.is-dim` fades one out), `b-label` + `--primary/--accent/--success/--danger`, `b-badge` |
| Forms | `b-field` (label + control + hint), `b-input`, `b-select`, `b-textarea`, `b-check` (wraps a checkbox or radio), `b-hint`, `b-hint--error`, `aria-invalid="true"` for errors |
| Modal | `<dialog class="b-modal">` + `b-modal__body`, `b-modal__title`, `b-modal__close`, `b-modal__actions`; `b-modal--accent`. Open with `data-modal-open="#id"` (brutal.js) or `dialog.showModal()` |
| Feedback | `b-alert` + `--accent/--success/--danger`, `b-alert--dismissible` + `b-alert__close` (X button, needs `brutal.js`), `b-progress` (`<span style="--value:72%">`) |
| Backgrounds | `b-panel` (+ `--shadow`), colours `b-bg--primary/--accent/--paper/--ink`, patterns `b-bg--dots/--grid/--stripes/--halftone` (combine a colour with a pattern), `b-band` (full-width strip) |
| Images in text | `b-figure` + `b-caption`, `b-float-left` / `b-float-right` (+ `b-float--sm/--lg`), `b-flow` (wrapper that contains floats), `b-clear`, `b-pullquote`, `b-tilt` / `b-tilt-r`, `b-gallery`, `b-embed` (16:9 iframe/video), `b-ratio-square/-wide/-tall`, `b-media--reverse` |
| Data | `b-table`, `b-table-wrap` (scrolls on small screens) |
| Media | `b-frame` / `--primary` (border + hard shadow on a picture), `b-media` + `b-media__img` (picture left, text right; floats on phones) |
| Theme switcher | `b-switcher`, `b-swatch` (see section 4) |
| Other | `b-nav` + `b-nav__brand` + `b-nav__links` (`aria-current="page"` marks the active link), `b-divider` (striped `<hr>`) |

The showcase (`index.html`) has a copy-paste example of each one.

### Examples

```html
<a class="b-btn b-btn--primary" href="#">Get started</a>

<a class="b-card b-card--link b-card--primary" href="/cv.pdf">
  <span class="b-card__title">CV</span>
  <span class="b-card__sub">Experience and projects</span>
  <span class="b-card__arrow" aria-hidden="true">↗</span>
</a>

<ul class="b-tags">
  <li class="b-tag">Kubernetes</li>
  <li class="b-tag">Terraform</li>
</ul>

<!-- closable alert -->
<div class="b-alert b-alert--danger b-alert--dismissible" role="alert">
  <strong>Error</strong> Pipeline failed.
  <button class="b-alert__close" type="button" aria-label="Close">✕</button>
</div>

<!-- modal: the link still works without JS -->
<a class="b-btn" href="cv-en.pdf" data-modal-open="#cv">Download CV</a>
<dialog class="b-modal" id="cv" aria-labelledby="cv-title">
  <div class="b-modal__body">
    <button class="b-modal__close" type="button" data-modal-close aria-label="Close">✕</button>
    <h2 class="b-modal__title" id="cv-title">Which language?</h2>
    <div class="b-modal__actions">
      <a class="b-btn b-btn--primary" href="cv-en.pdf" data-modal-close>English</a>
      <a class="b-btn b-btn--accent" href="cv-cz.pdf" data-modal-close>Čeština</a>
    </div>
  </div>
</dialog>

<!-- picture in text: the paragraph wraps around it -->
<div class="b-prose b-flow">
  <figure class="b-figure b-float-left">
    <img class="b-frame" src="photo.jpg" alt="…">
    <figcaption class="b-caption">Caption</figcaption>
  </figure>
  <p>Long paragraph…</p>
</div>

<!-- coloured box -->
<div class="b-panel b-bg--primary b-panel--shadow">…</div>

<div class="b-field">
  <label for="mail">Email</label>
  <input class="b-input" id="mail" type="email">
  <span class="b-hint">We never share it.</span>
</div>
```

## 4. Theming

### Palettes

Six ready-made palettes. Set one on `<html>`:

```html
<html data-palette="acid">
```

| Palette | Primary | Accent | Feel |
|---|---|---|---|
| `cyan` (default) | `#00d5ff` electric cyan | `#ffb000` amber | the original site |
| `bubblegum` | `#ff90e8` pink | `#ffc900` yellow | playful, shop-like |
| `acid` | `#00ff75` neon green | `#dd7dff` violet | rave / terminal |
| `riso` | `#2b3dff` riso blue | `#ff5a1f` fluoro orange | print, poster |
| `sunset` | `#ff5d5d` coral | `#ffe14d` hot yellow | warm, loud |
| `grape` | `#b18cff` lavender | `#2ee6b0` mint | soft, calm |

Each palette also tints the page background a little, in both light and dark mode.
In light mode, the accent used as text (`--b-accent-text`) is darkened automatically
so it stays readable.

To let visitors switch, add buttons and `brutal.js` (it remembers the choice):

```html
<div class="b-switcher">
  <div class="b-switcher__group">
    <button class="b-swatch" data-palette-set="cyan" style="--sw-a:#00d5ff;--sw-b:#ffb000">Cyan</button>
    <button class="b-swatch" data-palette-set="acid" style="--sw-a:#00ff75;--sw-b:#dd7dff">Acid</button>
  </div>
  <div class="b-switcher__group">
    <button class="b-chip" data-theme-set="auto">Auto</button>
    <button class="b-chip" data-theme-set="light">Light</button>
    <button class="b-chip" data-theme-set="dark">Dark</button>
  </div>
</div>
```

Load `brutal.js` in `<head>` (without `defer`) so the saved palette is applied
before the page paints.

### Your own colours

Override the tokens after the library is loaded:

```css
:root {
  --b-primary: #2b3dff;     /* blue instead of cyan */
  --b-on-primary: #fff;     /* text on primary must stay readable */
  --b-accent: #ff5a1f;      /* orange instead of amber */
  --b-shadow: 12px;         /* bigger hard shadows */
  --b-border: 4px;
}
```

You can also set tokens on one element only, e.g.
`<div class="b-card" style="--b-paper:#fff3d6">`.

Main tokens: `--b-bg`, `--b-text`, `--b-muted`, `--b-paper`, `--b-ink`, `--b-line`,
`--b-primary`, `--b-on-primary`, `--b-accent`, `--b-on-accent`, `--b-accent-text`,
`--b-success`, `--b-danger`, `--b-font-display`, `--b-font-sans`, `--b-font-mono`,
`--b-font-size`, `--b-border`, `--b-border-thin`, `--b-shadow`, `--b-shadow-sm`,
`--b-lift`, `--b-radius`, `--b-container`, `--b-gap`. See the top of `brutal.css`
for all of them.

### Light and dark

Dark is the default; light follows the visitor's system setting. To force one:

```html
<html data-theme="light">   <!-- or "dark" -->
```

## 5. brutal.js (optional)

The CSS works on its own. `brutal.js` (4 KB, no dependencies) adds four things:

- **Closing alerts:** any `.b-alert__close` (or an element with `data-dismiss=".selector"`) removes its alert.
- **Filter chips**, like on the homepage:

  ```html
  <div class="b-row" data-filter-for="#tags">
    <button class="b-chip" data-filter="all" aria-pressed="true">All</button>
    <button class="b-chip" data-filter="infra" aria-pressed="false">Infra</button>
  </div>
  <ul class="b-tags" id="tags">
    <li class="b-tag" data-cat="infra">Docker</li>
  </ul>
  ```
- **Modals:** `data-modal-open="#id"` opens a `<dialog class="b-modal">`; `data-modal-close`, Esc or a click outside closes it.
- **Palette and mode switching** with `data-palette-set` / `data-theme-set`, saved in `localStorage`.

## 6. Building the minified file

Only needed after editing `brutal.css`:

```sh
npm install
npm run build      # writes dist/brutal.min.css
```

## Browser support

Current Chrome, Edge, Firefox and Safari. Uses `color-mix()` and
`:focus-visible`; older browsers simply skip those small details.

## License

MIT
