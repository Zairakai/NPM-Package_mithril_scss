---
title: Settings
description: A project file that holds the settings, and the three levels of a value.
sidebar:
  order: 7
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

## One file for the project

Put the settings in `_mithril.scss` and load this file instead of the package.

```scss
// _mithril.scss
@forward "@zairakai/mithril-scss" with (
  $default-font-size: 16px,
  $default-line-height: 1.5,
  $overrides: (
    shape-radius: (medium: 16px)
  )
);
```

The component styles have their own two settings:

```scss
@use "@zairakai/mithril-scss/components" with (
  $reset: false,
  $element-separator: "__"
);
```

## Three levels

The variable changes every use, the call changes one rule, the element changes one element.

```scss demo
@use "@zairakai/mithril-scss/src/index" as m with (
  $overrides: (shape-radius: (medium: 24px))
);

.ex-box {
  display: inline-block;
  margin: 0.25rem;
  padding: 1rem;
  background: var(--primary-container);
  color: var(--on-primary-container);
}

// 1. The variable: medium is 24px everywhere
.ex-variable {
  @include m.shape(medium);
}

// 2. The call: this rule only
.ex-call {
  @include m.shape(4px);
}

// 3. The element: set from the markup
.ex-element {
  border-radius: var(--ex-radius, 4px);
}
```

```html demo
<div class="ex-box ex-variable">variable</div>
<div class="ex-box ex-call">call</div>
<div class="ex-box ex-element" style="--ex-radius: 9999px">element</div>
```
