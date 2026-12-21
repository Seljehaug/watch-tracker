# Watch Tracker

Watch Tracker is a web app for keeping track of the TV shows you watch: which episode you're on,
what you want to watch next, and where each show is available to stream in Norway.

When you hear about a new show, search for it to see whether it's already in your list and where
you can watch it.

**Try it at <https://watch.cseljehaug.no>.** Click "Try it without an account" and you get your
own demo account with 15 shows. Only you can see it, and it's deleted after 7 days.

## What it does

- **Watching** – the shows in progress, the one you updated last at the top. Click + when
  you've seen the next episode.
- **Library** – every show by status: Watching, Want to watch, Finished and Dropped.
- **Search** – TMDB's catalogue as you type, with years, seasons, genres and the streaming
  services in Norway. Shows already in your list come first, with their status.

## How it's built

- **Frontend:** Angular 22 – standalone components, signals, zoneless change detection, Signal
  Forms, `httpResource`, and `NgOptimizedImage` with a custom image loader for TMDB. No UI
  library: own components on native HTML elements, styled with SCSS and a small set of design
  tokens. Aims for WCAG AA, with angular-eslint's template accessibility rules in CI. Tests with
  Vitest.
- **Backend:** ASP.NET Core 10 minimal APIs, EF Core with PostgreSQL, and ASP.NET Core Identity
  with an `HttpOnly` cookie. The API calls TMDB, so the token never reaches the browser. Rate
  limits on the demo and TMDB endpoints, and a background job that deletes expired demo accounts
  every hour. Integration tests with xUnit and Testcontainers against a real Postgres.
- **Hosting:** one Docker image, where ASP.NET Core serves both the API and the Angular build, on
  Fly.io in Frankfurt, with the database on Neon. GitHub Actions lints, tests and builds every
  push; a deploy is a manual workflow that runs the same checks first.

## Run it locally

Requires Node.js 22.22+ or 24.15+, the .NET 10 SDK, Docker, and a TMDB API Read Access Token
(free with a [TMDB](https://www.themoviedb.org) account).

Start Postgres:

```bash
docker compose up -d
```

Give the API your TMDB token:

```bash
dotnet user-secrets set "Tmdb:ReadAccessToken" "<your token>" --project server/WatchTracker.Api
```

Start the API on <http://localhost:5080>. It migrates the database at start, and in Development
adds a dev user with some shows:

```bash
dotnet watch --project server/WatchTracker.Api
```

Start Angular:

```bash
npm install
npm start
```

Then open <http://localhost:4200>; `/api` is passed on to the API. Log in with the dev user in
`server/WatchTracker.Api/appsettings.Development.json`, or click "Try it without an account".

| Command                                   | What it does                                        |
| ----------------------------------------- | --------------------------------------------------- |
| `npm test`                                | Angular's unit and component tests (Vitest + jsdom) |
| `npm run lint`                            | ESLint, including template accessibility rules      |
| `npm run build`                           | Production build to `dist/`                         |
| `dotnet test`                             | The API's integration tests (needs Docker)          |
| `docker compose --profile app up --build` | The production image on <http://localhost:8091>     |

## Docs

- [PLAN.md](PLAN.md) – goal, roadmap and every decision with its reasons
- [docs/design/DESIGN.md](docs/design/DESIGN.md) – design tokens, accessibility rules and
  component notes, with mockups in [docs/design/mockups/](docs/design/mockups/)

Show data and images come from [TMDB](https://www.themoviedb.org). This application uses TMDB and
the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB. Streaming info is
provided by JustWatch.
