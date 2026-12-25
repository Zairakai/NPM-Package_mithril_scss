---
title: Shapes and elevation
description: The corner radius steps, their sides, and the elevation levels.
sidebar:
  order: 2
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

## Corner radius

```scss demo
@use "@zairakai/mithril-scss/src/mixins" as mx;
@use "@zairakai/mithril-scss/src/variables" as v;

.ex-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.ex-box {
  display: grid;
  place-items: center;
  inline-size: 8rem;
  block-size: 5rem;
  font-size: 0.75rem;
  text-align: center;
}

.ex-box {
  color: var(--on-primary-container);
  background: var(--primary-container);
}

@each $step, $radius in v.$shape-radius {
  .ex-#{$step} {
    @include mx.shape($step);
  }
}

@each $side in top, bottom, left, right, top-left, bottom-right {
  .ex-side-#{$side} {
    @include mx.shape(extra-large, $side);
  }
}
```

```html demo
<div class="ex-row">
  <div class="ex-box ex-none">none</div>
  <div class="ex-box ex-extra-small">extra-small</div>
  <div class="ex-box ex-small">small</div>
  <div class="ex-box ex-medium">medium</div>
  <div class="ex-box ex-large">large</div>
  <div class="ex-box ex-large-increased">large-increased</div>
  <div class="ex-box ex-extra-large">extra-large</div>
  <div class="ex-box ex-extra-large-increased">extra-large-increased</div>
  <div class="ex-box ex-extra-extra-large">extra-extra-large</div>
  <div class="ex-box ex-full">full</div>
</div>
<p>One side or one corner of <code>extra-large</code>:</p>
<div class="ex-row">
  <div class="ex-box ex-side-top">top</div>
  <div class="ex-box ex-side-bottom">bottom</div>
  <div class="ex-box ex-side-left">left</div>
  <div class="ex-box ex-side-right">right</div>
  <div class="ex-box ex-side-top-left">top-left</div>
  <div class="ex-box ex-side-bottom-right">bottom-right</div>
</div>
```

## Elevation

```scss demo
@use "@zairakai/mithril-scss/src/mixins" as mx;

.ex-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.ex-card {
  display: grid;
  place-items: center;
  inline-size: 8rem;
  block-size: 5rem;
  font-size: 0.75rem;
  text-align: center;
}

.ex-card {
  background: var(--surface-container-low);
  border-radius: 12px;
}

@for $level from 0 through 5 {
  .ex-level-#{$level} {
    @include mx.elevation($level);
  }
}
```

```html demo
<div class="ex-row">
  <div class="ex-card ex-level-0">level 0</div>
  <div class="ex-card ex-level-1">level 1</div>
  <div class="ex-card ex-level-2">level 2</div>
  <div class="ex-card ex-level-3">level 3</div>
  <div class="ex-card ex-level-4">level 4</div>
  <div class="ex-card ex-level-5">level 5</div>
</div>
```
