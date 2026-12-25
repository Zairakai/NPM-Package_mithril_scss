---
title: Accessibility
description: Reduced motion, more contrast and forced colors.
sidebar:
  order: 8
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

Change the preference in the system, or emulate it in the developer tools (Chrome: Rendering panel).

| Preference | What the styles do |
| --- | --- |
| `prefers-reduced-motion: reduce` | the animations, transitions and the ripple stop |
| `prefers-contrast: more` | the borders and the muted text are stronger |
| `forced-colors: active` | the system colors are used, the ripple is removed |

```scss demo
@use "@zairakai/mithril-scss/animations";
```

```html demo
<button type="button" class="button ripple">Ripple</button>
<span class="badge animate-pulse">Pulse</span>
<div class="card"><div class="card-body">A border and a surface.</div></div>
```
