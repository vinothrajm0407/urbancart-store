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

## Keyboard and screen reader problems

These are found three ways:
- **Scan:** the automated WCAG scan.
- **Assistive Testing:** the tool's keyboard, page structure and forms checks.
- **Manual:** only a person using a keyboard or screen reader notices them. Automated tools can't catch these, which is why manual testing still matters.

| # | Type | Found by | Problem | Page |
|---|------|----------|---------|------|
| K1 | Keyboard | Assistive Testing | Focus outline removed (`*:focus { outline: none }`), so keyboard users can't see where they are | All pages |
| K2 | Keyboard | Manual | "+ Add to bag" is a `<div onclick>`: it can't be reached or used with the keyboard | index.html |
| K3 | Keyboard | Manual | "Shop by category" menu opens only on mouse hover | index.html |
| K4 | Keyboard | Manual | Search box has `tabindex="3"`, so Tab jumps there out of order | index.html |
| K5 | Keyboard | Manual | Size guide dialog traps focus: no close button and Escape doesn't work | product.html |
| K6 | Keyboard | Scan | Reviews box scrolls but can't get keyboard focus (`scrollable-region-focusable`) | product.html |
| K7 | Keyboard | Manual | No "Skip to main content" link | All pages |
| S1 | Screen reader | Assistive Testing | No landmarks (header/main/footer are plain `<div>`s) | product.html |
| S2 | Screen reader | Assistive Testing | Heading levels skip (no `<h1>` on home; `<h2>` jumps to `<h4>` in cart) | index.html, cart.html |
| S3 | Screen reader | Assistive Testing | Payment method radios aren't grouped in a `<fieldset>` with a `<legend>` | checkout.html |
| S4 | Screen reader | Assistive Testing | Promo code field is labelled only by its placeholder | checkout.html |
| S5 | Screen reader | Scan | Invalid language code `lang="english-uk"` (`valid-lang`) | product.html |
| S6 | Screen reader | Manual | "Added to your bag" message is never announced (no `role="status"`) | index.html |
| S7 | Screen reader | Manual | Links just say "Click here" | index.html |
| S8 | Screen reader | Manual | Product image alt text is a file name (`IMG_4821_sneaker_final.svg`) | product.html |
| S9 | Screen reader | Manual | Price is hidden from screen readers (`aria-hidden="true"`) | product.html |
| S10 | Screen reader | Manual | Order total uses `aria-label` on a plain `<div>`, which screen readers ignore | cart.html |
| S11 | Screen reader | Manual | Checkout errors are shown only as a red border and are never announced | checkout.html |

## Demo login

| | |
|---|---|
| Sign-in page | https://vinothrajm0407.github.io/urbancart-store/login.html |
| Email | `demo@urbancart.shop` |
| Password | `Demo@1234` |

Behind the login: **Checkout**, **My account**, **My orders**, **Order details**, **Wishlist** and **Order confirmation**.
Opening any of them directly (for example pasting the link into Chrome) shows the sign-in page first, then lands on the page you asked for. Signed-out visitors are sent to the sign-in page. Sign-in runs in the browser only (`docs/auth.js`): there is no server and nothing is sent anywhere.

Problems behind the login: images with no alt text, form fields with no label, a link with no name, and faint text.

## Site map

| Page | Login needed | Path |
|---|---|---|
| Home | No | `index.html` |
| Shop all | No | `shop.html` |
| Product | No | `product.html` |
| Help and FAQ | No | `help.html` |
| Cart | No | `cart.html` |
| Sign in | No | `login.html` |
| Create account | No | `register.html` |
| Checkout | **Yes** | `checkout.html` |
| Order confirmation | **Yes** | `order-confirmation.html` |
| My account | **Yes** | `account.html` |
| My orders | **Yes** | `orders.html` |
| Order details | **Yes** | `order-details.html` |
| Wishlist | **Yes** | `wishlist.html` |

## More problems (new pages)

| Rule | Problem | Page |
|---|---|---|
| `marquee` | Scrolling sale banner that can't be paused | shop.html |
| `aria-toggle-field-name` | On/off switches with no name | shop.html, register.html |
| `aria-tooltip-name` | Colour swatch tooltips with no text | shop.html |
| `avoid-inline-spacing` | Text spacing locked with `!important` | shop.html |
| `summary-name` | FAQ question with no text | help.html |
| `area-alt` | Store map area with no alt text | help.html |
| `aria-meter-name` | Password strength bar with no name | register.html |
| `aria-progressbar-name` | Delivery progress bar with no name | order-details.html |
| `meta-refresh` | Page moves to another page after 45 seconds | order-confirmation.html |
