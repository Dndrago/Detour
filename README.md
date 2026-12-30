# Swerved

A free daily word game. Say something other people have said, just not what everyone said.
Most drivers never leave the city.

Players get a website made of plain files. A small server (a Cloudflare Worker with a D1 database) asks the
questions, keeps the clock, judges the answers, takes payments through Stripe and checks unlock codes.

## Change the name, the price or your details

Everything is in [`js/site.js`](js/site.js). Real payments stay switched off until the seller's name, address and
contact email are filled in there. That file is public, so secret keys never go in it.

## Run it on your computer

```
npm install
cp .dev.vars.example .dev.vars
npm run db:local
npm run dev
```

Then open http://localhost:4700. `npm test` runs the tests. To try buying without Stripe, remove the `#` before
`STRIPE_API_BASE` in `.dev.vars`, set the webhook secret there to `whsec_e2e`, and run
`node tests/e2e/fake-stripe.mjs` in a second window.

## Put it online

The accounts and keys, in order, are in [docs/GOING-LIVE.md](docs/GOING-LIVE.md).

## Where things are

| Folder | What's in it |
| --- | --- |
| `index.html`, `play.html`, `pages/` | The pages. `pages/parts/` holds the shared head and footer. |
| `js/`, `css/` | What the browser runs. |
| `js/data/questions.js`, `js/data/beyond.js` | Questions and answers. The build leaves them out of the public site. |
| `server/` | Runs, the clock, answers, the shop. |
| `migrations/` | The database tables. |
| `scripts/build.mjs` | Makes `dist/`, the only folder that goes public. |
| `tests/` | Automatic tests, and a pretend Stripe in `tests/e2e/`. |

The first version's design notes are in [docs/PLAN.md](docs/PLAN.md).
