# NextCustomer · free marketing kit for local service businesses

Live at https://nextcustomer.pages.dev. (The repository is still named `starterkit`, the app's earlier working name.)

One file: `index.html` (about 474 KB, the 2027 edition). No login, database, tracking, AI, paid APIs, or outside requests. The fonts are built into the file, so the page works the same on every phone and never loads anything from another server.

## 2027 edition
Adds six seasonal and goal campaigns (each with an optional confirmed date or fact that flows into captions and messages), three illustrated print templates (Coffee, Citrus, Bloom) shown in an **Explore templates** gallery, a headline font choice, and **Download all** as a ZIP made on the phone (post, story, before/after when used, and `textos.txt`/`texts.txt`). Everything below still applies, and nothing is sent anywhere.

## What an owner gets
- **Post (1080 × 1350 PNG)** in 4 styles (Editorial, Poster, Grid and Luxury Editorial), with 5 color sets, an editable headline and call to action, and their own logo or photo if they add one.
- **Story (1080 × 1920 PNG)** in the same style. Text stays out of the areas Instagram covers at the top and bottom.
- **Luxury Editorial** is the quiet, premium style for realtors, med spas, estheticians, photographers, interior designers and boutique fitness. It is a centred serif layout with lots of white space. With a photo it is photo-led; without one it becomes an elegant card with the owner's monogram or logo. It uses the same 5 color sets, softened. Design notes and review sheets are in `qa/luxury-editorial/`.
- **Before/after**: a separate image layout for two genuine owner-provided photos, with permission from the client. Photos used for this layout are not saved to the device by the app.
- **Bio**: an Instagram bio (150 characters or fewer) and a longer "About" for a Google Business Profile or Facebook page.
- **5 customer messages**: introduction, estimate follow-up, appointment reminder, review request (no incentives, and it asks everyone, not only happy customers) and referral request.
- **Week 1**: 7 post ideas, each with what to post, how to shoot it on a phone and a starter caption.
- **Goal for the week (optional)**: above the tabs, the owner can tap **Sell now** (*Conseguir clientes*), **Show proof** (*Mostrar mi trabajo*) or **Build brand** (*Darme a conocer*). Each goal gives its own 7-day plan, phone how-tos and starter captions, plus its own headline and call-to-action ideas for the graphics:
  - **Sell now**: specific services, how to get a quote, real openings, what affects the price, what to expect, an easy way to book.
  - **Show proof**: the owner's own finished-job photos, a real before & after, process clips, close-ups, real customer words (only with permission), and honest fallbacks when there are no photos or reviews yet.
  - **Build brand**: who's behind the business, a useful tip, what they really do differently, their part of town, a day on the job, a myth cleared up, and the real reason behind the name.
  - A headline or call to action the owner typed is never replaced, and the bio and messages stay the same. Tapping the chosen goal again goes back to the general plan, which is exactly the kit as it was before goals were added. Nothing is invented: prices, openings, reviews and results are [blanks] for the owner's real details. See `qa/goals/COMPARISON.md`.
- Everything is available in English or natural Mexican Spanish (*usted* with customers). Service types: house cleaning, landscaping, mobile detailing, pressure washing, handyman, or anything else the owner types in.

## Using it on Android (owner instructions)
1. Open the link in **Chrome**. Links opened inside Instagram or Facebook can't save files; if that happens, the page shows a banner telling the owner to tap ⋮ → *Open in Chrome*.
2. Type your business name and tap what you do. Everything else is optional.
3. Tap **Make my kit**.
4. Optional: under **Your goal this week**, tap what you need most right now. Your headline ideas and Week 1 change to match; tap it again to go back.
5. On **Graphics**, pick a style and colors, then tap **Save image** (it goes to your Downloads folder) or **Share** (uses Android's share sheet where supported; if sharing fails, save the PNG and attach it manually).
6. On **Bio**, **Messages** and **Week 1**, tap **Copy** and paste wherever you need it. Fill in anything shown in [brackets] before you send.

Your details are saved only on this phone, so the kit is still there when you come back. **Clear my info** at the bottom of the page erases it (tap twice).

**If the page opens with empty boxes or a "can't start in this viewer" notice:** the file was opened in Android's HTML Viewer, a file-manager or email preview, or a very old browser. These viewers block the app's JavaScript. Open https://nextcustomer.pages.dev in Chrome instead, or for a downloaded file choose *Open with → Chrome*. The notice says this in English and Spanish and links to ENM Studio. From the features it uses, the page needs Chrome or Android System WebView 69 or newer to start, and 76 or newer for **Download all**. This was checked by code analysis, not on old phones.

## Tests
Open the page with `#selftest` at the end of the address, for example `https://your-site.pages.dev/#selftest`. It runs 40 checks in your phone's browser and lists pass or fail for each:
- Every English string has a Spanish version, and every service type has complete copy.
- All 24 combinations of language × service × full or minimal details produce 5 messages, 7 ideas and a bio of 150 characters or fewer, with no "undefined" or broken blanks.
- No invented discounts, "free", "#1", "best", star ratings, "licensed/insured" or similar claims anywhere in the copy.
- Review requests contain no incentives and no "if you were happy" gating.
- Spanish headlines for typed-in services read correctly whatever the service's gender or number (for example *clínica*, *diseño*, *bienes raíces*).
- No contact details appear that the owner didn't type.
- Phone, handle, website and initials formatting work.
- The page policy blocks all network requests, and all 7 embedded fonts load.
- Long text shrinks to fit its box.
- 48 renders (4 styles × post/story × no image/photo/logo × EN/ES, with a very long name and service area) all draw inside their safe areas.
- Luxury Editorial gets 50 more renders: EN/ES × post/story × no image, landscape or portrait photo, transparent or solid logo × normal, long and maximum-length details. These checks confirm that:
  - text stays inside the safe area and side margins, never on the photo, and nothing is cut off;
  - on a 360 px wide phone the contacts show at 12 px or more, the call to action at 11 px or more and service · area at 10 px or more;
  - it draws only text the owner typed;
  - edited headlines and calls to action appear;
  - built-in headlines break naturally in both languages;
  - every palette stays muted and readable (WCAG AA);
  - logos are trimmed to their mark;
  - the style is listed in both languages.
- Exports (Luxury included, with and without a photo) are real PNGs at exactly 1080 × 1350 and 1080 × 1920.
- Marketing goals get 9 more checks:
  - all three goals are named in both languages and suggest their own headlines and calls to action;
  - every goal × service × language × full or minimal details (72 combinations) makes 7 complete ideas, none repeated, with no broken blanks;
  - the three plans share no idea, how-to or caption with each other or with the general plan, and each mixes at least 5 kinds of post (photo, video, carousel, Story, slides, app graphic, screenshot);
  - no invented discounts, prices, urgency, testimonials, results, ratings or credentials, and customer words only ever appear as [blanks];
  - Spanish uses *usted* and *del*/*al*, and typed-in services of any gender or number read correctly;
  - goal headlines and calls to action are drawn in full inside the safe area in all 4 styles, and break naturally in Luxury;
  - a headline or call to action the owner typed is never replaced, and the bio and messages are the same for every goal;
  - with no goal, or a saved value the page doesn't know, the kit is exactly the original.

Latest automated run: 31/31 built-in self-tests and 70/70 headless checks pass (`qa/run-checks.cjs` in Chromium at 320, 360 and 412px, English and Spanish). The headless checks cover the full owner flow with the Luxury style: pick it, edit, save both images, upload a photo and two logos, and reload. They also confirm that the other styles are pixel-identical to the previous version. An earlier pass, before Luxury was added, also covered the full flow in desktop Chrome at phone sizes: fill in the form, try all 3 styles, save, upload a photo and a logo (each was detected correctly), switch to Spanish, use every tab, reload, and confirm the details persist. Sharing to installed Android apps and real camera uploads still require manual phone testing.

Release run, 2027 edition (14 Dec 2026, headless Chromium with Android phone emulation):
- `qa/run-checks.cjs`: 170/170 against the reviewed 2027 build as baseline. All graphics are pixel-identical and all copy is identical.
- Against the previous production page: 168/170. The 2 differences are the intended About opener and Day 6 wording changes.
- `#selftest`: 40/40.
- `qa/owner-flow.cjs`: 75/75 (25 checks on each of Pixel 7, Galaxy S24 and Galaxy S9+).
- `qa/android-startup.cjs`: 10/10 over http and file://.
- 144 campaign combinations make complete copy, and 2,016 renders across 7 styles × post/story all succeed.

Developer checks (optional, on a computer with Node and Playwright):
- `node qa/android-startup.cjs` opens the page the ways an Android phone can fail: JavaScript off, blocked storage, older WebView APIs missing, an error during startup. Each must either start the app or show the bilingual notice, never an empty form. `--file` opens it as a file, and `--url` checks a deployed copy.
- `node qa/owner-flow.cjs` runs the 2027 owner workflow on three emulated Android phones: templates, Citrus, Spanish, a campaign with a date, edits that survive a reload, Copy, the ZIP (CRCs, PNG sizes, texts), photo and before/after, the three weekly goals, English, the ENM Studio link and the two-tap clear. `--url` checks a deployed copy.
- `node qa/run-checks.cjs` runs the self-test plus the real owner flow, uploads and exports in headless Chromium.
- `node qa/contact-sheet.cjs` redraws the review sheets.
- `node qa/phone-view.cjs` exports a sample post and story through the app and shows them at real phone width.
- `node qa/goal-compare.cjs` writes the three-goal comparison for one fictional business (`qa/goals/`).

See `qa/README.md`.

## Deploying (recommended: Cloudflare Pages)
It's a static file, so any static host works. Cloudflare Pages is free and fits the pages.dev setup you already use.
1. This project is hosted in the existing GitHub repository `mataindustries/starterkit` with `index.html` and `_headers` at the root.
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, then choose the repo. Leave the build command empty and set the output directory to `/`.
3. You get a `*.pages.dev` URL; you can add a custom domain later. `_headers` repeats the page's privacy policy as real HTTP headers and prevents other sites from embedding the page in a frame.

Keep Cloudflare Web Analytics turned off for this project. The page policy would block it anyway, and the promise is no tracking.

The app only needs `index.html` and `_headers`. The `campaigns/` and `qa/` folders are for production and review and are not used by the page.

## Editing the copy
All wording is in the `<script>` near the top of the file: `UI` holds the interface text, `SV` holds per-service headlines, descriptions and post-idea details, and `CTAS` holds calls to action. `buildCopy()` assembles the bio, messages and ideas. `GOALS` holds the three marketing goals (names, hints, headline and call-to-action ideas), `goalIdeas()` writes each goal's Week 1, and each service in `SV` also has a Sell headline (`sell`), example services (`menu`) and a work step to film (`step`). Edit in `index.html`, then run `#selftest` again.

The graphics styles are the drawing functions `tEditorial`, `tPoster`, `tGrid` and `tLuxury`, listed in `TPL`. Owners' phones save the chosen style by its position, so add new styles at the end.

## Real Android launch gate
Before sharing publicly: run `#selftest` in Android Chrome, export and open a post and Story, test sharing/cancel/fallback with installed apps, upload gallery and camera images, review Spanish outputs, confirm settings survive reopening Chrome, test the before/after layout, try the Luxury style with a real photo and a real logo, and pick each goal and read its Week 1 in both languages.

## Rollback
Production is the `main` branch, deployed by Cloudflare Pages. The page before the 2027 edition is tagged `pre-2027-production` (commit c8ed869).

To roll back, use either of these:
- In Cloudflare, go to **Workers & Pages → nextcustomer → Deployments**, open the previous production deployment and choose **Rollback to this deployment**. This takes effect at once and needs no Git change.
- Revert the 2027 merge commit on `main`.

## Known limits
- Some Samsung phones save photos as HEIC, which Chrome can't open. The app shows a message asking for a JPG or PNG.
- In Stories, no text goes in the bottom ~340 px because Instagram's reply bar covers it. Luxury lets its photo run underneath.
- Fonts: Inter, Inter Display, Lora and Cormorant Garamond are used under the SIL Open Font License 1.1 and subset to Latin characters. Other scripts fall back to the phone's own fonts.

NextCustomer · Made with ENM Ventures.
