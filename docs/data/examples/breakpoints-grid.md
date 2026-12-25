---
title: Breakpoints and grid
description: The width and height classes, mobile first, and the 4, 8 and 12 columns grid.
sidebar:
  order: 6
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

Resize the window: the labels and the number of columns follow.

```scss demo
@use "sass:map";
@use "@zairakai/mithril-scss/src/grid";
@use "@zairakai/mithril-scss/src/mixins" as mx;
@use "@zairakai/mithril-scss/src/variables" as v;

.ex-grid {
  @extend %grid;
}

.ex-cell {
  padding: 0.5rem;
  text-align: center;
  background: var(--primary-container);
  color: var(--on-primary-container);
}

.ex-width::after {
  content: "base";
}

@each $class, $width in v.$breakpoints {
  @include mx.media-queries($class) {
    .ex-width::after {
      content: "#{$class} (#{$width} and more)";
    }
  }
}

.ex-height::after {
  content: "base";
}

@each $class, $height in v.$breakpoints-height {
  @include mx.media-queries-height($class) {
    .ex-height::after {
      content: "#{$class} (#{$height} and more)";
    }
  }
}
```

```html demo
<p class="ex-width">Width class: </p>
<p class="ex-height">Height class: </p>
<div class="ex-grid">
  <div class="ex-cell">1</div>
  <div class="ex-cell">2</div>
  <div class="ex-cell">3</div>
  <div class="ex-cell">4</div>
  <div class="ex-cell">5</div>
  <div class="ex-cell">6</div>
  <div class="ex-cell">7</div>
  <div class="ex-cell">8</div>
  <div class="ex-cell">9</div>
  <div class="ex-cell">10</div>
  <div class="ex-cell">11</div>
  <div class="ex-cell">12</div>
</div>
```
