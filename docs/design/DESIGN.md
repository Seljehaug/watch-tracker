# Watch Tracker – Design

> The visual design for the app: the **Cinema** direction, chosen 2026-10-08 from three options
> explored in Claude Design. Read this before any UI task.
>
> **Rules vs examples (D26).** The rules are §1 (use the tokens – no one-off colours, sizes or
> spacing), the accessibility requirements (WCAG AA, touch targets, focus) and the semantics and
> behaviour notes in §2 (links vs buttons, labels, focus handling). Everything else – the
> measurements in §2 and the [`mockups/`](mockups/) – is examples and inspiration, not an answer
> key: the developer makes the visual choices within the rules.
>
> **The look is provisional (D103).** Colours, type, spacing and the treatment of images are a
> first pass and get a proper design pass later; much of it may change. What is decided is the
> structure, the states and the behaviour in §2, §3 and the mockups.
>
> This is a design spec, not application code – the developer turns it into `styles.scss` and
> components (see `PLAN.md`, M0 "Global styles" and M1).

**Constraints from `PLAN.md`:** dark mode only for now (D19) · Inter, self-hosted (D20) · English UI
(D13) · mobile-first, ~95% phone use (D3) · no UI library, native elements (D18) · WCAG AA.

---

## 1. Design tokens

Kept small on purpose (D27): a token is added when the app needs the value, not up front. They are
CSS custom properties on `:root` in `src/styles/_tokens.scss`. The few that a container query
needs – a query can't read a custom property – are Sass values in `src/styles/_sizes.scss`, which
`_tokens.scss` turns into the custom properties (D152). Sizes are in `rem` (1rem = 16px by
default), so they follow the user's browser font size. Exceptions in `px`: borders, outlines and
the content max width, which is tied to the screen rather than the text (D28).

### Colour

| Token                   | Value       | Use                                                                   |
| ----------------------- | ----------- | --------------------------------------------------------------------- |
| `--color-background`    | `#0E0E10`   | Page background; text and icons on `--color-accent`                   |
| `--color-surface`       | `#17171A`   | Cards, inputs, dialogs                                                |
| `--color-surface-raised` | `#2C2C33` | Lighter than a card, for what floats over the page: the message after adding (D202) |
| `--color-border`        | `#71717A`   | Borders – strong enough for form controls (3:1, §1.1)                 |
| `--color-divider`       | `#2C2C33`   | Decorative lines: header border, separators (no contrast requirement) |
| `--color-placeholder`   | `#2C2C33`   | Stand-ins for content: the poster slot, loading placeholders          |
| `--color-text`          | `#F4F4F5`   | Body text, headings                                                   |
| `--color-text-muted`    | `#A1A1AA`   | Secondary text: meta lines, hints                                     |
| `--color-text-soft`     | `#F4F4F514` | Text at 8%: hover and press on quiet neutral buttons (the dialog's close button, the stepper's − and +), the card stepper's pill |
| `--color-accent`        | `#F5B841`   | Main action, active tab, links, focus, brand mark                     |
| `--color-accent-soft`   | `#F5B8411F` | Accent at 12%: background of quiet accent buttons (Watching in search) |
| `--color-accent-border` | `#F5B84159` | Accent at 35%: their border (decorative, see §1.1)                    |
| `--color-danger`        | `#FF453A`   | Errors (message, icon, the invalid control's border); destructive text |
| `--color-danger-soft`   | `#D7B3B114` | Warm grey at 8%, behind danger text and icons: hover and press on quiet destructive buttons |
| `--color-danger-fill`   | `#B02A24`   | Fill of solid destructive buttons, with `--color-text` on it          |

The tints are 8-digit hex (`#RRGGBBAA`, the last pair is the opacity: `14` ≈ 8%, `1F` ≈ 12%,
`59` ≈ 35%), so they sit on whatever surface is behind them. `--color-danger-soft` is a warm grey
rather than a red tint: red text on a red tint shares its hue and reads muddy, while a grey with a
hint of red sets it off and still belongs with it. At 8% the red text keeps 4.5:1 on the surface
too (12% would fall to 4.2 there).

`--color-danger` was `#FF8A8A` until 2026-11-11, which read as pink. Red is dark, so on a near-black
background it has to be lightened to reach 4.5:1; mixing in white (green and blue equally high)
turns it pink, while a little more green than blue keeps it red. Its hue (3°) stays far from the
amber accent (≈40°).

`--color-placeholder` has the divider's value for now, but a job of its own – a stand-in for
content isn't a line – so the two can part in the design pass (D103, D113).

**Not tokens yet.** The mockups also use a dialog backdrop and a heading size for dialogs
and the empty state.

Two reds, because one can't do both jobs: text on the dark background needs a light red
(`--color-danger`), and light text on a fill needs a dark one (`--color-danger-fill`, the same hue).
`--color-danger` with dark text on it was tried for the solid button and read washed out; light
text on it is 3.1:1.
Add them as tokens when a component needs them (M1) – the values are the `--mock-*` ones in
`mockups/screens.html` – and check the contrast first.

`color-scheme: dark` is set on `:root` in `_base.scss`. It is not a theme switch: it makes native UI
(scrollbars, select menus, date pickers, autofill) render dark.

### 1.1 Contrast (WCAG 2.x, measured)

| Pair                                                        | Ratio       | Requirement     |
| ----------------------------------------------------------- | ----------- | --------------- |
| text on background / surface                                | 17.5 / 16.3 | 4.5:1 ✔         |
| text-muted on background / surface                          | 7.5 / 7.0   | 4.5:1 ✔         |
| accent and background (accent text, or dark text on accent) | 10.8        | 4.5:1 ✔         |
| border vs background / surface                              | 4.0 / 3.7   | 3:1 non-text ✔  |
| divider vs background / surface                             | 1.4 / 1.3   | decorative only |
| placeholder vs surface                                      | 1.3         | decorative only |
| text-muted on placeholder (the poster slot's text)          | 5.4         | 4.5:1 ✔         |
| accent icon on accent-soft (over surface)                   | 7.9         | 3:1 non-text ✔  |
| accent-border vs surface                                    | 2.3         | decorative only |
| danger on background / surface (error text, border)         | 5.7 / 5.3   | 4.5:1 ✔         |
| danger on danger-soft over background / surface             | 5.0 / 4.6   | 4.5:1 ✔         |
| text on danger-fill (solid destructive button)              | 6.0         | 4.5:1 ✔         |
| text on text-soft (over surface)                            | 13.4        | 4.5:1 ✔         |

A quiet accent button is identified by its accent icon or text (7.9:1), so its tint and border
need no contrast of their own (WCAG 1.4.11).

### Typography

- Font: **Inter**, self-hosted with the variable Fontsource package `@fontsource-variable/inter`
  (one file covers weights 400–700). It registers the family as `'Inter Variable'`, not `Inter` –
  hence `--font-family: 'Inter Variable', system-ui, sans-serif`.
- Line height (1.5 on `body`, from the reset) and weights (400 / 600 / 700) are set where needed,
  not tokens.
- Episode numbers (`S02 E05`) and counts use `font-variant-numeric: tabular-nums`.
- Inputs are at least `1rem` – smaller makes iOS Safari zoom in on focus.
- Paragraphs have `text-wrap: pretty` (`_base.scss`, D209), so no word is left alone on the last
  line. Centred text may use `balance` instead, as the empty state does.

| Token                | Value             | Use                                            |
| -------------------- | ----------------- | ---------------------------------------------- |
| `--font-size-small`  | `0.875rem` (14px) | Secondary text: labels, meta lines, hints      |
| `--font-size-medium` | `1rem` (16px)     | Body text (default on `body`), buttons, inputs |
| `--font-size-big`    | `1.75rem` (28px)  | Page title                                     |

### Spacing, shape, sizes

| Token                                                          | Value                         | Use                                                                       |
| -------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------- |
| `--spacing-half` / `--spacing-1` / `--spacing-2`               | `0.5rem` / `1rem` / `2rem`    | Margins, padding, gaps; page gutter is `--spacing-1`                      |
| `--border-radius`                                              | `0.5rem` (8px)                | Everything rounded. Pill tabs use `border-radius: 999px` in the component |
| `--icon-size-small` / `--icon-size-medium` / `--icon-size-big` | `1rem` / `1.25rem` / `1.5rem` | Icons (16 / 20 / 24px), see "Icons"                                       |
| `--logo-size`                                                  | `1.75rem` (28px)              | The logo in the header, see "App header"                                  |
| `--touch-target`                                               | `3rem` (48px)                 | Minimum height of anything interactive (D162), but the header's search field (D204) |
| `--container-max-width`                                        | `1280px`                      | Content width on desktop, centred (D28, D130)                             |
| `--container-inner-centered-max-width`                         | `35rem`                       | The narrow column: the add and edit page, login, account (D39, D130)      |

Shadows: only floating elements get one. The message after adding has the first (D202); the
dialog and the show page's poster get theirs when they are built.

### Focus

Visible focus on every interactive element:
`:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`
(the original Claude Design mockups used `currentColor`; accent is clearer against the dark background).

One exception: the page's `<h1 tabindex="-1">`, which `App` focuses after each navigation (not after a
switch of Library's tabs, D166) so screen readers start at the page's title, shows no ring (`h1[tabindex='-1']:focus`). It isn't
interactive – it can't be used or reached with Tab – so the rule above doesn't ask for one, and
the ring only appeared after keyboard use, which looked random. Only that heading: the stepper's
buttons also have `tabindex="-1"` but are controls.

---

## 2. Components

Built on native elements. Names are suggestions for Angular components/directives. The
measurements below describe the mockups and are examples, not requirements; the semantics,
accessibility and behaviour notes are requirements (see the intro, D26).

### App header

The logo (the `logo` icon at size `logo`, i.e. `--logo-size`, in the accent) + "Watch Tracker"
(16px / 700), a link to `/`. The logo is the app icon's TV as a line icon – see
[`app-icon/`](app-icon/) for the app icons, the favicon and how they are exported. Bottom border
in `--color-divider`, across the full width. The account icon sits on the right at every width
(D98): a link to `/account` named "Account", with `aria-current="page"` on that page, shown by the
current page's bar (below). It gets `--color-text-soft` behind it on hover and while pressed, like
the app's other quiet icon buttons, but no hover on its own page, where the page change would make
it blink. The account is visited rarely, so it stays out of the bottom
navigation. No "Add show" in the header: shows are added from Search (D100).

From 48rem the header also holds the main navigation and the search field:

- **Links** Watching and Library in `<nav aria-label="Main">` after the brand, the current one with
  `aria-current="page"` (`routerLinkActive` + `ariaCurrentWhenActive`). The others are muted and
  take the text colour on hover (devices that hover only). The current one has the text colour and
  a 3px accent bar on the header's bottom line – the cue besides the colour (WCAG 1.4.1). The bar
  slides from one link to the other with the router's View Transitions (a `view-transition-name`
  on it), with no movement under `prefers-reduced-motion`. The account icon has the same bar on
  the account page, which fades rather than slides: the way across the header is too long.
- **Search field** on the right, `--spacing-1` or `--spacing-2` before the account icon (D204):
  the same `SearchField` as the search page's, a `<search>` element with a label ("Search shows",
  visually hidden) and an `<input type="search">`. It is 2.5rem (40px) high, lower than
  `--touch-target`: a field this wide is easy to hit, a box of 48px looked tall beside the links,
  whose boxes don't show, and its focus ring gets room in the 64px header (WCAG 2.5.8 asks for
  24px). It is wide on every page, 30rem, and narrower only where the window leaves less room,
  at least `--spacing-2` from the links. It doesn't grow with focus: there is room for it at
  rest, and a field that grew on focus and shrank when you left Search moved for nothing.
  Typing goes to
  `/search?q=…` (D100) after the pause, at once on Enter, which shows the results below. From
  another page the first of these navigations adds a history entry, so Back returns to that page;
  the later ones replace it. The field shows the address, so it is empty on every other page.
  Below 48rem it is `display: none`, and the search page shows its own field. <kbd>/</kbd> as a
  shortcut to the field may come later.

On the login page the header has only the brand. The page says so itself, with `data` on its
route, and the header hides its links and the search field until the first page is shown, so
they never flash before the login page while the login is checked (D140).

### Bottom navigation (phone)

Below 48rem the main navigation is a bar at the bottom of the screen (D98): Watching (`tv`),
Library (`library`) and Search (`search`). Each item is an icon with a visible label, a router
link in `<nav aria-label="Main">`, with `aria-current="page"` on the current one. Each item is at
least `--touch-target` high, with `env(safe-area-inset-bottom)` below the bar for the gesture bar.
The items share the width equally, and the padding is on the links, so the whole bar can be
tapped. The bar is `--color-surface` with a `--color-divider` line on top, and it sticks to the
bottom of the window while the page scrolls under it (`position: sticky`, so the page still ends
above it). Its height is measured into `--bottom-nav-height`, so the floating alert sits above it
and a focused control is never hidden behind it (`scroll-padding-bottom`, WCAG 2.4.11). From 48rem
it is `display: none`, which hides it from screen readers too, so they find one Main navigation at
any width.

The items are muted, with `--color-text` on hover. The current item has the accent colour and a
3px accent bar on the bar's top line, as the header's bar on its bottom line: accent against
muted text is 1.4:1, so colour alone can't mark it (WCAG 1.4.1) – a `--color-accent-soft` pill
behind the icon, as first drawn, is 1.3:1 against the bar. The accent bar slides from item to
item with the router's View Transitions, with no movement under `prefers-reduced-motion`.

Until Search comes (M3) its item is there but disabled (D168): an `<a>` with no `href`, so it
can't be reached or followed, with `role="link"` and `aria-disabled="true"`, dimmed to 40%.

It shows on every page behind the login – Watching, Library, Search, the show page, the add page,
the account page and the not-found page – and not on the login page, where the header's links are
hidden too (D167). When the add page gets its bottom action bar (M3), the two are weighed again.
On the add, edit, account and not-found pages no item is current.

Tapping Search opens `/search`, and the icon grows into the search field at the top. Both share a
`view-transition-name`, animated by the router's View Transitions; there is no movement under
`prefers-reduced-motion`. A fourth item would be Profile, if the account ever holds something to
look at (statistics), or Up next, if it outgrows Watching.

### Status tabs on Library (`Want to watch · Finished · Dropped`)

On Library (D99), not on Home: Watching is a page of its own. A row of pill-shaped **router
links** in `<nav aria-label="Library">`, one route per status (`/library/want-to-watch`,
`/library/finished`, `/library/dropped`; `/library` goes to the first), each with a count
(tabular, 75% opacity). Links rather than toggle
buttons, so the back button works, a reload keeps the tab, and the `<nav>` holds what it is meant
for. The active link gets `aria-current="page"` (`routerLinkActive` + `ariaCurrentWhenActive`).
Active: accent background, dark text. Inactive: surface background, border, text colour.
Each link is at least `--touch-target` high, like anything interactive (§1), and the pill inside
it is lower, so it reads as a tab rather than a button; a tap just above or below the pill still
hits the tab, as nothing else is there. The focus ring follows the pill. Gap 8px. The row wraps when the
tabs don't fit – on the narrowest phones and with a larger text size – and never scrolls sideways;
on desktop it sits next to the title. After a switch focus is on the current tab, not on
the page's heading (D166), so a screen reader says which tab is open and a keyboard user stays in
the row. The page title is "Library" on every tab; the subtitle follows the tab:
"6 shows to watch", "3 shows finished", "1 show dropped" (singular/plural). Watching's page
title is "Continue watching", with "6 shows in progress".

### Show card

`<article>`, surface background, 1px border, `--border-radius`. Two columns: the poster at the
card's edge and the text column, which has the padding, `--spacing-1` (D114, D148). Every card
is the same height, with room for a two-line title (D149): on a one-line card the room is above
the stepper, so the steppers line up down the list as well as across a grid row. The minimum
height is in `rem`, from the card's own sizes, so it follows the text size; with zoom or a larger
text size a card can grow, and its grid row with it. The mockups show the card on its own in
every state and width ([`screens.html#show-card`](mockups/screens.html#show-card)); their
one-line cards are shorter, from before D149.

The whole card opens the show page (`/shows/:showId`, D101), except the stepper's buttons (D51):
the title's link has its click area stretched over the card, and the stepper sits above it. The
link stays in the `<h2>`, so its name is the title – never a link wrapped around the card, which
would contain the buttons. Keyboard focus on the link draws the focus ring around the whole card,
not the title; the stepper's buttons keep their own ring.

**The quiet row (D161):** on a card with a stepper, everything under the meta line – from the
poster's edge out to the card's right edge and down to its bottom – sits above the link as well,
and a tap there does nothing. A tap that misses − or + then costs a second tap, not a trip to the
show and back. On the wide card it is the stepper's column, from the card's top to its bottom.
Finished and Dropped cards have no buttons, so the whole card opens the show.

1. **Poster** – fills the card's left edge, top to bottom (D148, D149). Its width follows the
   card's (D150): 28% of it, at least 5rem, and at most a whole 2:3 poster at the card's height –
   but never wider than leaves room for the stepper's pill beside it, so it gives way on the
   narrowest cards (D164): 74px on a 288px card (a 320px phone or four desktop columns), 83px at
   300px, 105px on a 412px phone. Wider would crop the poster's top and bottom, where its title
   usually is. Its left corners get the card's radius less the border, so they don't poke out
   over it.
   The show's TMDB poster, stored when it was added from Search (D115, D199): an `<img>` –
   `NgOptimizedImage` in `fill` mode, `alt=""` – cropped at the sides with `object-fit: cover`
   on narrower cards. Not a background image, which can't load lazily, take `srcset` or tell when
   it fails (D149). The first card's poster has `priority`, as it is likely the page's largest
   element. While it loads the place is `--color-placeholder`. Decorative, so `aria-hidden`.
   - **No poster:** a show typed in by hand, or a poster whose file fails to load, shows the
     show's initials on `--color-placeholder`: the first letter or digit of the title's first two
     words, in upper case – "The Office" is TO, "Grey's Anatomy" GA, "Severance" S – muted,
     `--font-size-big`, regular and spaced `0.06em`, centred. Regular, so the title stays the
     strongest text on the card.
   - **Too narrow:** the card is a container, and when the poster would be narrower than 4rem
     beside the pill, it goes (a container query on the card, D164). With the default text size it
     stays down to a 320px phone; zoom or a larger text size make the card narrower in CSS
     pixels, and then the title and the stepper matter more than a sliver of picture.
2. **Text column** (`min-width: 0`, ellipsis on overflow) – the title and the meta line at the
   top, the progress at the bottom:
   - Title – an `<h2>` containing a link to `/shows/:id`, 16/600. Up to two lines, then cut with
     an ellipsis (`line-clamp`), so long titles can still be told apart; screen readers get the
     whole title. Every card has room for the second line (D149). The heading lets screen-reader
     users jump from show to show; it is styled as above, not as a page heading.
   - Meta line – the show's streaming services in Norway, small, in the text colour (D212,
     D217). They are TMDB's, fetched with the show's details when the line comes into view, as
     in Search, and in Search's words ("NRK TV (free), Netflix"), with an Amazon Channel left out
     beside its own service. One line, cut at the end with an ellipsis – a second line would
     make every card taller and save few lists; the line keeps its height while they load, so
     nothing moves. None in Norway: "Not streaming in Norway", muted. A manual show, or a fetch
     that fails: the line stays empty. No date: the list's order says which show you touched
     last, and the show page is the place for when (D217). Watching and Library credit
     JustWatch with Search's sentence and look ("Streaming info is provided by JustWatch."), as
     TMDB requires (D173): at the bottom of the window under a short list, so it doesn't hang
     under a few cards on a wide screen, and right after a long one.
   - Progress – shown **once** (D35), at the bottom of the column: in the middle of the
     stepper's pill, which spans the column (see next, D163), or, on cards without one, as plain
     text at the text's edge, lined up with the title and as tall as the stepper. Tabular,
     regular weight in the text colour, so the title stays the strongest element on the card.
     - No visible label ("Last watched", "Ended at"): every card in a list would repeat it, and
       the page title / tab already says what the number means.
     - Screen readers still need the label, and `S02 E05` read aloud is unclear: put the full
       meaning in visually hidden text ("Last watched: season 2, episode 5") and hide the visible
       value with `aria-hidden="true"`. This needs a global `.visually-hidden` utility class.
3. **Wide card** (D151) – once the title and the meta line keep 10rem beside the stepper and the
   widest poster (about 31rem), the stepper, or the plain text, moves to the right of them, and
   all three are centred in the card's height, so the card isn't empty beside a stepper at its
   left. The pill has its own width there, not the column's (D163). Only a single column gets
   that wide, in a window of about 530–620px; two to four columns give cards of 288–440px. A
   container query on the card, like the one that drops the poster.
   The card's sizes, its layout and both limits are in `src/app/shows/_show-card-sizes.scss`,
   shared with the placeholder cards (D152, D153).

Content per status:

| Status        | Bottom of the card                     | Screen-reader text                | Meta                              |
| ------------- | -------------------------------------- | --------------------------------- | --------------------------------- |
| Watching      | `− S02 E05 +`                          | Last watched: season 2, episode 5 | `Apple TV`                        |
| Want to watch | `− Not started +` (muted, − disabled)  | (the visible text)                | `Netflix, NRK TV (free)`          |
| Finished      | `S04 E10` as plain text                | Ended at season 4, episode 10     | `Strim, HBO Max`                  |
| Dropped       | `S01 E04` as plain text                | Stopped at season 1, episode 4    | `Not streaming in Norway` (muted) |

### Episode stepper on the card

The one-tap action from D12, as a small stepper (D114): − · the progress · +. Tapping + turns
`S02 E05` into `S02 E06`, and − turns it back. The plus sits between a minus and a number, so it
can only mean "next" – a plus standing alone means "add", as in Search (D100) – and it is the same
control as the show page's steppers, only quieter.

**Across the text column (D163):** below the wide card the pill fills the text column – − at its
left end, + at its right end, the value in the middle. + lands where a right thumb reaches it
(86% across a 412px screen), far from −, and still between − and the number. With − and + side
by side at the right and the value apart, they read as a volume control; with the pill at its own
width on the right, it looked shifted. On the wide card the pill has its own width.

**Quiet, because every card repeats it.** One pill with no border: `--color-text-soft` behind, −
in `--color-text-muted`, + in `--color-accent` (the only colour on the card), the value in the
text colour. The card has no text field, so the 3:1 border rule for form controls (§1.1) doesn't
apply: the icons identify the buttons, and they keep 3:1. It is quiet in colour, not in size.

**Touch area:** each button is as big as its touch area, at least `--touch-target` square, so the
pill is `--touch-target` high (D148): what you see is what you can tap. An invisible area around a
smaller button was too easy to miss on the phone, and a miss landed on the card's link and opened
the show (the quiet row now catches it, D161). The value between the buttons has at least one width
in every state – "Not started" (small, muted) as well as `S02 E05` – so + doesn't move on the wide
card after the first tap on a new show, and the pill is at least 180px wide; the poster gives way to
it (see "Show card", D164). The value is centred between the buttons, "Not started" too.

**Keyboard and screen readers:** both buttons are in the Tab order – unlike `NumberStepper`, the
card has no input to take the arrow keys. Each needs a full `aria-label`, as the icons say nothing
on their own: "Mark season 2, episode 6 of Severance as watched" and "Mark season 2, episode 5 of
Severance as not watched"; on a _Want to watch_ card + says "Start Ripley: mark season 1, episode 1
as watched". After a press a polite live region reads the new progress ("Severance: last watched
season 2, episode 6"). A − that can't be used has `aria-disabled`, so it keeps focus; it is drawn
fainter, which is allowed, as an inactive control has no contrast requirement.

**Rules:**

- + is D34: not started → S01 E01, else episode + 1 in the same season, and a _Want to watch_
  show becomes Watching. It sets "updated" to now.
- − goes back one episode and sets "updated" to now. From S01 E01 it goes to Not started and the
  show becomes _Want to watch_, the reverse of + (D160), so + and then − on Library's Want to
  watch leaves the show where it was; otherwise the status stays. It is disabled on Not
  started and on E01 of a later season, since the earlier season's length is unknown; stepping
  back across a season is done on the show page. − is a command to the server (D146), sent
  through the same queue as +, so quick taps can't overtake each other.
- Every press counts, and they are sent one at a time in order, so the buttons stay active and
  show no waiting (D120, D122). A press that fails leaves the progress as it was and shows the
  floating error alert (D121, "Error alert").
- Finished and Dropped cards have no stepper, and the store leaves those shows unchanged (D34).
  Their progress stands as plain text where the pill would be.

After a press the card **stays where it is** while the page is open: the list keeps the order it
had when the page was opened, and the most recently updated show is on top the next time it opens
(D36). Moving the card at once makes the list jump, puts another card under the thumb (a quick
second tap marks the wrong show) and can drop keyboard focus.

(Season rollover – E10 → next season – is done in Your show on the show page for now (D102). With
TMDB's episode counts in M3, + rolls over to the next season's E01, and − can go back to the
earlier season's last episode.)

### Search page (`/search?q=…`)

One page on every size (D100), not a dropdown under the field. Results come as you type, after a
short pause (debounced), and the query is kept in the URL with `replaceUrl`. Back then leaves the
search in one step, and a reload keeps the results.

On phones the page's own search field stands at the top, under the header. It has focus when the
page opens, so the keyboard is up. From 48rem the header's field is the search field, and the
page's is `display: none`, so there is one search landmark at each width (D204). The page's
`<h1>` ("Search") is visually hidden at every width (D178), so the count line is the same on all
sizes. On both, focus after navigation goes to the field that is shown, not to the `<h1>` as on
other pages; typing from another page leaves it in the header's field.

While the field has text, a clear button – the `close` icon, named "Clear search" – empties the
field and the address at once and puts focus back in the field. The browser's own clear button is
hidden: it can't be reached with Tab and is far smaller than `--touch-target` (D180).

- **Before typing:** "Search to add a show to your list, or to check if it's already there." and
  the outlined button "Add a show manually".
- **Loading:** "Searching…" and placeholder rows. Shows already in your list are matched in the
  browser, in `ShowStore`'s list, and show at once above the placeholder rows; TMDB's results
  follow under them (D193). Until your list has come – the page opened with a query – it is
  still searching, even when TMDB has answered.
- **Results:** the count ("4 shows", your matches and TMDB's together) in a polite live region,
  with "Add manually" on the same line, then the results, then "Can't find it? Add “the office”
  manually". Under it, centred and muted, JustWatch's credit: "Streaming info is provided by
  JustWatch." – whenever one of TMDB's results shows (D173, D194).
- **No results:** when neither your list nor TMDB has a match: "No shows match “…”", "Check the
  spelling, or add the show yourself." and the accent button "Add “…” manually". The button keeps
  to one line, as wide as the page at most; a long query in it ends in an ellipsis, as the heading
  shows it whole (D194). The heading, and "Can't find it?", wrap a long query anywhere, so even
  one long word stays on the screen.
- **Error:** "Search isn't working right now", "Check your connection and try again." and "Try
  again", in `role="alert"`, as on Watching. "Try again" searches again and moves focus to the
  page's hidden `<h1>`, so a phone's keyboard stays down while the results come (D181). Your
  matches still show, above it (D193), and "Add manually" stays on the status line (D194).

"Searching…", the count and "No shows match “…”" are one status line, always in the DOM, so each
is read out once; on no results it is visually hidden, as the empty state's heading shows the same
(D181). Before typing, no results and the error are laid out as the empty state.

The manual way is always visible (D100). Every "Add … manually" goes to `/shows/add?title=…`, with
the query as the title. "Add manually" stands on the status line's right from the first query –
while it searches, with the results and when the search fails – so it doesn't come and go as you
type; not on no results, where the accent button is. It is beside the `role="status"` paragraph,
not in it, so it isn't read out with the count. Its label is short for the line's sake; the add
page shows the title filled in (D194).

### Search result

Built like the show card, with a surface, a border, and the title's link stretched over the whole
result (D51). It holds the poster, then the title: an `<h2>` with a link to the show page, which
wraps to two lines and is never cut, since four shows are called The Office. Then a line with the
years and the seasons in two tones, the years in the text colour and the seasons muted, with no
sign between – "2019–2022  3 seasons", "1998  1 season", or "2020–  4 seasons" for a show still
running: the first year at once, from the search, and the rest with the details, added after it
so the year stays put (D175, D188, D189) – and no country (D184). Then all its genres by TMDB's
names, in TMDB's order, from the search – "Drama, Mystery, Sci-Fi & Fantasy" – on a line that
wraps rather than cuts, and none when it has none (D189–D191). Under them, where it streams in Norway, by name
(text, no logos), with "(free)" after a free service – "NRK TV (free), Strim" – or "Not streaming
in Norway". The details come when the result scrolls into view (D172, D173); the services' line
keeps its height, empty, while they load and if the fetch fails, so nothing under it moves (D188).
No channel, no rating (the show page has TMDB's, D189), and no dots. Shows in your list come first,
and JustWatch is credited under the results (D194).

The poster is TMDB's, at the result's edge as on the card: `NgOptimizedImage` in `fill` mode,
cropped with `object-fit: cover` when the title makes the result taller, and `alt=""`, since the
title is beside it. Without one the grey place stays. Only the first result's poster has
`priority`: it is the page's largest element when the page opens with a query (D185).

Its shape is the card's (D187): the poster at the edge, as wide as on the card (D150) and
narrower on the narrowest (D164); the title and the lines under it at the top; and a row at the
bottom, at least `--touch-target` high, with the two buttons or "In your list"; the buttons lie
above the title's link, so a tap between them does nothing, as on the card (D161). From about 30rem
wide the buttons, or the label, go to the right of the text, centred in its height, as the
stepper does on a wide card (D151), and the poster is a whole 2:3 poster (D200). Both stand in
the same column at the right, as wide as the widest label, "[Watching] Not started" (170px), so
the text is as wide before and after adding and the result keeps its height. The 30rem is where
the text keeps the card's 10rem beside the widest poster and that column. Every result is as
wide, so all switch at once, and a label never wraps. The shape is two mixins in
`src/app/search/_search-result-layout.scss`, `layout` and `buttons-or-status`, which the
placeholder rows include too, with the buttons' room left empty: grey blocks there were heavier
than the outlined buttons they stood for.

- **In your list:** a label with the status – accent text on `--color-accent-soft`, no check –
  and, for Watching and Dropped, the episode beside it in the text colour: "[Watching] S04 E12",
  "[Dropped] S02 E04", "[Want to watch]", "[Finished]" (D189, D193). It stands in the row at the
  bottom, with no buttons. Screen readers get "In your list: Watching, season 4, episode 12" as
  hidden text, and the visible episode is `aria-hidden`, as on the card. The link goes to
  `/shows/:showId`; a show not in your list links to `/shows/tmdb/:tmdbId`.
- **Matching your list (D193):** a show in your list matches when the query starts a word of its
  title – case aside, with apostrophes left out and anything else but letters and digits read as
  a space in both, so "greys" finds Grey's Anatomy and "spider man" finds Spider-Man – and "the"
  counts like any word. All your matches show, of every status,
  first: titles that start with the query, then the rest, each in the list's order.
- **Your matches stay yours (D198, D201):** a match is always your own result – its stored
  poster or the grey place, your label, and the title linking to the show's page – and
  TMDB's copy of it is left out, so it keeps one shape whether TMDB's first page has it or not,
  while TMDB searches and when it fails. A match with TMDB's id has TMDB's three lines too,
  fetched for its own id when it scrolls into view; the year's and the genres' lines stay empty
  until they come, as the services' line does. One added by hand has none. A TMDB result that
  is in your list without matching by title gets the label where TMDB puts it. The matches are
  settled when the query changes or your list comes, so a show added from Search stays where it
  is until the next query, and a refresh moves none. On a wide result the label stands where the
  buttons do (D200).
- **Not in your list:** two icon buttons in the row at the bottom, each half of it, above the
  link; on a wide result each is `--touch-target` square, beside the text. The bookmark adds the
  show to Want to watch, and the plus adds it to Watching without progress (D100). One is
  outlined and one quiet accent, with the corners of the app's other buttons – never one pill
  like the stepper's, so adding doesn't look like stepping (D187). They show icons only on every
  size. Their
  accessible names carry the title and year: "Add The Office (2001) to Watching".
  The link goes to `/shows/tmdb/:tmdbId`.
- **While adding:** both buttons wait (`aria-disabled`, so the pressed one keeps focus), and a
  second press does nothing (D197). Once the server answers, the result switches to its label
  where it is – "[Watching] Not started" – its title becomes the link, and focus moves to it
  from the pressed button, which is gone (D198); the message below appears. A failed add shows
  the floating error alert, "Couldn't add The Office to Watching.", and the buttons work again.

### First-visit tip

Until it is dismissed, Search opens with a tip in place of the empty state before typing, which
explains the buttons (D203):

- "Find a show", the empty state's heading
- "Search for a show, then:", with the bookmark that "adds it to Want to watch" and the plus that
  "adds it to Watching", in the order the result shows them
- "Can't find it? Add it manually", a link to the add page, as under the results, so adding by hand
  is in sight before typing (D100)

Only "Got it" hides the tip, for good, and moves focus to the search field that is shown. It is remembered in
`localStorage` behind a small service, per device. It moves to the server
if a `UserSettings` table arrives with My subscriptions (D100). The tip is a card, `--color-surface`
with a `--color-divider` border (D203). Its icons look like the result's buttons – the plus on the
quiet accent, the bookmark in a `--color-border` frame – so they are known when the results come,
and each has a hidden name for screen readers, which don't see the icons. "Got it" is a
secondary button on the card's colour. It is never the only explanation: the message after adding and the
buttons' names say the same.

### Demo tip on Watching

A demo user (E3, D205) sees a card at the top of Watching, under the title, until they press
"Got it" (D209): "You're using a demo account", "Feel free to look around and try things out.
Nobody else can see your changes." and, muted, "The account will be deleted automatically on
Thursday 24 December at 16:35." – the date in the visitor's time zone, in a `<time>`. It looks
like the first-visit tip: `--color-surface`, a `--color-divider` border, "Got it" as a secondary
button on the card's colour, and no warning colour – it invites, it doesn't warn. It sits in the
list's grid and spans two columns from 48rem, so its edge follows the second card; below that,
it is as wide as the list. "Got it" is remembered in `localStorage` for that demo account, so a
later demo in the same browser sees its own date, and moves focus to the page's `<h1>`. The
account page always has the date.

### Message after adding

The show's title on its own line, cut with "…" when it is long, "Added to Watching" (or "to Want
to watch") in `--color-text-muted` under it, and "Set progress" at the right: a link styled as a
secondary button (`button button-secondary`) on the message's own colour, to the show page. No icon and
no poster: the result just pressed shows both, and the title needs the room (D202). Screen readers
hear one sentence, "Added The Office to Watching.", and then the link. A lighter surface lifts it,
not a border: a dark shadow hardly shows on a dark page.

It floats where the error alert does ("Error alert", `AlertFloating`) and looks the same on every
size: on phones above the bottom navigation, `--spacing-half` from the window's sides, so its edges
don't line up with the cards' under it. It is as wide as its text, from 28rem, so a short title
doesn't leave a small box, up to the results' width and the same `--spacing-half` past them, and
centred; a longer title is cut. The error
alert keeps the gutters, as it lies flat on the page's background and reads as part of the page. It is on the
raised surface, without a border, with `--border-radius` and a shadow, so it reads as above
the page.

`role="status"` is on a wrapper that is always in the page, so the message is heard when it comes,
without focus moving – a live region added together with its text is often not read.

One message at a time, together with the error alert: a press removes both, a success shows the
message and a failure the alert. A new add replaces the message. It stays about 10 seconds, and as
long as it is hovered or has focus, and the 10 seconds start again when it is left (WCAG 2.2.1).
There is no close button, and a new query doesn't remove it. It is never the only way on, as the
result's title links to the show too.

### Show page (`/shows/:showId`, `/shows/tmdb/:tmdbId`)

One component serves two addresses (D101), which look the show up by different ids:

- **`/shows/:showId`** for a show in your list, by our own id from the database (D67). Manual
  shows have only this one.
- **`/shows/tmdb/:tmdbId`** for a TMDB show that isn't in your list yet. It has no row in the
  database and so no id of our own, so the address uses TMDB's.

After adding, the address becomes the show's own, with `replaceUrl`, so Back doesn't return to the
TMDB address. A TMDB address for a show that is already in your list, from a bookmark for
example, sends on to its own, so the page never offers to add a show you have. Its guard doesn't
ask for `replaceUrl` (D227): the router replaces the TMDB address itself where it is in the
history – opened directly, or reached by Back – and after a link it never got there, so a
`replaceUrl` would replace the page the link came from. A TMDB id that isn't a whole number gets
the not-found page, and a list that failed to load sends to Home, as for the show's own address.
In the routes, `shows/tmdb/:tmdbId` comes before `shows/:showId`, as `shows/add` does (D38). Our
ids are numbers, so `tmdb` never matches one.

The not-found guard (D53) moves here from the edit route. The page has two parts:

- **The show:** on phones the title (`<h1 tabindex="-1">`) stands alone on its line, the full
  width, with the original title under it, small and muted, when it differs. Under it the poster,
  6rem wide, and beside the poster the years and the seasons ("2025–  2 seasons", two tones as in
  Search, D189), with "Miniseries" when TMDB's type says so, and under them the facts. No backdrop
  on phones (D220): it put Your show under the first screen, and a backdrop from the same photo
  shoot as the poster looked doubled. From 48rem TMDB's backdrop runs across the top, fading into
  the background, with the poster over its lower edge and the title below it where it has faded
  out, so text never lies on a light picture.
  The facts are small, in two tones (D189, D214, D223): the next episode, "Next episode (S02 E09)
  airs Sun 27 Dec" – the episode in the text colour, the date muted, "season 2, episode 9" for
  screen readers – hidden once the date has passed, as the details are cached for 6 hours (D211),
  and "Next episode (S02 E09)" alone when TMDB has no date (D225). The date is the network's, so
  it says where: "airs Sun 27 Dec in the US", from the first network's country in English short
  names, and nothing for Norway or a network TMDB gives no country, as Netflix (D229). Then the
  genres, in the text colour; and TMDB's score –
  "TMDB 8.4" with its number of votes, from 1 to 10 with one decimal, hidden under 50 votes
  (D225). The votes have a space between thousands, as in Norway ("2 345 votes"), where a comma
  reads as a decimal. After that come About (the overview, ending with a "More on
  TMDB" link to the show on TMDB, which opens in a new tab with the `external` icon and "(opens in
  a new tab)" for screen readers, D230) and Seasons, with one row per season – the specials, season 0,
  left out – showing its episodes and year ("No episodes yet" for a season TMDB has only
  announced), and "You've watched 7 of 10" on yours, in the accent (D231). A season opens to its
  episodes in step 12 (D232).
  - **Streaming in Norway** (D173, D214, D223): a list, one service per line, TMDB's logo first
    (24px, `--icon-size-big`, rounded, `alt=""`, a grey square where there is none, D233), then the
    name in the text colour, with "Free" or "With ads" muted after it and nothing after a subscription, the usual
    case. Text, not chips: pills are the app's statuses and things to press. Under it JustWatch's
    credit in Search's sentence (`JustWatchCredit`), which TMDB requires. When no service has the
    show, the heading would say the same twice, so it is visually hidden and one sentence stands
    in its place: "Not available to stream in Norway right now.", with the credit under it. The
    card and Search keep their shorter "Not streaming in Norway", which has no heading above it.
  - Both images are decorative (`alt=""`).
  - Not here: cast, trailers, reviews, similar shows (§1); the episode length, often missing in
    TMDB, and the age rating, rarely set for Norway (D214).
- **Your show** (shows in your list): everything you can change, all visible at once, nothing
  behind an "Edit" (D221). No visible heading: the surface (`--color-surface` with a
  `--color-divider` border) sets it apart, and screen readers get a visually hidden `<h2>` "In
  your list" to jump to. `--spacing-1` + `--spacing-half` (24px, as the dialog) around and between
  its groups.
  - **The fields:** a row per field, the label at the left and the control at the right, the
    controls in one column of the same width. Status (the select); then "Last watched episode", a
    `<fieldset>` whose `<legend>` is the label, `--spacing-1` above Season and Episode, which are
    secondary labels (`.label-secondary`) with their `NumberStepper`s `--spacing-half` apart, so
    they read as a pair. A manual show's title comes first, as an ordinary field across the
    width: in a row it would be too narrow. No "(optional)" (D224): empty fields mean Not
    started. No "Where I watch it" since D212.
  - **What is left**, under the fields: the episodes left in the season you're on – the season
    of the next episode to watch, so season 2 after the last episode of season 1 (D214, D218,
    D219) – aired or not (D226): "3 episodes left in season 2", "1 episode left in season 2";
    not how many in all. When every aired episode is watched, even with more to come in the
    season: a small check, "You're caught up" and, when TMDB
    has one, "Next episode (S02 E09) airs Sun 27 Dec" (D223), so the next episode is on the page
    twice, among the facts and here.
  - **Want to watch** without an episode (D222): a filled primary button, "Start watching" with
    the `tv` icon, in place of Season and Episode – the page's only filled button. It sets
    Watching without an episode and saves at once. The fields then come, empty, and focus moves
    to Status, which now says "Watching" – the button is gone, and Status confirms the change.
    What is left counts season 1: "10 episodes left in season 1".
  - **At the bottom**, under a `--color-divider` line: "Updated 16 Dec" at the left, muted – the
    show's `updatedAt` as `d MMM`, the date that left the card (D217) – and "Delete show"
    (`.button-danger-text`) at the right. "Updated", not "Last watched": the date changes with the
    status too. While a change saves, the saving status takes the date's place (below).
  Each field is saved on its own, with no Save or Cancel (D102); see below.
- **Not in your list:** the two buttons stand where Your show would be, with text ("Watching"
  with the plus, "Want to watch" with the bookmark). Their names are "Add Pluribus to Watching"
  and so on.

On phones the order is the title, the poster with the facts, Your show, Streaming in Norway,
About, Seasons. Your show comes early, as you usually come from the list to update: on a 390px
phone it starts about 305px down and fits whole on the first screen. From 48rem there are two
columns, the phone's order on the left and Your show and Streaming in Norway on the right; from
64rem three, the poster on the left, the info in the middle and the right column (D220). The
right column stays in view (`position: sticky`). Three columns at 768px left the info about
190px.

A manual show has no images and no TMDB parts. It says "Added manually, not linked to TMDB", with
no link: "Find on TMDB" is in LATER (D213).

**While TMDB answers, and when it fails (D228):** a show in your list shows its title, its stored
poster and Your show at once, and TMDB's parts as placeholders (`--color-placeholder`,
`aria-hidden`, "Loading…" for screen readers); when TMDB fails, Watching's error stands in their
place – "Couldn't load the show's details", "Check your connection and try again." and an
outlined "Try again", in `role="alert"` – and Your show keeps working. A TMDB show not in your
list has only its id: the `<h1>` is a grey bar as tall as the title's text, with "Loading…"
visually hidden; a failure makes it "Couldn't load the show", with the sentence and "Try again"
under it; a `404` makes it "Show not found", with the not-found page's sentence and "Search for a
show". The page keeps one `<h1>` element through every state, as App focuses it before TMDB
answers, and "Try again" focuses it as the button goes.

**Saving in Your show (D102):**

- A select saves as soon as an option is picked.
- The steppers save about 600 ms after the last tap.
- The title saves when the field is left, if it isn't empty.
- One status line covers the whole part, in a polite live region, at the bottom in place of the
  date (D221): "Saving…", then "Saved" with a check. The date is there when the page opens, so
  only the changes are read out.
- An invalid state (only one of season and episode) isn't saved. Its error (D44) shows as soon as
  the value is invalid, since there is no save attempt to wait for (unlike D41), under both
  steppers.
- A failed save keeps the value and says "Couldn't save your changes." with "Try again".
- The steppers get their upper bound from TMDB (seasons, episodes in the season) through the
  schema's `max()`.

### Form field (label · control · hint/error)

Reusable wrapper (M1 task): `<label>` 14/600, gap 8px to the control, hint or error below – in the
same place: an error replaces the hint (D41).
Control: 50px high, radius 10, surface background, `--color-border` border, 16px text.
Error: border and message in `--color-danger`, the message in `--font-size-medium` with a medium
alert icon (D42), `aria-invalid="true"` and the message linked with `aria-describedby`. Example
message: "Title is required."

When errors show (D41): not when the user leaves a field, only after they have tried to save. From
then on they follow the value live – a fixed field loses its error while the user types. A failed
save moves focus to the first field with an error, once the errors are rendered, so a screen reader
reads them with the field. The page may shift when the errors appear on save; that is accepted.
Your show on the show page has no save attempt, so its errors show as soon as a value is invalid
(D102).
Selects use `appearance: none` with a chevron icon overlaid (`pointer-events: none`).
No field says "(optional)" (D224). The only optional one, Last watched episode, needs no marker:
empty means Not started, and filling in only one of the two gets its own error (D44).
A label inside a group that already has a heading (the stepper's "Season" and "Episode" under the
legend "Last watched episode") is secondary: smaller and muted (`--font-size-small`,
`--color-text-muted`), so the legend reads as the field's label. The wrapper's `labelSecondary`
input sets the global `.label-secondary` class, which other places can reuse.

### Season / episode stepper

Inside a `<fieldset>` with `<legend>` "Last watched episode", two steppers side by side
(Season, Episode). Each: `−` button · number input · `+` button in one 50px box; buttons are
`--touch-target` wide (48px, D162) with `aria-label` "Decrease season" etc. Built with the
component's host as the box (border, surface background, radius) and the input and buttons unstyled
inside it, so flex shares out the width and two steppers fit side by side at 320px; the focus ring
and the error border are drawn on the host when the input has them. Buttons get `--color-text-soft`
on hover and are muted while `aria-disabled`. Empty means "not started". No preview under it (D46):
the mockup's "Shown as S02 E07" line is dropped.

Keyboard and ARIA (D43): the input is `type="text"` with `inputmode="numeric"` and
`role="spinbutton"`, and it is the only tab stop – the buttons have `tabindex="-1"`, as ARIA 1.2
and the APG spinbutton example say. Arrow Up/Down step 1, Page Up/Down step 5, Home goes to the
minimum. Empty sits one step below the minimum: going down from 1 clears the field, going up from
empty gives 1. A button that can do nothing gets `aria-disabled`, not `disabled`, so it keeps focus.
A polite live region announces the value after a button press.

Season and episode are both filled or both empty (D44). With only one filled, the error goes on the
empty one ("Enter the episode too, or leave both empty."), shown after a save attempt like every
other error (D41), and only that field turns red. The message sits under both steppers, full width
and left-aligned, not in its own stepper's half, where it wrapped into four lines at 320px (D83).
The empty field is still the one described by it (`aria-describedby`) and focused after a failed
save.

### Add page (`/shows/add`)

For a show that isn't on TMDB, reached from Search only (D100). `?title=` fills in the title from
the query. There is no edit page any more: a show is changed in Your show on the show page
(D102).

The page title is "Add show", with the fields Title, Status and Last watched episode – no
"Where I watch it" since D212. The form keeps an explicit button, as it creates something. A
bottom action bar holds "Cancel" (outlined, 1/3; a link back to the search, `/search?q=` with the
title from the address, D195) and "Add show" (accent, 2/3; `type="submit"`), 52px high. The bar must be inside the `<form>` (or the submit button must use
the `form` attribute), so Enter and the button submit the form. Cancel is the page's one way out
(D52). The bottom navigation shows on this page too (D167); when the action bar is built, decide
whether it sits above the navigation or the navigation gives way to it.

While the server saves, the submit button says "Saving…" and keeps its width – both labels share
its place, the other one hidden – and it has `aria-disabled`, not `disabled`, so it keeps focus
(D116). A failed save keeps the page and the values and shows the error alert, "Couldn't save
your changes.", below the buttons, scrolled into view if it is out of sight; the submit button is
"Try again" (D117). With the fixed action bar on phones, the alert moves above the bar.

"Delete show" moves to Your show. It is a `<button type="button">` styled as a text link (danger,
delete icon), because it opens the delete dialog and so is an action, not navigation. It is built
as `.button-danger-text`:

- pulled back by its side padding, so the icon lines up with the fields
- `--color-danger-soft` behind it on hover (devices that hover only) and while pressed
- the global focus ring

### Delete dialog

Opened from "Delete show" in Your show. After deleting, the app goes to the list the show was in
(Watching or Library). A native `<dialog>` opened with `showModal()`, shown as a bottom sheet on phone (12px from the
sides, 16px from the bottom, radius 20, surface) that slides up from the bottom edge, without the
movement under `prefers-reduced-motion` – built last (D84); until then it is centred on every
size. No icon tile: it looked out of place, so it was left out (D84). Title
"Delete Severance?", text "This can't be undone." – the same text for every show: the title
names the show, so the text only says what the title can't, and a show without progress needs no
other wording. The dialog is named by the title (`aria-labelledby`) and described by the text
(`aria-describedby`). Buttons: "Cancel" (outlined), then "Delete show" (`--color-danger-fill`
with `--color-text`) – the main action last, in the DOM too, so the Tab order is what you see. In
a row, centred, when the dialog is wide; stacked and full width, Cancel on top, when it is
narrower than 22rem – a container query on the dialog, so it follows the dialog's width rather
than the screen's (phones up to about 440px). Not reversed with `row-reverse`/`column-reverse`,
which would part the Tab order from the screen; the mockup's stacked buttons on every size are
superseded. Built 26rem wide (the browser's
max-width keeps it inside narrow screens) with 24px padding; title and text 8px apart, as one
group, and the buttons 24px below them. Dark translucent backdrop. Focus goes to Cancel when it opens; Escape closes it.

While the server deletes, "Delete show" says "Deleting…" in the same width, and Cancel, the close
button and Escape do nothing until it has answered – a sent delete can't be called back (D118).
All three are `aria-disabled` meanwhile, so focus stays where it is. After a yes the dialog closes
and the app moves on. A failed delete leaves the dialog open and shows the error alert "Couldn't
delete the show." below the buttons, with `--spacing-1` above it; "Delete show" is "Try again".
The alert goes when the next try starts and when the dialog is opened again. A show already
deleted on another device counts as deleted (D119).

### Empty state

Centred in the list area: 96×96 soft accent tile with the TV icon in accent, title
"Nothing on the go yet", text "Add the shows you're watching, and you'll always know where you
stopped – and where to pick up.", accent button "Add your first show". The button links to Search
(D100, D195). The navigation stays.
Inside a Library tab with no shows: just "Nothing here yet." in muted text.
Built (M1) with the `big` TV icon in a `--color-accent-soft` tile sized by its `--spacing-1`
padding; the "Add your first show" button comes with the add form, when `/shows/add` exists.

### Loading and error on Watching

Only for the first load (D112, D124). The title stays; the count under it comes with the list.
**Loading:** "Loading…" on the line under the title, where the count comes, so nothing moves
when it does – as "Searching…" holds the count's place on Search. Below it four placeholder cards
in the list's grid, shaped like the show card: the card's frame and height, the poster at the
edge as wide as the card's, a bar each where the title and the meta line go – as tall as the
text, where the text sits – and a pill where the stepper goes, across the text column as the
stepper is (D163), all in `--color-placeholder`.
The cards are `aria-hidden`; "Loading…" is what screen readers get (D113). Library uses them too.
No pulse yet; one would stand still under `prefers-reduced-motion`.
**Error:** laid out as the empty state, with the `alert-circle` icon, "Couldn't load your shows",
"Check your connection and try again." and an outlined "Try again", in `role="alert"`. "Try
again" loads the list again and moves focus to the page's `<h1>`, as the button goes away. Built
as `ShowListLoadError`, on Watching and Library (D159). A list
on screen stays while it is fetched again, as when the app comes back (D69), and a failed fetch
then is a line in the floating error alert, not this page ("Error alert", D126).

### Error alert

For an action that failed, not a field (D117): "Couldn't save your changes.", "Couldn't delete the
show.". A box with a 1px
`--color-danger` border and `--border-radius`, no background, the `alert-circle` icon (big) and
the text in `--color-danger`, centred on each other, `--spacing-1` inside. `role="alert"`, so it
is read when it appears without moving focus. It sits next to the action that failed – below
the form's or the dialog's buttons – so nothing on screen moves, and is scrolled into view if it is out of sight.
The page sets the space above it. Field errors stay as they are, under their field (D41). Each
message is a line of its own, with `--spacing-half` between the lines and `--spacing-1` between
the icon and the text (D126). Built as `AlertError`, in the editor, the delete dialog, on
Watching and Library (in `ShowListMessages`, D157), on the login page and on the account page.

**Floating, for an action on a list** (D121): when the action that failed has no fixed place –
"Couldn't mark the next episode of Severance as watched." from a card's + on Watching, or
"Couldn't mark the last episode of Severance as not watched." from its − (D146) – the alert
floats at the bottom of the window, where the message after adding goes: inside the side gutters
on phones, centred and at most 28rem wide on wider screens, on `--color-background` since the
page runs under it. Below the list it would be out of sight, and above it would push the cards
down under the thumb (D36). It has a close button ("Dismiss", the `close` icon at medium, a
`--touch-target` area) and no timer: it stays until it is dismissed or the next tap, and
"Dismiss" moves focus to the page's `<h1>` without scrolling. While it shows, the page keeps
focused controls above it (`scroll-padding-bottom`) and has as much room at its end, so the last
card can scroll up from under it (WCAG 2.4.11). The room is the alert's measured height, since it
grows with the text, the width and the text size (D127). On a phone it sits `--spacing-1` above
the bottom navigation, whose height is measured the same way.

A failed refresh of the list on Watching floats there too (D126): "Couldn't refresh your shows.",
with no "Try again" – the app fetches again when it comes back, and a success removes the line.
When both have failed they are two lines in one alert, the refresh first, with one "Dismiss"
that clears both. With two alerts, dismissing one would put the other's close button under the
finger, and a quick second tap would dismiss what hadn't been read.

### Account page (`/account`)

Reached from the account icon (D98). The `<h1>` is "Account". It has two parts:

- **Logged in as**, with the email and "Log out". Log out is an outlined button, since it is an
  action, not a link.
- **About**: one line on what the app is; TMDB's logo with "This website uses TMDB and the
  TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.", the sentence TMDB's
  API terms ask for (D206); and "Streaming info is provided by JustWatch." (D194). TMDB asks for
  its credit in an About or Credits part. The logo is TMDB's Alt short, "TMDB" and its bar
  (`public/tmdb-logo.svg`, D206): one of TMDB's approved files, unchanged in colour and shape,
  and less prominent than the app's own logo and name.

Later: My subscriptions and export (Later, D78). One column, the narrow one
(`--container-inner-centered-max-width`, D130).

Built in M2 C2 without About, which comes whole with TMDB in M3 (D138). When the login check
failed (D132) there is no email: its place says "Couldn't check who is logged in. Reload the page
to try again.", and Log out stays. A demo user (D209) sees "Demo account" and, muted, "The account
will be deleted automatically on …" in the email's place, as a demo's address is made up. Log
out says "Logging out…" while the server answers (D116),
then goes to the login page in the history's place of the account page, with no `returnUrl`. A
failed logout keeps the page and shows an error alert below the section (D139).

### Login page (`/login`)

M2 C2. Only the brand in the header, and no navigation. One narrow column, centred on every size:
the `<h1>` "Log in", Email (`type="email"`, `autocomplete="username"`), Password
(`type="password"`, `autocomplete="current-password"`) and an accent "Log in" button, which says
"Logging in…" while the server answers (D116). Both fields are required and the email must be an
email address; the password has no rules of its own, since login only asks the server. A wrong
email or password shows one error alert below the button ("Wrong email or password."), never
which of the two was wrong; any other failure shows another message there. Both values stay
(D129). After a login it goes on to the page that sent the user there (`returnUrl`), or to
Watching, in the history's place of the login page; a logged-in user who opens it gets Watching
(D133).

Under the form, after an "or" between two `--color-divider` lines, a secondary "Try it without
an account" (E3, D205, D209) starts a demo of the visitor's own and goes on as a login does. No
text about the app. It says "Starting demo…" while the server answers and ignores a second
press. Its error alert is under it, not under Log in: "Too many demos from your network. Try
again in an hour." (429), "The demo is full right now. Try again later." (503) or "Couldn't
start the demo.". Starting either action removes both alerts.

### Not-found page

One page for everything that doesn't exist (D53): a URL no route matches (the `**` route) and a
show id that isn't in your list (the guard on `shows/:showId`, D101). On phones the bottom
navigation stays, with nothing current. The address bar keeps
the URL the user asked for, and the page can't tell the two cases apart, so its text covers both.

Centred like the empty state: the `big` page-not-found icon (the TV with a cross where the play
triangle was – nothing to play here) in a `--color-accent-soft` tile, the title "Page not found"
as the page's `<h1>` (`tabindex="-1"`, so focus after navigation lands on it), the muted text "This
show never made it past the pilot – or the link is broken.", and one accent button "Go to the
home page" – a `RouterLink` to `/` (D49) styled as `.button-primary`. Not the
alert-circle icon: that is the form error icon (D42), and the user has nothing to correct here.
Not a plain link in the text: links have no underline and inherit the text colour, so it would
look like body text (WCAG 1.4.1). Not "Back" or "Go back" (D52): the link always goes to `/`, and
a user who came from a bookmark, another site or a typed address was never on Home. Not "Go to
Continue watching": the page's title reads as an instruction, not as a place to go. The heading
stays plain, as screen readers and the tab title say it too; the joke is in the text, which still
names both causes. The text is centred too, so it wraps into centred lines on a phone.

It looks like the empty state but is not one: its heading is the page's `<h1>`, while the show
lists' empty state (`ShowListEmpty`) always has an `<h2>`. So the page has its own markup with the
same tokens (D55).

### Icons

Simple inline stroke SVGs: logo (the header's TV with antennas, play and a progress bar, in
[`app-icon/logo.svg`](app-icon/logo.svg); its play is filled and the bar's track is at 35 %
opacity), TV, page-not-found (the TV with a cross), check, plus, minus,
chevron-left, chevron-down, delete (a trash can), alert-circle, close (an x), external (an arrow
out of a box, after a link that opens a new tab, D230), and for navigation
and search (D98, D100) search (a magnifier), bookmark, account (a person in a circle) and library
(books on a shelf) – one file each in
[`icons/`](icons/). The close x is drawn 6–18, as Lucide and Tabler do, so it looks as big as
plus (5–19). All icons
share the same attributes, so a new icon must follow them too:

- `viewBox="0 0 24 24"` – every icon is drawn on a 24×24 grid. Icons from a library with another
  grid (e.g. 16 or 512) have to be redrawn or scaled to it first.
- `fill="none"`, `stroke="currentColor"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- `stroke-width="2.2"` for every icon (D24). The original mockups made check (2.6) and plus (2.4) heavier on
  accent buttons, but plus is 2.2 in the stepper next to minus – the weight depends on where the
  icon sits, not on the icon. If icons on accent buttons should be heavier, the button sets it
  (e.g. a `--icon-stroke-width` custom property the icon reads, default 2.2) – decide in M1.

Always `aria-hidden="true"`; the button or link carries the label. No emoji. Streaming services are
plain text on the card and in Search; only the show page's Streaming in Norway shows TMDB's logo
before each name (D233).

Sizes come from a fixed scale (D23) instead of the original mockups' 16–26px values:

| Size            | Used for                                                                          |
| --------------- | --------------------------------------------------------------------------------- |
| **small** 16px  | Beside small text: the check in "In your list" and "Saved", "Add manually", "More on TMDB", the icons in the first-visit tip |
| **medium** 20px | Default: the show page's stepper, the card stepper's − and + (D148), select chevron, alert icon next to error messages, close icon on the delete dialog's close button and the error alert's "Dismiss", the bottom navigation, the header's search and account icons, the search result's buttons |
| **big** 24px    | TV icon in the empty state, search icon in Search's empty state, page-not-found icon on the not-found page |

The logo is not on this scale: it has a size of its own, **logo** (`--logo-size`, 28px), so it
reads as the brand next to the 20px icons.

The stroke widths are in viewBox units, so they scale with the icon. The original mockup's empty
state drew the TV icon at 46px with stroke 1.6, as an illustration; the app uses the `big` size with
the usual stroke instead (M1), so the scale and D24 hold everywhere.

---

## 3. Layout and responsiveness

Screen range (D28): the layout **must work from 320px** wide with no horizontal scrolling (WCAG
1.4.10 Reflow – also what a 1280px window looks like at 400% zoom), is **designed for phones of
375–430px** (most phones in Norway are 390–430), and the content stops growing at **1280px**
(`--container-max-width`), centred on wider screens.

- **Phone (design width 390px, must work at 320px):** single column: header (brand, account icon)
  → page → bottom navigation (D98). On Library: title → tab row → card list.
- **From 48rem:** no bottom navigation. The header holds the links, the search field and the
  account icon (D98, D204).
- **Desktop:** content max 1280px, centred. On Library the title and tabs share one row (wrapping
  when narrow). Cards sit in a grid, `repeat(auto-fill, minmax(min(18rem, 100%), 1fr))`, with a
  `--spacing-1` gap. With the 1248px list (1280px minus the container's
  padding) that is 4 columns at full width, 3 at 1024px, 2 at 768px and 1 on a phone; 20rem would
  stop at 3. In rem, so a larger browser font size gives fewer, wider columns.
- **Search at every width (D183):** one column, centred and as wide as the add page
  (`--container-inner-centered-max-width`), with the results under each other. A result has the
  card's shape, with its buttons in a row at the bottom on a phone and beside the text from about
  30rem (D187, D200).
- **Show page from 48rem (D101, D220):** two columns, the phone's order and a right column with
  Your show and Streaming in Norway; from 64rem three, poster · info · the right column. The right
  column stays in view (`position: sticky`). Below 48rem no backdrop.
- **Add page, account and login on tablet and desktop (D39):** one narrower column, centred, with
  its max width in rem (`--container-inner-centered-max-width`, D130). No preview of the card next
  to the form.
- No fixed heights on content; use `min-width: 0` on flex children that truncate text.

## 4. Mockups

[`mockups/screens.html`](mockups/screens.html) shows every screen and its states, at phone
(390px) and desktop (1280px) width, and Watching at tablet width (768px) too:

- the show card on its own: every state at 390 and 320px, a 280px card that drops the poster,
  and a row of the desktop grid (D148)
- Watching, also empty, plus a sketch of the M4 sections
- Library
- Search: first visit, before typing, loading, results, after adding, no results, error, and the
  field opening
- the show page: in your list, saving and errors, not in your list, added manually
- the delete dialog, the add page, account, login and not found

It was rewritten on 2026-11-16 for D98–D103. It is plain HTML that opens in any browser, uses the
tokens from §1 (values that aren't tokens yet are named `--mock-*`), and follows this file. Like
the measurements in §2, it is an example, not an answer key (D26), and its look is provisional
(D103). Show titles, years and services are sample data, and grey rectangles stand in for TMDB's
images. They predate D211–D223: they still show "Where I watch it", "Where to watch" and "Find on
TMDB", the card's service before the time, and the show page before its sketches of 2026-12-22.

The original phone screens from the Claude Design canvas (`.dc.html` files, which needed the
Claude Design runtime to render) were removed on 2026-11-04; `screens.html` replaces them, and
they are still in the git history.
