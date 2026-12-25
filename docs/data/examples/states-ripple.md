---
title: State layers and ripple
description: Hover, focus, pressed and dragged layers, and the ripple of a press.
sidebar:
  order: 4
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

## State layers

The first four show a state permanently. The last one reacts to the pointer and the keyboard.

```scss demo
@use "@zairakai/mithril-scss/src/mixins" as mx;

.ex-state {
  margin: 0.25rem;
  padding: 0.75rem 1.25rem;
  color: var(--on-primary-container);
  background: var(--primary-container);
  border: 0;
  border-radius: 8px;
}

@each $state in hover, focus, pressed, dragged {
  .ex-#{$state} {
    @include mx.state-layer($state);
  }
}

.ex-live:hover {
  @include mx.state-layer(hover);
}

.ex-live:focus-visible {
  @include mx.state-layer(focus);
}

.ex-live:active {
  @include mx.state-layer(pressed);
}
```

```html demo
<button type="button" class="ex-state ex-hover">hover</button>
<button type="button" class="ex-state ex-focus">focus</button>
<button type="button" class="ex-state ex-pressed">pressed</button>
<button type="button" class="ex-state ex-dragged">dragged</button>
<button type="button" class="ex-state ex-live">try me</button>
```

## Ripple

Press and hold. The `.ripple` class comes with the component styles. It is centered unless `--ripple-x` and `--ripple-y` say otherwise.

```html demo
<button type="button" class="button ripple">Centered</button>
<button type="button" class="button ripple" style="--ripple-x: 10%; --ripple-y: 50%">From the start</button>
<button type="button" class="button ripple" style="--ripple-x: 90%; --ripple-y: 50%">From the end</button>
```
