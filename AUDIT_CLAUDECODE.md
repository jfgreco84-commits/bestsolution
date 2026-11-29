# Independent conversion and UX audit: Best Solution

**Site:** https://bestsolutionpolish.com  
**Repo commit audited:** `f61b1dc` (`Add Best Solution home screen icons`) on `main`  
**Auditor file:** `AUDIT_CLAUDECODE.md` (this file only; no site code was changed)  
**Date:** 29 November 2026  
**Business:** Best Solution (Dot Dynasty LLC). Justin Greco, Waterford, WI. Jewelry, metal, and glass polish. Purple Best Solution spray + white C5 Restoration Lotion. Sold at Midwest shows and on this GitHub Pages site.

**Customer complaint this audit answers:** buying on the website is too confusing; people cannot figure out how to order.

---

## How this was tested (and what was not done)

This is a read-only audit. **No real order was placed. No Formspree POST. No Square payment link was created. No contact form was submitted.**

What was done:

- Full source review of `index.html`, `styles.css`, all six inner pages, `sitemap.xml`, `robots.txt`, `llms.txt`, `README.md`, and `supabase/functions/square-checkout/`.
- Live HTTP checks of every public page, product image used in the shop, favicon/manifest files, Venmo, Cash App, the hardcoded Square fallback link, and Facebook.
- A GET-only ping of the Square checkout function (it correctly returns `405 POST only`). **No POST body was sent**, so Justin should not see any new Square payment links from this audit.
- A live browser walk at **390x844** and **1280x800**. The walker added items, opened the salesman grid, filled dummy address fields, and tapped **Place My Order** only with an **empty cart** (that path returns before Formspree). It did not choose a paid method and submit, and it did not open Square, Venmo, Zelle, or Cash App.

If a later tester submitted an order or a Square link appeared in Square, that was not this audit. There is no checkout URL to delete.

---

## Bottom line

The site looks like a proud family booth, not like a store. A first-time buyer on a phone has to:

1. Decode two products (purple polish vs C5).
2. Choose among **10 visible set cards** plus 6 hidden singles (**16 SKUs**).
3. Tap **Add to Order** (not Buy).
4. Get bounced by a sticky bar labeled **Go to Cart** into a wall of **21 salesman faces** (Froggy, Batman, Snacks, Columbia, and so on).
5. Fill a long shipping form.
6. Pick Card / Venmo / Zelle / Cash App.
7. Tap a gold button that only **emails Justin**.
8. Then pay on a **second screen**, and if they chose card and do not live in Wisconsin, they must **text Justin for a link**.

That is why customers say they cannot order. The fix is not more polish on the copy. It is three product cards, one Buy button each, then name + address + pay.

---

## 1. Ordering flow

### What the page actually is

This is not Shopify. It is a single long homepage with a JavaScript cart that emails Justin via Formspree (`FORMSPREE_ID = "xykqyrnz"`, `index.html` line 1212), then sends the customer somewhere else to pay (`index.html` lines 1544-1867).

Nav and hero never take the buyer to the checkout block. **Shop, Build Your Order, Shop Best Solution, and Reorder your favorites all go to `#shop`**, the catalog. `#order` exists but is not in the menu.

| Control | Current target | File |
|---|---|---|
| Nav Shop | `#shop` | `index.html` 319 |
| Nav **Build Your Order** | `#shop` (not `#order`) | `index.html` 326 |
| Hero **Shop Best Solution** | `#shop` | `index.html` 347 |
| Hero **Reorder your favorites** | `#shop` | `index.html` 350 |
| Sticky **Go to Cart** (after add) | `#rep-panel` (salesman faces) | `index.html` 1473-1476 |

### Mobile path (~390px), first-time jewelry customer

Above the fold on a 390px phone:

- Navy top bar collapses to **Trusted Since 1985 · 100% Money-Back Guarantee** (`.tb-x` hidden at 640px, `styles.css` 47). Free shipping is not in that bar.
- Sticky header + hamburger. Brand tagline **Jewelry, Metal & Glass Polish** shrinks to ~8px (`styles.css` 64-67, 938-943).
- Tiny gold keyword line, **11px** on small phones: `Jewelry polish safe on opals and pearls` (`styles.css` 1031-1032).
- Giant serif slogan: **Like the Day You Got It.** No price. No product name in the big type. No Buy button that actually buys.
- Two competing CTAs, 12px uppercase, wrapping: **Shop Best Solution** and **See Before & After Results** (`styles.css` 901, 929).
- Product photo is **below** the buttons on a 1-column hero (`styles.css` 110-113, 923-927). Price is still not on screen.

**Click 1.** Hamburger, then **Build Your Order**, or tap **Shop Best Solution**. Lands on `#shop`, heading **Best Value Sets**.

What they see next, stacked full-width (1-column cards at 560px, `styles.css` 284):

1. Six gold **Quick reorder favorites** buttons (`index.html` 392-398): `$100 Show Special`, `32oz + Large C5`, `16oz + Large C5`, `8oz + Large C5`, `8oz + Small C5`, `Single Bottles`.
2. Band: **Show Special / Save $25**. One card, $100.
3. Band: **Large Sets / Includes Large C5 (8oz)**. Three cards, $60 / $55 / $50.
4. Band: **Small Sets / Includes Small C5 (2oz)**. Three cards, $50 / $45 / $40.
5. Band: **Travel / Starter Size**. One card, $30.
6. Band: **Glasses Sets**. Two cards, $20 and $30.
7. **Single Bottles** heading, then a closed button: **Show All Single Bottles**.

That is **10 buyable cards** before the order form, each with photo, name, contents, a paragraph, three icon bullets, a tagline, a save pill, price, **Free Shipping**, a qty stepper, and **Add to Order**. On a phone this is a long, same-looking scroll. A 70-year-old who bought an 8oz bottle at a fair does not know if they want Large C5 or Small C5.

**Click 2.** Tap **Add to Order** on, say, **16oz Polish + Large C5 (8oz)** ($55, badge **Most Popular**). Button flashes **Added**. Page does **not** scroll. Cart is hundreds of pixels down. The only cue is the bottom sticky bar.

Sticky copy (`index.html` 1497-1501): **Go to Cart · $55.00 ↑** (plus tax after a WI state is chosen).

**Click 3.** Tap the sticky bar. Code scrolls to `#rep-panel`, not the cart (`index.html` 1473-1476):

> **Do You Remember Your Salesman?**
> Met us at a show? Tap the person who helped you so they get credit for your order... **This is optional.**

Then **21 photo buttons**: Batman (Adam), Froggy (Justin), Isaiah, Alivia, Michele, Jason, Joe, Les, Anthony, TJ, Snacks, Ronny, Dave, Lugo, Matt, Tony, Columbia, Andre, Lupe, Luis, Ross (`index.html` 483-503). At 390px this is a 3-column grid of faces (`styles.css` 471). Then **✦ In the Beginning ✦**, which opens a founder story plus the same faces again in a family tree (`index.html` 505-564).

This is the moment a normal customer gets stuck. The gold bar said cart. The screen says pick Froggy. Optional is in the blurb. The UI looks required.

On phones the cart sits **after** this wall, then shipping, then pay (`styles.css` 408-410 puts `.cart-sticky` first *inside* `.order-grid` only, which is below the reps).

**Clicks 4-11.** Shipping panel **1 Where Are We Shipping It?** (`index.html` 583-625): Full Name, Phone, Email, Street, Apt, City, State, ZIP, Notes. Phone OR email is enough, but both boxes look required. State is a 50-option dropdown. Hint: **Sales tax only applies to orders shipping to Wisconsin.** Empty cart copy still sits nearby: **No items yet. Tap Add to Order on any product or set above** (`index.html` 668). If they skipped Add, they are lost.

**Click 12.** **2 How Would You Like to Pay?** Four gold buttons: Credit / Debit Card, Venmo, Zelle, Cash App (`index.html` 631-636). Copy: **Tap one. You pay on the very next screen.** So this page is not the payment.

**Click 13.** Gold submit starts as **Place My Order**, then becomes **Place Order & Pay $55.00 by Card** (`index.html` 1527-1532). That tap **sends the order email first**, then shows a second payment screen (`index.html` 1734-1747, 1832-1872).

**This audit stopped before click 13.** Submitting would email Justin and, for card, could call `CHECKOUT_API` and mint a real Square link.

### What happens after submit (from code, not executed)

Success copy (`index.html` 653): **Order Received! ... One last step: pay below.**

| Method | Next screen | Risk |
|---|---|---|
| Card + checkout API works | Auto-redirect to Square with total filled in (`index.html` 1742-1747) | Fine, if the Square token is actually set. README still says the function does nothing until `SQUARE_ACCESS_TOKEN` is added (`supabase/functions/square-checkout/README.md` 8-11, 13-19). |
| Card, ships to WI, API fails | Fallback `https://square.link/u/L9khIDNr` | **HTTP 404 live.** Customer is told to type the total themselves (`index.html` 1558-1564, 1812-1815). |
| Card, ships outside WI, API fails | `sms:+14142130084` **Text Justin for My Card Link** | Extra round trip. Older buyers stall. |
| Venmo | Opens `venmo.com/Justin-Greco-12` with amount. Handle live, 200. | Must have Venmo. Name is Justin, not Best Solution. |
| Cash App | `cash.app/$DOTDynastyLLC2025/{amount}`. URL live, 200. | Cashtag is the LLC, not the brand. |
| Zelle | Instructions only: send to `jfgreco84@gmail.com`, name **Justin Greco, not Best Solution** (`index.html` 1548, 1567, 1824-1827). | High abandon. People will not send money to a Gmail that does not match the site. |

The order email is marked **NOT PAID YET** (`index.html` 1716). Justin must confirm money before he ships. The customer can believe they ordered when they only sent an unpaid form.

### Desktop path

Wider, but the same traps:

- Hero still has no price and two CTAs.
- Shop is 3-column cards, still 10 SKUs plus quick picks.
- Cart is sticky on the right from 841px (`styles.css` 425), which helps, except the salesman grid still sits **above** the form and the sticky **Go to Cart** still jumps to the faces, not the summary.
- Qty **+ / −** plus **Add to Order** still looks like a configurator, not a store.
- Sticky gold bar still appears on desktop once the cart has items.

### Live walk (390x844 and 1280x800), extra stuck points

Confirmed in the browser, still with no paid submit:

- Homepage is about **29,000px** tall. Shop is about **8,000px** (roughly nine phone screens of stacked cards). The order block starts around **10,300px**.
- Empty-cart sticky label is **BUILD YOUR ORDER ↑**. After add, it becomes **GO TO CART · $100.00 ↑** (or the line total). Tapping it on a phone still lands in the salesman photos, then the empty/full **Your Order** card, then shipping.
- **Place My Order with an empty cart is silent.** Code does set "Your order is empty..." on `#err-msg` (`index.html` 1676-1677) then `scrollIntoView` on `#shop`. The error sits in the pay panel thousands of pixels below. On a 390px screen you only see **Best Value Sets** plus the sticky bar. Nothing tells you why the button failed.
- **Red banners go stale.** "Almost there. 2 boxes above need fixing" and "Last thing: tap how you'd like to pay" stay after the fields and pay method are fixed. `clearErr()` runs only at the start of the next submit (`index.html` 1581, 1664), not when the user corrects the form.
- **Cart dies on reload.** It is a JS object in memory, no `localStorage`. Hitting `/#order` later shows **No items yet.**
- **Add to Order** flashes **Added** for 1.4 seconds (`index.html` 1426-1430). Easy to miss. The durable cue is only the sticky bar.
- On mobile, **This is optional** for salesmen sits above the 21 photos. After you tap Go to Cart you often land in the **middle** of the grid (Dave, Lugo, Matt, Tony, Columbia, Andre, Lupe, Luis, Ross, then In the Beginning). The optional line is already off-screen.

### Where a normal customer gets stuck (ranked)

1. **Salesman wall in the checkout.** Sticky says cart, screen says Froggy. Optional in text, required in visual weight. On a phone you can land in the middle of the faces with the optional line already scrolled away.
2. **Too many nearly identical sets.** Large C5 vs Small C5, 32/16/8/2oz, glasses kits, a $100 show special, collapsed singles. No "most people buy this." About nine phone screens of shop before the form.
3. **Add to Order does not check out.** No jump, no drawer, no Buy. Cart also vanishes if they refresh.
4. **Empty Place My Order looks broken.** Button appears to do nothing except throw you back at the catalog.
5. **Pay is a second, different app.** Card out of state = text Justin. WI fallback Square link is **404**. Zelle to a personal Gmail.
6. **Headline does not say what to buy or for how much.** Slogan first, store second. Confirmed on desktop: no price above the fold, two CTAs, **BUILD YOUR ORDER** in the nav.
7. **Build Your Order** sounds like a custom quote, and it does not even go to the order form.
8. **Guarantee and free shipping** are in the trust strip but not tied to a Buy button.
9. **Past show dates** at the top of the show list make the whole site feel stale (see section 4).
10. **Stale red errors** after the user already fixed the boxes.

### Proposed simplest flow (do not change prices)

Replace the 10-card catalog + salesman wall with **three cards** and **one Buy button each**. Keep every current price. Hide the rest behind links.

**Card 1. Most people buy this**  
16oz Polish + Large C5 (8oz) · **$55** · Free shipping  
*The everyday jewelry and metal set. Restore with C5, then spray the purple polish.*  
Button: **Buy the $55 set**

**Card 2. A smaller set to start**  
8oz Polish + Small C5 (2oz) · **$40** · Free shipping  
*Same two-step system in a size that is easy to try or to give.*  
Button: **Buy the $40 set**

**Card 3. The whole lineup**  
$100 Show Special · **$100** · You save $25 · Free shipping  
*32oz + 8oz + 2oz polish, plus large and small C5.*  
Button: **Buy the $100 lineup**

Under the cards, text links only:

- Need glasses? 2oz polish + repair kit, $20
- Just one bottle
- Call or text Justin to order: 414-213-0084

**Buy** should: put that set in the cart, **skip the salesman grid** (move it to a single optional dropdown, "Met someone at a show?"), scroll to a short form (name, phone, street, city, state, ZIP), default payment to **Card**, and one gold button: **Pay $55.00 by card**. Venmo / Zelle / Cash App behind **Other ways to pay**.

Target: **3 taps** (Buy, fill, Pay). Not 13.

Phone fallback stays: "Prefer to talk? Call or text Justin at 414-213-0084." That already converts for this business. Put it next to Buy, not after 21 faces.

---

## 2. Every button and link

Pages crawled: `/`, `/guides/`, `/faq/`, `/how-to-clean-opals-and-pearls/`, `/how-to-clean-gold-jewelry/`, `/how-to-clean-silver/`, `/glass-polish/`. Inner-page nav, crumbs, related cards, and footers share the same pattern.

### Broken or dead

| Location | What it is | Result | Why it hurts |
|---|---|---|---|
| `index.html` 1550, 1562 | Fallback Square card link `https://square.link/u/L9khIDNr` | **404** (`x-sq-envoy-safe-auth-decision: NOT_FOUND`) | WI card orders land here if the exact-amount API fails. Buyer cannot pay. |
| `index.html` 1027, 1078; FAQ `faq/index.html` 294 | `https://www.facebook.com/jewelrypolish` | 302 to Facebook **login**. Public search for that path returned no page. | Show updates and social proof are behind a wall or a dead page. |
| `README.md` 13 | Old live URL `https://jfgreco84.github.io/bestsolution` | **404** | Anyone using the README (or an old text from Justin) hits a dead link. |
| HTTP `http://bestsolutionpolish.com/` | Custom domain, no enforce-HTTPS | **200 on HTTP**, no redirect to HTTPS | Checkout-adjacent page on plain HTTP. Older phones, hotel Wi-Fi, and "not secure" warnings kill trust. WWW already 301s to HTTPS apex. Turn on GitHub Pages **Enforce HTTPS**. |

### Live and OK (status 200 unless noted)

| Link | Where | Notes |
|---|---|---|
| `/`, `/guides/`, `/faq/`, `/how-to-clean-opals-and-pearls/`, `/how-to-clean-gold-jewelry/`, `/how-to-clean-silver/`, `/glass-polish/` | nav, crumbs, related, footer | All 200 |
| `/#shop`, `/#before-after`, `/#how-it-works`, `/#reviews`, `/#faqs`, `/#shows`, `/#contact` | inner-page nav | Anchors exist on home |
| `tel:+14142130084` | order subhead, pay help, FAQ, contact, footer, guides | Correct |
| `sms:+14142130084` | footer Text | Correct |
| `mailto:BestSolutionPolish@gmail.com` | contact, footer | Correct |
| `https://bestsolutionpolish.com` | contact "Website", footer | Harmless self-loop |
| `https://venmo.com/Justin-Greco-12` | pay JS, not a visible homepage link until after submit | 200 (redirects to `account.venmo.com/u/Justin-Greco-12`) |
| `https://cash.app/$DOTDynastyLLC2025` | pay JS after submit | 200 |
| Product images for all 16 SKUs, hero `brand-lineup-violet.webp`, OG `share-violet-gold.jpg` | shop / share | 200 |
| New icons: `/favicon.ico`, `/favicon-32x32.png`, `/favicon-16x16.png`, `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png`, `/site.webmanifest` | head of every page | 200 |
| `https://www.bestsolutionpolish.com/` | typed WWW | 301 to HTTPS apex, good |
| Fake path `/bogus-404-test/` | control | 404, good |

### Confusing, even when the href works

| Location | Label | What happens | Customer reads it as |
|---|---|---|---|
| `index.html` 326 | **Build Your Order** | Jumps to catalog `#shop` | Start checkout |
| `index.html` 347 vs 326 | **Shop Best Solution** vs **Build Your Order** | Same `#shop` | Two names, one place |
| `index.html` 1200-1201, 1473-1476 | Sticky **Go to Cart** | Scrolls to salesman faces | Open my cart |
| `index.html` 392-398 | Gold quick picks | Five of six **add a set immediately**. **Single Bottles** instead opens the hidden grid and scrolls to `#singles` (`index.html` 1488-1491) | Same-looking buttons, different jobs |
| `index.html` 405, 1405 | **Add to Order** | Increments JS cart, stays put | I bought it |
| `index.html` 643 | **Place My Order** | Emails Justin, unpaid | I paid |
| `index.html` 483-503 | 21 `rep-card` buttons | Optional credit | I must pick one to continue |
| `index.html` 505 | **In the Beginning** | Opens founder essay in the checkout | Is this part of buying? |
| `index.html` 348 | **See Before & After Results** | Leaves the buy path | Equal to Shop |
| `index.html` 367 | C5 duo link **See how the two products work** | `#how-it-works`, not shop | Purple has a shop link, white does not |
| Guides CTA | **Shop Best Solution** / nav **Build Your Order** | `/#shop` | Lands on 10 cards, not a Buy button |
| Contact `index.html` 1160 | Website row | Reloads home | Looks like a third contact method |
| `#order` | Never linked in nav | Dead section unless you scroll | "Build your order" is a heading you only find after the catalog |

### JS buttons (home)

All of these work as coded. Confusion is the bug, not a 404.

- Hamburger `toggleNav`
- Quick picks, qty +/−, Add to Order, Show All Single Bottles
- 21 + duplicate family-tree `data-rep` buttons, founder card, In the Beginning
- Payment method buttons, Place My Order, Place Another Order
- Share With a Friend / Send This to a Friend (`shareSite`)
- Show more: before/after, rings, reviews, booths, customers
- Show list toggle, lightbox close
- Sticky View Order / Go to Cart

Inner pages only have hamburger JS. Their Shop CTAs are real links to `/#shop`.

---

## 3. Wording

Voice today is booth-proud and SEO-stuffed. Benefits are real (safe on pearls, no ammonia, free shipping, since 1985) but they lose to jargon (C5, Large vs Small, Show Special, Build Your Order) and to a slogan that does not tell a stranger what to do.

Older buyers (the actual customer) need: big type, one offer, one button, a human phone number, no nicknames, no second payment app.

No prices were changed in the rewrites below. No em dashes.

### Hero (highest leverage)

**Current** (`index.html` 341-350):

- Badge: `The Original · Since 1985`
- H1 lead (11px on a phone): `Jewelry polish safe on opals and pearls`
- H1: `Like the Day You Got It.`
- Sub: `Jewelry polish, jewelry cleaner, and glass polish.` / `A little care. A brilliant shine.`
- Pills: `No Acid • No Ammonia • No Abrasives`
- Stars: `Five-star reviews from real show customers`
- Buttons: `Shop Best Solution` / `See Before & After Results`
- Reorder line: `Already love it? Reorder your favorites · free shipping on every order.`

**Replace with:**

- Badge: `Family made in the USA since 1985`
- H1: `Jewelry cleaner safe on opals, pearls, and every stone`
- Sub: `Spray it on, wipe, and the piece looks like the day you got it. No ammonia, no acid, no abrasives. Free shipping.`
- Proof line: `100% money-back. Call or text Justin at 414-213-0084 if you would rather order by phone.`
- Primary button: `See the $55 set`
- Secondary: `See it work first` (still to before/after, but visually quieter)

Why: the search phrase and the promise sit in the big type. The slogan becomes the sub. One gold button. Phone number above the fold for people who will never use the cart.

### Product chooser

**Current shop H2** (`index.html` 386-388): `Best Value Sets` / `Your favorites, paired together. Choose a polish and C5 set for everyday shine and metal restoration. Every order ships free.`

**Replace with:**

- H2: `Pick a set. One button. We ship it.`
- Sub: `Purple polish cleans jewelry, stones, glasses, and glass. White C5 lotion takes tarnish off real metal. Most people get both.`

Then the three cards in section 1. Rename in the UI (prices stay):

| Keep this price | Current name | Friendlier name |
|---|---|---|
| $55 | 16oz Polish + Large C5 (8oz) | The set most people buy |
| $40 | 8oz Polish + Small C5 (2oz) | Smaller set to start |
| $100 | $100 Show Special | The whole lineup |

Spell out the bottles under the name: `16 oz purple polish + 8 oz C5 lotion`. Stop leading with **Large C5** / **Small C5**.

### Checkout

**Current H2** (`index.html` 471-472): `Build Your Order` / `Three quick steps: pick your products, tell us where to ship, then pay.`

That is a lie on this page. Step 1 already happened above, and the first panel is salesmen.

**Replace with:**

- H2: `Ship it to me`
- Sub: `Name, address, then pay. Met someone at a show? You can add their name in a minute. It is optional.`

**Current salesman head** (`index.html` 479): `Do You Remember Your Salesman?`

**Replace with a closed dropdown:** `Optional: who helped you at a show?` Default: `I do not remember / I found you online`. Put Froggy, Batman, Snacks inside the list, not on the floor of the checkout.

**Current pay note** (`index.html` 637): `Tap one. You pay on the very next screen.`

**Replace with:** `Pay by card on the next page. Total is filled in. No card numbers on this site.`

**Current submit** (`index.html` 643): `Place My Order`

**Replace with:** `Pay $55.00 by card` (already almost this once a method is chosen, line 1531). Never say Place Order unless payment is done.

**Current success** (`index.html` 652-653): `Order Received!` / `One last step: pay below`

Do not celebrate before money moves. **Replace with:** `Pay to finish your order` / `Your bottles ship after this payment goes through. Same or next day.`

### Guarantee

**Current** (`index.html` 640, 306, 378): `100% Money-Back Guarantee` / `Love it or your money back. That's a promise.` No window, no how.

**Replace with:** `If it does not bring the shine back, call Justin at 414-213-0084. You get your money back. No restocking lecture.`

### How it works

**Current H2** (`index.html` 728): `Easy Two-Step Process` / `Two products, endless shine. Restore the metal, then bring the shine.`

C5 as step 1 trains people that they must buy both, which is true for tarnish and wrong for glasses-only or already-clean jewelry.

**Replace with:**

- H2: `How to use it`
- Sub: `Jewelry and glasses: spray the purple polish, brush, rinse. Tarnished gold or silver: rub C5 first, then polish.`

Keep the orange-juice shake line. It is human. Drop **It's a lotion, not an abrasive paste** from the first screenful; one sentence is enough.

### Reviews intro

**Current** (`index.html` 833): `The ones below are handpicked because they call out our salespeople by name...`

That tells Google shoppers these reviews are a staff yearbook. **Replace with:** `Real people from real shows. We clean a piece at the booth so you can see it before you buy.` Lead the grid with product-result quotes (Karen's earring, Linda's pearls, Dan's tea set), not Alivia-as-a-sweet-girl quotes. Keep the family stories, but not first.

---

## 4. Trust and conversion

### What is already working

- Free shipping is said often, and the cart shows **Shipping Free** (`index.html` 672).
- Since 1985, made in the USA, no ammonia / acid / abrasives.
- Before/after gallery is the best asset on the site. Half-and-half pieces (tray, gold chain, pearls, Harley, glasses claims). Six show on load, 25 total (`index.html` 693-718).
- Phone and email are real and repeated. Justin is named. That is rare and good.
- Reviews have first name, last initial, and a town. They sound like booth talk, not fake five-star sludge.
- Money-back is on the top bar, trust strip, pay panel, FAQ, and footer.

### What is leaking money

**Above the fold:** no price, no single Buy, two CTAs, 11px SEO line, slogan. Direct-response rule: the fold must name the product, the proof, the price, and the button.

**Sticky CTA:** exists on mobile (`styles.css` 873-885) and is gold, which is right. The label and the target are wrong (cart -> salesmen). Empty-cart sticky says **Build Your Order ↑** and still goes to `#shop` only when the cart is empty.

**Social proof:** no star rating in schema, no Google / Facebook review count, no dates on quotes, no "1,200 bottles shipped this year." Facebook link does not open a public page from this environment. The customer collages (`customers1.jpg`–`customers6.jpg`, ~430-500KB each) are strong if they load; they sit near the bottom, after a huge booth photo dump.

**Guarantee:** claimed, not explained. Put the phone number in the same sentence.

**Shipping:** "same or next day" is good. Missing: US only? How long in the mail? Tracking? What if it is a gift?

**Contact:** Mark Martone is listed first as Created By, Justin second (`index.html` 1150-1156). Correct historically, confusing for "who do I call." Lead with Justin for orders.

**Image quality / speed:** homepage HTML is **137KB**. Images folder is **116 files, ~15MB**. Hero webp is a reasonable 169KB. Expanding reviews/booths/customers pulls many large JPEGs. On a phone this is a long, heavy page *before* the form. Shop card photos are fine (set shots ~150-180KB). Unused 2.5MB `BEST SOLUTION SIGNAGE - BACK.png` is in the repo but not on the page.

**Payment trust:** asking for a full address, then sending people to Venmo/Zelle/Cash App or a 404 Square link, feels like a Facebook marketplace deal. Card with the total filled in is the only path that will feel like a real store. Until that path is the default for every state, older buyers will call Justin, or leave.

**Shows:** as of 29 Nov 2026, the first five rows are already past (Nov 8, 14, 22, 27, 28) (`index.html` 1065-1069). Next live dates: Dec 6 Antioch, Dec 12 West Bend. A stale list says "nobody is minding this." Also `9 AM–3 PM` and `Feb 19–20` use en dashes (`index.html` 1071, 1075).

**Honesty gaps to fix in copy (not prices):**

- `llms.txt` line 8 says C5 "removes ... light surface scratches." The store page says C5 **never scratches**. Pick one.
- Polish use-list includes **Costume & Fine Jewelry** (`index.html` 794). C5 says **not for costume jewelry**. Fine if explained in one line. Right now it reads like a contradiction.
- README prices are **$5 low** vs the live site (README 54-56 vs `index.html` 1308-1368). Anyone editing from the README will ship the wrong numbers.

---

## 5. SEO for "jewelry cleaner" and "jewelry polish"

### Current titles and H1s

| Page | Title | H1 |
|---|---|---|
| Home | Jewelry Polish Safe on Opals and Pearls \| Best Solution | Lead "Jewelry polish safe on opals and pearls" + visual "Like the Day You Got It." |
| Opals | Jewelry Cleaner Safe for Opals and Pearls \| Best Solution | Jewelry cleaner safe for opals and pearls |
| FAQ | Jewelry Polish FAQ \| Best Solution | Jewelry polish questions |
| Guides | Jewelry Care Guides \| Best Solution | Jewelry care guides |
| Gold | How to Clean Gold Jewelry \| Best Solution | How to clean gold jewelry |
| Silver | How to Clean Silver \| Best Solution | How to clean silver |
| Glass | Glass Polish for Eyeglasses and Mirrors \| Best Solution | Glass polish for eyeglasses and mirrors |

Home **description** already includes both `jewelry polish` and `jewelry cleaner` (`index.html` 6). Title and visible H1 lean polish-plus-slogan. Google can see the lead span inside the H1 (`index.html` 342), but users see the slogan.

### What is in good shape

- Canonicals, OG, Twitter, FAQPage + Product JSON-LD, LocalBusiness, sitemap, robots, `llms.txt`.
- Inner URLs match how people search: how-to-clean-gold-jewelry, how-to-clean-silver, how-to-clean-opals-and-pearls, glass-polish.
- Homepage is keyword-rich without being a doorway. Opals/pearls, ammonia, glass, free shipping.

### Gaps that cap "jewelry cleaner" / "jewelry polish" rankings

1. **No URL that is the query.** There is no `/jewelry-cleaner/` or `/jewelry-polish/`. Competitors (Connoisseurs, Weiman, Wright's, Goddard's, store-brand ultrasonic) own those heads.
2. **Visible H1 is a slogan.** Change the big type to the query-plus-promise (section 3). Keep "like the day you got it" as the sub.
3. **Guide pages are thin copies** of the homepage directions (roughly 550-850 visible words, lots of chrome). They do not answer comparison questions: vs ultrasonic, vs baking soda, vs toothpaste, vs silver dips, vs ammonia. That is the content Google wants for "how to clean jewelry" and "jewelry cleaner for pearls."
4. **FAQ title skips "jewelry cleaner."** Easy win: `Jewelry Cleaner and Polish FAQ | Best Solution`.
5. **Product schema** (`index.html` 40-77) only lists polish $15-$35 (4 offers) and C5 $20-$30 (2 offers). Sets, glasses kits, and the $100 special are invisible to rich results. `offerCount` does not match the 16 SKUs.
6. **No AggregateRating.** The page claims five-star reviews and shows dozens of quotes, but schema has no rating. Do not invent one. If Justin has a Google Business Profile, link it and mark it up only with real data.
7. **Internal links from guides all dump into `/#shop`**, a 10-card wall, so even if SEO traffic arrives, it inherits the conversion problem.
8. Missing search pages worth writing later (after the 3-card shop): "how to clean jewelry at home," "silver polish safe for stones," "best jewelry cleaner without ammonia."

---

## 6. Top 10 changes, ranked by expected sales impact

Effort: **S** = small copy/CSS/link, **M** = layout/JS on this static page, **L** = real checkout or new pages.

| Rank | Change | Why it sells | Effort |
|---|---|---|---|
| **1** | **Three cards. One Buy each.** Most-people-buy $55, starter $40, whole lineup $100. Hide the other 13 SKUs behind links. Buy jumps to a short ship form, not a catalog. | Matches how a human orders at the booth: "I'll take that one." Kills the Large/Small/32/16 maze. | **M** |
| **2** | **Get the salesman grid out of the checkout.** Optional dropdown. Sticky **Pay $55** (or **Checkout $55**) must scroll to the cart/form, never to Froggy. | This is the #1 "I could not order" moment. | **S** |
| **3** | **One-step card pay for every state, total filled in.** Finish the Square token. Delete or replace the **404** `square.link/u/L9khIDNr`. Stop sending out-of-state card buyers to "text Justin." | Unpaid Formspree + second app is not a store. Card is how strangers buy. | **M** (token + fallback) |
| **4** | **Hero: query in the big type, price in the button, phone next to it.** One gold CTA. Demote before/after. | Fold currently sells a feeling, not a bottle. | **S** |
| **5** | **Say Buy, not Add to Order / Build Your Order / Place My Order.** Nav CTA goes to the three cards or straight to checkout with a default set. Do not celebrate "Order Received" before payment. Empty-cart submit must show the error **on screen**, not scroll it away. Clear the red banner when the user fixes the boxes. | Older buyers need verbs that mean pay, and a button that talks back. | **S** |
| **6** | **Default payment to card. Park Venmo/Zelle/Cash App under Other ways to pay.** Zelle copy must keep the Justin Greco / Gmail warning. | Four equal gold pay buttons look like a request to send money to a person. | **S** |
| **7** | **Guarantee + free shipping + phone in one line under the Buy button.** Two sentences, no jargon. | Trust strip is below the fold on a phone and not clickable. | **S** |
| **8** | **Turn on HTTPS redirect. Pull expired shows. Fix Facebook or drop it.** | HTTP 200, five past dates, and a login-wall Facebook link all say "unattended." | **S** |
| **9** | **Lead reviews with results, not staff nicknames. Put 2-3 before/after shots next to the three cards.** | Proof is strong and too far from the Buy button. | **S** |
| **10** | **After the shop converts: a real `/jewelry-cleaner/` page and thicker pearl/gold/silver guides.** Point those CTAs at the $55 Buy, not `#shop`. | SEO demand is there. It is wasted until checkout is simple. | **L** |

Do **not** do first: more booth photos, more review volume, more SKUs, the family tree, or another slogan pass. The family story can live on `/#contact` or a later About block. It does not belong between Add to Order and the credit card.

---

## Appendix A. Live catalog (do not change these prices)

From `index.html` 1308-1368 (matches `supabase/functions/square-checkout/index.ts` 13-30). README.md is stale; ignore it for prices.

| ID | Name on site | Price | Save vs singles |
|---|---|---|---|
| show100 | $100 Show Special | $100 | $25 |
| b32L | 32oz Polish + Large C5 (8oz) | $60 | $5 |
| b16L | 16oz Polish + Large C5 (8oz) | $55 | $5 |
| b8L | 8oz Polish + Large C5 (8oz) | $50 | $5 |
| b32S | 32oz Polish + Small C5 (2oz) | $50 | $5 |
| b16S | 16oz Polish + Small C5 (2oz) | $45 | $5 |
| b8S | 8oz Polish + Small C5 (2oz) | $40 | $5 |
| b2S | 2oz Polish + Small C5 (2oz) | $30 | $5 |
| gl15 | Glasses Set | $20 | (kit, not marked) |
| gl25 | Glasses Set + 8oz | $30 | (kit, not marked) |
| p32 / p16 / p8 / p2 | 32 / 16 / 8 / 2oz Best Solution | $35 / $30 / $25 / $15 | |
| c8 / c2 | Large C5 8oz / Small C5 2oz | $30 / $20 | |

WI tax 5.5% is added only when State = WI (`index.html` 1217-1223).

---

## Appendix B. Click count, current vs proposed (mobile)

**Current, first-time buyer who figures it out:** hamburger (1) → Build Your Order (2) → scroll 10 cards → Add to Order (3) → Go to Cart (4) → skip 21 faces → fill ~8 fields → pick Card (5) → Place Order (6) → pay on Square/Venmo/text (7+). **About 15-25 interactions.** Many never reach 6.

**Proposed:** tap **Buy the $55 set** (1) → name/phone/address → **Pay $55.00 by card** (2) → Square with total filled in (3). Optional: call Justin instead (1).

---

## Appendix C. Files this audit cites most

- `index.html` hero 333-350, shop 382-458, order 467-682, salesman 477-575, pay JS 1509-1873, shows 1054-1078
- `styles.css` mobile nav 88-99, 1-col cards 284, order/cart 400-425, reps 469-471, sticky 873-885, H1 lead 987-1032
- `faq/index.html`, `guides/index.html`, `how-to-clean-opals-and-pearls/index.html`, `how-to-clean-gold-jewelry/index.html`, `how-to-clean-silver/index.html`, `glass-polish/index.html`
- `supabase/functions/square-checkout/README.md` and `index.ts` (not invoked)
- `README.md` (stale URL and prices)

---

*Independent audit only. No site code changed. No PR. No orders or Square links created.*
