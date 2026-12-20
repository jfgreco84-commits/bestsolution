# Square checkout function

Runs on the Supabase project `froggy-money` as the Edge Function `square-checkout`
(Verify JWT off). `CHECKOUT_API` in `index.html` points at it.

**START** (default): the site sends the cart and ship-to. This builds a Square payment link
for the exact order, emails Justin `Checkout started, NOT PAID` with the pay link, and
returns `{ url, order_id, ref, emailed }`.

**CONFIRM** (`{ action: "confirm", order_id, notify }`): asks Square whether the order is
paid. When it is and `notify` is true, emails Justin `PAID ORDER #ref` built from Square's
own record. Returns `{ paid, total, ref, emailed }`.

When `emailed` comes back false the site sends that email from the browser instead.

## Secrets (Supabase > Edge Functions > Secrets)

- `SQUARE_ACCESS_TOKEN` required. Square production access token. Never in a file or chat.
- `SQUARE_LOCATION_ID` optional.

## Keep in step

Prices are repeated in `index.ts` (the `PRICES` table) so a customer cannot change a price
from their browser. **Change a price in `index.html`, change it here too**, then redeploy
under the same name.
