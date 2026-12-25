---
title: Motion
description: The keyframes, a timing for each element, durations, easings, and what opens and closes.
sidebar:
  order: 5
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

## Keyframes

Close and open the box to play them again. The `-out` ones end invisible, so they loop here.

```scss demo
@use "@zairakai/mithril-scss/animations";

.ex-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 0;
}

.ex-chip {
  display: inline-block;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  border: 1px solid var(--outline);
  border-radius: 8px;
}
```

```html demo
<details open>
<summary>Play</summary>
<div class="ex-row">
  <span class="ex-chip animate-fade-in">fade-in</span>
  <span class="ex-chip animate-fade-out animate-infinite">fade-out</span>
  <span class="ex-chip animate-scale-in">scale-in</span>
  <span class="ex-chip animate-scale-out animate-infinite">scale-out</span>
  <span class="ex-chip animate-slide-up-in">slide-up-in</span>
  <span class="ex-chip animate-slide-up-out animate-infinite">slide-up-out</span>
  <span class="ex-chip animate-slide-down-in">slide-down-in</span>
  <span class="ex-chip animate-slide-down-out animate-infinite">slide-down-out</span>
  <span class="ex-chip animate-slide-start-in">slide-start-in</span>
  <span class="ex-chip animate-slide-start-out animate-infinite">slide-start-out</span>
  <span class="ex-chip animate-slide-end-in">slide-end-in</span>
  <span class="ex-chip animate-slide-end-out animate-infinite">slide-end-out</span>
  <span class="ex-chip animate-spin">spin</span>
  <span class="ex-chip animate-pulse">pulse</span>
  <span class="ex-chip animate-shake">shake</span>
</div>
</details>
```

## A timing for each element

```scss demo
@use "@zairakai/mithril-scss/animations";
```

```html demo
<details open>
<summary>Play</summary>
<button type="button" class="button animate-scale-in animate-duration-long2">Submit</button>
<button type="button" class="button animate-scale-in animate-duration-extra-long4 animate-delay-long2 animate-easing-emphasized-decelerate">Reset</button>
</details>
```

## Durations and easings of Material 3

```scss demo
@use "@zairakai/mithril-scss/src/variables" as v;

.ex-bar {
  inline-size: 8rem;
  margin: 0.25rem 0;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  color: var(--on-primary-container);
  background: var(--primary-container);
}

@keyframes ex-grow {
  to {
    inline-size: 100%;
  }
}

@each $name, $time in v.$durations {
  .ex-d-#{$name} {
    animation: ex-grow $time linear infinite alternate;
  }
}

@each $name, $curve in v.$easings {
  .ex-e-#{$name} {
    animation: ex-grow 1500ms $curve infinite alternate;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ex-bar {
    animation: none;
  }
}
```

```html demo
<details>
<summary>Durations</summary>
  <div class="ex-bar ex-d-short1">short1</div>
  <div class="ex-bar ex-d-short2">short2</div>
  <div class="ex-bar ex-d-short3">short3</div>
  <div class="ex-bar ex-d-short4">short4</div>
  <div class="ex-bar ex-d-medium1">medium1</div>
  <div class="ex-bar ex-d-medium2">medium2</div>
  <div class="ex-bar ex-d-medium3">medium3</div>
  <div class="ex-bar ex-d-medium4">medium4</div>
  <div class="ex-bar ex-d-long1">long1</div>
  <div class="ex-bar ex-d-long2">long2</div>
  <div class="ex-bar ex-d-long3">long3</div>
  <div class="ex-bar ex-d-long4">long4</div>
  <div class="ex-bar ex-d-extra-long1">extra-long1</div>
  <div class="ex-bar ex-d-extra-long2">extra-long2</div>
  <div class="ex-bar ex-d-extra-long3">extra-long3</div>
  <div class="ex-bar ex-d-extra-long4">extra-long4</div>
  <div class="ex-bar ex-d-loop">loop</div>
</details>
<details>
<summary>Easings</summary>
  <div class="ex-bar ex-e-standard">standard</div>
  <div class="ex-bar ex-e-standard-decelerate">standard-decelerate</div>
  <div class="ex-bar ex-e-standard-accelerate">standard-accelerate</div>
  <div class="ex-bar ex-e-emphasized">emphasized</div>
  <div class="ex-bar ex-e-emphasized-decelerate">emphasized-decelerate</div>
  <div class="ex-bar ex-e-emphasized-accelerate">emphasized-accelerate</div>
</details>
```

## Dialog, drawer, popover and toast

They come with the component styles. A toast animates when it is added to the page. The styles give a drawer neither a size nor an edge: `@zairakai/vue-components` sets both, and this example does it inline. A browser without `@starting-style` or `allow-discrete` shows and hides them at once.

```html demo
<button type="button" class="button" onclick="this.parentElement.querySelector('.modal').showModal()">Dialog</button>
<button type="button" class="button" onclick="this.parentElement.querySelector('.drawer').showModal()">Drawer</button>
<button type="button" class="button" popovertarget="ex-popover">Popover</button>
<button type="button" class="button" onclick="const d = this.parentElement; d.querySelector('.toast-container').replaceChildren(d.querySelector('template').content.cloneNode(true))">Toast</button>
<dialog class="modal">
  <div class="modal-header"><h3 class="modal-title">Dialog</h3></div>
  <div class="modal-body">It fades and grows in, with its scrim.</div>
  <form class="modal-footer" method="dialog"><button class="button">Close</button></form>
</dialog>
<dialog class="drawer" style="inline-size: 18rem; block-size: 100dvh; max-block-size: 100dvh; margin-inline-end: 0">
  <p>Drawer</p>
  <form method="dialog"><button class="button">Close</button></form>
</dialog>
<div id="ex-popover" class="popover" popover>Popover. Click outside to close it.</div>
<div class="toast-container"></div>
<template>
  <div class="toast" data-variant="success" role="status"><p class="toast-message">Saved.</p></div>
</template>
```
