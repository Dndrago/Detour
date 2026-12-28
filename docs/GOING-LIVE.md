# Going live: accounts and keys, in order

Only Divine can open these accounts. Never paste a secret key into a chat, an email or a file in this repository.
Keys marked **secret** go in with `npx wrangler secret put NAME`, which asks for the value and hides it.

## 1. Name and domain

- Choose the name, then change `name` (and `mark`, the letter on the licence plate) in `js/site.js`.
- Buy the domain.
- Set `launchDate` in `js/site.js` to the first day of the site. Daily game #1 and the weekly modes count from it.

## 2. Cloudflare (free to start)

Runs the site and the database.

1. Open an account and add the domain.
2. `npx wrangler login`
3. `npx wrangler d1 create road-game`, then copy the `database_id` it prints into `wrangler.jsonc` (this one isn't secret).
4. `npx wrangler d1 migrations apply road-game --remote`
5. `npx wrangler deploy`
6. In the dashboard, connect the domain: Workers, road-game, Settings, Domains & Routes.

The free plan has a daily limit on requests and database writes. Move to the paid plan ($5 a month) before telling lots of people.

## 3. Make this repository private

The questions and answers are in it, and it is public today. Do this once the new site works, because it also turns off
the friends' demo on GitHub Pages (on GitHub's free plan).

## 4. Stripe, in test mode

1. Open an account. In test mode, go to Developers, API keys.
2. `npx wrangler secret put STRIPE_SECRET_KEY` and paste the `sk_test_` key. **Secret.**
3. Add a webhook endpoint at `https://YOUR-DOMAIN/api/stripe/webhook` with these events:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`,
   `charge.dispute.created`, `charge.dispute.closed`.
4. `npx wrangler secret put STRIPE_WEBHOOK_SECRET` and paste its `whsec_` signing secret. **Secret.**
5. Buy with Stripe's test card, 4242 4242 4242 4242. Refund it in the dashboard and check that the code stops working.

## 5. Seller details

Fill in `sellerName`, `sellerAddress` and `contactEmail` in `js/site.js`. UK law asks online sellers to show them, and
players will see them. Use a business or PO box address and a separate email rather than your home ones.
Read the privacy and terms pages and make sure you're happy to stand by them. They're drafts, not legal advice.

## 6. Stripe, for real

1. Finish Stripe's identity and bank checks.
2. Apply for Managed Payments in the Stripe dashboard (Settings). Stripe then handles VAT and sales tax worldwide for an
   extra fee. When it's approved, set `MANAGED_PAYMENTS` to `"yes"` in `wrangler.jsonc`. If it isn't, sort out how tax
   on sales abroad will be handled before going live.
3. Repeat step 4 with the live key and a live webhook. The "Test shop" label disappears by itself.

## 7. Ko-fi, for donations

Open a page and put its full address in `TIP_URL` in `wrangler.jsonc`. Not secret. The "Support the game" button stays hidden until then.

## 8. Google AdSense, last

Google wants to see a finished site with real visitors.

1. Apply with the domain. Put the publisher id (`ca-pub-...`) in `ADSENSE_CLIENT`. Not secret. `/ads.txt` then works by itself.
2. Once approved, make one display ad unit, put its number in `ADSENSE_RESULTS_SLOT` and set `ADS_MODE` to `"live"`.
3. Apply separately for H5 Games Ads (the break after every third game of Endless or a game mode), then set `ADSENSE_GAME_BREAKS` to `"yes"`.

`ADS_MODE` is `"off"` until then, so nobody sees an empty box.

## 9. Before telling people

- Check whether you need to pay the data protection fee, with the ICO's self-assessment on ico.org.uk.
- Check the Beyond the City questions in `js/data/beyond.js`. There are three weekly drives, so more must be written
  before the third week is out, or "a new drive every week" stops being true.
- Make a new game mode by week 5. The weekly list in `js/game/releases.js` runs out then, and supporters are promised each one early.
- Write more daily questions. The same ones come round every nine days.

## If a buyer loses their code

Find the payment in Stripe. The code is in its description. To refund, refund the payment in full there, and the code switches off by itself.
