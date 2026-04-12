# Todo App

A full-stack todo application built with Rails and React using Inertia.js for a seamless single-page app experience without an API layer.

Organize todos into smart views (Inbox, Today, Upcoming, Overdue, Archive), group them by projects, tag them, and reorder with drag-and-drop.

## Stack

| Layer | Technology |
|---|---|
| Backend | Ruby 4.0.2, Rails 8.1 |
| Frontend | React 19, TypeScript 6, Inertia.js 3 |
| Styling | Tailwind CSS 4, shadcn/ui |
| Build | Vite 8 |
| Database | SQLite |
| Testing | Minitest (backend), Vitest + Testing Library (frontend) |
| Deployment | Kamal, Docker, Thruster |

## Prerequisites

- Ruby 4.0.2 (see `.ruby-version`)
- Node.js 24+
- Bundler
- SQLite

## Setup

```sh
bin/setup
```

This installs Ruby and Node dependencies, prepares the database, and starts the dev server.

To set up without starting the server:

```sh
bin/setup --skip-server
```

To reset the database during setup:

```sh
bin/setup --reset
```

## Development

Start the Rails server and Vite dev server together:

```sh
bin/dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

This uses [overmind](https://github.com/DarthSim/overmind), [hivemind](https://github.com/DarthSim/hivemind), or [foreman](https://github.com/ddollar/foreman) (whichever is available) to run the processes defined in `Procfile.dev`.

## Testing

Run all backend tests:

```sh
bin/rails test
```

Run frontend tests:

```sh
npm test
```

Run frontend tests once (CI):

```sh
npm run test:run
```

TypeScript type checking:

```sh
npm run check
```

## Linting

```sh
bundle exec rubocop
```

## Project Structure

```
app/
  controllers/     # Rails controllers rendering Inertia responses
  models/          # ActiveRecord models (Todo, Project, Tag)
  javascript/
    pages/         # Inertia page components (React)
    components/    # Shared React components (shadcn/ui)
    lib/           # Frontend utilities
    test/          # Vitest tests
config/
  routes.rb        # All routes (smart views, resources)
db/
  schema.rb        # SQLite schema
  migrate/         # Database migrations
test/              # Minitest tests
```

## Deployment

The app is configured for deployment with [Kamal](https://kamal-deploy.org). See `.kamal/` for configuration and `Dockerfile` for the production build.

```sh
kamal setup    # first deploy
kamal deploy   # subsequent deploys
```
