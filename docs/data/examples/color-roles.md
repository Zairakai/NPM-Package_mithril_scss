---
title: Color roles
description: The roles built by generate-theme in light and dark, and another primary color.
sidebar:
  order: 3
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

## The roles of the default theme

A role whose name starts with `on-` is shown as a background too.

```scss demo
@use "sass:map";
@use "@zairakai/mithril-scss/src/variables" as v;

.ex-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 0.5rem;
}

.ex-swatch {
  padding: 1.5rem 0.5rem 0.5rem;
  font-size: 0.75rem;
  border: 1px solid var(--outline-variant);
}

@each $role, $recipe in map.get(v.$theme-roles, light) {
  .ex-#{$role} {
    background: var(--#{$role});

    // The text that goes on this role, when the theme has one
    @if map.has-key(map.get(v.$theme-roles, light), "on-#{$role}") {
      color: var(--on-#{$role});
    } @else {
      text-shadow: 0 0 3px var(--surface), 0 0 3px var(--surface);
    }
  }
}
```

```html demo
<div class="ex-row">
  <div class="ex-swatch ex-primary-container">primary-container</div>
  <div class="ex-swatch ex-on-primary-container">on-primary-container</div>
  <div class="ex-swatch ex-secondary-container">secondary-container</div>
  <div class="ex-swatch ex-on-secondary-container">on-secondary-container</div>
  <div class="ex-swatch ex-error-container">error-container</div>
  <div class="ex-swatch ex-on-error-container">on-error-container</div>
  <div class="ex-swatch ex-surface-dim">surface-dim</div>
  <div class="ex-swatch ex-surface-bright">surface-bright</div>
  <div class="ex-swatch ex-surface-container-lowest">surface-container-lowest</div>
  <div class="ex-swatch ex-surface-container-low">surface-container-low</div>
  <div class="ex-swatch ex-surface-container">surface-container</div>
  <div class="ex-swatch ex-surface-container-high">surface-container-high</div>
  <div class="ex-swatch ex-surface-container-highest">surface-container-highest</div>
  <div class="ex-swatch ex-surface-variant">surface-variant</div>
  <div class="ex-swatch ex-on-surface-variant">on-surface-variant</div>
  <div class="ex-swatch ex-outline">outline</div>
  <div class="ex-swatch ex-outline-variant">outline-variant</div>
  <div class="ex-swatch ex-inverse-surface">inverse-surface</div>
  <div class="ex-swatch ex-inverse-on-surface">inverse-on-surface</div>
</div>
```

## Another primary color

The containers follow the color they come from.

```scss demo
@use "@zairakai/mithril-scss/src/mixins" as mx;

.ex-brand {
  @include mx.generate-theme((primary: #ff5722));
}

:root[data-theme="dark"] .ex-brand {
  @include mx.generate-theme((primary: #ff5722), $mode: dark);
}

.ex-brand {
  display: flex;
  gap: 0.5rem;

  span {
    padding: 0.5rem 1rem;
    border-radius: 8px;
  }
}

.ex-a {
  color: var(--on-primary);
  background: var(--primary);
}

.ex-b {
  color: var(--on-primary-container);
  background: var(--primary-container);
}
```

```html demo
<div class="ex-brand">
  <span class="ex-a">primary</span>
  <span class="ex-b">primary-container</span>
</div>
```

To change it for the whole framework instead:

```scss
@use "@zairakai/mithril-scss" with ($overrides: (theme: (primary: #ff5722)));
```
