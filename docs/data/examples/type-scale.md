---
title: Type scale
description: The 15 type styles of Material 3 and their emphasized versions.
sidebar:
  order: 1
---

Switch the theme of the site (at the top right) to see each example in light and in dark.

Under each style: size / line height, tracking, weight (regular, then emphasized).

```scss demo
@use "sass:map";
@use "@zairakai/mithril-scss/src/mixins" as mx;
@use "@zairakai/mithril-scss/src/variables" as v;

.ex-type {
  margin: 0.75rem 0 0;
}

@each $role, $style in v.$type-scale {
  .ex-#{$role} {
    @include mx.type($role);
  }

  .ex-#{$role}-emphasized {
    @include mx.type($role, true);
  }

  @each $suffix, $weight in ("": weight, "-emphasized": emphasized-weight) {
    .ex-#{$role}#{$suffix}::after {
      display: block;
      font: 12px/16px monospace;
      letter-spacing: 0;
      content: "#{map.get($style, size)} / #{map.get($style, line-height)}, #{map.get($style, tracking)}, #{map.get($style, $weight)}";
    }
  }
}
```

```html demo
<p class="ex-type ex-display-large">display-large</p>
<p class="ex-type ex-display-large-emphasized">display-large, emphasized</p>
<p class="ex-type ex-display-medium">display-medium</p>
<p class="ex-type ex-display-medium-emphasized">display-medium, emphasized</p>
<p class="ex-type ex-display-small">display-small</p>
<p class="ex-type ex-display-small-emphasized">display-small, emphasized</p>
<p class="ex-type ex-headline-large">headline-large</p>
<p class="ex-type ex-headline-large-emphasized">headline-large, emphasized</p>
<p class="ex-type ex-headline-medium">headline-medium</p>
<p class="ex-type ex-headline-medium-emphasized">headline-medium, emphasized</p>
<p class="ex-type ex-headline-small">headline-small</p>
<p class="ex-type ex-headline-small-emphasized">headline-small, emphasized</p>
<p class="ex-type ex-title-large">title-large</p>
<p class="ex-type ex-title-large-emphasized">title-large, emphasized</p>
<p class="ex-type ex-title-medium">title-medium</p>
<p class="ex-type ex-title-medium-emphasized">title-medium, emphasized</p>
<p class="ex-type ex-title-small">title-small</p>
<p class="ex-type ex-title-small-emphasized">title-small, emphasized</p>
<p class="ex-type ex-body-large">body-large</p>
<p class="ex-type ex-body-large-emphasized">body-large, emphasized</p>
<p class="ex-type ex-body-medium">body-medium</p>
<p class="ex-type ex-body-medium-emphasized">body-medium, emphasized</p>
<p class="ex-type ex-body-small">body-small</p>
<p class="ex-type ex-body-small-emphasized">body-small, emphasized</p>
<p class="ex-type ex-label-large">label-large</p>
<p class="ex-type ex-label-large-emphasized">label-large, emphasized</p>
<p class="ex-type ex-label-medium">label-medium</p>
<p class="ex-type ex-label-medium-emphasized">label-medium, emphasized</p>
<p class="ex-type ex-label-small">label-small</p>
<p class="ex-type ex-label-small-emphasized">label-small, emphasized</p>
```
