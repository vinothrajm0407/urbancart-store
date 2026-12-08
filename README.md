# UrbanCart Store (accessibility demo)

A small online store used to demo accessibility testing and Auto Fix: home page, product page, sign in, cart and checkout with a card form.

Live site (GitHub Pages, served from `docs/`): https://vinothrajm0407.github.io/urbancart-store/

> This is a demo. Nothing is sold, and the forms send no data anywhere.

## Known accessibility problems

The site has **31 different problems** on purpose (WCAG 2.0, 2.1 and 2.2 Level A/AA). Each one has its own GitHub Issue.

| # | Rule | Severity | Problem | Pages |
|---|------|----------|---------|-------|
| 1 | `aria-allowed-attr` | critical | Elements must only use supported ARIA attributes | product.html |
| 2 | `aria-required-attr` | critical | Required ARIA attributes must be provided | cart.html |
| 3 | `aria-required-parent` | critical | Certain ARIA roles must be contained by particular parents | cart.html |
| 4 | `aria-roles` | critical | ARIA roles used must conform to valid values | cart.html |
| 5 | `aria-valid-attr-value` | critical | ARIA attributes must conform to valid values | product.html |
| 6 | `button-name` | critical | Buttons must have discernible text | product.html |
| 7 | `image-alt` | critical | Images must have alternative text | index.html, checkout.html |
| 8 | `input-button-name` | critical | Input buttons must have discernible text | checkout.html |
| 9 | `input-image-alt` | critical | Image buttons must have alternative text | product.html |
| 10 | `label` | critical | Form elements must have labels | login.html, checkout.html |
| 11 | `select-name` | critical | Select element must have an accessible name | product.html, checkout.html |
| 12 | `aria-command-name` | serious | ARIA commands must have an accessible name | login.html |
| 13 | `aria-hidden-focus` | serious | ARIA hidden element must not be focusable or contain focusable elements | index.html |
| 14 | `aria-input-field-name` | serious | ARIA input fields must have an accessible name | cart.html |
| 15 | `autocomplete-valid` | serious | autocomplete attribute must be used correctly | login.html, checkout.html |
| 16 | `color-contrast` | serious | Elements must meet minimum color contrast ratio thresholds | index.html, product.html, login.html, cart.html, checkout.html |
| 17 | `definition-list` | serious | <dl> elements must only directly contain properly-ordered <dt> and <dd> groups, <script>, <template> or <div> elements | product.html |
| 18 | `document-title` | serious | Documents must have <title> element to aid in navigation | product.html |
| 19 | `frame-title` | serious | Frames must have an accessible name | index.html |
| 20 | `html-has-lang` | serious | <html> element must have a lang attribute | index.html |
| 21 | `label-content-name-mismatch` | serious | Elements must have their visible text as part of their accessible name | index.html |
| 22 | `link-name` | serious | Links must have discernible text | index.html |
| 23 | `list` | serious | <ul> and <ol> must only directly contain <li>, <script> or <template> elements | index.html |
| 24 | `listitem` | serious | <li> elements must be contained in a <ul> or <ol> | cart.html |
| 25 | `nested-interactive` | serious | Interactive controls must not be nested | login.html |
| 26 | `object-alt` | serious | <object> elements must have alternative text | product.html |
| 27 | `role-img-alt` | serious | [role="img"] and [role="image"] elements must have alternative text | product.html |
| 28 | `svg-img-alt` | serious | <svg> elements with an img or image role must have alternative text | index.html |
| 29 | `target-size` | serious | All touch targets must be 24px large, or leave sufficient space | index.html, login.html |
| 30 | `td-headers-attr` | serious | Table cell headers attributes must refer to other <th> elements in the same table | checkout.html |
| 31 | `meta-viewport` | moderate | Zooming and scaling must not be disabled | login.html |
