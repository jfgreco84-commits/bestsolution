# Best Solution conversion audit

Independent audit only. No site code was changed. No pull request.

- Site walked: https://bestsolutionpolish.com
- Date: 29 November 2026
- Viewports: 390x844 (iPhone width) and 1280x900
- Code cited: live homepage, same as git `f61b1dc` ("Add Best Solution home screen icons")
- Prices below are the prices on the site. Do not change them.

One unpaid Square link was created to test card checkout, for a single 2 oz bottle at $15, buyer name "Audit Probe Do Not Fulfill". It was not paid. Delete it in Square: https://square.link/u/AyY7SU23. No order was emailed through the website form.

## Top 10 changes, by expected sales

1. **Three ways to buy, then one checkout.** Effort: M. The site currently offers 10 sets plus 6 single bottles, then 21 salesman photos, then a form, then 4 ways to pay. A normal reorder customer cannot see "the bottle from the fair" and a Buy button. Put three cards on the first screen (the $55 set, the $100 show special, the $25 8 oz polish) and one Buy button on each. Everything else goes behind "See every size."
2. **Make Go to Cart land on the order, and stop the gold shortcuts from buying by accident.** Effort: S. "Go to Cart" scrolls to the salesman faces (`index.html` line 1478). The gold button "$100 Show Special" adds $100 immediately (`quickPick`, line 1491) and leaves the customer on the catalog. "Single Bottles" in the same row does not add anything. Same-looking buttons, different jobs.
3. **Hide the salesman wall until someone asks for it.** Effort: S. "Do You Remember Your Salesman?" is the first thing under Build Your Order (line 482), with Batman, Froggy, Snacks, and 18 other names. The sentence says it is optional. The screen looks required. A closed line, "Who helped you at a show? (optional)", is enough. Keep the photos for people who tap it.
4. **Use the words that are printed on the bottles.** Effort: M. The page sells "C5" and "purple polish." The $55 card photo shows a white bottle labeled jewelry and glass. The show-special photo labels the large white bottle "Polishing." The hero render labels the white bottles "Precious Metal Restoring." A buyer cannot tell which bottle cleans a pearl and which one is only for real metal. Pick one pair of names and use them in the headline, the card, and the photo.
5. **Put a price, a Buy button, and the phone number above the fold on a phone.** Effort: S. At 390px the first screen is a slogan, two buttons that both avoid buying, and a sticky bar that says Build Your Order. No price. No phone number. No picture of the result. The gold chain before-and-after and "Buy the $55 set" belong here. "Call or text 414-213-0084" belongs next to Buy, same size, for people who will not fill out a form.
6. **Rename the Square checkout customers actually see.** Effort: S. Card checkout works. A $15 test link opened Square with the right line, "2oz Best Solution $15.00". The page title on that screen is "Burgoo26- Frog & TJ". That is the moment a careful buyer backs out. The Square location name should read Best Solution. Legal name Dot Dynasty LLC can sit under it.
7. **Lead with proof a stranger can believe.** Effort: S. The half-and-half gold chain (`images/ba-necklace.jpg`) and the live booth photo (`images/booth-live-demo.webp`) look like real life. The six "Real Customers, Real Results" collages do not: repeated faces, booth banners cut off as "BEST SO", and a caption that says these are real customers (line 1127). A buyer who notices will doubt the reviews too. Use the chain and the real booth photos. Take the collages down until they are photographs of actual customers.
8. **Say the guarantee in one plain sentence beside the Buy button.** Effort: S. Today it is a badge: "Love it or your money back. That's a promise." (line 643). No name, no phone, no what to do. Use: "If you are not happy, call or text Justin at 414-213-0084 and we will refund you." Do not add a time limit the business has not set.
9. **Aim the title and the big headline at "jewelry cleaner" and "jewelry polish."** Effort: M. The title is strong for the opal angle and weak for the two head terms. The big type on the phone says "Like the Day You Got It." The search words are 11px gold capitals above it. The care guides are short copies of the homepage (the guides page says so). Give the homepage a headline that contains both terms, and let each guide answer its question in bottle colors: purple spray, white lotion.
10. **Show the next fair, not the fairs that already happened.** Effort: S. "Where We'll Be Next" is open on arrival and starts with Nov 8, Nov 14, Nov 22, Nov 27, and Nov 28 (lines 1068 to 1072). Today is Nov 29. The next date in the list is Dec 6 in Antioch. Past dates make the page feel unattended. The first row should be the next show, plus "or order here now."

## 1. Ordering flow

### What a customer sees

The whole store is one page, about 28,900px tall on a phone (about 34 screens) and about 20,200px on a desktop. Build Your Order starts around 10,400px on a phone, about 12 screens down.

There is no product page and no separate checkout. Buying is: pick a card, jump to a salesman grid, fill an address, pick a payment brand, submit, then pay somewhere else.

### Mobile, 390px, walked on the live site

First screen, top to bottom:

- Bar: "TRUSTED SINCE 1985 · 100% MONEY-BACK GUARANTEE"
- Logo and a hamburger. The links Shop, Before & After, How It Works, Reviews, FAQs, Find a Show, Contact, and Build Your Order are hidden until the menu opens.
- "The Original · Since 1985"
- Small gold line: "JEWELRY POLISH SAFE ON OPALS AND PEARLS" (computed size 11px)
- Large line: "Like the Day You Got It." (40px)
- "Jewelry polish, jewelry cleaner, and glass polish. A little care. A brilliant shine."
- "No acid · No ammonia · No abrasives"
- Stars and "Five-star reviews from real show customers"
- Gold button "Shop Best Solution"
- Outline button "See Before & After Results"
- "Already love it? Reorder your favorites · free shipping on every order."
- A sticky gold bar over the bottom: "Build Your Order"
- The product photo is cut off. The price is not on this screen. The phone number is not on this screen.

The two hero buttons and the sticky bar do the same job. Shop Best Solution, Build Your Order, and Reorder your favorites all go to `#shop` (lines 329, 350, 353). That section is titled "Best Value Sets." It is not a checkout.

### The catalog, where people stall

Under Best Value Sets the first controls are six gold buttons labeled "Quick reorder favorites" (lines 396 to 401):

- $100 Show Special
- 32oz + Large C5
- 16oz + Large C5
- 8oz + Large C5
- 8oz + Small C5
- Single Bottles

None of these show a price except the $100 one. "C5" is not explained in the button. On the live site, tapping "$100 Show Special" added that set to the cart at once, changed the button to "✓ Added", and did not scroll anywhere. The sticky bar became "Go to Cart · $100.00 ↑". Tapping "Single Bottles" does the opposite: it opens the hidden bottle list and scrolls there. Five buttons buy. One button browses. They look the same.

Then ten set cards, in this order:

| Card | Price | Badge |
| --- | --- | --- |
| $100 Show Special | $100 | Show Special, save $25 |
| 32oz Polish + Large C5 (8oz) | $60 | Best Value, save $5 |
| 16oz Polish + Large C5 (8oz) | $55 | Most Popular, save $5 |
| 8oz Polish + Large C5 (8oz) | $50 | save $5 |
| 32oz Polish + Small C5 (2oz) | $50 | save $5 |
| 16oz Polish + Small C5 (2oz) | $45 | save $5 |
| 8oz Polish + Small C5 (2oz) | $40 | save $5 |
| 2oz Polish + Small C5 (2oz) | $30 | Gift / Starter Set, save $5 |
| Glasses Set | $20 | |
| Glasses Set + 8oz | $30 | Most Complete |

Single bottles are behind "Show All Single Bottles": purple polish 32 oz $35, 16 oz $30, 8 oz $25, 2 oz $15, and white lotion 8 oz $30, 2 oz $20. The save amounts check out against those single prices. The $100 set is $25 under the five bottles bought separately (35+25+15+30+20 = 125). Leave the prices alone.

Each card has a quantity stepper and "Add to Order." There is no Buy button. Adding the Most Popular card on the live site changed the button to "✓ Added" and left the page on that card. The code comment says this on purpose: "stay put so they can keep shopping; the Go to Cart bar takes them to the reps" (line 1428).

Jargon on the cards a first-time web buyer has to decode: C5, Large C5, Small C5, purple polish, oz, restoration lotion, "precious and pure metal", "not for costume jewelry." The fair customer remembers a purple bottle and a white bottle. The page asks them to remember a code name.

### Go to Cart lands on Froggy

With the $55 set in the cart, tapping "Go to Cart · $55.00 ↑" on the phone jumped to "Do You Remember Your Salesman?" The first names on screen were Batman, Froggy, Isaiah, Alivia, Michele, Jason, then Joe, Les, Anthony, TJ, Snacks, Ronny. The cart was 1,243px below the top of the viewport. The pay button was 2,993px below it, about three and a half screens further. The salesman grid itself is 838px tall, almost a full extra screen, and under it sits "In the Beginning", which opens a family tree and a founder story ("mean streets of New Jersey", line 519).

The blurb says "This is optional" (line 484). Nothing else on that screen looks optional. A customer who did not meet a salesman has no obvious Next. A customer who met Justin has to know that Justin is Froggy.

Desktop 1280px did the same jump. The rep panel sat at the top. The pay button was still below the fold (about 2,077px down).

### The form itself is the part that works

Once someone scrolls past the faces, the form is clear.

- Empty submit with an item in the cart: "Almost there. 6 boxes above need fixing (they're marked in red)." Focus moved to Full Name.
- Required: name, phone or email, street, city, state, ZIP. Apt and notes are marked optional. The hint under email says a phone or an email is enough.
- Choosing Wisconsin on the $55 set changed the total from $55.00 to $58.03. Tax line: "Sales Tax (5.5% WI)" $3.03. Shipping line: Free.
- Choosing Illinois: "Sales Tax (none, ships to IL)" $0.00, total $55.00.
- Submit with the address filled and no payment picked: "Last thing: tap how you'd like to pay (Card, Venmo, Zelle, or Cash App)."
- After tapping Credit / Debit Card, the gold button reads "Place Order & Pay $58.03 by Card" and the note says the next screen is Square and that no card number is typed on this page.

That labeling is good. The problem is how many decisions come before it.

The cart can remove a line with ×. It cannot change quantity. An accidental tap on "$100 Show Special" has to be found and deleted, and the cart is behind the salesman wall.

### Payment, after the gold button

The order email is sent first (Formspree id `xykqyrnz`). The email is marked not paid yet. Then the customer pays.

Card, when the checkout function succeeds: the site asks `CHECKOUT_API` (line 1219) for a Square link with the exact total and sends the browser there. That function is live. An empty cart is rejected. A real one-bottle cart returned a Square link, and that page showed "2oz Best Solution $15.00", subtotal $15.00, order total $15.00. So the happy path can charge the right amount. The page title on that Square screen was "Burgoo26- Frog & TJ". See change 6.

Card, if that function fails (the backup already written in the page):

- Wisconsin: title "Pay by card · 3 easy steps." The customer is sent to https://square.link/u/L9khIDNr and told to type the total. That link is alive. Its screen is titled "Best Solution Website Order - DOT Dynasty LLC" and the field says "ENTER AMOUNT". For the $55 set the page would tell them to type $58.03. A typed total is easy to get wrong.
- Any other state: title "Pay by card · 2 easy steps." The gold button becomes "Text Justin for My Card Link" (`sms:+14142130084` with a prewritten text) plus "Or Call 414-213-0084". They have already filled the form, and they still cannot pay by card.

Venmo opens `https://venmo.com/Justin-Greco-12` with the amount filled in. That profile is Justin Greco. Cash App opens `https://cash.app/$DOTDynastyLLC2025`. That pay page loads. Zelle does not open an app. The instructions say to send the money to `jfgreco84@gmail.com`, and that the name on the account is Justin Greco, not Best Solution. True, and a surprise for anyone who has not met him.

### Click count

A customer who never gets lost, on a phone, buying the $55 set with a card, Wisconsin:

1. Shop Best Solution
2. Add to Order on the Most Popular card
3. Go to Cart
4. Scroll past 21 faces (no click, but this is where people stop)
5. Open the state list and pick Wisconsin
6. Credit / Debit Card
7. Place Order & Pay $58.03 by Card
8. Pay on Square

Plus typing name, phone, street, city, and ZIP. That is the best case. The buttons invite extra turns: opening the menu, tapping a gold shortcut and adding a second product, tapping Froggy because the screen is full of faces, opening In the Beginning, then hunting for a way to delete the extra item.

### The simplest flow that still fits this business

Keep every price. Keep free shipping. Keep Justin's phone as a first-class way to order. Keep salesman credit, one tap deep, for the people who want the rep to get the reorder.

Screen one, three cards:

**The set most people take home.** 16 oz purple polish and 8 oz white metal lotion. Cleans jewelry, eyeglasses, and glass. The white bottle takes tarnish off real gold and silver. $55. Free shipping. Button: Buy this set.

**Every bottle we make.** 32 oz, 8 oz, and 2 oz purple polish, plus 8 oz and 2 oz white metal lotion. $100. You save $25. Button: Buy the show special.

**Just the purple polish.** 8 oz spray. Jewelry, opals, pearls, and eyeglasses. No metal lotion in this bottle. $25. Free shipping. Button: Buy the 8 oz polish.

Under the cards, one text link: "Need a different size?" That opens the other sets and the single bottles.

Each Buy button adds that one item and opens checkout. Checkout is one screen:

- The item, the total, "Free shipping", and the Wisconsin tax line only after the state is chosen
- Name, phone, street, city, state, ZIP (the current fields are fine)
- One gold button: Pay $55 by card (the amount updates)
- A text link under it: Venmo, Zelle, or Cash App
- A closed line: Who helped you at a show? (optional)
- A second button, same width as Pay: Call or text Justin, 414-213-0084

Someone who already knows the bottle can finish in three actions: tap Buy, fill the address, tap Pay.

## 2. Every button and link

All seven public pages returned HTTP 200 on 29 Nov 2026: `/`, `/guides/`, `/faq/`, `/how-to-clean-opals-and-pearls/`, `/how-to-clean-gold-jewelry/`, `/how-to-clean-silver/`, `/glass-polish/`. No in-page `#` link points at a missing id. No console errors on load. The empty image the checker flagged is the lightbox, which has no `src` until a photo is tapped.

### Pages that are not the homepage

Each guide, the guides index, and the FAQ share one header. The only button is the hamburger, and it opens. The links inside are:

| Link | Target | Result |
| --- | --- | --- |
| Logo | `/` | 200 |
| Shop | `/#shop` | homepage catalog |
| Before & After | `/#before-after` | homepage gallery |
| How It Works | `/#how-it-works` | homepage steps |
| Reviews | `/#reviews` | homepage reviews |
| FAQs | `/faq/` | 200 |
| Find a Show | `/#shows` | homepage shows |
| Contact | `/#contact` | homepage contact |
| Build Your Order | `/#shop` | catalog, not checkout |
| Breadcrumbs Home, Care guides | `/`, `/guides/` | 200 |
| Related guides, FAQ, Shop | the matching paths or `/#shop` | 200 |
| Phone in the copy and footer | `tel:+14142130084` | well formed |
| Text | `sms:+14142130084` | well formed; on a desktop this usually does nothing |
| Email | `mailto:BestSolutionPolish@gmail.com` | well formed |
| BestSolutionPolish.com | `https://bestsolutionpolish.com` | 200 |
| Gold button on the guide | `/#shop`, label "Shop Best Solution" | catalog again |

Guide pages have no order form. Anyone who came from Google for "how to clean gold jewelry" is sent into the same 10-card catalog.

### Homepage links

| Where | Text | Target | What happens |
| --- | --- | --- | --- |
| Skip link | Skip to products | `#shop` | catalog |
| Logo | Best Solution | `#top` | top of page |
| Nav, 7 links | Shop through Contact | matching ids | ids exist |
| Nav gold button, line 329 | Build Your Order | `#shop` | catalog, not the order form |
| Hero, line 350 | Shop Best Solution | `#shop` | catalog |
| Hero, line 351 | See Before & After Results | `#before-after` | jumps over the products to the gallery |
| Hero reorder | Reorder your favorites | `#shop` | catalog |
| Duo, purple | Shop polish & sets | `#shop` | catalog |
| Duo, white | See how the two products work | `#how-it-works` | instructions, no buy button |
| Proof teaser | See the Proof | `#before-after` | gallery |
| Order subhead | 414-213-0084 | `tel:+14142130084` | call |
| Help line under the gold button | same number | tel | call |
| How it works | four care guides | the four guide paths | 200 |
| Stones | How to clean opals and pearls | opals guide | 200 |
| Glass | See the glass polish guide | `/glass-polish/` | 200 |
| FAQ answers | guides, `#how-it-works`, `#shows` | exist | fine |
| FAQ | Best Solution on Facebook | `https://www.facebook.com/jewelrypolish` | page loads: Best Solution, Waterford WI, 256 followers, 0 reviews |
| Care guide tiles | four guides, All care guides, FAQ | 200 | fine |
| Shows footer | Follow us on Facebook | same Facebook URL | loads |
| Contact | Phone / Text | tel | call, even though the label says text |
| Contact | Email | mailto | fine |
| Contact | Website | the homepage | a loop, not broken |
| Footer | phone, text, email, site, five guide links | as above | text link is the weak one on a computer |

### Homepage buttons (116 of them; they share a few handlers)

| Button | Result on the live site |
| --- | --- |
| Hamburger | Opens and closes the menu |
| Five gold quick picks | Add that set to the cart. No scroll. No price on four of the five. |
| Single Bottles quick pick | Opens the hidden bottles and scrolls there. Does not add. |
| Add to Order, quantity + and −, on each card | Add works. The page stays on the card. |
| Show All Single Bottles | Opens and closes the six single bottles |
| 21 salesman photos, plus the same people again inside In the Beginning | Selects that person. A second tap clears it. Optional in the copy, dominant on the screen. |
| In the Beginning | Opens the family tree |
| Credit / Debit Card, Venmo, Zelle, Cash App | Selects payment and rewrites the gold button with the total |
| Place My Order | Blocks an empty cart, an incomplete address, and a missing payment. Sends the order, then starts payment. |
| Sticky bar | "Build Your Order" goes to the catalog when the cart is empty. "Go to Cart" goes to the salesman panel when the cart has items. |
| Show more on before/after, rings, reviews, booths, customer collages | Expands that grid |
| Where We'll Be Next | Collapses the show list. It starts open. |
| Share / Send This to a Friend | Phone share sheet, or copies the homepage URL |
| Lightbox X and the photos | Enlarge and close |
| Place Another Order | Resets the form. Only after a successful submit. |

No dead internal href turned up. The confusing ones are the ones that say order, cart, or shop and then open a list.

### Payment URLs

| URL | Checked |
| --- | --- |
| Square checkout function | Live. Returns a real payment link for a known item. |
| https://square.link/u/L9khIDNr | Live custom-amount page. Customer types the dollars. Title: Best Solution Website Order - DOT Dynasty LLC. |
| Exact-amount link from the function | Live, correct $15 line. Title on the screen: Burgoo26- Frog & TJ. |
| https://venmo.com/Justin-Greco-12 | Profile: Justin Greco, @Justin-Greco-12 |
| https://cash.app/$DOTDynastyLLC2025 | Pay page loads for that cashtag |
| https://www.facebook.com/jewelrypolish | Best Solution, Waterford WI. Not yet rated (0 reviews). |
| tel, sms, mailto | Well formed. sms is a poor desktop control. |

`http://bestsolutionpolish.com/` serves the site and does not redirect to https. There is no HSTS header. Turn on "Enforce HTTPS" in the GitHub Pages settings. Small, and worth doing on a page that takes payment.

## 3. Wording

No prices below are different from the site. Avoid the em dash in the replacement copy. The current lines are quoted as they appear.

### Hero (lines 341 to 353)

Current eyebrow: "The Original · Since 1985"

Current headline, large type: "Like the Day You Got It."

Current small line over the headline: "Jewelry polish safe on opals and pearls"

Current subhead: "Jewelry polish, jewelry cleaner, and glass polish. A little care. A brilliant shine."

Current buttons: "Shop Best Solution" and "See Before & After Results"

What this does: the slogan is pleasant and says nothing you can buy. "Shop Best Solution" is the company name used as a verb. A 70-year-old who had her ring cleaned at a tent does not know if she should shop, build an order, or look at before-and-afters. The benefit she cares about (the tarnish came off, the stone is safe) is a feature list in small capitals: no acid, no ammonia, no abrasives.

Replacement:

Eyebrow: Made in Wisconsin. Sold at fairs since 1985.

Headline: Jewelry cleaner and jewelry polish, safe on opals and pearls.

Subhead: Spray the purple bottle on a ring, a pearl, or a pair of glasses. Wipe. The shine comes back. No acid, no ammonia, and nothing gritty.

Buttons: Buy the $55 set. Call or text 414-213-0084.

Line under the buttons: Free shipping. We ship the same day or the next day. If you are not happy, call Justin and we will refund you.

### The two product blurbs (lines 360 to 367)

Current purple: "Everyday sparkle for your jewelry, eyeglasses, mirrors, and glass. Choose your favorite bottle size, from a pocket-sized spray to a refill for home."

Current white: "Our metal restoration lotion helps remove tarnish and oxidation from precious and pure metals. Pair it with the purple polish for your two-step care routine."

"Restoration lotion", "oxidation", and "two-step care routine" are booth language. Say the job.

Replacement purple heading: Purple bottle. The polish.

Replacement purple body: For jewelry, opals, pearls, eyeglasses, and glass. Spray, wipe, and rinse.

Replacement white heading: White bottle. For tarnish on real metal.

Replacement white body: For gold, silver, and other solid metal. Not for costume jewelry, and not for pearls. Rub a little on, then use the purple bottle.

### Best Value Sets (lines 386 to 388)

Current heading: "Best Value Sets"

Current subhead: "Your favorites, paired together. Choose a polish and C5 set for everyday shine and metal restoration. Every order ships free."

Replacement heading: Pick one. We ship it free.

Replacement subhead: Most people want the purple polish and the white metal lotion together. Start with the $55 set. If you only want the purple bottle, it is $25.

Then the three cards from section 1. Move "C5" out of the headings. If the bottle still does not say C5, the customer cannot match the word to the package in the mailbox.

### Build Your Order (lines 474 to 484)

Current heading: "Build Your Order"

Current subhead: "Three quick steps: pick your products, tell us where to ship, then pay."

The numbered boxes are "1. Where Are We Shipping It?" and "2. How Would You Like to Pay?" The product step is a long scroll above, and an unnumbered salesman step sits in front of both. The promise of three quick steps does not match the page.

Replacement heading: Where should we send it?

Replacement subhead: You are ordering the $55 set. Free shipping. Need a hand? Call or text 414-213-0084 and Justin will take it by phone.

(The item name in that sentence changes to whatever they tapped.)

Salesman heading replacement, collapsed by default: Who helped you at a show? Optional.

### Guarantee

Current, three wordings: top bar "100% Money-Back Guarantee", the form "Love it or your money back. That's a promise.", footer "100% Satisfaction Guarantee".

Replacement, used in all three places: If you are not happy, call or text Justin at 414-213-0084 and we will refund you.

### Proof line

Current: "Five-star reviews from real show customers" and later "These are real customers with real smiles on their faces."

The Facebook page linked from the FAQ shows 0 reviews. The on-site quotes are unsigned beyond a first name and a town, and many of them are about the salesperson rather than the bottle. They can stay further down for people who remember a name. They should not be the first proof.

Replacement next to the stars: The same bottles we clean jewelry with at the fair.

Put the gold-chain photo under that line, with the caption already on the site: one half left dull, one half cleaned.

### Shows

Current heading: "Catch Us at a Show" and "Where We'll Be Next", opening on dates that have passed.

Replacement: Next show: Winter Wonderland Market, Dec 6, Antioch, IL. Come for a free demo. Want it sooner? Order on this page. We ship free.

## 4. Trust and conversion

What already helps: free shipping is repeated and the cart says Free. The phone number is the same everywhere, 414-213-0084. Justin Greco, Dot Dynasty LLC, Waterford, Wisconsin is on the contact block. The address form tells you which box is wrong. The gold pay button names the dollar amount. Made in the USA and "since 1985" are real assets for this buyer. The gold chain photo is the kind of proof that sells metal polish. The booth photo of a demo in progress is the kind of proof that sells a fair product online.

What gets in the way:

- **No offer above the fold.** On a phone the first screen has no price, no bottle choice, and no phone number. The sticky bar says Build Your Order and covers the product photo.
- **Choice before desire.** Ten sets ask the customer to understand C5 before they have seen one result.
- **The salesman grid reads as a gate.** Nicknames (Froggy, Batman, Snacks, Columbia) are warm at a reunion and confusing at a checkout.
- **Social proof is not tied to a place a stranger can check.** About forty quotes, all five stars, no dates, no last names, no link to a review site. Facebook, the only profile linked, says "Not yet rated (0 reviews)" and shows 256 followers. Ask ten fair customers to leave a Facebook recommendation, and link that. Until then, lead with the chain photo and the real booth photo.
- **The customer collages fight the real photos.** Line 1127 says they are real customers. The grids show the same faces reused, banners that do not spell Best Solution, and hands that do not look photographed. Pull them. The real booth pictures (`booth-live-demo.webp`, `booth-indoor-display.webp`, `booth-outdoor-customers.webp`, `booth-team-welcome.webp`) can carry "come see us."
- **Bottle photos disagree with the words.** Hero (`images/brand-lineup-violet.webp`): white bottles say Precious Metal Restoring. Shop card `images/b16L.jpg` and `images/bottle-c5l.jpg`: white bottle says Professional Jewelry & Glass. Show special `images/show100.jpg`: the large white bottle says Polishing. The page says the white bottle is C5, a metal lotion, not for costume jewelry, and the purple bottle is the one for glass and pearls. A buyer following the photo can use the wrong bottle on a pearl.
- **Guarantee is a sticker, not an action.** Put the sentence and the phone number on the card, next to Buy.
- **Shipping is "same or next day" with no arrival.** "Free shipping. Paid orders leave our place the same day or the next day" is honest. Add "Questions about a box already on the way? Call Justin." Do not invent a carrier promise.
- **Square's title is a stranger's nickname.** "Burgoo26- Frog & TJ" at the pay step looks like the wrong store. Fix the location name.
- **Other ways to pay need one honest line.** "Venmo, Zelle, and Cash App go to Justin Greco. That is the right place to send it. The name will not say Best Solution."
- **Speed of the first screen is fine.** On this pass the phone view loaded in under a second, about 205KB, six requests, no JavaScript errors. The HTML is 137KB. The image folder is about 16MB, lazy-loaded. The heavy part is the shop: ten JPEGs around 150 to 250KB each start loading as soon as the catalog is on screen, and the customer collages are about 430 to 490KB each. First paint is not the sales problem. The catalog still asks a phone on a fairground signal to download a lot of bottles before a choice is possible. Three cards would cut that.
- **Type is small in the wrong places.** Body text is 16px. The hero keyword is 11px on a phone (`styles.css` line 1032). The hero buttons compute at 12px (`styles.css` line 901). Trust-strip labels are 11px. The sticky bar and the Add to Order buttons are a better size. Older buyers need the Buy button and the phone number at 18px or so, in normal case, not small capitals.
- **Sticky CTA exists and points at the wrong job.** It is the right idea. Change the label to "Buy the $55 set" before anything is chosen, and to "Pay $55" after a card is chosen, and scroll to the form, not the faces.

## 5. SEO for "jewelry cleaner" and "jewelry polish"

### What the pages say now

| Page | Title | H1 |
| --- | --- | --- |
| `/` | Jewelry Polish Safe on Opals and Pearls \| Best Solution | Small: "Jewelry polish safe on opals and pearls." Large: "Like the Day You Got It." |
| `/how-to-clean-opals-and-pearls/` | Jewelry Cleaner Safe for Opals and Pearls \| Best Solution | Jewelry cleaner safe for opals and pearls |
| `/how-to-clean-gold-jewelry/` | How to Clean Gold Jewelry \| Best Solution | How to clean gold jewelry |
| `/how-to-clean-silver/` | How to Clean Silver \| Best Solution | How to clean silver |
| `/glass-polish/` | Glass Polish for Eyeglasses and Mirrors \| Best Solution | Glass polish for eyeglasses and mirrors |
| `/faq/` | Jewelry Polish FAQ \| Best Solution | Jewelry polish questions |
| `/guides/` | Jewelry Care Guides \| Best Solution | Jewelry care guides |

The homepage title is a good long-tail title. It is a weak title for the head terms. "Jewelry cleaner" appears in the meta description and in the subhead, and once in the stones section ("A jewelry cleaner safe for opals and pearls", around line 765). It is not in the title and it is not the large headline. The large headline is a slogan.

Schema on the homepage (`index.html` lines 49 to 77) lists the polish from $15 to $35 and C5 from $20 to $30. The real catalog runs from $15 to $100. `offerCount` is 4 for the polish and 2 for C5, which counts single bottles and ignores the sets. There is no review schema and no star rating a search result can show. FAQ schema is present and matches the on-page FAQ. That part is fine. The sitemap lists all seven URLs. `robots.txt` allows the site.

### Gaps

- No page is built to rank for the plain queries "jewelry cleaner" and "jewelry polish." The opal page is the closest, and it is a narrow safety question.
- The guides page says the short pages "repeat the directions from the main page" (`guides/index.html`). Gold is about 480 words including the header and footer. Silver is about 470. Opals about 430. Glass about 360, and its how-to is a single step: spray it. Thin copies do not win those queries, and they do not give a new reader a reason to buy the right bottle.
- The opals page correctly says never soak old opals or pearls, then sends the reader to the full catalog, where the white lotion is a hero product. The buy link on that page should be the purple polish only.
- `llms.txt` says the polish is good in ultrasonic cleaners. The public pages never say that. The ultrasonic icon is drawn in the SVG sprite and never used. Leave it off the site until you are willing to say it on the page.
- Facebook is the only `sameAs` profile. Zero reviews there. No Google Business link in the footer.
- LocalBusiness schema names Mark Martone as founder and gives city and state only. Fine for privacy. The person who answers the phone is Justin. The contact block already explains that. The schema can say Justin answers orders.

### Replacement titles and headlines

Homepage title: Jewelry Cleaner and Jewelry Polish | Best Solution

Homepage meta description: Best Solution is a jewelry cleaner and jewelry polish used at fairs since 1985. Safe on opals and pearls. No ammonia, no acid, no grit. Free shipping. Call 414-213-0084.

Homepage H1, in the large size: Jewelry cleaner and jewelry polish, safe on opals and pearls.

Keep the opals title as it is. Change its last button from "Shop Best Solution" to "Buy the purple polish, $25" and link it to that bottle, not to the mixed catalog.

Gold H1 can stay. First sentence replacement: "Use the white bottle on solid gold to lift tarnish. Then spray the purple polish and rinse. The white bottle is not for costume jewelry."

Silver, same pattern, with silver and sterling named in the first sentence.

Glass title can stay. The how-to needs the missing steps: spray, wipe with a soft cloth, and for eyeglasses let it dry and buff. One line on what not to do is enough. Then a button for the $20 glasses set and a button for the $25 polish.

Guides H1 replacement: How to clean jewelry with Best Solution.

Add a short block on that page that answers the head terms in plain text: Best Solution is a jewelry cleaner and a jewelry polish. The purple bottle is the cleaner and polish for stones, metal, and glass. The white bottle is for tarnish on real metal. Then link to gold, silver, opals, and glass.

Fix the product schema so the high price is 100 and the offer count includes the sets, or list one Product per bottle with its real price. A search result that shows "$15 to $35" while the set people should buy is $55 is the wrong invitation.

## 6. Notes that are not in the top 10

- README.md still describes an older store: shipping quoted after the order, and combo prices that are not the live prices ($55 listed there for 32 oz plus large C5, which is $60 on the site). Do not "correct" the website from the README. Update the README later so nobody ships the old prices by mistake.
- The cart tax math for the $55 set in Wisconsin is $3.03, total $58.03. Square applies 5.5% on its side for the exact-amount link. The typed-amount backup asks the customer to enter that figure by hand.
- Contact "Phone / Text" is a `tel:` link. The footer Text link is `sms:`. On a phone, both are useful. On a computer, Text does nothing visible. Point Text at the same `tel:` link, or at `mailto:`.
- "In the Beginning" is a nice piece of family history and a bad neighbor for a pay button. It can live on its own page.
- Reviews that name Alivia, TJ, and the rest are a gift for those people. They are a poor first screen for a stranger. Keep them. Move six result-first quotes above them: the earring, the glasses that would not fog, the mother's pearls, the silver tea set. Cut nothing that a salesperson's customer might look for. Just stop leading with the nickname.

## How this was checked

Live site, Chrome, 390x844 and 1280x900. Tapped the menu, Shop, Build Your Order, the $100 shortcut, Add to Order on the $55 card, Go to Cart, empty submit, Wisconsin and Illinois totals, and the card choice. Did not submit the order form, so no email went to Justin. Called the Square checkout function once with a $15 bottle to see if card pay returns a real link. It does. Opened that link and the older custom-amount link. Checked Venmo, Cash App, and Facebook. Requested all seven pages and the icon files. Compared the homepage HTML to git `f61b1dc`.
