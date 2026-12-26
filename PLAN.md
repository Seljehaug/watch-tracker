# Watch Tracker – Development Plan

> **This is a living document.** Read it at the start of every work session, confirm it against the
> code and `git log`, and update it when a task is finished or a decision is made. If the plan and
> the code disagree, the code is the truth – fix the plan.

**Last updated:** 2026-12-22
**Current milestone:** M3 – Search and show details (TMDB), started 2026-12-02 (D169–D171):
search stays a page, the API calls TMDB with the token as a secret, and M3 goes in five steps.
A search result fetches its show's details when it scrolls into view and shows the streaming
services in Norway and the seasons and episodes, brought forward from M4; the channel is shown
nowhere (D172, D173). The TMDB key was regenerated 2026-12-02. Step 1a, the API's TMDB search,
is done and in production 2026-12-03: TMDB is asked in English (D174), and a result is to show
whether its show has ended (D175). Step 1b, the details endpoint, is done 2026-12-03: each
streaming service comes with its type from TMDB – subscription, free or with ads (D176) – and
an id TMDB doesn't have is a `404` (D177). Step 2, the search page, started 2026-12-04: its field
writes `q` to the address as you type, and the page's heading is hidden at every width
(D178–D180). On 2026-12-05 the page searches TMDB through `TmdbApi` with an `httpResource` and
shows its states – before typing, searching, no results, and an error with "Try again" – with
the count in a live region (D181, D182), and the results stand under each other in a centred
column, each with its poster's place, title and first year, and no country (D183, D184). On
2026-12-06 the posters came, TMDB's, through `NgOptimizedImage` with the app's own loader, which
asks for TMDB's widths only (D185), and the results keep their fade (D186). On 2026-12-07 a
result's shape was settled from sketches: the card's, with the two buttons in a row at its bottom
on a phone and beside the text on a wide result (D187), and the placeholder rows came in that
shape; the details line comes next, its form settled the same day (D188), and a second round
gave the result genres and "In your list" as a label, and took the dots out of the app
(D189). The genres keep TMDB's names, from a fixed list in the API (D190), and a result shows
all of them (D191). On 2026-12-08 the details line's deferred part was settled: it shows the
years', the genres' and the services' lines (D192). On 2026-12-09 your own shows in Search were
settled: matched in the browser by the start of a word of the title, first, with the label (D193),
and on 2026-12-10 they came, shown at once while TMDB searches and when it fails. The same day
"Add manually" came on the status line from the first query, JustWatch's credit under TMDB's
results, and "Add show" in the header went to Search (D194, D195). Step 2 was deployed the same
day and tried in production, and is done 2026-12-11. Step 3, adding from Search, started the same
day in six pieces (D196): the API stores TMDB's id and images on a show. By 2026-12-15 the
buttons add a show, which keeps its place with its label (D197, D198, D200), your matches stay
your own (D201), and the message after adding is settled (D202). Step 4, posters on the
card, was settled 2026-12-14 (D199) and built 2026-12-15: Watching's and Library's cards show the
stored TMDB poster, and the show's initials where there is none; it goes to production with step
3. Step 5, the header's search field from 48rem, was settled 2026-12-16 (D204) and is done
2026-12-17: the field in the header on wide screens, typing there from any page, and focus on
the field that is shown; "Add show" left the header. M2 is done
but for E1 and E3. On 2026-12-17 E3 became a demo account per visitor, started by a button on
the login page and deleted after 7 days (D205), so the link can go on the CV soon. Steps 3–5 and
About with TMDB's credit went to production on 2026-12-17 and were tried on the phone; next come
E3 and the README, and then the rest of M3. E3 step 1, the API's demo account, is done
2026-12-17: a demo cookie is never renewed past the account (D207). Step 2, the hourly cleanup
of expired demos, is done the same day, and step 3, the guards, on 2026-12-18 (D208). Steps 1–3
went to production on 2026-12-18 and were tried there. Step 4, the Angular part, is done the
same day (D209) and deployed then; by 2026-12-21 the developer had tried it on the phone and
updated the CV, and the README was rewritten for the CV's readers, with no screenshots and no
section on how it was made (D210). Left of E3: the cleanup's first deletions in `fly logs` on
2026-12-25. On 2026-12-21 the rest of M3 was ordered and the show page's content settled in two
rounds of sketches (D211–D214): TMDB's answers are cached in the API, "Where I watch it" goes and
the card shows TMDB's services in Norway, "Find on TMDB" moves to LATER, and the show page gets
the next episode, what is left to watch, the original title and "Streaming in Norway". Your
show's form, its name and a "Start watching" button wait for another round of sketches. Step 6,
the cache, is done the same day (D215, D216): a show's details are kept in the API's memory for 6
hours, shared by every user, a `404` too, under a 10 MB cap; and TMDB's `429` is tried again,
with at most 40 calls a second to TMDB. It went to production the same day and was checked in
`fly logs`. Step 7, the card's services, is done the same day, written by Claude at the
developer's request: the card shows its show's services in Norway from TMDB and no date, the
API leaves out an Amazon Channel beside its own service, and JustWatch is credited under the
cards (D217). Step 8 the same day: "Where I watch it" is gone from Angular, the API and the
database (a migration drops the column). Both went to production the same day and were tried
on the phone. On 2026-12-22 the developer's real calls showed that TMDB's episode counts
include episodes not yet aired (D218), and what the show page shows is left became the season
you're on only (D219). Step 9, the details endpoint's fields for the show page, is done the same
day, without the specials; not deployed yet. The same day four rounds of sketches settled the show
page's images and layout, Your show's form, "Start watching" and the page's texts (D220–D223),
"(optional)" left the app's forms (D224), and step 10's steps were agreed; steps 10 and 11 go to
production together. Step 10a, Angular's `TmdbShowDetails` with step 9's fields, is done the
same day, and so is 10b, the page's texts as pure functions with tests: TMDB's score shows from
50 votes, and a next episode without a date shows without "airs" (D225); what is left counts
the whole season you're on, aired or not, and you're caught up once the aired episodes are
watched (D226). Step 10c, the routes, is done the same day: the card and Search link to the
show page, a TMDB result's title too, and a TMDB address for a show in your list goes on to the
show's own without `replaceUrl`, as the router replaces it where it is in the history (D227).
Step 10d, the show's part, is built in bits the same day: the page asks TMDB and keeps one heading
through loading, failure and not found (D228); the poster beside the years, "Miniseries", the
next episode, the genres and the score; and the next episode's date says which country it is true
for, the first network's, "airs Sun 27 Dec in the US" (D229). On 2026-12-26 the tab got the
show's name (bit 1b, by the developer), and About and Seasons came (bit 4), "More on TMDB" opening
in a new tab (D230), and a show added by hand got its line (bit 5). Streaming in Norway (10e) is
done the same day. Next: Your show (10f), then the backdrop (bit 3) with the columns (10g).
Not deployed: steps 10 and 11 go together.

M2 – the app on my phone and laptop, with the rest of M1 woven in. Part A
is done: the app is live at `https://watch.cseljehaug.no` since 2026-11-11 (M2 A2–A5) and on
the Pixel's home screen since 2026-11-12 (A6). The walking skeleton (D88) is done 2026-11-13:
production runs the ASP.NET Core image against Neon (D2, D92). Login (B3) is done 2026-11-13:
the API requires a login everywhere but `/healthz` and Angular's pages, and my user exists in
production (D93–D96). The
set-password command (B5) is done 2026-11-16: my password was changed with it in production
(D97). The show endpoints (B4) are done 2026-11-16: every show has an owner, and the API reads,
adds, saves, deletes and steps on a user's own shows only (D104–D106) – deployed the same day.
B1, B2's skeleton part and D1 were done 2026-11-12. C1, Angular against the API, is done
2026-11-20: the proxy, `ShowApi` and `ShowStore` on it (2026-11-17, D107–D109), so Angular reads
and writes `/api/shows` locally, and the guard waits for the first load (D110); Home freezes its
order when the list arrives and shows placeholder cards while it loads and an error (2026-11-18,
D111–D113); the editor says "Saving…" and shows an error when a save fails (D116, D117), the
delete dialog waits for the server, shows an error and counts a `404` as deleted (D118, D119),
and quick taps on next episode go through one queue, never retried, with a failure shown in an
alert at the bottom of the window (2026-11-19, D120–D122); and the list is fetched again when
the app comes back, with a failed refresh shown in the same alert, and the room under that alert
follows its height (2026-11-20, D123–D127). C2, login in Angular, is done 2026-11-24
(D128–D141): `AuthApi` and `AuthStore` know who is logged in; every page but the login page
needs a login, and a guard sends to `/login?returnUrl=…`; the login page logs in and goes on to
`returnUrl`; a `401` in use logs the user out and sends to the login page; `ShowStore` fetches
the list after a login and forgets it at a logout; and the account page, reached by the
header's account icon, shows the email and logs out. C3 is ticked without a tag (D141). C1 and
C2 went to production together on 2026-11-25 (D3): the Pixel and the Mac log in and show the
same list, and a change on one shows on the other. Security headers (D5) went to production
on 2026-11-25 (D143). E2, the manifest and the icons, is done 2026-11-25 (D144): the app is
installed on the Pixel from Chrome's menu and opens without a browser bar; the service worker
waits in Later. The card's episode stepper (D114) with the `S02 E05` pipe is done 2026-11-27
(D145–D154). On 2026-11-30, after testing on the Pixel, the card got a second round for the
phone (D161–D164): a bottom row that does nothing on a miss, 48px touch targets, the pill across
the text column, and a poster that gives way to it, built the same day. A demo user for the
developer's CV was decided the same day (E3, D165). Library with its status tabs and the
navigation (D98, D99) is done 2026-12-02, in the steps agreed 2026-11-27 (D155–D168): a page
per tab with Home's states, focus on the tab after a switch, the header's links from 48rem and
the bottom navigation below it, on every page but the login page. Next: M3.
The goal is
the app on several devices (D58), with backend, hosting and order
decided 2026-11-10 in D60–D78 and the order changed by D88. Search, the show page and the
navigation were designed 2026-11-16 (D98–D103, DESIGN.md and the mockups), for M3; the floating
add button is dropped (D98). On 2026-11-18 the card's plus was redesigned as a quiet stepper at
the bottom of the card (D114), and images on the card wait for real TMDB images in M3 (D115).
On 2026-11-27 the card was adjusted for the phone (D148): the stepper's buttons as big as their
touch area, the poster at the card's edge, and titles on two lines; every card has room for
two lines, so all are the same height (D149), and the poster's width follows the card's (D150);
on a card from 30rem, a single column in a window between phone and tablet, the stepper goes to
the right (D151). The card and the placeholder cards were built in that shape the same day, with
plain text for Finished and Dropped. After a
review the card's layout became a Sass mixin shared with the placeholder cards, with the card
as its own container (D153). Last, Home got a polite live region that reads the server's answer
to a step, from the store, and never a fetch again (D154).
The season and episode errors under both steppers (D83) done 2026-11-12.
Delete with confirmation (D59) and the steppers at phone width done 2026-11-11 (M2 A1).
The not-found page – the `**` route and the guard for unknown show ids – with `PageHeader` and
`ShowListEmpty` done 2026-11-10; focus
and scroll after navigation done 2026-11-09; the add/edit form with its links in and out
done 2026-11-09; Home "Continue watching" with the show card, the one-tap action and the empty state done
2026-11-03; data model and the store with localStorage behind an abstraction done 2026-10-16; M0
done 2026-10-09.

---

## 1. Goal

A personal web app for keeping track of TV series: what I'm watching, how far I've come, what I
want to watch, and where it's available to stream. It should answer in a few seconds:

1. _What am I watching, where did I stop, and where do I watch it?_
2. _I heard about show X – do I already have it in my list, and where can I watch it?_

It starts as a single-user app and should later support a small group of users (friends, family,
colleagues). TV series are the focus; movies may come later as a simpler add-on.

Similar products exist (Trakt, TV Time, JustWatch). This project's value is **learning** and fitting
my own workflow – so we skip features that exist only because "trackers usually have them".

## 2. Learning goals and working agreement

**Developer background:** experienced with C#/.NET (with SQL Server at work), JavaScript/TypeScript,
Vue and SCSS. New to Angular, and new to Docker, hosting and PWAs – explain those from the basics.

**Learning goals:** Angular (primary) – including RxJS, both the classic way that dominates
existing codebases (`HttpClient` Observables, `subscribe`, operators, `BehaviorSubject` services)
and the signal-based way new Angular favours (`httpResource`, `rxResource`, `toSignal`); see D57.
Docker (Compose and an own Dockerfile in M2, D65), later possibly Kubernetes. Things that are
useful professionally and presentable in a CV/portfolio. The backend is a means, not a learning
goal (D63): it should take as little time from Angular as possible.

**How we work:**

- **The developer writes the application code.** Claude acts as a guide: explains concepts, breaks
  tasks into steps, points to the right docs (angular.dev), answers questions and reviews code.
  Claude does **not** write or edit application code unless explicitly asked. Claude maintains this
  file.
- **Claude writes the tests** (unit and component tests, `*.spec.ts`, and the backend's integration
  tests, D64) when the developer's code for a task is ready for review; the developer reviews them
  and asks about anything unclear. If a test exposes a bug, or the code is hard to test, Claude
  points it out in the review instead of changing the application code (D16). **Only tests that
  add value** (D17): logic that can break unnoticed – services/state, storage, pipes, validation,
  component behaviour, and on the backend the API's rules (ownership, login, next episode). No
  tests for static markup or text, for "the component renders", or for framework behaviour. Each
  test must catch something no other test does: no second test for a branch another already
  takes, no test of a busy label, and none for markup seen the first time the page is used
  (D131, written into `CLAUDE.md`).
- **Backend (D64):** the developer writes the endpoints, the EF Core model, the migrations and the
  Dockerfile. When asked, Claude writes the authentication plumbing (Identity, cookie setup, Data
  Protection keys, the create-user and set-password commands), which the developer reviews.
  From B4 (D106) Claude hands over the backend code itself, one small step at a time with short
  explanations, checked in a copy of the code first; the developer types it in and asks.
- **When the developer is stuck:** explain the concept and show a small example of a _similar, not
  identical_ case, which the developer adapts. Don't hand over the finished solution unless asked.
- **UI and design (D26):** Claude points to the rules that apply – tokens, accessibility, existing
  patterns such as `SvgIcon` – and reviews against them. The developer makes the visual choices
  within those rules; DESIGN.md §2 and the mockups are inspiration, not an answer key.
- One Claude Code session per task or self-contained piece of work.
- **The developer does all git operations.** Claude never commits – it suggests a commit message
  instead.
- Angular conventions are in `CLAUDE.md` (signals, standalone, zoneless, Signal Forms, native control
  flow, `inject()`, etc.). Only use angular.dev and material written for Angular v20+; most older
  tutorials use outdated patterns (NgModules, `*ngIf`, `@Input()`, zone.js).
- At the end of a task: tick off the task here, update "Current milestone", and record any new
  decisions in §6.

## 3. Current state of the code

- Angular 22.2 CLI project. `App` (inline template and styles) renders `<app-header />`,
  `<main class="container">` around the `<router-outlet>`, and `<app-bottom-nav />` in an `@if`
  on `navigationVisible()`, so it is gone on the login page (D167). The shell fills the screen: `App`'s
  `:host` is a flex column with `min-height: 100dvh` (`dvh` follows the visible area on phones,
  where `vh` counts the browser's toolbars as hidden), and `main` takes the rest with `flex: 1`
  and is a flex column itself, so a page fills it with `flex: 1` on its own `:host` – the router
  inserts the page's host after `<router-outlet>`, out of reach of `App`'s styles. `.container`
  has `width: 100%`: its `margin-inline: auto` turns off stretching in a flex column, which
  shrank `main` to its content. Eight pages, each lazy-loaded with `loadComponent` and with a
  page `title`. `login` → `Login` comes first, with `canActivate: [loggedOutGuard]` (D133) and
  `data: { hideNavigation: true }`, which hides the header's links and the bottom navigation
  (D140, D167). Then a
  parent route with `path: ''`, no component and `canActivateChild: [loggedInGuard]` (D132) holds
  the others as `children` – their paths count from the parent's, which adds nothing, and they
  show in `App`'s `<router-outlet>` as before: `''` → `Home` (`src/app/home/`, inline template),
  `library` – no component, its `children` a redirect from `''` to `want-to-watch`
  (`pathMatch: 'full'`, or every URL under it would match) and one route per status,
  `want-to-watch`, `finished` and `dropped`, each → `Library` with
  `data: { status: … satisfies LibraryStatus }` and the title "Library - Watch Tracker" – so a
  tab is a new `Library`, and an unknown status falls through to `**`,
  `account` → `Account` (D138), `search` → `Search` (`src/app/search/`, D178),
  `shows/add` and
  `shows/:showId/edit` → `ShowEditor`, which gets the id through component input binding (D38),
  `shows/tmdb/:tmdbId` and `shows/:showId` → `ShowPage` (`src/app/shows/show-page/`, M3 step
  10c and d; the title "Show - Watch Tracker" for now); both pages read the id through `toOptionalNumber` (`src/app/shared/`), which keeps
  an absent id `undefined`, where Angular's `numberAttribute` makes it `NaN`,
  and `**` last → `PageNotFound` (the router takes the first match). `login` must stay above the
  parent: the parent's `**` matches `/login` too, and the guard would send it to itself without
  end. A new page that needs a login goes among the children, before `**`. The show's route and
  the edit route have `canActivate: [showExistsGuard]` (`src/app/shows/show-exists-guard.ts`, D53): it reads the id
  with `route.paramMap.get('showId')` (typed `string | null`, where `params` is `any`), makes it a
  number with `Number()` – `NaN` for `abc` and `12abc`, where `parseInt` would read 12 – and
  returns `ShowStore.initialLoad$` piped through `filter`, which skips `'loading'`, and `map`, so
  it answers once the first load has answered (D110): the router takes the first value and
  unsubscribes. A fetch again doesn't hold it up, and after a failed one the list it has is used
  (D124). After a failed first load it is a `RedirectCommand` to `/` with `browserUrl: state.url` – Home, with
  the edit URL still in the address bar, so a reload tries again. Otherwise `true` when
  `ShowStore.showExists`, or a `RedirectCommand` to
  `/page-not-found` – no route of its own, `**` catches it – with `browserUrl: state.url`, so
  the router shows the not-found page while the address bar keeps the URL the user asked for
  (`router.url` is the redirect target). The map runs when the list arrives and reads it then;
  the id, read from the URL when the guard ran, is kept by the closure. `shows/tmdb/:tmdbId` has
  `canActivate: [tmdbShowGuard]` (`src/app/shows/tmdb-show-guard.ts`, D227): an id that isn't a
  whole number from 1 gets the not-found page at once, in the same way; then, after the first
  load as above, Home after a failed one, a `UrlTree` to `/shows/:showId` when
  `ShowStore.getShowByTmdbId` finds the show in your list, else `true`. No `replaceUrl`: the
  router replaces the TMDB address itself where it is in the history. The router has
  `withViewTransitions()`, so pages swap with the browser's default crossfade, and
  `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`, so a new page starts at the
  top and Back restores the position. `App` moves focus after every navigation but the first
  (the app load): it listens to `router.events` (`filter` on `NavigationEnd`, `skip(1)`,
  `takeUntilDestroyed()`) and, after the next render, focuses `main h1` with
  `preventScroll: true` – on the search page (`isActive('/search', …)`) the search field that is
  shown instead, the page's on a phone and the header's on a wide screen (D178, D204), and
  nothing at all after a navigation the field made while typing, whose `info` is
  `SEARCH_FIELD_TYPING` (D180). After a switch of Library's tabs – `info` on the navigation,
  read from `router.lastSuccessfulNavigation()` – it focuses the new page's current tab instead (D166),
  found as the tab whose `href` is the new URL: `RouterLinkActive` sets `aria-current` in a
  microtask after the render, so it isn't there yet. Each page's `<h1>` has `tabindex="-1"` – through `PageHeader` on Home,
  written by hand in the editor and on the not-found page; a page that forgets it silently
  leaves focus on `<body>`.
- `Home` is "Continue watching": it renders `ShowList` with the shows being watched and passes
  the list's `episodeStepped` on to `ShowStore.stepEpisode` when a card's + or − is tapped. The order is frozen the
  first time the store's `initialLoad` is `'succeeded'` – at once when Home opens on a loaded
  list, otherwise when the data arrives – and never again (D36, D111): `openedOrder` is a
  `linkedSignal` on `ShowStore.initialLoad` that keeps its previous value, `null` until then, and
  a `computed` puts the store's fresh data in that order, with shows that started since first.
  The frozen ids are looked up among all the shows, so a card that − made Want to watch stays
  until Home opens again (D160).
  While the first load runs it shows `ShowListSkeleton` (D113), or, when it failed,
  `ShowListLoadError` (D159); after that the list stays, since `initialLoad` never leaves
  `'succeeded'` (D112, D124) – but for a logout, when Home is on its way out (D136). With no show being watched it shows the empty state instead
  (DESIGN.md "Empty state", with an "Add your first show" link to `/search`, D195). Under the
  title a muted "N shows in progress" (singular for one), counted in the store's `watching`,
  only once the first load has succeeded;
  while it loads the same line says "Loading…", so the list doesn't move when the count comes,
  and after a failed load there is none. The title and the count are a `PageHeader`, the empty
  state a `ShowListEmpty` with the link projected – Home imports `RouterLink`
  and `SvgIcon` for it, since projected content is compiled in the template that writes it.
  Last in the template, outside the `@if`s, `ShowListMessages` (D157) holds the floating alert
  and the live region for a step.
- `Library` (`src/app/library/`, `app-library`, D99): one status tab, its `status` a required
  `LibraryStatus` input from the route's `data`. `showsWithStatus` is the store's list for it.
  The list is frozen when the tab opens, as on Home (D156): `openedOrder` a `linkedSignal` on
  `initialLoad`, and `shows` the frozen ids looked up among all the shows, so a card that + made
  Watching stays until the tab opens again, with shows given the status later first. While the
  first load runs it shows `ShowListSkeleton`, after a failed one `ShowListLoadError`, on an
  empty tab "Nothing here yet." in muted text (D158), and otherwise `ShowList`, whose
  `episodeStepped` goes to `ShowStore.stepEpisode`. The `PageHeader` says "Library" with a
  subtitle from `showsWithStatus` – "6 shows to watch", "1 show finished", "3 shows dropped",
  its end from a `switch` on the status – "Loading…" while it loads and none after a failure.
  `StatusTabs` is projected into the `PageHeader`, so the tabs are there in every state. Last
  in the template, outside the `@if`s, `ShowListMessages` (D157).
- `Search` (`src/app/search/search.ts`, `app-search`, D178–D184, D193–D195): the search page,
  one centred column as wide as the add page (D183), with a visually hidden `PageHeader`
  "Search" (D178) and `SearchField`, `display: none` from `$breakpoint-wide`, where the
  header's is the search field (D204). The `q` input comes from the address through component
  input binding and is trimmed into `query`; `searchResource` is `TmdbApi.search(query)`,
  `results` its value or `[]`, and `ownShowsMatchingSearch` is `matchShows` over
  `ShowStore.sortedShows`. `resultCount` counts both. `state` – `idle`, `searching`, `failed`,
  `no-results` or `results` (D181) – is still `searching` while the store's first load runs, so
  a page opened with a query counts once, with your shows (D193). Under the field a row holds
  the `role="status"` paragraph, outside the `@switch` so it is in the DOM before its text
  changes – "Searching…", "1 show", "4 shows", or "No shows match “…”" visually hidden, as the
  heading shows it – and, while searching, with results and on an error, "Add manually" beside
  it, to `/shows/add?title=…` (D194); the row is as tall as the link, so it doesn't move. Under
  it one `SearchResults`, also outside the `@switch`, so a result and its details stay as the
  state changes (D201): `listedItems` is every item with results, and only the own matches
  (`ownItems`) while TMDB searches or has failed. The
  `@switch` shows a `ShowListEmpty` before typing ("Find a show", with "Add a show manually");
  `SearchResultsSkeleton` while searching; a `ShowListEmpty`
  with `role="alert"` and "Try again" after an error – which reloads the resource and moves
  focus to `main h1`, as the button goes away; on no results a `ShowListEmpty` with an accent
  "Add “…” manually" on one line, the query cut short with an ellipsis; and with results
  "Can't find it? Add “…” manually" – the link bold, as the accent is too
  close to the muted text around it (WCAG 1.4.1) – and "Streaming info is provided by
  JustWatch." whenever one of TMDB's results shows (D173, D194), from `JustWatchCredit`
  (`src/app/tmdb/justwatch-credit.ts`), which `ShowList` has under its cards too – at the bottom
  of the window under a short list, as `Home`, `Library` and `ShowList` fill `main` as flex
  columns (D217).
- `SearchField` (`src/app/search/search-field.ts`, `app-search-field`, D179, D180): a `<search>`
  with a form, the search icon, a visually hidden label "Search shows" and an
  `<input type="search">`, and a "Clear search" button while there is a query. It reads `q`
  itself (`ActivatedRoute.queryParamMap`, `toSignal` with `requireSync`) into `query`, a
  `linkedSignal`. Typing goes through a `Subject`, merged with a `null` for each
  `NavigationStart` the field didn't start (`router.currentNavigation()?.extras.info`), with
  `debounceTime(300)`; a `null` drops the query still waiting, and a query the address already
  holds is dropped too (D204). The rest goes to `router.navigate(['/search'])` with `q` (or
  `null`, which drops it), `replaceUrl` only on `/search` (`isActive`), so the first search from
  another page adds a history entry and Back returns there, and `info: SEARCH_FIELD_TYPING`, so
  `App` leaves focus in the field. Enter goes at once; clearing goes at
  once too, puts `''` in the queue, so a query still waiting can't fill the field again, and
  focuses the input. The box takes its height from `--search-field-height`, set on `:host`
  beside `--input-padding-sides` – `--touch-target` inside the border – and the input and the
  clear button fill it. The header sets 2.5rem on its field (D204); its selector, a class and
  Angular's attribute, is more specific than `:host`'s attribute alone, so it wins. Beside it,
  `getVisibleSearchInput(document)` finds the search input that is shown (`checkVisibility()`),
  for `App` and the tip's "Got it" (D204).
- `SearchResults` (`src/app/search/search-results.ts`, `app-search-results`, D193): one
  `<ul role="list">` with your shows first (`ownShows`, required) as `SearchResultOwnShow` and
  then TMDB's (`results`, `[]` by default) as `SearchResult`, the first with `priority`, as its
  poster is the LCP when the page opens with a query. No list when both are empty.
- `SearchResult` (`src/app/search/search-result.ts`, `app-search-result`, D183–D189, D192): an
  `<article class="card">` in the card's shape – the poster's place at its edge, 5rem wide, with
  TMDB's poster through `NgOptimizedImage` (`fill`, `sizes="5rem"`, `alt=""`) and
  `provideTmdbPosterLoader()` in its `providers` – and the title as an `<h2>`. The rest is
  `SearchResultDetails` in `@defer (on viewport)`, a lazy chunk of its own, so only the results
  in view fetch their details; the `@placeholder` shows the first year in a `<time>`, the genres
  and the services' line empty, with the same classes, so nothing moves when the part comes.
- `SearchResultDetails` (`src/app/search/search-result-details.ts`, D188, D191, D192): fetches
  `TmdbApi.details(tmdbId)` and shows three lines from `tmdb-show-format.ts` – the years in the
  text colour and the seasons muted, all the genres, and the services, a line that keeps its
  height empty (`min-height: 1lh`) while it loads and when the fetch fails. A TMDB result gives
  it the first air date and the genres from the search; your own show gives none, so it takes
  them from the details and keeps their lines empty (`.result-empty`) until they come (D201).
- `SearchResultOwnShow` (`src/app/search/search-result-own-show.ts`, D193, D201): a show from
  your list in a result's shape – its stored poster or the empty place, the title a link to its
  edit page, for a show with TMDB's id `SearchResultDetails` for that id in `@defer (on
  viewport)` with three empty lines as the `@placeholder`,
  stretched over the card with the card's `link-over-card` mixin (`_show-card-sizes.scss`), and
  "In your list" as the status label from `toStatusLabel`, with the episode for Watching and
  Dropped. Both are `aria-hidden`; a visually hidden text reads them once, "In your list:
  Watching, season 4, episode 12".
- `SearchResultsSkeleton` (`src/app/search/search-results-skeleton.ts`): four `aria-hidden`
  placeholder rows in a result's shape while it searches. `_search-result-layout.scss` holds the
  mixins `list`, `layout` and `details`, which the results, the rows and the placeholder share,
  as the card's do (D153).
- `matchShows` (`src/app/search/match-shows.ts`, D193): a pure function that keeps the shows
  where the query starts a word of the title, those starting with it first, each in the order
  given. Both are lowered, apostrophes left out and anything else but letters and digits read as
  one space, so "greys" finds "Grey's" and "man" finds "Spider-Man".
- `PageHeader` (`src/app/shared/page-header/`): the page's `<h1 tabindex="-1">` from the
  required `heading` input and an optional muted `<p>` from `description`, in a `<div>`, then
  an `<ng-content />` – Library's tabs. Its host is a block; from `$breakpoint-wide` (48rem) a
  wrapping flex row, so what is projected sits beside the title, at the right, and goes under it
  when there isn't room. On Home nothing is projected.
- `ShowListEmpty` (`src/app/shows/show-list-empty/`, D55): the icon (`iconName`, an `IconName`) in
  a `--color-accent-soft` tile, an `<h2>` from the required `heading`, an optional muted `<p>`
  from `description`, and the action projected with `<ng-content select="a, button">` – anything
  else is dropped without a warning. The tile is a `<div>` around the icon: padding on
  `app-svg-icon` itself eats its fixed size (`border-box`) and the SVG ends up 0×0. The `<h2>`
  has `overflow-wrap: anywhere`, so Search's query wraps even when it is one long word – the
  reset's `break-word` still widened the column to it.
- `ShowListLoadError` (`src/app/shows/show-list-load-error/`, `app-show-list-load-error`, D159):
  the error in a list's place after a failed first load, on Home and Library. A `ShowListEmpty`
  with `role="alert"`, the `alert-circle` icon, "Couldn't load your shows", "Check your
  connection and try again." and an outlined "Try again", which calls `ShowStore.load()` and
  moves focus to `main h1` through `DOCUMENT`, as `App` finds the page's heading – the button
  goes away while the list loads. No inputs; it reads the store itself. Its host is a block.
- `ShowListMessages` (`src/app/shows/show-list-messages/`, `app-show-list-messages`, D157): the
  store's news about a list, on Home and Library, last in each page's template outside its
  `@if`s. A failed refresh (`ShowStore.refreshHasFailed`) and a failed step
  (`ShowStore.failedEpisodeStep`) are lines in one `dismissible` `AlertError` with
  `AlertFloating`, fixed at the bottom of the window (D121, D126, D127) – each a `<p>` in its own
  `@if`, its text from a `computed`: "Couldn't refresh your shows.", and the step's line, a whole
  sentence per direction (D147) – "Couldn't mark the next episode of Severance as watched." or
  "Couldn't mark the last episode of Severance as not watched." – leaving the title out when the
  show is gone. "Dismiss" clears both failures in the store and moves focus to `main h1` with
  `preventScroll`, through `DOCUMENT`. After the alert, outside its `@if` so it is in the DOM
  before its text changes, a `.visually-hidden` `<p aria-live="polite">` reads out the store's
  `lastSteppedShow` – "Severance: last watched season 2, episode 6" or "Severance: not started" –
  from a `computed` (D154). No inputs.
- `StatusTabs` (`src/app/shows/status-tabs/`, `app-status-tabs`, D99, D166): Library's tabs, in
  `<nav aria-label="Library">` – a screen reader says "Library navigation"; "Show status" could
  be heard as "show the status". An `@for` over `SHOW_STATUSES` without `watching` (the `filter`
  narrows the type itself) makes a pill link to `['/library', status.id]` with `routerLinkActive`
  and `ariaCurrentWhenActive="page"`, and `info` set to the exported `STATUS_TAB_SWITCH`, which
  `App` looks for. The link is the touch area, `--touch-target` high; what shows is a 36px
  `.pill` `<span>` inside it, styled by `[aria-current='page'] .pill`, and the focus ring moves
  from the link to the pill.
  Each count – the store's `showsByStatus`, `tabular-nums` at 75% opacity (10.0:1 on the
  background, 6.4:1 on the accent) – shows only once `initialLoad` is `'succeeded'`, from a
  `computed` that is `null` until then. The counts follow the store, though each tab's list stays
  as it opened (D156). The row wraps when the tabs don't fit – below the Pixel's width with
  two-digit counts, and with a larger text size – and never scrolls sideways. No inputs: the router knows the current tab.
- `PageNotFound` (`src/app/page-not-found/`, `app-page-not-found`, DESIGN.md "Not-found page"):
  the `page-not-found` icon in the same kind of tile, `<h1 tabindex="-1">Page not found</h1>`, a
  muted line and a "Go to the home page" button link to `/`, centred both ways – its `:host` has
  `flex: 1` in the shell's `main`. Reached by unknown URLs and, through the guard, by edit URLs
  whose show isn't in the store. The muted line has `text-align: center`, so it stays centred
  when it wraps on a phone (DESIGN.md).
- `ShowList` (`src/app/shows/show-list/`): a `<ul role="list">` of `<li>` + `ShowCard` in the
  global `.card-grid` (`repeat(auto-fill, minmax(min(18rem, 100%), 1fr))` – one column on phones,
  four at full width). It adds the show's id to the card's `stepped` and sends it on as
  `episodeStepped` (an `EpisodeStepRequest`), since outputs don't bubble. The first card gets
  `priority` (`$first`), as its poster is likely the page's LCP (D199).
- `ShowListSkeleton` (`src/app/shows/show-list-skeleton/`, `app-show-list-skeleton`, D113): the
  placeholder cards while a list loads – four (`numberOfItems`, made an array with
  `Array.from({ length })` for the `@for`, which needs something to iterate) in `.card-grid`,
  each a `.card` in the card's shape (2026-11-27): a poster at the edge as wide as the card's, a
  bar each where the title and the meta line go, as tall as the text and centred in its line, and
  a pill where the stepper goes, all in `--color-placeholder`: in the card's `.quiet-row`, so it
  spans the text column, or has the stepper's least width (`min-width`) on the wide card
  (2026-11-30, D163). It includes the
  card's layout – `@include card.layout` from `_show-card-sizes.scss` – and uses the card's
  classes (`show-card`, `show-thumbnail`, `show-info`, `show-heading`, `quiet-row`), so a placeholder has the
  card's shape and height at every width (D153). All `aria-hidden`, with no text of its own: the
  page says "Loading…" under its title. No inputs yet; Library will need a count only if it
  wants another number.
- `ShowCard` (`src/app/shows/show-card/`): an `<article>` framed by the global `.card`, in two
  columns (D148–D150). The layout is the `layout` mixin in `src/app/shows/_show-card-sizes.scss`,
  shared with the placeholder cards (D153); the component adds the type, the link, the hover and
  the meta line. The `<article>` is a flex row and a container (`container-type: inline-size`).
  The poster's place (`.show-thumbnail`, `aria-hidden`, `--color-placeholder`) fills the card's
  left edge, top to bottom, its left corners the card's radius less the border. Its width is 28% of
  the card, at least 5rem and at most a whole 2:3 poster at the card's height, under a ceiling of
  the card's width less the narrowest text column, the pill and its padding (`min()` with
  `100% - $info-min-width`, D164): 74px on a 288px card, 83 at 300, 105 at 380. A container query
  drops the poster when it would be narrower than 4rem (17.25rem), and another turns the
  text column into a row on a wide card (about 31rem, D151): the title and the meta line on the
  left and the stepper or the plain text on the right, all centred in the height. In the place
  the show's stored TMDB poster (D199): `NgOptimizedImage` in `fill` mode with
  `provideTmdbPosterLoader()` in the card's `providers`, `sizes="7rem"`, `alt=""` and
  `object-fit: cover`, in a place with `position: relative` and `overflow: hidden`. Its
  `priority` comes from the input of that name, kept as it was first (`posterPriority`, a
  `linkedSignal`), since `NgOptimizedImage` throws in development when it changes. Without a
  poster, or once its file fails to load – `(error)` stores the path in `failedPosterPath`, and
  `posterPath` leaves it out – the initials from `toInitials` (`show-initials.ts`) in an
  `.initials` span: muted, `--font-size-big`, regular, and `letter-spacing: 0.06em`, taken back
  after the last letter so they stay centred. The text column
  has the padding and is a flex column with the minimum height of a card with a two-line title
  (D149), 159px with the border (D162); the title and the meta line are in `.show-heading` at the
  top. On a card with a stepper, the stepper is in `.quiet-row` (D161), which takes the spare room
  and reaches up to the meta line and out to the card's right and bottom edges – negative margins
  matched by padding – and sits above the title's stretched link (`position: relative; z-index: 1`,
  `cursor: default`), so a tap that misses − or + does nothing. Finished and Dropped have no such
  row, and the column's `justify-content: space-between` keeps their plain text at the bottom. On
  the wide card the quiet row is the stepper's column, from the card's top to its bottom, and
  `.show-heading` takes the width. The sizes and both limits come from the same file (D152). So every card is
  as tall, and the host and the article have `height: 100%`, so a card also grows with its grid
  row. The title, 600 and up to two lines (`-webkit-line-clamp`), is an `<h2>` holding a
  `RouterLink` to `/shows/:id/edit` whose `::after` covers the card, so the whole card opens the
  editor except the quiet row on a card with a stepper (D51, D161) – the poster, the title and
  the meta line still do; a hovered link lightens the
  card on devices that hover, a focused one turns its border accent. Under it the meta line
  (D212, D217), one line high (`min-height: 1lh`): for a show with a TMDB id,
  `ShowCardServices` (`show-card-services.ts`) in `@defer (on viewport(details))` – the line
  itself the trigger – fetches the details through `TmdbApi.details` and shows `toServices` in
  the text colour, cut with an ellipsis on its host, or "Not streaming in Norway" muted; empty
  while it loads, when it fails and for a manual show. No date. At the bottom `EpisodeStepper` when `statusAllowsSteps`, and on Finished and
  Dropped the progress as plain text, as tall as the stepper: visible through `ProgressPipe` but `aria-hidden`, with "Ended at season 4, episode 10"
  or "Stopped at season 1, episode 4" as `.visually-hidden` text, or "Not started" alone with no
  progress (2026-11-27). Outputs `stepped` (an `EpisodeStep`); it never touches the store.
- `EpisodeStepper` (`src/app/shows/episode-stepper/`, D114, D148): − · progress · + in one pill
  with no border. The progress through `ProgressPipe` (`progress-pipe.ts`, `S02 E05` or "Not
  started", with `toProgress`, `toSeasonAndEpisode` and `toSpokenSeasonAndEpisode` – "season 2,
  episode 5", used by every label here and on the card – as plain functions), shown once: visible
  but `aria-hidden`, and "Last watched: season 2, episode 5" as `.visually-hidden` text (D35). The
  pill fills the width it is given (D163): the host has no width of its own, the card's quiet row
  stretches it across the text column, and the value (`flex-grow: 1`, centred) takes the room
  between − and +. The value is at least `$stepper-value-width` from `_show-card-sizes.scss`, so
  on the wide card, where the pill has its own width, it is 180px in every state and + stays put
  when "Not started" (small, muted) becomes "S01 E01"; a rare wider value grows it. Each button
  is `--touch-target` square with a medium icon, so the pill is `--touch-target` high and there is
  no invisible touch area (D148). Each has a full `aria-label` with the title and `aria-disabled`
  from `statusAllowsSteps` (+) or `canStepToPreviousEpisode` (−), and a click on a disabled one
  sends nothing, as `aria-disabled` doesn't stop it. The card's quiet row lifts it above the
  card's stretched link (D161). Outputs `stepped`: `'next'` or `'previous'`
  (`EpisodeStep`). It has no live region of its own: the answer comes through the store, and Home
  reads it out (D154).
- `ShowEditor` (`src/app/shows/show-editor/`): Signal Forms `form()` over a `ShowEditorFormModel`
  signal with `showFormModelSchema`, submitted through `[formRoot]`. `action` waits for the
  store's `add` or `update` with `await firstValueFrom(...)` – so `submitting()` lasts as long as
  the request, and a second submit is refused meanwhile (D107) – then goes to Home. The id is
  read once into a `const`, so `update` gets a `ShowId` without `as number`. Save says "Saving…"
  while `submitting()` is true – both labels in `.button-labels`, the other one
  `.button-label-hidden`, so the width holds – with `aria-disabled`, never `disabled` (D116). A
  failed save is caught around `add`/`update` only: it is logged, sets `saveHasFailed` and
  returns, so the page stays with the values kept, and `AlertError` with "Couldn't save your
  changes." shows below the buttons, scrolled into view with `scrollIntoView({ block: 'nearest'
  })` in `afterNextRender`. The element comes from `viewChild<AlertError,
  ElementRef<HTMLElement>>(AlertError, { read: ElementRef })`; `read: ElementRef<HTMLElement>`
  alone still types it `any`. The signal is cleared when the next try starts and in `onInvalid`
  (D117). `onInvalid` sets `hasTriedToSave`
  and, once the errors are rendered, focuses
  the first field in `errorSummary()` (D41). Fields: Title, Status ("Where I watch it" left in M3 step 8, D212), and
  a `<fieldset>`/`<legend>` "Last watched episode" (no "(optional)" since D224) with two
  `NumberStepper`s whose labels are secondary (D43, D46). The fieldset is a flex column – the
  `<legend>` stays outside its flex box, as fieldsets lay it out themselves, so it gets no `gap`.
  Season and Episode carry `#seasonField`/`#episodeField` and `errorsRenderedExternally`, and a
  `FormFieldErrors` for each under the steppers shows their errors full width (D83). The `showId`
  input gets the URL's text and makes it a `ShowId` with its `transform`, `toShowId` – `undefined`
  on the add route, where `numberAttribute` would give `NaN`. `storedShow` is a `computed` that
  reads `showId()` once into a `const` (TypeScript narrows variables, not the results of calls) and
  looks it up with
  `ShowStore.getShowById`, or is `null` in add mode. The model is a `linkedSignal` over it – the
  stored show mapped with `toShowEditorFormModel`, or the empty model when there is none (D48),
  with the `title` input as its title: Search's "Add manually" sends `?title=…`, and the router
  sets the input to `undefined` without one, so it falls back to `''` (D194).
  An unknown id never reaches the editor (the guard, D53), so the empty model is only add mode –
  and a show removed while the form is open. A save goes to Home with `Router.navigateByUrl('/')`
  once the server has answered (D49); "Cancel" next to Save is a `RouterLink` styled as a
  button (D52) – to `/` in edit mode, and in add mode back to the same search,
  `/search?q=` with the title from the address (D195). In edit mode, "Delete show"
  (`.button-danger-text`, `type="button"`, inside the form) opens `DeleteShowDialog` through a `viewChild` query; the dialog sits after the form in
  its own `@if (storedShow(); as show)`, and its `deleted` output takes the editor to Home with
  `Router` too.
- `DeleteShowDialog` (`src/app/shows/delete-show-dialog/`, `app-delete-show-dialog`, D59): a
  native `<dialog>` with the show as a required input and a public `open()` that calls
  `showModal()`. Title "Delete <title>?" (an `<h2>`, after the page's `<h1>`) and the text "This can't be undone.",
  linked as the dialog's name and description with `aria-labelledby`/`aria-describedby` and ids
  from `crypto.randomUUID()`. A close button (the `close` icon, `aria-label="Close"`) pulled into
  the corner, Cancel with `autofocus` and "Delete show" (`.button-delete`, `--color-danger-fill`).
  "Delete show" waits for `ShowStore.delete` with `await firstValueFrom(...)`, then closes the
  dialog and emits `deleted` (D118). Meanwhile its own `isDeleting` signal makes it say
  "Deleting…" (`.button-labels`, D116), refuses a second press in `deleteShow()` and gives all
  three buttons `aria-disabled`; Cancel and Close call `cancel()`, which refuses while deleting,
  and `[attr.closedby]` is `none`, so Escape does nothing – the private `close()` is the code's own
  and has no check. A failure is caught, logged and shown as `AlertError` "Couldn't delete the
  show." below the buttons, scrolled into view after it is rendered; the dialog stays open and
  "Delete show" is "Try again". `deleteHasFailed` is cleared when the next try starts and in
  `open()`. The buttons are centred in a row and stack full width
  below 22rem – a container query on the dialog, so the overflowing steppers' wider layout
  viewport once hid the switch. Global `dialog` styles in `_base.scss`: 26rem wide, 24px padding,
  surface, border, backdrop.
- `show-form-model.ts`: the form model (`null` for an empty number, `''` for no service), mapping
  both ways (`toShowEditorFormModel`, `toShowPostModel`) and the schema – a required title that
  is not only spaces, `min(1)` and an own `integer()` validator on season and episode, and "both or
  neither" as `required` with `when` on the missing field (D44).
- `FormFieldWrapper` (`app-form-field`, `src/app/shared/form-field/`): the label
  (`labelSecondary` sets the global `.label-secondary`; no `optional` since D224), the projected
  control, and the hint or the errors in the same place (D41) – the errors through
  `FormFieldErrors`; the page passes `showErrors`. With `errorsRenderedExternally` it leaves the
  errors to a `FormFieldErrors` the page places elsewhere (D83); the hint still shows only while no
  errors are visible, since the two share the description id. It finds the control with
  `contentChild(FormField)`. The `appFormFieldControl` directive on the control injects the wrapper
  and sets `id`, `aria-invalid` and `aria-describedby` (D45).
- `FormFieldErrors` (`app-form-field-errors`, `src/app/shared/form-field/form-field-errors/`,
  D83): the error messages, each with the `alert-circle` icon, of the `FormFieldWrapper` passed
  as its required `field` input – under the wrapper's description id, and only while the
  wrapper's `errorsVisible()`, so the wrapper still decides when and the control's
  `aria-describedby` finds them wherever they are. The wrapper passes itself with
  `[field]="this"`; a page passes one through a template reference variable. Its host has
  `display: contents`: the element stays in the DOM but makes no box, so an empty one takes no
  `gap` in a flex parent. It imports the wrapper with `import type`, since the wrapper imports it.
- `AlertError` (`app-alert-error`, `src/app/shared/alert-error/`, D117): an error about an action
  rather than a field. Its host is the box – `role="alert"` through `host`, a 1px
  `--color-danger` border, `--border-radius`, centred at `fit-content` with a 200px minimum and
  `margin-inline: auto` – with
  the `alert-circle` icon at `big` and the projected text in danger, centred on each other and
  `--spacing-1` apart. `<ng-content/>` sits in a column with `--spacing-half` between the lines,
  so a page projects one `<p>` per message and no wrapper of its own (D126). One optional input, `dismissible` (`booleanAttribute`), adds a close button – the
  `close` icon, `aria-label="Dismiss"`, the global `.button-close` – that emits `dismissed`, and
  the page decides what that means (D121). The page decides when it shows and where, and the space above it – a
  `margin: 0 auto` on the host overrode `.spacing-top-1`, since `:host` weighs as much as a class
  and the component's styles come after `styles.css` (D118). Used by the editor, the delete
  dialog, `ShowListMessages` on Home and Library (floating, D121, D126, D157), the login page
  (D129) and the account page (D139).
- `AlertFloating` (`[appAlertFloating]`, `src/app/shared/alert-floating/`, D127): an attribute
  directive that floats an alert. It gives its element the global `.alert-floating` through
  `host` and calls `trackHeight('--alert-floating-height')` in its constructor.
  `.alert-floating` in `_base.scss` sits `--spacing-1` above `--bottom-nav-height`, so above the
  bottom navigation on a phone. `html:has(.alert-floating)` reads the alert's height for
  `main`'s `padding-bottom` – the height plus `--spacing-1` twice, the gap below the alert and as
  much above it – and for `scroll-padding-bottom`, that plus the bottom navigation's height.
  Without the alert, `html`'s `scroll-padding-bottom` is the bottom navigation's height plus
  `--spacing-half` for the focus ring, so a focused control is never hidden behind the bar (WCAG
  2.4.11).
- `trackHeight(name)` (`src/app/shared/track-height.ts`): puts the host element's border-box
  height on `<html>` as the CSS variable `name`, through a `ResizeObserver`, and on destroy
  disconnects and removes it. It calls `inject()`, so it runs in a constructor or a field
  initializer. Used by `AlertFloating` and `BottomNav`; jsdom has no `ResizeObserver`, so specs
  that render either stub it.
- `NumberStepper` (`app-number-stepper`, `src/app/shared/number-stepper/`), as decided in D43: a
  `FormValueControl<number | null>` with − · a text input with `role="spinbutton"` · +, text ↔
  number through `transformedValue`, the minimum from the schema, Arrow Up/Down 1, Page Up/Down 5,
  Home to the minimum, buttons out of the Tab ring with `aria-disabled`, `focus()` for Signal
  Forms and `touch` on blur. A polite live region reads "Season 3" / "Season empty" after a button
  press – the label comes from the wrapper through DI – and any key clears it, so the next press is
  read out even with the same text. Styled with the host as the field: border, background and the
  focus ring (`:host(:has(input:focus-visible))`) and the error border
  (`:host(:has(input[aria-invalid='true']))`) are on the host; the input (`flex: 1`, `width: 100%`,
  `min-width: 0`, centred) and the `--touch-target` buttons (48px, so the box is 50px, D162) have
  none, and a button with `aria-disabled` is
  muted. The editor lets Season and Episode share the width (`flex: 1; min-width: 0`) and gives
  the fieldset `min-inline-size: 0`.
- `Header` (`src/app/layout/header/header.ts`, inline template and styles): `<header class="container">`
  with a `RouterLink` to `/` holding the logo (the `logo` icon at size `logo`, accent via
  `color`, M2 E2) and the app name (not an
  `<h1>` – pages own their heading), then `<nav aria-label="Main">` with Watching (`/`, with
  `routerLinkActiveOptions` `exact`, or it is current on every page) and Library (`/library`,
  current on all three tabs), and on the right, in a flex row that takes the room the brand
  and the links leave, at least `--spacing-2` from them, with `--spacing-1` between,
  `SearchField` – from `$breakpoint-wide` only, hidden below it, where the search page has its
  own field and the bottom navigation leads there (D204); 2.5rem high through
  `--search-field-height`, and 30rem wide, shrinking where there is less room – and the account
  link to `/account` (D140): the `account` icon only, `aria-label="Account"`, `aria-current="page"` on the account
  page through `routerLinkActive` with `ariaCurrentWhenActive` and no class, at least
  `--touch-target` both ways, moved into the container's padding but 4px short of the edge, so
  the focus ring isn't cut off. The `<nav>` is `display: none` below `$breakpoint-wide`, which
  hides it from screen readers too – the bottom navigation is the phone's Main navigation – and
  the space after the brand is on the `<nav>`, so it goes with it and the phone's header stays
  on one line at 390px. The main links are muted, 600, `--color-text` when current or hovered
  (`@media (hover: hover)`). The current page – a main link, or the account icon on its page –
  has a 3px accent bar on the header's bottom line, an `::after` moved down by
  `--header-padding-block` (a variable on `.app-header`, `--spacing-half`, so the header is
  64px) plus the 1px border: the cue besides the colour (WCAG 1.4.1). The main links' bar has
  `view-transition-name: main-nav-current` when motion is allowed, so the router's view
  transitions slide it from Watching to Library and back; the account icon's has none and fades
  with the page, as the way across the header was too long. The account icon gets
  `--color-text-soft` on hover and while pressed, but no hover on its own page: the hover is lost
  during the page change and came back after it, so it blinked. The
  links after the brand are in one `@if` on `linksVisible`, from `navigationVisible()`. The
  full-width bottom line is a border on `:host` in `--color-divider`.
- `navigationVisible()` (`src/app/layout/navigation-visible.ts`, D140, D167): a function that
  calls `inject(Router)`, so it is called in a field initializer – `Header.linksVisible` and
  `App.navigationVisible`. A `toSignal` on `router.events`, filtered to `NavigationEnd`, that
  walks `router.routerState.snapshot.root` down its `firstChild`s to the page shown and is `true`
  unless its `data['hideNavigation']` is `true` – the header and `App` sit outside
  `<router-outlet>`, where `ActivatedRoute` is the root. `initialValue: false` hides the
  navigation until the first page is shown, while the guards wait for the login check, so it
  never flashes before the login page.
- `BottomNav` (`src/app/layout/bottom-nav/bottom-nav.ts`, `app-bottom-nav`, D98, D167, D168):
  the phone's main navigation, after `main` in `App`, which removes it on the login page.
  `<nav aria-label="Main">` – the same name as the header's, as only one of them shows at any
  width – with Watching (`/`, `tv`, `exact`) and Library (`/library`, `library`), router links
  with `routerLinkActive` and `ariaCurrentWhenActive="page"`, each the icon over a visible
  label, and Search (`/search`, `search`), a link since M3 step 2 (D168). No item is current on
  the add, edit, account and not-found pages. The `:host` is the bar: `position: sticky; bottom: 0` as the last child of
  `App`'s flex column, so it stays in the flow and the page ends above it, `z-index: 2` over the
  card's buttons, `--color-surface` with a `--color-divider` top line,
  `env(safe-area-inset-bottom)` under it (0 today, as `index.html` has no `viewport-fit=cover`),
  and `display: none` from `$breakpoint-wide`, where the header has the links. The items share
  the width in a grid, `grid-auto-flow: column` with `1fr` columns; the padding is on the links,
  so the whole bar is touch area, and each is at least `--touch-target` high, muted, 600,
  `--font-size-small`, with the icon in a 2rem-high box. Hover (`@media (hover: hover)`) gives
  `--color-text`. The current item is accent, with a 3px accent bar, 4rem wide, on the bar's top
  line – an `::after`, the cue besides the colour (WCAG 1.4.1), as the header's on its bottom
  line – that slides between the items with `view-transition-name: bottom-nav-current` when
  motion is allowed. Its constructor calls `trackHeight('--bottom-nav-height')`, which is 0 from
  48rem.
- `Account` (`src/app/account/account.ts`, `app-account`, D138, D139): the account page, in
  `.container-inner-centered` (D130). A `PageHeader` with "Account", then a `<section>` with
  "Logged in as" as an `<h2>` and the email from `email`, a `computed` that reads `authState()`
  into a `const` (TypeScript narrows the variable, not a second call) and is the user's email
  for `'loggedIn'`, `null` otherwise. When the check failed (`authCheckHasFailed`, its own
  `computed` on `'failed'`) the email's place says "Couldn't check who is logged in. Reload the
  page to try again." – checked on `'failed'` itself, not on a missing email, since the state is
  `'loggedOut'` for a moment after a logout, before the login page. "Log out" (`.button-secondary`)
  calls `logout()`: its own `isLoggingOut` refuses a second press – no Signal Forms here – and
  says "Logging out…" with `aria-disabled` (`.button-labels`, D116); `await
  firstValueFrom(AuthStore.logout())` in a `try`/`catch` around the request only. The `catch`
  logs, frees the button, sets `logoutHasFailed` – cleared when the next try starts – and
  scrolls the `AlertError` "Couldn't log out." below the section
  into view after it is rendered, as the login page does; after a yes,
  `Router.navigateByUrl('/login', { replaceUrl: true })`, after the `try`, with no `returnUrl`.
  It doesn't know `ShowStore`, which forgets the list itself (D136). No About yet: it comes
  whole in M3, with TMDB.
- `SvgIcon` (`src/app/shared/svg-icon/svg-icon.ts`, selector `app-svg-icon`) is done: `name` input
  (`IconName` union) rendered by a `@switch` with `@default never` (D25), `size` input
  (`small | medium | big`) mapped to `--icon-size-*` tokens via a host class (D23, D27), plus
  `logo` for the header's logo on `--logo-size` (28px), one stroke width 2.2 (D24),
  `aria-hidden="true"` on the host.
- The installable app (M2 E2, D144): `public/manifest.webmanifest`, written by hand – `id`,
  `start_url` and `scope` `/`, `display: standalone`, both colours `--color-background`, and the
  icons in `public/icons/`: a rounded one for `any` and a square one for `maskable`, at 192 and
  512 px. `index.html` links it with a matching `theme-color`, the favicon (`favicon.svg`, with
  `favicon.ico` as fallback, `sizes="32x32"` so Chrome prefers the SVG) and
  `apple-touch-icon.png` (180 px). The SVG sources are in `docs/design/app-icon/`;
  `node docs/design/app-icon/export.mjs` draws the PNGs and the ICO with Chrome in the tokens'
  colours, run by hand after a change, and the PNGs are committed. The API serves
  `.webmanifest` as `application/manifest+json`. No service worker (Later).
- Data model in `src/app/shows/`, one file per concept: `show-status.ts` (an `as const` list of
  `{ id, label }` plus the id union derived with `(typeof X)[number]['id']`, D31; its sibling
  `streaming-service.ts` went in M3 step 8, D212) and `tracked-show.ts` (`TrackedShow` +
  `EpisodeRef`, `readonly` fields, an optional `lastWatched`, ISO-string timestamps – D29, D30). `TrackedShow` is the show as the API sends
  it, with a number id (D67) and the alias `ShowId`; `ShowPostModel` is the fields the user decides,
  what `POST` and `PUT` take (D108). Beside them the step rules as pure functions –
  `getNextEpisodeRef`, `statusAllowsSteps`, `canStepToPreviousEpisode` – and the step types,
  `EpisodeStep` and `EpisodeStepRequest` (D147). No runtime state.
- `ShowStore` (`src/app/shows/show-store.ts`, D77, D107), the only thing components talk to: a
  private writable signal holding the list, exposed read-only as `shows` (D32), an `initialLoad` –
  `'loading' | 'failed' | 'succeeded'` (`InitialLoadState`), about the first load only, which
  never leaves `'succeeded'` until a logout (D136) – kept as `AuthStore` keeps its state (D134): a private
  `BehaviorSubject`, `initialLoadSubject`, with `initialLoad$` from `asObservable()` for the
  guard (D110, D124) and `initialLoad` from `toSignal(..., { requireSync: true })`, set with
  `next()` – `refreshHasFailed` for a
  fetch again that failed, and a `watching` computed that filters by status and sorts on
  `updatedAt` descending with `Date.parse`, since the server's timestamps have up to six decimals
  and none on a whole second. `showsByStatus` is a `computed` typed `Record<LibraryStatus,
  TrackedShow[]>` with Library's three lists, sorted the same way (D155) by the private
  `sortShows`, which copies before it sorts; `sortedShows` is the whole list sorted so, for
  Search (D193). Every fetch goes through a private `Subject`, `loadRequests`, which
  the constructor subscribes to once, through `switchMap` and `takeUntilDestroyed()`, so a new
  fetch cancels the one on its way (D123). It carries a `LoadRequest`, `'fetch' | 'stop'` (a type
  in the file, not exported): `'fetch'` goes to `ShowApi.getShows()`, `'stop'` to `EMPTY`, which
  only cancels (D137). `load()` returns at once while `AuthStore` is `'loggedOut'`, sets
  `'loading'` unless the first load has succeeded, notes that a fetch runs (`isFetching`) and
  sends `'fetch'`; the answer replaces the list, sets `'succeeded'` and clears `refreshHasFailed`.
  A failure is caught with `catchError` on the request inside `switchMap`, logged and replaced by
  `EMPTY`: before the first success it sets `'failed'`, after it `refreshHasFailed`, which
  `clearRefreshFailed()` also clears (D124). The store calls `load()` on `visibilitychange` when
  `visibilityState` is `'visible'` – `fromEvent` on `inject(DOCUMENT)`, `filter` and
  `takeUntilDestroyed()` (D69, D123) – and follows the login (D136): last in the constructor –
  after `loadRequests`, a plain `Subject` that would drop a `next()` sent before anyone listens –
  it subscribes to `AuthStore.authState$`, which hands over the current state at once, so this
  is also the first load. A `switch` on `status` calls `load()` for `'loggedIn'` and `'failed'`
  (the guard lets a failed check through, and Home shows the list's own error), does nothing for
  `'checking'`, and for `'loggedOut'` calls the private `reset()`: the list empty, `initialLoad`
  back to `'loading'`, `refreshHasFailed`, `failedEpisodeStep` and `lastSteppedShow` cleared, `'stop'` sent and
  `isFetching` off. A `401` on the list's fetch goes through the interceptor's
  `markAsLoggedOut()` first, so the reset cancels that very fetch and its `catchError` never
  runs; a step's `401` is not on that stream, so its failure is set after the reset and
  shown after the new login (D137). Once a write's answer is in the list – add,
  save, delete or a step – `restartFetchIfRunning()` calls `load()` if a fetch is on its
  way, since it may have read the shows before the write was saved (D125). `add`, `update` and `delete` return the request as an Observable with `tap` putting the
  server's answer in the list – the new show, the saved one in place of the old (the private
  `replaceShow`), or the list without the deleted one – so the caller subscribes, and the list
  changes only after the server's yes. `delete` counts a `404` as deleted: a `catchError` before
  the `tap` continues with `of(undefined)`, and other errors go on with `throwError` (D119).
  `update` takes all of `ShowPostModel` (D69).
  `stepEpisode(request)` – an `EpisodeStepRequest`, the show's id and its `step` – clears the
  failure and puts the request in a private `Subject`, `episodeStepQueue`. The constructor
  subscribes to it once, through `concatMap` – which picks `ShowApi.stepToNextEpisode` or
  `stepToPreviousEpisode` by `step` – and `takeUntilDestroyed()`, so one command is sent at a
  time, + and − in the order of the taps, and the server's answer goes into the list with
  `replaceShow` (D120, D146). A failure is caught with `catchError` on the request inside
  `concatMap`, logged, recorded in `failedEpisodeStep` (the request, so the alert can say which
  way, or `null`; read-only outside) and replaced by `EMPTY`, so the queue goes on; it is never
  retried. The next tap and `clearFailedEpisodeStep()` set it back to `null` (D121). The answer
  is also kept in `lastSteppedShow`, read-only outside, for Home's live region; the next tap and a
  logout set it back to `null`, and a fetch never touches it (D154). The server
  applies D34 and D146, and the store doesn't check the rules – the stepper disables what can't
  be used. `getShowById(id)` returns the show or `null`
  (D56) and `showExists(id)` builds on it – the guard and the editor both look shows up through
  them. `getShowByTmdbId(tmdbId)` finds a show in your list by TMDB's id, for `tmdbShowGuard`.
- `ShowApi` (`src/app/shows/show-api.ts`, D77): `HttpClient` – provided in `app.config.ts` by
  `provideHttpClient(withInterceptors([unauthorizedInterceptor]))` since C2's step 4 (D135) – with one method per endpoint, each
  returning the request's Observable and holding no state: `getShows`, `addShow`, `updateShow`,
  `deleteShow`, `stepToNextEpisode` and `stepToPreviousEpisode` (each a `POST` without a body). The URLs are relative
  (`/api/shows`), the same locally and in production. The answers are typed with the hand-written
  `TrackedShow` and not checked at runtime (D109).
- `TmdbApi` (`src/app/tmdb/tmdb-api.ts`, `@Service()`, D181): the API's TMDB endpoints as
  `httpResource`s, as a page reads them rather than writes – `search(query)` on
  `/api/tmdb/shows?query=…`, which sends nothing while the query is empty, and
  `details(tmdbId)` on `/api/tmdb/shows/{tmdbId}`, which sends nothing without an id (a show
  added by hand). The answers are typed by hand, as `ShowApi`'s
  are: `TmdbShow` (`tmdb-show.ts`), and `TmdbShowDetails` with TMDB's six statuses as
  `TmdbShowStatus`, its seven types as `TmdbShowType`, the seasons as `TmdbSeason`, the last and
  next episode to air as `TmdbEpisode` (an `EpisodeRef` with its date) and the services as
  `TmdbStreamingService` (`tmdb-show-details.ts`). What the API leaves out as `null` is optional.
- `tmdb-poster-loader.ts` (`src/app/tmdb/`, D185): `tmdbPosterLoader`, an `NgOptimizedImage`
  loader that asks for the smallest of TMDB's poster widths that is wide enough – `w185`
  without a width, never more than `w780` – and `provideTmdbPosterLoader()`, which gives a
  component the loader and those widths as `IMAGE_CONFIG`'s breakpoints. `index.html` has a
  preconnect to `image.tmdb.org`.
- `tmdb-show-format.ts` (`src/app/tmdb/`, D188): a result's details as text, each taking the
  details or nothing before they come – `toYears` ("2019", "2019–2022", "2020–" for a running
  show, which is `Returning Series` or `In Production` only, so a status TMDB adds shows as
  ended), `toSeasons` ("3 seasons", nothing for none) and `toServices` (the names in the API's
  order, "(free)" after a free one or one with ads, and "Not streaming in Norway" for none).
  For the show page (step 10b), each taking the details: `toNextEpisode(details, today)` (the
  episode, or nothing once its date has passed; `today` as `yyyy-MM-dd`), `toScore` ("TMDB 8.4"
  and "1 234 votes", a space between thousands, nothing under 50 votes) and `toServiceItems` (each service's name with
  "Free" or "With ads", nothing after a subscription).
- `episodes-left.ts` (`src/app/shows/`, D218, D219, D226): `toEpisodesLeft(details, lastWatched)`,
  the episodes left in the season you're on, aired or not – season 1 before you start, the next
  season after a season's last episode (`seasonOfNextEpisodeToWatch`) – as
  `{ kind: 'episodes-left', text }` ("3 episodes left in season 2"), or `{ kind: 'caught-up' }`
  once every aired episode is watched. Aired episodes come from `lastEpisodeToAir`, as a season's
  `episodeCount` includes those not aired; a season's count lower than its last aired episode
  gives way to it.
- `AuthApi` (`src/app/auth/auth-api.ts`, C2) is `ShowApi`'s kind for login: `getUser`
  (`GET /api/auth/user`), `login` (`POST /api/auth/login` with a `LoginPostModel`) and `logout`
  (`POST /api/auth/logout`), no state. The types carry the server's names (D128): `UserModel`
  (`{ email }`, `user-model.ts`) and `LoginPostModel` (`{ email, password }`,
  `login-post-model.ts`). `AuthStore` (`src/app/auth/auth-store.ts`, D128) holds an `AuthState`,
  a discriminated union on `status` – `'checking'`, `'loggedIn'` with the `user`, `'loggedOut'`
  and `'failed'` – in a private `BehaviorSubject`, `authStateSubject` (D134). `authState$` is it
  through `asObservable()`, for the guards, and `authState` the same as a signal from
  `toSignal(authState$, { requireSync: true })` – `requireSync` since a `BehaviorSubject` always
  has a value, so the type has no `undefined`. Both change the moment `next()` is called; the
  store's comment says why. The constructor asks
  `getUser()` once: `map` makes the user `'loggedIn'`, `catchError` makes a `401` `'loggedOut'`
  and any other error, logged, `'failed'`, each with `of(...)`, and `subscribe` sets the state
  in one place. `login` and `logout` return the request with `tap` setting the state after the
  server's yes, as `add` and `delete` do; a failed login reaches the caller and leaves the state
  as it was, and `logout` counts a `401` as logged out (`of(undefined)` in a `catchError` before
  the `tap`). `markAsLoggedOut()` sets `'loggedOut'` without a request, for the interceptor: the
  server has already ended the login (D135). `isUnauthorized` is a function in the file, outside
  the class, exported since the login page and the interceptor need the same check. The login
  page, both guards, the interceptor, `ShowStore` (D136) and the account page (D138) use the
  store. `AuthStore` knows nothing of `ShowStore`.
- `loggedInGuard` (`src/app/auth/logged-in-guard.ts`, a `CanActivateChildFn`, D132) sits on the
  parent route of every page but `/login`. It returns `AuthStore.authState$` with `filter`
  skipping `'checking'` and `map` making the answer, as `showExistsGuard` does: a `UrlTree` to
  `/login` with `returnUrl` set to `state.url` – the whole URL asked for, query included – for
  `'loggedOut'`, and `true` for `'loggedIn'` and `'failed'`, where the page shows its own error.
  A plain `UrlTree`, since the address bar should show the login page's URL. The first argument,
  the child route, is unused (`_childRoute`). The router runs the parent's guards before the
  child's and stops at the first answer that isn't `true`, so `showExistsGuard` never runs for a
  logged-out user and `ShowStore` is not created. `loggedOutGuard`
  (`src/app/auth/logged-out-guard.ts`, a `CanActivateFn`, D133) is its mirror on `login`: it
  waits the same way and sends a logged-in user to `/` with `router.parseUrl('/')`; logged out
  and `'failed'` get the form.
- `Login` (`src/app/auth/login.ts`, `app-login`, D129): the login page. A `PageHeader` with
  "Log in" and Signal Forms `form()` over a `LoginPostModel` signal – the API's type, since the
  form has the same fields – with `loginPostModelSchema` from `login-post-model.ts`: Email
  required and an email address (`email()`), Password required and nothing more. Email is
  `type="email"` with `autocomplete="username"`, Password `type="password"` with
  `autocomplete="current-password"`, in a `<form>` submitted through `[formRoot]`, so password
  managers fill and save them. `action` waits for `AuthStore.login` with `await
  firstValueFrom(...)` in a `try`/`catch` around the request only; the `catch` sets `loginError`,
  a `LoginError` (`'wrongCredentials' | 'failed' | null`): `'wrongCredentials'` for a `401`
  (`isUnauthorized`), `'failed'` for anything else. It logs the error – an `HttpErrorResponse`
  holds no request body, so no password – scrolls the alert into view after it is rendered, as
  the editor does, and returns, so the page stays with both values kept. After a yes,
  `Router.navigateByUrl(this.returnUrl() ?? '/', { replaceUrl: true })`, so the login page leaves
  the browser's history and Back goes to the page before it (D133): `returnUrl` is an `input()` that
  `withComponentInputBinding()` fills from the query parameter. One `AlertError` below the form
  shows "Wrong email or password." or "Couldn't log in." "Log in"
  says "Logging in…" with `aria-disabled` while `submitting()` is true (D116). `loginError` is
  cleared when the next try starts and in `onInvalid`. Both set `hasTriedToLogin`, the fields'
  `showErrors`, and `onInvalid` focuses the first field in `errorSummary()` once the errors are
  rendered (D41). The page and the editor share the global `.container-inner-centered` (D130).
- `unauthorizedInterceptor` (`src/app/auth/unauthorized-interceptor.ts`, an `HttpInterceptorFn`,
  D135) is the app's one interceptor, registered in `app.config.ts`. Requests to `/api/auth/`
  go straight to `next(req)` – checked first, before `inject(AuthStore)`, since the store's own
  check runs through here while the store is being created (NG0200). On every other request,
  `catchError` on `next(req)`: a `401` while the state isn't already `'loggedOut'` calls
  `AuthStore.markAsLoggedOut()` and then `router.navigate(['/login'], { queryParams: { returnUrl:
  router.url } })`, not awaited (`void`); every error, the `401` too, goes on to the caller with
  `throwError`, so each caller's own handling still runs. A later `401` – on the login page, say –
  leaves the first `returnUrl` alone.
- Tests: 285, in `app.spec.ts` (focus moves to the new page's heading after a navigation, but not
  on the first one, and on the search page to the field that is shown – the page's on a phone,
  the header's on a wide screen, where other pages still get the heading; jsdom has neither
  `checkVisibility` nor media queries, so the spec adds both by hand; after a tab switch to the new page's
  current tab, and to the heading on Back to a tab a switch opened, which catches `state` in place of `info` (D166) – the router answers
  Back in a `setTimeout`, and `setUpLocationChangeListener()` stands in for the app's start;
  stand-in pages instead of the real ones, the Library one with the real `StatusTabs`),
  `status-tabs.spec.ts` (each status's count, following the store; none while the list loads or
  after a failed load), `app.routes.spec.ts` (unknown URLs
  and an unknown show id – `/shows/99`, `/shows/tmdb`, `/shows/99/edit` – show the not-found
  page and keep the URL in the address bar –
  `Location.path()`, since with `browserUrl` it differs from `router.url` – and the real pages
  still open, `/shows/12` and `/shows/tmdb/1399` among them, which catches a `**` that has moved
  up the list), `tmdb-show-guard.spec.ts` (stand-in pages, one per address, and
  `provideLocationMocks()`: a show in your list goes on to `/shows/12`, and Back from there goes
  to the page the link came from, which a `replaceUrl` in the guard would have replaced; a show
  not in your list opens the TMDB page; `95396abc` and `1.5` get the not-found page with the URL
  kept; before the first load, no page until the list arrives, and Home with the URL kept when it
  fails), `show-exists-guard.spec.ts`
  (stand-in pages; with the list loaded: a known show opens, an unknown id gets the not-found
  page with its URL in the address bar, and so do an id that isn't a number – `abc`, `12abc` –
  and a show deleted after the app started, and `verify()` fails on a second `GET`; the page opens
  at once while the list is fetched again, and after a fetch again failed; before the
  first load has answered: no page until the list arrives, then the show or the not-found page,
  and Home with the edit URL kept after a failed load; after a logout and a new login it waits
  for the new list – which also catches the lag D134 removed), `show-store.spec.ts` (loading and the
  error; trying again after a failed first load; a fetch again keeps the list and `'succeeded'`,
  a failed one sets `refreshHasFailed`, which the next fetch and `clearRefreshFailed()` clear; a
  new fetch cancels the one on its way (`cancelled`); `visibilitychange` fetches when visible and
  not when hidden – `visibilityState` stubbed with `vi.spyOn(document, 'visibilityState', 'get')`;
  an add, a save, a delete and a next episode answered during a fetch start it again, and nothing
  more is fetched after a failed one; `add` sends nothing until the caller subscribes, and the list takes the server's answer
  only after a yes; `update` and next episode put the server's version in place; `delete` removes
  only that show and keeps it on a failure, and a `404` counts as deleted; next episode sends
  quick taps one at a time in order, never sends a failed one again and still sends the taps after
  it, records the failed show and forgets it on the next tap or when cleared, and sends one command
  per tap after a reload; after a logout the list and its failures are gone and `initialLoad`
  is `'loading'`, a fetch on its way is cancelled, and nothing is fetched when the app comes
  back – the fetch after the next login is the guard's test (D141); `watching` filters
  and compares times, not text – the store's specs also check each request's method, URL and
  body, so `ShowApi` and `AuthApi` have none of their own, D131),
  `auth-store.spec.ts` (checking until the server answers, then logged in with its user; a `401`
  is logged out, not failed; a `500` is failed; login sends nothing until the
  caller subscribes, is logged in only after the server's yes and passes a `401` on, logged out
  still; logout is logged out only after the server's answer, counts a `401` as logged out, and
  stays logged in and passes the error on when it fails), `login.spec.ts` (on the app's real
  routes: the email and password go to `POST /api/auth/login`, and Home comes only after the
  server's yes, or the `returnUrl` from the query – which also catches a guard that reads an old
  state right after the login (D134); a `401` keeps the page and both values and
  says "Wrong email or password." in view, a `500` gives the other message; the message goes
  when the next try starts and when it stops at an invalid field; an empty form sends nothing,
  shows both errors and focuses Email, and so does an email that isn't one),
  `logged-in-guard.spec.ts` (on the app's real routes, with nothing created before the first
  navigation: `/`, `/shows/add`, `/shows/12/edit`, `/account` and `/unknown` show no page until the check has
  answered, then send a logged-out user to the login page with the URL as `returnUrl` and never
  ask for the list – which catches a page outside the parent route, `**` among them, and a guard
  on each route, where the edit route's two guards run together; a failed check opens the page),
  `logged-out-guard.spec.ts` (a logged-in user who opens `/login` gets Home once the check has
  answered, and a failed check shows the form; the login spec opens it logged out),
  `account.spec.ts` (on the app's real routes: "Log out" sends `POST /api/auth/logout`, and the
  login page with no `returnUrl` comes only after the server's answer, logged out; the moment
  between the two doesn't say the check failed; a failed check says so in the email's place; a
  failed logout keeps the page and shows its alert in view, and the next try can be sent, without
  the alert meanwhile), `header.spec.ts` (on the app's real routes, with no `<router-outlet>`:
  only the brand on the login page, also while the check is on its way; the links on the account
  page, and gone again on the way to the login page),
  `unauthorized-interceptor.spec.ts` (on the app's real routes, logged in on `/shows/add`: a
  `401` gives `'loggedOut'` and the login page with the page as `returnUrl`, and reaches the
  caller; a `500` reaches the caller and leaves the state and the page; once logged out, a later
  `401` keeps the login page's `returnUrl`; with `inject(AuthStore)` above the check for
  `/api/auth/` the setup's `GET /api/auth/user` is never sent, so every test fails then),
  `tracked-show.spec.ts` (next episode), `episodes-left.spec.ts` (season 1 before you start, the
  next season after a season's last episode, "1 episode", the episodes not aired yet counted,
  caught up at the last aired episode and when ahead of TMDB, the aired ones when the season's
  count is lower, caught up in a season not aired yet), `show-card.spec.ts` (button
  label, no button for Finished/Dropped, screen-reader text, the initials when the poster fails to
  load, and no error when the card becomes the first), `show-initials.spec.ts` (two words at most,
  one letter for one word, upper case, apostrophes inside a word, signs between words, letters
  beyond English, digits, nothing for only signs), `home.spec.ts` (a card stays in place after a tap – also when the list
  arrives after the page opened, and after a refetch – new shows first, empty state, the add link
  projected into it; the list stays on screen during a refetch; "Loading…" in the count's place
  and no empty state while loading; a failed load gives an alert with "Try again", which sends a new `GET`, and focus moves
  to the `<h1>`; a failed next episode names the show in an alert, leaves the title out once the
  show is gone, and "Dismiss" removes it and moves focus to the `<h1>` without scrolling; a failed
  fetch again keeps the list and says so in the alert; both failures go in one alert, and
  "Dismiss" removes both; the alert is measured; the count leaves out shows not being watched,
  and there is none after a failed load), `alert-floating.spec.ts` (the alert's height on
  `<html>`, following it, and gone with the observer stopped when the alert goes – a stand-in
  `ResizeObserver`, which jsdom lacks and Home's spec stubs too),
  `show-form-model.spec.ts` (mapping both ways, round trip, the schema's own rules incl. D44),
  `form-field.spec.ts` (label link, when errors show, hint/error swap, ids per field),
  `form-field-errors.spec.ts` (nothing until the errors show, errors outside the field still
  describe the control, the hint hidden meanwhile) and
  `number-stepper.spec.ts` (steps by button and key, keys it lets through, typing and parse
  errors, ARIA state, announcements, label through the wrapper, focus) and `show-editor.spec.ts`
  (edit mode loads the show by the number in the URL, empty form in add mode but for the title
  from the address, follows a new id
  when the router reuses the page, `PUT` with every field and `POST` with the new one, Home only
  once the server has answered; a failed save keeps the page and the values and shows the alert
  in view, Save sends the same values again without the alert meanwhile, and the alert goes when
  the next try stops at an invalid field; Home after deleting in the dialog, a season/episode error once
  under the steppers with focus on the missing field – on the app's real routes
  through `RouterTestingHarness`), `delete-show-dialog.spec.ts` ("Delete show" deletes through
  the API, and closes and emits `deleted` only after the server's `204`; Cancel and Close close
  without either; named and described through its ids; while the server deletes: no second
  `DELETE` on a press, and Cancel and Close do nothing, with
  `closedby="none"` for Escape; a failed delete keeps the dialog open and the show in the list,
  emits nothing, shows the alert in view and frees the buttons, the next try clears the alert and
  deletes, and opening again shows no alert), and Search's: `search-field.spec.ts` (the query
  from the address, and what is typed there after 300 ms; Back leaves the search in one step;
  clearing empties the field and the address at once, and a query still waiting stays cleared,
  as it is when the page is left; and with the field outside the pages, as in the header: Back
  returns to the page the search was typed on, a query still waiting is dropped when another
  page opens, and the same query searches again once Search was left), `search.spec.ts` (the
  query trimmed, and nothing sent for spaces; the status in the page before typing,
  "Searching…" and then the count, or that nothing matches; your shows counted, latest changed
  first, shown while TMDB searches and when it fails; searching until your list has come; "Try
  again" searches again, says it is searching rather than failed and moves focus to the
  heading; "Got it" moves focus to the field that is shown, the header's on a wide screen),
  `match-shows.spec.ts` (any case; the start
  of a later word but not inside one; letters beyond a–z, with "å" apart from "a"; "the" as a
  word; nothing for a query of only signs; titles starting with the query first),
  `search-result-own-show.spec.ts` (what is read out for each status, with and without an
  episode), `tmdb-poster-loader.spec.ts` (a width TMDB has, the next one up, never above `w780`,
  `w185` without one) and `tmdb-show-format.spec.ts` (the first year before the details come, a
  range closed once ended or cancelled and open while running, one year when it ended the same
  year; the seasons; the services in the API's order with "(free)", and "Not streaming in Norway"
  for none; the next episode on its day and without a date, not the day after; the score from
  50 votes, with one decimal and a space between thousands; the services' notes). The specs with HTTP use
  `provideHttpClientTesting` and `HttpTestingController`, answer the store's first load before
  the page opens – and, on the app's real routes, `GET /api/auth/user` too, since every page
  waits for it – and end with `verify()` in a `try`/`finally` around
  `TestBed.resetTestingModule()` – a failing `verify()` otherwise skips Angular's reset, and every
  later test fails with "already instantiated". The interceptor's spec puts
  `provideHttpClient(withInterceptors([...]))` before `provideHttpClientTesting()`, which
  replaces the backend; the other specs leave the interceptor out, since none answers a `401`
  outside `/api/auth/` and the login page's user is already logged out (D135). jsdom has no `showModal()` or `close()`, so both dialog specs give
  `HTMLDialogElement.prototype` stand-ins that set and remove `open`; nor `scrollIntoView()`,
  which they and the login spec give `Element.prototype` as a no-op to spy on. The login spec
  waits for the navigation after a yes with one macrotask and then `whenStable()`: until the
  form's submit has gone on to `navigateByUrl`, nothing is pending, and the first time a page
  opens its code is loaded first. A failed save is
  rendered after one macrotask, once `submit()` has set `submitting()` back, and so is a failed
  delete, once `deleteShow()` has run its `catch` and `finally`. jsdom can't press Escape, so the
  dialog spec checks `closedby` instead. Component tests use a test host with a real `form()`. The CLI's `should create the app` smoke test was deleted once
  these existed (D17).
- Zoneless (no zone.js), standalone components, SCSS, Prettier, Vitest + jsdom. Strict TypeScript
  (`"strict": true`) and strict template type checking (`"strictTemplates": true`) in
  `tsconfig.json` – both were missing from the start and turned on 2026-11-09; the code already
  passed them.
- ESLint via angular-eslint 22 (`npm run lint`): flat config in `eslint.config.mjs` (ES module),
  generated defaults – ESLint/typescript-eslint recommended + stylistic, Angular TS rules, template
  rules incl. accessibility. No custom rules beyond the `app` selector prefix.
- Global styles in `src/styles/`, pulled together by `src/styles.scss`: `_tokens.scss` (the small
  token set from DESIGN.md §1 as CSS custom properties on `:root`, sizes in rem – D27),
  `_reset.scss` (trimmed Josh Comeau reset + `padding: 0` on everything) and `_base.scss`
  (`color-scheme: dark`, body colours/font, `:focus-visible` ring, links without underline that
  inherit the text colour, the `.container` class – max width `--container-max-width` (1280px),
  centred, side padding – `.container-inner-centered` for the narrow column of the editor and the
  login page – max width `--container-inner-centered-max-width`, centred, a flex column with
  `--spacing-1` between – (D130), every `form` a flex column with `--spacing-2` between,
  margin utility classes `.spacing-*` on the spacing tokens, `.visually-hidden`, `.text-muted`,
  `.label-secondary`, form controls and buttons at least `--touch-target` high and wide – links
  with `.button` too, so Cancel is as tall as the submit button beside it – a danger border from
  `[aria-invalid='true']`, `cursor: not-allowed` on `[aria-disabled]` buttons, button classes
  that links can use too – `.button`, `.button-primary` (accent, like `type="submit"`),
  `.button-secondary` (outlined), `.button-group` – `.button-labels` and `.button-label-hidden`
  for labels that take turns in one place, as wide as the longest (D116), `.button-close` (an
  icon alone in the colour around it; the delete dialog adds its own placement), the cards'
  `.card-grid` and `.card` frame (D113; no padding since D148, as the card's text column has it),
  `.alert-floating` (fixed at the bottom of the window, with `scroll-padding-bottom` on `html` and
  as much room at the end of `main` while it shows, D121), and `scrollbar-gutter: stable` on
  `html`, so nothing moves when a page grows a scrollbar). A component's own class overrides
  `.card`: Angular adds an attribute to its selectors, which makes them weigh more. The tokens now
  include `--color-accent-soft` and `--color-accent-border` (8-digit hex), `--color-placeholder`,
  and `--container-inner-centered-max-width` (35rem) beside `--container-max-width`, which was
  `--content-max-width` until D130. `--font-size-small`, `--font-size-medium`, `--spacing-half`,
  `--spacing-1` and `--touch-target` (`3rem`, 48px since D162) come from Sass values in
  `src/styles/_sizes.scss`, so the card's container queries can use them (D152); that file has no CSS
  output, so components can `@use` it. It also has `$breakpoint-wide` (48rem), the phone layout
  below it and the wider one from it, for media queries only. Inter via
  `@fontsource-variable/inter` – family name `'Inter Variable'`.
- CI: `.github/workflows/ci.yml` runs lint, tests and the build on pushes to `main` and on pull
  requests, with Node from `.nvmrc` (24); a second job, `api`, runs `dotnet build` and
  `dotnet test` beside it, with the SDK `global.json` names (`actions/setup-dotnet@v6`). Docker:
  the `Dockerfile` in the root is v2 (M2 D1, D91), in three stages. `node:24-slim` runs `npm ci`
  and `npm run build` with only the files the Angular build reads (`angular.json`, the two
  tsconfigs, `public`, `src`), so a C# change doesn't build Angular again;
  `mcr.microsoft.com/dotnet/sdk:10.0` (SDK 10.0.405 on 2026-12-17) restores from the `.csproj` alone, then
  `dotnet publish`es the API; `mcr.microsoft.com/dotnet/aspnet:10.0` (Ubuntu 24.04) runs it as
  the image's non-root user `app` on port 8080 (the image's `ASPNETCORE_HTTP_PORTS`), with
  Angular's build in `wwwroot` and the environment left at Production – 381 MB. `.dockerignore`
  keeps `node_modules`, `dist`, `.angular`, every `bin` and `obj` (the Mac's restore files break
  `dotnet publish --no-restore`), the test project, `.git` and the docs out of the build context.
  v1's `nginx.conf` is gone. Deployment (D72, D73, D92): `fly.toml` – app `watch-tracker` in
  `fra`, one always-on shared-cpu-1x 512 MB machine, `force_https`, `internal_port = 8080`, and
  an HTTP check on `/healthz` every 30 seconds after a 30-second `grace_period` – and
  `.github/workflows/deploy.yml`, a `workflow_dispatch` button that only runs on `main`, calls
  `ci` first, then `flyctl deploy --remote-only --ha=false` with the `FLY_API_TOKEN` secret.
  Production runs Dockerfile v2 since 2026-11-13 (M2 D2), with Angular on the API and the login
  (C1, C2) since 2026-11-25 (M2 D3); the connection string is
  the Fly secret `ConnectionStrings__Default`. A deploy updates the one machine in place – nginx
  stopped and .NET listened about 5 seconds later – so a release that fails its check stays
  down until a rollback with `fly deploy --image` (D92). Fly's proxy compresses every response
  the app hasn't compressed itself, the API's JSON and `/healthz` included (D92). Live at
  `https://watch.cseljehaug.no` (M2 A5). No UI library.
- Backend (M2 B1 done and B2's skeleton part 2026-11-12, D88): `WatchTracker.slnx` and
  `global.json` sit in the root (D85) – the SDK pinned to 10.0.404 with
  `rollForward: latestFeature`, and `test.runner` set to Microsoft.Testing.Platform – so
  `dotnet build` and `dotnet test` run from there. `dotnet-tools.json` beside them pins
  `dotnet-ef` 10.0.16, run as `dotnet ef …` from the root. The Microsoft packages and `dotnet-ef`
  went from 10.0.14 to 10.0.16 on 2026-12-17 for two ASP.NET Core denial-of-service advisories
  that `dotnet build` showed as NU1902/NU1903 (GHSA-fq9x-gv3c-8fxr, high; GHSA-47j5-f64q-w7xc,
  moderate); `dotnet list package --vulnerable --include-transitive` finds none now. The fix is
  in the runtime too: CI's `setup-dotnet` reads `latestFeature` as the newest 10.0 SDK (10.0.405,
  runtime 10.0.16) and the floating `aspnet:10.0` tag has 10.0.16, so `global.json`'s 10.0.404
  stays a floor. Production gets it with the next deploy, E3 step 3 at the latest –
  `fly ssh console -C "dotnet --list-runtimes"` shows it; the Mac has runtime 10.0.15 until SDK
  10.0.405 is installed. `server/WatchTracker.Api` runs on
  `http://localhost:5080` locally – `launchSettings.json` has only the `http` profile, and no
  browser opens on start. `ng serve` sends `/api/**` on to it through `proxy.conf.json` in the
  root (`serve.options.proxyConfig` in `angular.json`, C1), so Angular calls `/api` as in
  production and the browser sees one origin – the login cookie and the `Sec-Fetch-Site` check
  work without CORS. The dev user logs in on the login page `ng serve` serves.
  Data: EF Core with Npgsql 10.0.3, plus `Microsoft.EntityFrameworkCore.Relational` 10.0.16 to
  lift EF Core to the Design package's patch – without it the test project, which doesn't get
  Design, has a version conflict. `Shows/Show.cs` is the entity: an identity `Id` (D67),
  `Title`, `Status` holding Angular's ids (D31; `Service` dropped by the `RemoveShowService`
  migration in M3 step 8, D212), `LastWatchedSeason` and
  `LastWatchedEpisode` (both null: not started), `AddedAt` and `UpdatedAt` as `timestamptz`, and
  the owner (B4, D104): a required `UserId` with a `User` navigation that is never loaded – by
  EF's convention a foreign key to `AspNetUsers` with `ON DELETE CASCADE` and an index.
  `Data/WatchTrackerDbContext.cs` is an `IdentityUserContext<User>` – Identity's
  user tables without roles – with `Shows` and `DataProtectionKeys`, and `Migrations/` holds
  `InitialCreate`, `AddLogin` and `AddShowUser`. `Program.cs` reads `ConnectionStrings:Default` – Compose's `db` in
  `appsettings.Development.json`, a Fly secret in production – and stops at startup without it,
  then runs `Database.Migrate()` before taking requests (D68). In Development it then runs
  `Data/DevelopmentSeed.cs` (D95): the dev user from `appsettings.Development.json`'s
  `DevelopmentUser` (test values) if it is missing, then, if the table is empty, 10 shows of the
  dev user's with every status, not started, no service and a long title. On a brand-new database the first `Migrate()` logs one failed
  `SELECT` from `__EFMigrationsHistory` before it creates the table – EF's normal behaviour.
  The show endpoints (B4, D104) are a `MapGroup("/api/shows")` in `Shows/ShowEndpoints.cs`, each
  with `TypedResults` return types, and each filtering on the logged-in user's id, read from
  the cookie's `NameIdentifier` claim (`GetUserId`, no database query); one show is found with
  `FindUsersShowAsync` (id and user in one `WHERE`), so another user's show is a `404`.
  `GET /api/shows` returns the user's shows, newest first (by id), as `ShowModel`
  (`Shows/ShowModel.cs`, built with `MapFrom`, or `MapListFrom` for a list): Angular's
  `TrackedShow` with a number id. `POST /api/shows` adds one and answers `201` with it and
  `Location: /api/shows/{id}`; `PUT /api/shows/{id:int}` overwrites every field and answers
  `200` with the show; `DELETE /api/shows/{id:int}` is one `ExecuteDeleteAsync` and answers
  `204`; `POST /api/shows/{id:int}/next-episode` applies D34 – not started to S01E01, else
  episode + 1 in the same season, Want to watch to Watching – and answers `200` with the show,
  unchanged for Finished and Dropped. The server sets the id and both timestamps, cut to the
  microsecond (`Now()`), and trims the title. `POST` and `PUT` take `ShowPostModel`
  (`Shows/ShowPostModel.cs`), checked before the endpoint runs by .NET 10's validation
  (`AddValidation()` in `Program.cs`): `[Required]` on the title, `[AllowedValues]` on the
  status (the constants in `Shows/ShowStatuses.cs`), and `[Range(1, int.MaxValue)]` on `EpisodeRef`'s season and episode – a `400` whose
  `errors` name the field (`Title`, `LastWatched.Season`). `Program.cs` sets
  `WhenWritingNull` for all of the API's JSON, so an empty `lastWatched` is left out rather
  than sent as `null` (D89). A `service` an old page still sends is ignored, as unknown fields are.
  TMDB (M3 1a and 1b, D170): `Tmdb/TmdbClient.cs` is a typed `HttpClient` registered with
  `AddHttpClient<TmdbClient>` in `Program.cs` – base address `https://api.themoviedb.org/3/`
  (the slash at the end matters), `Authorization: Bearer` with `Tmdb:ReadAccessToken` (a user
  secret locally, the Fly secret `Tmdb__ReadAccessToken` in production; the app stops at startup
  when it is missing or blank) and a 10-second timeout, which covers the whole call, waiting
  and new tries included. `AddResilienceHandler("tmdb", …)` on it (M3 step 6, D216) tries a
  `429` again up to three times after TMDB's `Retry-After`, and other failures not at all, and
  lets at most 40 calls a second through to TMDB from the whole app (`FixedWindowRateLimiter`,
  a queue of 400); Polly's log lines are at `Warning`, so only a retry or a failure is logged.
  It reads TMDB's snake_case JSON with
  `SnakeCaseLower` into records holding only the fields used, and asks in `en-US` (D174).
  `Tmdb/TmdbEndpoints.cs` has `GET /api/tmdb/shows?query=…`, TMDB's first page as
  `TmdbShowModel`s (`Tmdb/TmdbShowModel.cs`: `tmdbId`, `title`, `firstAirDate` – left out when
  TMDB sends `""` – `originCountries`, `genres`, `posterPath`, `backdropPath`), with no
  `try`/`catch`: a TMDB failure or timeout is a `500`. `genres` are TMDB's names for its
  `genre_ids`, in TMDB's order, from the fixed list of TMDB's 16 TV genres in
  `Tmdb/TmdbGenres.cs`, which leaves out an id it doesn't know (D189, D190). It also has `GET /api/tmdb/shows/{tmdbId:int}`, one
  show's details from `/3/tv/{id}` with `append_to_response=watch/providers` – one call – as a
  `TmdbShowDetailsModel` (`Tmdb/TmdbShowDetailsModel.cs`): `tmdbId`; for the show page (M3 step
  9, D214) `title`, `originalTitle` only when it differs, `overview` (TMDB's `""` left out),
  `posterPath`, `backdropPath`, TMDB's `type`, `voteAverage` (a `double`, as TMDB sends it) and
  `voteCount`; `networkCountry`, the first network's country (TMDB's `networks[].origin_country`,
  left out when `""`, as for Netflix; D229); `firstAirDate` and
  `genres` – TMDB's genre ids named through `TmdbGenres`, as in the search (D201) –
  `numberOfSeasons`, `numberOfEpisodes`, `lastAirDate` (left out when empty; TMDB's `""` becomes
  `null` through `Tmdb/TmdbDates.cs`'s `OrNull`, for all three dates), TMDB's `status` as it is ("Returning
  Series", "Ended" …), and `streamingServices`: Norway's (`results.NO`, a dictionary key, as
  `SnakeCaseLower` doesn't touch keys) `free`, `ads` and `flatrate` as `StreamingService`s,
  `{ name, type }` with `type` `free`, `ads` or `subscription`, in TMDB's `display_priority`
  order across the lists, each once with its cheapest type, never rent or buy (D176). Also
  `seasons` – `{ number, episodeCount, airDate }` without season 0, the specials, the count
  TMDB's, unaired episodes included (D218) – and `lastEpisodeToAir` and `nextEpisodeToAir` as
  `{ season, episode, airDate }`, shaped as a show's `lastWatched`, left out when TMDB has none.
  `GetShowAsync` uses `GetAsync` and reads the status before the body: TMDB's `404` is `null`
  and the endpoint's `404`, any other failure throws, a `500` (D177). The endpoint gets the
  details through `HybridCache.GetOrCreateAsync` with the key `tmdb-show-{tmdbId}` (M3 step 6,
  D215): `AddHybridCache` keeps them for 6 hours in the API's memory, shared by every user, a
  `404` too as `null`; a failure throws through the cache and is never kept. The model is
  `sealed` with `[ImmutableObject(true)]` and `IReadOnlyList`s, so the cache keeps the object
  itself. `AddMemoryCache` caps the cache at 10 MB counted as JSON. Only a `200` carries
  `Cache-Control: private, max-age=3600` (D172). A non-number id falls through to the `/api`
  fallback's `404`. `HttpClient`'s own log lines are at `Warning` in `appsettings.json`, so a
  search is one line (D75).
  Login (M2 B3, D93–D95): ASP.NET Core Identity with `AddIdentityCore<User>` (`Users/User.cs`) –
  a unique email, passwords of at least 15 characters with no class rules, and five wrong
  passwords lock the account for five minutes. The session is Identity's cookie
  `__Host-watchtracker`: `HttpOnly`, `Secure` always (Fly forwards plain HTTP), `SameSite=Strict`,
  60 days, sliding, with `401`/`403` instead of redirects to login pages – set on the existing
  `Events`, so the security stamp check stays; a cookie with `AllowRefresh = false`, a demo's,
  is never renewed by that check (D207). The keys that encrypt it are in the database
  (`PersistKeysToDbContext`, application name `WatchTracker`), so a deploy logs nobody out. A
  fallback policy requires a login on every endpoint not marked `AllowAnonymous()` – only
  `/healthz` and Angular's pages are – and a middleware before it answers `403` to a change (not
  `GET`/`HEAD`) whose `Sec-Fetch-Site` is present and not `same-origin`. `Auth/AuthEndpoints.cs`
  has `POST /api/auth/login` (`200 { email }`, or the same empty `401` for every failure),
  `POST /api/auth/logout` (`204`), `GET /api/auth/user` (`200 { email }`, with `demoExpiresAt`
  for a demo user, or `401`) and the open `POST /api/auth/demo` (E3, D205), with
  `TypedResults` return types; `Auth/LoginPostModel.cs` leaves the password out of `ToString()`.
  Two user commands run after `Migrate()`, stop before `app.Run()` and exit with 0 on success:
  `Users/CreateUserCommand.cs` is `dotnet WatchTracker.Api.dll create-user <email>`, and
  `Users/SetPasswordCommand.cs` is `… set-password <email>` (B5, D97) – it looks the user up
  before the prompt, checks Identity's password rules before anything changes, then saves the
  new hash, a lifted lockout and a new security stamp in one `UPDATE`. Both read the password
  twice at the hidden prompt in `Users/PasswordPrompt.cs`, which refuses a pipe, turns off the
  terminal's bracketed paste and rejects a line with an escape sequence. In production they run
  through `fly ssh console`, from `/app` – the content root is the working directory; pasting
  works there since 2026-11-16. `appsettings.Development.json` is left out of the publish
  output, so the image never holds the dev user's login. `Demo/DemoCleanup.cs`, a hosted
  service, deletes demo users past `DemoExpiresAt` at start and every hour (E3 step 2).
  `AddRateLimiter` limits the demo endpoint per `Fly-Client-IP` and the TMDB endpoints per user,
  after the login in the pipeline (E3 step 3, D208).
  EF's SQL (`Microsoft.EntityFrameworkCore.Database.Command`) is logged
  at `Information` in Development only; elsewhere at `Warning`, so failed commands still show.
  `/healthz` is `MapHealthChecks` with no checks
  registered, so it answers `200 Healthy` whenever the app serves requests – never a database
  check (D75); `fly.toml`'s check calls it since D2. Logging (D75): `AddHttpLogging`
  writes one line per request (`CombineLogs`) with only the method, path, status and duration –
  no query string, headers or body – and `appsettings.json` lets its category through, since the
  template keeps `Microsoft.AspNetCore` at `Warning`. `/healthz` is left out with
  `WithHttpLogging(HttpLoggingFields.None)`, as Fly calls it every 30 seconds.
  `appsettings.Production.json` sets the console's `FormatterName` to `json` – config rather
  than `AddJsonConsole()` in code – so each entry is one JSON object, with the fields in `State`
  and an error's stack trace in `Exception`; Development keeps the readable format.
  Angular (D1, D91): `UseStaticFiles` serves `wwwroot` before `UseHttpLogging`, so the JS, CSS
  and fonts get no log line, and sends `index.html` with `Cache-Control: no-cache` (it names the
  hashed bundles). `MapFallbackToFile("index.html")` answers the app's routes (`/`,
  `/shows/add`), and `MapFallback("/api/{**path}")` gives an unknown `/api` path a `404`
  instead of `index.html`; a missing file (`/main-old.js`) is a `404` too, as the fallback skips
  paths with a file extension – both when logged in; without a login they get `401` (D94). `UseResponseCompression` compresses HTML, CSS and JavaScript only –
  `main.js` goes from 272 kB to 120 kB with gzip, 109 kB with Brotli, as nginx gzipped in v1 –
  never the API's JSON. In production Fly's proxy compresses what the app leaves uncompressed,
  so the API's JSON reaches the browser compressed after all (D92). Locally there is no
  `wwwroot`, since `ng serve` serves Angular, so the API logs "The WebRootPath was not found"
  twice at start; harmless. The connection string gets
  `GssEncryptionMode = Disable`: Npgsql tries Kerberos encryption first, and in the image, which
  has no Kerberos library, .NET printed a plain-text "Cannot load library libgssapi_krb5.so.2"
  at every start.
  Production's database is Neon (M2 D2, D92): the project `watch-tracker` in
  `aws-eu-central-1` (Frankfurt), Postgres 18.6, branch `production`, database `neondb`, role
  `neondb_owner`. The connection string is Neon's .NET form for the direct host (no `-pooler`),
  with `SSL Mode=VerifyFull` and `Channel Binding=Require`; it is kept in 1Password ("Watch
  Tracker - Neon" in the Personal vault, the `password` field) and set on Fly with `op read`
  (D74) – the 1Password CLI (`brew install --cask 1password-cli`) unlocks through the app's
  "Integrate with 1Password CLI" setting. Neon sleeps after 5 idle minutes: the first query
  after that takes about a second, the next ones 5–70 ms.
  `compose.yaml` in the root runs `db`: `postgres:18` with development-only user, password
  and database (`watchtracker`), on `127.0.0.1:5432` so the network can't reach it, a named
  volume at `/var/lib/postgresql` (18's layout, not `…/data`), and a `pg_isready` healthcheck.
  The `app` profile (D76) builds Dockerfile v2 and runs it against `db` on
  `http://localhost:8091` – `docker compose --profile app up --build` – with
  `ConnectionStrings__Default` pointing at `Host=db`, the service's name inside Compose's
  network, after `db`'s healthcheck passes; a plain `docker compose up` still starts `db` alone.
  `server/WatchTracker.Api.Tests` is xUnit v3 on Microsoft.Testing.Platform (D86) with a
  project reference to the API, `Microsoft.AspNetCore.Mvc.Testing` 10.0.16 and
  `Testcontainers.PostgreSql` 4.16.0 (D90). `ApiFactory` is a `WebApplicationFactory<Program>`
  – the API in memory, with a test server instead of a port – that starts its own `postgres:18`
  container, runs the app as `Testing` so the Development seed stays out, and hands it the
  container's connection string with `UseSetting`: `Program.cs` reads it before
  `builder.Build()`, and `ConfigureAppConfiguration` is only applied at `Build()`, too late
  (tried). It makes users with `CreateUserCommand.CreateAsync`, and logged-in clients through
  the login endpoint, on `https://localhost`, as the cookie is `Secure` – for a new user, or for
  a given one when the test needs to know who is logged in. It also sets a test TMDB token and
  puts `FakeTmdb` – an `HttpMessageHandler` that answers with a set status code (`200` by
  default) and JSON, after any `NextResponses` queued, and keeps the requests – under
  `TmdbClient` with `ConfigureTestServices`, so no test calls the real TMDB; the resilience
  handler stays above it. `Tmdb/TmdbEndpointsTests` sets the fake back to `200`, clears its
  requests and empties the API's cache (`RemoveByTagAsync("*")`) in `InitializeAsync` before
  each test, since its tests share both. It checks that both endpoints need a login, that
  `Law & Order` reaches `/3/search/tv` as one `query` with `Bearer test-token`, and that TMDB's
  fields become the API's, an empty date left out, and the genres TMDB's names in TMDB's order,
  an unknown id left out; and for the details, that `/3/tv/{id}` is
  asked with `append_to_response=watch/providers`, that Norway's services come with their types
  in TMDB's order, each once with its cheapest type and without rent, buy or another country's,
  that a show without Norway gets an empty list, that TMDB's `404` is a `404`, and that a `200`
  may be cached privately for an hour; and for the cache and the retry, that two users asking
  for one show are one call to TMDB with the same answer, that a failure isn't kept, and that a
  `429` is tried again. The test server hands an exception in the API to the test rather than
  answering `500`.
  `Shows/ShowEndpointsTests` gives every test its own users, so the tests share the database
  without emptying the table, and puts other users' shows straight into it. It checks that
  every show endpoint is `401` without a login; that `GET /api/shows` sends Angular's
  `TrackedShow` – a number id, camelCase, `lastWatched` as `{ season, episode }`, and no
  `lastWatched` at all when it is null, newest first – by comparing the
  response with the expected JSON, and only the user's own shows; that `POST` saves for the
  user exactly what it returns (the timestamps to the microsecond), with its `Location`, a
  trimmed title, and the client's `id` and `addedAt` ignored; nine bodies that each break one
  rule and get a `400` naming that field, with nothing saved; that `PUT` overwrites every
  field, clears a `lastWatched` left out and keeps `addedAt`; that `DELETE`
  removes that show only; next-episode's four cases and Finished and Dropped unchanged; and
  that `PUT`, `DELETE` and next-episode on another user's show are `404` and change nothing.
  `Shows/AngularListsTests` reads Angular's `show-status.ts` – copied next to the tests by the
  `.csproj` – and the `[AllowedValues]` on `ShowPostModel`'s status, and fails when the ids
  differ (D105). `HealthCheckTests` stops its container and checks that `/healthz` still
  answers `200 Healthy` (D75). `Auth/AuthEndpointsTests` covers login and `/api/auth/user` (only
  the email in the answer), the cookie's attributes, the same `401` for a wrong password and an
  unknown email, the lockout after five, logout, and a cookie that still works in a new instance
  of the app (the keys in the database); `Auth/AccessTests` Angular's pages open without a
  login, and a `403` for a change from another site or subdomain while the app's
  own changes and a read from another site go through; `Users/CreateUserCommandTests` that a
  password under 15 characters and an email already in use, in any case, are refused;
  `Users/SetPasswordCommandTests` that a new password ends a login made before it (the stamp
  checked at every request in that test's host), that a too-short password is refused and
  leaves the old one working, and that a locked account gets in with the new one – 50 tests
  with each theory's cases. Each test was seen to fail with the rule it guards broken
  (`WhenWritingNull` removed, a database check added, `lockoutOnFailure` off, `RequiredLength`
  lowered, `RemovePasswordAsync` before `AddPasswordAsync`, the user filter left out, and so
  on). `dotnet test` needs Docker running –
  Docker Desktop on the Mac, built in on CI's ubuntu-latest – and takes a few seconds.
  `server/.gitignore` is `dotnet new gitignore`; `.editorconfig` gives `*.cs` an indent of 4.
  `.gitattributes` (`* text=auto eol=lf`) keeps every text file at LF in the repo and on disk,
  and `.editorconfig` has `end_of_line = lf`: `dotnet new` writes its templates with CRLF, and a
  repo rule covers every machine and CI, where a global `core.autocrlf` covers only one Mac.
- Dependencies (2026-11-11): Angular 22.2.5 (CLI and build 22.2.6), updated with `ng update` –
  the framework packages require each other's exact version, so plain `npm install` of one of
  them fails. `npm audit` leaves 10 moderate findings, all one `minimatch` advisory inside
  ESLint and typescript-eslint, fixed only in `minimatch` 11, which ESLint 10 doesn't use yet;
  it is lint-time only and needs hostile glob patterns, so it is accepted until ESLint moves.
  Production dependencies have none (`npm audit --omit=dev`). npm 11 blocks dependencies'
  install scripts unless `package.json`'s `allowScripts` allows them: `esbuild`, `lmdb`,
  `msgpackr-extract`, `@parcel/watcher` and `fsevents` are denied (`false`) – their scripts only
  build from source or optimise, and all ship prebuilt binaries. A new package with an install
  script shows up as an `npm warn install-scripts` line; review it with
  `npm install-scripts ls`, then `approve` or `deny`.
- Angular CLI MCP server configured in `.mcp.json` (docs search, best practices).

---

## 4. Roadmap

Detail decreases with distance: **Now** has concrete tasks, **Next** has outlines, **Later** and
**Future** are idea lists that will be refined (or dropped) when we get there.

### NOW

#### M0 – Foundation

Goal: a clean, mobile-first app shell to build features in.

Tasks in order:

- [x] Remove the starter template from `app.html`; update or replace `app.spec.ts` (it asserts the
      starter heading)
- [x] ESLint (`ng add angular-eslint`) including the template accessibility rules. Before writing
      more code, so the rules catch problems from the start.
- [x] Global styles (no UI library, D18): the tokens from `docs/design/DESIGN.md` §1 as CSS custom
      properties (colours, font sizes, spacing, radius), `color-scheme: dark`, Inter (D20), a small
      reset (copied and trimmed from Josh Comeau's "modern CSS reset", source linked in the file,
      plus `padding: 0` on everything) and visible focus styles. Dark mode only for now (D19). Before the shell, so the header is
      built on the tokens from the start.
- [x] App shell: header/navigation + `<router-outlet>`, one placeholder page loaded with a lazy route
      (`loadComponent`). Includes the shared icon component `SvgIcon` (`app-svg-icon`, D23) for the
      icons in `docs/design/icons/`, first used for the brand mark.
- [x] Short README: what the project is and how to run it

**Done when:** `lint`, `test` and `build` pass, and the shell looks right at phone width (≈375px).
**Angular concepts:** project structure, bootstrapping/`app.config.ts`, routing basics, lazy
loading, component styles vs global styles (view encapsulation, and why CSS custom properties
still reach into components).

#### M1 – My shows (manual entry, localStorage)

Goal: something actually useful – a list of my shows with progress, entered by hand.

- [x] Data model: a `TrackedShow` type – title, status, streaming service (where _I_ watch it),
      last watched episode (season + episode, empty = not started), timestamps, id. Nothing more
      until real use shows a need (D14).
  - Statuses: **Want to watch / Watching / Finished / Dropped**. "Caught up, waiting for a new
    season" is _derived_ later from TMDB data, not a status.
  - Streaming service: fixed list (Netflix, Prime Video, HBO Max, Viaplay, Disney+, NRK TV, TV 2
    Play, …, Other); optional. One per show: where I watch it, not where it is available (D37).
- [x] A signal-based service holding the list (add / update / remove), with storage behind an
      abstraction so localStorage can later be swapped for an HTTP API in one place. Version the
      storage key/format so the data can be migrated later.
  - Data read back from storage is just a string: `JSON.parse` returns `any`, and casting it to
    `TrackedShow[]` lies to the compiler – every guarantee the model gives us is gone from that
    point on. The storage layer has to validate what it reads (unknown statuses and service ids,
    missing fields, an old format version) and decide what to do with data that does not fit.
- [x] Home screen "Continue watching": shows with status Watching, most recently updated first,
      each with a thumb-friendly "watched next episode" action. Empty state.
- [x] The card on the phone, round 2 (D161–D164; DESIGN.md §1 "Spacing, shape, sizes", §2 "Show
      card" and "Episode stepper on the card"), before the rest of Library. Chosen by the
      developer on 2026-11-30 from proposals tested on the Pixel; written by Claude on request,
      as it is styling rather than Angular. Steps:
  1. `--touch-target` 48px (D162): `$touch-target` in `_sizes.scss`, then a look at everything
     that uses it – the header's links, `NumberStepper`, form fields and buttons, the delete
     dialog's close button, the placeholder cards – and DESIGN.md's measures that follow.
  2. The quiet row (D161): on a card with a stepper, everything under the meta line, out to the
     card's edges, above the title's link and doing nothing; on the wide card (D151) the
     stepper's column. Finished and Dropped cards unchanged.
  3. The pill across the text column (D163): − and + at its ends, the value in the middle; its
     own width on the wide card; "Not started" at the left of the value's room.
  4. The poster gives way to the pill (D164): a ceiling on its width, and a new limit, 4rem, for
     dropping it, in `_show-card-sizes.scss`.
  5. The placeholder cards (D113) in the same shape.
  6. Tests only where something can break unnoticed (D131) – the change is mostly CSS; the
     existing specs pass. This file's §3 and DESIGN.md updated at the end.

  _Done 2026-11-30:_ by Claude, as above. The quiet row is `.quiet-row` in the shared layout
  mixin, around the stepper on the card and the pill on the placeholders; the card lifts it above
  the link. The token change made the Cancel link (`a.button`) 3px shorter than the submit button
  beside it, so links with `.button` now get the same minimum size as buttons. No new tests: the
  227 specs, lint and the build pass. Checked in the built app with a fake API at 300, 320, 412,
  600, 768 and 1440px – sizes as D162–D164 say (poster 74/83/105px, card 159px, pill 180px at
  its narrowest), and a tap just right of or below + or left of − does nothing, while the poster,
  the title and the meta line open the show. The header's account icon now sits 2px inside the
  page's edge, as its link grew and its focus ring keeps its 4px. After seeing it, the developer
  kept "Not started" centred in the pill, like the other values, rather than at its left; on the
  wide card the quiet row now starts where the title's column ends, so the whole gap before the
  stepper does nothing, and only its top changes there.
- [x] The other statuses one tap away – **on Library since D99 (2026-11-16), after the card's
      stepper (D145). Done 2026-12-02.** Status tabs as router
      links, one route per status (`/library/want-to-watch`, `/finished`, `/dropped`; DESIGN.md,
      "Status tabs on Library"), Watching staying alone on Home. Comes with the navigation (D98):
      the bottom navigation on phones and the header links from 48rem, for Watching and Library;
      Search joins them in M3. One status at a time – not radio buttons, and not a filter with
      several statuses at once; if "everything" is missed, an "All" tab is simpler, and "do I
      already have X?" is answered by search (M3/M4). Library's lists take Home's states from C1:
      the placeholder cards with "Loading…" while the first load runs, the error with "Try
      again", the floating alert (D112, D113, D124, D126), and the live region for a step
      (D154). Steps, agreed 2026-11-27 (D155–D158):
  1. The routes: `/library` redirects to `/library/want-to-watch`, and each status has its own
     route (`want-to-watch`, `finished`, `dropped`) to a lazy-loaded `Library` page in
     `src/app/library/`. They go among the logged-in children, before `**`. An unknown status (`/library/watching`, `/library/foo`) gets the not-found
     page. The page gets the status as an input from its route's `data`: three routes, chosen
     by the developer over one `library/:status` with a `canMatch` guard, so a tab switch makes
     a new `Library` and each tab freezes its own list (D156), and an unknown status falls
     through to `**` with no guard. It shows only its `PageHeader`, "Library", for now. The
     comment in `show-status.ts` names `/library/…`. Tests: the redirect, each tab and an
     unknown status, in `app.routes.spec.ts`. _Done 2026-11-27:_ the routes, and
     `LibraryStatus` (`Exclude<ShowStatus, 'watching'>`) in `show-status.ts`, with `satisfies`
     on each route's `data`, which caught a status with trailing spaces. One title for all
     three tabs, "Library - Watch Tracker", chosen by the developer, as the page's heading is
     "Library" on every tab. Tests by Claude: the redirect, each tab's status, and
     `/library/watching` to the not-found page.
  2. The lists in `ShowStore`: the shows of each Library status, newest `updatedAt` first, as
     `watching` is (D155). The tabs' counts come from there. Tests: the grouping and the order.
     _Done 2026-11-30:_ `showsByStatus`, a `computed` typed `Record<LibraryStatus,
     TrackedShow[]>`, and the private `sortShows`, which copies before it sorts, used by
     `watching` too. Test by Claude: each status's shows, the most recently updated first.
  3. The Library page with Home's states (D112, D113, D124): the placeholder cards and
     "Loading…" under the title, the error with "Try again" (focus to the `<h1>`), the list
     frozen when a tab opens and kept when a show's status changes (D156), the subtitle per tab
     ("6 shows to watch", "3 shows finished", "1 show dropped"), "Nothing here yet." on an
     empty tab (D158), and `episodeStepped` passed on to `ShowStore.stepEpisode`. Tests: the
     frozen list, and a + on Want to watch keeping its card. _Progress 2026-11-30:_ the
     placeholder cards, the load error, "Nothing here yet." and the subtitle, its end from a
     `switch` on the status, by the developer; the load error became `ShowListLoadError`, shared
     with Home, written by Claude on request (D159), with Home's "Try again" tests moved to its
     spec. Then D160, found by the developer in the app: − from S01 E01 makes the show Want to
     watch – `StepToPreviousEpisode` in `ShowEndpoints.cs`, by the developer with Claude's code
     (D106), and the integration tests by Claude – and Home looks its frozen ids up among all the
     shows, with its count from the store, as Library does. Tests: Home keeps a card that − made
     Want to watch. _Done 2026-11-30:_ the frozen list (`openedOrder` and `shows`) written by the
     developer from Claude's code on request, and D160 by the developer. Tests by Claude: a card
     that + made Watching stays and leaves the count, a show given the tab's status later comes
     first and no other, and neither "Loading…" nor the load error reads as an empty tab; on
     Home, a card that − made Want to watch stays and leaves the count, and − answers with Want
     to watch in the spec.
  4. The floating alert and the live region as one component, which Home and Library both
     place (D157). Tests: Home's tests for them move to the component's spec. _Done
     2026-11-30:_ `ShowListMessages`, written by Claude on request – the developer asked about
     the name, as most of it is about failures; "messages" covers the read-out answer too. Tests
     moved to its spec, driving the store directly, with one test on each page that it is
     placed (the answer to a + is read out).
  5. `StatusTabs` (`app-status-tabs`, `shows/`, DESIGN.md "Status tabs on Library"):
     `<nav aria-label="Library">` with three `RouterLink`s and their counts,
     `routerLinkActive` with `ariaCurrentWhenActive="page"`, at least `--touch-target` high,
     projected into `PageHeader`'s new tabs slot. The row wraps when the tabs don't fit, and the
     counts show once the first load has succeeded. After a tab switch focus goes to the new
     page's current tab, not the heading (D166): the links carry `info`, and `App` checks
     `router.lastSuccessfulNavigation()` for it. Tests: the counts and when they show, in the
     tabs' spec; the focus after a tab switch and after Back, in `app.spec.ts`. _Done
     2026-12-01:_ the links, `routerLinkActive` and the first styles by the developer; the rest
     by Claude on request – the `<nav>`, `aria-current`, the height, the tabs projected into
     `PageHeader` in every state, the counts, `info` and `App`'s focus, and the tabs beside the
     title from 48rem. The developer asked whether the tabs were buttons, a filter or radio
     buttons: links, as each tab is a page. They chose wrapping over the sideways scroll on a
     phone – measured, the tabs never fit on one line at 320px or with a larger text size – and
     the `<nav>`'s name "Library", as "Show status" reads as "show the status". With the counts
     the row wrapped on the Pixel (389–417px for 380), so the padding went from `1.2em` to
     `0.75rem` and the space before the count to `0.25rem` (349–376px); no parentheses round the
     counts, which made the row 20–27px wider. The 48px pills then looked too tall to the
     developer: drawn at 48, 40 and 36px, they chose a 36px pill inside the 48px link – the link
     is the touch area, and nothing around the tabs can be hit by a miss, unlike the card (D148).
     The row then has no row gap, as the links' 6px above and below the pill part wrapped rows.
     `aria-current` comes a microtask after the render, so `App` finds the tab by its `href`.
     Tests by Claude: as above.
  6. The header's links from 48rem (DESIGN.md "App header"): `<nav aria-label="Main">` with
     Watching and Library after the brand. Watching (`/`) is active only on an exact match, or
     it would be active on every page. "Add show" stays until M3. _Done 2026-12-01:_ the links
     and the first styles by the developer; the rest by Claude on request – the `<nav>` round
     the two links only, so it can be hidden below 48rem and matches the bottom navigation,
     `exact`, and the current page's look. A grey background alone was too faint for WCAG, so
     four ways were drawn – a line under the text, a bar on the header's bottom line, accent
     text, an accent pill – and the developer chose the bar, with the header lowered from 80 to
     64px so the bar sits closer to the text; the links' 48px touch area is unchanged. Then the
     bar sliding between Watching and Library with the router's view transitions, hover on the
     links and the account icon, and the bar under the account icon on its page, which fades
     instead of sliding the whole header's width. Found on the way: the brand's margin broke
     the phone's header at 390px. Test by Claude: the header's list of links, so the new ones
     are hidden on the login page too.
  7. The bottom navigation below 48rem (DESIGN.md "Bottom navigation (phone)"), in `layout/`:
     Watching (`tv`) and Library (`library`, a new icon in `SvgIcon`), each an icon with a
     visible label, at least `--touch-target` high, with `env(safe-area-inset-bottom)` under
     the bar. Hidden on the login page only, through route `data`, with the header's links
     (D140) – the add and edit pages show it too (D167) – and the floating alert sits above it.
     Search joins it in M3. _Done 2026-12-02:_ the component's first links, `routerLinkActive`
     and its place in `App` by the developer, who asked whether `App` was the right place to
     hide it: yes – `App` removes the whole bar on the login page, while the header, which shows
     the brand there, hides only its links. The rest by Claude on request: the `library` and
     `search` icons, the styles, the shared `navigationVisible()` with the flag renamed
     `hideNavigation` – the developer had copied the header's signal into `App` and asked
     whether repeating it was right – and the room for the bar: `position: sticky`, its height
     through `trackHeight()`, pulled out of `AlertFloating`, and `_base.scss`. The developer
     kept Search, disabled until M3 (D168). DESIGN.md's soft pill behind the current icon was
     1.3:1 against the bar and accent against muted text 1.4:1, so three cues were drawn – a
     bar on the top line, the soft pill with a bold label, a solid pill – and the developer
     chose the bar, as in the header. Test by Claude: `App` shows the bottom navigation, but not
     on a page whose route hides the navigation; the login route's flag is checked by the
     header's spec, with the real routes.
  8. Tests by Claude after each step; this file and DESIGN.md updated at the end. _Done
     2026-12-02._

  Comes with two components, noted on 2026-11-09:
  - `PageHeader` (`app-page-header`, `shared/`): the page's `<h1>`, the muted subtitle ("2 shows
    in progress") and the tabs projected with `<ng-content>`; it knows nothing about shows.
    Name the input `heading`, not `title` – `title` is a global HTML attribute, so a static
    `title="…"` also lands on the element and shows a tooltip over the whole section. It owns
    the `<h1 tabindex="-1">` that focus after navigation targets, so pages stop having to
    remember the `tabindex`. `StatusTabs` (`app-status-tabs`, `shows/`) is the `<nav>` with the links and counts.
    _Progress:_ built 2026-11-10 with the heading and the subtitle (`description`), used by
    Home; the tabs slot comes with this task.
  - `ShowListEmpty` (`app-show-list-empty`, `shows/`, D55): today the empty state is inline in
    `Home`. Pull it out – icon, heading (always an `<h2>`) and text as inputs, the action
    projected – so every status tab can show its own ("No finished shows yet"), with the "Add
    your first show" button only where it fits. _Progress:_ done 2026-11-10, used by Home.
    **Since D158 an empty Library tab says "Nothing here yet." instead.**
- [x] Show card component, reused across the lists (`ShowCard` + `ShowList`; the status tabs will
      reuse them)
- [x] Add/edit form with Signal Forms and validation (`/shows/add`, `/shows/:id/edit`): native
      `<input>`/`<select>`, plus an own form-field component (label, hint, error message) reused
      across the fields. Then the card opens `/shows/:id/edit` – the whole card except the plus
      button (D51) – and the empty state gets its "Add your first show" button.
      Done 2026-11-09: fields, validation (D41, D44), the season/episode steppers (D43), loading
      the show in edit mode (D48), the card link (D51), Home after a save and Cancel (D49, D52)
      and the empty-state button. The steppers' styling moved to the styling pass; unknown ids
      to the not-found task.
- [x] ~~"Add show" entry points, both links (D49, D50): on phones a floating add button – plus icon
      only, `aria-label="Add show"` – and nothing in the header; on desktop an "Add show" link in
      the header; on tablets perhaps both, decided when it is built.~~ **Dropped 2026-11-16 (D98):**
      shows are added from Search (M3), so there is no floating button and no "Add show" in the
      header. The header link stays until Search exists; then it goes, and the empty state's
      button links to Search.
- [x] Focus after navigation: when Save or a link swaps the page, focus must not fall back to
      `<body>`. Move it to the new page's heading on `NavigationEnd`, once for the whole app
      (angular.dev, "Accessibility in Angular" → "Focus management after navigation").
      Scroll goes with it: the Router keeps the scroll position on navigation by default, so a
      card tapped far down Home opens the editor scrolled down.
      `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })` starts a new page at the
      top and restores the position on Back. Done 2026-11-09 (see §3).
- [x] Not found page: a wildcard route (`**`) for unknown URLs, also shown for
      `/shows/:showId/edit` with an id that does not exist – today that opens an empty form, and
      Save silently changes nothing. Decided: a guard stops it before the page opens (D53).
      Steps: a `PageNotFound` page in `src/app/page-not-found/` (`<h1 tabindex="-1">` for focus
      after navigation, a short text, a link to Home – designed in DESIGN.md, "Not-found page":
      the `page-not-found` icon, its own markup rather than `ShowListEmpty`, D55);
      `{ path: '**' }` with a `title`, last in `app.routes.ts` (the router takes the first
      match); `showExistsGuard` (`CanActivateFn`, `ng generate guard shows/show-exists`) on the
      edit route – `true` when the store has the show, otherwise a `RedirectCommand` to a URL
      the `**` route catches, with `browserUrl: state.url` so the address bar keeps what the
      user asked for. Tests: the guard, the wildcard route, and the ShowEditor test that expects
      an empty form for an unknown id changes. Done 2026-11-10 (see §3), the centred text
      included.
- [x] Delete with confirmation: native `<dialog>` wrapped in an own component – `DeleteShowDialog`
      in `shows/`, opened with its `open()` from the editor's "Delete show" button (D59;
      DESIGN.md §2, "Edit / add page" and "Delete dialog"). The dialog deletes and emits
      `deleted`; the editor then goes to Home. Done 2026-11-11 (see §3), with new tokens
      (`--color-danger` darkened to `#FF453A`, `--color-danger-soft`, `--color-danger-fill`,
      `--color-text-soft`) and the icons renamed `close` and `delete`. The dialog's title is an
      `<h2>`, so axe's `heading-order` passes. The icon tile from DESIGN.md §2 is left out on
      purpose, and the bottom sheet on phones comes last, in the styling pass (D84).
- [x] Season and episode errors under both steppers (D83), the developer's task, picked up after
      delete. An error such as "Enter the episode too, or clear the season." sat under its own
      stepper, in a 136px column on a phone, four lines high. Done 2026-11-12 (see §3):
      `FormFieldErrors` (`app-form-field-errors`, `shared/form-field/form-field-errors/`) holds
      the error markup moved out of `FormFieldWrapper`, which uses it too;
      `errorsRenderedExternally` on the wrapper leaves its errors to the page; the editor puts
      `#seasonField` and `#episodeField` on the two fields and a `FormFieldErrors` for each under
      the steppers. `FormFieldErrors` checks `errorsVisible()` itself and has `display: contents`
      on its host, so no page repeats the condition and an empty one takes no `gap`. Tests by
      Claude and a line in DESIGN.md. New Angular: a component instance passed as an input
      through a template reference variable.
- [x] Custom pipe that formats progress as `S02 E05` (format from DESIGN.md) – the first step of
      the card's stepper (D145). _Done 2026-11-26:_ `ProgressPipe`, used by `EpisodeStepper`.
- [ ] Relative time in the show card's meta line ("Yesterday", "2 weeks ago" – DESIGN.md §2,
      "Show card"): a custom pipe on `Intl.RelativeTimeFormat`. The value changes as time passes
      while the input stays the same, so decide whether the pipe can be pure. Until then the card
      shows `updatedAt` with `DatePipe` (`d MMM`).
- [x] The card's episode stepper (D114; DESIGN.md §2, "Show card" and "Episode stepper on the
      card"; the mockups): the card's new shape – the poster slot as tall as the text column
      (**since D148 at the card's edge, as tall as the card**),
      title and meta at the top, the stepper at the bottom at the text's edge – and − · progress ·
      + as one quiet pill in place of the plus button. − is a command on the server,
      `POST /api/shows/{id}/previous-episode` (D146), sent through `ShowStore`'s queue with +
      (D120), or a + and a − can overtake each other; a failed − shows in the same alert (D121).
      The live region also announces a
      successful +, which C1 doesn't (D122). The placeholder
      cards (D113) follow the new shape. Tests: the − rules (S01 E01 to Not started with the
      status kept, disabled on Not started and on E01 of a later season), the labels, and no
      stepper on Finished and Dropped. _Done 2026-11-27._ Steps, from 2026-11-25:
  1. The progress pipe (`S02 E05`, "Not started"), pure, in place of the card's
     `lastWatchedDisplay`.
  2. The − rule as pure functions in `tracked-show.ts`, beside `getNextEpisodeRef`. Three
     outcomes – an earlier episode, Not started, or none – and `undefined` already means Not
     started, so "none" needs its own value. _Done 2026-11-26, as a boolean:_
     `canStepToPreviousEpisode` and `statusAllowsSteps` (D147) – the new progress comes from the
     server, and the label names the episode on the card.
  3. `POST /api/shows/{id}/previous-episode` (D146), beside `next-episode` in
     `ShowEndpoints.cs`: the developer types it, Claude hands over the code a step at a time
     (D106) and writes the integration tests – the rule, another user's show, and the show sent
     back unchanged when − can't be used. _Done 2026-11-26:_ the developer typed it, Claude moved
     the rules into `StepToNextEpisode`, `StepToPreviousEpisode` and `StatusAllowsSteps` on
     request (D147), and wrote the integration tests.
  4. − in `ShowStore`'s queue: the queue carries the id and the direction, + goes to
     `next-episode` and − to `previous-episode`, in order. The failure (D121) says which way.
     _Done 2026-11-26:_ `stepEpisode`, `episodeStepQueue`, `failedEpisodeStep` (D147).
  5. The card's new shape and the stepper (DESIGN.md, "Show card" and "Episode stepper on the
     card"): the per-status table, the touch areas, the labels with the title, `aria-disabled`
     on −. _Done 2026-11-27:_ the stepper's styling by Claude on request (2026-11-25), the labels
     with the title and `aria-disabled` on both buttons (2026-11-26), and on 2026-11-27 Finished
     and Dropped with plain text, written by the developer and Claude, and the shape of D148–D152
     by Claude on request – buttons as big as their touch area, the value at one width, the
     poster at the card's edge with its width following the card's, the title on two lines, every
     card as tall as one with a two-line title, no poster on a card too narrow for it, the
     stepper on the right on a wide card, and the sizes and the layout in one Sass file, shared
     with the placeholder cards (D152, D153).
  6. The live region: in the DOM before its text changes (as in `NumberStepper`), spoken after
     the server's answer to a press, never for a fetch again. _Done 2026-11-27,_ by Claude on
     request (D154): the store keeps the server's answer to the last step, `lastSteppedShow`, and
     Home reads it out – "Severance: last watched season 2, episode 6", or "Severance: not
     started" – from the answer itself, so a fetch again changes nothing.
  7. The placeholder cards (D113) in the new shape. _Done 2026-11-27,_ by Claude on request.
  8. Tests by Claude. _Progress:_ the − rule, the stepper's labels and disabled −, the store's
     queue in both directions, Home's − alert, and `previous-episode`'s integration tests
     (2026-11-26); no stepper on Finished and Dropped and their hidden text, in
     `show-card.spec.ts` (2026-11-27); and the live region – read out after the answer to + and
     to a − back to Not started, and nothing new on a fetch again with progress changed
     elsewhere, in `home.spec.ts`, and the last step forgotten at a logout (2026-11-27).
- [ ] Styling pass, put off on 2026-11-09 until the functionality is in. **The look is provisional
      (D103):** a proper visual design pass – colours, type, spacing, images – comes once the app
      does what it should, and may change much of DESIGN.md §1 and the mockups. The buttons' colours
      are part of it: on 2026-12-15, from the message after adding, the developer wasn't sure about
      the quiet accent button – the amber tint turns brown on grey – or the primary button; and
      `.button-secondary` could be transparent everywhere, as on the page it looks the same and on a
      surface, such as the delete dialog's Cancel, its dark background is harsh. The message after
      adding (D202) was kept with the secondary button after eight rounds of sketches, though the
      developer finds it grey and dull and the button large – the pass can give it colour. Until then: the header link, and the
      card's focus indicator – D51 asks for the global focus ring around the card, today the
      card's border turns accent. The steppers are done (2026-11-11): the host is the field, so
      the page no longer scrolls sideways at 320px (D28) – the overflow had also widened the
      mobile layout viewport, which kept the delete dialog from narrowing. At 320px the header's
      "Watch Tracker" and "Add show" wrap onto two lines (noted 2026-11-11). Page titles: no rule
      sizes `h1`, so every page's title is the browser's 2em (32px), not `--font-size-big`
      (noted 2026-11-10). A pulse on the placeholder cards, standing still under
      `prefers-reduced-motion` (D113). Ideas: glass for the bottom navigation and a sticky
      header, never for the cards (Apple: no glass in the content layer). Buttons: one attribute
      directive on `button` and `a` with a typed `variant` replaces the button classes (D82) –
      after delete, so the delete dialog's buttons start on the classes and move over with the rest.
      Last of all: the delete dialog as a bottom sheet that slides up on phones (D84).
- [ ] Route transitions, after the functionality: the Router's View Transitions support
      (`withViewTransitions()` in `provideRouter`, developer preview in v22), styled in the global
      styles. Start with a crossfade, then animate the page content only (a `view-transition-name`
      on it), maybe later morph the tapped card into the show page (the same name, `show-<id>`, on
      both), and the Search tab's icon into the search field (D98). Movement is skipped under `prefers-reduced-motion` (the Router doesn't do it on its
      own); keep it short, as the page doesn't respond while it plays. Browsers without the API
      just swap the page. angular.dev, "Route transition animations". _Progress:_
      `withViewTransitions()` is on, with the default crossfade.
- [ ] Tests alongside each task – mainly unit tests for the service/state logic, plus a component
      test or two. Claude writes them, the developer reviews them (D16, D17). Delete the CLI's
      `should create the app` smoke test once real tests exist.

**Done when:** I can enter my ~10 current shows on a phone-sized screen, update progress in one tap,
and the data survives a reload.
**Angular concepts:** components, `input()`/`output()`/`model()`, content projection
(`<ng-content>`), `host` bindings, attribute directives, `@if`/`@for`, `signal`/`computed`/`effect`,
Signal Forms, services and DI (incl. providing an abstraction), route parameters (component input
binding), pipes, reading tests written with TestBed + Vitest.

### NEXT

#### M2 – The app on my phone and laptop

Goal: the app runs at `https://watch.cseljehaug.no`, I use it on the Pixel every day, and the
phone and the Mac show the same list behind a login (D58). The frontend goes live first, on
localStorage, so real use starts early (D66); then come the backend, the new data layer and
login, and the shows typed in on the phone are typed in again (D66). Rewritten 2026-11-10 from
the decisions D60–D78.

In short: ASP.NET Core minimal APIs on .NET 10 with EF Core and PostgreSQL (D63); one container
on Fly.io that serves both the Angular build and `/api` from the same origin (D71, D72), the
database on Neon's free plan; email and password with ASP.NET Core Identity and a cookie session
(D70); online only (D62). Everything stays on `main` (D73).

**Order changed 2026-11-12 (D88): a walking skeleton first.** Claude writes B1, a minimal B2
(the `Show` entity, the first migration) and `GET /api/shows`, then D1 and D2, so production
runs the ASP.NET image – Angular still on localStorage – with one endpoint against Neon. Then
B3 (login, Claude), B4 (the other endpoints and migrations, the developer), C1, C2 and D3. The
original order paused the deploy button from C1 to D2, since from C1 Angular calls `/api` and
the nginx image has none; with production on the new image first, that pause is gone. **The
skeleton is done 2026-11-13** (D2), and B3, login, the same day; B5, set-password, and B4, the
show endpoints, 2026-11-16; next is C1.

**A. In use on the phone – frontend only, localStorage**

- [x] A1. From M1, before real use: delete with confirmation, and the steppers' overflow at phone
      width (the styling pass, D28). Done 2026-11-11.
- [x] A2. CI (D73): a GitHub Actions workflow, `ci`, that runs `npm run lint`, `npm test` and
      `npm run build` on every push to `main` and every pull request, and can be called by the
      deploy workflow (`workflow_call`). _Progress:_ `.github/workflows/ci.yml` and `.nvmrc`
      written by Claude 2026-11-11 (D79); lint, test and build pass on the committed code.
      With it, secure the public repo (D80): secret scanning and push protection on,
      and a `gitleaks` scan of the whole history. _Done 2026-11-11:_ both turned on, and
      `gitleaks` 8.30 found no leaks in the 29 commits or in the uncommitted changes.
- [x] A3. Dockerfile v1 (D65): a multi-stage build – Node builds Angular, nginx serves the build
      with `index.html` as the fallback for the app's routes – and a `.dockerignore`. Build it and
      run it locally with `docker run`. Replaces the Docker side quest. Done 2026-11-11, written
      by Claude (D81): `node:24-slim` builds, `nginx:1.30-alpine` serves, with `nginx.conf` in the
      root; built and run on the Mac, deep links and unknown URLs get the app. Port 8080 on the
      Mac is taken by another project, so run it with `-p 8090:80`.
- [x] A4. Fly.io (D72): an account (personal organization); `fly launch` with region `fra`, 256 MB,
      exactly one machine and `auto_stop_machines = "off"` in `fly.toml` (the default stops the
      machine when idle, which brings back cold starts); no dedicated IPv4. A `deploy` workflow
      started by a button (`workflow_dispatch`) that runs only from `main` after a green `ci`,
      with `flyctl deploy --remote-only`; an app-scoped deploy token (`fly tokens create deploy`)
      kept in 1Password and stored as the GitHub secret `FLY_API_TOKEN` (D74). Never `fly deploy`
      from the Mac – it builds the folder as it is, uncommitted changes included. _Progress
      2026-11-11:_ `fly.toml` and `.github/workflows/deploy.yml` written by Claude (D79) – by
      hand, with `fly apps create` instead of `fly launch`, which guesses at settings (1 GB by
      default). The first deploy needs `--ha=false`, or Fly starts two machines for a new app; the
      shared IPv4 comes with that deploy. setup-flyctl is pinned to a commit, since the deploy job
      holds the token. A3 and A4 go to `main` in one pull request, since the button only appears
      once `deploy.yml` is on `main`. Done 2026-11-11: the account, `fly.toml` and the workflow
      merged with A3; the token is in 1Password and the GitHub secret; the first deploy from the
      button (run 43001701977) started one machine with a shared IPv4 and IPv6, no dedicated IPv4.
- [x] A5. Domain: `fly certs add watch.cseljehaug.no`, the CNAME (and an `_acme-challenge` record
      if Fly asks for it) in one.com's DNS, `fly certs check`, and HTTPS works. Done 2026-11-11.
      The domain's DNS is edited in Uniweb's control panel (the name servers are one.com's,
      `ns01/ns02.no.brand.one.com`). Fly recommends A and AAAA records; the CNAME
      `watch` → `mwd30le.watch-tracker.fly.dev` (`fly certs setup` names the target) follows Fly
      if its addresses change (D72). Fly's ownership check wants an AAAA record on the name itself
      and doesn't follow the CNAME, so the TXT `_fly-ownership.watch` = `app-mwd30le` proves it –
      renewals need it too, so both records stay. No `_acme-challenge` record. Let's Encrypt
      certificate (ECDSA, 90 days, renewed by Fly); `/`, deep links and unknown URLs answer `200`,
      `http://` redirects to `https://`, `index.html` has `Cache-Control: no-cache`.
      `watch-tracker.fly.dev` reaches the same machine, but localStorage belongs to the address, so
      the app is used at `watch.cseljehaug.no` only.
- [x] A6. A home-screen shortcut from Chrome on the Pixel – and start using the app. Done
      2026-11-12: the shortcut is on the Pixel and the app tested there. Without a manifest it
      is a plain Chrome shortcut, opening in a tab with the address bar; installing comes with the
      PWA (E2). **It was in fact an app Chrome made without a manifest – see E2.**

**B. The backend, locally**

- [x] B1. `server/` (D76): `WatchTracker.Api` (minimal APIs, .NET 10) and `WatchTracker.Api.Tests`,
      with `WatchTracker.slnx` and `global.json` in the root (D85); `compose.yaml` in the root with
      Postgres only, on the same major version as the Neon project – 18, Neon's default since June
      2026; `/healthz` with `MapHealthChecks` that never touches the database (D75); JSON console
      logs in production; `ci` extended with `dotnet build` and `dotnet test`. _Progress
      2026-11-12:_ .NET SDK 10.0.404 installed on the Mac. After the install `/usr/local/share` was
      readable by root only, so `dotnet` failed with "Permission denied" until
      `sudo chmod 755 /usr/local/share`. The solution, both projects (D86), `server/.gitignore`,
      the C# indent in `.editorconfig` and `server` in `.dockerignore` are in; `dotnet build` and
      `dotnet test` pass from the root. The API runs on `http://localhost:5080`: one `http`
      profile in `launchSettings.json`, without the `https` profile (HTTPS is Fly's) or a browser
      on start – not 5000 or 7000 (macOS's AirPlay Receiver) nor 8080 (another project).
      `/healthz` answers `200 Healthy`, and every other request gets one log line – JSON in
      production – both written by Claude at the developer's request (D87). `compose.yaml` and
      the `api` job in CI by Claude (D88); Postgres 18.6 starts healthy locally. Done 2026-11-12:
      the `api` job is green on GitHub (ci #11). It shows inside the `ci` run, next to the
      Angular job – the Actions sidebar lists workflows (`ci`, `deploy`), not their jobs.
- [x] B2. EF Core with Npgsql (D63, D67, D68): a `Show` entity – an integer identity id, the owner,
      the editable fields, and `addedAt`/`updatedAt` set by the server; the first migration;
      `Database.Migrate()` at startup; a Development seed with a dev user and ~10 shows covering
      every status and the edge cases (not started, a long title, no service), its login in
      `appsettings.Development.json` as test values. _Progress 2026-11-12, the skeleton part
      (D88), by Claude:_ the `Show` entity without the owner, the first migration (`InitialCreate`),
      `Database.Migrate()` at startup, the seed's 10 shows without the dev user – both come with
      login (B3) – and `GET /api/shows`, open for now. Tried against Compose's `db`: `200` with
      the 10 shows, and a second start neither migrates nor seeds again. The first tests, by
      Claude 2026-11-12 (D90): `GET /api/shows`'s JSON shape and `/healthz` with the database
      down, with `WebApplicationFactory` and Testcontainers, replacing the placeholder (D86).
      _2026-11-13, with login (B3, D95):_ the dev user, made with the create-user command's code,
      and the seed moved from `UseSeeding` to after `Migrate()` – the user first, so B4 can give
      the shows an owner. _Done 2026-11-16 with B4:_ the owner, `UserId`, and the seed's shows
      given to the dev user.
- [x] B3. Login – Claude writes it when asked (D64, D70): Identity with a cookie that is `HttpOnly`,
      `Secure`, `SameSite=Strict` and lasts 60 days, sliding; a `401` instead of the redirect to
      a login page; Data Protection keys in the database (`PersistKeysToDbContext`), or every
      deploy logs everyone out; lockout after repeated failed attempts (`lockoutOnFailure`, D80); a
      create-user command; `POST /api/auth/login`,
      `POST /api/auth/logout` and `GET /api/auth/user`; no registration endpoint. Tests by Claude.
      Then the developer's user is created in production with the command through
      `fly ssh console` (moved here from D2). Keep in mind (D92): Fly's proxy compresses the
      API's responses, so no response body should hold a token next to input an attacker
      chooses – `SameSite=Strict` already keeps other sites' requests from carrying the cookie.
      _Done 2026-11-13_ (D93–D96), by Claude in three reviewed commits: `6ffef61` Identity, the
      cookie and the Data Protection keys, with the `AddLogin` migration; `5bcc947` the three
      endpoints, the fallback policy and the `Sec-Fetch-Site` check; `dfd0aeb` the create-user
      command and the dev user. Rehearsed in the Compose `app` profile; the `__Host-` cookie
      works on `http://localhost` in Chromium, which counts localhost as secure. Deployed with
      run 43448017791 after reading the SQL (five `CREATE TABLE`, four indexes, nothing altered),
      with v3's image ready for a rollback; `fly logs` shows `AddLogin` applied. My user was
      made through `fly ssh console`, the password typed by hand: pasting it failed, and a
      bracketed paste would have stored the terminal's markers with the password – fixed
      afterwards (D95) and deployed with B5, where pasting worked. Checked in production with `op read` into curl, so the
      password never showed: login `200`, `/api/auth/user` `200`, logout `204`, then `401`;
      without a login `/api/shows` is `401`, and a cross-site `POST` `403`. Nothing changes in
      the app yet – Angular still uses localStorage, and the login page comes in C2.
- [x] B4. The show endpoints – the developer writes them (D69): `GET /api/shows`, `POST /api/shows`
      (`201` with `Location`), `PUT /api/shows/{id}` with all of `EditableShowFields`,
      `DELETE /api/shows/{id}` (`204`) and `POST /api/shows/{id}/next-episode` (the D34 rule, now
      on the server). Every query is filtered on the logged-in user, so another user's show is a
      `404`; status, service and episode are validated. Tests by Claude (`WebApplicationFactory`
      and Testcontainers): ownership, `401` without login, next episode, validation.
      _Done 2026-11-16_ (D104–D106), typed in by the developer from Claude's code, one reviewed
      step at a time (D106), in four commits: `b7d2532` the owner, the `AddShowUser` migration
      and `GET` filtered on the user; `ac986d5` `POST` with validation, and `AngularListsTests`;
      `45ceb99` `PUT` and `DELETE`; then next-episode. The local database was reset with
      `docker compose down -v`, since its ten ownerless shows would fail the new foreign key.
      Every endpoint's tests were seen to fail with its rule broken in a copy of the code, never
      in the repo – the user filter left out, `Trim()` removed, `AddValidation()` or the
      attributes removed, the old service kept on a `null`, `DELETE` without the id, Dropped
      counted as Watching, a clock with 100 ns ticks, and so on. Deployed with run 43881362363
      after reading the SQL (a column, an index and a foreign key, nothing that can lose data):
      production's `Shows` table was empty (`[]` since D2, and nothing could add shows), so
      `AddShowUser`'s `NOT NULL DEFAULT ''` column and foreign key went through. Checked from
      the Mac: `/healthz` `200`, and `GET` and `POST /api/shows` without a login `401`.
- [x] B5. A `set-password <email>` command beside create-user – Claude writes it (D64, D96),
      before real data goes in (D3): the same hidden prompt; Identity checks the new password
      before anything changes; the new password renews the security stamp, so every other
      session ends within 30 minutes; it also lifts a lockout. Without it, a lost phone or a
      leaked password means editing the database by hand. Deployed together with create-user's
      paste fix (D95). _Done 2026-11-16_ (D97), by Claude in `086ce59`: the command, the prompt
      moved to `PasswordPrompt` for both commands, and three tests. Rehearsed in the Compose
      `app` profile with `expect` and a throwaway user, deleted afterwards: an unknown email,
      two different passwords, a too-short one, a pasted line with bracketed-paste markers and a
      pipe are all refused with exit 1 and nothing changed; on a locked account a new password
      works at once, the old one gets `401`, and the row has a new stamp, no `LockoutEnd` and no
      failed count. A cookie from before still works right after – the stamp is checked every 30
      minutes. The rebuilt image has no `appsettings.Development.json`; the local one from B3 was
      built before `dfd0aeb` left it out. Deployed with run 43838398026 – no migration,
      `fly.toml` or Dockerfile change since `dfd0aeb` – with the running release's image noted
      for a rollback. In production: a cookie saved first, then a new password made in
      1Password (the old one stays in the item's history) and set through `fly ssh console`,
      pasted at both prompts; login with it `200`, `/api/auth/user` `200`, and the cookie from
      before `401` once 30 minutes had passed.

**C. Angular against the API, the classic way (D57, D77)**

C1 and C2 go to production together: from C1 Angular reads `/api/shows`, which needs a login
since B3 (D93), and the login page is C2 – deployed alone, C1 would leave the app on the Pixel
with no shows. The new app no longer reads localStorage (D109), and the shows are typed in
again in D3 (D66). No screenshot of the Pixel's list first: the developer doesn't need it
(2026-11-24).

- [x] C1. `proxy.conf.json` for `ng serve` (`/api` → the API on the Mac, `http://localhost:5080`
      from `launchSettings.json` – the two must match). `ShowApi` – one method per
      endpoint, returning Observables – and `ShowStore` on top of it: the same signals plus a
      loading and an error state, updated from the server's answers; the API's types written by
      hand (D63). `ShowStorage` goes (D77). What has to change with it:
  - the guard (D53) waits for the store's first load;
  - Home freezes its order when the data first arrives, not in a field initializer (D36);
  - the editor shows "Saving…" and goes to Home after the server has answered (D49);
  - "next episode" taps go through `concatMap` and are never retried (D69);
  - the list is fetched again on `visibilitychange` (D69);
  - the delete dialog waits for the server (D59): while the request runs, "Delete show" is
    disabled and says so; a failed delete shows an error in the dialog and leaves it open; it
    closes and emits `deleted` only after the server has said yes.

  Tests with `HttpTestingController`, by Claude.
  _Progress 2026-11-17 (D107–D109), the developer's code with Claude as guide, one step per
  session:_ the proxy (`ef87b2c`, logged in from the console and `/api/shows` `401` before, `200`
  after); then `ShowApi`, the number id (`ShowId`, `ShowPostModel`), `ShowStore` on the API with
  a `status`, writes returning Observables, and `ShowStorage` and `LocalStorageShowStorage` gone –
  the list, adding, saving, deleting and next episode go through `/api/shows`. The tests were
  seen to fail with each rule broken in a copy of the code. Then the guard waits for the first
  load through `ShowStore.status$`, and sends to Home, keeping the URL, when it fails (D110).
  Then Home (2026-11-18): the order freezes when the list first arrives, with a `linkedSignal`
  (D111), and until then the page shows "Loading…" or the error with "Try again" (D112) – the
  error and "Try again" written by Claude on request. Then placeholder cards for the loading, with
  "Loading…" moved to the line under the title, a `--color-placeholder` token and the global
  `.card` and `.card-grid` (D113) – the styles and the shared classes written by Claude on
  request. Then the editor (2026-11-19): "Saving…" on Save with `aria-disabled` (D116), and a
  failed save caught in `action`, shown in the new `AlertError` below the buttons and scrolled
  into view, with Save as "Try again" (D117); `as number` gone – the button classes and
  `AlertError`'s cleanup written by Claude on request. Then the delete dialog (2026-11-19):
  "Deleting…" with Cancel, Close and Escape (`closedby="none"`) refused until the server has
  answered (D118), a failed delete shown in `AlertError` in the dialog, and a `404` counted as
  deleted in `ShowStore.delete` with `catchError` (D119) – the code for the waiting written by
  Claude on request, after the developer's first version. Then next episode (2026-11-19): one
  queue with `concatMap`, the `catchError` inside it and no retry (D120), a failure shown in an
  `AlertError` at the bottom of the window that can be dismissed (D121), and no waiting state on
  the card (D122) – the renames, the focus after "Dismiss", the floating placement and the global
  `.button-close` written by Claude on request. Then the refetch (2026-11-20): the store fetches
  again on `visibilitychange` when the app is visible, every fetch through one `switchMap`
  (D123); `status` became `initialLoad`, about the first load only, with `refreshHasFailed` for a
  failed fetch again, so a fetch again neither holds up the editor nor hides the list (D124); a
  write answered while a fetch is on its way starts it again (D125); and a failed refresh shares
  the floating alert with next episode, one line each and one "Dismiss" (D126) – the slot change
  in `AlertError` and the small fixes written by Claude on request. Checked at 320px in the app
  with a stand-in API: the fixed 9rem left the last card behind the alert, so the room now
  follows the alert's measured height through `AlertFloating` (D127), the code shown by Claude on
  request; a bar along the bottom on phones was drawn and turned down. Checked by hand against the
  API with DevTools' throttling and a delay in the `GET`. _Done 2026-11-20._
- [x] C2. Login in Angular (D70): a login page with Signal Forms and the server's `401` shown as an
      error, the logged-in user from `/api/auth/user`, a guard that sends to
      `/login?returnUrl=…`, an interceptor that turns a `401` into the login page
      (`catchError`), and logging out – from the account page (`/account`), reached by the
      account icon in the header (D98; DESIGN.md, "Account page" and "Login page").
      _Done 2026-11-24 in seven steps, one session each:_ the developer's code with Claude as
      guide, and the tests by Claude, each seen failing with its rule broken in a copy.
  1. `AuthApi` and `AuthStore` (2026-11-23, D128, `699d9fb`).
  2. The login page and the shared narrow column (2026-11-23, D129, D130, `d8e2c79`), and the
     tests pruned after it (D131, `691c156`).
  3. The guards, and both stores on a `BehaviorSubject` – after the login spec showed the guard
     reading the state from before the login (2026-11-23, D132–D134, `5647560`).
  4. `unauthorizedInterceptor`, which passes the `401` on to the caller (2026-11-24, D135,
     `67902c9`).
  5. `ShowStore` following `authState$` (2026-11-24, D136, D137, `23aaf28`).
  6. The account page and the header's account link (2026-11-24, D138–D140, `0d9dd47`).
  7. The wrap-up (2026-11-24, D141): checked by hand against the API by the developer – a fresh
     start with throttling, a reload on `/login`, `aria-current`, a blocked logout, Back after a
     logout, a `401` in use and a tab switch on the login page after it, all as expected; the
     logged-out start seen in the browser pane too, with only the brand until the check
     answered. The failure texts and the login/logout names made alike, a comment corrected
     and a test that repeated another removed – 197 tests.

  Written or shown by Claude on request along the way: the `BehaviorSubject`s, the
  interceptor's final code, the `account` icon, the account link's ARIA, the header's
  `linksVisible`, smaller cleanups in each step, and step 7's changes.
- [x] C3. Commit the classic version on its own (D57). _Done 2026-11-24 without a tag (D141):_
      the classic reads – `ShowApi.getShows()` through `ShowStore`'s `switchMap`, and
      `AuthStore`'s check – are in `main`'s history as C2's wrap-up commit leaves them, and E1
      rewrites them in commits of their own.

**D. To production**

- [x] D1. Dockerfile v2: Node builds Angular, the .NET SDK builds the API, and the ASP.NET runtime
      image serves both – the Angular build from `wwwroot` with `index.html` as the fallback, and
      `/api`. Test it locally with a Compose profile against `db`. Done 2026-11-12, written by
      Claude (D88, D91): the Dockerfile, `.dockerignore`, the `app` profile in `compose.yaml`, and
      in `Program.cs` the static files, the two fallbacks, compression and the GSS setting, with
      "Hello World!" gone. Run with the profile against `db`: `/`, `/shows/add` and
      `/index.html` give `index.html` with `no-cache`, `/api/shows` the seeded shows, `/healthz`
      `Healthy`, `/api/nope` a `404`; every file in `wwwroot` comes with its right type, the app
      runs as `app` (uid 1654), and every log line is JSON. Not deployed – that is D2, and the
      button waits until then. For D2: `fly.toml`'s `internal_port` goes from 80 to 8080 and its
      check from `/` to `/healthz`; Npgsql reads only `Host=…;Database=…` connection strings, not
      a `postgresql://` URL, so the Neon string kept in 1Password must be in that form.
- [x] D2. Neon (D72): a project in Frankfurt (`aws-eu-central-1`), its connection string kept in
      1Password and set with `fly secrets set ConnectionStrings__Default="$(op read …)"` (D74).
      The same Fly app moves to 512 MB with an HTTP health check on `/healthz` and replaces the
      nginx image – never two machines, or the bill passes the $5 waiver. Deploy, then create my
      user with the create-user command through `fly ssh console`. _Done 2026-11-13_ (D92),
      with Claude's `fly.toml` (D88): the Neon project – Postgres 18.6, the direct host – by the
      developer, the string in 1Password without the quotes Neon's C# snippet wraps it in,
      checked with an `awk` one-liner that prints only ok/FEIL, and set with
      `fly secrets set --stage`, so the nginx machine didn't restart for a secret it doesn't
      read. Before the deploy: the migration SQL read (two `CREATE TABLE`, nothing to lose, no
      `pg_dump`), and the rollback ready – v2's image from `fly releases --image` and the old
      `fly.toml` from `git show 10fc42b:fly.toml`, since the nginx image fails the new port and
      check. Deploy run 43393377209 (3 min 19 s). Checked in production: `/healthz` `200
      Healthy`, `/api/shows` `200 []`, `/`, `/shows/add` and `/shows/1/edit` get `index.html`
      with `no-cache`, `/api/nope` and `/main-old.js` `404`, `http://` redirects, `main.js` comes
      Brotli-compressed; `fly logs` shows only JSON, the one failed `SELECT` from
      `__EFMigrationsHistory`, the migration lock and `InitialCreate` applied, the app as uid
      1654; `fly scale show` one shared 512 MB machine in `fra`; the shows on the Pixel still
      there. **Creating my user waits for login (B3)** – there is no create-user command yet.
      _Done 2026-11-13 in B3._
- [x] D3. C1 and C2 go to production together; the developer deploys. No screenshot of
      the Pixel's list first – the developer doesn't need it (2026-11-24); the new app doesn't
      read localStorage (D109), and the shows are typed in again (D66). New in production:
      `provideHttpClient` with `unauthorizedInterceptor`, and the login cookie
      `__Host-watchtracker`, which needs HTTPS – so the first login on the Pixel is the first
      real test of both. On the Pixel, also try a `401` in use and a tab switch on the login page
      after it, as on the Mac in C2 step 7. Then log in on the Pixel and the Mac, type my shows in
      again, and check that a change on one shows on the other.
      ~~Then remove `LocalStorageShowStorage` and its tests.~~ Removed in C1 (D109).
      _Done 2026-11-25:_ deployed by the developer. Seen from outside without a login:
      `/healthz` `200`, `/login` and `/account` give `index.html` with `no-cache`,
      `/api/auth/user` and `/api/shows` `401`, and the bundle served has C2's login check and
      no localStorage. Checked by the developer on the Pixel: the app sends to the login page,
      the login works and holds after the app is closed and opened again; with
      `chrome://inspect` on the Mac (the Pixel on USB),
      `fetch('/api/auth/logout', { method: 'POST' })` and a tap give the login page with
      `returnUrl`, and a tab switch there sends no `/api/shows`. Logged in on the Mac too, the
      shows typed in again, and a change on one device shows on the other when the app comes
      back.
- [x] D4. ~~Make the repo public (D74), after scanning the whole history with `gitleaks`.~~ It has
      been public since it was created (D80); the scan and push protection moved to A2.
- [x] D5. Security headers (D96): `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`
      and protection against framing – production sends none (checked 2026-11-13). `UseHsts()`
      sends nothing behind Fly, which forwards plain HTTP: set the headers in a small middleware,
      through forwarded headers, or at Fly's edge if `fly.toml` allows it. A full CSP waits for
      Angular's inline styles. Its own session.
      _Done 2026-11-25 (D143):_ the four headers set in a middleware first in `Program.cs`,
      typed in by the developer from Claude's code, and one test by Claude – Angular's files,
      answered before every other step, carry all four – seen failing with the middleware moved
      below `UseStaticFiles` in a copy. 51 API tests pass. Committed by Claude at the
      developer's request (`f63f4ef`) and deployed by the developer. Checked in production:
      `/`, `/shows/add`, `main.js`, `/healthz`, a `401` from `/api/shows` and a cross-site
      `403` all carry the headers; every file `index.html` loads comes with its right type, so
      `nosniff` blocks none. `http://` gets Fly's `301` without HSTS, which browsers ignore
      over plain HTTP anyway.

**E. Last**

- [x] E2. Manifest and icons (D144): a web app manifest and the app's icons, so Chrome installs
      the app on the Pixel without a browser bar (which D52 counts on). No service worker: it and
      its two messages moved to Later, with reading without a connection (D144). Before E1
      (D142). Done 2026-11-25: installed on the Pixel from Chrome's menu, it opens without a
      browser bar, and login and the list work in it.
  1. The app icon, in a session of its own, designed with Claude and chosen by the developer:
     an `any` icon at 192 and 512 px and a `maskable` one for Android's shapes. _Done
     2026-11-25:_ a retro TV with play and a progress bar, black on amber, plus a 180 px iPhone
     icon, the favicon (SVG and ICO) and the header logo; the sources and the export script are in
     `docs/design/app-icon/`.
  2. The manifest, written by hand – `ng add @angular/pwa` adds the service worker too:
     `public/manifest.webmanifest` (names, `display: standalone`, start URL and scope, colours
     from the tokens, the icons), and `<link rel="manifest">` and a matching `theme-color` in
     `index.html`. Checked in DevTools → Application → Manifest with `ng serve`. _Progress
     2026-11-25:_ written by Claude on request, with the icons once they were committed;
     `index.html` also links the SVG favicon with the ICO as fallback and the iPhone icon. Both
     colours are `--color-background`, so the status bar runs into the header and the splash
     screen is the page's background; the short name is the full name, to be checked under the
     icon on the Pixel. The API serves `.webmanifest` as `application/manifest+json`.
  3. Deployed by the developer and installed on the Pixel from Chrome's menu, after removing
     A6's shortcut: no browser bar, and the app in the app drawer and the task switcher. _Done
     2026-11-25:_ A6's shortcut was an app Chrome had made without a manifest – named
     "WatchTracker" from `<title>`, `minimal-ui`, so a bar with title and address – and it has
     the same id as the manifest, so Chrome said the app was already installed. "Remove" on the
     home screen only took away the icon; it had to be uninstalled in Android's settings (found
     in `chrome://webapks`, which lists Chrome's installed apps and what they were made from).
- [ ] E1. Rewrite the reads to `httpResource` (or `rxResource` where a read needs operators),
      committed on its own (D57).
- [ ] E3. A demo account per visitor for the CV (D205), replacing the shared demo user (D165):
      a reader presses one button and tries the app with shows of their own for 7 days. Comes
      after M3's steps 3–5 and About with TMDB's credit, in production since 2026-12-17, and
      before the rest of M3; the link goes on the CV when it is done. As since B4 (D106), Claude hands over
      the backend code a step at a time and the developer types it in; the developer writes the
      Angular part. Tests by Claude alongside each step. In five steps:
  1. The API's demo account: `DemoExpiresAt` on `User` and its migration; `POST /api/auth/demo`,
     open, which makes the user, adds the demo shows from a list in code, logs in with a cookie
     that ends at `DemoExpiresAt`, writes one log line without the IP, and answers with the
     user; `UserModel` gets `demoExpiresAt`, left out for real users. The shows, picked with the
     developer, with services and episodes checked against TMDB and its ids and image paths
     taken from it – Watching: Severance (Apple TV+, S02 E05), The Expanse (Prime Video,
     S04 E03), Vikingane (NRK TV, S02 E04), Slow Horses (Apple TV+, S04 E01), The Last of Us
     (HBO Max, not started), Reacher (Prime Video, S02 E03); Want to watch: Better Call Saul
     (Netflix), Dark (Netflix), Succession (HBO Max); Finished: Breaking Bad
     (Netflix, S05 E16), Chernobyl (HBO Max, S01 E05), Andor (Disney+, S02 E12), Kampen om
     tungtvannet (NRK TV, S01 E06), Lost (Disney+, the last episode of S06); Dropped: Silo
     (Apple TV+, S01 E03). Tests: the new user gets the shows, and an expired demo cookie gets a
     `401`. _Done 2026-12-17_, typed in by the developer one piece at a time (D106), after Claude
     built it in a copy: `DemoExpiresAt` (`timestamptz`, null) on `User` with the migration
     `AddUserDemoExpiresAt`, and `UserModel(Email, DemoExpiresAt)`. `Demo/DemoShows.cs` builds the
     15 shows for a user, `UpdatedAt` 1–120 days back, so Watching starts with Severance. TMDB's
     ids and image paths were read off themoviedb.org's pages in `en-US`, never through the
     token; there Vikingane is "Norsemen" and Kampen om tungtvannet "The Saboteurs" – the
     Norwegian titles were kept, and Search ties them to TMDB's results by id – and Lost's S06
     has 17 episodes. `POST /api/auth/demo` makes `demo-<guid>@demo.invalid` with no password, so
     the login endpoint never lets anyone in as it, and `DemoExpiresAt` 7 days on; saves the
     shows; signs in with `IsPersistent`, `ExpiresUtc` at `DemoExpiresAt` and
     `AllowRefresh = false`; logs "Created a demo user." under `WatchTracker.Api.Auth.AuthEndpoints`;
     and answers `200` with the user. `Now()` moved from `ShowEndpoints` to `Data/Timestamps.cs`,
     as the endpoint returns `DemoExpiresAt` from memory. Found in the copy: Identity's security
     stamp check renews the cookie despite `AllowRefresh = false`, so `Program.cs` stops that
     (D207). Tests by Claude: `DemoTests` – a new demo is logged in with the 15 shows and every
     status, and its cookie is a `401` after 7 days even when used after 4 (`TestClock` as the
     app's `TimeProvider`); 74 pass, and each new one was seen failing on its own bug (six
     breaks in a copy). The packages went to 10.0.16 first, in their own commit.
  2. The cleanup: a `BackgroundService` that deletes demo users past `DemoExpiresAt` once an
     hour, and never a user without it. Tests: an expired demo goes with its shows; a live demo
     and a real user stay. _Done 2026-12-17_, typed in by the developer after Claude built it in
     a copy: `Demo/DemoCleanup.cs`, registered with `AddHostedService`, runs a round at start
     and then every hour on a `PeriodicTimer`. A round makes its own scope for the `DbContext`
     and deletes the users whose `DemoExpiresAt` has passed with one `ExecuteDeleteAsync` – a
     null never matches, and `ON DELETE CASCADE` takes the shows – and logs "Deleted {Count}
     expired demo users." when it deleted any. A failed round is logged and tried again next
     hour: an exception out of a `BackgroundService` stops the whole app. The user commands stop
     before `app.Run()`, so the cleanup never runs with them. Tried locally: a demo set expired
     with `psql` went at the next start, with the log line. Tests by Claude: `DemoCleanupTests`
     runs one round directly; 75 pass, and the new one was seen failing on four wrong
     conditions (real users too, every demo, none, the live ones).
  3. The guards: the rate limit per `Fly-Client-IP` on the demo endpoint (`429`), the ceiling on
     live demo accounts (`503`), for every user a title of at most 200 characters in
     `ShowPostModel` and the form and at most 1000 shows, and a per-user limit on the TMDB
     endpoints, sized by counting a real search's calls – each result fetches its details. The
     rate limits and the ceiling get their numbers in the step. The API goes to production no
     earlier than this step. _Done 2026-12-18_, with the developer's numbers (D208), typed in by
     the developer after Claude built it in a copy – the TMDB limit set to 300 in `Program.cs` by
     Claude at the developer's request. `AddRateLimiter` in `Program.cs` answers `429` with two
     fixed-window policies: "demo", 5 an hour per `Fly-Client-IP` (the connection's address
     when there is none, locally and in the tests), on `POST /api/auth/demo`; and "tmdb", 300 a
     minute per user id, on the `/api/tmdb` group, so search and details share it.
     `UseRateLimiter()` comes after `UseAuthorization()` – before the login, every user shared
     one counter. `AuthEndpoints.MaxLiveDemos` (100): the demo endpoint counts users with
     `DemoExpiresAt` ahead before making one and answers `503` at the ceiling.
     `ShowPostModel.Title` has `[MaxLength(200)]`, so `POST` and `PUT` answer `400` for `Title`;
     the developer added `maxLength(path.title, 200, …)` to `showFormModelSchema`, which Signal
     Forms also sets as the input's native `maxlength`. `ShowEndpoints.MaxShowsPerUser` (1000):
     `POST /api/shows` answers `409` when the user has that many; a full list can still be
     changed and emptied. Measured locally in the in-app browser with a demo: a search typed
     and scrolled to the end is 14–21 calls (`breaking bad`: 3 searches and 11 details), one
     read at the top about 6–15. Tests by Claude: the demo limit per address, the ceiling
     (`DemoCeilingTests`, its own class, as it fills the database), the TMDB limit per user,
     the title's 200 and 201, and the 1000th show and the next; 80 pass, Angular's 321 too, and
     the new ones were seen failing on thirteen breaks in a copy. Whether Fly's proxy replaces a
     `Fly-Client-IP` the client sends itself – Fly's docs don't say – was checked in production
     in step 5: it does.
  4. Angular: "Try it without an account" on the login page, with no text about the app, through
     `AuthApi` and `AuthStore`, and errors for `429`, `503` and the rest. A card at the top of
     Watching, like Search's tip (D203): the demo is the visitor's own, nothing they do is seen
     by others, and the date it is deleted; "Got it" closes it, remembered in `localStorage` for
     that demo account. The account page shows "Demo account" and the date in the email's
     place. The look is the developer's, within DESIGN.md (D26). When the cookie expires, the
     `401` handling from C2 already sends to the login page. _Done 2026-12-18_, the look chosen by
     the developer from sketches drawn into the running app (D209). Written by the developer with
     Claude as a guide: `demoExpiresAt?` on `UserModel`, `AuthApi.demo()`, `AuthStore.startDemo()`
     and `getLoggedInUserOrNull()`; on the login page a secondary "Try it without an account"
     under the form after an "or" divider, outside `<form>`, with "Starting demo…", a guard
     against a second press (no form to refuse it), and its own error alert under it – "Too many
     demos from your network. Try again in an hour." (429), "The demo is full right now. Try
     again later." (503), "Couldn't start the demo." – each action clearing both alerts;
     `DemoTipStore` (`src/app/home/`), one `localStorage` key holding the email of the demo that
     closed the tip, with `isDismissedFor` and `dismissFor`; and Watching's `demoTipExpiresAt`
     and `dismissDemoTip()`, which moves focus to the page's `<h1>`. Written by Claude at the
     developer's request: `DemoTip` (the card, which takes only the date), the refactor to one
     `loggedInUser` in `Home`, and the account page's "Demo account" with the date. Tried
     locally in the in-app browser: the card at four widths, "Got it", and the account page.
     Tests by Claude: `startDemo` in `AuthStore`; on the login page a demo going to Home, one
     demo for two presses, the message for 429, 503 and 500, and only the last try's alert;
     `DemoTipStore` per demo and with storage blocked; Watching's tip with its date, and "Got
     it" closing it for good with focus on the heading; the account page's "Demo account". 333
     pass, and each new one was seen failing on its own bug (nine breaks in a copy). A test that
     a real user sees no tip was dropped: the tip needs the date, which a real user doesn't
     have, so no small change made it fail (D131).
  5. Deployed and tried in production: a demo on the Pixel and one on the Mac don't see each
     other, and the cleanup's deletions show in `fly logs`. Then the README for readers of the
     CV: what the app is, the link, two or three screenshots – Watching on the phone, Search on
     a wide screen – how it is built, and a few lines on how it was made, true to what PLAN.md
     records: the developer wrote the Angular code with Claude as a guide and reviewer, writing
     the tests and some smaller pieces when asked. Then the link goes on the CV. **D210: the
     README has no screenshots and no section on how it was made.**
     _Progress 2026-12-18:_ the API part brought forward, before step 4, as step 3 allowed it.
     Steps 1–3 deployed by the developer (`97fe0c3`) after reading the migration's SQL – one
     nullable column, so no dump – and tried in production: `/healthz` healthy, the migration
     ran, the developer's own login and list unchanged; a demo made from the console in a private
     window on the Mac had the 15 shows with posters and `Created a demo user.` in `fly logs`;
     a second demo in another browser saw only its own shows. Six demo calls with curl from the
     same network, each under a made-up `Fly-Client-IP`, answered `200` three times and then
     `429`: Fly's proxy replaces the header with the client's address, so the limit per address
     can't be dodged (D208). Left: the cleanup's first deletions in `fly logs` when those demos
     expire on 2026-12-25, the Pixel's demo through the button after step 4, the README and the
     link on the CV. The logs before the deploy also showed a scanner trying `.env`,
     `phpinfo.php` and key files: paths that look like files get the fallback policy's empty
     `401`, others Angular's `index.html`, so nothing is there to find.
     _Progress 2026-12-21:_ step 4 deployed by the developer on 2026-12-18 (the deploy workflow
     right after `6bd5021`) and tried on the phone; the developer has updated the CV. The README
     rewritten by Claude at the developer's request: what the app is in plain words, said to the
     reader ("you") and never about the developer ("I"), the link
     and the demo, what it does, how it's built, and how to run it locally, now with the API,
     the TMDB user secret and `dotnet test`; "early development" and "later Docker" gone, and
     TMDB's terms' sentence at the end. The first draft had two screenshots and a section on how
     it was made; the developer took both out (D210). Left: the cleanup's first deletions in
     `fly logs` when the demos from 2026-12-18 expire on 2026-12-25; `fly logs` shows only recent
     lines, so it is looked at that day.
- [ ] Tests alongside each task (D16, D17, D64).

The rest of M1 – status tabs (now Library, D99), the pipes, the styling pass, route transitions – can be woven in at
any time; it doesn't block M2. The order from 2026-11-25 is in D145.

**Done when:** the Pixel and the Mac show the same list at `https://watch.cseljehaug.no` behind a
login, a show marked on the phone shows on the Mac, a deploy is one button after a green CI, the
app is installed on the Pixel, and it costs 0 kr a month (Fly's bill under $5).
**Angular concepts:** `HttpClient` and Observables, RxJS operators (`catchError`, `concatMap`,
`fromEvent`), `toSignal`, interceptors, async guards, the CLI proxy, `HttpTestingController`,
`httpResource`/`rxResource`, and the web app manifest.

#### M3 – Search and show details (TMDB)

Designed 2026-11-16 (D98–D103): DESIGN.md §2 and every screen and state in
`docs/design/mockups/screens.html`.

Five steps first, each deployed on its own (D171):

- [x] 1a. The API's TMDB search (D170). Done 2026-12-03, typed in by the developer one piece at a
      time (D106). `TmdbClient` (`server/WatchTracker.Api/Tmdb/`), a typed `HttpClient` with
      TMDB's address, the token as a bearer and a 10-second timeout, asking in `en-US` (D174);
      `GET /api/tmdb/shows?query=…`, which returns TMDB's first page – at most 20, in TMDB's
      order – as `TmdbShowModel`s (a positional record, as the other models): TMDB id, title,
      first air date (left out when TMDB sends `""`), countries and both image paths, and a `500`
      when TMDB fails or doesn't answer. `HttpClient`'s log lines at Warning, so a search is still
      one line (D75). The token is a user secret locally (`dotnet user-secrets init` added a
      `UserSecretsId` to the `.csproj`) and the Fly secret `Tmdb__ReadAccessToken`, staged before
      the deploy; the app doesn't start without it, nor with an empty one
      (`string.IsNullOrWhiteSpace` rather than `??`: a mistyped `op read` once stored `""`, and
      `??` would have let it through to a `500` on every search). Tried locally: Severance, and
      Law & Order, whose `&` reached TMDB whole – TMDB matches every title a show has, alternative
      ones too, so weak matches come last and are kept. Tests by Claude: `FakeTmdb` stands in for
      TMDB in `ApiFactory`, with a test token, and `TmdbEndpointsTests` checks that a login is
      required, that the query with an `&` and the token reach `/3/search/tv`, and that TMDB's
      fields become the API's; 63 pass, and each new one was seen failing on its own bug (seven
      breaks in a copy). Deployed the same day (`3f69930`) and tried in production: logged in as
      the demo user, `query=breaking` gives TMDB's 20 results in 238 ms; without a login it is a
      `401`; and `fly logs` has one line per search, without the query and without
      `HttpClient`'s lines.
- [x] 1b. The API's TMDB details (D172, D173, D176, D177). Done 2026-12-03, typed in by the
      developer one piece at a time. A real call first, by the developer:
      `append_to_response=watch/providers` works, so it is one call; Helt ramme sporter (112306)
      has Strim in `flatrate` and NRK TV in `free`, a list the country lacks is missing rather
      than empty, and `display_priority` holds across the lists. `TmdbClient.GetShowAsync` asks
      `/3/tv/{id}?append_to_response=watch/providers&language=en-US` and reads the status before
      the body; `GET /api/tmdb/shows/{tmdbId:int}` returns the number of seasons and episodes,
      the last air date and TMDB's status (D175), and Norway's streaming services, each with its
      type – `subscription`, `free` or `ads` – and the cheapest kept when a service is in two
      lists (D176), never rent, buy or the channel; a `404` when TMDB has no such show (D177);
      and `Cache-Control: private, max-age=3600` on a `200`. Tried locally: Helt ramme sporter,
      Breaking Bad, and an unknown id's `404`. Tests by Claude: `FakeTmdb` got a status code,
      and `TmdbEndpointsTests` checks the details' login, request, mapping, empty list, `404` and
      cache header; 69 pass, and each new one was seen failing on its own bug (twelve breaks in
      a copy). The show page and D102 add what they need to the same endpoint later.
- [x] 2. The search page, reading only (D100, D172, D173): `/search?q=…`, results as you type
      (debounced, `replaceUrl`), your own shows first, loading, no results and error, and "Add
      manually" in three places. A result shows the poster, title, first year and country at
      once; its line with the streaming services in Norway and the seasons and episodes comes
      from 1b when it scrolls into view – `@defer (on viewport)` around a part with an
      `httpResource` – with its room kept while it loads, "Not streaming in Norway" when there
      are none, and no line when the fetch fails. JustWatch is credited on the page. How the
      years are shown – "2023–2025", or running – is decided here (D175), and whether the country
      is shown at all: the developer doubts its worth beside the year (it is in the API either
      way, and in DESIGN.md's result and button names today). So is how a service's type is
      shown – free, with ads or subscription (D176); DESIGN.md's line has names only today.
      Search's item in the bottom navigation, disabled until then (D168), becomes a link.
      _Progress from 2026-12-04:_ the route and the page (`src/app/search/`), Search in the bottom
      navigation, and `SearchField` (D178–D180): `q` in the address 300 ms after typing, at once
      on Enter and when cleared, and focus on the field. Tests by Claude: `search-field.spec.ts`
      and one in `app.spec.ts`; 237 pass, and each new one was seen failing on its own bug (seven
      breaks in a copy). On 2026-12-05 the results (D181, D182): `TmdbApi`
      (`src/app/tmdb/`) with `search(query)`, an `httpResource` on `/api/tmdb/shows`, and the
      type `TmdbShow`; `Search` trims `q` into `query`, and keeps `searchResource` and `results`;
      a `state` – `idle`, `searching`, `failed`, `no-results` or `results` – picks what is shown,
      with the status line always in the DOM and the empty states from `ShowListEmpty`. Tests
      by Claude: `search.spec.ts`; 243 pass, and each new one was seen failing on its own bug
      (eight breaks in a copy). The same day the result (D183, D184): `Search` in a centred
      column as wide as the add page; `SearchResults`, a list under each other; and
      `SearchResult`, built like the card – the poster's place at its edge, 5rem wide (the
      card's `$thumbnail-min-width`) and at least 2:3 tall, the title as an `<h2>` that is never
      cut, and the first year in a `<time>` with the whole date. No new tests: nothing in it can
      break unnoticed. On 2026-12-06 the poster (D185): `tmdb-poster-loader.ts`
      (`src/app/tmdb/`) with `tmdbPosterLoader`, which asks for the smallest of TMDB's poster
      widths that is wide enough – `w185` without a width, never more than `w780` – and
      `provideTmdbPosterLoader()`, which gives a component the loader and those widths as
      `IMAGE_CONFIG`'s breakpoints. `SearchResult` provides it; its `<img>` is `NgOptimizedImage`
      in `fill` mode with `sizes="5rem"` and `alt=""`, only when the show has a poster, and the
      first result's has `priority`. A preconnect to `image.tmdb.org` in `index.html`. Tests by
      Claude: `tmdb-poster-loader.spec.ts`; 247 pass, and the new one was seen failing on each
      of five breaks in a copy. The results keep their fade (D186). On 2026-12-07, after trying
      the posters on the phone, the result's shape (D187): the card's, built as its content
      comes – the details line here, "In your list" in the row at the bottom with your own shows,
      and the buttons, the card's poster width and the buttons beside the text on a wide result
      in step 3. The same day the placeholder rows, written by Claude when asked:
      `SearchResultsSkeleton`, four rows in a result's shape while it searches, `aria-hidden`;
      `_search-result-layout.scss` holds the list's and the result's layout as two mixins, which
      `SearchResults`, `SearchResult` and the rows include, as the card's do (D153). No new tests:
      nothing in them can break unnoticed. The details line's form the same day (D188): "2019–2022"
      and "2020–" for a running show, the seasons, the services by name with "(free)", and the
      services' line kept empty while it loads and when it fails. A second round the same day,
      from more sketches (D189): the years and the seasons in two tones instead of a dot, up to two
      genres by short names on a line of their own, "In your list" as a label with the episode
      beside it, no rating in a result, and no dots anywhere in the app – the card's meta line
      too, which Claude changed the same day when asked: the service in the text colour, the date
      muted. The same day the API's search answers with the genres' names, written by
      Claude when asked: `TmdbGenres` maps TMDB's `genre_ids` to TMDB's names, and
      `TmdbShowModel` has `genres`; short names of the app's own were tried and dropped (D190). Tests by Claude: one in `TmdbEndpointsTests`; 70 pass, and the new one was
      seen failing on each of five breaks in a copy. Then the genres line: `SearchResult` shows
      all of a show's genres on a line of their own, wrapping, and none when it has none (D191),
      and the placeholder rows have a bar for it, written by Claude when asked. No new tests:
      nothing in it can break unnoticed. On 2026-12-08 and 09 the details line's first two
      parts: `TmdbShowDetails` (`src/app/tmdb/`), with TMDB's six statuses as the type
      `TmdbShowStatus` and the services as `TmdbStreamingService`, and `TmdbApi.details(tmdbId)`,
      an `httpResource` on `/api/tmdb/shows/{tmdbId}`; and the lines' text in
      `tmdb-show-format.ts` – `toYears`, `toSeasons` and `toServices`, each taking the
      details or nothing before they come. A show counts as running for `Returning Series` and
      `In Production` only, so a status TMDB adds is shown as ended. Claude fixed `toServices`,
      `toYears` and `toSeasons` when asked. Tests by Claude: `tmdb-show-format.spec.ts`;
      262 pass, and each new one was seen failing on its own bug (sixteen breaks in a copy).
      The same day the details line itself: `SearchResultDetails` (`src/app/search/`), started by
      the developer and finished by Claude when asked, fetches the details with
      `TmdbApi.details` and shows the three lines – the years in the text colour and the seasons
      muted, the genres, and the services, a line that keeps its height empty (`min-height: 1lh`).
      `SearchResult` wraps it in `@defer (on viewport)`; the `@placeholder`, written by Claude when
      asked, shows the first year, the genres and the services' line empty, with the same classes
      from a `details` mixin in `_search-result-layout.scss`, so nothing moves when the part
      comes (D192). The part is a lazy chunk of its own. Tried by the developer: only the results
      in view fetch their details, and more as they scroll in. No new tests: in TestBed the
      viewport trigger never fires, and `search.spec.ts`'s `verify()` fails when a result fetches
      at once – as three of its tests did before the `@defer`. On 2026-12-09 how your own shows
      come into Search was settled in a round of questions (D193): matched in the browser in
      `ShowStore`'s list by the start of a word of the title, all of them first in the one list,
      best match first, with the label and no TMDB lines until step 3 merges a show with TMDB's
      id into its TMDB result. On 2026-12-10 your own shows came (D193): `matchShows`
      (`src/app/search/match-shows.ts`), a pure function written by Claude when asked, which
      lowers the case, leaves out apostrophes and reads anything else but letters and digits as a
      space; `ShowStore.sortedShows`, latest changed first; and `SearchResultOwnShow`, finished by
      Claude when asked – the empty poster place, the title linking to the edit page, and the
      label from `toStatusLabel` with the episode for Watching and Dropped, read out once as "In
      your list: Watching, season 4, episode 12". The card's stretched link, focus and hover are
      a mixin, `link-over-card` in `_show-card-sizes.scss`, which the card and your result
      include. `SearchResults` holds both kinds in one list and shows none when it would be
      empty; `Search` shows your matches while it searches, above the error and with TMDB's,
      counts both in `resultCount`, and is still searching until your list has come. Tests by
      Claude: `match-shows.spec.ts`, `search-result-own-show.spec.ts` and five in
      `search.spec.ts`; 284 pass, and each new one was seen failing on its own bug (27 breaks in
      copies). "Add manually" and JustWatch's credit were settled from a sketch the same day
      (D194). Then the rest of the search page: `ShowEditor` fills in the title from `?title=` in add
      mode, an input the router sets, `undefined` without one; `Search` has "Add manually" on the
      status line from the first query, the empty states' buttons, "Can't find it?" and the
      credit, its no-results button on one line with a long query cut short, and a long query
      wraps in the empty state's heading (`overflow-wrap: anywhere` on `ShowListEmpty`'s `h2`).
      The template and styles were finished by Claude when asked. "Add show" in the header and
      Watching's empty state go to Search, and the add page's Cancel back to it (D195). Tests by
      Claude: one in `show-editor.spec.ts`; 285 pass, and the new one was seen failing on two
      breaks in a copy. Deployed 2026-12-10 (`f1c21c4`) and tried in production by the
      developer. _Done 2026-12-11._
- [x] 3. Adding from Search: a migration with `TmdbId`, `PosterPath` and `BackdropPath` on
      `Show` (D115), the two icon buttons (Want to watch, Watching), the result switching to "In
      your list", a show of yours with TMDB's id merged with its TMDB result (D193), the message after adding – its "Set progress" goes to the edit page until the
      show page exists – and the first-visit tip in `localStorage`.
      _Progress from 2026-12-11:_ in six pieces (D196). Piece 1, the API: `Show` has `TmdbId`,
      `PosterPath` and `BackdropPath`, all nullable, from the `AddShowTmdb` migration (three
      columns, nothing that can lose data); `POST /api/shows` takes them, with a `tmdbId` below 1
      a `400`, and every answer returns them, left out when null; `PUT` keeps what is saved, so a
      save on the edit page can't clear them. Typed in by the developer one piece at a time.
      Tests by Claude: three in `ShowEndpointsTests`; 72 pass, and each new one was seen failing
      on its own bug (six breaks in a copy). Piece 2, the buttons and the shape (D187), written by
      Claude when asked, from the developer's sketch 4a: `bookmark` in `SvgIcon`; in `SearchResult`
      the bookmark, outlined, and the plus, quiet accent, icons only, named "Add Severance (2022) to
      Watching" from `toStatusLabel`; and in `_search-result-layout.scss` the result as a container,
      the card's poster width, and an `actions` mixin – the buttons in a row at the bottom, each
      half of it, and from 26rem beside the text (derived as the card's D151 limit). The
      placeholder rows keep the buttons' room, empty, and the poster's `sizes` is `7rem`.
      The buttons don't add yet. Deployed the same day (`8790794`) to try the shape on the phone.
      There a result with buttons is taller than a 2:3 poster, so the poster is cropped at the
      sides (about a quarter of it), never stretched – `object-fit: cover`, checked with a test
      image – and the developer kept it so. Piece 3, adding (D197), written by the developer with
      fixes by Claude when asked: `TrackedShow` has `tmdbId`, `posterPath` and `backdropPath`;
      `SearchResult` emits `add` with the status from `addTo(status)`, which does nothing while
      `saving`, when both buttons are `aria-disabled`; `SearchResults` passes up an
      `AddShowRequest` – the result and the status – and gives each result `saving` from
      `tmdbIdsBeingAdded`, a `ReadonlySet`; `Search.addShow` puts the id in the set, adds through
      `ShowStore.add` with `await firstValueFrom`, keeps a failure in `failedAddRequest` and takes
      the id out in `finally`; a failure shows the floating error alert, "Couldn't add See to
      Watching.". Tests by Claude: four in `search.spec.ts`, with a `ResizeObserver` stub for the
      alert; 289 pass, and each new one was seen failing on its own bug (eleven breaks in a copy).
      Until piece 4 a show added from Search shows twice: as yours, by its title, and as TMDB's,
      with the buttons.
      Piece 4, the merge (D198), from 2026-12-14: the label is its own component,
      `SearchResultStatus` (`search-result-status.ts`), moved out of `SearchResultOwnShow` by
      Claude when asked, with its test; `SearchResultOwnShow` shows the stored poster, and the
      poster's `position`, `overflow` and `object-fit` are in the `layout` mixin; `toSearchItems`
      (`search-items.ts`), a pure function written by Claude when asked, makes one list of
      `SearchItem`s – `source: 'own'` with an `ownShow`, or `source: 'tmdb'` with a `tmdbShow` and
      maybe an `ownShow` – the own matches first, each as its TMDB show when TMDB has it, then
      TMDB's others with the own show that has their id, and no TMDB show twice; and, written by
      Claude when asked, `SearchResults` draws that list in one `@for`, tracked by
      `toSearchItemKey`, which stays the same for a TMDB show as it is added; `SearchResult` takes
      an `ownShow` and then shows `SearchResultStatus` instead of the buttons and links its title
      to the edit page (`link-over-card`); the wide layout first put only the buttons beside the text;
      and `Search` counts the list, with the own matches alone while TMDB searches or fails.
      Tests by Claude: `search-items.spec.ts`; 302 pass, and each new one was seen failing on its
      own bug (six breaks in a copy). The same day, written by Claude when asked: `Search` keeps
      the own matches' ids in a `linkedSignal` whose source is the query and the list's first
      load, and whose computation is `untracked` – a `linkedSignal` tracks what its computation
      reads, so without it an added show would match again and move first – and maps them to the
      shows as they are now; and `SearchResult` moves focus to its title in an
      `afterRenderEffect` once the status replaces the buttons, only after a press. Tests by
      Claude: four more in `search.spec.ts` – the merged result counted once with TMDB's lines,
      the status where the result is, focus on the title, and the added show first at the next
      query; 306 pass, and each new one was seen failing on its own bug (nine breaks in a copy).
      A known edge: a refresh that takes the first own match away makes another result first,
      and `NgOptimizedImage` then logs, in development only, that `priority` changed.
      After trying it on a laptop the same day: a wide result grew when its show was added, as
      the label went under the text. Now the label takes the buttons' place (D200), in a column as
      wide as the widest label, from 30rem; the mixin is `buttons-or-status`, and your own result
      alone has its title in a `.result-text` too. Measured with the real CSS at 390, 460, 520
      and 592px: the same height before and after adding at each.
      On 2026-12-15, in the step 4 session, after the developer saw a show of theirs grow when
      TMDB's answer came – for a query whose first page lacked it, and at every key press, as
      `results()` is empty while TMDB searches – your matches stay your own (D201):
      `toSearchItems` leaves TMDB's copy out instead of merging; the details endpoint also returns
      `firstAirDate` and `genres`, typed in by the developer, with `TmdbDates.OrNull` for TMDB's
      empty dates written by Claude when asked; and, written by Claude when asked,
      `SearchResultOwnShow` shows `SearchResultDetails` for its own TMDB id in `@defer (on
      viewport)`, which takes the first air date and the genres from the details when the search
      gave none and keeps their lines empty until then. Tests by Claude: the details' mapping
      tests in `TmdbEndpointsTests` check the two fields (72 pass; three breaks in a copy);
      `search-items.spec.ts` has one test for the new rule in place of three for the merge, and
      the merged result's test in `search.spec.ts` went, as it now only failed with others;
      305 pass, and the new one was seen failing on two breaks in a copy. Tried by the developer
      the same day, with a screen recording: the own results' lines came, went when TMDB
      answered, and came back, at every key press – `Search` had one `SearchResults` per state in
      its `@switch`, so going from searching to results made every own result anew, with a new
      details call. Now one list stands outside the `@switch`, written by Claude when asked. Test
      by Claude: one in `search.spec.ts`, that an own match's result is the same element after
      TMDB answers; 306 pass, and it was seen failing on the per-state lists in a copy.
      Piece 5, the message after adding, was settled the same day from sketches (D202), in five
      steps: (a) the raised surface as a token, from the mockup's `--mock-raised`; (b) `Search`
      keeps the added show – `ShowStore.add` answers with it – clears it at every press, and draws
      the message in a `role="status"` wrapper that is always there; (c) the message as its own
      component in `search/`, with the title, the status, the link and the spoken sentence, floating
      through `AlertFloating`, `--spacing-half` from the sides on phones; (d) the timer – 10
      seconds, paused while hovered or focused, started again when left and by a new add – with
      signals and `setTimeout`, or RxJS's `timer` and `switchMap` as an exercise; and (e) tests by
      Claude with fake timers, and trying it on the phone and the laptop.
      Steps (a)–(c) were done the same day: the token, `--color-surface-raised`, by the developer;
      and, written by Claude when asked, `Search`'s `addedShow` – the show `ShowStore.add` answers
      with, cleared at every press – in a `role="status"` wrapper outside the `@switch`, and
      `AddedShowMessage` (`added-show-message.ts`), which floats through `hostDirectives:
      [AlertFloating]`, says its sentence in a `visually-hidden` span, and links to the edit page
      with `button button-secondary` on its own colour. Its look took five more rounds of sketches
      (D202). Checked with the real CSS at 320 and 390px and on a laptop; 306 tests pass, none new
      yet – the message's come with the timer.
      Step (d), the timer, written by Claude when asked on 2026-12-16: `AddedShowMessage` keeps
      `hovered` and `focused` from `mouseenter`/`mouseleave` and `focusin`/`focusout` in `host`, and
      an `effect` starts a 10-second `setTimeout` whenever neither holds it, cleared in `onCleanup`;
      it emits `expired`, and `Search` clears `addedShow`. Tests by Claude: three in
      `added-show-message.spec.ts` with fake timers – 10 seconds, and held by hover or focus, then
      the whole 10 seconds again – and three in `search.spec.ts` – the live region there before the
      message and its sentence, the message gone on `expired`, and the alert alone when a later add
      fails; 312 pass, and each was seen failing on its own bug (eight breaks in a copy). Tried by
      the developer on a laptop the same day: a box only as wide as a short title stood alone on a
      wide screen, so it is now from 28rem up to the results' width and 8px past them (D202),
      written by Claude when asked; the 10 seconds were kept. Left: trying it on the phone.
      Piece 6, the first-visit tip (D203), on 2026-12-16: `SearchTipStore` (`search-tip-store.ts`),
      written by the developer, keeps whether the tip was dismissed in `localStorage` under
      `watch-tracker.search-tip-dismissed`, and hides it on `dismiss()` even when storage is
      blocked; `SearchTip` (`search-tip.ts`), begun by the developer and finished by Claude when
      asked – the icons as spans with hidden names, the add buttons' look shared with the result
      through `_add-buttons.scss` – stands in `Search` in place of the empty state until "Got it",
      which moves focus to the search field, written by the developer. Tests by Claude: two in
      `search-tip-store.spec.ts` and one in `search.spec.ts`; 315 pass, and each was seen failing on
      its own bug (seven breaks in a copy). Left: trying it in the app.
      Deployed by the developer with steps 4 and 5 and About, and tried on the phone: all as
      meant. _Done 2026-12-17._
- [x] 4. Posters on the card (D115): `NgOptimizedImage` with a TMDB image loader, and the
      show's initials where there is no poster (the slot says "N/A" today). Shows typed in by
      hand get theirs by being added again from Search, or with "Find on TMDB" later.
      _Progress from 2026-12-14:_ settled with the developer (D199): the initials from the first
      letter or digit of the title's first two words, shown when there is no poster or its file
      fails, grey while it loads, and `priority` on the first card. On 2026-12-15, written by
      Claude when asked: `toInitials` (`src/app/shows/show-card/show-initials.ts`); in `ShowCard`
      the poster – `NgOptimizedImage` in `fill` mode with `provideTmdbPosterLoader()`,
      `sizes="7rem"`, `alt=""` and `object-fit: cover` – and the initials where there is none or
      its file fails, with `(error)` keeping the failed path in a signal; and `[priority]="$first"`
      from `ShowList`. The card keeps the `priority` it got first (`posterPriority`, a
      `linkedSignal` that returns its previous value): a show started at the top of Want to watch
      moves to Watching, the next card becomes first, and `NgOptimizedImage` throws in development
      when `priority` changes – seen in a test before the fix. The initials' look was chosen by the
      developer from drawings with the card's real CSS, after trying the cards on a laptop in four
      columns: `--font-size-big` and regular – at 600 they were the loudest text on the card – with
      `letter-spacing: 0.06em`. Tests by Claude: `show-initials.spec.ts` and two in
      `show-card.spec.ts`; 308 pass, and each new one was seen failing on its own bug (fourteen
      breaks in copies). Left: trying it on the Pixel, and the deploy, with step 3 or after it.
      Deployed by the developer with steps 3 and 5 and About, and tried on the phone: all as
      meant. _Done 2026-12-17._
- [x] 5. The header's search field from 48rem (D98).
      _Progress from 2026-12-16:_ settled with the developer from three sketches (D204): the field
      in the header from 48rem, on the right and wide; phones unchanged; "Add show" out of the
      header. In four pieces: (a) the field in the header and "Add show" out – the header's
      field hidden below 48rem, the page's from it; (b) the field's width; (c)
      `SearchField` across pages – `replaceUrl` only on `/search`, a waiting query dropped by a
      navigation the field didn't start, and the address instead of `distinctUntilChanged`; and
      (d) focus on the field that is shown, in `App` and after "Got it". Then trying it on the
      laptop, in a narrow window too. Piece (a), written by Claude when asked the same day:
      `Header` has `SearchField` in place of "Add show", from 48rem and 15rem wide, `--spacing-1`
      before the account icon, and `Search` hides its own from 48rem. Tried by the developer: the
      focus ring was cramped in the 64px header and the 48px box looked tall, so the header's
      field is 40px, chosen from sketches of 48, 44, 40 and 36 (D204): `SearchField` takes its
      box's height from `--search-field-height`, today's 50px by default, with the input and the
      clear button filling it, and the header sets 2.5rem. Measured with the real CSS: at 768 and
      1280px the header stays one line and 64px, the bar on its line and the ring 8px from its
      edges; on a phone the page's field is as before. Test by Claude: the header's links without
      `/search`; 315 pass. Committed as `6e135da`.
      Piece (b), written by Claude when asked the same day: first the field grew from 15rem to
      30rem with focus and on the search page (`isActive('/search', router, { paths: 'exact',
      queryParams: 'ignored' })` as a `wide` class, with a width transition); the developer then
      found the growth of little worth and its movement distracting, so the field is 30rem on
      every page (D204). The right side takes the room the brand and the links leave, so only
      the field shrinks – first "Watch Tracker" wrapped at 768px – at least `--spacing-2` from the
      links. Measured with the real CSS: 480px at 1024 and 1280px, 283px at 768px, the header one
      line and 64px, phones as before. No new tests: in jsdom nothing has a width. Committed as
      `837bbfb`.
      Piece (c), written by the developer with Claude's guidance on 2026-12-17: `replaceUrl` from
      `isActive('/search', …)`; `filter((query) => query !== this.queryInUrl())` in place of
      `distinctUntilChanged()`; and the queue merged with a `null` for each `NavigationStart` the
      field didn't start, so `debounceTime` sends the `null` and a query still waiting is dropped –
      `NavigationStart`, not `NavigationEnd`, so a lazy page's load can't outlast the 300 ms. Tests
      by Claude, with the field outside the `<router-outlet>` as in the header, each seen failing
      on its own bug in a copy: Back returns to the page the search was typed on, a query still
      waiting is dropped when another page opens, and the same query searches again once Search
      was left; 318 pass. Not handled: text typed on one page stays in the field when another
      page opens before the pause, as the address's `q` doesn't change. Committed as `c8787c4`.
      Piece (d), on 2026-12-17: `getVisibleSearchInput` in `search-field.ts`, written by the
      developer, finds the search input that is shown with `checkVisibility()`; "Got it" uses it,
      and so does `App` on the search page – the page recognised by the address, `isActive`,
      chosen by the developer over the old sign, a search field in `main`. `App`'s check was
      written by Claude when asked: without it the header's field, shown on every page on a
      wide screen, took focus from every page's heading. Tests by Claude, each seen failing on
      its own bug in a copy: on the search page the page's field on a phone and the header's on
      a wide screen, the heading on other pages on a wide screen, and "Got it" to the header's
      field; 321 pass. Tried by the developer on the laptop the same day, in a wide and a narrow
      window: the header, typing from other pages, Back, a waiting query dropped, Enter, clear,
      focus and the tab order as meant. _Done 2026-12-17._ Deployed with steps 3 and 4 and About
      the same day, and tried on the phone.

Steps 3–5 and About (brought forward, below) went to production on 2026-12-17, and E3, the
demo for the CV (D205), on 2026-12-18. The rest, in this order (agreed 2026-12-21, D211–D214):

- [x] 6. TMDB's answers cached in the API (D211): `HybridCache`, the details by TMDB id for 6
      hours, failures never kept; and the `HttpClient` waits and tries again on TMDB's `429`
      and keeps under its limit (`Microsoft.Extensions.Http.Resilience`). The search isn't cached
      yet. Whether a `404` is kept is decided while building it. The browser's hour stays. Typed
      in by the developer one piece at a time (D106); tests by Claude: two asks for one show are
      one call to `FakeTmdb`. _Done 2026-12-21_ (D215, D216), built and measured by Claude in a
      copy first, then typed in by the developer in six pieces: both packages at 10.11.1;
      `TmdbShowDetailsModel` `sealed` with `[ImmutableObject(true)]` and `IReadOnlyList`s;
      `AddHybridCache` with 6 hours and `AddMemoryCache` with a 10 MB `SizeLimit`; the details
      endpoint through `GetOrCreateAsync`, keeping a `404` as `null`, the developer's choice;
      `AddResilienceHandler` with a retry on `429` only and a `FixedWindowRateLimiter` of 40 a
      second; and `"Polly": "Warning"`. The developer asked for the comments on the retry's
      three tries and the queue's 400 to be clearer: the retry's defaults are written out, and
      Claude made that change and the log level at the developer's request. Tests by Claude:
      `FakeTmdb` got `NextResponses`, answers sent once each before the usual one, and
      `TmdbEndpointsTests` empties the cache before each test; new: two users asking for one show
      are one call to TMDB with the same answer, a failure isn't kept, and a `429` is tried again.
      83 pass, and each new one was seen failing on its own bug (three breaks in a copy). Not
      tested: the limiter, the cap and the log level – the libraries' behaviour – and the
      model's immutability, which would only show as memory. Committed as `7af7f1d` and deployed
      the same day; checked in `fly logs` with a search on the laptop and then on the phone: a
      show the cache lacked took 107–267 ms, the shows the laptop had fetched 11–54 ms from the
      phone – about the app's own floor, as `/api/shows` takes 12–17 ms – and no Polly lines.
- [x] 7. The card's services from TMDB (D212): the card fetches its show's details through
      `TmdbApi.details` in `@defer (on viewport)`, as a search result does, and its meta line is
      the date, then the services from `toServices`, cut at the end; "Not streaming in Norway",
      muted, when there are none; the date alone for a manual show and when the fetch fails.
      JustWatch's credit under the list on Watching and Library, as on Search. Can be deployed
      while the field is still there. **Since D217:** no date on the card – the services have the
      line to themselves, one line cut at the end, empty for a manual show and when the fetch
      fails – and the API leaves out an Amazon Channel beside its own service.
      _Progress from 2026-12-21:_ written by Claude one piece at a time at the developer's
      request, the developer reviewing each. Piece 1, the card's services: `ShowCardServices`
      (`shows/show-card/show-card-services.ts`) fetches the details with `TmdbApi.details` and
      shows `toServices`, cut at the end on its host, muted for "Not streaming in Norway"; the
      card has it in `@if (show().tmdbId)` around `@defer (on viewport(details))`, the meta line
      itself as the trigger, which keeps its height (`min-height: 1lh`); the hand-set `service`
      and the date left the card. Seen in the in-app browser against the local API at 412px and
      on the desktop: only the cards in view fetch, the rest as they scroll in. The developer
      then found the line cut too soon and Severance's "Apple TV, Apple TV Amazon Channel"; from
      Claude's measurements, D217. `TmdbShowDetailsModel.MapFrom` leaves out an Amazon Channel
      whose service is listed, by names compared without spaces or case; a new test in
      `TmdbEndpointsTests`, seen failing without the rule and without the spaces' part; 84 pass.
      Piece 2, JustWatch's credit: `JustWatchCredit` (`tmdb/justwatch-credit.ts`), Search's
      sentence and look, now used by Search and by `ShowList` after its `<ul>`, so it shows
      with the cards only. Centred under one card on a wide screen it hung in the middle of
      nothing, so at the developer's request it sits at the bottom of the window under a short
      list: `Home`, `Library` and `ShowList` fill `main`'s height as flex columns, and the
      credit has `margin-top: auto`. Seen at 412px and on the desktop with one card and with
      six; the gaps above and below the list are as before. Tests by Claude in
      `show-card.spec.ts`, with the defer blocks rendered by hand (`DeferBlockBehavior.Manual`):
      the card asks for its TMDB id, not ours, and shows the services; a manual show asks for
      nothing; and a failed fetch leaves the line empty rather than breaking the card. Each was
      seen failing on its own bug in a copy – our id, no `@if` around the `@defer`, and
      `value()` read on an error; lint and 336 specs pass. _Done 2026-12-21._ Deployed with
      step 8 the same day (`70014c3`) and tried on the phone.
- [x] 8. "Where I watch it" removed (D212): `service` out of `TrackedShow`, the form model, the
      editor and the card, and `streaming-service.ts` deleted; in the API, `Show.Service`, the
      models, the endpoints, the demo's shows and the services' half of `AngularListsTests`; and
      a migration that drops the column – the first that deletes data, so the stored values go.
      _Done 2026-12-21_, the code written by Claude one piece at a time at the developer's
      request and reviewed by the developer, the migration made by the developer (D64). One
      deploy for code and migration: EF Core refuses to start with model changes no migration
      holds, so a deploy of the code alone would have needed a hand-edited empty migration, and
      with one machine and one real user that isn't worth it. A rollback past it would break
      `/api/shows`, as an older version asks for the column; a problem is fixed forward. Before
      the deploy, as D68 says, the developer takes a `pg_dump` of production and reads the SQL:
      `ALTER TABLE "Shows" DROP COLUMN "Service"` and the history row, in one transaction. A page
      still open with the old Angular may send `service`; the API ignores unknown fields. In the
      API: `Show`, `ShowModel`, `ShowPostModel`, POST and PUT, `DemoShows` and
      `DevelopmentSeed`; `RemoveShowService` by the developer. In Angular: `TrackedShow`, the
      form model and the editor's select. Tests by Claude: the service's cases out of
      `ShowEndpointsTests`, the services' test and file link out of `AngularListsTests`, and the
      field out of `show-form-model.spec.ts` and `show-editor.spec.ts`; two calls of the tests'
      `NewShow` had passed `"apple-tv-plus"` as the status, now gone. 81 API tests and 335 specs
      pass, lint and the build too; checked in a copy with the migration before the developer
      made it. Deployed with step 7 the same day (`70014c3`): in `fly logs` the app applied
      `RemoveShowService` at start and passed its health check a second later. Tried on the
      phone – Search, Watching, Library and two saves of a show – with every request a `200`;
      the editor without the field was first seen there. Adding a show (`POST`) wasn't tried.
- [x] 9. The details endpoint gets the show page's fields (D214), from the same call to
      `/3/tv/{id}`: the title, the original title, the overview, both image paths, TMDB's type
      (for "Miniseries"), the score and its votes, the seasons without season 0 (number, episodes,
      first air date), and the last and next episode to air. A real call by the developer first,
      to see whether a season's episode count includes episodes not yet aired. The model stays
      `sealed` with `[ImmutableObject(true)]`, and new lists are `IReadOnlyList`s (D215).
      _Progress from 2026-12-22:_ the developer's real calls, in "Try It!" on TMDB's API pages:
      it does – a season's `episode_count` counts the episodes TMDB knows of, aired or not, and
      so does `number_of_episodes` (D218). Then the developer chose to leave the specials out
      for now: shown, they would be one field, but tracked they need another data model, as
      `lastWatched` is one pointer, and TMDB's are often clips – 272 for Game of Thrones. Written
      by Claude one piece at a time at the developer's request: `TmdbShowDetails` reads the new
      fields, and `TmdbShowDetailsModel` sends `title`, `originalTitle` only when it differs,
      `overview` (`""` left out), both image paths, `type`, `voteAverage` and `voteCount`,
      `seasons` without season 0, and `lastEpisodeToAir` and `nextEpisodeToAir` as `{ season,
      episode, airDate }`. Checked first with the developer's real answer for Dexter:
      Resurrection in a copy. Tests by Claude in `TmdbEndpointsTests`: the show page's fields
      (Dexter), the original title when it differs (Squid Game), and a show not aired yet with
      everything TMDB lacks left out; the two older tests that compared the whole object now
      check their own parts, services and genres. Each new one was seen failing on its own bug
      in a copy – season 0 kept, no original title ever, `""` sent as the overview; 83 pass. A
      show now takes about 0.9–1.3 KB of JSON in the cache, so its 10 MB holds about 7,500–11,500
      shows, about 40 MB in memory when full, still D211's estimate of 10,000. Angular's
      `TmdbShowDetails` gets the fields in step 10, where they are used. _Done 2026-12-22._ Not
      deployed yet.
- [ ] 10. The show page (D101, D214): `/shows/:showId` and `/shows/tmdb/:tmdbId` (sent on to
      `/shows/:showId` when the show is already in the list), the show's part, Streaming in Norway
      with the JustWatch credit (D173), and Your show, `NgOptimizedImage` for the poster and
      backdrop; the card opens it, and the not-found guard moves to it. First a round of sketches
      for Your show – everything visible at once, its name and its terms, and "Start watching" –
      and the wide layout, and where the date that left the card goes ("Last watched 16 Dec",
      D217); then the steps, agreed after the sketches.
      _Progress from 2026-12-22:_ four rounds of sketches with the app's real CSS and TMDB's
      images – Dexter: Resurrection from the developer's real answer, and six other shows' posters
      and backdrops – settled the images and the layout (D220), Your show's form, with no visible
      heading and "Updated 16 Dec" at its bottom (D221), "Start watching" (D222) and the texts
      (D223). The steps, agreed the same day, built by the developer, with tests by Claude where
      something can break unnoticed (D131):
      - [x] (a) `TmdbShowDetails` gets step 9's fields. Done 2026-12-22, written by Claude when
        asked: optional where the API leaves out `null`; `type` as a union of TMDB's seven types,
        as the status is; `TmdbEpisode` extends `EpisodeRef`, so TMDB's episodes and your
        `lastWatched` go into the same functions. No new tests – a type (D131); the two specs that
        build details by hand got the new fields. Lint, the build and 335 specs pass.
      - [x] (b) The texts as pure functions, with tests: the next episode, hidden once its date has
        passed; what is left in the season you're on, or "You're caught up", from the seasons,
        `lastEpisodeToAir` and your episode (D218, D219); the score, hidden under 50 votes
        (D225); "Miniseries"; and the services as list items with "Free" or "With ads". Done
        2026-12-22, written by Claude when asked: `toNextEpisode`, `toScore` and
        `toServiceItems` in `tmdb-show-format.ts`, beside Search's; `toEpisodesLeft` in
        `src/app/shows/episodes-left.ts`, as it is about your progress. A next episode without a
        date is shown, without "airs" (D225); a next episode whose date has passed isn't counted
        as aired – the cache lags at most 6 hours. "Miniseries" is `type === 'Miniseries'` in the
        template, with no function or test. 12 tests, each seen failing on its own bug in a copy
        (13 bugs, from `<=` for the date to no season rollover); lint, the build and 347 specs
        pass. Then, after the developer read it, what is left counts the whole season, aired or
        not, and caught up stays when every aired episode is watched (D226); two more tests –
        the episodes not aired counted, and a season's count lower than the aired ones – and
        each of `toEpisodesLeft`'s eight seen failing on its own bug again; 349 specs pass.
      - [x] (c) The routes: `shows/tmdb/:tmdbId` before `shows/:showId`, sent on with `replaceUrl`
        when the show is in your list; the not-found guard on `shows/:showId`; and the card, the
        search results and "Set progress" linking to the show page. Done 2026-12-22, written by
        Claude when asked: a stand-in `ShowPage` with only the title of a show in your list;
        `tmdbShowGuard`, which sends a show in your list on without `replaceUrl` – Angular's
        router replaces the TMDB address where it is in the history, and a `replaceUrl` there
        would replace the page a link came from (D227) – a TMDB id that isn't a whole number to
        the not-found page, and a failed list to Home, as `showExistsGuard` does; and
        `ShowStore.getShowByTmdbId`; the editor's `toShowId` became `toOptionalNumber` in
        `src/app/shared/`, used by the editor and the page. `showExistsGuard` is on both `shows/:showId` and the edit
        route, which stays until step 11. The card, your results in Search and "Set progress" go
        to `/shows/:showId`; a TMDB result's title now links to `/shows/tmdb/:tmdbId`, over the
        whole result as on the card, with its buttons above the link (`position: relative`,
        `z-index: 1`), so a tap between them does nothing (D161). Tests by Claude:
        `tmdb-show-guard.spec.ts` (7, each seen failing on its own bug in a copy – a
        `replaceUrl`, `parseInt`, no whole-number check, no wait for the list, a failed list let
        through, no redirect), the show page's routes in `app.routes.spec.ts`, and Search's spec
        telling your matches by their links' addresses, as TMDB's results now link too. Lint,
        the build and 359 specs pass. Tried in the in-app browser against the local API: the
        buttons and the link take their own taps at 375px and on the desktop, a TMDB result
        opens `/shows/tmdb/259909`, and `/shows/tmdb/125988` opened directly goes on to
        `/shows/105` (Silo), with Back going to the page before.
      - (d) The show's part: the poster on phones and the backdrop with it from 48rem, both
        `NgOptimizedImage` – the backdrop with widths of its own in the loader – then the facts,
        About with "More on TMDB", and Seasons with "You're at E05 of 10". A manual show says
        "Added manually, not linked to TMDB".
        _Progress from 2026-12-22:_ built in bits, written by Claude and reviewed by the
        developer, who writes what is new to learn. Bit 1, the data, the title and the states
        (D228): `TmdbApi.details` sends nothing without an id; `ShowPage` asks for your show's
        own TMDB id, or the address's, and keeps one `<h1>` for every state – your show's title
        at once, a TMDB show's when it comes, a grey bar with hidden "Loading…" before, "Couldn't
        load the show" or "Show not found" – with the original title under it; a TMDB failure
        on your show is Watching's error in `ShowListEmpty`. Tests by Claude in
        `show-page.spec.ts` (6, each seen failing on its own bug in a copy): no request for a
        show added by hand, your show's own TMDB id and the original title, your title kept with
        the error under it, focus kept on the heading as the title comes, "Try again" asking
        again with focus on the heading, and a `404` as not found; `app.routes.spec.ts` sets the
        page's TMDB request aside. 365 specs, lint and the build pass. Seen in the in-app
        browser: Squid Game with 오징어 게임, the bar while TMDB answered and "Show not found" for
        an id it lacks, and Silo asking for its own id. Then, at the developer's review, `TmdbApi` as a field
        and `detailsResource`, as the other components have them, and `!id` as `search` has
        `!searchTerm`. Bit 2a, the poster and the line beside it: the poster 6rem wide, your
        show's stored one at once, else TMDB's, `NgOptimizedImage` with the poster loader and
        `priority`; beside it the years and the seasons in two tones, as in Search, with
        "Miniseries" after them; a grey place and a bar while TMDB answers; nothing of it for a
        show added by hand or after a failure. The page's bars are `1em` tall, as the app's
        `<h1>` has the browser's 2em (32px), not `--font-size-big`. One test by Claude: your
        stored poster before TMDB answers (seen failing without it); 366 specs, lint and the
        build pass. Seen in the in-app browser at 375px: Dexter: Resurrection ("2025–  2
        seasons") and Chernobyl ("2019  1 season  Miniseries", the stored poster). Bit 2b, the
        facts under that line, small and muted with the first part in the text colour: "Next
        episode (S02 E09) airs Sun 27 Dec" from `toNextEpisode`, with "season 2, episode 9" for
        screen readers and today's date where you are (`formatDate`, not `toISOString`, which in
        Norway says yesterday until 01:00); the genres in the text colour; and `toScore`'s
        "TMDB 8.5  840 votes". Two grey bars stand for them while TMDB answers. The two tones are
        flex items, so `{{ ' ' }}` between them gives screen readers the space the gap only
        shows. Tests by Claude: the next episode read out in words with its date, which found
        the missing space, and hidden the day after where you are (`vi.stubEnv('TZ',
        'Europe/Oslo')`, so it fails in UTC too); each seen failing on its own bug. 368 specs,
        lint and the build pass. The poster's shadow waits for bit 3, where it lies over the
        backdrop. At 375px "airs Sun 27 Dec" wraps to a line of its own; at 390px it fits.
        Then, at the developer's review: the muted parts with the global `.text-muted` and the
        line class `.meta`, `.summary` for what stands beside the poster, `--spacing-half`
        between every line, the genres and "Miniseries" as `computed`s, and `LOCALE_ID` for
        today's date. The date's country (D229), after the developer's real calls: the API
        reads TMDB's `networks` and sends `networkCountry`, the first network's, left out when
        `""`; Angular's `toAirCountry` in `tmdb-show-format.ts` makes it "in the US" with
        `Intl.DisplayNames`' short English names and "the" for a few, and nothing for Norway.
        Tests by Claude: `TmdbEndpointsTests`' show page test sends "US" and the not-aired one
        leaves out Netflix's `""` (each seen failing on its own bug; 83 pass);
        `toAirCountry`'s five cases and the spoken line with "in the US" (each seen failing).
        373 specs, lint and the build pass. Measured in the page: the country adds no line at
        375 or 412px, as the muted part has a line of its own there already. Bit 1b, by the
        developer on 2026-12-26: the tab's title is the show's, "Squid Game - Watch Tracker",
        through `Title` in an `effect` on `title()`; the route's "Show - Watch Tracker" stands
        while a TMDB show loads, as the router sets it before the effect runs. One test by
        Claude: the route's title while TMDB answers, then the show's (seen failing without the
        check for `undefined` and without the effect); 374 specs and lint pass. Bit 4 the same
        day, About and Seasons under the facts once TMDB has answered: About with the overview
        and "More on TMDB", which opens TMDB's page in a new tab (D230) – accent and bold, a
        touch target tall, as "Add manually", with a new `external` icon and "(opens in a new
        tab)" for screen readers; Seasons as a list (`role="list"`), a row per season with its
        episodes and year, muted, and "You're at E05 of 10" in the accent on your
        `lastWatched`'s season, "You're at episode 5 of 10" for screen readers. One test by
        Claude: the rows as read out, which found "Season 19 episodes" – the row is flex, so a
        `{{ ' ' }}` now parts its two halves – and each of five bugs seen failing it. 375 specs,
        lint and the build pass. Seen at 375px with a local demo account's Severance, whose
        announced season 3 showed "0 episodes"; the developer chose "No episodes yet" for a
        season without episodes, added to the test. Then, at the developer's review: your
        season says "You've watched 5 of 10", the same on screen and read out (D231); opening a
        season to its episodes is a step of its own after step 11 (step 12, D232); and About's
        long line on a wide screen waits for (g), where the middle column narrows it. Bit 5
        the same day: a show added by hand says "Added manually, not linked to TMDB" under its
        title, small and muted as the original title, with no link (D213). No test: a line you
        see the first time you open such a show (D131). 375 specs, lint and the build pass;
        seen at 375px with a show added by hand on a local demo account.
      - [x] (e) Streaming in Norway: the list, the credit, and the sentence when no service has
        the show. Done 2026-12-26, written by Claude and reviewed by the developer, before bit 3:
        the backdrop's place depends on the columns, so bit 3 goes with (g), after (f). Under
        the facts and before About until Your show comes: a list (`role="list"`), a service per
        line with `toServiceItems`' "Free" or "With ads" muted after it, `JustWatchCredit` under
        it at the left; with no service the heading is visually hidden and "Not available to
        stream in Norway right now." stands in its place. Seen in the browser, Vikingane – stored
        under its Norwegian title, "Norsemen" on TMDB – showed "Vikingane" twice, so the
        original title now shows only when it differs from the page's title. Tests by Claude:
        the services as read out (the space before "Free"), the sentence with the heading kept,
        and the original title not repeated; each seen failing on its own bug. 378 specs, lint
        and the build pass. Then each service got TMDB's logo before its name, 24px
        (`--icon-size-big`), chosen by the developer from a trial in the page at 24 and 32px
        (D233): the API sends `logoPath` with each service (`TmdbProvider`, `StreamingService`;
        `TmdbEndpointsTests`' show page test sends one, seen failing without it, 83 pass), and
        the page shows it through `NgOptimizedImage` with the poster loader, whose `w92` covers
        a 24px logo at 2x; a grey square stands in where TMDB has none. The card and Search keep
        their text. No new Angular test: a picture seen at once (D131).
      - (f) Your show: the rows, "Start watching", what is left, the date and "Delete show" with
        the existing dialog; and for a show not in your list the two buttons with text, the page
        sent on to the show's own address after adding (`replaceUrl`).
      - (g) The wide layout: two columns from 48rem and three from 64rem (a new breakpoint in
        `_sizes.scss`), the right column `position: sticky`.
      - [x] (h) "(optional)" out of the add page's legend, and `FormFieldWrapper`'s unused
        `optional` input with it (D224). Done 2026-12-22, written by Claude when asked; no new
        tests – static markup (D131). Lint, the build and 335 specs pass.
      Decided while building: what the page shows while TMDB answers and when it fails, and the
      add buttons' look on a wide screen. Your show's fields save in step 11, so steps 10 and 11
      go to production together: a form that doesn't save can't go alone, and a stand-in for
      step 10 alone would be thrown away. "Start watching" and "Delete show" save already in
      step 10.
- [ ] 11. Your show saving field by field (D102), the edit page removed, the `NumberStepper`s
      with an upper bound from TMDB, season rollover from TMDB's episode counts: after a
      season's last episode, "next episode" goes to the next season's E01. The rules live in two
      places since D69 – `getNextEpisodeRef` and `canStepToPreviousEpisode` in Angular,
      `StepToNextEpisode` and `StepToPreviousEpisode` in `ShowEndpoints.cs` – and both change; the
      endpoints need the episode counts from TMDB too, through step 6's cache. A manual show
      without a TMDB id keeps episode + 1 in the same season. The card's − can then go back to
      the earlier season's last episode (D114). Its fields follow step 10's sketches (D221). It
      goes to production together with step 10.
- [ ] 12. A season on the show page opens to its episodes (D232): pressing a row in Seasons shows
      the season's episodes – each one's title, air date and perhaps TMDB's score – fetched
      when the row is opened, through a new endpoint the API caches as it does the details.
      TMDB's details call sends only the seasons (number, episode count, date); each season's
      episodes are a call of their own (`/3/tv/{id}/season/{n}`). Decided while building: the
      row's control and its look, and whether an episode's score shows with as few votes as
      most episodes have.
- A backdrop on Watching (D115): if wanted, try one large card at the top for the most recently
  updated show, on the phone with real images, before deciding. The show page refreshes the
  stored image paths when it fetches the details, so they don't go stale (§8, TMDB's terms).
- **Brought forward before E3 (D205): TMDB's credit must be in the app before others use it.**
  The account page's About, whole (D138): the line on what the app is, TMDB's logo and the
  sentence from TMDB's API terms (D98, D206), and JustWatch's credit (D173).
  _Progress from 2026-12-17:_ written by Claude when asked, in `Account` after "Logged in as" and
  its error: `<h2>About</h2>`, the line "Keep track of your shows: which episode you're on, what
  you want to watch next, and where they're available to stream.", and under it, small and muted,
  TMDB's Alt short (`public/tmdb-logo.svg`, added by the developer; `NgOptimizedImage`,
  `alt="TMDB"`, as tall as the text), the terms' sentence and JustWatch's credit. The developer
  put `--spacing-2` before the credits and the logo at the left with `width: fit-content` – the
  flex column had stretched it, and the SVG drew itself in the middle of the wide box. The line
  was chosen by the developer from variants measured with Inter at every width from 288 to
  560px: a shorter one left "it." alone on the desktop column, and the developer preferred
  wording to `text-wrap: pretty`; the developer's "available" says what Search shows (D173),
  and this one leaves a word alone only in windows 466–497px wide, on no phone. No tests: static markup (D131). Seen by the developer on the laptop, then deployed with
  steps 3–5 and tried on the phone. _Done 2026-12-17._

**Angular concepts:** `HttpClient`/`httpResource`, interceptors, app configuration, loading/error
states, `NgOptimizedImage` with a custom TMDB image loader, `@defer`, query parameters as state,
View Transitions between the search tab and the field, RxJS for saving (`debounceTime`,
`concatMap`).

#### M4 – "Up next"

- ~~Where to watch in Norway on the show page and in search results~~ – moved to M3 (D173).
- "Up next" as two sections on Watching, not a page of its own (D99): "Ready to watch" – shows
  with aired episodes after yours – and "Caught up", for running shows waiting for the next one.
  Sketched in the mockups; the details are decided here (§7).

### LATER

Roughly in priority order; most of these require a backend.

- **More users** – a small group of friends, family and colleagues, invite-only, when a concrete
  person wants in (D60). Decide then how they get in (an invitation, or a list of allowed
  addresses) and how they log in without me resetting their passwords (§7). Revisit backups and
  JSON export then too: it is their data as well (D61).
- **JSON export/import** – moved from M2 (D78): "Download my data" as a file, and import into an
  empty list. A personal backup, and a fair request once friends' data is in the app.
- **Automatic database backup** – a scheduled `pg_dump` to a private, encrypted place, never a
  GitHub Actions artifact (D74); when friends' data is in the app (D61).
- **The service worker and reading without a connection** – only if real use shows that reading
  without a connection is missed (D62, D144). They go together: the service worker is what lets
  the app start offline. The service worker caches the app shell only, with `/api/**` out of
  `navigationUrls`; a clear message without a connection; a "new version" message on
  `SwUpdate`'s `VERSION_READY` that reloads, and a reload on `unrecoverable`; and the last list
  shown as "Offline – data from 21:14", no edits – kept by the store or through `dataGroups` in
  `ngsw-config.json`, decided then – and cleared on logout. Found 2026-11-25, in a copy: on CLI
  22.2.6 `ng add @angular/pwa` picks `@angular/pwa@12.2.18`, as the latest wants the latest CLI,
  and the schematic's `@angular/service-worker` must match `@angular/core` exactly – so
  `ng update` first; and the Dockerfile must copy `ngsw-config.json`, or the image build fails.
- **A conflict check on save** – only if edits on two devices actually get lost (D69): `xmin` as
  a concurrency token in EF Core, `409` for a stale save, and Angular says "changed on another
  device" and loads the show again.
- **API types from OpenAPI** – `openapi-typescript`, types only, if the hand-written types start
  drifting from the API (D63). Never a generator that writes the Angular services.
- **Lists generated from C#** – the status and streaming-service ids written once, in C#, and
  generated into a TypeScript file Angular imports, instead of written on both sides (D31, D63).
  Today `AngularListsTests` (M2 B4, D105) only checks that the two sides match. Sketched 2026-11-16:
  the `[AllowedValues]` on `ShowPostModel` are the source; the test writes
  `src/app/shows/api-ids.generated.ts` (`SHOW_STATUS_IDS`, `STREAMING_SERVICE_IDS`, `as const`)
  and fails when the file was out of date, so CI catches a file not committed; Angular keeps
  only the labels, as a `Record<ShowStatus, string>`, so the build fails when an id has no
  label, and builds `SHOW_STATUSES` from ids and labels. The cost is a rewrite of
  `show-status.ts` and `streaming-service.ts`, and a test that writes source code. Look at it
  again with M4: where a show streams comes from TMDB (D100, D101), which may change what the
  service list is. **Since D212 the service list goes, so only the statuses are left: one short
  list, which makes this worth even less.**
- **IMDb rating** – via OMDb (simple) or the IMDb non-commercial datasets imported by a scheduled
  job (more interesting).
- **Movies** – simpler model: want to watch / watched, plus a rating.
- **My subscriptions** – a setting for which services I pay for; highlight titles available on them.
  It brings back "where _I_ watch it" without a field per show (D212): the services ticked once,
  from TMDB's list for Norway, and the card shows yours first, or "Not on your services". It
  needs a `UserSettings` table and an endpoint, per user once friends come in (D203).
- **Find on TMDB** – moved from M3 (D213): link a show typed in by hand to a TMDB id, so it gets
  the poster, the services and the show page's TMDB parts. Only if manual shows turn out to be
  common; until then a show of the developer's from M1/M2 is added again from Search.
- **End-to-end tests** with Playwright, including automated axe accessibility checks.
- **Leave warning** – only if real use on the phone (M2) shows that edits get lost by accident
  (D54). Leaving the add/edit page with unsaved changes would ask first: a `CanDeactivateFn` on
  both editor routes, asking only when the form is `dirty()` and never after a successful save
  (the save navigates too); the browser's `beforeunload` for reloading or closing the tab (not
  reliable in Safari on iOS); `withRouterConfig({ canceledNavigationResolution: 'computed' })` so
  the history stays right when the user stays after Back; `confirm()` or the own `<dialog>` from
  the delete task.

### FUTURE / OPTIONAL

Not part of the current scope. Each would need its own discussion before being pulled in.

- **Kubernetes** – local cluster (kind/k3d), Helm or Kustomize, Ingress, Secrets, and a CronJob for
  the IMDb ratings import. Only meaningful once there are several parts to deploy.
- **Netflix viewing-history import** – Netflix offers a CSV download of viewing activity; match the
  titles against TMDB (fuzzy matching). Possibly other services' GDPR data exports.
- Trakt.tv import/sync
- Notifications about new episodes (web push + scheduled job)
- Statistics / "year in review"
- Social features between users: see what friends are watching, recommend to each other, shared
  progress when watching together

### EXPLICITLY OUT OF SCOPE

| Idea                                                          | Why                                                                                                                                                                                     |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Direct account integration with Netflix/Prime/HBO Max/Viaplay | No public APIs for user data. Would require scraping with stored user credentials: against the services' terms, fragile, and a security liability. See the Netflix import idea instead. |
| Per-episode watch history / episode checkboxes                | "Last watched episode" answers "where did I stop?". Revisit only if the pointer proves insufficient.                                                                                    |
| Server-side rendering                                         | Personal app behind a login, no SEO needs.                                                                                                                                              |
| Native mobile apps                                            | A PWA covers phone use.                                                                                                                                                                 |
| NgRx or other state management libraries                      | Signal-based services are enough at this size. Could be revisited as a deliberate learning exercise, not as a need.                                                                     |
| Full offline – edits queued and synced later                  | Edits made on two devices without a connection give conflicts that are hard to resolve, and teach little Angular (D62). Online first; reading without a connection at most (Later).   |

---

## 5. Feature dependencies

| Frontend only                                                                  | Needs an external API key (still frontend only)                                             | Needs a backend                                                                                  |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Manual list, statuses, progress, filtering, export/import, PWA, static hosting | TMDB search, details, watch providers, TMDB rating, "Up next", movies, IMDb rating via OMDb | Multiple users, login, sync between devices, hiding API keys, IMDb dataset import, notifications |

Other dependencies:

- M4 depends on M3 (TMDB ids on tracked shows).
- "Up next" / "caught up" depends on TMDB episode data (M3).
- Kubernetes depends on the backend (otherwise there is too little to deploy).
- Netflix import depends on TMDB search (M3) for title matching.

## 6. Decisions

Decisions we have actually made. Add new ones at the bottom with a date; if a decision is
reversed, mark it as superseded instead of deleting it.

| #   | Date       | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Reason                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | 2026-10-08 | The developer writes the code; Claude guides and reviews. Tests are the exception, see D16, and so is the backend's auth plumbing, see D64.                                                                                                                                                                                                                                                                                                                                                                                                                          | Learning project – Angular is learned by writing it.                                                                                                                                                                                                                                                                                                                                                                                                           |
| D2  | 2026-10-08 | Start with manual entry + localStorage; external data (TMDB) comes in M3.                                                                                                                                                                                                                                                                                                                                                                                                                                            | First Angular steps without HTTP/API key concerns; produces real data early.                                                                                                                                                                                                                                                                                                                                                                                   |
| D3  | 2026-10-08 | Mobile-first. Expected ~95% of use on the phone.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | That is where the app will be used ("where did I stop?" on the couch). Makes hosting + PWA (M2) a priority right after M1.                                                                                                                                                                                                                                                                                                                                     |
| D4  | 2026-10-08 | ~~Own SCSS, no UI component library.~~ **Superseded by D10.**                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Styling turned out not to be a learning goal.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| D5  | 2026-10-08 | Track progress as a pointer to the last watched episode (season + episode), not per-episode history.                                                                                                                                                                                                                                                                                                                                                                                                                 | Answers "where did I stop?" with a fraction of the complexity.                                                                                                                                                                                                                                                                                                                                                                                                 |
| D6  | 2026-10-08 | Storage is accessed through an abstraction, not directly from components. **The swappable `ShowStorage` is superseded by `ShowApi` and `ShowStore` in D77; components still never touch storage or HTTP directly.**                                                                                                                                                                                                                                                                                                                                                                                                                                            | localStorage → HTTP API later should be a change in one place.                                                                                                                                                                                                                                                                                                                                                                                                 |
| D7  | 2026-10-08 | TV series only for now; movies are a Later feature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Keep the first data model small.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D8  | 2026-10-08 | TMDB will be the source of show data and watch providers; region Norway (`NO`).                                                                                                                                                                                                                                                                                                                                                                                                                                      | Free for non-commercial use; covers search, seasons/episodes, images, ratings, IMDb ids and per-country watch providers.                                                                                                                                                                                                                                                                                                                                       |
| D9  | 2026-10-08 | Direct streaming-service account integration is out of scope.                                                                                                                                                                                                                                                                                                                                                                                                                                                        | See §4, "Explicitly out of scope".                                                                                                                                                                                                                                                                                                                                                                                                                             |
| D10 | 2026-10-08 | ~~Angular Material as the UI component library, themed in SCSS.~~ **Superseded by D18.**                                                                                                                                                                                                                                                                                                                                                                                                                             | Styling isn't a learning goal (the developer already knows SCSS well), so a library saves time on UI. Accessible out of the box, mobile-friendly, and the most common UI library in professional Angular codebases.                                                                                                                                                                                                                                            |
| D11 | 2026-10-08 | Go live on the phone right after M1 (M2), before TMDB integration.                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Real use early shapes the later milestones; deploying is simpler before any API key exists.                                                                                                                                                                                                                                                                                                                                                                    |
| D12 | 2026-10-08 | The home screen is "Continue watching" (shows being watched, most recently updated first, one-tap progress).                                                                                                                                                                                                                                                                                                                                                                                                         | Built around the main use case: "where did I stop?".                                                                                                                                                                                                                                                                                                                                                                                                           |
| D13 | 2026-10-08 | UI language is English.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Simplest, and readable for anyone looking at the portfolio. i18n is not planned.                                                                                                                                                                                                                                                                                                                                                                               |
| D14 | 2026-10-08 | M1 data model is minimal: title, status (Want to watch / Watching / Finished / Dropped), streaming service, last watched episode.                                                                                                                                                                                                                                                                                                                                                                                    | Add fields (rating, notes, …) only when real use shows they're missing.                                                                                                                                                                                                                                                                                                                                                                                        |
| D15 | 2026-10-08 | When the developer is stuck, Claude explains the concept and shows a similar example to adapt, not the solution itself.                                                                                                                                                                                                                                                                                                                                                                                              | Balances learning with not getting stuck for too long.                                                                                                                                                                                                                                                                                                                                                                                                         |
| D16 | 2026-10-08 | Claude writes the unit and component tests (`*.spec.ts`) as the work progresses; the developer reviews them. Application code is still written by the developer. **Extended to the backend's integration tests by D64.**                                                                                                                                                                                                                                                                                                                                                     | Keeps the tests up to date without slowing down the Angular learning. The developer's test experience is e2e (Cypress, Playwright), so reviewing the tests is a way to learn the unit-test style.                                                                                                                                                                                                                                                              |
| D17 | 2026-10-08 | Only write tests that add value: logic that can break unnoticed. No tests for static markup/text, "the component renders", or framework behaviour. The CLI's `should create the app` smoke test stays until M1 has real tests (`ng test` fails when there are no spec files).                                                                                                                                                                                                                                        | A test that can only fail when someone deliberately changes the code just has to be updated alongside it – cost without benefit.                                                                                                                                                                                                                                                                                                                               |
| D18 | 2026-10-08 | No UI component library. Own components built on native HTML elements; an existing component only for complex patterns – Angular Aria (`@angular/aria`, headless, stable in v22) first, e.g. its combobox for a searchable dropdown. Supersedes D10.                                                                                                                                                                                                                                                                 | Building components (inputs/outputs, content projection, `host` bindings, directives, form controls, focus management) is a core part of Angular and a learning goal. Styling is not, so the theme stays small: tokens + reset.                                                                                                                                                                                                                                |
| D19 | 2026-10-08 | Dark mode only for now; light mode later as an addition. Colours are CSS custom properties, so light mode becomes one extra block of overrides.                                                                                                                                                                                                                                                                                                                                                                      | Less styling work up front, while keeping light mode cheap to add.                                                                                                                                                                                                                                                                                                                                                                                             |
| D20 | 2026-10-08 | Font: Inter, self-hosted from npm (Fontsource) instead of loaded from Google Fonts.                                                                                                                                                                                                                                                                                                                                                                                                                                  | Very legible at small sizes on screens, and has tabular figures so `S02E05` lines up. Self-hosted, it ships with the build, works offline in the PWA (M2) and makes no third-party requests.                                                                                                                                                                                                                                                                   |
| D21 | 2026-10-08 | ~~Colour theme "Kino": blue-grey dark surfaces, amber accent with dark text, a deep red for destructive actions. Two danger tokens: a dark fill for buttons and a lighter red for error text and borders. All pairs checked against WCAG AA.~~ **Superseded by D22.**                                                                                                                                                                                                                                                | Distinctive without being loud. Red/orange accents were ruled out so "+1 episode" and "Delete" can't be confused. A dark red can't be used as text on dark surfaces (fails 4.5:1), hence the two tokens.                                                                                                                                                                                                                                                       |
| D22 | 2026-10-08 | Visual design: the "Cinema" direction from Claude Design, specified in `docs/design/DESIGN.md` (tokens, typography, components, layout) with mockups in `docs/design/mockups/`. DESIGN.md is the reference for values; read it before UI work. **Refined by D26.**                                                                                                                                                                                                                                                   | Builds on Kino (amber accent, neutral dark surfaces, separate solid and text reds) and adds component specs and screens, so UI tasks have a concrete target. Contrast claims verified independently.                                                                                                                                                                                                                                                           |
| D23 | 2026-10-08 | Icons use a fixed size scale: 16 · 20 · 24px (small · medium · large, default medium), rendered by a shared `SvgIcon` component (`app-svg-icon`) that takes the icon name as an input. The mockups' other sizes (18, 19, 26) are superseded. **Names and units changed by D27** (`small · medium · big`, rem).                                                                                                                                                                                                       | The mockups used seven different sizes for no clear reason; a small scale keeps icons consistent and makes the size an explicit choice.                                                                                                                                                                                                                                                                                                                        |
| D24 | 2026-10-09 | All icons use one stroke width, 2.2 (viewBox units). Heavier strokes on accent buttons, if wanted, are set by the button (e.g. a `--icon-stroke-width` custom property), decided in M1.                                                                                                                                                                                                                                                                                                                              | The mockups' heavier check/plus depend on where the icon sits (plus is 2.2 in the stepper next to minus), so a per-icon stroke width would be wrong in some places.                                                                                                                                                                                                                                                                                            |
| D25 | 2026-10-09 | `SvgIcon` holds the icon shapes in its template: one `@switch` on the name with exhaustive checking (`@default never`). No SVG sprite, no component per icon. Revisit a sprite if the set grows to several dozen icons.                                                                                                                                                                                                                                                                                              | Adding or removing an icon is compiler-checked (missing or leftover `@case` fails the build). All 8 icons cost ~0.3 kB compressed in the bundle and need no extra requests; a sprite pays off with hundreds of icons. The usage `<app-svg-icon name size>` stays the same either way.                                                                                                                                                                          |
| D26 | 2026-10-09 | DESIGN.md is a set of rules, not an answer key: the tokens (§1), the accessibility requirements and the semantics/behaviour notes are rules; the measurements in §2 and the mockups are examples and inspiration. Claude points to the rules and reviews against them; the developer makes the visual choices. Refines D22.                                                                                                                                                                                          | The developer wants to design within a small set of rules rather than reproduce a ready-made answer. The tokens already give consistency; exact per-component values add little and take the design choices away.                                                                                                                                                                                                                                              |
| D27 | 2026-10-09 | A small token set, added to only when the app needs a value: 6 colours (background, surface, border, text, text-muted, accent) – `--color-divider` added the same day for decorative lines, font family + 3 font sizes, 3 spacings (`--spacing-half`, `-1`, `-2`), one radius, 3 icon sizes, touch target and content width. Names use whole words (`small · medium · big`), sizes are in rem. Red, tints, backdrop, shadows etc. come back as tokens when a component needs them. Replaces the token list from D22. | ~50 tokens with steps 1–2px apart, component names (`--radius-fab`) and unclear names (`surface-2`, `danger-solid`) were hard to choose from. Fewer, plainer tokens are easier to use; rem follows the user's font size (WCAG 1.4.4). Text on accent reuses the background colour (10.8:1), and the one border colour meets 3:1 for form controls.                                                                                                             |
| D28 | 2026-10-09 | Screen range: the layout must work from 320px wide (no horizontal scrolling), is designed for phones of 375–430px, and the content stops at 1280px (`--content-max-width: 1280px`), centred on wider screens. **Renamed `--container-max-width` in D130.**                                                                                                                                                                                                                                                                                                        | 320px is the WCAG 1.4.10 Reflow requirement (a 1280px window at 400% zoom). Most phones in Norway are 390–430px wide (StatCounter, 2026). 1280px is a common container width (Tailwind `max-w-7xl`), fits the smallest common laptop (1366px) with margin, and keeps card lists readable on 1920px screens. In px rather than rem: the width is tied to the screen, not the text (as in Bootstrap and GOV.UK); it makes no difference on phones or under zoom. |
| D29 | 2026-10-09 | `TrackedShow` progress is a single nested value – `lastWatched: { season, episode } | undefined` – so "not started" is one state and a season without an episode cannot occur. |
| D30 | 2026-10-09 | Timestamps are stored as ISO strings (`new Date().toISOString()`), converted to `Date` only where they are formatted. **Since C1 the server sets them (D67), with up to six decimals and `+00:00`, and `watching` compares them with `Date.parse` (D107).** They survive the JSON round trip to localStorage and stay readable in devtools. |
| D31 | 2026-10-09 | **Its service list goes with D212; the statuses keep the pattern.** Streaming services are a fixed `as const` list of `{ id, label }` – the stable id is stored, the label is used in the UI, so a service rename is not a data migration. Statuses follow the same pattern (ids, union type derived from the list). |
| D32 | 2026-10-16 | Signal state in services uses the `_name` / `name` pair: a `private readonly _x = signal(...)` the service writes to, and a public `readonly x = this._x.asReadonly()` everyone else reads. The underscore contradicts the Google TypeScript style guide Angular defers to, but it is what dominates real signal-based Angular code, and consistency beats purity here. |
| D33 | 2026-11-03 | Folders are organised by feature area (`shows/`, `layout/`, `shared/`), never by type (`components/`, `services/`, `directives/`). Every component gets its own folder named after it, as `ng generate component` creates it (`shows/show-card/show-card.ts` + `show-card.spec.ts`), also when its template and styles are inline. Services, models and helper functions sit flat in the area folder. `shared/` holds building blocks that know nothing about shows. `src/app/shared/svg-icon.ts` moves to `shared/svg-icon/` (the developer does it). | The Angular style guide recommends feature areas and advises against type folders: what changes together lives together, and removing a feature is removing a folder. One folder per component matches the CLI default, so generated and hand-written components look the same, and nothing has to move when a component grows from inline to separate template and style files. |
| D34 | 2026-11-03 | "Next episode" (`ShowStore.markNextEpisodeAsWatched`) bumps the episode via the pure `getNextEpisodeRef` in `tracked-show.ts` (not started → S01 E01, else episode + 1 in the same season) for _Watching_ and _Want to watch_ shows, and sets them to _Watching_. _Finished_ and _Dropped_ shows are left completely unchanged – no new episode, no new status, no new `updatedAt` – and their cards have no button. Season rollover is not handled: it is done in the edit form until TMDB season data arrives (M3). **D114 adds − on the card: back one episode, S01 E01 to Not started with the status kept, disabled on E01 of a later season.** | Marking an episode of a show you haven't started means you are watching it now. Finished and Dropped are the user's deliberate choices, and only the user should undo them – a stray tap should not. One pure function holds the rule, so the store and the card agree on the next episode, and M3 changes it in one place. |
| D35 | 2026-11-03 | **Superseded by D114: the plus becomes a quiet stepper at the bottom of the card, and the progress still shows once, inside it.** The show card shows progress once, right under the title: the last watched episode (`S02 E05`, or "Not started"). A plus button alone on the right of the card marks the next episode as watched – a counter. No visible "Last watched" label; screen readers get it as visually hidden text, and the button's `aria-label` says the full meaning. Replaces the mockup's "Last watched S02 E05" + "✓ E06" button (DESIGN.md §2 and the mockups updated). Revisit when TMDB data arrives (M3/M4): show the _next_ episode with a check, as TV Time and Trakt do. | Two episode numbers on one card competed, and a check reads as a state ("E06 is done"), not an action. Trackers that show the next episode know it exists; without season data we would show "S02 E11" after a 10-episode season as if it existed, while the last watched episode is always a fact the user entered (D5). Plus means "increase", as in the edit form's stepper. The label is the same on every card in a list, so it carries no information there. |
| D36 | 2026-11-03 | A list keeps the order it had when its page was opened: tapping "next episode" updates the card in place, and the most recently updated show comes first the next time the page opens. The store's `watching` stays sorted by `updatedAt` (the truth about the data); freezing the order is the page's job, since it is about the view. Supersedes "moves the card to the top" (DESIGN.md §2, D12's "most recently updated first" now applies when the list is opened). **Since C1 the order is frozen when the data first arrives, with a `linkedSignal` (D111).** | Re-sorting live made the tapped card jump away from the thumb and the list feel chaotic; another card ends up under the finger, so a quick second tap marks the wrong show, and moving a focused element can drop keyboard focus. Netflix's "Continue watching" also re-sorts on the next visit, not while you look at it. |
| D37 | 2026-11-04 | **Superseded by D212: the field goes, and where a show streams comes from TMDB.** A tracked show has at most one streaming service: where _I_ watch it (`service`, "Where I watch it (optional)" in the form), chosen by the user. Where a show is _available_ is a different thing – a list fetched from TMDB watch providers in M4, never entered by hand. If real use shows that one show is regularly watched on several services, `service` becomes a list then, as a new storage version with a migration. | The field answers "where do I open it to continue?" (§1, question 1), which has one answer; when a show moves to another service, the user edits it. Availability is usually several services and changes without the user doing anything, so it belongs to fetched data, not to the form. One value keeps the form a single select and the model as it is (D14). |
| D38 | 2026-11-04 | Show pages live under `/shows`, resource first: `/shows/add` and `/shows/:showId/edit` (the parameter name is the input name, via component input binding). The id in the URL is the show's stable id – a UUID from `crypto.randomUUID()` – never its position in a list. `/shows/:showId` stays free for the show itself (details, M3); when it comes, `shows/add` stays above it in the routes, since the router takes the first match. **The UUID is replaced by a number from the database in D67; the URL's shape stays.** | The URL reads as a hierarchy: drop the last segment and you get the show, then the list; `/shows/edit/1` drops to `/shows/edit`, which means nothing. Same shape as REST and Rails (`/photos/new`, `/photos/:id/edit`), but with `add` instead of Rails' `new`: it is the word the app uses ("Add show", "Add your first show"). A UUID is never `add`, so the two cannot collide. A position changes when shows are deleted or re-sorted, so a saved link would open another show; sequential numbers would need a counter in storage and collide when devices sync (§7). Shorter ids may come with TMDB ids (M3). |
| D39 | 2026-11-04 | On wider screens (tablet and desktop) the add/edit page is one narrower form column, centred – as on a sign-in page, e.g. Netflix's. Its max width is in rem (D27). No preview of the card next to the form. | A form is one focused task, and centring frames it as one thing to do; the phone layout stretched to 1280px looked like a phone form pulled wide, and long fields are hard to scan. The page title moves from the left edge (Home) to the centre – accepted for a focused page. A preview repeats what the fields already say; the "Shown as S02 E07" hint covers the one value that is formatted. |
| D40 | 2026-11-04 | The part of a show the user decides – title, status, service, last watched episode – is the type `EditableShowFields` (`Omit<TrackedShow, 'id' \| 'addedAt' \| 'updatedAt'>`, in `tracked-show.ts`). `ShowStore.add` takes it whole and `update` takes `Partial<EditableShowFields>`; the form maps to it with `toEditableShowFields`. Renamed from `NewShow` / `toNewShow`. **Renamed `ShowPostModel` / `toShowPostModel` in D108, and `update` takes the whole of it since D107.** | The same type feeds both adding and updating – the mapper keeps `service: undefined` precisely so an update clears it – so "new" was wrong half the time. A type is named after what it is, not when it is used: the fields the user owns, while the store owns the id and the timestamps. Not `ShowDetails` (the show page in M3), not `ShowInput` (reads as Angular's `input()`), and not separate create/update DTOs (two names for one shape). |
| D41 | 2026-11-05 | Form errors show after the user has tried to save, not when they leave a field. From then on they follow the value live, so a fixed field loses its error while the user types. Signal Forms has no "submitted" state (22.2.1: `touched`, `dirty`, `submitting`), and `[formField]` sets `touched` on blur, so the page keeps its own signal, set in `onInvalid`; a field shows its errors when that is set and the field is invalid. A field's hint and error share one place under the control – the error replaces the hint. A failed save focuses the first field with an error (`errorSummary()[0]`, which is in DOM order) once the errors are rendered (`afterNextRender`). The shift when errors appear on save is accepted. | Errors on blur said "Title is required" to a user tabbing through an empty form before they had tried anything, and each message pushes the content below it down: typing in a field and then clicking Save blurs the field, the new error moves Save down, and the click can land outside it and be lost. On save, the shift answers the user's own action, and focus goes straight to the error. Reserving a line under every field (as Angular Material does) leaves gaps in a short phone form and still shifts for messages that wrap – "Either specify both season and episode…" does at 320px. Also what GOV.UK Design System recommends. Shifts right after user input don't count as layout shift (CLS) either. |
| D42 | 2026-11-05 | Error messages are `--font-size-medium` with a medium (20px) `alert-circle` icon, both in `--color-danger` (5.7:1 on the background since 2026-11-11, DESIGN.md §1.1). Replaces the small (16px) icon and 13–14px text; the small icon size has no use for now. | At 16px the icon's exclamation mark was a 3.7px line and a 1.5px dot – there, but hard to make out. A visible error is the most important text on the page, not secondary text. Stays within the size scale (D23) and the one stroke width (D24); a filled icon would break `fill="none"`. If the icon is still too faint, redraw its exclamation mark or let the error line set a heavier `--icon-stroke-width` (D24). |
| D43 | 2026-11-05 | Season and episode use a shared `NumberStepper` (`shared/number-stepper/`): − · input · +, a Signal Forms `FormValueControl<number \| null>` bound directly with `[formField]`, its lower bound read from the schema's `min()` (the `min` input), so it knows nothing about shows. The input is `type="text"` with `inputmode="numeric"` and `role="spinbutton"`; text ↔ number goes through `transformedValue`, whose parse errors become field errors. Empty (`null`) sits one step below the minimum: going down from the minimum (−, Arrow Down, Page Down) clears the field, going up from empty (+, Arrow Up, Page Up) gives the minimum, Page Up/Down step 5 (APG only asks for a larger step than the arrows; 10 was a lot for seasons and for episodes in 6–24-episode seasons) and never jump past the minimum to empty, Home goes to the minimum, End does nothing (no maximum). The input is the only tab stop; the buttons have `tabindex="-1"`, `aria-label` "Decrease season" etc., and `aria-disabled` (not `disabled`) when they can do nothing; a polite live region announces the value after a button press. Each stepper sits in its own `FormFieldWrapper`, with `appFormFieldControl` on the stepper's inner input, inside the editor's `<fieldset>`/`<legend>` "Last watched episode". | Clearing with the buttons means "not started" never takes selecting or deleting text – on a phone (D3) that means opening the keyboard first. `type="number"` turns unparseable text ("1e") into `''`, which the model cannot tell from empty; text with `inputmode` gives a digit keypad and sends everything typed through `parse` (GOV.UK also advises against `type="number"`). ARIA 1.2 says the increment and decrement buttons should not be in the Tab ring, as in the APG example: the arrow keys do the same, and two tab stops replace six. A button that becomes `disabled` while focused drops focus to `<body>`. A label's `for` only works on a labelable element, not on the stepper's host, so the id has to reach the inner input; the directive there finds the wrapper through the stepper's host (element injectors follow where the stepper is written), which keeps labels, D41 errors and `aria-describedby` in one place. |
| D44 | 2026-11-05 | The "season and episode both or neither" rule sits on the field that is missing, not on the `lastWatched` group: `required()` with a `when` that reads the other field through `valueOf` (e.g. "Enter the episode too, or leave both empty."), replacing the group `validate`. Like every other error it shows only after a save attempt and then follows the value live (D41); only the missing field turns red, and a failed save focuses it. The fieldset holds just the legend and the "Shown as" preview. | The rule only fires when exactly one of the two is empty, so the problem is always one known field, and the error goes where the user fixes it (Angular's cross-field guide says the same). The existing wrapper and directive already give it the red border, `aria-invalid`, `aria-describedby` and focus. A group error marking both fields would need both inputs to carry `aria-invalid` and the error's id, which the directive cannot do without a fieldset version of the wrapper. Accepted: at 320px the message wraps under the narrow stepper. |
| D45 | 2026-11-06 | ARIA attributes are bound with the `attr.` prefix everywhere, in templates and in `host` objects: `[attr.aria-label]`, `'[attr.aria-invalid]'`. A `false` that should remove the attribute is written `… \|\| null`. | Angular 22 also accepts `[aria-label]` in templates, but it first sends the value to a directive input with that name if the element has one, and in `host` bindings the compiler treats it as a DOM property rather than the attribute. `attr.` always sets the attribute and removes it on `null`/`undefined`, the same way in both places, so one form fits all. |
| D46 | 2026-11-06 | **Its "(optional)" removed by D224.** No "Shown as S02 E07. Leave empty if you haven't started." preview under the steppers. The fieldset holds the legend and the two steppers, and the legend says "Last watched episode (optional)", following the rule that optional fields say so in the label. This replaces the preview in DESIGN.md §2 and the "Shown as" parts of D39 and D44. | The preview repeats what the two fields already say, and the `S02 E07` format is learnt on the card, where it is shown. "Leave empty…" only says the fields are optional, which "(optional)" already covers, and the card shows "Not started" for an empty one. Without it there is no fieldset `aria-describedby` to wire up, and nothing to talk over the stepper's live region. |
| D47 | 2026-11-06 | Class members go in this order: dependencies (`inject`), inputs and models, outputs, queries, state (signals, `computed`, the form), constants, then methods – public API, template event handlers, private helpers. Classes with three or more of these groups get a one-line `//` heading per group; small classes go without. Event handlers are named for what they do (`decreaseAndAnnounce`), not for the event (`decreaseClicked`); `handleKeydown` is fine for one handler that sends many keys on. | Angular's style guide: "Group Angular-specific properties before methods" and "Name event handlers for what they do". One order makes every class read the same way. It is also needed in places: fields initialise top to bottom, so `rawValue` has to come after the `value` it wraps, and `form` after `model`. Headings on a two-member class are noise. |
| D48 | 2026-11-09 | The show editor's form model is a `linkedSignal` derived from `show()`: the stored show mapped with `toShowEditorFormModel`, or `EMPTY_SHOW_FORM_MODEL` when there is no show. `form()` gets it directly. It starts over when the show changes – when the router reuses the page for another id, or the store saves a new object for the show. | The model has to follow the `showId` input and still be writable by the form. A `signal` filled in a field initializer reads the input before the router has set it, and never follows when the page is reused for another id. An `effect` copying the show into a signal also works, but angular.dev advises against effects for passing state between signals. The model checks whether a show exists, not whether the page is in add mode (`isNewShow`), so an unknown id gives an empty form instead of a crash. Accepted: edits are lost if the show changes while the form is open – today only Save does that; revisit with sync (Later). |
| D49 | 2026-11-09 | After a successful save – add or edit – the editor goes to Home with `Router` (`inject(Router)`). The page's "Back" is a `RouterLink` to `/`, not the browser's history back. Navigation the user chooses is always a link (`<a routerLink>`), the header's "Add show" included; `Router` is only used when navigation follows an action, as after Save (DESIGN.md §2 already makes tabs and Cancel links and Delete a button). **"Back" replaced by "Cancel" in D52. Since C1 Home comes only after the server's yes, with "Saving…" meanwhile (D116) and an error on the page when the save fails (D117).** | Home is the only list until the status tabs exist. A link to `/` lands in the same place whether the page was opened from Home, a bookmark or a new tab; history back would leave the app after a link opened from outside. A link is announced as a link, follows on Enter, can be opened in a new tab and shows its URL – a button that calls `navigate()` loses all of that. Accepted: a show saved with another status than Watching is not on Home, so nothing shows that it was saved; revisit with the status tabs (go to the show's tab) or a status message. |
| D50 | 2026-11-09 | **Superseded by D98: no floating add button and no "Add show" in the header; shows are added from Search.** "Add show" lives where the screen size suits it: on phones a floating add button (plus icon only, `aria-label="Add show"`) and nothing in the header; on desktop a link in the header; on tablets perhaps both, decided when it is built. Both are links (D49). As in DESIGN.md (FAB on phone, header on desktop), which leaves tablets open. | On a phone the bottom corner is within reach of the thumb, and the narrow header keeps just the brand. On desktop a floating button over a wide grid is out of the way of nothing and far from the eye; the header is where the action is looked for. |
| D51 | 2026-11-09 | The whole show card opens the show's edit page, except the plus button. **Amended by D101: it opens the show page; the edit page goes (D102).** **Amended by D114: the stepper's two buttons, not a plus, sit above the link.** **Amended by D161: on a card with a stepper, the whole row under the meta line sits above the link and does nothing.** The link stays in the title's `<h2>` (DESIGN.md §2); its click area is stretched over the card by a pseudo-element on the link (absolutely positioned, covering the card), and the plus button is lifted above it. Not a link wrapped around the card, and not a click handler on the `<article>`. Keyboard focus on the link shows as a ring around the whole card – the same ring as the global `:focus-visible` – and none around the title; the plus button keeps its own ring. | The card is the show, and the whole card is a much bigger target on a phone (D3). A link around the card would contain the plus button – a button inside a link is invalid HTML and fails axe's `nested-interactive` rule – and screen readers would read the whole card as the link's name. A click handler is not a link (D49): no Enter, no new tab, not announced. With the stretched link the name stays the title and heading navigation still works. A ring around the card shows the area the link covers; around the title alone it would suggest that only the title is a link. Accepted: card text is hard to select, and a tap just next to the plus opens the editor instead of doing nothing. When the show page comes (`/shows/:showId`, M3, D38), the card probably opens that instead. |
| D52 | 2026-11-09 | The add/edit page has no "Back" link. Its one way out is "Cancel" next to "Save changes" – a `RouterLink` to `/` (D49) – on every screen size; the header has no "Back" link. The mockups and DESIGN.md §2 are updated. | Back and Cancel went to the same place, so one of them was in the way. In a form, "Cancel" also says that the changes are not saved, and it sits where the hand and the eye are when the form is done – within reach of the thumb on a phone (D3). Desktop and tablet also have the browser's back button and the brand link, but an app installed on an iPhone (M2) has no browser bar, so the page needs its own way out; one page for every size is simpler than hiding it on wide screens. "Back" may come back on pages that are read rather than filled in, such as the show page (M3). |
| D53 | 2026-11-09 | An unknown show id is stopped by a `CanActivate` guard on `shows/:showId/edit` (`showExistsGuard`), not by the editor. The guard returns `true` when `ShowStore` has the show, otherwise a `RedirectCommand` to the not-found page with `browserUrl` set to the URL the user asked for, so the address bar keeps it. Unknown URLs reach the same page through the wildcard route. **Since C1 the guard waits for the store's first load and returns an Observable (D110).** | One not-found page for unknown URLs and unknown ids. The check runs before the page opens, so there is no flash of an empty "Edit show" form, and the editor never has to handle a show that doesn't exist – D48's empty-model fallback is then only add mode. Keeping the URL shows the user what they asked for and lets them correct it. Accepted: the guard reads the store synchronously, which fits localStorage; with an HTTP API (Later) it returns a Promise or an Observable instead, which guards allow. |
| D54 | 2026-11-09 | No leave warning for unsaved changes on the add/edit page for now; moved from M1 to Later, to be picked up only if real use on the phone (M2) shows that edits get lost by accident. | The form has five fields and an edit usually touches one or two, so an accidental exit costs seconds, and in edit mode the stored show is untouched. It would be built only because forms "usually have it" (§1, D14). It teaches little that is new: guards are learnt with the not-found page (D53). It costs a guard, `beforeunload`, history handling for Back and a dialog choice, and still can't cover closing the tab in Safari on iOS. |
| D55 | 2026-11-10 | The show lists' empty state is a component in `shows/`, `ShowListEmpty` (`app-show-list-empty`): icon (`IconName`), heading and description as inputs, the action (link or button) projected with one `<ng-content />`. The heading is always an `<h2>`. The not-found page does not use it: it has the same look in its own markup, with the page's `<h1 tabindex="-1">` as its heading. Replaces `EmptyState` in `shared/` from the status tabs task. | Every empty state looks and behaves the same, the compiler requires the heading (projected content can't be required), and its styles stay in the component – a projected heading belongs to the page's view, which the component's styles don't reach. The not-found page is a page, not an empty list: its heading is the `<h1>` that focus after navigation targets, so it can't be the component's `<h2>`. Accepted: the tile and the centring are styled in two places; DESIGN.md describes the pattern, so they stay alike. |
| D56 | 2026-11-10 | A lookup that finds nothing returns `null` – `ShowStore.getShowById`, as `querySelector`, `localStorage.getItem` and `paramMap.get` do; `Array.find`'s `undefined` is turned into `null` with `?? null`. A value that simply isn't set is `undefined` – optional fields such as `lastWatched` and `service`, an `input()` with no value. One chain keeps one of them: the editor's `storedShow` is `TrackedShow \| null`, never `\| null \| undefined`. Form models follow Signal Forms instead: an empty number is `null` (D43). | Mixing both in one type makes every check ask which one it means, and an early `return undefined` next to a `null` from the store had already done that. Following the split the platform itself uses makes it predictable which one to expect. |
| D57 | 2026-11-10 | The Angular data layer against the backend is built the classic way first – `HttpClient` Observables, `subscribe`, error handling with operators, `toSignal` into the store – and then the reads are rewritten to `httpResource` (or `rxResource` where a read needs operators). Writes stay on `HttpClient`, as angular.dev advises against `httpResource` for mutations, with RxJS operators where they fit (`concatMap` so quick taps on "next episode" are saved in order); the auth interceptor is RxJS too. Some classic code stays as an example to look back at: the writes and the interceptor do anyway, and whether one read stays classic as well is decided when it is built. The classic version of the reads is committed on its own before the rewrite, so the before and after are in the history. In M3 the TMDB search is built both ways too: RxJS (`debounceTime`, `distinctUntilChanged`, `switchMap`) and a signal with `httpResource`. | The developer wants to learn both: the RxJS code that fills existing Angular codebases, and the signal-based code new Angular favours – and to know when to reach for which. Building the same feature both ways shows what each one takes care of (subscriptions, loading and error state, cancelling, refetching) better than either alone. |
| D58 | 2026-11-10 | The app should work on several devices – at least the phone and the laptop. Its data moves from localStorage to a server with a database, behind login, and the backend is brought forward from Later into M2. Backend, database, login and hosting were decided in their own session: D60–D78. | localStorage belongs to one browser, so a show added on the laptop doesn't exist on the phone; JSON export/import by hand is not a way to use the app every day. |
| D59 | 2026-11-10 | The delete confirmation is one component, `DeleteShowDialog` (`app-delete-show-dialog`, `shows/`): a native `<dialog>` with the show as a required input (`TrackedShow`, not its id) and a public `open()` that calls `showModal()`. The dialog does the deleting: its "Delete show" calls `ShowStore.remove`, closes the dialog and emits `deleted`; the parent decides what comes next – the editor goes to Home with `Router` (D49). The editor opens it from its own "Delete show" (`type="button"`, edit mode only) through a `viewChild` query, so the dialog sits outside the `<form>`, in its own `@if (storedShow(); as show)` block. The dialog stays in the DOM while the show exists, and the browser keeps whether it is open; Cancel calls `close()`, Escape closes it natively. Not a `model<boolean>` kept in step with an `effect`, and not created with `@if` when it opens. No generic dialog frame in `shared/` yet: when a second dialog is needed, the frame (the `<dialog>`, `open()`/`close()`, the sheet styles, `::backdrop`) is pulled out of `DeleteShowDialog`. Revised the same day: first the editor deleted, the dialog only reported the confirmation, and a template reference variable opened it. **Since C1 the dialog waits for the server – "Deleting…", with Cancel, Close and Escape refused meanwhile – and shows a failed delete itself (D118); a `404` counts as deleted (D119).** | `<dialog>` is opened and closed with calls, and `open()` is a thin layer over `showModal()` that leaves the open state to the browser. A `model<boolean>` with an `effect` holds the same state twice, and the two drift apart when Escape closes the dialog without going through the signal. Creating it with `@if` and calling `showModal()` in `afterNextRender` (the developer's pattern from Vue) avoids that and suits a dialog whose data changes between openings; here the data is always the editor's one show, so it would only add a signal and a close output to the editor. The dialog deletes because its "Delete show" means one thing only, and once deleting goes through the backend (M2) the waiting and the error have to show in the dialog – with the editor deleting, they would have to be passed back in as inputs. Navigation stays with the parent, since the dialog doesn't know where it is used (the show page in M3, perhaps). The show rather than its id: a required `TrackedShow` can't be `null`, so the dialog has no "not found" case (D56), and the parent already has it. A `viewChild` query finds the dialog in any `@if` block, while a template reference variable is only visible inside the block that declares it – the dialog would have had to go inside the editor's `<form>`, where every button defaults to submit. angular.dev has no dialog guide and Angular Aria (D18) no dialog; existing codebases mostly use CDK/Material's dialog service, which is also opened with a call. One dialog is too little to design a shared frame's API from – the possible next ones (an import confirmation in M2, something for "Add to my list" in M3, the leave warning, D54) differ in shape – and pulling it out later is cheap with one user and its tests in place (as D27, D55). Revisit `@if` or a service for a dialog whose data changes between openings. |
| D60 | 2026-11-10 | Requirements for M2. Only the developer uses the app in M2, on their own devices; still, every row has an owner (a user id) from the first migration and the API always filters on the logged-in user. Invitations and more users come when a concrete person wants in. Primary platform: the Pixel 11 Pro with Chrome, the app on the home screen; secondary: the Mac in a browser; other modern browsers, Safari on iPhone included, should work but are not tested by hand every time. Budget: at most 100 kr a month for hosting and database, free preferred. Speed: 1–3 seconds from opening the app to the list is fine, also the first time in an evening; a cold start of a minute is not. Downtime of hours now and then – a provider incident, a failed deploy fixed the next day – is accepted, and no effort is spent avoiding it. | An owner column is nearly free now, and a migration of every table, query and test later; an invitation flow is real work that only pays when someone uses it. §1's "a small group" was not concrete enough to steer the choice of login. The phone is where 95% of use is (D3); Android shares storage between Chrome and the installed app and is lenient with cookies, but friends on iPhones later keep Safari's cookie rules in play (D71). §1 promises an answer "in a few seconds": a sleeping free tier (Render: about a minute) breaks that, a few seconds does not. Uptime like a bank's is what makes hosting expensive and hard. |
| D61 | 2026-11-10 | Data protection and backup. The data is personal data of low sensitivity: EU region for server, database and any backup, HTTPS only, no home-made password storage, only the data needed (the email and the shows), no third-party analytics or tracking, and a backup is as sensitive as the database. Backup is wanted, not required, and does not steer the choice of host. In M2 there is no automatic backup: before a migration that can lose data, a manual `pg_dump` is taken and kept on the Mac (FileVault); Neon's 6-hour history is a possible bonus, not relied on. The accepted worst case is typing the shows in again. Revisited when friends' data is in the app. | A TV list is not secret, but it is personal, and friends' lists and emails will be the developer's responsibility; the EU keeps GDPR simple at no cost. The developer first asked for at most a day's loss with a tested restore, then said backup isn't critical for a personal app: the data is cheap to recreate (20–30 shows in a quarter of an hour), and a backup job needs a safe place for the dumps – never an Actions artifact in a public repo (D74). The dangerous day is a migration that drops a column, which the manual dump covers. |
| D62 | 2026-11-10 | Online only in M2. The installed app opens from the service worker's app shell, but the list needs a connection, and without one the app says so clearly. Reading without a connection – the last list, marked as such – is Later, built only if real use misses it; full offline with queued edits is out of scope. Replaces M2's "works offline" and `navigator.storage.persist()`. **No service worker in M2 (D144): the installed app needs a connection to start, and Chrome shows its own page without one.** | The app is used on the couch, at home on wifi (D3). Offline edits on two devices need conflict resolution, a project of its own that teaches little Angular. Even reading offline has traps: the code can't tell a cached answer from a fresh one, and user data in the cache must be cleared on logout. Errors in the data layer – `catchError`, `httpResource`'s `error()` – are D57 learning either way. |
| D63 | 2026-11-10 | The backend is a means, not a learning goal, and it is an own backend: ASP.NET Core minimal APIs on .NET 10 (LTS), EF Core with Npgsql, PostgreSQL and ASP.NET Core Identity. Not Supabase, and not a TypeScript backend (Hono, Drizzle, Better Auth). In Angular the API's types are written by hand; later at most `openapi-typescript` for types, never a generator that writes Angular services. | The developer knows C#, ASP.NET and EF Core (with SQL Server at work; with EF Core, Postgres differs in a provider line, case-sensitive text, its types and its naming), so the backend costs ~1–2 evenings instead of the ~5–8 a new stack would take from Angular. Supabase's free plan has no backups and pauses after a week without activity, and Pro (~$25 a month) is above the budget; it gives no own image to build (D65), and `supabase-js` returns Promises, which sidesteps the `HttpClient` and interceptor learning (D57). Shared TypeScript types, the main argument for Hono, are worth little with one table; the cost is the status and service lists, and the next-episode rule (D69), written twice. Postgres over SQL Server: free on every host, and a small image that runs natively on Apple Silicon. A generator for Angular services would write exactly the `HttpClient` code the developer is here to learn. |
| D64 | 2026-11-10 | Who writes the backend (amends D1 and D16): the developer writes the endpoints, the EF Core model, the migrations, the Dockerfile and all Angular code. When asked, Claude writes the authentication plumbing – Identity with the cookie setup, the `401` instead of a redirect, Data Protection keys in the database, the create-user command – and the developer reviews it. Claude writes the backend's integration tests (`WebApplicationFactory` and Testcontainers), as for Angular (D16, D17). CLAUDE.md is updated to match. **D88: Claude writes the walking skeleton up to the first endpoint in production; the developer's part starts after it.** | The endpoints are the API the Angular code talks to; having written them, the developer understands the errors `HttpClient` gets. The auth plumbing is a couple of evenings of documentation for code written once and not learnt from. Backend tests catch what fails unnoticed – one user seeing another's shows. |
| D65 | 2026-11-10 | Docker in M2: Compose runs Postgres on the Mac, and the developer writes the Dockerfile whose image is what runs in production – first nginx serving the Angular build (M2 A3, replacing the Docker side quest), then the .NET image serving Angular and the API (D1). Not the whole development setup in Compose. Kubernetes stays Future. **Dockerfile v1 written by Claude at the developer's request (D81).** | Docker is a learning goal (§2), and building the image that actually runs teaches what an image is – multi-stage builds, `.dockerignore`, size, environment variables, health checks – which using a container doesn't. Two steps, the small image first, make a better curve. Running the API and Angular in containers during development makes hot reload slow on a Mac and teaches little. |
| D66 | 2026-11-10 | The frontend goes live first: the static Angular app with localStorage at `watch.cseljehaug.no` on Fly, in use on the Pixel, before the backend exists (M2 A). Delete with confirmation and the steppers' overflow come before it. When the backend is live, the shows are typed in again by hand; no code moves data out of localStorage. | D11 still holds – real use early shapes M3 and M4 – and the backend with D57's rewrite is weeks away. The final address from day one means DNS and deploy are built once. Moving the data was considered – a banner reading localStorage, or an export file and an import – but retyping 15–30 shows takes a quarter of an hour, less than either. |
| D67 | 2026-11-10 | A show's id is an integer made by the database – an identity column, one counter for all users – so URLs read `/shows/1/edit`. The server also sets `addedAt` and `updatedAt`. Another user's id gives `404`. Replaces the UUID in D38; the URL's shape stays. | The developer wants readable URLs, and only the database can hand out the next number without two devices picking the same one. D38 rejected numbers because of a counter in localStorage and collisions when syncing; neither applies with a server and online only (D62). Waiting for the server's id is the most common pattern in Angular and .NET code – `201` with the created resource, a pending Save button, navigation and error handling after the answer – which is the training the developer chose over a client-made UUID. One clock decides "most recently updated" across devices. Accepted: once friends join, a user's shows get gaps in their numbers; numbers per user are more work than they are worth now. |
| D68 | 2026-11-10 | Migrations run at startup (`Database.Migrate()`) in M2. Before each deploy with a migration, the generated SQL is read (`dotnet ef migrations script`); before one that can lose data, a manual `pg_dump` is taken (D61). A migration bundle run as its own step comes if there is ever more than one instance. **D92: on Fly a deploy updates the one machine in place, so a release that fails to start is downtime until a rollback – the old version does not keep running.** | It works on any host with nothing to set up. Microsoft advises against it in production because several instances migrate at once and the app needs broad database rights; with one instance, neither applies. A failed migration stops the start, the health check fails and the old version keeps running. Reading the SQL and taking the dump are cheap insurance when backup is only wanted. Easy to change later: the migrations are the same however they are run. |
| D69 | 2026-11-10 | The API works on one show at a time: `GET /api/shows`, `POST /api/shows` (`201` with `Location`), `PUT /api/shows/{id}` with all of `EditableShowFields`, `DELETE /api/shows/{id}` (`204`), and "next episode" as a command, `POST /api/shows/{id}/next-episode`: the server applies D34's rule to what the database holds and returns the show. The command is never retried automatically; quick taps go through `concatMap` (D57). For the form, the last save wins – no version check until edits actually get lost (Later). The app fetches the list again when it comes to the foreground (`visibilitychange`). **Built in C1: one queue for every show, never retried (D120); the refetch in the store, every fetch through `switchMap` (D123).** | A `PUT` of the whole list lets a device with a stale list delete what another device added, silently. `PUT` with all fields rather than `PATCH`: the form has them all (D40), and C# can't easily tell a missing field from `null` (clearing the service). With a stale list, an absolute "E06" would step back from E07, and a full `PUT` from the card could overwrite a title fixed on the Mac; the command says what the user means, "one more episode". Two edits of the same show at once are very unlikely with one user, and refetching on focus removes most stale data. Accepted: the next-episode rule is in C# too, so D34's "one pure function" holds only on the client, where `statusAllowsSteps` still decides whether the button shows. |
| D70 | 2026-11-10 | Login is email and password with ASP.NET Core Identity, with no public registration – no registration endpoint at all. The developer's account is made with a one-off create-user command run through `fly ssh console`. Three own endpoints – `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/user` – rather than `MapIdentityApi`. The session is Identity's cookie: `HttpOnly`, `Secure`, `SameSite=Strict`, 60 days, sliding; the API answers `401` instead of redirecting to a login page, and the Data Protection keys are stored in the database. In Angular: a login page, the user from `/user`, a guard with `returnUrl`, and an interceptor that turns a `401` into the login page. Google sign-in, passkeys or password reset by email are decided when other users come (§7). **D93: the endpoint is `/api/auth/user`, renamed from `/me`; login as built is in D93–D95.** | Everything stays in the own app and database, works the same locally and in production, and can be tested; the password manager on the Pixel makes the password a once-per-device thing. It also gives the most Angular: a form with server errors, a guard, an interceptor, user state. `MapIdentityApi` adds an open `/register` to close and endpoints not needed. A cookie JavaScript can't read can't be stolen through an XSS hole and needs no token refresh – OWASP's and the IETF's advice for browser apps – and the interceptor still has a job (D57). Identity redirects to `/Account/Login` by default, which would hand Angular an HTML page. Without stored keys, every deploy makes new ones and logs everyone out. Accepted: no token-refresh exercise (MSAL does it in enterprise Angular), and friends will need password resets, which means an email service then. |
| D71 | 2026-11-10 | The frontend and the API share one origin: one container at `watch.cseljehaug.no` serves the Angular build, with `index.html` as the fallback for app routes, and `/api`. Locally, `ng serve` forwards `/api` to the API with `proxy.conf.json`. No `api.` subdomain, no CORS. | One deploy, one DNS record, no CORS, and the cookie works with `SameSite=Strict` without tricks; an API on another site (`*.fly.dev`) would make the cookie third-party, which Safari blocks. The developer had no strong view and took the recommendation. Accepted: a frontend change redeploys the API and the other way round, and CORS isn't learnt here. |
| D72 | 2026-11-10 | Hosting is Fly.io and Neon. The app is one Fly machine (personal organization, shared-cpu-1x, 256 MB for nginx, then 512 MB for .NET), always on (`auto_stop_machines = "off"`), region `fra`, no dedicated IPv4, never more than one machine. The database is Neon's free plan in Frankfurt; the health check never touches it. `watch.cseljehaug.no` is a CNAME in one.com's DNS, which stays at one.com, mail included. Prices checked 2026-11-10: Fly waives a personal organization's bill under $5 a month and the 512 MB machine is $3.69, so it costs 0 kr – about 40 kr if the waiver goes. **D92: $3.69 is the price in Fly's cheapest regions; in `fra` the 512 MB machine is about $4.26 – still 0 kr, about 45 kr without the waiver.** | The only option that is free and has no cold start for the app (Neon wakes in a few hundred ms after 5 idle minutes); it builds the developer's Dockerfile (D65), and its worst case stays within the budget (D60). Railway Hobby was the simplest – one dashboard, Postgres in a click, daily backups with a restore button – at about 55–70 kr a month (a $5 floor, a hard limit of at least $10); the developer prefers free and accepted one more evening of setup with Claude's guidance. Railway's free plan allows no custom domain and gives $1 of credit a month. Cloud Run with Neon is free but has .NET cold starts and the most cloud setup; Render's free tier sleeps for a minute; Supabase, see D63; Fly's own Postgres starts at $38 a month. A health check that queried the database every few seconds would keep Neon awake and use up its 100 CU-hours. Accepted: two places to look (`fly logs` and Neon's console), no hard spending cap at Fly (one machine is the cap), and the waiver is a policy that can change. |
| D73 | 2026-11-10 | CI and deploy. A GitHub Actions workflow, `ci`, runs lint, tests and the build – and `dotnet build` and `dotnet test` once the backend exists – on every push and pull request. Deploy is a button (`workflow_dispatch`) that runs only from `main` after a green `ci`, with `flyctl deploy --remote-only` and an app-scoped deploy token; never `fly deploy` from the Mac. Everything stays on `main`, with no deploy between M2's steps C1 and D2. | The developer wants to decide when the phone gets a new version and nothing half-finished deployed; a button gives that, and every deploy is a commit that passed CI. `fly deploy` from the Mac builds the folder as it is, uncommitted changes included, so what runs is no longer in the history. An app-scoped token can deploy that app and nothing else if it leaks. A branch for the backend was considered; with one user, going a few weeks without fixes to the phone's version is cheaper than a long-lived branch. |
| D74 | 2026-11-10 | Secrets. 1Password is the master copy of every secret – the Neon connection string, the Fly deploy token, the app password – and they are set from it (`fly secrets set …="$(op read …)"`), so no value lands in a file or the shell history. Fly holds the connection string; GitHub holds only `FLY_API_TOKEN`. Secrets are never pasted into a chat with Claude, and database dumps are never stored as GitHub Actions artifacts. The repo is made public as its own step in M2 (D4), after the deploy setup is in place and the whole history has been scanned with `gitleaks`; this settles the §7 question. **The repo turned out to be public already; see D80.** | The developer requires that no secret or confidential information is ever published. In a public repo a leaked secret is public for good – forks and clones keep it, and bots find it within minutes – so the first handling of real secrets happens while the repo is private, and what is published has been checked. Public then: the history, PLAN.md and the decisions show how the developer works, Actions minutes are free, and GitHub's push protection blocks known secret formats for free. A chat transcript is one more place a secret could leak from. |
| D75 | 2026-11-10 | Logs and monitoring in M2. ASP.NET Core logs to stdout, as JSON in production (`AddJsonConsole`), read with `fly logs` or in Fly's dashboard: method, path, status and duration, and errors with their stack traces – never request bodies, cookies, passwords or connection strings. `/healthz` (`MapHealthChecks`) without a database check. No uptime monitoring and no error-tracking service. | The least that answers "why did it fail last night?", built in and free. Hours of downtime are accepted (D60), so an alert would interrupt for nothing that matters. Accepted: errors in Angular on the phone stay in the phone's console, where `chrome://inspect` on the Mac can show them. |
| D76 | 2026-11-10 | Local development. Angular stays in the root, the backend lives in `server/` (`WatchTracker.Api`, `WatchTracker.Api.Tests`, a `.sln`), and `compose.yaml` and the Dockerfile sit in the root. Compose runs only `db`: Postgres on the Neon project's major version, a named volume, a development-only password in the file. The API runs with `dotnet watch`, Angular with `ng serve` and `proxy.conf.json`. In `Development` the API seeds an empty database with a dev user and ~10 shows covering every status and the edge cases; `docker compose down -v` starts over. Tests use their own database through Testcontainers, never the development database. An optional Compose profile builds and runs the production image against `db`. **D85 moves the solution – a `.slnx` – and `global.json` to the root; the projects stay in `server/`.** | Moving Angular to `client/` would change `angular.json`, paths and CI for nothing. Seeded data means no retyping after a reset and the odd cases always exist; tests with their own database can't spoil what is being worked on. Accepted: three things to start (`docker compose up`, `dotnet watch`, `ng serve`); an `npm run dev` that starts them all can come if it gets annoying. |
| D77 | 2026-11-10 | The Angular data layer is `ShowApi` and `ShowStore`, and `ShowStorage` goes (supersedes D6). `ShowApi` (`@Service`) is thin: one method per endpoint, returning Observables, no state. `ShowStore` stays the only thing components talk to – `shows` and `watching`, plus a loading and an error state – and is updated with the server's answers. Tests use `provideHttpClientTesting` and `HttpTestingController`. `LocalStorageShowStorage` is removed once the backend is live. **It went in C1 itself, with `ShowStorage` (D109).** | The contract itself changed – from synchronous to asynchronous, from the whole list to one show at a time – so D6's "a change in one place" did not survive it; worth remembering. An abstraction around `HttpClient` would stand in the way of D57's rewrite, where the reads become an `httpResource` inside the store. `HttpTestingController` is the Angular way to test HTTP and shows exactly what the code sends. Components hardly notice: they still read the store. |
| D78 | 2026-11-10 | What stays in M2 from its first version. The PWA, as M2's last step: a manifest and icons (installable), a service worker caching only the app shell, a message without a connection, a "new version" prompt with `SwUpdate`; until then a home-screen shortcut from Chrome. JSON export/import moves to Later. `navigator.storage.persist()` is dropped. Static hosting with deploy on push is replaced by D72 and D73. **M2 keeps the manifest and the icons; the service worker and both messages moved to Later (D144).** | The PWA is a lot of Angular for little code – `SwUpdate.versionUpdates` is an Observable, plus build configurations and the service worker – and D52's "Cancel" counts on an app without a browser bar. It comes last because a service worker caching the app while the data layer changes often shows old versions ("why don't I see my change?"). Export/import was the backup (D61) and a way to move data, but the developer would rather retype than move a file (D66), which is also the worst case accepted for backup. `persist()` protected data that now lives on the server. |
| D79 | 2026-11-11 | Hosting and CI are set up by Claude (amends D64 and D72's "with Claude's guidance"): Claude writes the GitHub Actions workflows, `fly.toml`, `.nvmrc` and similar configuration, and runs the commands that need no account login and no secret. The developer creates the accounts (Fly, Neon), handles every secret (D74), sets the DNS records at one.com, and presses the deploy button. The Dockerfiles stay the developer's (D65), since Docker is a learning goal. **Dockerfile v1 written by Claude after all, at the developer's request (D81).** | Hosting and CI are not learning goals (§2); like the backend (D63) they are a means, and the goal is the app on the phone as soon as possible. Claude had read "with guidance" as "the developer writes, Claude explains", the rule for Angular code, and the developer pushed back. Accounts, secrets and DNS stay with the developer because they are the developer's credentials and domain, and secrets never pass through Claude (D74). |
| D80 | 2026-11-11 | The repo stays public. It has been public since it was created on 2026-10-07 – found 2026-11-11 – so D74's "public after the deploy setup" never applied. From now on: secret scanning and push protection on, the whole history scanned with `gitleaks`, and the Actions settings kept as they are – a read-only default token, and approval before a first-time contributor's pull request runs a workflow. No `pull_request_target`, no self-hosted runners, and the login locks an account after repeated failed attempts (B3). | The developer wants the portfolio value (D74), and nothing secret has been committed. A public repo's risks are that a mistake is public for good and that anyone can read how the app works. The answer to the first is to keep secrets out (D74) and let push protection catch slips; the answer to the second is not to rely on secrecy – the API's routes and the login endpoint are visible, so the protection is the login itself, lockout and HTTPS. Workflows from forks get no secrets and a read-only token, and `ci` uses no secrets. |
| D81 | 2026-11-11 | Claude wrote Dockerfile v1, its `.dockerignore` and `nginx.conf` (M2 A3) at the developer's request, with every line commented and explained; the developer reviews them (amends D65 and D79). Who writes Dockerfile v2 (M2 D1) is decided when it starts. | The developer didn't want to write it, but wants to understand it, so Docker is learnt by reading and asking rather than writing this time. The goal is the app on the phone soon (D66), and v1 is about twenty lines that D1 replaces. |
| D82 | 2026-11-11 | Buttons get their look from one attribute directive on the native element – a selector such as `button[appButton], a[appButton]` – with one typed `variant` input, a union of the looks in use (for example `'primary' \| 'secondary' \| 'danger' \| 'danger-quiet'`), mapped to classes through `host`; the styles stay in `_base.scss`. Not a component per variant, not an `<app-button>` wrapping a `<button>`, and no `quiet` boolean beside the variant. The implicit accent style on `button[type="submit"]` goes, so the look is always written in the template. Built in M1's styling pass, after delete; until then buttons use the classes. | Wrapping the native element would mean forwarding `type`, `disabled`, `autofocus`, `form` and every `aria-*` as inputs, a host element in the layout (as the dialog's host in the form's flex column showed), and a second component for the links that look like buttons (D49). An attribute selector keeps the real `<button>` or `<a>`, as Angular Material does (`<button mat-flat-button>`, `<a mat-button>`), and is the pattern `appFormFieldControl` already follows. A union lets the compiler catch a misspelt variant, which a class string doesn't, and has no impossible combinations such as a "quiet primary". |
| D83 | 2026-11-11 | The season and episode errors are shown together under both steppers, left-aligned and full width, by a `FieldErrors` component that the editor places there and points at each field's `FormFieldWrapper` through a template reference variable. The wrapper still owns the errors: their id, `aria-describedby` and when they show (D41); it only stops rendering them itself. The error stays on the field (D44), so that field still turns red and gets focus after a failed save. Built by the developer after delete – on 2026-11-12, as `FormFieldErrors`, which checks `errorsVisible()` itself and has `display: contents` on its host. | D44's rule is about the pair, so its message reads better under both, and under one stepper it wraps into a 136px column on a phone. Moving the error to the `lastWatched` group instead would leave `focusBoundControl()` (D41) without a control to focus. Keeping ids and timing in the wrapper means the screen-reader link can't drift from the visible message, and moving the markup into `FieldErrors` keeps it in one place. |
| D84 | 2026-11-12 | The delete dialog has no icon tile – the developer left it out on purpose, which amends DESIGN.md §2 ("Delete dialog"). On phones it becomes a bottom sheet that slides up from the bottom edge, without the movement under `prefers-reduced-motion`, like the route transitions. Built last, in M1's styling pass; until then the dialog is centred on every size. | The tile looked out of place in the dialog – the developer's visual call within the rules (D26); the red "Delete show" button still marks the action as destructive. The bottom sheet puts the buttons within the thumb's reach, but the centred dialog works on the phone today, so it doesn't hold up M2. |
| D85 | 2026-11-12 | The .NET solution sits in the root: `WatchTracker.slnx` – the XML format `dotnet new sln` makes in .NET 10, not the old `.sln` – listing `server/WatchTracker.Api` and `server/WatchTracker.Api.Tests`, with `global.json` beside it (SDK 10.0.404, `rollForward: latestFeature`), so it covers everything under `server/`. `dotnet build` and `dotnet test` run from the root, in CI too. The projects and `server/.gitignore` stay in `server/`, and Angular stays a plain folder, not a JavaScript project (`.esproj`) in the solution (amends D76). | The developer opens the repo in Rider, which has no C# support in a folder opened without a solution, so a solution in `server/` meant two windows; with it in the root, one window has both – like the solution the developer knows from work. An `.esproj` would wrap the Angular CLI's build in MSBuild for nothing: `ng serve`, `ng test`, CI and the Docker build call the CLI directly. Accepted: two .NET files in the root beside the npm ones. |
| D86 | 2026-11-12 | The backend's tests use xUnit v3 – `dotnet new install xunit.v3.templates`, then `dotnet new xunit3 -f net10.0`, since the template defaults to `net8.0` – on Microsoft.Testing.Platform: the test project is an executable, and `global.json` sets `test.runner` so `dotnet test` uses it. The template's placeholder test (`UnitTest1`, `Assert.True(true)`) stays until the first real test replaces it in B2 – `/healthz` answering while the database is down (D75) – because a run with no tests ends with exit code 8, which fails `dotnet test` and CI. | xUnit v3 is the maintained version – the SDK's own `xunit` template still makes v2 (2.9.3), which is in maintenance – and works with `WebApplicationFactory` and Testcontainers (B3, B4). Microsoft.Testing.Platform is the template's default and a runner .NET 10's `dotnet test` supports natively. Accepted: a test that tests nothing, against D17, until B2. |
| D87 | 2026-11-12 | Claude wrote `/healthz` and the logging setup (B1) at the developer's request, with comments on what each must not do; the developer reviews them. Both are hosting plumbing, like the configuration in D79 – the developer still writes the endpoints (D64). | The developer had no experience with health checks or ASP.NET Core's logging and preferred to learn them by reviewing a few explained lines. What matters is what they must not do. The logs must never hold headers or bodies, where cookies and passwords travel. And the health check must not touch the database: Fly's proxy stops sending traffic to a machine whose check fails, so with one machine a database check would turn a sleeping Neon into a 503 for the whole app, Angular included. Both rules are in the comments in `Program.cs`. |
| D88 | 2026-11-12 | A walking skeleton first: Claude writes the backend up to one endpoint in production – `compose.yaml`, the .NET job in CI, EF Core with the `Show` entity and the first migration, `GET /api/shows`, Dockerfile v2 and the `fly.toml` changes – and the developer reviews each piece, creates the Neon project, sets the secret and presses deploy. `GET /api/shows` is open until login (B3): the database is empty and no endpoint can add to it, so nothing can leak; login comes before `POST` and before any real data. After the skeleton the developer writes the endpoints and the migrations (D64), Claude writes login (B3). D1 and D2 move before C (amends D64, D65 and M2's order). | The backend is a means (D63); the developer learns from Angular and RxJS in C1 and C2, not from wiring up a backend. The riskiest parts – Dockerfile v2, Neon, migrations, secrets, the first deploy of the new image – are proven early and in small, reviewed steps, and C1 gets a real API in production to call. Accepted: Compose and Dockerfile v2 are learnt by reading, as Dockerfile v1 was (D81). |
| D89 | 2026-11-12 | The API's conventions, which the developer's endpoints follow: minimal APIs with the handler as a lambda in `MapGet`/`MapPost`, grouped per resource in a static `XxxEndpoints` class with a `MapXxxEndpoints` method – not controllers (confirms D63). What the API returns is `XxxModel` (`ShowModel`), what `POST` and `PUT` take is `XxxPostModel` (`ShowPostModel`, only the fields the user decides – Angular's `EditableShowFields`), and the entity → model mapping is a static `MapFrom`, with `MapListFrom` for a list. Null properties are left out of the JSON by one setting in `Program.cs` (`WhenWritingNull`), not by attributes on each model. | The developer knew only controllers; minimal APIs are ASP.NET Core's default for new APIs and where new features land first (validation in .NET 10), and five or six endpoints are a cheap place to learn them. The names follow the developer's convention from work (`Model`, `PostModel`, `MapFrom`, `MapListFrom`), since the developer will write the rest. One JSON setting keeps every model alike and leaves the records free of attributes. |
| D90 | 2026-11-12 | The backend's integration tests (by Claude, D64): `ApiFactory` – a `WebApplicationFactory<Program>` with its own `postgres:18` container from Testcontainers – is a class fixture (`IClassFixture<ApiFactory>`), so each test class gets its own container and database and the classes run in parallel; the tests in one class share it, and each starts by emptying the tables it uses. A test that stops or breaks its database makes its own `ApiFactory`. The app runs as `Testing`, not Development, and gets the connection string with `UseSetting`. Test data goes straight into the database through the app's `DbContext` until an endpoint can make it. A response's shape is checked against the expected JSON (`JsonNode.DeepEquals`), not by reading it back into the API's own models. | A container per class costs a couple of seconds and keeps the classes from seeing each other's data, without a reset library (Respawn) or a database per test; one container for the whole run (an xUnit assembly fixture) is the next step if the classes get many. `Testing` keeps the Development seed out. `UseSetting` is the way that reaches `Program.cs` before `builder.Build()` – the factory passes it on as a command-line argument – where `ConfigureAppConfiguration` comes too late. Reading the response as JSON tests what Angular receives: reading it into `ShowModel` would pass with `"service": null` and with PascalCase names, since the web defaults ignore case – the two things that can break unnoticed. |
| D91 | 2026-11-12 | Dockerfile v2 and how the API serves Angular (M2 D1, written by Claude per D88). Three stages – Node builds Angular from only the files it reads, the .NET SDK restores from the `.csproj` and publishes, `aspnet:10.0` runs it as the non-root `app` user on 8080 with Angular in `wwwroot`. In `Program.cs`: `UseStaticFiles` before `UseHttpLogging`, `index.html` with `Cache-Control: no-cache`, `MapFallbackToFile("index.html")` for Angular's routes and `MapFallback("/api/{**path}")` returning `404`; `UseResponseCompression` for HTML, CSS and JavaScript only (`EnableForHttps`); `GssEncryptionMode = Disable` on the connection string. `nginx.conf` goes. The Compose profile `app` runs the image against `db` on port 8091. **D92: in production Fly's proxy compresses the API's JSON anyway.** | One origin as D71 decided, with what nginx did in v1 kept: the fallback, `no-cache` on `index.html` and compression – without it `main.js` would go from 120 kB to 272 kB on the phone's first load. Compression is limited to Angular's file types so no response that could hold a secret is compressed, which is what makes compressing over HTTPS unsafe (BREACH); the API's JSON is small anyway. Without the `/api` fallback a mistyped API URL would answer `200` with `index.html`, and `HttpClient` would fail on parsing HTML instead of reporting a `404`. Static files before the logging keep a page load to one log line, not one per bundle and font. The non-root user means a hole in the app can't rewrite the image's files. The GSS setting removes a misleading plain-text "Error:" line at every start from logs that are otherwise JSON; neither Postgres here nor Neon uses Kerberos, and setting it in code means the Neon secret needs nothing extra. Port 8091 because 8080 and 8090 are taken on the Mac. |
| D92 | 2026-11-13 | Production on Neon and the ASP.NET image (M2 D2, the end of the walking skeleton, D88). Neon: Postgres 18 in `aws-eu-central-1`, the default database `neondb`, and the **direct** connection, not the `-pooler` host, in Npgsql's key=value form with `SSL Mode=VerifyFull` and `Channel Binding=Require` – the value without the quotes Neon's C# snippet has. `fly.toml`: port 8080, the check on `/healthz` with a 30-second `grace_period`, 512 MB. A new secret is set with `--stage` and goes live with the next deploy. A rollback is `fly deploy --image <the previous release's image>` from the Mac – the one exception to D73, as it builds nothing – with `--config` pointing at the old `fly.toml` when the deploy changed it too. Prices are written in PLAN.md only, not in code comments or commit messages. Fly's proxy compressing the API's JSON is accepted. | EF Core's migration lock ("Acquiring an exclusive lock") is a session-level advisory lock, which the transaction pooling of Neon's PgBouncer breaks; one app with Npgsql's own in-process pool doesn't need PgBouncer. Npgsql doesn't read `postgresql://` URLs, and left-over quotes make the first key `"Host`. VerifyFull checks Neon's certificate against the image's CA store, and channel binding ties the login to the TLS connection; Npgsql has both since 8.0. The grace period covers the migrations and a waking Neon before the app listens; the first start took 4 seconds. `--stage`, because deploying the secret alone would restart nginx for a value it never reads. Fly's rolling deploy updates the one machine in place and doesn't reliably roll back by itself, so the rollback was ready before the first deploy; the nginx image needs its own config, as it listens on 80 and has no `/healthz`. Fly prices a region as the cheapest region's price times a multiplier – 1.154 in `fra` – which D72 missed; prices change, and one place is easier to keep right. The proxy compresses whatever the app hasn't (`Content-Encoding: none` opts a response out); BREACH needs a secret in a body beside text the attacker chooses, fetched with the victim's cookie, and `SameSite=Strict` (D70) keeps other sites' requests from carrying it. |
| D93 | 2026-11-13 | Login as built (M2 B3, by Claude, D64; amends D70). An own `User : IdentityUser` with Identity's table names (`AspNetUsers` and three side tables) through `IdentityUserContext` – users without roles – and `AddIdentityCore`, not `AddIdentity`. Passwords of at least 15 characters with no class rules; a unique email. The cookie is `__Host-watchtracker`, with `CookieSecurePolicy.Always`, since Fly forwards plain HTTP. Every failed login gets the same empty `401` – an unknown email, a wrong password, a locked account; an idea of `429` for a locked account was dropped. Every endpoint requires a login through a fallback policy (`RequireAuthenticatedUser`), and only `/healthz` and Angular's pages are `AllowAnonymous()`. A middleware answers `403` to a change (not `GET` or `HEAD`) whose `Sec-Fetch-Site` header is present and not `same-origin`. The logged-in user is `GET /api/auth/user`, not `/me`, and the endpoints have `TypedResults` return types. Claude wrote the `AddLogin` migration; the owner column on `Show` and its migration are the developer's in B4, and `/api/shows` requires a login from B3. | A table named `User` clashes with Postgres' reserved `user` – `SELECT * FROM user` returns the role's name. The `__Host-` prefix stops another subdomain from setting or replacing the cookie. One `401` for every failure doesn't tell whether an account exists or is locked. With the fallback policy a new endpoint can't be left open by mistake. `SameSite=Strict` counts other subdomains of the same domain as the same site; the browser's `Sec-Fetch-Site` tells same-origin from same-site and closes that gap, while curl and the tests, which send no such header, are let through. `/user` names the thing returned rather than the caller, at the developer's request; return types make the endpoints' answers readable at a glance. |
| D94 | 2026-11-13 | Accepted with login (B3): logout only deletes the browser's cookie – a copied cookie works until it expires or the password changes, as the security stamp is checked every 30 minutes (hence B5); five wrong passwords lock the account for five minutes, which anyone who knows the email can repeat; the Data Protection keys are stored unencrypted in `DataProtectionKeys` – the log warns when a key is made, every 90 days – and follow every Neon branch and dump; without a login, an unknown `/api` path or a missing file gets `401`, not `404`. One account per email is enforced in the database by the unique `UserNameIndex`, since the user name is the email; `EmailIndex` stays non-unique. | Ending sessions on the server needs a session table; for one user, changing the password does the same. Lockout protects the public login against guessing (D80), and five minutes is short enough to wait out. Encrypting the keys needs a certificate or a key vault – more secrets to keep, while the database is the thing to protect anyway, and D74 already keeps dumps out of artifacts. The `401` comes from the fallback policy, which runs before the `404` fallbacks; a logged-out user can do nothing on `/api` anyway. A unique `EmailIndex` would be a third lock and a migration. |
| D95 | 2026-11-13 | Users are made by commands in the app itself (D70). `dotnet WatchTracker.Api.dll create-user <email>` runs after `Migrate()` and stops before `app.Run()`; it reads the password twice at a hidden prompt, never as an argument, refuses input from a pipe, turns off the terminal's bracketed paste and rejects a line with an escape sequence in it. In production it runs through `fly ssh console`, from `/app`. The Development seed runs in `Program.cs` after `Migrate()` instead of in EF's `UseSeeding`: the dev user from `appsettings.Development.json` (test values) through the same `CreateUserCommand.CreateAsync`, then the shows; the tests' users are made through it too. `appsettings.Development.json` is left out of the publish output (`CopyToPublishDirectory="Never"`). | One program with the app's own setup – the connection string, Identity's rules, the hashing – rather than a second tool in the image; the running app holds port 8080, so the command must not start Kestrel. An argument would land in the shell history and the process list. With bracketed paste on, a terminal wraps pasted text in `ESC[200~ … ESC[201~`, and `ReadKey` returns the markers' characters: both prompts got the same extra characters and matched, so a pasted password was stored wrongly – found when pasting into the production prompt failed; the password was typed by hand instead, and the fix came after. `UseSeeding` only gets a `DbContext`, and a user needs `UserManager` to hash the password; the user comes first so B4 can give the shows an owner. Without the file in the image, `ASPNETCORE_ENVIRONMENT=Development` on Fly stops the app at start-up instead of creating a user whose password is public. `/app` is the content root; elsewhere `appsettings.json` isn't found. |
| D96 | 2026-11-13 | Two review findings after B3. A `set-password <email>` command, written by Claude (D64), comes before real data goes in (D3) – B5. Security headers – `Strict-Transport-Security`, `X-Content-Type-Options` and protection against framing – are their own task (D5), not part of login. | Without a way to change the password, a lost phone or a leaked password means editing the database by hand, and D94's answer to a copied cookie doesn't exist. The session is safe without the headers – the `__Host-` cookie is never sent over HTTP, and `SameSite=Strict` keeps it out of other sites' frames – but HSTS sends the browser straight to HTTPS after a first visit, so a hostile network can't answer an `http://` request with a fake login page. `UseHsts()` sends nothing behind Fly, as it only acts when `Request.IsHttps`. |
| D97 | 2026-11-16 | set-password as built (M2 B5, by Claude, D64, D96). `SetPasswordCommand.SetAsync` runs `UserManager.PasswordValidators` itself, then sets `PasswordHash`, `LockoutEnd = null` and `AccessFailedCount = 0` on the user and saves them with `UpdateSecurityStampAsync` – one `UPDATE`; not `ResetPasswordAsync`, nor `RemovePasswordAsync` then `AddPasswordAsync`. The command looks the user up before the prompt, says plainly when no user has the email, and never asks for the old password. The hidden prompt moved from `CreateUserCommand` to `PasswordPrompt`, shared by both commands. The commands return Unix exit codes as `int`. The 30-minute stamp check is tested with `SecurityStampValidatorOptions.ValidationInterval` at zero in that test's own host, and was checked in production with a cookie saved before the change. Accepted: `AccessFailedCount = 0` has no test of its own; a login attempt that changes the user while the password is typed makes Identity report a concurrency failure, with nothing changed. | `ResetPasswordAsync` needs a reset token, and with it `AddDefaultTokenProviders()`, which the app doesn't register; removing and then adding saves twice, so a refused password would leave the user with none – the test saw it. One `UPDATE` means everything changes or nothing does, and the validators carry the same rules as create-user. Looking up first catches a mistyped email before the password is typed twice. Telling an unknown email apart is fine in a terminal on the server: whoever can run the command can already read the database, and being there is the permission – the public login keeps its one `401` (D93). Exit codes are what the shell's `&&` and CI read: 0 is success, anything else an error. A zero interval tests what a lost phone would see rather than the stamp column, and the request before the change shows the `401` comes from the new password. The first successful login resets the failed count anyway. |
| D98 | 2026-11-16 | Navigation (designed in seven rounds with the developer, compared with JustWatch, TMDB, Trakt, Letterboxd and TV Time). On phones, below 48rem, a bottom navigation with Watching · Library · Search: router links with icons and visible labels, `aria-current="page"`, shown on every page but the add page and login. From 48rem it is a header with the links Watching and Library, the search field on the right (wide enough to read at rest, growing to the left with focus) and the account icon. The account icon (`/account`: email, log out, About with the TMDB and JustWatch credits) sits top right at every width. "Add show" leaves the header, and the floating add button is never built: supersedes D50. Tapping Search grows the icon into the field (View Transitions). | Search should be within reach of the thumb on the phone without covering the list. A field always floating over the list was rejected: adding is rarer than updating. A search icon in the header was rejected too: it is out of reach, and no longer common on phones. A bottom navigation fits three or more real destinations (Material: 3–5), and Watching, Library and Search are three. The account is visited rarely and is mostly settings, so it stays at the top, as in Google's apps; it can become a fourth tab if it ever holds something to look at (statistics). |
| D99 | 2026-11-16 | Watching and Library. Home (`/`) shows only the shows being watched ("Continue watching"); the status tabs move to Library (`/library/want-to-watch`, `/finished`, `/dropped`), which opens on Want to watch and has no Watching tab. In M4, "Up next" is two sections on Watching – "Ready to watch" (aired episodes after yours) and "Caught up" (waiting for the next one) – not a page of its own. | Watching is what is opened daily (D12), and it stays focused on the one-tap action. Library is where you look for the next show to start, and the name covers all three statuses ("Watchlist" doesn't). Up next sorts the same shows by whether something is out, so it belongs on Watching. |
| D100 | 2026-11-16 | Search. One page on every size, `/search?q=…`, with results as you type (debounced, `replaceUrl`), not a dropdown or combobox under the field. Shows already in your list are matched locally and come first, marked "In your list · Watching · S04 E12". A result shows the poster, the title (wrapping, never cut), years, country, channel and seasons, and from M4 where it streams. Two icon buttons per result, icons only: the bookmark adds to Want to watch, the plus adds to Watching without progress. Their names carry the title, country and year. After adding, the result updates, and a message (`role="status"`, about 10 s, paused while hovered or focused) says "Added X to Watching" with "Set progress" to the show page. Manual adding is always visible: "Add manually" on the count line, "Can't find it? Add “q” manually" under the results, and a button before typing and on no results – all to `/shows/add?title=…`. A first-visit tip explains the icons; "Got it" hides it, remembered in `localStorage` behind a small service. The field gets focus on the page, not the `<h1>`. | A page has an address, works the same on phone and desktop, and needs no combobox (Netflix and Spotify do it this way; JustWatch and TMDB use dropdowns). The buttons decide the status, so no default status is needed and both are one tap – as JustWatch, TMDB, Trakt and Letterboxd do with "later" and "watching". A bookmark, not a star: a star means rating or favourite. Icons keep the results compact; the tip, the message and the names explain them. A show missing from TMDB must always be addable. The tip is per device in `localStorage`: one flag isn't worth an endpoint and a migration, and it moves to the server with a `UserSettings` table if My subscriptions brings one. |
| D101 | 2026-11-16 | **Amended by D227: a TMDB address for a show in your list sends on without `replaceUrl`; the router replaces it where it is in the history.** **Amended by D212–D214: Your show has no "Where I watch it", Where to watch is "Streaming in Norway", the facts grow, and "Find on TMDB" is in LATER.** **Amended by D220–D222: no backdrop on phones, two columns from 48rem and three from 64rem, and Your show has no visible heading.** The show page. One component for a show in your list (`/shows/:showId`, manual shows too; keeps D38) and a TMDB show that isn't (`/shows/tmdb/:tmdbId`, by TMDB's id; replaced by the show's own URL after adding, and sent on to it when the show is already in the list – both with `replaceUrl`; the route comes before `shows/:showId`, as `shows/add` does). Renamed from `/tv/:tmdbId` the same day: in an app where everything is TV, `tv` didn't say what set it apart, and `shows/tmdb` says which id the address holds. Two parts: the show (backdrop, poster, title, facts, TMDB score, About, Seasons, and from M4 Where to watch with the JustWatch credit) and "Your show" (status, last watched episode, where I watch it, the title for manual shows, Delete). Not in your list: the two add buttons with text in Your show's place. Phone order: hero, Your show, Where to watch, About, Seasons; from 48rem: poster, info, and a sticky right column with Your show and Where to watch. No cast, trailers, reviews or similar shows. The card opens the show page (amends D51); the not-found guard moves to `/shows/:showId` (D53). A manual show offers "Find on TMDB" to link it. | The show page answers the goal questions – what is it, where am I, where do I watch it – and little else (§1). You usually come from the list to update, so Your show comes early on the phone. One component for both cases, as the only difference is whether Your show or the add buttons are shown. |
| D102 | 2026-11-16 | Your show saves field by field, without Save or Cancel, and the edit page (`/shows/:showId/edit`) goes. Selects save when picked, the steppers about 600 ms after the last tap, a manual show's title when the field is left (not empty). Invalid states aren't saved, and their errors (D44) show as soon as a value is invalid (amends D41 for this page). One status line, "Saving…" then "Saved", in a polite live region; a failed save keeps the value and offers "Try again". Each save sends the whole show with `PUT` (D69) through one queue: built the classic way first (D57) – `toObservable` on the form's value, `debounceTime`, `filter` on validity, `concatMap`. The fields are the existing ones: the select and the `NumberStepper`s, which get an upper bound from TMDB through `max()`. `/shows/add` stays as the manual add form, with an explicit "Add show" button. | With few, independent fields, saving each change is what phones, Google's account settings, Trakt and TV Time do – it is the smoother UX, and the card's plus already saves at once. A separate page with Save made sense with nothing else to show; the show page now holds the fields. Adding keeps its button, as it creates something. The queue keeps saves in order, so the last change wins. The developer wanted the extra RxJS: it is a learning project. |
| D103 | 2026-11-16 | The look is provisional. DESIGN.md and the mockups decide the structure, the states and the behaviour; colours, type, spacing and the treatment of images get a proper design pass later and may change a lot. The mockups (`docs/design/mockups/screens.html`) were rewritten for D98–D102 with every screen and state. | The developer expects to change much of the visual design once the app is complete; until then the rules (tokens, accessibility) hold, and the screens show what the app does, not its final look. |
| D104 | 2026-11-16 | The show endpoints as built (M2 B4, D69). The owner is `UserId`, the developer's choice of name after Identity's own, with a `User` navigation that is only there to show EF the foreign key: required, `ON DELETE CASCADE`, indexed. The user's id comes from the cookie's `NameIdentifier` claim, not a database query; a missing one throws, as every endpoint requires a login. Access is checked in the query itself – id and user in one `WHERE` (`FindUsersShowAsync`, and `DELETE`'s `ExecuteDeleteAsync`) – not by a check at the top of each endpoint or a global query filter, and another user's show is a `404`, not a `403` or an exception. `GET` lists newest first, by id. `POST`'s `Location` is `/api/shows/{id}`, the address `PUT` and `DELETE` use; there is no `GET` for one show. `PUT` answers `200` with the show; next-episode answers `200` with the show, unchanged for Finished and Dropped. Validation is .NET 10's (`AddValidation()`) with data annotations on `ShowPostModel` and `EpisodeRef` and readable messages; the `400`'s keys are C#'s names (`LastWatched.Season`). Timestamps are cut to the microsecond (`Now()`), the title is trimmed on the server too, and the routes take `{id:int}`. | Postgres keeps microseconds and .NET on Linux (CI, Fly) counts 100 ns ticks, so without the cut `POST` returned a time the list never showed; a test caught it with a simulated Linux clock, as macOS's clock already stops at microseconds. A `404` says nothing about which ids exist in the one counter for all users (D67), like login's one `401` (D93), and an exception would be a `500` for something expected. With one rule – the show is yours or it doesn't exist – a `WHERE` is the whole check, and the fallback policy already makes the login impossible to forget (D93); a global query filter is worth it with more tables and users. Angular sorts its lists itself, so the order was the developer's taste. Angular never needs one show by itself; `Location` still names its address. The unchanged show lets a device with an old list catch up (D69). Attributes keep the rules in one place and run before the endpoint, so it never sees bad input; `AllowedValues` needs constants, hence `ShowStatuses`. `{id:int}` makes `/api/shows/abc` a `404` from the `/api` fallback rather than a `400`. |
| D105 | 2026-11-16 | **Amended by D212: only the status ids once the service field goes.** Angular and C# each list the status and service ids (D31, D63), and `AngularListsTests` fails when they differ: it reads Angular's `show-status.ts` and `streaming-service.ts`, copied next to the tests by the test project, and the `[AllowedValues]` on `ShowPostModel` by reflection. Generating the ids from C# into a TypeScript file is in LATER. | The developer wanted one list; generating it needs a rewrite of both Angular files and a test that writes source code, for two short lists that rarely change – and M4 may change what the service list is (D100). Reading what the validation allows, rather than a copy of it, means the test can't pass while the API refuses an id Angular sends. CI checks out the whole repo, and the Docker image builds only the API, so the copied files cost nothing there. |
| D106 | 2026-11-16 | From B4, Claude hands over the backend's code – the endpoints, the model, the migration commands – one small step at a time with short explanations, built and tested in a copy of the code first; the developer types it in, asks, and commits (amends D64). Claude still writes the tests, and edits the application code only when asked – as for the comments, `Now()` and `DELETE` in B4. Comments stay short: only what the code doesn't show. | Hosting and the backend had already taken more time than the developer wanted (D63); typing the code in keeps it in the fingers without the searching. Angular stays guide-first (D1). The developer found the first comments unclear and too long. |
| D107 | 2026-11-17 | The data layer as built in C1 (D57, D77). `ShowApi` has one method per endpoint and no state. `ShowStore` starts with an empty list and calls `load()` from its constructor; `load()` can be called again, and one `status` signal says `'loading'`, `'loaded'` or `'error'`. `add`, `update` and `delete` return the request as an Observable with `tap` putting the server's answer in the list, and the caller subscribes: the editor and the delete dialog with `await firstValueFrom(...)`. `stepToNextEpisode` subscribes in the store and doesn't check the status. `update` takes the whole `ShowPostModel` (amends D40). `watching` compares `updatedAt` with `Date.parse`. **`status` became `initialLoad`, about the first load only, with `refreshHasFailed` beside it (D124).** | A union can't say "loading" and "failed" at once, as two signals can, and it is the shape `httpResource`'s `status()` has in E1. The caller needs to know when a write is done and whether it failed – the editor for "Saving…" and the navigation (D49), the dialog for its waiting and error (D59) – which it can't if the store subscribes; with `tap`, the store still keeps the list right, and only after the server's yes. Awaiting the request inside Signal Forms' `action` keeps `submitting()` true while it runs, which shows "Saving…" and refuses a second submit; a `subscribe` inside `action` ends it at once. No one needs next episode's answer but the store, and the `concatMap` queue (D69) belongs there for every list of cards. The server applies D34 and returns the show even when it changes nothing (D104), so the store takes its answer as it is, and a device with an old list catches up; the card's `statusAllowsSteps` hides the button, so a second check in the store could never differ. `PUT` overwrites every field (D69). The server leaves out trailing zeros, so a show saved on a whole second has no decimals, and compared as text it sorts wrongly against one saved later in the same second. |
| D108 | 2026-11-17 | `EditableShowFields` is renamed `ShowPostModel`, and `toEditableShowFields` `toShowPostModel` (supersedes D40's names); `ShowId` is an alias for `TrackedShow['id']`. The id in a URL is made a number with `Number()`: in the guard, and in the editor's input through a `transform`, `toShowId`, that leaves the add route's `undefined` alone. | The developer's choice: the same name as the C# record `POST` and `PUT` take, so the two sides read alike. `ShowId` rather than `TrackedShowId`, since the route parameter, the editor's input and the store's methods all say `showId`. `numberAttribute` turns `undefined` into `NaN`, and `parseInt` reads `12abc` as 12; `Number()` gives `NaN` for both, so the guard's not-found page covers them. |
| D109 | 2026-11-17 | `ShowStorage`, `LocalStorageShowStorage`, its spec and the predicates only it used (`isTrackedShow`, `isEpisodeRef`, `isShowStatus`, `isStreamingService`) are deleted in C1, not after D3 (amends D3 and D77). The API's answers are not checked at runtime: `get<TrackedShow[]>` is a promise to the compiler, held by the server's validation and the contract tests (`AngularListsTests`, the JSON in `ShowEndpointsTests`). Revisit with `httpResource`'s `parse` in E1. The Pixel's localStorage is left as it is, unread; ~~the list is screenshotted before C1 and C2 go out~~ – not needed, the developer doesn't need the old list (2026-11-24). | `LocalStorageShowStorage` extends `ShowStorage` and accepts only text ids, so it couldn't stay as it was, and git keeps it. The predicates existed because localStorage could hold anything – an older version's data, edits in DevTools, a half-written save; the API is the app's own, and its contract is tested in CI. Kept, they would be code no one calls that must follow every change to the types, as the number id. |
| D110 | 2026-11-17 | `showExistsGuard` waits for the store's first load (D53): it returns `ShowStore.status$` with `filter` skipping `'loading'` and `map` making the guard's answer. `status$` is made with `toObservable` once, as a field in the store, not in the guard. No `take(1)`: the router takes the first value and unsubscribes. When the load fails, the guard sends to Home with `browserUrl: state.url`, so the address bar keeps the edit URL and a reload tries again; a `401` is C2's, where the interceptor sends to the login page. | `toObservable` makes an effect that is destroyed with its injector, not when the subscriber leaves – for a guard that is the root injector – so one made in the guard would leave an effect behind at every visit to an edit page. The router runs every guard through `first()` (angular.dev, "Route guard return types"), so `filter` is what matters: without it `'loading'` is the first value, and the guard answers before the list is there. The not-found page would say a show doesn't exist when the server didn't answer; `false` leaves an empty page under the header when the URL was opened directly; `true` would open the editor with no show. Home is where the list's error belongs (C1 step 5), and keeping the URL is D53's pattern. Accepted: Home shows under an edit URL until the user moves on, and until Home shows the error it shows the empty state. **Home shows the error since C1 step 5 (D112). Since D124 `status$` is `initialLoad$`, and a fetch again no longer holds the guard up. `toObservable` sends a new value only after the next render, so both stores keep their state in a `BehaviorSubject` since D134.** |
| D111 | 2026-11-18 | Home freezes its order (D36) the first time `ShowStore.status` is `'loaded'`: `openedOrder` is a `linkedSignal` with the status as `source` and a `computation` that returns `previous.value` once there is one, the ids of `watching()` when the status is `'loaded'`, and `null` before that. Home opened on a loaded list freezes at once, a refetch never freezes again, and an empty list is frozen too (`[]` is not `null`), so a show started later comes first. | A field initializer runs once, when Home opens; at app start the list was still on its way, so it froze an empty list and a tapped card moved to the top. A `computed` can't remember its own earlier value; `linkedSignal`'s `previous` is that memory, without an `effect` writing a signal. Freezing on `'loaded'` rather than on a non-empty list keeps "has the data arrived" apart from "is there anything in it". `linkedSignal` is lazy – it computes when read – so the tests render while the request runs, as the app does, or a break in the `'loading'` case goes unseen. |
| D112 | 2026-11-18 | Home's states: the page's own list wins over the store's status. Until Home has its list (`openedOrder` not `null`) it shows "Loading…" while the status is `'loading'` and an error while it is `'error'`; once it has the list it shows the list – or the empty state – whatever the status, so a refetch never hides it. The rule lives in Home as `computed`s (`hasList`, `displayLoading`, `displayLoadingError`), not as booleans on the store. The `PageHeader` stays in every state, and the count under the title shows only with a list. The error reuses `ShowListEmpty` – `alert-circle`, "Couldn't load your shows", "Check your connection and try again." – with `role="alert"` and an outlined "Try again", which calls `ShowStore.load()` and moves focus to the `<h1>`. Not yet: an error when a list on screen is fetched again is not shown (C1, the refetch on `visibilitychange`: a message beside the list, not instead of it), and placeholder cards for the loading come in a session of their own. Accepted: Home opened during a refetch shows "Loading…", and after a failed refetch the error, though the store still holds the old list, since the page's list is tied to the status; the edit URL stays in the address bar after the guard sends to Home (D110), also once "Try again" has loaded the list. **The placeholder cards came 2026-11-18, with "Loading…" on the line under the title (D113). The accepted cases went with D124: `initialLoad` is about the first load, so `hasList` went and Home reads it directly, and a failed refresh is shown in the floating alert (D126).** | The store knows whether a request runs, not whether the page has something to show: its `'loading'` is also true during a refetch, and would put "Loading…" over the list each time the app comes back. A list that worked stays useful when a refresh fails – the store keeps it, and next episode is a request of its own – so the full-page error is only for when there is nothing to show. The `<h1>` is where `App` sends focus after navigation, the guard's redirect included, and where focus goes when "Try again" disappears; otherwise focus falls to `<body>` and a screen reader says nothing (WCAG 2.4.3). `role="alert"` is announced when it is inserted, which is when the error appears. "0 shows in progress" while loading would be wrong, not just early. |
| D113 | 2026-11-18 | Placeholder cards while a list loads: `ShowListSkeleton`, on Watching now and on Library later – a fixed four cards shaped like the show card (its frame, a poster slot of the same size, three bars where the text goes) in the list's grid, `aria-hidden`, with no text of their own. The page says "Loading…" on the line under its title, where the count comes. Their colour is a token of its own, `--color-placeholder` (the divider's value for now), which the card's poster slot uses too. The card's frame and the list's grid are global classes, `.card` and `.card-grid`, shared by `ShowCard`, `ShowList` and the placeholders; the card's inner layout and `--thumbnail-width` are copied, with a comment (**since D152 the sizes, and since D153 the whole layout, shared in `_show-card-sizes.scss`**). No pulse yet. | The count's line appeared with the list and pushed it down; with "Loading…" in its place the line is there from the start, as "Searching…" holds the count's place on Search, and screen readers get one text rather than the same one twice. `--color-divider` names lines, and a stand-in for content may get another colour in the design pass (D103). Four fill a phone's screen under the title and one row at full width; more placeholders than shows only leave the page shorter, as nothing above them moves. The frame and the grid are the same wherever there are cards, while the card's inner layout is expected to change, so it is shared once it has settled. |
| D114 | 2026-11-18 | The show card's plus becomes a quiet stepper at the bottom of the card (supersedes D35's button; designed with the developer in several rounds, DESIGN.md §2 "Episode stepper on the card" and the mockups). The card: the poster slot, 2:3 and as tall as the text column, then the title and the meta line at the top and the stepper at the bottom, starting at the text's edge (**since D163 across the text column, the value in the middle**). The stepper is one pill: − · the progress (`S02 E05`, "Not started") · +, with no border, `--color-text-soft` behind, small icons, − in `--color-text-muted` and + in `--color-accent` – the only colour on the card. The pill is smaller than `--touch-target`, but each button's touch area is not (**since D148 the buttons are as big as their touch area, and the pill is `--touch-target` high**). Both buttons are in the Tab order with full `aria-label`s, and a polite live region reads the new progress after a press (**on Home since D154, from the store's answer to the step**). + is D34 unchanged. − goes back one episode, saved with `PUT`, one request at a time per show (**a command since D146, `POST /api/shows/{id}/previous-episode`**): from S01 E01 to Not started with the status kept (**since D160 the show becomes Want to watch**), disabled (`aria-disabled`) on Not started and on E01 of a later season; in M3, with TMDB's episode counts, it can go back to the earlier season's last episode. Finished and Dropped show the progress as plain text where the pill would be. Search keeps its icon buttons (D100). The placeholder cards (D113) follow the new shape. | The same soft accent square meant "next episode" on Watching, "start" on Want to watch and "add to Watching" in Search, and a plus standing alone reads as "add" – as in Netflix's "+ My List", Apple TV and Disney+. Between a minus and a number it can only mean "next", like the show page's steppers, and the minus is an undo on the card, which it lacked. Rejected: a check (reads as "finished", and beside the last watched episode as a state), the next episode named as TV Time and Trakt do (needs TMDB, nothing for manual shows), a text button such as "Watched E08" (two episode numbers), and text on Search's buttons alone (two different controls for one action would remain). Quiet because a desktop grid repeats it on every card: repetition is felt through contrast, not count – today's twelve accent squares are the loudest thing on the page. The card has no text field, so the 3:1 border rule for form controls doesn't apply; the icons identify the buttons and keep 3:1. At the bottom the card gets a clear shape, and the pills line up across a row. At the text's edge rather than on the right, so the progress reads right under the title. Not started keeps the status, as Watching with no progress already exists (D100). Accepted: the card grows from about 106 to 130px, so a phone shows fewer; − can be tapped by mistake, with the number right there to see. |
| D115 | 2026-11-18 | **Amended by D212: the card fetches its show's details through the API, for the services, when it comes into view.** Images on the show card: the poster slot stays, and posters fill it in M3; the backdrop is tried then with real images. TMDB gives `poster_path` and `backdrop_path` on search results and show details (`https://image.tmdb.org/t/p/{size}{path}`, sizes from `/configuration`; images need no API key). Either can be missing, and manual shows have neither, so the slot keeps the initials as a fallback. The show stores its TMDB id and both paths when it is added from Search (a migration in M3), so a list makes no calls to TMDB. Considered for the card: the backdrop behind the whole card, dark under the text, and on top, fading into the card as on the show page (D101). If Watching should have a backdrop, the test is one large card at the top for the most recently updated show, with poster cards under it, on the phone. | A poster is made to be recognised small and usually carries the title; a backdrop is mostly a still without text. Text on a photo needs 4.5:1 on every image, and a light one breaks it, so the dark area behind the text must cover most of the card, leaving a strip of picture; on top, the card grows by about half. Twelve backdrops at `w780` are around 1 MB against about 0.2 MB for small posters, mostly on mobile data. One large card gives Watching the backdrop's feel for one image, with contrast to solve in one place, and it stays put while the page is open (D36). Gradients in a mockup can't show how real backdrops crop (D103). |
| D116 | 2026-11-19 | The editor's Save says "Saving…" while `submitting()` is true. Both labels share one grid cell (`.button-labels`), and the one not shown is hidden with `visibility: hidden` (`.button-label-hidden`), so the button keeps the width of the longer label and drops the hidden one from its name. While saving the button has `aria-disabled`, never `disabled`; Signal Forms' `submit()` already refuses a second submit (D107). | The buttons are `fit-content` in a centred group, so a shorter label moved both Save and Cancel. A focused button that becomes `disabled` loses focus to `<body>`, with no `blur`, and doesn't get it back when enabled again (HTML's focus fixup, seen in Chromium 152): after a failed save a keyboard or screen-reader user would be left at the top of the page. `aria-disabled` keeps focus and still says the button is busy. A `min-width` would depend on the font and the text. Accepted: screen readers differ in whether they read the new name; success moves focus to Home's `<h1>`, and a failure is read by the alert (D117). |
| D117 | 2026-11-19 | A failed save in the editor: `action` catches the error around the store's `add`/`update` only, logs it, sets the page's `saveHasFailed` and returns, so Home comes only after a yes and the values stay. The signal is cleared when the next try starts and in `onInvalid`. The message, "Couldn't save your changes.", is the new shared `AlertError`: the host is a box with `role="alert"`, a 1px `--color-danger` border, the `alert-circle` icon at `big` and danger text, no background. It sits below the buttons and is scrolled into view with `scrollIntoView({ block: 'nearest' })` after it is rendered. Save is "Try again", with no button of its own. The server's `400` gets no per-field errors. When the add page gets its fixed action bar on phones (M3), the message moves above it. **Its `<ng-content>` sits in a column since D126.** | Signal Forms' documented way – returning the error from `action` – puts it among the form's errors until a value changes (`submissionErrors` is a `linkedSignal` on the value), so the form stays invalid and Save with the same values runs `onInvalid` instead of `action`: no "Try again" (seen in the source, 22.2.5, and in a test). Uncaught, the error was an unhandled rejection that `provideBrowserGlobalErrorListeners` logged as `ERROR`, and the user saw nothing. Below the buttons nothing on screen moves, so Save stays where it was for the next try; on a short screen the page scrolls just enough to show the message, and not at all when it is in view. A box sets it apart from the field errors, which belong to one field; `role="alert"` is read without moving focus, which stays on Save. A component, since the delete dialog, the login page (C2) and a failed refetch on Home need the same. The form checks what the server checks, so a `400` means they disagree – a bug the user can't fix. Accepted: the message stays while the user edits, until the next try. |
| D118 | 2026-11-19 | The delete dialog waits for the server (amends D59). Its own `isDeleting` signal is set before the request and cleared in `finally`; "Delete show" says "Deleting…" meanwhile (`.button-labels`, D116), `deleteShow()` refuses a second press, and all three buttons get `aria-disabled`, never `disabled`. Cancel and Close call `cancel()`, which refuses while deleting; the private `close()`, used after a yes, has no check. Escape is turned off with `[attr.closedby]="isDeleting() ? 'none' : null"`. A failed delete is caught, logged and shown below the buttons as `AlertError` "Couldn't delete the show.", scrolled into view as in D117; the dialog stays open and "Delete show" is "Try again". The message is cleared when the next try starts and in `open()`. The browser's Back is not stopped: the page goes, the request runs on, and the store's `tap` keeps the list right. `AlertError` centres with `margin-inline: auto`, so the page sets the space above it. | A sent `DELETE` can't be called back, so a Cancel that still deleted the show would lie. `aria-disabled` stops no click (Signal Forms refused the editor's second submit, D107; here nothing does). `preventDefault()` on the dialog's `cancel` stops only one Escape per user activation – the HTML standard's close watchers keep a page from trapping the user, and Escape doesn't count as activation; seen in Chromium, where the second Escape came with `cancelable=false` and closed the dialog. `closedby="none"` takes the dialog out of close requests altogether, so Escape does nothing however often it is pressed (seen too), and on Android the back gesture goes back in history instead. A guard on Cancel inside `close()` also stopped the dialog closing itself after a yes. The dialog closes in three ways but opens only through `open()`, so the message is cleared there. After Back, `deleted.emit()` on the destroyed dialog only logs a warning (NG0953), so nothing navigates; a `canDeactivate` guard would fight the browser over a short request, and cancelling the request when the dialog goes could leave a deleted show in the list. `margin: 0 auto` on `:host` overrode `.spacing-top-1`: both weigh as one class, and the component's styles come after `styles.css`. Accepted: Safari has `closedby` only from 27.3 and iOS not yet, so there Escape closes the dialog as before while the request runs on; a failure after Back or such an Escape is seen nowhere, and the show stays in the list. |
| D119 | 2026-11-19 | A `404` on `DELETE` counts as deleted. `ShowStore.delete` catches it with `catchError` before the `tap` – an `HttpErrorResponse` with `HttpStatusCode.NotFound` continues as `of(undefined)` – so the list drops the show and the caller sees a yes; other errors go on with `throwError`. | The API answers `404` when the user has no show with that id (D104), which from the app means it was deleted on another device: the user has what they asked for, and an error would offer a "Try again" that can never work. The rule is about the data, so it sits with the list in the store and holds for every caller (the show page in M3); `_shows` is private. Before the `tap`, since an error skips `tap`. `of(undefined)` and not `EMPTY`, since `tap` and `firstValueFrom` both need a value – `EMPTY` makes `firstValueFrom` reject with `EmptyError`. Accepted: a wrong URL would also look like a yes; `show-api.spec.ts` checks the URLs. **Since D131 `show-store.spec.ts` does.** A `404` on `PUT` or next episode is still an error. |
| D120 | 2026-11-19 | Next episode goes through one queue in `ShowStore` (D69): `stepToNextEpisode` puts the id in a private `Subject`, and the constructor subscribes to it once, through `concatMap` to the command and `takeUntilDestroyed()`. The `catchError` sits on the request inside `concatMap` and returns `EMPTY`, so a failure ends only that command. No `retry`. One queue for every show, not one per show. A `404` is an error like any other (D119). | Taps that each subscribed sent their commands side by side: two could both read E05 on the server and save E06 (it reads, adds one and saves, with no concurrency check), and the answers could come back in either order, so the list could end on the older one. `concatMap` keeps every tap, in order; `mergeMap` runs them side by side, `switchMap` throws away the answers of all but the last though the server may have done them, and `exhaustMap` drops taps made while one runs. An error ends an Observable, so in the outer stream it would stop the queue for good and later taps would go nowhere until a reload (seen in a test). The command isn't idempotent: if the server saved and the answer was lost, a retry counts the episode twice. Subscribed in `load()`, the queue would get one more subscriber each time the list is loaded again, and every tap would be sent once per subscriber. Taps on two cards wait for each other too, which isn't felt with one user and quick answers; a queue per show would need `groupBy`. Once the list is fetched again on `visibilitychange`, a card for a show deleted elsewhere is usually gone before it can be tapped. |
| D121 | 2026-11-19 | A failed next episode is shown. **Since D147 a failed step of either kind: the store keeps `failedEpisodeStep`, the request with its direction, and − has its own sentence.** The store keeps `nextEpisodeFailedFor`, the failed show's id or `null`, read-only outside: set in the queue's `catchError`, cleared on the next tap and by `clearNextEpisodeFailure()`, so the latest failure wins. Home makes the text in a `computed` – "Couldn't mark the next episode of <title> as watched.", or without the title when the show is gone – and shows it in `AlertError`, which gets an optional `dismissible` input and a `dismissed` output; on "Dismiss" Home clears the failure and moves focus to its `<h1>` with `preventScroll`. On Home the alert floats: the global `.alert-floating` fixes it at the bottom of the window between `inset-inline` at the side gutter, at most 28rem and centred by its own `margin-inline: auto`, on `--color-background`, `z-index: 2`. While it shows, `html` gets `scroll-padding-bottom` and `main` as much room at its end (9rem). No timer. `.button-close` moved to the global styles; the dialog keeps its own placement. **A failed refresh shares the alert since D126, and `clearNextEpisodeFailure()` is `clearNextEpisodeFailed()`. Since D127 the room follows the alert's measured height, and `AlertFloating` sets the class.** | Silent, a failure fails WCAG 4.1.3 for screen-reader users, and with the queue three taps could quietly give two episodes; C1 and C2 go out before the card's stepper (D114). A failure holds until it is cleared, so it is state – a signal – not an event; the id rather than text, since the text is the page's and the id is there even when the show is gone; one value, since an alert per failed tap would be noise, each one read aloud. Below the list it was out of sight on a long list, scrolling to it would take the user away from the card, and above the list it would push the cards down under the thumb (D36); fixed at the bottom it is always in sight and nothing moves, as with DESIGN.md's message after adding. `left: 50%` would have limited it to half the window on a phone. Over the page it needs a background, and since it covers content it can be dismissed. `scroll-padding-bottom` keeps a focused control above it when the browser scrolls to it (WCAG 2.4.11, technique C43), and the room at the end lets the last card scroll up from under it – without it, Tab left the last card behind the alert (seen in the app and in headless Chrome). A store in `AlertError` would have tied a shared component to one error; the output lets each page decide. Focus would fall to `<body>` with the button, and `focus()` without `preventScroll` would jump to the top of the page. `close` as the output's name is a DOM event (lint). Accepted: the alert is still there after leaving Home and coming back, which is true until it is dismissed. |
| D122 | 2026-11-19 | No waiting state on the card while next episode is on its way: + stays active and unchanged, the card shows the server's answer when it comes, and nothing is optimistic. | Disabling + while a tap is on its way would drop taps as `exhaustMap` does – the opposite of the queue – and `aria-disabled` would be read in the middle of quick taps. An optimistic card would have to show the server's value plus every waiting tap and undo just the one that failed. The card is being redone as a stepper (D114), which brings − to undo an extra tap and a live region. Accepted: on a slow connection a second tap made out of impatience counts as an episode, and a successful tap isn't announced to screen readers until D114, as since M1. Optimistic updates are worth a look if taps feel slow on the Pixel once C1 and C2 are out. |
| D123 | 2026-11-20 | The refetch on `visibilitychange` (D69) lives in `ShowStore`: `fromEvent` on `inject(DOCUMENT)`, `filter` on `visibilityState === 'visible'` and `takeUntilDestroyed()`, calling `load()`. Every fetch – the first, "Try again" and the refetch – goes through one private `Subject` that the constructor subscribes to once, through `switchMap` to `getShows()`; the `catchError` sits on the request inside `switchMap` and returns `EMPTY`. Reads switch, commands queue (`concatMap`, D120). | The list is the store's, so the store fetches it; in `App` the shell would know about shows. The event carries no state – `document.visibilityState` says which way the app went – and leaving the app must not fetch. `switchMap` only sees the fetches that go through it, so they all must; a new one cancels the one on its way, and `HttpClient` aborts the request, since the older answer may come last and is older. For a read only the newest answer matters, while a command must run (D120). A `catchError` outside `switchMap` would end the stream at the first error, and no fetch would run again. Inside `switchMap` the request is returned, never subscribed to. |
| D124 | 2026-11-20 | `ShowStore.status` becomes `initialLoad`, of type `InitialLoadState` – `'loading' \| 'failed' \| 'succeeded'` – and says only how the first load went: it never leaves `'succeeded'`, so a fetch again leaves it alone. A failed fetch after that is `refreshHasFailed`, cleared by the next fetch that succeeds and by `clearRefreshFailed()`. The guard waits only for the first load, and Home's `hasList` goes: Home reads `initialLoad` directly (amends D107, D110, D112). Named with the developer. **Since D136 a logout sets it back to `'loading'`: the next login's list is a new first load.** | One status mixed two facts – whether the store has a list, and whether a fetch runs. A fetch again set `'loading'`, so an edit page opened meanwhile waited for it (seen under 3G), and after a failed one the guard sent a card's tap to Home, which was already open, so nothing happened. A list that came once stays useful (D112); only the first load can leave nothing to show. `'succeeded'` over `'done'` (vague), `'completed'` (RxJS's word for an Observable that ends) and `'success'` (a noun beside two participles). |
| D125 | 2026-11-20 | A write answered while a fetch is on its way starts the fetch again. The store notes that a fetch runs (`isFetching`, set in `load()`, cleared on an answer and on a failure), and once an add, a save, a delete or a next episode has put the server's answer in the list, `restartFetchIfRunning()` calls `load()`, whose `switchMap` cancels the old fetch. | The `GET` may have read the shows before the write was saved, and its answer put the old version back: a + tapped on return to the app, while the refetch ran, was undone on screen until the next fetch (seen with a delay in the API's `GET`). Rejected: accepting the race (wrong data on screen); the `GET` in next episode's queue (covers next episode only, and every fetch would wait for the taps); dropping the fetch's answer without fetching again (misses the other device's changes, and could leave the first load waiting). Accepted: a show added while a fetch runs, when the fetch's answer comes before the add's, is in the list twice until the next fetch. |
| D126 | 2026-11-20 | A failed refresh is shown in Home's floating alert (D121): "Couldn't refresh your shows.", with no "Try again" – the next return to the app fetches again, and a success removes it. A failed refresh and a failed next episode share one `AlertError`, one `<p>` each, refresh first, with one "Dismiss" that clears both and moves focus to the `<h1>`. `AlertError` puts its `<ng-content>` in a column, so a page projects its lines with no wrapper of its own; a `messages` input beside the slot was tried and dropped (amends D117, D121). Designed with the developer. | With two alerts, stacked or one after the other, dismissing one put the other's close button where the finger had just been, so a quick second tap would dismiss what hadn't been read; one alert has one button, and it goes. A list on screen stays useful when a refresh fails, so the message goes beside it, not instead of it (D112), and the error page's "Couldn't load your shows" would say something is missing. Two ways into one component meant two layouts to keep alike, and `[]` and `null` meaning different things. Accepted: the two can't be dismissed one at a time. Two lines may wrap to six on a narrow phone – checked at 320px, where they left the last card behind the alert, so the room follows the alert's height since D127. |
| D127 | 2026-11-20 | The room under the floating alert follows its measured height (amends D121). `AlertFloating` (`[appAlertFloating]`, `shared/alert-floating/`), an attribute directive, gives the alert `.alert-floating` through `host` and observes it with a `ResizeObserver`, writing its border-box height to `--alert-floating-height` on `<html>`; `html:has(.alert-floating)` sets `scroll-padding-bottom` and `main`'s `padding-bottom` to that height plus `--spacing-1` twice – the gap below the alert and as much above it. On destroy it disconnects and removes the variable. The alert looks as before on phones: a bar along the bottom, with and without the icon, was drawn on the real page, measured and turned down. | Measured in the app with a stand-in API: at 320px a failed refresh and a failed next episode with a long title made the alert 210px tall, and one line with a short title 186px, against 9rem (144px), so at the end of the page the last card's + was wholly behind it (WCAG 2.4.11); at 412px a long title needed 154px. The height follows the title, the width and the text size, so any fixed room is a guess. A directive is made and destroyed with the alert's `@if`, so it measures exactly while the alert is there; in Home it would need a `viewChild` and an `effect`, and Library will float the same alert. `AlertError` doesn't know it floats – in the editor and the dialog it sits in the flow. With the class in the directive, floating and measuring can't come apart. The bar gave the text 200px at 320px against 150px, and 232px without the icon, but at the Pixel's 412px all were within a few px, and most phones are wider – the developer's call. Accepted: at 320px the alert covers a third of the window until it is dismissed. |
| D128 | 2026-11-23 | Who is logged in, in Angular (C2 step 1): `AuthApi` and `AuthStore`, as `ShowApi` and `ShowStore` (D77). The state is one signal of `AuthState`, a discriminated union on `status`: `'checking'`, `'loggedIn'` with the `user`, `'loggedOut'`, `'failed'`. The store asks `GET /api/auth/user` once when it is created; a `401` is `'loggedOut'`, any other error `'failed'`, which only the first check can be. The store says what happened; the guard (step 3) decides what a failed check means. `login` and `logout` return the request with `tap` and no own `catchError` – the caller handles the errors – except that `logout` counts a `401` as logged out, as `delete` counts a `404` as deleted (D119). The types carry the server's names, `UserModel` and `LoginPostModel`, each in its own file. | The cookie is `HttpOnly`, so only the server knows whether it still holds (D70). On `/user` a `401` is the answer for no login, not a failure; a `500` or no answer means the app doesn't know. With the user inside `'loggedIn'`, a logged-in state without a user, or a logged-out one with an old user, can't be written, as it could with two signals; the names follow D124's participles. A `401` on logout means the cookie had already expired – the user has what they asked for. Login is cold until the caller subscribes, so the password is sent once, and a wrong one counts once towards the lockout (D93). The names say the same thing on both sides – the server's `User` is the database row; `TrackedShow` keeps its name from before the API. `LoginPostModel` is not part of the user, so it has its own file. |
| D129 | 2026-11-23 | The login page (C2 step 2): `/login` → `Login` in `src/app/auth/`. Signal Forms over `LoginPostModel` itself, with `loginPostModelSchema` beside it: Email required and an email address (`email()`), Password required with no rules of its own. Email is `type="email"` with `autocomplete="username"`, Password `type="password"` with `autocomplete="current-password"`, in a real `<form>`. `action` waits for `AuthStore.login` in a `try`/`catch` around the request only; the navigation comes after it. One signal, `loginError`, of `LoginError` – `'wrongCredentials'` for a `401`, `'failed'` for anything else, or `null` – is cleared when the next try starts and in `onInvalid`; the texts are the template's: "Wrong email or password." and "Something went wrong when trying to log in.". The alert sits below the button and is scrolled into view, as in D117 (amends DESIGN.md "Login page", which put it above the fields). Both values stay after a failure. "Logging in…" with `aria-disabled` (D116). `returnUrl` is an `input()` that `withComponentInputBinding()` fills from the query parameter, and the page goes there – or to `/` – with `Router.navigateByUrl`, never `window.location`. `isUnauthorized` is exported from `auth-store.ts`. | The server answers one empty `401` for every failed login (D93), so the page can't say more; a `500` or no answer is no wrong password, and saying so would make the user retype a right one. One signal can't show both messages at once, as with `AuthState` (D128); "submitting" is the form's own `submitting()`, and a success leaves the page. Below the button nothing moves, so "Log in" stays where it was for the next try, and focus – on the button or in Password – comes just before the alert, as in the editor and the dialog; `role="alert"` is read wherever it sits. Kept values mean a typo in the email doesn't cost the password, and the password manager fills it anyway (D70); WCAG 3.3.7 allows either for a password. `email()` catches a missing `@` before a request; password rules belong to setting a password – checked at login, a later change would keep old passwords out. `autocomplete` ties the fields to the saved login (WCAG 1.3.5), and `type="email"` gives phones the email keyboard and drops spaces at the ends, which keyboards add after a suggested word. Inside the `try`, a failed navigation – a page whose code no longer loads after a deploy – would say the login failed while the user is logged in. `navigateByUrl` stays in the app: `https://evil.example/` and `//evil.example` open the not-found page (seen in a test), so a link can't use the login page as an open redirect. An `HttpErrorResponse` holds no request body, so logging it logs no password. |
| D130 | 2026-11-23 | Shared layout for the narrow column (C2 step 2, by the developer). `--content-max-width` is renamed `--container-max-width`, since it is `.container`'s. A new token, `--container-inner-centered-max-width: 35rem`, and a global class, `.container-inner-centered` – that max width, centred with `margin: 0 auto`, a flex column with `--spacing-1` between – replace the editor's own styles and lay out the login page; the account page is meant to use them too. Every `form` is a flex column with `--spacing-2` between, in `_base.scss`. The editor goes from 600px to 35rem (560px). | The editor and the login page had the same styles, and the account page needs the same narrow column (DESIGN.md §3, D39). In rem, as DESIGN.md §1 and §3 ask: the column holds labels and typed values, so it grows with the browser's font size, while the container is the screen's frame and stays in px (D28) – the cards inside it follow the text already. 35rem is the developer's choice. Accepted: a form that needs another layout overrides the global rule; none does yet – the header's search field is a `<search>`, not a `<form>` (DESIGN.md). |
| D131 | 2026-11-23 | Tests pruned with D17's question – could it break unnoticed, and would it matter? – at the developer's request. Removed: tests that repeat another – `show-api.spec.ts` and `auth-api.spec.ts`, since the store specs check each request's method, URL and body; a second error through the same branch (no answer beside a `500`) in the auth store and the login page; Home's order at open; the card's emitted id, which Home's taps go through, and its S01 E01, which `tracked-show.spec.ts` has; App's third navigation. Tests of what Angular does: a button's busy label and `aria-disabled` while `submitting()` ("Saving…", "Logging in…", and the label in the dialog's test, which keeps its own refusal of a second press); the editor sending nothing for an invalid form; the login page's focus on the second field, which is `errorSummary()`'s order. Markup seen at once in use: the card's link and Delete show in edit mode only. On the backend, the two `401` tests that `ShowEndpoints_WithoutALogin_Are401` and `Logout_EndsTheSession` already cover. The form model's "Not set" test lost a reason that no longer holds: the store no longer spreads a save over the stored show. Angular 197 → 174 tests, the backend 52 → 50. Refines D17: no test for a busy label, and no second test for a branch another test already takes. | Each removed test failed only together with another, or guarded what the developer sees the first time the page is used, or what Angular does: Signal Forms refuses a second submit itself (D107), so only the label was left, and it is in the template. `ShowApi` and `AuthApi` are one line per endpoint, and every request they make is answered in the store specs by method and URL. Accepted: nothing checks that the editor and the login page use `aria-disabled` rather than `disabled` (D116) – the pattern is in both templates; a failure on the way to the server that one day needs its own message gets its own test then. |
| D132 | 2026-11-23 | Every page but `/login` needs a login (C2 step 3): `loggedInGuard`, a `CanActivateChildFn` in `src/app/auth/`, on a parent route with `path: ''`, no component and the other pages – `**` too – as `children`. `login` stays above it. The guard waits for `AuthStore`'s check as `showExistsGuard` waits for the list (D110): `filter` skips `'checking'`, and `map` makes `'loggedOut'` a `UrlTree` to `/login` with `returnUrl: state.url` and both `'loggedIn'` and `'failed'` `true`. No time limit on the check. Named by the developer, like `showExistsGuard`, after what must hold for the route to open. | `canActivateChild` runs on every navigation to a child; `canActivate` on the parent runs only when the parent is activated, which it isn't between Home and the editor. The router runs the parent's guards before the child's, one route at a time, and stops at the first answer that isn't `true` (`runCanActivateChecks` in the router's code), so a logged-out user never reaches `showExistsGuard`, and `ShowStore` – and its `GET /api/shows` – is never created; two guards on one route run together, so per-route guards would fetch the list anyway, and a new page could forget its guard. `**` among the children means an unknown URL asks for a login too; it also matches `/login`, so `login` below the parent would send itself to itself without end (seen in a test: it never finishes). A plain `UrlTree`, not a `RedirectCommand`: the address bar should show the login page's URL, and a `RedirectCommand` only adds navigation options such as `browserUrl`. `'failed'` is a `5xx` or no answer – the server's error, not a missing login: sent to the login page, the user would type a password the cookie may still make unneeded, and get "Something went wrong when trying to log in." while the server is down; let through, Home says "Couldn't load your shows" with "Try again" (D112), and a real logout shows as a `401` the interceptor handles (step 4). The guard is a signpost, not a lock: the API checks the cookie on every request. `HttpClient` has no time limit, but the page came from the same server, a lost connection is an error, and a hanging database ends in a `500` – as for the list (D110). At start-up the redirect cancels the first navigation, so `/login`'s `NavigationEnd` is the first and `App` leaves focus alone, as on any page load. Accepted: `authState` stays `'failed'` until a reload, so the account page (step 6) has no email to show then; a check that never answers leaves an empty page under the header; after a logout through `fetch` in the console the app still thinks it is logged in until the next `401` or reload. |
| D133 | 2026-11-23 | A logged-in user who opens `/login` gets Home: `loggedOutGuard`, a `CanActivateFn` on the `login` route, waits for the same check and returns `router.parseUrl('/')` for `'loggedIn'`, `true` otherwise – `'failed'` shows the form. The login page navigates to `returnUrl` with `replaceUrl: true`. Asked for by the developer. | The form is no use to someone logged in, and it looks as if they were logged out. `false` is no redirect: it stops the navigation, and on a bookmark, a typed URL or a reload there is no page to stay on – an empty page under the header. Home rather than `returnUrl`: a logged-in user on the login page is rare, and the guard needn't read the query. `replaceUrl` takes the login page out of the history, so Back after a login goes to the page before it; without it Back would reach `/login`, and the guard would turn it into Home. |
| D134 | 2026-11-23 | `AuthStore` keeps its state in a private `BehaviorSubject`: `authState$` is `asObservable()`, `authState` comes from `toSignal(authState$, { requireSync: true })`, and the state is set with `next()` (amends D110 and D128). `ShowStore`'s `initialLoad` gets the same: `initialLoadSubject`, `initialLoad$` and `initialLoad` (amends D124). Chosen by the developer, who wants one pattern in both stores; written by Claude on request. Each store's comment says why it is a `BehaviorSubject`. | `toObservable` sends a signal's new value through an effect, so only after the next render; until then a subscriber gets the value it sent last. The login page sets `'loggedIn'` and navigates in the same task, so `loggedInGuard` got `'loggedOut'` and sent the user back to the login page – seen in the login spec, in the developer's Network tab (two `POST /api/auth/login`, the list fetched only after the second) and in the browser pane, where the first navigation after setting the state ended on `/login` and the second on `/shows/add`. A logout followed by `/login` had the same fault the other way: Home (seen in a test in a copy). A `BehaviorSubject` gives its current value at once to whoever subscribes, and `toSignal` sets the signal in the same call, so both are new at the same moment; `requireSync` types the signal without `undefined`. Two other fixes worked in copies – each guard reading the signal first, or `startWith(store.authState())` in each guard – but every later reader of `authState$`, such as the interceptor, would need the same; the classic `BehaviorSubject` service is also a learning goal (D57). `initialLoad$` had the same lag without a fault yet – nothing set `initialLoad` and read `initialLoad$` in the same task – but step 5 may set it back on a logout and then open an edit page right after the next login; one pattern means neither store has the trap. `showExistsGuard`'s spec no longer needs `TestBed.tick()` to run the effect, and still catches a fetch again that sets `'loading'` or `'failed'` (seen in a copy). |
| D135 | 2026-11-24 | A `401` in use sends to the login page (C2 step 4): `unauthorizedInterceptor`, an `HttpInterceptorFn` in `src/app/auth/`, registered with `provideHttpClient(withInterceptors([...]))` in `app.config.ts`. Requests to `/api/auth/` go straight on, checked with `req.url.startsWith('/api/auth/')` first in the function, before `inject(AuthStore)`. On the others, `catchError` on `next(req)`: a `401` while the state isn't `'loggedOut'` sets it with the new `AuthStore.markAsLoggedOut()` – no request – and then navigates with `router.navigate(['/login'], { queryParams: { returnUrl: router.url } })`, not awaited (`void`); every error, the `401` too, goes on to the caller with `throwError`. Named by the developer; the code shown by Claude on request after the developer's draft. **Since D137 a `401` on the list's fetch is cancelled by `ShowStore`'s reset before its `catchError` runs, and since D136 the new login fetches the list.** | On the auth endpoints a `401` means something else – a wrong password, no login at the check, a login already gone at logout – and the store or the login page handles it. `AuthStore`'s constructor subscribes to `getUser()`, and `HttpClient` runs the interceptors at once, inside the constructor: an `inject(AuthStore)` above the check asks for the store being created, NG0200, thrown inside the Observable, so the store's own `catchError` took it for a failed check – `'failed'`, `GET /api/auth/user` never sent, and only "Could not fetch the user" in the console (seen in a copy and in the spec). A URL check rather than an `HttpContextToken`: the three requests are exactly the `/api/auth/` endpoints, and the rule stays in one place; a token would be a flag on each request in `AuthApi`. Passing the `401` on keeps each caller's handling right: `ShowStore`'s fetch sets `'failed'` or `refreshHasFailed` and ends `isFetching`, next episode keeps its failure, which is still true after a new login, and the editor and the dialog show their message until the login page comes; `EMPTY` would leave `initialLoad` on `'loading'` and `isFetching` on `true`, drop a tap without a trace, and give the editor and the dialog `EmptyError` (D119) – the same message with the wrong error in the log. `'loggedOut'` comes before the navigation, or `loggedOutGuard` would send the user back to Home; the router runs the guard only after the interceptor is done, so swapping them doesn't show today (seen in a copy), and the code keeps the order that doesn't lean on that. Only the first `401` acts: a later one – the next tap in the next-episode queue, or the list fetched again when the user comes back to the login page from the password manager – would find `router.url` on the login page and make it the `returnUrl`, and the login would end on Home; after a login the state is `'loggedIn'` again. Not awaited: `catchError` must return an Observable at once, and nothing waits for the login page. The other specs leave the interceptor out: none answers a `401` outside `/api/auth/`, and the login spec stays green with it, also with only `/api/auth/user` skipped, since the user on the login page is already logged out (seen in a copy) – so no test of its own for `/api/auth/login`. Accepted: unsaved changes in the editor are lost when the login expires mid-edit – the cookie slides and lasts 60 days; a `401` during the first navigation at start-up gets `returnUrl` `/`, since `router.url` is still the page being left; Home shows the fetch's error after the new login until step 5 calls `load()`. |
| D136 | 2026-11-24 | `ShowStore` follows the login (C2 step 5): it injects `AuthStore` and, last in its constructor, subscribes to `authState$` with `takeUntilDestroyed()`, in place of the constructor's `load()`. A `switch` on `status`: `'loggedIn'` and `'failed'` call `load()`, `'checking'` does nothing, and `'loggedOut'` calls the private `reset()` – the list `[]`, `initialLoad` back to `'loading'`, `refreshHasFailed` `false` and `nextEpisodeFailedFor` `null` (amends D124: `initialLoad` leaves `'succeeded'` at a logout). Chosen by the developer, over the login page calling `load()` and over a reload at the logout. | `authState$` is a `BehaviorSubject` (D134), so one subscription gets the state at creation – the first load – and every change after it; a login, `logout()` and `markAsLoggedOut()` all go through it, and no caller has to remember the store. It comes after `loadRequests`'s subscription, since a plain `Subject` drops a `next()` no one listens to. The dependency goes one way – shows know auth, as the interceptor does. The login page calling `load()` would create the store on a fresh start and fetch twice, and the logout would need the account page and the interceptor to reset the store, the interceptor asking for `ShowStore` – NG0200 as in D135, since the store sends its first `GET` while it is being created. A reload at the logout would cover the account page's button, not an expired login. `'failed'` fetches because the guard lets it through (D132) and Home shows the list's own error; `'checking'` never reaches the store in the app, since the guards wait. Forgetting at the logout keeps one user's list from the next on the same device, and `'loading'` makes `showExistsGuard` wait for the next login's list instead of answering from the old one – seen by the developer: an edit page as `returnUrl` showed the episode changed in a private window, and the not-found page for a show deleted there. Accepted: after a `401` in use, Home may show its placeholder cards for a moment before the login page, as D135 accepted for the pages' messages. |
| D137 | 2026-11-24 | No fetch while logged out (C2 step 5): `loadRequests` carries a `LoadRequest`, `'fetch' \| 'stop'`; `switchMap` returns `EMPTY` for `'stop'`, and `reset()` sends `'stop'` and sets `isFetching` to `false`, so a fetch on its way at a logout is cancelled. `load()` returns at once while the state is `'loggedOut'`, so `visibilitychange`, "Try again" and `restartFetchIfRunning()` send nothing then. A failed next episode from a `401` stays after the new login. Chosen by the developer. | A `GET` answered after the reset would put the list back with `'succeeded'`, and the next login – perhaps someone else's – would see it while `showExistsGuard` answered from it (seen from the console: `load()` and then `markAsLoggedOut()` gave the list back; with `'stop'` the request is `(canceled)`). `switchMap` cancels only what goes through it (D123), so the stop goes there too; `takeUntil` on the request would be one more stream and leave `isFetching` on, and dropping the answer in `next` would let the request finish and put the rule far from `switchMap`. A union reads better at the call than `next(false)`. On the login page every fetch gets a `401` – a request, a console line and a line in the server's log for nothing – and the check in `load()` covers every caller, not only `visibilitychange`. The interceptor calls `markAsLoggedOut()` before it passes the error on, so a `401` on the list's own fetch is cancelled by the reset before its `catchError` runs: no `'failed'`, no `refreshHasFailed`, no "Could not load shows" (seen in a copy). The next-episode queue is not cancelled, so its `catchError` sets the failure after the reset; the tap was not counted, and saying so after the new login is true (D135). Accepted: someone else who logs in right after an expired login on the same device gets "Couldn't mark the next episode as watched.", without a title, about a show that isn't theirs; `isFetching` off at the reset can't show today, since `load()` returns while logged out, and is kept so the reset doesn't lean on that; taps queued behind the first `401` are still sent, and each gets a `401`. |
| D138 | 2026-11-24 | The account page (C2 step 6): `/account` → `Account` in `src/app/account/`, among the guarded parent's children before `**`, in `.container-inner-centered` (D130) – not 32rem as DESIGN.md had. "Logged in as" shows the email from `authState`. When the check failed (`'failed'`, D132) the email's place says "Couldn't check who is logged in. Reload the page to try again.", and "Log out" stays. The text is chosen on `'failed'` itself, not on a missing email. About comes whole in M3, with TMDB. Chosen by the developer. | The guard lets `'failed'` through, so the page must say something there; `AuthStore` has no way to ask again, so the text says what helps instead of offering "Try again". The cookie is `HttpOnly` – only the server can end it – and if the server is back, the logout goes through. Plain text, not an alert: it is there when the page opens, and the screen reader reads it after the `<h1>`; `AlertError` is for actions (D117). After a logout the state is `'loggedOut'` before the login page is shown, and a check on a missing email showed the failure text in that moment. An About with only the line on what the app is says little to its one user; with TMDB it has a job. |
| D139 | 2026-11-24 | Logging out (C2 step 6): "Log out" waits for `AuthStore.logout()` with `await firstValueFrom(...)` in a `try`/`catch` around the request only, its own `isLoggingOut` refusing a second press, and says "Logging out…" with `aria-disabled` (D116). After a yes it goes to `/login` with `navigateByUrl('/login', { replaceUrl: true })` – after the `try`, with no `returnUrl`. A failure is logged, frees the button and shows `AlertError` "Something went wrong while trying to log out." below the section, scrolled into view; the page stays, and `logOutHasFailed` is cleared when the next try starts. Chosen by the developer. | `logout()` returns the request cold (D128): without a subscriber nothing is sent – the first draft's button did nothing. `logout()` doesn't navigate and goes past the interceptor (`/api/auth/`), so the page decides where the user goes; `ShowStore` forgets the list itself (D136). The login page, not Home: Home would only be sent on by the guard, with `returnUrl` `/`. No `returnUrl`: the next login may be someone else's, and starts on Home. `replaceUrl` keeps Back from reopening `/account`, as the login page keeps Back from `/login` (D133). After the `try`, as on the login page (D129): a failed navigation would say the logout failed while the user is logged out. The page is no form, so nothing else refuses the second press. A failed logout leaves the user logged in (D128); the alert next to the button follows D117. |
| D140 | 2026-11-24 | The header's account link and the login page's header (C2 step 6). The account link is the `account` icon at medium, named with `aria-label="Account"`, with `aria-current="page"` from `routerLinkActive` and `ariaCurrentWhenActive="page"`, at least `--touch-target` both ways, right of "Add show" and in view at every width. On the login page both are hidden: the login route has `data: { hideHeaderLinks: true }`, and the header's `linksVisible` is `false` when the page shown at the last `NavigationEnd` has the flag (`toSignal`, `initialValue: false`). Chosen by the developer, over `isActive('/login', ...)` and over `authState`; the signal written by Claude on request. Accepted: at 320px the icon wraps below "Add show" until "Add show" leaves in M3. | The header sits outside `<router-outlet>`, so it reads the router: the routes form a tree, and the page shown is its deepest node, where `data` sits – `ActivatedRoute` there is the root, whose `data` is empty. The page says what it wants, as DESIGN.md ties it to the page, and M3 hides the bottom navigation on the login and add pages the same way. `isActive` is one line but `false` until the first navigation ends, so the links would flash while the guards wait for the check – longer in production, when Fly starts the machine; `initialValue: false` shows them with the page instead. With `authState`, `'failed'` – which `loggedOutGuard` lets through – would show the links on the login page. `routerLinkActive` with no class only sets `aria-current`; the icon is `aria-hidden` (D25), so the name is the link's. The link reached the window's edge on phones, where the focus ring was cut off (seen in the browser pane with Tab); 4px short of the edge it fits. At 320px nothing scrolls sideways (WCAG 1.4.10 holds), and "Add show" leaves the header in M3 (D98). |
| D141 | 2026-11-24 | C2's wrap-up (step 7), chosen by the developer, the changes made by Claude on request. The login page's and the account page's failures say "Couldn't log in." and "Couldn't log out." (amends D129 and D139). Names write login and logout as one word, as `AuthStore` and the endpoints do: the account page's `logout()` and `logoutHasFailed`, and the specs' helpers. `show-store.spec.ts` loses "fetches the list for the next login", and `showExistsGuard`'s "waits for the next login's list" covers that fetch. `loggedInGuard`'s comment says `'failed'` is no usable answer, not no answer. C3 is ticked without a git tag: D57's classic reads are the commits on `main` up to C2's wrap-up. | The app's other failures all say "Couldn't …" – seven of them, the account page's "Couldn't check who is logged in." among them – while C2's two said "Something went wrong when/while trying to …". The account page was the one file with `logOut()` beside `AuthStore.logout()`. Every break that stopped the fetch after a new login failed the store's test and the guard's together (three breaks in a copy), and the guard's test also catches the lag D134 removed (D131). A `5xx` is an answer, just not one that says who is logged in. A tag would name a commit `git log` finds as easily, and the developer saw no need for one. |
| D142 | 2026-11-25 | E2, the PWA, comes before E1, the `httpResource` rewrite – chosen by the developer (amends D78, which put the PWA last). The "new version" message is part of E2, so it goes to production with the first service worker. **E2 became the manifest and the icons, with the service worker and its messages in Later (D144).** | D78 put the PWA last because a service worker that caches the app shows the old version after a deploy, which is confusing while the data layer changes often. The message says a new version is ready and a reload gets it, so a deploy no longer passes unseen; `ng serve` never runs the service worker, so E1's work on the Mac isn't touched by it. |
| D143 | 2026-11-25 | Security headers (D5) in a middleware in the app, first in `Program.cs` after the user commands, on every response: `Strict-Transport-Security: max-age=31536000`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: frame-ancestors 'none'` and `X-Frame-Options: DENY`. No `includeSubDomains` and no `preload`. One test: Angular's static files carry all four. | In the app, the headers are in one place and seen locally and in the tests. `UseHsts()` only acts on HTTPS requests, and Fly passes them on as plain HTTP; browsers ignore HSTS over plain HTTP, so sending it locally does no harm. A year is the usual length, and Fly renews the certificate. `preload` would bind the whole domain. `frame-ancestors` is the current rule against framing and leaves Angular's inline styles alone, and the full CSP later joins the same header; `X-Frame-Options` says the same to older browsers. `UseStaticFiles` answers Angular's files without going on, so a middleware after it misses them – and every place late enough to miss the API's `401` or `403` also misses the files, so one test covers them all (D131). |
| D144 | 2026-11-25 | M2's PWA is the web app manifest and the icons only: Chrome installs the app on the Pixel from its menu, without a browser bar (D52), and there is no service worker. The service worker, the message without a connection and the "new version" message move to Later, together with reading without a connection, built only if real use misses reading offline (amends D62, D78 and D142). The manifest is written by hand, since `ng add @angular/pwa` adds the service worker too. Chosen by the developer; the icon is designed in a session of its own. | The app is used with a connection (D3, D62), so a service worker that caches only the app shell gives little – a slightly faster start for a small app on wifi – and costs a version behind after every deploy, until a reload. The two messages exist only because of it: the app opens without a connection, and it serves the old version. Without it every start gets the latest deploy, as today. Chrome on Android installs from its menu without a service worker since version 108, so the manifest alone gives what is seen: no browser bar, the app's own icon, window and place in the app drawer and the task switcher. The service worker earns its place once the list should show offline, as the app can't start without one. A sync engine such as PowerSync was weighed and turned down: it would replace C1's data layer and E1's rewrite, add a service to run, and move the conflicts rather than remove them (D62). |
| D145 | 2026-11-25 | The next features, in order, chosen by the developer: the card's episode stepper (D114) first, with the `S02 E05` pipe as its first step, then Library with the status tabs and the navigation (D98, D99), then M3. E1 stays open in M2 and isn't placed by this. | Library is the first page to show the card for Want to watch, Finished and Dropped, and the stepper task gives the card its look for each status (DESIGN.md, "Show card"), so Library gets the finished card, and the placeholder cards (D113) change shape once. The stepper is the smaller task and brings the undo the card lacks: a wrong tap on the Pixel is fixed in the editor today. The progress format is needed in the stepper, in Search ("In your list · Watching · S04 E12") and on the show page, so it becomes a pipe now. Accepted: shows that aren't Watching stay out of sight a little longer. |
| D146 | 2026-11-26 | The card's − is a command on the server, `POST /api/shows/{id}/previous-episode`, not a `PUT` (amends D114), chosen by the developer. A new endpoint beside `next-episode`, not a direction on it. The server applies the rule to what the database holds – S01 E01 to Not started with the status kept (**Want to watch since D160**), back one episode in the same season, nothing on Not started, on E01 of a later season or on Finished and Dropped – sets `UpdatedAt` only when something changes, and always returns the show, `200`, as `next-episode` does. The rule is in C# and in Angular, where it decides `aria-disabled` on −. Both go through `ShowStore`'s one queue (D120). | D69's reasons for + hold for − too: with a stale list a `PUT` of E04 could step back from E07, not one episode, and a full `PUT` from the card could overwrite a title fixed on another device; the command says what the user means, "one episode back". The queue gets simpler: it sends the commands in order, and the server does the arithmetic, so − needn't be worked out from the list when its turn comes. Two endpoints rather than one with a direction: the rules differ (+ starts a show and makes it Watching, − keeps the status and stops at a season's first episode), they share only the lookup with ownership, and each name says one thing. A step that can't be taken is no error – two quick taps or a stale list – so the show comes back as it is and the card shows it. |
| D147 | 2026-11-26 | One set of words for the card's two steps, from the button to the server: `EpisodeStep` (`'next' | 'previous'`) and `EpisodeStepRequest` (`{ showId, step }`) in `tracked-show.ts`; the stepper's `stepToNextEpisode()` / `stepToPreviousEpisode()` and its `stepped` output; `ShowStore.stepEpisode(request)`, `episodeStepQueue` and `failedEpisodeStep`; `ShowApi.stepToNextEpisode` / `stepToPreviousEpisode`, one method per endpoint. The card and the list stay presentational: the stepper sends the direction, the list adds the id, and the page calls the store. In Angular the − rule is a boolean, `canStepToPreviousEpisode`, beside `statusAllowsSteps`. In C# the rules are `StepToNextEpisode` and `StepToPreviousEpisode`, which change the show and return whether anything changed, beside `StatusAllowsSteps`; the endpoints keep the lookup, the `404`, the save and the answer. The alert has a whole sentence per direction: "Couldn't mark the next episode of <title> as watched." and "Couldn't mark the last episode of <title> as not watched." | "Mark … as watched" fits only one way, and "step" says both without claiming what was seen; one word through every layer makes the path easy to follow. A store injected in every card would cost nothing (it is one instance), but the card is reused on Library and tested without a store, and the page that shows the alert also writes. Angular never works out the new progress – the server answers with it, and the − label names the episode on the card – so the rule only has to say whether − can be used. The C# rule methods hold what differs between the endpoints; the plumbing stays in each, as in `PUT`, so an endpoint reads from top to bottom. The direction's value in the alert text would tie the type to the wording, and "update the previous episode" said something − doesn't do. |
| D148 | 2026-11-27 | The show card is adjusted for the phone (amends D114), chosen by the developer from three drawn proposals; DESIGN.md §2 "Show card" and "Episode stepper on the card", and the card on its own in `screens.html#show-card`. The stepper's buttons are as big as their touch area – `--touch-target` square, the pill `--touch-target` high – with no invisible area around them. The value has one width in every state, so + stays put when "Not started" becomes "S01 E01". The poster fills the card's left edge, top to bottom (5rem wide in the mockup), instead of a slot inside the padding as tall as the text; the text column has the padding. The title gets two lines before it is cut, the meta line is small and muted as DESIGN.md already said, and the cards in a grid row are as tall as the tallest, so the steppers line up (**since D149 every card is the same height, with room for a two-line title**). The card is a container: one too narrow for the stepper beside the poster drops the poster. The stepper stays at the text's edge and doesn't fill the width (**since D151 on the right on cards from 30rem; since D163 across the text column below that**). The same sizes on every screen (**since D150 the poster's width follows the card's**). | On the Pixel the 36×32 buttons were easy to miss: their touch area reached 4px past the sides and 6px past the top and bottom, and a miss – in the card's padding under the pill, or to the right of + – landed on the card's link and opened the editor. Measured in headless Chrome, the pill also shrank from 172 to 154px when "Not started" became "S01 E01", moving + 18px under a quick second tap. A button you see in full is the one you aim at; the colour keeps it quiet in a grid, which was D114's concern. A card has little width to spare: with 44px buttons the pill is 172px, and at 320px the text column is 174, so the poster grows into the height instead – at the card's edge it is 80×129 rather than 64×96, without a taller card or a narrower text. With zoom or a larger text size the card gets narrower in CSS pixels, and the decorative poster gives way before the title and the stepper. The grid gives cards of 288–360px on every screen (300px in four columns at 1280px), so one card fits all, and tablets and touch laptops use the grid too, so the size isn't tied to the pointer. Two lines of title, because telling shows apart matters more than equal heights. Rejected: the pill across the text column (not needed once the buttons are big, and the progress would leave the title's edge – **chosen after all in D163**); + over − in a column on the right (reads as a volume or brightness control, and the text got 130–142px, cutting the service); only + with an undo message (gone after a few seconds, hard for keyboard and screen-reader users, WCAG 2.2.1); poster-on-top cards in the grid (needs real images, D115). Accepted: the card grows from 122 to 131px (151 with a two-line title), so a phone shows fewer; the slot is a little narrower than 2:3, so TMDB posters lose a little at the sides; the pill has 2px to spare at 320px. |
| D149 | 2026-11-27 | Every show card is the same height, with room for a two-line title (amends D148), chosen by the developer. A one-line title leaves the room above the stepper: the title and the meta line stay together at the top, and the stepper sits at the bottom of every card. The card's minimum height is in `rem`, from its own sizes – the padding, two title lines, the meta line, the gap and `--touch-target` – so it follows the text size; with zoom or a larger text size a card can still grow, and the grid row stretches its neighbours. The poster is always the card's full height at a fixed width, so every poster is the same size (**since D150 its width follows the card's**). In M3 the poster is an `<img>` – `NgOptimizedImage` in `fill` mode with `object-fit: cover` and `alt=""` – not a background image. | A calm list with the same poster on every card, and the steppers at the same height down the phone's list, not only across a grid row; under D148 a long title made its card taller than its neighbours. The room goes above the stepper rather than under the title, because the meta line belongs with the title, and a gap between them reads as a missing line. An `<img>` rather than a background image: it loads lazily, takes TMDB's sizes through `srcset` and a loader, and has an `error` event for falling back to the initials, and `CLAUDE.md` asks for `NgOptimizedImage`; both crop the same way. Accepted: every card is as tall as one with a two-line title (about 151px rather than 131 in the mockup), so a phone shows about one card fewer; the slot is narrower than 2:3 (80×151 at 5rem), so a TMDB poster loses about a tenth on each side – its width is looked at again with real posters in M3 (a wider one drops the poster on a 320px phone). |
| D150 | 2026-11-27 | The poster's width follows the card's (amends D148 and D149), chosen by the developer from three widths drawn in headless Chrome with a 2:3 test poster: 28% of the card's width, at least 5rem, and at most two thirds of the card's height, where a 2:3 poster shows in full. `app-show-card` is a container, and the width is `clamp(5rem, 28cqi, …)` with the card's minimum height (D149) in the maximum, so the poster stays 2:3 at most when a size changes. The poster is 80px on the narrowest cards (288px), 84 in four desktop columns and 102×153 on the Pixel (**since D162 and D164: 74, 83 and 105, never wider than leaves room for the pill**). | The grid makes cards of 288px on a 320px phone and in four desktop columns at some widths, 300 at 1280px and 380 on the Pixel, so a big screen has the narrowest cards. A fixed 5rem showed 78% of a 2:3 poster's width everywhere; 6rem showed 94% but dropped the poster on 288px cards, where the stepper needs the room. Following the card, the Pixel – where the app is used (D3) – shows the whole poster, and the narrowest cards keep 5rem. Wider than 2:3 at the card's height would crop the poster's top and bottom, where titles usually are, or need a taller card everywhere (D149). Rejected for now: wider cards on desktop (a grid minimum of 20rem, three columns of about 405px at 1280px) – desktop posters would show in full, but four cards to a row become three, on Library and the placeholders too. Accepted: posters differ in width between cards of different widths, and the card's minimum height, `--info-min-height`, has `/* */` comments, as Sass leaves `//` in a custom property and the `calc()` would break. |
| D151 | 2026-11-27 | On a card from 30rem (**since D152 computed: the widest poster, the padding, the gap, the stepper and 10rem for the title, 30.125rem + 2px**) the stepper goes to the right of the title and the meta line, centred in the card's height, with the title and the meta line centred too (amends D114 and D148), chosen by the developer from three options drawn in headless Chrome. A container query on the card, beside the one that drops the poster below 18rem, so the card has three layouts by its own width; the placeholder cards follow. Only a single column gets that wide – in windows of about 510–620px – as the grid's two to four columns give cards of 288–440px. | In one column the card grows with the list, up to 591px, and with the stepper under the title more than half of it stood empty. A card at most 24rem wide kept one layout but moved the empty space beside the card – up to 200px beside a column of cards – and left up to 55px beside each card in two columns at 816–927px; the developer wants a sensible number of columns and no unused space beside a card. Five columns on the widest screens wouldn't touch these widths and need a wider page or cards without a poster. A container query follows the card, not the screen: a 900px window gives narrower cards than a 620px one. 30rem rather than 28: at 28rem the title and the service got 124px beside the stepper and the service was cut; at 30rem they get about 10rem. Accepted: on a wide card the progress stands further from the title, the card and the placeholders have a second layout to keep in step, and a wide card keeps the height of one with a two-line title. |
| D152 | 2026-11-27 | The show card's sizes live in one Sass file, `src/app/shows/_show-card-sizes.scss`, which `ShowCard`, `EpisodeStepper` and `ShowListSkeleton` load with `@use` (amends D113's copies), asked for by the developer: the line heights, the stepper's value width and whole width, the text column's minimum height, the poster's width and corners, and the two container query limits, computed from the parts. The tokens those limits need – the two smaller font sizes, `--spacing-half`, `--spacing-1` and `--touch-target` – and the `.card` border are Sass values in `src/styles/_sizes.scss`, which has no CSS output; `_tokens.scss` makes the custom properties from them. Comments say what a size means, never its number. **Amended by D153: the file also holds the card's layout as a mixin, and the `.card` border is no longer a Sass value.** | A container query can't read a custom property – tried in headless Chrome: `calc()` works in the condition, `var()` doesn't – so the limits were numbers worked out by hand (18rem and 30rem), with the sum in a comment, and the card's sizes were copied into the placeholders and the stepper's width into both. A changed size would leave a limit, a copy or a comment wrong without a sign. Sass computes the limits when the app is built, so they follow the parts, and each number is written once; D113 meant to share the card's layout once it had settled, and D148–D151 settled it. Accepted: five tokens are written in Sass and turned into custom properties, unlike the others; the limits come out a little off the round numbers (`calc(17.75rem + 2px)` and `calc(30.125rem + 2px)`); the grid's 18rem columns in `.card-grid` stay a number of their own. |
| D153 | 2026-11-27 | The show card's layout is shared, not copied, and the card is its own container (amends D113 and D152), asked for by the developer after a review of the card's styling. `_show-card-sizes.scss` has a `layout` mixin – the two columns, the poster, the text column with its minimum height, and both container queries – which `ShowCard` and `ShowListSkeleton` include, with the card's class names in both templates; the placeholders keep only their bars. The `<article>` is the container instead of the host (the placeholders' `.skeleton-item` goes), and a flex row: the poster `flex: none` at `clamp(5rem, 28%, …)`, the text column `flex: 1`. The title and the meta line are in `.show-heading`, which grows, so the spare room is above the stepper without `margin-top: auto`, and the wide card (D151) is the text column turned into a row with `align-items: center`. The `.card` border is `1px` in `_base.scss` again, not a Sass value. | The placeholders copied the card's layout and both container queries, so a change to the card needed the same change there; with the rules in one mixin they can't drift apart. A container's width in a query is inside its border, so with the `<article>` as the container the border drops out of both limits, which come out as plain rem values (17.75rem and 30.125rem). A container query can't style the container itself, so the columns are flex: the narrow query only hides the poster, and with the heading in one element the wide layout is two declarations instead of four grid placements. Measured in headless Chrome on cards of 280–590px with a root font of 16, 20 and 24px: the same sizes and positions as before, the poster at most 0.6px narrower on 288–300px cards (28% is now inside the border). Kept: the Sass values for the limits (D152 – the narrow one has 2px to spare on a 288px card), D150's poster width, D151's centred wide layout (a `flex-wrap` version needed no wide query but put the stepper at the bottom right) and `height: 100%` on the host and the article (a grid row still stretches its neighbours when a user's text spacing makes a card taller). Accepted: one more `div` in the card and the placeholders, and the card's `1px` border written twice, in `.card` and in the poster's corners. |
| D154 | 2026-11-27 | The live region for the card's steps (D114) is Home's, fed by the store, asked for by the developer after Claude's proposal. `ShowStore` keeps the show as the server answered the last step, `lastSteppedShow` (read-only outside, `null` until then), set in the queue's `next`; the next tap and a logout set it back to `null`, and a fetch never touches it. Home makes the text in a `computed` from that answer – "Severance: last watched season 2, episode 6", or "Severance: not started" – and shows it in a `.visually-hidden` `<p aria-live="polite">` last in its template, outside the `@if`s. The card and the list stay presentational (D147). | Only the queue's `next` knows that the answer to a press has come. The stepper sees only a new `show` input, and every fetch gives every card a new object: a "pressed" flag in the stepper would read a fetch out after a failed press, and the old value when a fetch on its way came first. The mirror of `failedEpisodeStep` (D121): state in the store, the text in the page that calls it. From the answer, not the show looked up in the list, so a fetch that brings progress changed elsewhere doesn't change the text and isn't read out. In the DOM from the page's first render, since a region inserted with its text is often not read; coming back to Home inserts it with the old text, which isn't read either. Set back to `null` on a tap, so an answer with the same text as the last one – a stale list – is still read, as `NumberStepper` empties its region on a key. Forgotten at a logout, as the next login may be someone else's. A region in the stepper, with "an answer came" passed down through Home, `ShowList` and `ShowCard`, would be a lot of plumbing for one text. Accepted: Library needs its own region, as it needs its own alert. |
| D155 | 2026-11-27 | The order on Library's tabs: newest `updatedAt` first on all three, as on Watching, chosen by the developer. The store keeps each status's list sorted, as it does `watching`; freezing it is the page's job (D36). | One rule for every list, and one sort in the store. On Finished and Dropped the last update is about when the show was finished or dropped. `addedAt` would match Want to watch's meta line ("Added 2 weeks ago"), but a show moved back to Want to watch would land where it was first added. Alphabetical is easy to search, but Search answers "do I already have X?" (M3). |
| D156 | 2026-11-27 | A Library tab keeps the cards it had when it was opened (D36), also when a show's status changes, chosen by the developer. A + on a Want to watch card makes the show Watching (D34), and its card stays on the tab, with its new progress, until the tab is opened again. Each tab freezes its own list when it opens; the page looks the frozen ids up among all the shows, not the tab's list, so only a deleted show leaves, and a show that gets the tab's status later comes first, as on Home (D111). The counts on the tabs and under the title follow the store. | A card leaving the tab would move the cards below it up under the thumb, and a quick second tap would start the next show instead of marking S01 E02 of the same one – the reason for D36. Accepted: right after a +, the count is one lower than the cards shown, until the tab is opened again. |
| D157 | 2026-11-27 | The floating alert (D121, D126) and the live region for a step (D154) are one component in `shows/`, placed by both Home and Library, chosen by the developer (amends D154's "Library needs its own region"). **Built 2026-11-30 as `ShowListMessages`.** It reads `ShowStore` itself and has no inputs; "Dismiss" clears both failures and moves focus to `main h1` with `preventScroll`, as `App` finds the page's heading. The card and the list stay presentational (D147). | Two pages with the same three `computed`s and the same markup would drift apart, as the card's copied layout did (D153). The state is already in the store, so the component needs nothing from the page but a place. |
| D158 | 2026-11-27 | An empty Library tab says "Nothing here yet." in muted text, as DESIGN.md and the mockups have it, chosen by the developer – not `ShowListEmpty` with a heading per status, as the note of 2026-11-09 had it. Watching keeps its empty state with the icon and the button. | The tab and its count already say which list is empty, and there is nothing to do there but switch tabs; the empty state with a button is for a user with no shows at all. |
| D159 | 2026-11-30 | The error in a list's place after a failed first load (D112) is one component, `ShowListLoadError` (`app-show-list-load-error`, `shows/`), used by Home and Library, asked for by the developer: `ShowListEmpty` with `role="alert"`, `alert-circle`, "Couldn't load your shows" and "Check your connection and try again.", and "Try again", which calls `ShowStore.load()` and moves focus to `main h1`. No inputs; it reads the store itself, as D157's component will. The loading and empty states stay in each page. Written by Claude on request. | The error was the same fifteen lines on both pages – the texts, the role, the button and the focus rule – which could drift apart. The skeleton is already a component, `displayLoading` and `displayLoadingError` are one line each against the store, and the empty states differ (D158), so the rest is cheaper repeated than shared. A component for all the states with the list projected was turned down: projected content is created even when it isn't shown, so it would need `ng-template`. It isn't the page, so it can't look in the page's host for the heading; it finds it as `App` does. |
| D160 | 2026-11-30 | − from S01 E01 to Not started makes the show Want to watch, the reverse of + starting a show (D34) (amends D114 and D146), chosen by the developer after finding the case in the app. Otherwise − keeps the status, as before. Home looks its frozen ids (D111) up among all the shows, as Library does (D156), so a card that − made Want to watch stays until Home opens again, and its count follows the store. Angular's − rule, `canStepToPreviousEpisode`, is unchanged. | On Library's Want to watch, + made the show Watching, and − then took it to Not started with Watching kept: the card looked like a Want to watch card, the count under the title didn't count it, and opening the tab again moved it to Home. The card's − is an undo (D114), and where shows are started (D99) the status is what there is to undo. With the two rules mirrored, + and − undo each other everywhere. Home's lookup has to follow, or − on its S01 E01 would take a card away from under the thumb (D36). Accepted: a show added to Watching from Search (D100) and given + and then − goes to Want to watch, not back to Watching with no progress; + takes it back. |
| D161 | 2026-11-30 | The bottom row of a card with a stepper does nothing on a tap (amends D51 and D148), chosen by the developer after testing drawn proposals on the Pixel. Everything under the meta line – from the poster's edge out to the card's right edge and down to its bottom – sits above the title's stretched link, so a tap there that misses − or + does nothing. The poster, the title and the meta line still open the show. On the wide card (D151) the row is the stepper's column, from the card's top to its bottom and out to its right edge. Finished and Dropped cards have no buttons, and the whole card still opens the show. | On the Pixel a miss was too easy and cost too much: 87% of the card was the link, and a tap 1px to the right of or under + opened the show. A miss that does nothing costs a second tap; one that opens the show costs going back and finding the card again. Measured in headless Chrome, the link then covers 57–67% of the card, and from the middle of + there is no link to the right (the card's edge, then the page's gutter) and 56–58px of nothing below. Accepted: the card is a smaller link; the poster and the title are the obvious places to tap. |
| D162 | 2026-11-30 | `--touch-target` is 48px, `3rem` (was `2.75rem`, 44px), everywhere it is used (amends D148), chosen by the developer. Besides the card's stepper it sizes the header's links, `NumberStepper`'s buttons, form fields and buttons (`_base.scss`), the delete dialog's close button and the placeholder cards. The card's sizes follow from it (D152): the card is 159px tall (155 before), and the pill at least 180px wide. | 48 is Android's minimum (Material's 48dp), and the app is used on a Pixel (D3); 44 is Apple's. The card's buttons get 19% more area, about 7.5mm on the Pixel. One token rather than a size for the card alone: the other uses grow by 4px and nothing breaks, and one minimum is easier to keep than two. Not chosen: 56px on the card (about 9mm), tried on the test page – the card grew to 167px and the poster on the narrowest cards shrank to 58px. |
| D163 | 2026-11-30 | On a card with the stepper at the bottom, the pill fills the text column (amends D114 and D148): − at its left end, + at its right end and the value in the middle, chosen by the developer after testing six proposals on the Pixel. The value keeps its least width (D148), so the pill is at least two buttons and the value wide. On the wide card (D151) the pill keeps its own width, on the right. "Not started" stands at the left of the value's room, after the disabled −, clear of −'s focus ring (**changed after the build, 2026-11-30: centred like the other values, chosen by the developer**). Finished and Dropped keep their plain text at the title's edge, as tall as the stepper (on the wide card on the right, as before). | + lands at the right edge of the text column – 86% across a 412px screen, against 71% with the pill at the title's edge – where most one-handed users' right thumb reaches it, and 193px from −, so a miss between them doesn't step the wrong way. The value stays between − and +, so + still means "next" (D114). Rejected: the pill at its own width on the right (alone on an edge nothing else marks, and nearly the column's width, so it looked shifted); the value at the title's edge with − and + together on the right, like a stepper in a settings row (good to use, but − and + without the number between them read as a volume control, and a miss 32px left of + hit −); 56px buttons (D162); the stepper as a bar along the card's bottom edge. Accepted: the value leaves the title's edge, where D148 kept it; the pill grows with the card (301px on a 440px card in two desktop columns); a left thumb reaches + less easily, though the app is meant for others later (§4 LATER, "More users"). |
| D164 | 2026-11-30 | The poster gives way to the pill (amends D148 and D150): its width keeps D150's `clamp()` under a ceiling of the card's width less the pill's least width and the text column's padding, so it narrows instead of going when the pill needs the room. It goes only below 4rem. With 48px buttons it is 74px on the narrowest cards (288px), 83 in four desktop columns and 105 on the Pixel. | With 44px buttons the pill had 2px to spare on a 288px card, so bigger buttons would have dropped the poster on a 320px phone and in four desktop columns at some widths. Narrowing costs a few pixels of a decorative picture instead of the picture. Revisit with real posters in M3 (D115, D149): a narrow one shows less of a 2:3 poster's width. Accepted: the floor, 4rem, matters only below a 320px phone or with zoom and a larger text size, where the title and the stepper come first (D148). |
| D165 | 2026-11-30 | **Superseded by D205: a demo account per visitor, started by a button on the login page and deleted after 7 days; `demo@example.com` stays only as a test user.** A demo user, `demo@example.com`, so readers of the developer's CV can log in and try the app (amends D60, where only the developer uses it in M2). Made with the create-user command; its password is printed on the CV and is not treated as a secret. Its shows are added by hand in the app. No reset command, no read-only mode and no lockout rules of its own: the developer looks at its list before sending the CV, and a `reset-demo` command comes only if visitors actually mess it up. Five wrong passwords lock it for five minutes, as for every user (D80). | The app is behind a login, so a link alone shows only the login page. Every query filters on the logged-in user (D104–D106), so the demo can't see or change the developer's shows, and with no endpoint for changing a password a visitor can't take it over. Only readers of the CV get the password, so mess is unlikely, and a reset command is code for a need not seen yet (as D54, D62 and D69). The machine never stops (`auto_stop_machines = "off"`), so a reset at start-up would run only at deploys. |
| D166 | 2026-11-30 | After a tab switch on Library, focus is on the current tab, not on the page's heading (amends the focus after navigation, §3 and DESIGN.md §1 "Focus"), chosen by the developer. The tabs' `RouterLink`s carry `info`, which belongs to that one navigation and is not saved in the history, and `App` reads it from `router.lastSuccessfulNavigation()` on `NavigationEnd`: when it is there, `App` focuses the new page's current tab (`aria-current="page"`) instead of `main h1` (**built 2026-12-01: found by its `href`, as `RouterLinkActive` sets `aria-current` a microtask after the render**). A tab switch makes a new `Library` (D156), so the tapped link is gone, and the same tab on the new page takes its place. Every other navigation – another link, Back and Forward – still focuses the heading. | With focus on the heading, a keyboard user has to Tab back to the tabs after every switch, and a screen reader says "Library, heading" on all three tabs, not which one is open; on the current tab it says the tab's name, its count and "current page". `info` rather than `state`: `state` is saved with the history entry, so Back to a tab first reached from a tab – from a card's page, say – would also skip the heading. Rejected: the heading as on every other page (no new code, but slower with a keyboard and saying less), and a parent page for `/library` with the tabs and a `<router-outlet>`, so the tapped link survives (`App` would still need the exception, and the frozen list per tab, D156, would have to move). Accepted: `App` knows about the tabs – a small exception in the one place that moves focus after navigation. |
| D167 | 2026-12-01 | The bottom navigation shows on every page behind the login, the add and edit pages too (amends DESIGN.md "Bottom navigation (phone)" and "Add page"), chosen by the developer. Only the login page hides it, together with the header's links (D140), through one flag on its route. Weighed again in M3, when the add page gets its bottom action bar. | The main navigation is always at hand, as in the mockups for every screen but the add page, and the header keeps its links on the form pages too. Today the form's buttons are inside the form, so nothing else needs the bottom of the screen. Accepted: a tap on the bar while filling in the form leaves the page and loses what was typed, as the app doesn't ask – on a phone Cancel (D52) is no longer the only way out. Rejected: hiding it on the add and edit pages, as DESIGN.md had it, for M3's action bar and the lost input. |
| D168 | 2026-12-02 | Search is in the bottom navigation already, disabled until M3, chosen by the developer: the `search` icon and its label in an `<a>` with no `href` – so it can't be reached with Tab or followed – with `role="link"` and `aria-disabled="true"`, dimmed to 40% as the card's − is when it can't be used. The header gets its search field in M3, as planned. | The bar has its final three columns now, so Watching and Library don't move under the thumb when Search comes. An `<a>` without `href` is HTML's placeholder for a link; `role="link"` because `aria-disabled` isn't allowed on its generic role, and with it screen readers say the link is unavailable. Inactive controls have no contrast requirement (WCAG 1.4.3). Accepted: an item that does nothing until M3. Rejected: leaving Search out until it is built, as step 7 had it. |
| D169 | 2026-12-02 | Search stays a page (D100 stands), confirmed by the developer when M3 started: `/search?q=…` with results as you type, and no dropdown or combobox under the header's field. Settles the question from 2026-11-25. | One component at every width; on a phone a dropdown would fill the screen anyway. A combobox that works with a screen reader – arrow keys, `aria-activedescendant`, closing – is a lot of work that teaches little Angular. |
| D170 | 2026-12-02 | TMDB through the own API. The API calls TMDB with the API Read Access Token of the developer's existing TMDB account as a `Bearer` header, not the v3 `api_key`. 1Password holds the token; it is a user secret locally (`Tmdb:ReadAccessToken`) and the Fly secret `Tmdb__ReadAccessToken`, set with `op read` (D74), and the app doesn't start without it, as with the connection string. Angular calls `/api/tmdb/…`; images load straight from `image.tmdb.org`, which needs no key. | The token never reaches the browser, where anyone could copy it and spend the app's share of TMDB's rate limit. Both of TMDB's credentials give the same access, and the header keeps the token out of URLs and logs. One more hop is fine for a search with a debounce. |
| D171 | 2026-12-02 | M3's order, agreed with the developer: (1) the API's TMDB search, (2) the search page for reading, (3) adding from Search with the migration, (4) posters on the card, (5) the header's search field; then the show page, saving field by field, "Find on TMDB" and About. The demo user (E3) is best made after step 4. | Each step can be deployed on its own. A poster is TMDB's `poster_path`, stored on the show when it is added from Search (D115), so before Search there is no way to get one into the database. Shows typed in by hand get no poster until they are added again from Search or linked with "Find on TMDB"; demo shows added from Search get theirs at once. |
| D172 | 2026-12-02 | A search result fetches its show's details when it scrolls into view (amends D100), chosen by the developer. The search answers with what TMDB's search gives, and each result fetches the rest from `GET /api/tmdb/shows/{tmdbId}` (M3 step 1b) – `@defer (on viewport)` around a part with an `httpResource` – with its line's room kept until it comes. The endpoint sends `Cache-Control: private, max-age=3600`, so the browser reuses an answer for an hour. | Search stays as fast as it is, and only the results seen cost a call to TMDB – four to six on the phone. The show page and D102's episode counts need the same endpoint. The work lands in Angular, the learning goal, with `@defer` and `httpResource` from M3's list. Rejected: the API fetching the details of the first ten results with every search – each search would wait for the slowest of ten calls, and the API would need parallel calls, a limit and an answer to one call of ten failing; and one batch request for the visible results – more code at both ends for little gain. |
| D173 | 2026-12-02 | **Amended by D212: JustWatch is credited on Watching and Library too.** Where to watch in Norway comes in M3 (amends D100, D101 and M4), chosen by the developer: a search result shows the streaming services that have the show in Norway – subscription and free (`flatrate`, `free`, `ads`), not rent or buy – and its number of seasons and episodes, both from the show's details (D172). "Not streaming in Norway" when there are none. JustWatch is credited on the search page, the show page and About. The channel (`networks`) is shown nowhere. The show page's Where to watch comes with it; M4 keeps Up next. | Where to watch is what the app is for (§1). The services come in the same call as the seasons, so waiting for M4 saves nothing. The channel says where a show first aired, not where to watch it here – Breaking Bad is AMC, but on Netflix in Norway. TMDB revokes access without the JustWatch credit. |
| D174 | 2026-12-03 | TMDB is asked in English: `language=en-US` on every call, chosen by the developer, who wants the titles and overviews in English, not Norwegian. Settles the §7 question without comparing with `nb-NO`. | `language` only sets TMDB's text fields – `name` and `overview` – and which translation they come from. The streaming services come per country code in the watch providers (`NO`, D173), whatever the language, so Norway's services don't depend on it. |
| D175 | 2026-12-03 | A search result is to show whether its show has ended – "2023–2025", or still running – asked for by the developer (amends D172 and D173). TMDB's search gives only `first_air_date`, so the details (1b) also return `last_air_date` and `status`; how the years are shown is decided in step 2. | The first year tells shows with the same name apart, but not whether there is more to come. The details are fetched per result anyway, so it costs two fields. |
| D176 | 2026-12-03 | Each streaming service comes with its type (amends D173), asked for by the developer: the details return `streamingServices` as `{ name, type }`, `type` being `subscription` (TMDB's `flatrate`), `free` or `ads` (free with ads), in TMDB's order for Norway. A service in two lists keeps the cheapest type – free, then ads, then subscription. The types are TMDB's, per show; the app keeps no list of its own. How they are shown is decided in step 2, and DESIGN.md's result line ("Netflix, HBO Max · …") changes with it. | Whether a show can be watched for free, or with ads, matters when choosing where to watch. TMDB has it per show and country from JustWatch, so it stays right without upkeep; a list in the app would have to know every name TMDB uses – Angular's has ten, and no Strim – and would go stale. Changing the answer's shape after step 2 would mean changing Angular too. The app's own words, since `flatrate` is TMDB's jargon. Rejected: a list of free services kept by hand; names only, as D173 had it. |
| D177 | 2026-12-03 | A TMDB id TMDB doesn't have is a `404` from `GET /api/tmdb/shows/{tmdbId}`, chosen with the developer; any other TMDB failure, or no answer within 10 seconds, is a `500`, as for search. `GetShowAsync` asks with `GetAsync` and reads the status before the body, returning `null` for TMDB's `404` (its `status_code` 34). The cache header is set on a `200` only. | The show page (`/shows/tmdb/:tmdbId`) can then say the show wasn't found rather than that something went wrong. Not found is an ordinary answer, so it is checked rather than caught: `GetFromJsonAsync` throws on it, and catching `HttpRequestException` with a `when` would make an ordinary answer an exception. A `404` or `500` kept for an hour would leave a result's line empty after TMDB recovers. |
| D178 | 2026-12-04 | The search page's `<h1>` ("Search") is visually hidden at every width, chosen by the developer (amends DESIGN.md, which had it visible from 48rem). It stays in the markup, and focus after a navigation goes to the field. The count line ("4 shows" with "Add manually") is the same on all sizes. | The field and the results say what the page is, and the tab title says "Search". Screen readers that move by headings, and axe's `page-has-heading-one`, still find it, and the results' `<h2>`s have a heading above them. |
| D179 | 2026-12-04 | The search field is one component, `SearchField`, that reads `q` from the address itself (`ActivatedRoute.queryParamMap`) and writes it there with `router.navigate` and `replaceUrl` – 300 ms after the last change (`debounceTime`), and at once on Enter and when cleared. It has no inputs or outputs, so it moves from the page to the header in step 5 as it is; the page reads `q` through input binding. What is typed goes through a `Subject`, not `toObservable`. The address holds the text as typed and is trimmed where it is read. Clearing also puts `''` in the queue. | The address is the only link between the field and the results, which suits two fields and one reader (D100). `toObservable` completes when the field goes, and `debounceTime` then sends the query it holds, so leaving the page within 300 ms of typing came back to Search; a `Subject` never completes, and `takeUntilDestroyed` drops what is waiting. The address comes back into the field through `linkedSignal`, so a trimmed address would eat the space typed before the next word. Without `''` in the queue, a query still waiting there would fill the cleared field again. |
| D180 | 2026-12-04 | **The results' fade stays (D186).** The field's navigations carry the router's `info` `SEARCH_FIELD_TYPING`, as Library's tabs carry theirs (D166), and `App` doesn't move focus for them. They run the router's view transition as any navigation does: skipping it (`skipTransition()` in `onViewTransitionCreated`) was tried and removed, chosen by the developer. After any other navigation to Search, `App` focuses the page's field rather than its `<h1>`. The clear button is the app's own – the `close` icon in a `button-close` named "Clear search", shown while the field has text, with only the icon lighting up on hover – and the browser's (`::-webkit-search-cancel-button`) is hidden. Whether the results should fade when they change is tried again once the page shows them. | Focus stays where the user types, which the header's field in step 5 needs. The fade between two near-identical pictures doesn't show while typing, and a skipped transition makes Angular log an `AbortError` in development; if the results' fade shows badly, CSS can turn it off without one. The browser's clear button can't be reached with Tab, is about 16px, has no name and is missing in Firefox; the app's has a 48px target and puts focus back in the field. A background on hover read as a grey block in the field's edge. |
| D181 | 2026-12-05 | The search page's states come from its `httpResource` through one `computed`, `state`: `idle` (nothing to search for), `searching` (`isLoading()`, which includes `reloading`), `failed`, `no-results` and `results`, in that order. One status line, `role="status"`, is always in the DOM above them and says "Searching…", the count ("1 show", "4 shows") or, visually hidden, "No shows match “…”"; a failure is read out by its own `role="alert"`. Before typing, no results and the error are laid out with `ShowListEmpty`, the error as on Watching. "Try again" calls `reload()` and moves focus to the page's hidden `<h1>`, chosen by the developer over the field. The placeholder rows come with the result in step 4. | A reload keeps the resource's last answer, its error too, so `error()` is still set while it searches again; checking it first would leave the error on screen. A live region added together with its text isn't read out, and one line for every state means each is read once. Focus in the field would bring up a phone's keyboard over the results as they come; the `<h1>` is where Watching's "Try again" sends it. Step 5 moves the field to the header from 48rem, where `main input[type="search"]` – in `App` – no longer finds it. The placeholder rows take the result's shape, as the card's do (D153). |
| D182 | 2026-12-05 | `TmdbApi.search(query)` takes a `Signal<string>` and returns an `httpResource` that reads it, with the query in `params` and no request for an empty one. `Search` keeps the address's name for its input, `q`, and trims it into `query`, which is what it searches for and shows; the resource is `searchResource`, and `results` is its value or `[]`, read behind `hasValue()`. Chosen with the developer. | The resource asks again when a signal it read changes, so it needs the signal, not its value. `params` encodes `&` and spaces. `q` is named as in the address; the trimmed query is needed by the messages, "Add manually" and the match with your own shows (steps 6 and 7), so it is trimmed once, in the page. `value()` throws when the request failed. |
| D183 | 2026-12-05 | Search is one column at every width, centred and as wide as the add, login and account pages (`--container-inner-centered-max-width`, on `Search`'s host), with the results under each other and `--spacing-1` between them, chosen by the developer from four sketches at 1280px: that column centred, the same column from the left, two columns of at least 26rem (the mockup), and the centred column after step 5. Amends DESIGN.md §3, which had the 26rem grid from 48rem. Results may differ in height: a title is never cut, and equal heights only matter side by side. | A result is a ranked list item carried by its text, and one column reads top to bottom as on the phone. The page's empty states are centred already, so the page keeps one axis, and the width is an existing token. Watching's 18rem grid gave four narrow results, and two columns made the ranking less clear. Accepted: after step 5 the field sits top right and the results in the middle, as on Google and YouTube. A column from the left would have two axes beside the centred empty states. |
| D184 | 2026-12-05 | **The poster's width and the buttons amended by D187: the card's shape.** A search result shows the poster, the title and the years, and not the country, chosen by the developer (amends D100 and DESIGN.md, whose result and button names carried it); the show page shows it. Before the details come it shows the first year, from `firstAirDate`. The poster's place is 5rem wide at every width, the card's `$thumbnail-min-width`, at least 2:3 tall and stretched when the title wraps. A poster that follows the result's width up to 7rem was tried and dropped, and the size is looked at again with real posters. A backdrop (TMDB's wide image) isn't used in results. | The years tell shows with the same title apart in nearly every case – the British and American The Office are 2001–2003 and 2005–2013 – and codes like `KR` must be known to be read. With nothing after the years, the end year coming with the details moves nothing. A wider poster made every result taller than its three lines of text, with empty room under them, and grey places don't show what a bigger poster gains. A backdrop is a scene without the title, is wide, and would need its own loader and a dimmed background for the text's contrast; it belongs on the show page (D101) and perhaps Watching (D115). |
| D185 | 2026-12-06 | A search result's poster is TMDB's, through `NgOptimizedImage` in `fill` mode with the app's own loader, chosen with the developer. `tmdbPosterLoader` (`src/app/tmdb/`) asks for the smallest of TMDB's poster widths (`w92`–`w780`) that is at least the width Angular asks for, `w780` above it and never `original`, and `w185` when no width is given. `provideTmdbPosterLoader()` gives a component the loader and TMDB's widths as `IMAGE_CONFIG`'s `breakpoints`; it is provided per component – `SearchResult` now, the card in step 4 – not for the app. The `<img>` has `sizes="5rem"` and `alt=""`, is left out when the show has no poster, and the first result's has `priority`. A preconnect to `image.tmdb.org` in `index.html`. | TMDB serves a few fixed widths, and the path that step 3 stores is all the template needs. With Angular's 16 default breakpoints the `srcset` called a 342px file `256w`, so a 2× screen fetched `w342` where `w185` would do; with TMDB's widths each entry is a real file. A loader for the whole app would rewrite every other `ngSrc` – a backdrop has other widths – without a sign. `sizes` is read before CSS and can't use a CSS or Sass variable, so 5rem is written twice; lazy images get `sizes="auto, 5rem"`, and Chrome measures the place itself. The title is beside the poster, so `alt=""` lets screen readers skip it (`[alt]=""` was tried and sets no `alt` at all). The first poster is the page's LCP when it opens with a query – Chrome stops measuring at the first key press – and Angular reports it in development without `priority`. |
| D186 | 2026-12-06 | The results keep the router's view-transition fade when they change, chosen by the developer after trying it with real results and posters. Settles what D180 left open. | It looked fine, so there is nothing to turn off; turning it off would take CSS view transition types for the field's navigations, not `skipTransition()` (D180). |
| D187 | 2026-12-07 | A search result takes the card's shape, chosen by the developer from sketches at 390px, 320px and the 35rem column (amends D100, D184 and DESIGN.md's Search result): the poster at its edge, as wide as on the card (D150) and narrower on the narrowest (D164); the title and the lines under it at the top; and a row at the bottom with the two buttons, each half of it, or, for a show in your list, "In your list". From about 26rem the buttons go to the right of the text, centred in its height, as the card's stepper does on a wide card (D151), and the poster is then a whole 2:3 poster; a show in your list keeps its line under the text. The buttons keep DESIGN.md's styles – the bookmark outlined, the plus quiet accent – and icons only. The shape is built as its content comes: the poster stays 5rem until the buttons come in step 3, so no room is left empty under the text. | On the phone the results looked small beside Watching's cards, and the buttons and the details line were still to come. With the buttons beside the text (as D100 had it), a 390px phone left the text about 125px – the years and services wrapped – and a 320px one about 55px. In a row at the bottom the text keeps the whole width, and the buttons are big and easy to hit with a thumb. Rejected from the sketches: the buttons as one pill like the stepper's – adding a show must not look like stepping an episode; square buttons from the right, which left the row empty on the left; centred ones, which lined up with nothing; narrower ones from the text's edge; and the services beside the buttons, which squeezed the line the app is for (§1) into about 110px. On the 35rem column the halves would be about 210px wide, so a wide result puts the buttons beside the text, where a whole poster fits. |
| D188 | 2026-12-07 | **Its dots and seasons' place amended by D189.** A search result's details line, chosen with the developer (settles what D175 and D176 left for step 2): the years as "2019–2022", "1998" for one year and "2020–" for a show still running (`Returning Series`, `In Production`), with the seasons after them ("3 seasons") and no episodes; under them the streaming services in Norway by name, in TMDB's order, with "(free)" after a free one – TMDB's `free` and `ads` alike – or "Not streaming in Norway"; text, no logos. The services' line keeps its height, empty, while the details load and when they fail (amends DESIGN.md, where it was left out), so nothing under it moves; a list long enough to wrap may still move the row below. | The first year comes with the search and the rest with the details, so the form keeps the year where it is and adds to it – "Since 2020" would move it when the details come – and "2020–" is the range's own form, as IMDb writes it. The episodes made the line wrap on a phone. TMDB's `ads` is free with ads (Pluto TV, say), not a cheaper plan with ads, which is a subscription; what matters is that no subscription is needed. A type before each service, or a line per type, repeated words and added lines. Logos would need the API to send `logo_path` and a loader of their own – an idea for the show page or the design pass (D103). A grey bar would flash past on every result as it scrolls into view, since the answer usually comes at once and is reused for an hour; a line left out when the fetch fails would shrink the result and make the buttons jump. Cutting a long list with "…" would hide what the app is for (§1). |
| D189 | 2026-12-07 | **Its genres amended by D190 and D191: TMDB's names, and all of them.** **Its card meta line amended by D212: the date first, then TMDB's services.** A search result's content, second round, chosen by the developer from sketches at 390px after comparing with a streaming guide they use (amends D100, D187, D188 and DESIGN.md): the title; the years and the seasons on one line in two tones – the years in the text colour, the seasons muted – with no sign between ("2019–2022  3 seasons"); up to two genres, the first in TMDB's order, by short names on a line of their own ("Action, Sci-Fi"); the services; and the row at the bottom. A show in your list has a label with its status – `--color-accent-soft` behind accent text, no check – and its episode beside it in the text colour ("[Watching] S03 E02", "[Want to watch]"). The genres' short names come from a fixed list of TMDB's 16 TV genre ids – Action for Action & Adventure, Sci-Fi for Sci-Fi & Fantasy, War for War & Politics, the rest as TMDB names them – in the API, which sends them with the search; an id not in the list is left out. No rating in a result: the show page shows TMDB's, from 1 to 10 with one decimal, named as TMDB's and with its number of votes. No dots anywhere in the app: the card's meta line has the service in the text colour and the date muted, as the years and the seasons. | The developer wanted a result to say what kind of show it is, and the seasons when there is room. TMDB's genre names for TV are long – a cut "Action & Adven…" looked bad – and the 16 ids haven't changed in years, so a fixed list costs less than fetching TMDB's list and gives short names. The genres come with the search, so their own line never moves; on the years' line the end year would push them along when the details come. The dot between parts was disliked; two tones separate without a sign, and the same rule on the card keeps the app alike. A label reads as a status, not a link – accent text alone looks like one – and the episode beside it in the text colour reads as the card's progress; a second label for the episode looked like a piece of the stepper. TMDB's rating is its users' vote, not IMDb's, which needs IMDb's own paid API; shown as a lone star it would be read as IMDb's, it must be hidden when few have voted – many Norwegian shows – so it couldn't always be there, and the show page has room to say whose it is and how many voted. Rejected: the rating on the poster, the description (D188's sketch), and everything on one line. |
| D190 | 2026-12-07 | **"Up to two" amended by D191: all of them.** A search result's genres are TMDB's names – "Sci-Fi & Fantasy", "Action & Adventure" and "War & Politics" as well as the 13 short ones – not short names of the app's own, chosen by the developer (amends D189 and DESIGN.md). Up to two, wrapping rather than cut. The API keeps TMDB's 16 TV genre ids and names in a fixed list, `TmdbGenres`, rather than fetching TMDB's genre list (`/3/genre/tv/list`), also chosen by the developer; an id not in it is left out. | TMDB has merged genres for TV: the data says a show is sci-fi or fantasy, not which. "Sci-Fi" for Game of Thrones was wrong, and "War" for a show about politics would be; splitting a merged genre in two would claim both of every show. The other 13 names are short already. Fetching the list is usual where the names come in several languages or should keep up without upkeep; here TMDB is asked in English (D174), the 16 ids haven't changed in years, and an id TMDB adds is left out without failing the search. Fetching would take a second call, a cache, a choice of what a search does when the list fails, and a fake TMDB that answers per address. Worth a second look if the genres are ever shown in Norwegian. |
| D191 | 2026-12-07 | A search result shows all of a show's genres, in TMDB's order, on their line, which wraps when they don't fit; no line when it has none. Chosen by the developer, after counting with real searches (amends D189, D190 and DESIGN.md). | TMDB's order doesn't put the main genre first: Stranger Things is "Action & Adventure, Mystery, Sci-Fi & Fantasy", and Severance's Sci-Fi & Fantasy is third too, so the first two would drop what says most about them, and TMDB doesn't say which matter most. Among the first five results of 25 searches, 109 in all, two thirds had two genres or fewer and the rest three or four – the big sci-fi and action shows, with the long names, which take two lines on a phone and sometimes three at 320px. Results differ in height already (D183), the genres come with the search so nothing moves, and nothing is cut. Accepted: the services' line one line further down on those results. |
| D192 | 2026-12-08 | A search result's deferred part, `SearchResultDetails`, shows all three lines under the title – the years and the seasons, the genres, and the services – chosen by the developer. It takes `tmdbId`, `firstAirDate` and `genres` as inputs and fetches the details itself with an `httpResource`. The `@defer (on viewport)` block's `@placeholder` in `SearchResult` shows the same three lines from the search – the first year, the genres and the services' line empty – as the part does while it loads and when the fetch fails, so nothing changes when it is created. | The genres sit between the two lines the details fill (D189), and a `@defer` block holds what stands together; one part per result keeps it to one fetch. The order chosen from the sketches stays. Accepted: the first year and the genres written in two templates. Rejected: the genres moved under the title, so only the years' and the services' lines are deferred – it would change the order for the code's sake; and two deferred parts, which would fetch twice. |
| D193 | 2026-12-09 | Your own shows in Search, chosen by the developer after a round of questions (amends D100, D189 and DESIGN.md). Search also looks in your list, in the browser in `ShowStore`'s shows – no call of its own – so a show added by hand ("Jul i Blåfjell") is found too. A show matches when the query starts a word of its title: case aside, apostrophes left out ("greys" finds Grey's Anatomy) and anything else but letters and digits read as a space in both ("spider man" and "man" find Spider-Man, "o" finds The O.C.), "å" not the same as "a", and "the" not ignored. All your matches show, of every status, first in the one list – no headings – titles starting with the query before those where it starts a later word, each group in the list's order (latest changed first). Each is a result in the result's shape with an empty grey poster place, the title and the label in the bottom row, with the episode beside it for Watching ("Not started" without one) and Dropped, not for Want to watch and Finished, linking to the edit page as the card does. They show at once – above the placeholder rows while TMDB searches, and above the error when it fails – the count counts them, and "No shows match" shows only when neither has any. Until your list has come – the page opened with a query – the page is still searching, even when TMDB has answered (added 2026-12-10). From step 3 a show with TMDB's id is merged with its TMDB result instead – one result with TMDB's poster and lines and your label – and a show added by hand keeps matching by title. | Search answers "do I have it already?" (§1), also for a show TMDB doesn't have, and the list is in the browser already. Marking TMDB's results by title would mark the wrong The Office among four, so they are marked by id only, which shows get when added from Search. Words are how TMDB matches – it finds "office" in "The Office" – and "king" finding Breaking Bad would be noise. An apostrophe read as a space would make "greys", as many type it on a phone, miss Grey's Anatomy; both `'` and the phone's `’` are left out. Checked against TMDB through the API: "the" gives its most popular "The …" shows, so ignoring it would differ from TMDB and need a rule of its own; with the best match first, "the office" puts The Office first. One list keeps the phone's screen for results, and the label says which are yours. TMDB may answer before your list has come; the count would then be read out twice, or "No shows match" before your show. Accepted until step 3: a show added by hand before it, and on TMDB, shows twice – yours and TMDB's – and is counted twice. |
| D194 | 2026-12-10 | The search page's "Add manually" and JustWatch's credit, chosen by the developer from a sketch (amends DESIGN.md's search page and Account). "Add manually" stands on the status line, right of the count, from the first query: while it searches, with the results, and when the search fails, where the line holds only it. Not before typing, where the empty state has "Add a show manually", nor on no results, where the accent button "Add “…” manually" is. It goes to `/shows/add?title=…` like the others, and stands beside the `role="status"` paragraph, not in it. Its label stays short, unlike "Can't find it? Add “the office” manually" under the results. JustWatch's credit, "Streaming info is provided by JustWatch.", stands centred and muted under the results, after "Can't find it?", whenever one of TMDB's results shows; Account has the same words (D173). On no results the accent button "Add “…” manually" keeps to one line, as wide as the page at most, and a long query in it ends in an ellipsis. | A link that came and went with each query would make the line jump while typing, and when TMDB fails, adding by hand is the only way on. Two links to the same place on one screen are one too many. "4 shows" and "Add “the office” manually" don't fit side by side at 320px, and the add page shows the title filled in, so the short label surprises no one. The services' line in every TMDB result – "Not streaming in Norway" too – is JustWatch's data, and TMDB requires JustWatch credited without saying where; next to the data is the plain reading. Under the results it credits them without coming before them; above them it would be read first. "Where-to-watch data" read awkwardly, and "Streaming services are provided by JustWatch" said JustWatch provides the services. The credit is 271px wide in `--font-size-small`, so it fits one line in a 320px window's 288px; larger text wraps it. A button on two lines looked like two; the heading above it shows the whole query. |
| D195 | 2026-12-10 | "Add show" in the header and Watching's empty state go to Search, chosen by the developer (amends DESIGN.md's header and empty state). Below 48rem the header's "Add show" is hidden: the bottom navigation has Search. From 48rem it stays, left of the account icon, and goes to `/search` until the header's search field takes its place in step 5. "Add your first show" on Watching goes to `/search`. The add page's Cancel goes back to the search, `/search?q=` with the title from the address, or `/search` without one; the edit page's still goes to Watching, until the show page replaces it (D102). | From 48rem the bottom navigation is hidden and the header has no way to Search before step 5; without the button a laptop couldn't add a show until then. On a phone it doubled Search in the bottom navigation, and at 320px it pushed the account icon onto a second line. The add page is reached from Search only, so Cancel goes back to where you were, with the same query. |
| D196 | 2026-12-11 | M3 step 3 in six pieces, agreed with the developer: (1) the API – `TmdbId`, `PosterPath` and `BackdropPath` on `Show`, (2) the two buttons in the result's shape (D187), (3) adding, (4) a show of yours merged with its TMDB result (D193), (5) the message after adding, and (6) the first-visit tip. Only `POST` sets TMDB's id and images; `PUT` keeps what is saved. A `tmdbId` below 1 is a `400`; the image paths aren't checked. No rule against the same TMDB show twice in one list. | The result switches to "In your list" through the merge: `ShowStore.add` puts the new show in the list, and a result that finds its `tmdbId` there shows the label, so the switch needs no code of its own. The edit page sends only the user's fields, and `PUT` overwrites what it is given (D69), so taking the TMDB fields there would clear them at every save; "Find on TMDB" gets its own way later. A result already in your list has no buttons, so a duplicate needs two devices with old lists, and the store fetches the list again when the app comes back; a rule against it would need an error of its own in Angular. |
| D197 | 2026-12-14 | Adding from Search, chosen by the developer: `Search` owns the save. `SearchResult` emits `add` with the status, `SearchResults` passes it up with the result, and `Search` calls `ShowStore.add` with the title, the status and TMDB's id and images, and sends down which results are saving; while one saves, both its buttons are `aria-disabled`, so they keep focus. A failed add shows the floating error alert, dismissible, as a failed step does (D121) – "Couldn't add Severance to Watching.", one sentence as the steps' – and the buttons work again. | The stepper's pattern: the buttons say what was pressed, and the page acts. A result can go while it saves – a new query replaces the list – while `Search` stays as long as the page, and the message after adding and the alert belong to the page anyway. Both buttons wait, so the plus and the bookmark can't add the show twice. The same alert as on Watching makes a failure look the same everywhere. |
| D198 | 2026-12-14 | **Amended by D201: your matches stay your own, with TMDB's lines fetched for their own id, and TMDB's copy is left out.** Your shows merged with TMDB's results, chosen by the developer (amends D193). A show of yours with TMDB's id that matches the query is one result, first, with TMDB's poster and lines and your label; a TMDB result whose show is in your list but doesn't match by title gets the label where TMDB puts it. Your matches are settled when the query changes or your list comes, so a show added from Search stays where it is, with the label, until the query changes, and a refresh doesn't move one either. When the label replaces the buttons, focus moves to the result's title, now a link to the edit page. A show of yours alone – while TMDB searches, when it fails, or when TMDB's first page doesn't have it – shows its stored poster; one added by hand keeps the grey place. | Moving the show to the top as its answer came would move the list under the thumb, as Home avoids by keeping its order (D111). Focus would otherwise fall to the page when the pressed button goes; the title is in the same result, and the message after adding says what happened. With the poster stored (D115), a show of yours looks the same before and after TMDB answers. |
| D199 | 2026-12-14 | Posters on the show card (M3 step 4, D115), chosen by the developer. The card shows the show's stored `posterPath` through `NgOptimizedImage` in `fill` mode with `provideTmdbPosterLoader()` (D185) and `alt=""`, and the first card in a list has `priority`. Where there is no poster, the initials: the first letter or digit of the title's first two words – a word as in `matchShows`, with apostrophes left out and anything else but letters and digits between words – in upper case: "The Office" is "TO", "Grey's Anatomy" "GA", "Severance" "S". They show when the show has no poster or its image fails to load; while it loads the place is grey. The initials are muted, `--font-size-big`, regular and spaced `0.06em`, chosen by the developer on 2026-12-15 from drawings with the card's real CSS. | Two words work in any language; leaving out a leading "The", as the mockup did, knows English only, and the first and last word gave odd pairs ("The Last of Us" as "TU"). One letter for one word, as on an avatar. Initials under the image would fall back without code, but would show before every poster and flicker as they come, and would depend on browsers drawing nothing for a failed image with `alt=""`. The first poster is likely the page's LCP on Watching and Library, as on Search (D185). At 600 the initials were the loudest text on the card, as big as the page's heading, and drew the eye before the title; at 16px the place looked empty. Two capitals side by side need a little air. |
| D200 | 2026-12-14 | A search result's label takes the buttons' place, chosen by the developer from a sketch (amends D187 and D198). From about 30rem wide the buttons and the label – of a show you add, a merged one or your own alone – stand beside the text in the same column, at the right, as wide as the widest label, "[Watching] Not started" (170px, `$status-max-width`); below it both are in the row at the bottom. The 30rem keeps the card's 10rem for the text beside the widest poster and that column, and replaces the buttons' 26rem. | With the buttons beside the text and the label under it, a wide result grew 38px when its show was added. A label is wider than the buttons, so in a column of its own the text narrowed and a long title wrapped once more; one column for both keeps the text as wide and the result as tall. At the buttons' 26rem the label would have left the title about 90px. Every result is as wide, so all switch at once, and the label keeps its width, so it never wraps. |
| D201 | 2026-12-15 | Your matches in Search stay your own, with TMDB's lines (amends D198), chosen by the developer after seeing a result grow. A show of yours that matches the query is always your own result – its stored poster, your label and a link to the edit page – never merged with TMDB's result, whose copy is left out. A show with TMDB's id fetches its details by its own id when it scrolls into view, as TMDB's results do, and the details endpoint now also returns the first air date and the genres, so it shows the same three lines; the year's and the genres' lines stay empty until the details come. A show added by hand keeps the short shape. Nothing more of TMDB's is stored. | Merged, your show had two shapes – alone while TMDB searched, at every key press, when it failed or when TMDB's first page didn't have it, and with TMDB's lines otherwise – so it grew and shrank as you typed and moved the list. Storing the first air date and the genres on the show would show them at once, but TMDB's terms forbid keeping its data for more than six months, so they would need a refresh; fetching them keeps nothing. Leaving TMDB's lines off your own shows was simpler, but the developer finds them worth having without opening the show page. Accepted: one more details call per match in view, cached for an hour, and a genres' or services' line that wraps to two lines makes the result grow once when the details come, as the services' line already does on TMDB's results. |
| D202 | 2026-12-15 | The message after adding, chosen by the developer from three rounds of sketches (amends D100's). It floats where the error alert does, through `AlertFloating`, and looks the same on every size: on a phone above the bottom navigation, and as wide as its text, from 28rem up to the results' width and the same `--spacing-half` past them, centred – a fixed 28rem cut a title on a laptop where there was room for it, and a box only as wide as a short title stood alone in the middle of the page. On phones it floats `--spacing-half` from the window's sides, so its edges don't line up with the cards' under it; the error alert keeps the gutters, as it lies flat on the page's background, without a shadow, and reads as part of the page. The show's title on one line, cut with "…" when long; "Added to Watching" (or "to Want to watch") muted under it; and "Set progress" at the right, a link styled `button button-secondary` with the background made transparent, to the edit page until the show page exists. No icon and no poster. Heard as one sentence, "Added Severance to Watching.", from a `role="status"` wrapper that is always in the page. On a raised surface, `--color-surface-raised`, `#2C2C33`, without a border, with the app's first shadow. One at a time with the error alert: a press removes both, a success shows the message and a failure the alert; a new add replaces the message. It goes after about 10 seconds, paused while hovered or focused and started again when left, with no close button; a new query doesn't remove it. | The result just pressed already shows the poster and the new label, so the message only has to confirm and offer the next step – a snackbar's usual shape, text and one action. Without the poster the title gets 214px instead of 174px on a 390px phone (measured in the sketch). A bar docked to the bottom navigation kept clear of the cards' edges, but on a laptop it ran the width of the window, heavy for one short line; one look everywhere was preferred. The first sketches wrapped the sentence awkwardly, had an icon that looked out of place and laid the box's edges on a card's, so the title got its own line, the icon went and the box left the gutter's line. A live region announces changes made after it is in the page, so the wrapper stays while its content comes and goes. Two messages in one place would cover each other. 10 seconds is the top of Material's 4 to 10 for such a message, as it has an action and on a touch screen nothing pauses it; the developer wondered after trying it whether it was long, and kept it (2026-12-16). With the pause it meets WCAG 2.2.1, and the result's title links to the show too, so the message is never the only way on. Three more rounds, after the developer saw it in the app: a `--color-border` border on the mockup's `--mock-raised` (`#232328`) was the brightest line on the screen, while a dark shadow hardly shows on a dark page, so a lighter surface lifts it instead; "Set progress" as text floated beside two lines; a quiet accent button's amber tint turned brown on grey; and the secondary button's own background, the page's, was harsh on the lighter surface. Contrast on the raised surface: text 12.6:1, muted 5.4:1; the button's border 2.9:1, enough as its text says it is a button. |
| D203 | 2026-12-16 | The first-visit tip's look, chosen by the developer from six sketches (amends D100's "quiet accent background and border"): a card, `--color-surface` with a `--color-divider` border and `--border-radius`, above the empty state, as wide as the results. Its icons look like the result's buttons – the plus in accent on the quiet accent with its border, the bookmark in a `--color-border` frame – with a hidden name each for screen readers. "Got it" is `button button-secondary` with the background made transparent, as on the message after adding (D202). While it shows, it is the empty state, and the empty state's own heading, text and button are gone: its heading is "Find a show", then "Search for a show, then:", the two lines, "Can't find it? Add it manually" – a link to the add page, as under the results – and "Got it". Only "Got it" hides it, not adding a show, so until then it shows at every visit to Search (both settled with the developer from a second sketch the same day). | The quiet accent over the page's near-black turned brown, as the developer had found on grey (D202), and read like a warning. As a card it belongs with the rest of the app, and its only colour is the plus it teaches. The raised surface is for what floats over the page, and the tip stands in it. A tip above the empty state said "search to add a show" twice, under two headings; as the empty state itself it says it once, and its link keeps adding by hand in sight before typing (D100). Hiding it after the first add was considered, as the buttons are known by then; but it holds all the empty state does, so it can stay until the user says so. The icons are not buttons; without a name a screen reader would hear "adds it to Watching" with nothing before it. |
| D204 | 2026-12-16 | The header's search field from 48rem (M3 step 5), settled with the developer from three sketches (amends D98's field that grows with focus, and DESIGN.md's header and Search page, and ends D195's stopgap). `SearchField` stands in the header as well as on the search page, and CSS hides one of them with `display: none` – the header's below 48rem, the page's from 48rem – as the header's links and the bottom navigation do, so there is one search landmark at each width. Phones are unchanged. In the header the field sits on the right, `--spacing-1` or `--spacing-2` left of the account icon (tried in the app), and is 2.5rem (40px) high – lower than `--touch-target`, an exception to D162 the developer chose from sketches of 48, 44, 40 and 36px after trying the 48px field. It is 30rem wide on every page, and narrower only where the window leaves less room; it doesn't grow with focus (first chosen, dropped the same day before it was committed). Typing on another page goes to `/search?q=…` after the pause, and at once on Enter, also from an empty field; the first of those navigations adds a history entry and the later ones replace it, so Back returns to the page you came from. The field shows the address, so it empties when you leave Search; a navigation the field didn't start drops a query still waiting, and the field navigates only when the address doesn't already hold its text. After a navigation to Search, `App` focuses the field that is shown, found with `checkVisibility()`, and so does the tip's "Got it". "Add show" leaves the header. `/` as a shortcut waits. | On a big screen the field is where it is used, and without "Add show" it is the header's one action. A field 240px wide is easy to hit at 40px, by a finger on a tablet too, and WCAG 2.5.8 asks for 24px; at 48px its box looked tall beside the links, whose boxes don't show, and its focus ring was 3px from the header's edges – 8px at 40, with the header still 64px. Growing gave little: at 1280px the header has room for a wide field on every page, and at 768px the field could only grow from 240 to 283px; and it moved at every focus, and every time you left Search, where it shrank back, which drew the eye for nothing. The focus ring already shows focus. One component in two places keeps the field as it is (D179) and follows the navigation's pattern, and `display: none` hides the other from screen readers too. In the header the field lives across pages and is never destroyed: `takeUntilDestroyed` no longer drops a waiting query, which would bring you back to Search 300 ms after you left, and `distinctUntilChanged` would remember the query from an earlier visit and ignore it typed again. Replacing the first history entry would drop the page you came from. `main input[type="search"]` finds the hidden field on a wide screen. |
| D205 | 2026-12-17 | A demo account per visitor (supersedes D165), settled with the developer on 2026-12-17: first the choice between a shared demo behind a button, a guest mode on localStorage and this, then a round of questions. The login page gets a button, "Try it without an account", and no text about the app: the CV and the README say what it is. The API makes a new user for that visitor alone, with the demo shows, logs them in, and deletes the account 7 days after it was made – a fixed date, not counted from the last use. The CV gets the link only, no password. A demo user is marked by `DemoExpiresAt` on `User`, null for real users, and has an address that can't exist (`demo-<guid>@demo.invalid`, as Identity requires a unique email) and no password. Its 15 shows come from a fixed list in code with TMDB's ids and image paths, at least one per status (the list is in E3). Its cookie ends with the account: `ExpiresUtc` at `DemoExpiresAt` and `AllowRefresh = false`, so sliding expiration can't stretch it. An hourly cleanup deletes demo users past their time, their shows with them; logging out only ends the cookie, as for every user. The app says it is a demo in two places: a card at the top of Watching, like Search's tip (D203), saying the demo is the visitor's own and when it is deleted, closed with "Got it" and remembered in `localStorage` for that demo account; and the account page, which shows "Demo account" and the date in the email's place. No label in the header. Guarded from the start: a rate limit per client IP on the demo endpoint, read from Fly's `Fly-Client-IP`; a ceiling on live demo accounts; for every user a title of at most 200 characters and at most 1000 shows; and a per-user limit on the TMDB endpoints. How many try it: the demo accounts in the database are the visitors of the last 7 days, counted with a query in Neon, and a log line says when one is made, without the IP. As since B4 (D106), Claude hands over the backend code. TMDB's credit must be in the app before others use it, so About (D138) comes before the demo. No Playwright test: the developer doesn't expect to need one. `demo@example.com` stays as a second test user in production; its password is never printed, so it is kept like any other. | Typing a password of 15 characters off a CV is more than a reader who wants a quick look will do. A shared demo behind one button is open to anyone who finds the address, so D165's "only CV readers, so mess is unlikely" no longer holds: one visitor's deletions or a rude title would be seen by the next, perhaps the reader the CV was sent to. A guest mode on localStorage was rejected: Search goes through the API with the TMDB token, so the API must open to visitors anyway; the episode rules, the validation and the ids live on the server and would be written again in TypeScript – the second data layer C1 removed (D77, D109); and the visitor would try another app than the one built, without the login, API and database that make it worth showing. Every endpoint already filters on the logged-in user (D104–D106) and deleting a user deletes their shows, so a demo needs nothing new beyond its creation and cleanup. 7 days rather than 24 hours: a reader who comes back the next day and finds their changes gone gets a poor impression. A fixed date can be shown and never moves, and the cookie's end is set once. A list in code is versioned and tested, where a template user in production would hide the demo's content in the database; a poster path TMDB drops shows the initials (D199). Without the cookie ending with the account, a deleted demo's cookie would work until Identity's next check, up to 30 minutes, and a save would fail on the missing user. A card the visitor closes, as the tip is, rather than a message that goes by itself: what it says has to be read, and it sits in the page, not over it. A header label says "demo" but not that changes are safe or when it ends, and takes room on every page in a narrow header. The account page has to say something anyway: a demo's address is made up. The limits apply to everyone: no real title nears 200 characters and no real list 1000 shows – a Netflix import (FUTURE) included – while both stop a script, and one rule needs no check of who is a demo. Anyone with the address can now make an account and search TMDB with the developer's token, and TMDB revoking it would stop Search for everyone. The app sees Fly's proxy as the remote address, so the client's IP comes from Fly's header. Counting what is already there needs no code, and the accounts hold nothing about the person. |
| D206 | 2026-12-17 | TMDB's credit in About uses the sentence from TMDB's API terms (§3, updated 2023-10-20): "This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB." – not the FAQ's shorter "This product uses the TMDB API but is not endorsed or certified by TMDB.", which DESIGN.md had. Recommended by Claude after reading TMDB's pages; chosen by the developer, with "website" of the terms' website, program, service, application and product. The logo is TMDB's Alt short ("TMDB" and its bar, `public/tmdb-logo.svg`), chosen by the developer from Claude's recommendation after the five were tried on `--color-background`. | The terms are the licence and the FAQ a summary of them, and neither says which wording wins. The terms' sentence says all the FAQ's does, so it meets both. All five logos are in TMDB's light gradient and read on the dark background, so the shape decided: Alt short is low and wide, so it reads at the height of the credit's text and stays less prominent than the header's logo, as the terms ask, and it says "TMDB" as the sentence does. The stacked ones need about twice that height to read, and the long ones take most of a phone's width. |
| D207 | 2026-12-17 | A demo's cookie is never renewed, not even by Identity's security stamp check (amends how D205 ends the cookie, not that it ends with the account). Found by Claude while building E3 step 1 in a copy, with a clock the test moves: once a cookie is more than 30 minutes old, Identity checks the user, and when the user is still there it has the cookie handler write a new cookie, as long as the first one was from the start – 7 more days – whatever `AllowRefresh` says; a demo used after 31 minutes still logged in after 7 days and 31 minutes. `ConfigureApplicationCookie` keeps Identity's `OnValidatePrincipal`, calls it first, and then sets `ShouldRenew = false` for a cookie with `AllowRefresh = false`. Such a cookie keeps its first issue time, so after 30 minutes the check runs at every request. `DemoTests` uses the demo at day 4 and expects a `401` after day 7. | `AllowRefresh = false` only stops sliding expiration; the renewal after the check takes another path in the cookie handler. Without the fix a demo in use would outlive `DemoExpiresAt`, and after the cleanup a save would fail on the missing user – what D205 set the cookie's end to avoid. Turning the check off would lose what it is for: logging out other devices after a password change. One user lookup per request, for demo users only, costs nothing at this size, and a deleted demo is turned away at its next request. |
| D208 | 2026-12-18 | The guards' numbers (E3 step 3), chosen by the developer from Claude's recommendations: 5 demos an hour per client address (fixed window, by Fly's `Fly-Client-IP`); at most 100 live demos, then `503`; 300 calls to TMDB a minute per user (fixed window, search and details together); a `409` when a user with 1000 shows adds one more; and a title of at most 200 characters in the API and the form. The TMDB limit was 120 first and raised after the developer asked what a search costs: measured in the in-app browser against the local app, a search typed and scrolled to the end is 14–21 calls and one read at the top about 6–15, as each pause in typing is a search and each result that comes into view fetches its details. | A visitor makes one or two demos, and a few readers may share an office's address; a script gets 5 an hour from each. 100 live demos are far more than a CV brings in 7 days and cost a few KB each – tens of MB if a script filled every one to 1000 shows, against Neon's free 0.5 GB – so a lower ceiling saves nothing, while it would turn away real readers in a busy week and be easier to fill on purpose (100 take 20 addresses or 20 hours). TMDB allows the app about 50 calls a second; 300 a minute is 5 a second, a tenth of it for one account, and 20–50 different titles a minute – no one reading the results gets near it, where 120 could stop someone searching quickly. Many demos at full speed would pass TMDB's limit whatever the number; the limit per address and the ceiling are what bound that. The 1000 shows' request is valid but the list is full, so a conflict rather than a validation error; the editor shows its usual error either way. Fly's docs don't say whether the proxy replaces a `Fly-Client-IP` the client sends; if it doesn't, the limit per address can be dodged, and the ceiling still holds. Checked in production on 2026-12-18 (step 5): six calls under made-up addresses counted as one – Fly replaces it. |
| D209 | 2026-12-18 | The demo's look and words (E3 step 4), chosen by the developer from sketches Claude drew with the app's real CSS and, for the card, into the running app as a demo user. Login page: "Try it without an account" as a secondary button under the form, after an "or" between two lines in `--color-divider`, with each error alert under its own button (DESIGN.md's error alert), not all at the bottom. Watching: a card like Search's tip (D203) – `--color-surface`, a `--color-divider` border, "Got it" on the card's colour – with "You're using a demo account", "Feel free to look around and try things out. Nobody else can see your changes." and "The account will be deleted automatically on Thursday 24 December at 16:35." muted, the date as `EEEE d MMMM 'at' HH:mm` in the visitor's time zone. No warning colour. On Watching only; the account page always has the date. The card sits in the list's grid (`card-grid` on its host) and spans two columns from `$breakpoint-wide`, full width below, left-aligned. Every `p` in the app has `text-wrap: pretty` (`_base.scss`), first set on the card and then moved there when the account page's date broke the same way. No dashes in the card's text. | The button is a second way in, so the login form stays the page's main action for the developer, while a reader sees it at once. An alert below the other button reads as that button's. "This demo is yours" said too little; the developer found the first texts unnatural and the dashes AI-like, and the list of what one can do made each version clumsier, so the card says only where you are, that it's safe, and when it ends – the app shows the rest. The weekday and the month in words can't be misread by a reader from any country, and the time is when the cookie ends. A warning style would say something is wrong to a reader invited to explore, and the quiet accent read as a warning on D203's tip. Full width gave long lines on a wide screen; the narrow column ended just short of the second card, and edges that almost line up look like a mistake, so the card spans two columns and its edge follows the second card at every width; at 1.5 it would end in the middle of one. `balance` halved the lines in the wider card and left half of it empty; `pretty` keeps whole lines and only keeps one word from being alone. Below 48rem the grid may have one column, where a span of two would add another. |
| D210 | 2026-12-21 | The README has no screenshots and no section on how the app was made (amends E3 step 5), decided by the developer after Claude's first draft with two screenshots – Watching on a phone, Search on a wide screen – and a section on the working agreement. Its first lines say in plain words what the app is and how to try it. A grid of 4–6 screenshots may come later; GitHub has no CSS grid, but a table of images works. | Two pictures picked at random add little when a reader can press the link and try the app themselves; a grid of several would show more. The section on how it was made is left out at the developer's wish. |
| D211 | 2026-12-21 | TMDB's answers are cached in the API (M3 step 6), agreed with the developer after Claude's estimate of the calls: `HybridCache` in the API's memory keeps a show's details by its TMDB id for 6 hours, shared by every user, and fetches a show it lacks once however many ask at the same time; a failure is never kept. The `HttpClient` waits and tries again on TMDB's `429` (its `Retry-After`) and keeps under TMDB's limit (`Microsoft.Extensions.Http.Resilience`). The search isn't cached for now; whether a `404` is kept is decided while building it. The browser's hour (`Cache-Control`) stays. A step of its own, before the card fetches its services. | Without it TMDB's calls grow with users times views: each page that opens sends 10–20 at once. Claude's rough estimate – about 40 calls a user a day, a fifth of them in the busiest hour – put 1,000 users at about 2 a second, with peaks near TMDB's limit (about 40–50 a second, §8), and 10,000 well over it. With the cache they grow with the number of different shows: about 0.3 a second for 1,000 users and 2–3 for 10,000, mostly searches. The demos share the same shows, and Search, which already depends on TMDB, gains as much as the cards. 6 hours keeps the services, the next episode and the counts fresh enough (a passed next-episode date is hidden, D214), far inside TMDB's six months (§8); a show takes about 1–2 KB, 10–20 MB for 10,000 on the 512 MB machine, and a deploy empties it. A search seldom repeats as typed, so caching it would save little. Neon's free compute, not TMDB, is the first limit with many users (LATER, More users). |
| D212 | 2026-12-21 | "Where I watch it" goes (supersedes D37), chosen by the developer from sketches of the app without it: the `service` field leaves the card, the add and edit pages, Your show, the API and the database – a migration drops the column and its values. The card's meta line shows the show's streaming services in Norway from TMDB instead (amends D115 and D189): fetched with the show's details through the API when the card comes into view (`@defer (on viewport)`), as a search result does; the date first, muted, then the services in the text colour, with Search's text ("NRK TV (free), Netflix") and cut at the end; "Not streaming in Norway", muted, when there are none; the date alone for a manual show and when the fetch fails. Watching and Library credit JustWatch under the list with Search's sentence (amends D173). Rejected: keeping the field for manual shows only. | Adding from Search never set the field, so since 2026-12-17 most new cards showed the date alone; TMDB's list is fresh where a hand-set one goes stale when a show moves; and the field cost a list of ten ids in both C# and TypeScript, its half of `AngularListsTests`, a column and a second "where" on the show page. What only the field could say – a show watched outside Norway's services, a manual show, which of several services is yours – is an edge, and "My subscriptions" (LATER) gives the last back for every show. Kept for manual shows only, all of that would stay for an edge of an edge, and the card would have two sources for one line. The date comes first so nothing moves when the services arrive. "Not streaming in Norway" tells such a show from a manual one and from a failed fetch. The card now calls the API once per show, which D211's cache makes cheap for TMDB; the limit of 300 a minute per user (D208) is far above a page of cards. |
| D213 | 2026-12-21 | Shows typed in by hand stay: "Add manually" and the add page are as they are (D100), less "Where I watch it" (D212). "Find on TMDB" moves from M3 to LATER; the developer's shows from M1 and M2 are added again from Search instead. A manual show's page says "Added manually, not linked to TMDB" with no link, and its next episode stays episode + 1 in the same season. | The developer hasn't needed to add a show by hand since Search came, but others may: TMDB lacks some small Norwegian productions, web series and brand-new shows, and while TMDB is down the add page is the only way in – "can't find it and can't add it" is a dead end (D100). Keeping it costs nothing, as it is built; linking a show to TMDB is a feature of its own, worth building only if manual shows turn out common. |
| D214 | 2026-12-21 | **Amended by D220–D223: the next episode reads "Next episode (S02 E09) airs Sun 27 Dec", the services are a list, not chips, and Your show's name, form and "Start watching" are settled.** **Amended by D225: the score is hidden under 50 votes.** The show page's content, second round, chosen by the developer from sketches with the app's real CSS (amends D101 and DESIGN.md). The facts: the years and the seasons; the original title when it differs from the English one; "Miniseries" from TMDB's type; the next episode with its date ("S03 E05  airs Fri 9 Jan", hidden once the date has passed); the genres; and TMDB's score as D189 has it – "TMDB 8.4" with its votes, small, among the facts, hidden under 25 votes. About ends with a link to the show on TMDB ("More on TMDB"); Seasons leaves out season 0. What is left to watch, from the seasons and counting aired episodes only: "3 left in season 2  7 in all", and "You're caught up" with the next episode when every aired one is watched. Where to watch is named "Streaming in Norway". Left out: the episode length, often missing in TMDB, and the age rating, rarely set for Norway. Open for the next round of sketches: Your show's name ("In your list" was sketched; "Your show" says little), its form – everything visible at once, nothing folded behind "Edit" – and a "Start watching" button for Want to watch, which the developer leans towards but not in the sketched look. | Everything comes in the call the details endpoint already makes, so no new calls. The next episode and what is left answer "where did I stop" (§1) and say whether there is more; counting aired episodes only keeps "7 in all" true while a season runs. The original title is how a Norwegian or Korean show is often heard of. The heading says which country the data is for, which a friend can't guess, and matches Search's "Not streaming in Norway". A percentage, as on TMDB's site, reads as Rotten Tomatoes' share of good reviews; 8.4 out of 10 is the scale people know from IMDb, and the name and the votes say whose it is. On 2026-12-22, in step 10a, the developer weighed TMDB's other types too – Documentary, Reality, News and Talk Show – and kept "Miniseries" alone: in 25 shows Claude read on TMDB's site, a Documentary or Reality show had the genre of the same name every time (Tiger King would say "Documentary" twice), a Talk Show or News show mostly, and Last Week Tonight is typed News; only Miniseries, a form rather than a kind, says what the genres don't. |
| D215 | 2026-12-21 | The cache as built (M3 step 6; amends D211's memory estimate): `HybridCache` from `Microsoft.Extensions.Caching.Hybrid`, in memory only, with `Expiration` of 6 hours as the default entry options – which sets the memory's lifetime too; without it, 5 minutes. The details endpoint keeps the mapped `TmdbShowDetailsModel` under `tmdb-show-{tmdbId}` through `GetOrCreateAsync`, whose factory gets its own cancellation token. A `404` is kept for the 6 hours as `null`, the developer's choice. The model is `sealed` with `[ImmutableObject(true)]`, and its lists are `IReadOnlyList`s. `AddMemoryCache` caps the cache at 10 MB, counted by `HybridCache` as each answer's size in JSON, the developer's choice. Both packages at 10.11.1, not 11.x. | Measured by Claude in a test program. `HybridCache` keeps a `null` from the factory – one call for two asks – and never an exception. It counts a show as about 340 bytes of JSON, but a type it can't share it holds in a pooled buffer: about 17 KB a show, 165 MB for 20,000, against about 1.3 KB when it keeps the object itself. It trusts the attribute only on a sealed type (checked), and `IReadOnlyList` keeps code from changing a list every user shares. Keeping the `404` needs no code, and an id TMDB lacks doesn't appear within hours, as the app takes its ids from TMDB's own search; not keeping it would need an exception for "not found". Without a cap, a script with a few demo accounts (300 calls a minute each) could go through all of TMDB's ids in a couple of hours and fill the 512 MB machine; 10 MB is about 30,000 shows today and about 40 MB in memory, and when it is full the least recently used are dropped and TMDB is asked as before. With the factory's own token, when several wait for one show and the first leaves, the others still get it (checked). 11.x pulls .NET 11's `Microsoft.Extensions.*` into a .NET 10 app. |
| D216 | 2026-12-21 | TMDB's `HttpClient` as built (M3 step 6, D211): `AddResilienceHandler("tmdb", …)` from `Microsoft.Extensions.Http.Resilience`, not `AddStandardResilienceHandler()`. Outermost a retry on `429` only – `MaxRetryAttempts = 3` and `ShouldRetryAfterHeader = true`, the defaults written out after the developer asked where the comment's numbers came from – then a `FixedWindowRateLimiter` of 40 calls a second for the whole app, with a queue of 400. `HttpClient.Timeout` stays at 10 seconds and covers it all. Polly's log lines at `Warning`. | Checked in a test program: a `429` with `Retry-After: 1` is tried again after a second, one without after about 2 seconds, and a `500` not at all; after three tries a `429` passes through, a `500` from the API. A `Retry-After: 30` ends at 10 seconds, as `HttpClient.Timeout` wraps the handler. 100 calls at once took 1.2 seconds through the limiter, which is built once for the app. The standard handler brings a 10-second try and a 30-second total of its own, which would fight `HttpClient.Timeout`. A `500` isn't tried again: a TMDB under strain gets no more calls, and the page's "Try again" shows at once. The retry outside the limiter makes every try wait for its turn. 40 is the low end of TMDB's 40–50 a second; a fixed window, as in D208, can let up to 80 through around a window's edge, and the retry covers a `429` then. At 40 a second the 400th in line waits the whole 10 seconds, so a longer line would only time out. Polly logs every call at `Information`; at `Warning` only a retry or a failure is logged, without the address or the query (checked). |
| D217 | 2026-12-21 | **The date's place on the show page settled by D221: "Updated 16 Dec" at the bottom of Your show.** The card's meta line (M3 step 7; amends D212 and DESIGN.md), chosen by the developer after seeing piece 1: no date on the card – the streaming services have the line to themselves, and where the date goes on the show page ("Last watched 16 Dec") is settled in step 10's sketches. One line, cut at the end with an ellipsis, not two. The API leaves out a service bought inside Amazon Prime Video ("Apple TV Amazon Channel", "Sky Showtime Amazon Channel") when the service itself is listed, comparing names without spaces or case, and keeps one that stands alone ("MGM Plus Amazon Channel"). | Measured by Claude in the in-app browser with Norway's services for 52 popular shows, at the card's real widths and font: as built in piece 1, 15 lines were cut at 375px, 13 at 412px and 21 on the desktop's four columns; without the duplicates 10, 6 and 18; without the date as well 5, 4 and 7; and with two lines 3 everywhere – the lists of 5–7 services, which two lines don't hold either – while every card would grow by a line to stay as tall as the others (D149). Severance's "Apple TV, Apple TV Amazon Channel" read as Apple TV twice. An Amazon Channel has the same shows as its service, billed through Amazon; JustWatch, TMDB's source, counts it as a service of its own. One alone is the only way to the shows in Norway, so leaving every channel out would say "Not streaming in Norway" of a show on MGM+. The list's order on Watching already says which show was touched last. The fix is in the API, so Search loses the duplicates too. |
| D218 | 2026-12-22 | **Amended by D226: what is left counts the whole season you're on, aired or not; you're caught up once the aired episodes are watched.** TMDB's episode counts include episodes not yet aired (M3 step 9, from the developer's real calls). So the aired episodes of a season come from `last_episode_to_air`: all of a season before it, up to its episode in its own season, none after it. A season's `episode_count` stays its length, for the season rollover in step 11 – after E10 of a ten-episode season comes the next season's E01 – and "3 left in season 2  7 in all" (D214) counts aired episodes only. Season 0, the specials, is left out everywhere. | Dexter: Resurrection (259909) on 2026-12-22: season 2 has `episode_count` 10, `last_episode_to_air` is S02 E08 on 2026-12-20 and `next_episode_to_air` S02 E09 on 2026-12-27, and `number_of_episodes` is 20 – both seasons' ten. Game of Thrones (1399): `episode_count` 272 for "Specials", season 0, while `number_of_episodes` is 73, seasons 1–8 only; `next_episode_to_air` is `null` for an ended show, and `type` is "Scripted" ("Miniseries" is another value). Counting `episode_count` as aired would say two episodes are left that can't be watched yet. The details are cached for 6 hours (D211), so `last_episode_to_air` can lag an episode that aired a few hours ago; a `next_episode_to_air` whose date has passed can count as aired, as D214 already hides its date then. |
| D219 | 2026-12-22 | **Amended by D226: the episodes left in the season are counted aired or not.** **Its words amended by D221 and D223: "3 episodes left in season 2", and the next episode as "Next episode (S02 E09) airs Sun 27 Dec".** What is left to watch on the show page (amends D214 and D218), agreed with the developer: Your show counts the aired episodes left in the season you're on – the season of the next episode to watch, so after S01 E10 of ten it is season 2 ("10 left in season 2"), and season 1 before you start – and no longer how many are left in all. When every aired episode is watched: "You're caught up", with the next episode and its date when TMDB has one ("S02 E09 airs Sat 27 Dec"), else alone. The next episode and its date stay among the show's facts (D214). | The developer doubted "in all", as a show may have a season planned but not made. Under D218 such a season counts no aired episodes, so that alone wouldn't make it wrong, but "in all" is seldom needed: for a show on air it is usually the season's number, and when you are seasons behind, the Seasons list ("You're at E07 of 10") shows what is left season by season. One number less is a shorter line and less to go wrong on TMDB's messier long-running shows. The season of the next episode to watch is the one you open next; the season you last watched would say "0 left" after its last episode. Step 9's data is unchanged: the seasons with their lengths, and the last and next episode to air. |
| D220 | 2026-12-22 | The show page's images and layout (M3 step 10; amends D101, D214 and DESIGN.md), chosen by the developer from four rounds of sketches with the app's real CSS and TMDB's images, the layout on the phone the developer's own: below 48rem there is no backdrop – the title alone on its line, the full width, and under it the poster with the years and the seasons ("2025–  2 seasons") and the facts beside it. From 48rem TMDB's backdrop runs across the top, fading into the background, with the poster over its lower edge and the title below it where it has faded out. Two columns from 48rem – the phone's order on the left, Your show and Streaming in Norway on the right – and three from 64rem: the poster, the info, and the right column, which stays in view (`position: sticky`). 64rem is a new breakpoint in `_sizes.scss`. | A poster and a backdrop from the same photo shoot looked doubled (Dexter: Resurrection). TMDB sends the backdrop its users voted most popular, which for most shows is a scene (Breaking Bad, Severance, Shōgun and The Last of Us in the sketch), so it stays where there is room for it. On a 390px phone the backdrop put Your show 464px down, with its footer and Streaming in Norway under the first screen; without it Your show starts 305px down and fits whole, and the phone saves the backdrop's ~85 KB (D115). On its own line the title gets 358px instead of 246px beside the poster, and the years beside the poster fill its height, so no space is left above a title or beside a poster with few facts. At 768px three columns left the info about 190px, four or five words a line in About. Rejected: the backdrop alone on phones (the poster is what people know from the card and Search), the poster blurred behind the title (at the darkening 4.5:1 needs, little of it showed), and the title beside the poster, at its bottom (space above it) or at its top (246px). |
| D221 | 2026-12-22 | Your show's form (M3 step 10; amends D101, D102, D214, D217 and DESIGN.md), chosen by the developer from sketches: everything visible at once, nothing behind "Edit". No visible heading – the surface sets the part apart, and screen readers get a visually hidden `<h2>` "In your list". A row per field, the label at the left and the control at the right, the controls in one column of the same width: Status, then the group "Last watched episode", its legend 16px (`--spacing-1`) above Season and Episode, which are secondary labels 8px apart. A manual show's title is an ordinary field across the width, first. No "(optional)" (D224). 24px (`--spacing-1` + `--spacing-half`, as the dialog) around and between the groups. Under the fields "3 episodes left in season 2" ("1 episode"), or "You're caught up" with the next episode (D219, D223). At the bottom, under a line, "Updated 16 Dec" (`updatedAt`, `d MMM`, as the card had it) at the left, where "Saving…" and "Saved" take its place while a change saves (D102), and "Delete show" at the right. | The labels above the fields (the edit page's form) and at the left were both liked; at the left the controls line up in one column, and the part is as tall (380 against 383px). With the status in the heading's row it was 70px lower, but the select had no visible label (WCAG 3.3.2). With 8px under the legend and 8px between rows, the group looked cramped. The part's fields say whose it is, and its names said little: "Your show" (the whole page is the show), "Your progress" (none for Want to watch), "Tracking" (jargon). "(optional)" belongs to a form that is submitted; here nothing is, and empty means Not started. "3 left" didn't say what of. "Updated", not "Last watched": `updatedAt` changes with the status too, and "Last watched" would need a `lastWatchedAt` and a migration. The date and the saving status are both about what is saved, so they share one line, secondary, at the bottom; the line is a polite live region, so the date isn't read out when the page opens. Rejected for the date: under the heading, and under the line of what is left. |
| D222 | 2026-12-22 | "Start watching" (M3 step 10; amends D214 and DESIGN.md), chosen by the developer from sketches: a Want to watch show without an episode has a filled primary button, "Start watching" with the `tv` icon, in place of Season and Episode – the page's only filled button. It sets Watching without an episode (Not started) and saves at once; the fields come, empty, and focus moves to Status, which now says "Watching". What is left counts season 1 ("10 episodes left in season 1"). | A new user sees what to do with a show they want to watch. The fields mean nothing before the show is started (D160). After the press the button is gone, so focus must move, and Status confirms the change without a message of its own. Rejected: the card's pill ("− Not started +", + marks S01 E01 as on Library's card), the same everywhere but with nothing saying "start" in words; an outlined button, which looked less like the page's main action; and the second round's accent tint. |
| D223 | 2026-12-22 | **Amended by D229: the next episode says where its date is true, "airs Sun 27 Dec in the US".** The show page's texts (M3 step 10; amends D173, D214, D219 and DESIGN.md), chosen by the developer from sketches. The next episode, the developer's wording: "Next episode (S02 E09) airs Sun 27 Dec" – "Next episode (S02 E09)" in the text colour, the date muted, "season 2, episode 9" for screen readers – among the facts and after "You're caught up". Streaming in Norway as text, not chips: a list, one service per line, with "Free" or "With ads" muted after the name and nothing after a subscription; "Included with a subscription" goes, and the credit is Search's sentence (`JustWatchCredit`). When no service has the show the heading is visually hidden, and one sentence stands in its place: "Not available to stream in Norway right now.", with the credit. The card and Search keep "Not streaming in Norway". | "S02 E09 airs Sun 27 Dec" didn't say what S02 E09 was. Pills are the app's statuses and things to press (Library's tabs), so services in pills read as buttons. "Included with a subscription" set TMDB's flatrate apart from rent and buy, which the app never shows. A line per service keeps the lists of 5–7 that some shows have readable, where one line becomes a paragraph; "Subscription" after each name repeats the usual case. Under the heading "Streaming in Norway", "Not streaming in Norway" says it twice, while one sentence needs no heading; on the card and in Search there is none. Rejected for none: "No streaming service has it right now.", "None right now.", "Not available on any service right now." and "You can't stream it here right now." |
| D224 | 2026-12-22 | No field in the app says "(optional)" (amends D46 and DESIGN.md's form field rule), asked for by the developer after D221: not Your show's "Last watched episode" and not the add page's. `FormFieldWrapper`'s `optional` input, unused since "Where I watch it" left (D212), goes with it. | Since D212 "Last watched episode" is the only optional field. Empty means Not started on both pages, and filling in only one of the two gets an error that says "Enter the episode too, or leave both empty." (D44), so the add page tells a user at the one moment it matters; Status always has a value. One rule for both forms, and one input less. Accepted: someone new on the add page may wonder whether the episode must be filled in. |
| D225 | 2026-12-22 | TMDB's score is hidden under 50 votes, not 25, and a next episode without a date is shown without "airs …": "Next episode (S02 E09)" alone (M3 step 10b; amends D214, D223 and DESIGN.md), the developer's choices. The votes have a space between thousands, as in Norway: "2 345 votes", a no-break space. | With few votes the average moves with each one, so 50 asks a little more before the page shows a number as TMDB's verdict. TMDB knowing the next episode says the show goes on, even before its date is set; only a date that has passed hides it, as the details are cached for 6 hours (D211). The UI is English (D13), but its readers are Norwegian, who read "2,345" as a decimal; a space is read the same in both, and the score keeps its point, as "8,4" would be Norwegian in an English sentence. |
| D226 | 2026-12-22 | What is left counts the whole season you're on, aired or not (M3 step 10b; amends D218, D219, D221 and DESIGN.md), the developer's choice after reading `toEpisodesLeft`: at S02 E05 of a ten-episode season with eight aired, "5 episodes left in season 2". "You're caught up", with the next episode, still comes once every aired episode is watched, even with more to come in the season. A season's `episodeCount` that is lower than its last aired episode gives way to it. | "3 episodes left in season 2" for the aired ones only read as the season ending after three, which the developer found misleading. Counting the whole season for caught up too would say "2 episodes left" when none can be watched, and after a season's last episode "8 episodes left in season 3" for a season not aired yet, so caught up keeps to the aired ones (D218). Accepted: "5 left" when only 3 can be watched today, and the line goes from "3 episodes left" to caught up between E07 and E08; the next episode's date under caught up says more is coming. A gap in TMDB's episode numbers can put the last aired episode past its season's count, and "0" or "-1 episodes left" while not caught up would look broken – a guard Claude added, not seen in real data. Rejected: both numbers ("3 episodes left in season 2, 2 more to come"), longer while a season airs, and keeping the aired ones only (D219). |
| D227 | 2026-12-22 | A TMDB address for a show in your list sends on to the show's own address without `replaceUrl` (M3 step 10c; amends D101 and DESIGN.md, which said "with `replaceUrl`"): `tmdbShowGuard` returns a plain `UrlTree`, and Angular's router replaces the TMDB address itself where it is in the history. An id that isn't a whole number from 1 gets the not-found page, and a list that failed to load sends to Home with the address kept, as for the show's own address (D53, D110). Adding from the page (step 10f) still navigates with `replaceUrl`, as the TMDB address is then the current entry. | Read in Angular's router: a guard's redirect gets `replaceUrl` when the navigation it ends had it – the app's first navigation always has – or came from Back or Forward, and the redirect's own options win. So a bookmark or a reload replaces the TMDB address, as does Back to it, and after an in-app link the TMDB address never entered the history, as the address bar changes only at the end. A `replaceUrl` in the guard would replace the page the link came from, and Back would skip it; the guard's spec checks Back. Tried in the in-app browser: `/shows/tmdb/125988` opened directly became `/shows/105`, and Back went to the page before. Home on a failed list, not the TMDB page: the show may be in your list, and adding it again would make a second one. |
| D228 | 2026-12-22 | What the show page shows while TMDB answers and when it fails (M3 step 10d), chosen by the developer. A show in your list shows what it has at once – its title, its stored poster and Your show – with TMDB's parts as placeholders in `--color-placeholder`, `aria-hidden`, and "Loading…" for screen readers; when TMDB fails, Watching's error (`ShowListEmpty`, `alert-circle`, "Couldn't load the show's details", "Check your connection and try again.", an outlined "Try again", `role="alert"`) stands in their place, and Your show keeps working. A TMDB show not in your list knows only its id: the `<h1>` is a grey bar as tall as the title's text, with "Loading…" visually hidden; a failure makes it "Couldn't load the show", with the sentence and "Try again" under it; a `404` makes it "Show not found", with the not-found page's sentence and "Search for a show". One `<h1>` element for every state, and "Try again" focuses it as the button goes. | Your show needs nothing from TMDB, so making it wait would hold up what the page is mostly opened for. App focuses the page's `<h1>` right after the navigation, before TMDB answers, so a heading that changed element with the state would take the focus with it (checked in `show-page.spec.ts`). The placeholders and the error are the ones Watching and Search already have. Rejected: the whole page waiting for TMDB, and "Loading…" as the heading's visible text, big text that flashes on a fast answer. |
| D229 | 2026-12-22 | The next episode's date says which country it is true for (M3 step 10d; amends D223 and DESIGN.md), chosen by the developer: "Next episode (S02 E09) airs Sun 27 Dec in the US". The country is the first network's, from TMDB's `networks[].origin_country`, in English short names ("the US", "the UK", "South Korea"). None when it is Norway, whose date it then is, or when TMDB gives the network none, as for Netflix, which releases everywhere at once. | The developer found IMDb giving Germany 25 Dec for an episode the app said aired 27 Dec. TMDB keeps one date per episode, the day it first airs on its network – Paramount+ with Showtime's Sundays for Dexter: Resurrection – and has no dates per country for TV; IMDb has one per country it knows of; neither knows Norway's, nor does any free source for Norway's services. Saying whose date it is keeps the line true. The network's country, not the show's: the date is the network's, and Squid Game, Korean on Netflix, would have said "in South Korea" of a worldwide release. The developer's real calls in TMDB's "Try It!" on 2026-12-22: Netflix's `origin_country` is `""`, Paramount+ with Showtime's `"US"`. Measured with Inter at 375 and 412px: the muted part already has a line of its own, and "in the US", "in South Korea" and "in the Netherlands" fit on it. Rejected: the date alone, which looks like Norway's; no date. |
| D230 | 2026-12-26 | "More on TMDB" opens TMDB's page for the show in a new tab (M3 step 10d), the developer's choice: `target="_blank"` with `rel="noopener"`, the new `external` icon after it, and "(opens in a new tab)" for screen readers. | TMDB's page is somewhere else to read more, and the show page should still be there to come back to. A new tab that opens without warning surprises people, screen readers especially, so the link says so in both ways. The icon follows DESIGN's icon rules (24×24 grid, stroke 2.2, `aria-hidden`). |
| D231 | 2026-12-26 | Your season's row in Seasons says "You've watched 5 of 10" (M3 step 10d; amends D214 and DESIGN.md, which had "You're at E07 of 10"), the developer's choice: the same words on screen and read out, in the accent. | The developer found "You're at E05 of 10" stiff and suggested "You're on episode 5 out of 10". `lastWatched` is the last episode watched, so "You're on episode 5" could read as watching it now, with 6 the next; "You've watched 5 of 10" says what the app knows. With words on screen, screen readers need no text of their own. Rejected: "You're on episode 5 of 10" and "Episode 5 of 10", which doesn't say whether 5 is watched. |
| D232 | 2026-12-26 | A season in Seasons opens to its episodes – each one's title and air date, perhaps its score – fetched from the API when it is opened, which caches TMDB's season as it does the details (M3 step 12, after step 11), the developer's wish. | A list of seasons without their episodes felt half done to the developer. TMDB's details call sends the seasons only; each season's episodes are a call of their own (`/3/tv/{id}/season/{n}`), so fetching them when a row is opened costs one call per season looked at, cached. A step of its own after step 11, so steps 10 and 11 reach production no later. Appending every season to the details call was not chosen: long shows would make each cached show many times larger. |
| D233 | 2026-12-26 | Streaming in Norway on the show page shows each service's logo before its name (M3 step 10e; amends D188's "no logos" and DESIGN.md for the show page), chosen by the developer from a trial in the real page at 375px: TMDB's `logo_path` from the same call, 24px (`--icon-size-big`) with rounded corners, decorative (`alt=""`), and a grey square where TMDB has none. The card and Search keep the services as text. | A logo is recognised before the name is read – Netflix's red N, Strim's yellow square – and the show page has a line per service with room for one, where the card and Search have one line for several. D188 had left logos as an idea for the show page. TMDB's logos are dark or plain squares, so they sat quietly on the dark page in the trial; at 32px they drew the eye more and made the list taller. The poster loader's smallest width, `w92`, is one of TMDB's logo widths too and covers a 24px logo at 2x, so logos need no loader of their own. |

## 7. Open questions

Not decided yet – don't treat these as settled. Decide them when the relevant milestone starts.

| Question                                             | Needed by | Current thinking                                                                                                                                                                                                            |
| ---------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How do other users get in and log in?                | Later     | When a concrete person wants in (D60). Getting in: an invitation link, or a list of allowed addresses. Logging in without the developer resetting passwords: password reset by email (an email service, and SPF/DKIM records in one.com's DNS), Google sign-in (`AddGoogle()`, an OAuth client in Google Cloud Console, allowed addresses), or passkeys (supported by Identity in .NET 10). Backups and JSON export are revisited at the same time (D61, D78). |
| IMDb rating source                                   | Later     | OMDb (simple, API key, daily limit) vs. IMDb datasets imported by a backend job.                                                                                                                                            |
| How "Up next" looks on Watching                      | M4        | Two sections, Ready to watch and Caught up (D99), sketched in the mockups. Open: whether the card shows the last or the next episode (D35), how "caught up" shows the next air date, and whether the plus stays hidden until the next episode is out. And what the next-episode endpoint does for a caught-up show – the latest aired episode watched, more to come: probably nothing, as for Finished (D34), so a device with an old list can't step past what is out. |

---

## 8. Reference notes

- **TMDB API** – <https://developer.themoviedb.org>. Checked 2026-12-02: free for non-commercial
  use (commercial means the main purpose is earning money); TMDB's logo and its sentence in an
  About or Credits part, and JustWatch's credit with watch providers. Checked again 2026-12-17
  (D206): the API terms (§3) ask for "This [website, program, service, application, product]
  uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.",
  the FAQ for the shorter "This product uses the TMDB API but is not endorsed or certified by
  TMDB."; the logo is one of five approved SVGs on
  <https://www.themoviedb.org/about/logos-attribution>, all in TMDB's green-to-blue gradient
  (`#90cea1` to `#00b3e5`, 10.6 and 7.9:1 on `--color-background`), never changed in colour, aspect
  ratio or direction, and less prominent than the app's own marks; no rule on size or clear
  space; a link, if any, goes to <https://www.themoviedb.org>. The rate limit is about 40 requests a second, with a
  `429` beyond it. The terms (§1.C, updated 2023-10-20) forbid caching TMDB's data for more than
  six months; whether stored ids and image paths count isn't said, and refreshing the paths when
  the show page fetches the details covers it. The API Read Access Token (a `Bearer` header) and
  the v3 key (`api_key` in the URL) give the same access. `/3/search/tv` gives 20 results a page
  with `id`, `name`, `original_name`, `first_air_date` (can be `""`), `origin_country`,
  `overview`, `poster_path`, `backdrop_path` and `vote_average` – no networks, seasons, end year
  or status, which come from `/3/tv/{id}`. That has `networks` (`name`, `logo_path`),
  `number_of_seasons` and `number_of_episodes` (the specials, season 0, not counted), `seasons`
  with `season_number` and `episode_count`, `last_air_date`, `status` and
  `next_episode_to_air`; `append_to_response` adds up to 20 sub-requests to the same call.
  Watch providers (`/3/tv/{id}/watch/providers`) come by country code, each with a TMDB `link`
  and the lists `flatrate`, `rent`, `buy`, `free` and `ads` (`provider_name`, `logo_path`,
  `display_priority`); JustWatch must be credited where they show, or TMDB revokes access.
  Images: `https://image.tmdb.org/t/p/{size}{path}`, no key; the sizes come from
  `/3/configuration`.
- **OMDb API** – <https://www.omdbapi.com>. Returns the IMDb rating by IMDb id (TMDB provides IMDb
  ids). Free key with a daily request limit.
- **IMDb non-commercial datasets** – <https://developer.imdb.com/non-commercial-datasets/>. Daily
  TSV files, including ratings; personal/non-commercial use only. IMDb has no free official API.
- **Netflix viewing history** – downloadable as CSV from the account's _Viewing activity_ page.
- **Phone storage caveat** – Safari may clear storage for websites not visited for a while; apps
  installed to the home screen are exempt. Matters only while the app runs on localStorage (M2 A),
  and the Pixel uses Chrome.
- **Hosting facts, checked 2026-11-10** (prices change – check again before relying on them):
  - Fly.io – <https://docs.fly.io/about/pricing>. No free allowance for new organizations, but a
    personal organization's bill under $5 a month is waived. shared-cpu-1x: $2.19 (256 MB) and
    $3.69 (512 MB) a month when running in the cheapest regions (`iad`, `ewr`); other regions
    multiply that – `fra` by 1.154, so $2.53 and about $4.26 (checked 2026-11-12, after Fly's
    2026 pricing update of 1 October: RAM beyond the preset $6 per GB a month; egress in
    Europe $0.02 per GB; <https://fly.io/pricing.md>). Shared IPv4 free, dedicated IPv4 $2;
    the first 10 single-hostname certificates free, then $0.10 a month each (still so
    2026-11-11); Managed Postgres from $38. Custom domains:
    <https://docs.fly.io/networking/custom-domain>. The proxy compresses responses itself:
    <https://fly.io/docs/reference/content-encoding/>.
  - Neon – <https://neon.com/pricing>. Free: 1 GB per project, 100 CU-hours a month, compute
    suspends after 5 idle minutes and resumes in "a few hundred milliseconds", a 6-hour history
    window; Frankfurt is `aws-eu-central-1`.
  - Railway – <https://railway.com/pricing>. Hobby $5 a month including $5 of usage, a hard usage
    limit from $10; the free plan has no custom domains and $1 of credit a month.
  - Supabase – free projects pause after a week of low activity and have no backups; Pro from $25
    a month (<https://supabase.com/docs/guides/platform/free-project-pausing>).
- **Angular docs** – <https://angular.dev>. Angular Material: <https://material.angular.dev>.
