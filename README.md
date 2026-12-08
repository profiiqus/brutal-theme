# brutal.css

Brutalist CSS from [pavelfesenko.com](https://pavelfesenko.com): hard borders, hard
shadows, heavy uppercase type, electric cyan `#00d5ff` + amber `#ffb000`.

One plain CSS file, no JavaScript, no build step. Every colour, font and size is a
CSS custom property, so re-theming is a few lines.

Open [`index.html`](index.html) for a showcase of every component (it has a
theme switch in the top right corner).

## 1. Add it to a page

```html
<!-- fonts (optional, falls back to Arial Black / system-ui) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;600;700&display=swap" rel="stylesheet">

<!-- the library -->
<link rel="stylesheet" href="brutal.min.css">
```

Copy `dist/brutal.min.css` (minified, 16 KB) or `brutal.css` (readable, commented)
next to your page. Once the repo is on GitHub you can also load it from jsDelivr:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/profiiqus/brutal-theme@main/dist/brutal.min.css">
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
| Feedback | `b-alert` + `--accent/--success/--danger`, `b-progress` (`<span style="--value:72%">`) |
| Data | `b-table`, `b-table-wrap` (scrolls on small screens) |
| Media | `b-frame` / `--primary` (border + hard shadow on a picture), `b-media` + `b-media__img` (picture left, text right; floats on phones) |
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

<div class="b-field">
  <label for="mail">Email</label>
  <input class="b-input" id="mail" type="email">
  <span class="b-hint">We never share it.</span>
</div>
```

## 4. Theming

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

## 5. Filter chips (optional JS)

The library is CSS only. For chips that filter tags, like on the homepage:

```html
<button class="b-chip" data-filter="all" aria-pressed="true">All</button>
<button class="b-chip" data-filter="infra" aria-pressed="false">Infra</button>
<ul class="b-tags" id="tags">
  <li class="b-tag" data-cat="infra">Docker</li>
</ul>
<script>
  const chips = document.querySelectorAll('.b-chip');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    document.querySelectorAll('#tags .b-tag').forEach((t) =>
      t.classList.toggle('is-dim', chip.dataset.filter !== 'all' && t.dataset.cat !== chip.dataset.filter));
  }));
</script>
```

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
