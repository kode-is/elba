# elba.no rebuild — handover

A static Next.js recreation of www.elba.no, built from a scrape of the live
site (`docs/scrape/*.json`, `docs/reference/*.jpg`). `npm run verify` diffs
every route's visible text against the live site; at the end of Task 11 all
26 routes pass with `missing=0`.

Since 2026-09-18 the site also departs from live on purpose in three places —
Produkter as its own item, a catalog search, a new breadcrumb and a site-wide
search palette (deviations 6-9 below; spec `docs/superpowers/specs/2026-09-18-produkter-catalog-search-design.md`).
`npm run verify` still passes 26/26 with those recorded in `scripts/verify.mjs`.

---

## Still needs you or Hlynur

1. **Resend (contact form) — working; switch the recipient before launch.**
   `RESEND_API_KEY`, `EMAIL_FROM` and `CONTACT_TO` were added to the Vercel
   project for **Preview** and **Production** on 2026-09-19, and one real send
   was exercised that day from the PR #2 preview's `/kontakt-oss`: the form
   showed its success message and the mail arrived in the inbox (not spam),
   from `elba@elba.no`, subject `Henvendelse fra elba.no – <navn>`, reply-to
   the visitor's address. **`CONTACT_TO` pointed at Einar's address for that
   test — set it to `elba@elba.no` (and redeploy) before go-live.** Update
   2026-09-22: `CONTACT_TO` was re-created on 2026-09-20, a day after the
   other two, which suggests it was switched — but its value is encrypted and
   was not read, so confirm it now that elba.no is live and real customer
   mail is flowing. There is
   still no `.env.local`, and the variables are not set for the Development
   environment, so a local `npm run dev` shows the friendly failure message
   instead of sending.
2. **Re-run the sub-category scrape when Elba edits products.** The tabs live
   only in the Framer project (`https://global-curiosity-381133.framer.app`),
   which is still the content source — `www.elba.no` now serves this rebuild.
   After any change there: `npm run scrape-subnav && npm run fetch-subnav-images
   && npm run gen-produkter`, then `npm test`. Both scripts are idempotent.
3. **One more send after the `CONTACT_TO` switch**, to confirm the mail lands
   in Elba's own inbox.
3. **Review the success/error copy.** Ours is new — live's Framer form shows
   its own strings. Success: "Takk! Vi har mottatt henvendelsen din og svarer
   så snart vi kan." Errors: "Vennligst fyll inn navn.", "Vennligst oppgi en
   gyldig e-postadresse.", "Vennligst skriv en melding."
4. **Review the new Norwegian UI strings (Hlynur).** The catalog search and
   the new breadcrumb/nav carry copy that is ours, not live's: `Produkter`
   (nav, footer, home heading), `Se alle produkter`, `Søk i alle produkter`,
   the placeholder `Art.nr., gjenge, dimensjon, materiale …`, `Søk`,
   `Kategori`, `Materiale`, `Forsinket stål` / `Syrefast` / `Messing`,
   `Viser N av 215 produkter`, `Nullstill`, `Ingen treff`, `Finner du ikke det
   du leter etter? Ta kontakt, så hjelper vi deg.` and the breadcrumb's
   `Hjem`. The search palette adds: `Søk`, `Søk etter produkt, art.nr.,
   artikkel eller side …`, `Lukk søk`, the group names `Produktkategorier` /
   `Produkter` / `Artikler` / `Sider`, `N av M`, `Se alle N treff i
   produktkatalogen` / `Se treffet i produktkatalogen`, `Art.nr. …`,
   `<Kategori> – på forespørsel`, `N produkter`, `Laster søk …`, `Kunne ikke
   laste søket. Lukk og prøv igjen.`, `Ingen treff for «…». Prøv et annet
   søkeord, eller ta kontakt.`, the category-page search label `Søk i
   <Kategori>` with placeholder `Søk i <Kategori> — art.nr., gjenge,
   dimensjon …`, the palette group `Underkategorier` with `ikke i
   nettkatalogen – ta kontakt`, and the key hints `naviger` / `åpne` / `lukk` /
   `eller / åpner søket`. (Live's own per-table `Search…` box, pager and CSV export are still
   not reproduced — the catalog search on `/produkter` replaces the need.)
5. **Team portraits.** Live put the same silhouette
   (`/images/om-oss/06-ccdd026b.png`) on every team member. The cards now show
   initials instead (see 23); real portraits can drop straight into `image` in
   `lib/team.ts` whenever Elba supplies them.
6. **The favicon SVG is a JPEG in an SVG wrapper.** `app/icon.svg` is a
   1280×1280 `<image>` element holding a base64 JPEG (117 KB), which is what
   the brand kit provided. A real vector mark would be smaller and sharper —
   `public/logos/elba-logo.svg` is the true vector logo if you want it
   redrawn as an icon.
7. **Higher-resolution photos.** Every photo on the site is the original
   Framer asset from the scrape, so nothing is upscaled — but the Drive
   folder **"ELBA AS / Mynda album"** (id `19yuCLJy3vGOx91B-qCM7yE-11vA5LgpO`;
   subfolders `Myndir/Anlegg` `1KgirKqq41pKtvl6VEJsZZPEn2CQ3O0t7`,
   `Myndir/Industri` `1luyMT1P5bCiKVE-4HM2BfIiSgGCze2UI`, `Industri Carousel`
   `1PtXpBowZ1kf_BZYz2nzKR3204yZsEfKW`, `Myndir af produkter`
   `1-rrfrxSuWIz2zaoIAeA0h23IknuwHFXT`) may hold larger originals of the same
   shots. The files are too big to move through the Drive tool, so the swap
   is a local job: drop the folder on this machine, and for each Drive photo
   that is *clearly the same shot at a larger pixel size* (same subject, same
   crop — nothing ambiguous), save it next to the scraped file with a
   `-hires` suffix, point the page at it, and add
   `{ swappedFrom: <original URL>, driveId: <id> }` to that row of
   `docs/asset-manifest.json`.
8. **Alt text.** 159 of the 188 scraped assets have no alt text on live, so
   they are rendered with `alt=""` (decorative). Anything that carries real
   meaning for a screen reader needs a written alt — the images on
   `/produkter/*` and the article photos are the ones worth doing first.
   A handful of the alt texts live *does* carry are leftovers from Skralli
   (the Icelandic site this Framer template was cloned from) or its own
   stock-photo template, copied verbatim since we never touch scraped copy:
   `Snjókeðjur, Hlífi- & festibúnaður` (Icelandic — `app/(site)/produkter/page.tsx`,
   `components/ServiceCards.tsx`), `Aðstaða` on both `/om-oss` photos
   (`app/(site)/om-oss/page.tsx`), and the English `Kitchen installation`,
   `Bedroom work`, `Interior work` and `Discover` (`app/(site)/anlegg/page.tsx`,
   `app/(site)/industri/page.tsx`, `app/(site)/artikler/page.tsx`) — none of
   them describe the photo they're on. Same class of issue as the rest of
   this item; Hlynur to supply real Norwegian alt texts for all of it.
9. **Vercel production + DNS — live since ~2026-09-21.** Verified
   2026-09-22: 1.1.1.1, 8.8.8.8 and 9.9.9.9 all resolve `www.elba.no` to the
   CNAME below; `https://elba.no` and `http://www.elba.no` both 308 to
   `https://www.elba.no`; the Let's Encrypt certificate is valid to
   2026-12-19. The Framer site can be unpublished whenever Elba is ready.
   Since the switch, `scripts/verify.mjs`'s `LIVE` (`https://www.elba.no`) is
   **this site's own production**, so `npm run verify` now checks a branch
   against production rather than against the Framer original — which is
   still at https://global-curiosity-381133.framer.app if a faithful-copy
   comparison is ever needed again. Original notes:
   The Vercel project `elba` (team **Kode Solutions**, scope
   `kode-solutions-44807b0f`, linked to `kode-is/elba`) deploys `main` to
   production; the public production alias is https://elba-pi.vercel.app
   (deployment URLs themselves sit behind the Vercel login). On 2026-09-20
   `www.elba.no` and `elba.no` were added to the project, with `elba.no`
   redirecting (308) to `www.elba.no` — the canonical origin `lib/seo.ts` and
   `app/sitemap.ts` already use. DNS for elba.no is hosted at hyp.net
   (Domeneshop) and still points at Framer. To go live, change **only** these
   records there:

   | Type | Name | Now (Framer) | Change to (Vercel) |
   | --- | --- | --- | --- |
   | A | `@` | `31.43.160.6` | `216.150.1.1` |
   | A | `@` | `31.43.161.6` | `216.150.16.1` |
   | CNAME | `www` | `sites.framer.app.` | `2f8a7504558d2c43.vercel-dns-016.com.` |

   Leave the nameservers and every mail record alone: `MX` and the SPF/`MS=`
   TXT records (Microsoft 365), `_dmarc`, and Resend's `resend._domainkey` and
   `send.elba.no` records. Vercel issues the certificates by itself once the
   records resolve; `vercel domains verify www.elba.no --scope
   kode-solutions-44807b0f` reports the state. Before the switch: set
   `CONTACT_TO` to `elba@elba.no` and redeploy (item 1). Keep the Framer site
   published until the new records have propagated.
10. **No captcha or rate limit on the contact form.** `app/actions.ts` only
    has the honeypot field (`website`) — nothing stops a scripted flood of
    submissions. A Vercel Firewall rate-limit rule or a per-IP throttle in
    `submitContact` is the suggested follow-up once the form is live.
11. ~~**Confirm the stat-counter numbers.**~~ **Answered.** The four
    home/`om-oss` counters were originally read off live's own count-up
    animation wherever it visibly settled (184 / 14 / 10984 / 5984), which
    was never a deliberate choice — live's server-rendered HTML bakes in a
    different baseline again (180 / 10 / 10980 / 5980). ELBA has now
    confirmed the real figures, and `lib/stats.ts` ships them:
    **200+ montasjer i året, 30 års erfaring, 11000+ artikler på lager,
    6000+ fornøyde kunder.** These intentionally differ from live, so
    `scripts/verify.mjs` lists them as expected local-only text.
12. **`CurrentYear` hydration note.** `components/CurrentYear.tsx` derives
    its server snapshot from the module-load year (`BUILD_YEAR`), so right
    after a New Year — before the next redeploy — the console will show one
    hydration warning as the client corrects to the real year; it then
    self-corrects on the following render, so it's cosmetic. The follow-up,
    if it's worth doing, is inlining the build year via a build-time env var
    instead of computing it at module load.
13. **Two products' data changed upstream — worth confirming with Elba.**
    The sub-category tabs were re-scraped from the Framer project on
    2026-09-22 (`npm run scrape-subnav`, `npm run fetch-subnav-images`,
    `npm run gen-produkter`). Nine of the eleven pages' first tabs came back
    byte-identical to what was already shipped, which is what validates the
    scrape — but two did not, because Elba edited them in Framer after the
    original scrape:
    **banjokoblinger** went from one eight-row table (`04013210706` …) to five
    tabs whose first holds two rows (`953149564`, `953149565`), and
    **skottgjennomføring**'s six rows gained `SW2`/`L1` columns under new
    article numbers (`04014721006` … in place of `11643140` …). This site now
    shows Framer's current data; `scripts/verify.mjs` lists the replaced values
    as expected so the comparison against the older production build still
    passes. Worth a word with Hlynur that the replacements are the intended
    ones.
14. **Four tabs duplicate another tab's content in Framer** — checked directly,
    including the drawings: banjokoblinger's "Banjokobling utv./innv." shows
    the same table and images as "Banjokobling", and skottgjennomføring's
    "90 grader" the same as its first tab. That is how the source site behaves,
    so it is reproduced faithfully; Elba presumably has not finished filling
    those two in.

15. **Review the Protega / brannslukking copy before it goes live (Hlynur).**
    `/brannslukking` and the Protega bands on `/`, `/anlegg` and `/industri`
    are all new Norwegian copy, written from ELBA's own Protega material on
    OneDrive (`Leverandør ressurser/Protega/Salgsmateriale`: the ELBA-branded
    sales brochures and Protega's sales training for ELBA). Everything is in
    `lib/brannslukking.ts` plus the section intros in
    `app/(site)/brannslukking/page.tsx` and the three `ProtegaBand` calls.
    Claims worth a second look against what Protega will stand behind:
    **"utløses mekanisk"**, **"10 år driftslevetid"** (brochures, see 21),
    **CE · R107 · ISO 9001** (training, "in place today"), the
    **flashpoint/autoignition figures** (Diesel 55/225, motorolje 205/315,
    girolje 200/390 °C — training), the **"Turbo og eksos" band drawn from
    300 °C** on the heat scale (ours, illustrative, no number shown), the
    **1–100 kg** cylinder range, the **6/12-month inspection with
    certificate** and **10-year hydrostatic test** (General brochure), and the
    handheld/sprinkler comparison table (training). Deliberately left out:
    Protega's named customers (BYD, DP World, Umicore, Satema, Veidekke), the
    "100 % activation" claim, insurance-premium savings and the tunnel legal
    requirement — add them only if Protega confirms they may be used.
16. **Photos on `/brannslukking` (Hlynur).** From the ELBA brand folder
    (`skron-clanker/elba/ELBA - Brand Folder/Photos and Media`, incl. "Our
    segments" and one "People" shot — the montør photo in "Montert av ELBA",
    back to camera, no name or customer shown) and Protega's own installation
    and product photos (OneDrive `Leverandør ressurser/Protega/Installasjons
    bilder`, `Downloads/ELBA/.../Marketing images`). Resized to WebP in
    `public/images/brannslukking/`. Several Protega photos are of Dutch
    customer installations (Volvo L220H, Oxbo, Citizen CNC, a bus); they show
    no customer names, but confirm Protega is happy for ELBA to use them. The
    product cylinder carries Protega's own label in the photos — that is the
    product, and is left as is; the site uses no Protega logo files.
17. **`npm run verify` will flag the Protega additions until they are in
    production.** `/brannslukking` is in `ROUTES` (so the sitemap lists it),
    and `verify` compares against production, which does not have it yet — the
    route and the new home/`/anlegg`/`/industri`/`/tjenester` text will show
    as `missing`/`extra` until this branch is deployed, after which production
    *is* this content again.
18. **Review the rewritten `/anlegg` (Hlynur).** The page is built around two
    animations (deviation 12) and most of its copy is new — all in
    `lib/sentralsmoring.ts` and `app/(site)/anlegg/page.tsx`. It went through
    a five-way review on 2026-10-18 (industry veteran, fact-check, imagery,
    language, brand). Fixed then; still for ELBA to confirm:
    - **No makes are named on the page.** The parts section ("Deler til
      smøreanlegget", `PARTS` in `lib/sentralsmoring.ts`) is general: pumps
      and pump parts "fra flere produsenter" and dividers lead to a request
      (/kontakt-oss), fittings, hoses, grease and filling equipment link to
      their catalogue categories. The pump in the drawing is still modelled
      on an EP-1, and the earlier product facts (EP-1/MX-F) are no longer on
      the page. When the new pump range can be named, add it here.
    - **How ELBA wires the pump.** The FAQ says the controller is wired to the
      ignition so the pause only counts while the machine is on, and "smører
      ikke når maskinen står". Correct for how ELBA installs? (Lincoln/BEKA
      controllers can also count engine-run signal or strokes.)
    - **Manual greasing is told as the OEMs prescribe it**: once at shift start
      (Cat: bucket linkage every 10 service hours or daily, more often in wet
      or sandy work), grease until clean grease shows at the seals. The chart
      is an illustration (no figures): the manual curve overshoots into
      "for mye" right after the gun while the surplus is pushed out at the
      seals (shown as waste on the machine), settles into the band within
      about an hour, and thins through the day; one hard-to-reach point (stikkesylinder, fot) is
      skipped in the round. No claim that central lubrication uses less grease.
    - **"Styring og overvåking"** describes the new pump generation without
      naming it (`PUMP_FEATURES` in `lib/sentralsmoring.ts`): built-in
      controller with display and app over Bluetooth/wifi that works without
      internet, data and event log with low-level warning, CAN bus, up to
      three pumping elements (three progressive circuits), 0,6–4 cm³/min,
      350 bar, IP69K, −40 to +80 °C. Sources: the maker's product page
      (https://dropsavet.com/bravo-compact/) and its Agritechnica listing
      (https://digital.agritechnica.com/newfront/product/25675). No datasheet
      was published; confirm the figures with the supplier before launch.
      The divider cycle alarm and fleet overview remain ELBA's own offering.
      The photo (`07-74a78715.jpg`) is the Groeneveld-BEKA settings app.
    - **The drawing is simplified**: 12 points on a machine that has more (the
      page says so), svingkrans on the main divider, no quick coupler or
      tiltrotator. A FAQ on tiltrotator/hurtigkobling lubrication would suit
      Norwegian buyers if ELBA does it.
    - The home/`/tjenester` Anlegg card text changed from "Presis kontinuerlig
      smøring til din maskin" (live copy, but the system doses at intervals)
      to "Sentralsmøring for anleggsmaskiner"; the ExperienceSection stats
      now read "30 år" / "2000+" (also "30 år" on `/brannslukking`). `npm run
      verify` will report these until deployed, as in 17.
19. **Review `/flowmetere` — Kytola Instruments (Hlynur).** New page, not on
    live, linked from the Tjenester menu and the search palette. Copy in
    `lib/flowmetere.ts` and `app/(site)/flowmetere/page.tsx`, drawn from
    Kytola's datasheets on OneDrive (`Leverandør ressurser/Kytola`) and
    kytola.com. Branding as on `/brannslukking`: ELBA colours only, no Kytola
    logo or blue; "Kytola"/"Kytola Instruments" in text (Kytola's own
    spelling — not "Kytölä", which the 2026-11-24 LinkedIn draft in
    skron-marketing uses and should be corrected), "KYTOLA®" in the trademark
    line. Product photos are Kytola's, cut out of the datasheets
    (`public/images/flowmetere/`); hero is "Our segments/paper-cellulose",
    montør is "People/Sondre Borregaard2" (face in profile — swap if not
    cleared). Since the 2026-12 review the copy is neutral on the liquid and
    puts water first (see 21). Claims to confirm: **"over 20 år" with
    Kytola** (customer folders go back to 2000) and that ELBA sources **parts
    for older Kytola models**. The demo's flow figures are illustrative.
20. **The 2026-11 preview review (Hlynur, VALA comments 1–17 on the
    elba.no preview).** All dealt with; each commit names its numbers. Notes:
    - **`/industri`'s monitoring sections** (#16, `lib/industri.ts`) name
      Kytola and Assalub Lubemon on Hlynur's instruction. The product facts
      are general (a Kytola meter reads on its scale without power and can
      carry an alarm limit or signal output; Lubemon measures the grease
      delivered to each point and alarms on deviation); confirm them against
      the makers' datasheets, and add model names if ELBA wants them.
    - **Hammer lubrication** (#4) names BEKA Hamax on `/anlegg` (intro tile
      and a FAQ): hydraulically driven, on the hammer or carrier, chisel
      paste to the chisel bushing while the hammer runs. First make named on
      that page; check the wording against BEKA's own.
    - **"Rør" became "slanger"** throughout `/anlegg`'s copy (#2), except
      the parts group "Koblinger og rør", whose catalogue links are rørender
      and the like.
21. **The 2026-12 preview review (Hlynur, VALA comments 18–35).** All dealt
    with. Decisions worth knowing:
    - **#11, "10 års driftslevetid":** it is Protega's design life, not the
      pressure test. The ELBA-branded Mining, CNC, Trucks, Wind and
      Electrical cabinets brochures say "Utviklet for en driftslevetid på 10 år";
      the ten-year hydrostatic test is a separate requirement in the manual.
    - **#18, sideways scroll on phones:** the `sr-only` "Ja"/"Nei" labels are
      absolutely positioned and escaped the table's scroll box. Any
      `overflow-x-auto` wrapper around a table needs `relative`.
    - **#24, "uten strøm":** the page now says the system *utløses mekanisk*;
      nødknapp, varsling, motorstopp and varsellys are named as add-ons that
      use power.
    - **#27, "ikke korrosivt" in the comparison table:** Protega yes (its
      sales training and brochures), håndslukker "Varierer" (depends on the
      powder), sprinkler no (water rusts bare steel). The last two are ours,
      not Protega's; change them in `COMPARISON` if ELBA disagrees.
    - **#28:** nobody visits ELBA's workshop, so "verkstedbesøk" is gone and
      the copy says montering hos kunden eller ute i felt.
    - **#31, #33, #35, oil on `/flowmetere`:** the variable-area demo now runs
      on tetningsvann to a pump, the oval gear one on oil to a bearing.
    - **Dashes:** none in sentences on the new pages. "4–20 mA" and
      "30–1000 cSt" keep the short dash that Norwegian uses for ranges (#19).
22. **`/jobb-hos-oss` — recruitment page for montører (added 2026-11-24).**
    New page, not on the Framer original; linked from the footer, the search
    palette, the sitemap and `/llms.txt`. `elba.no/jobb` redirects (307) to it
    and keeps the query string, so the planned QR code on the Vei og Anlegg
    stand (April 2027) can point at `https://www.elba.no/jobb?kilde=vei-og-anlegg`.
    The application form (name + phone required, e-mail and a free-text "Litt
    om deg" optional, no CV) sends through Resend to the same `CONTACT_TO`
    inbox as the contact form, subject `Søknad fra elba.no – <navn>`.
    **Review before promoting it (Hlynur/Ronny):** the copy is ours. In
    particular the "Hvem vi ser etter" list (fagbrev a plus not a must,
    førerkort klasse B) and "Du starter ikke alene" (new hires go out with an
    experienced montør from week one) — keep or change them to match how ELBA
    actually hires. No pay, benefits or contract terms are stated on purpose.
    The hero photo (`/images/home/06-d6adc654.jpeg`) is only 800 px wide; a
    larger original from the Drive photo album (item 7) would sharpen it.
    `npm run verify` will report this route as failing until it is deployed,
    since production has no such page to compare against yet.
23. **The second 2026-12 preview review (Hlynur, VALA comments 36–40).** All
    dealt with:
    - **#36, team cards on `/om-oss`:** the black silhouette every card shared
      is replaced by initials. There are no portraits of the team in the repo;
      give a member an `image` in `lib/team.ts` and the card shows it instead.
    - **#37, `/jobb-hos-oss`:** the list is three short points. "Fagbrev er et
      pluss, ikke et krav" moved up into the sentence above it.
    - **#38:** Flowmetere has its own card on `/tjenester` and the home page.
    - **#39, the pump in the divider drawing:** stirrer and eccentric turn on
      one vertical shaft, the eccentric drives the plunger in the pump element,
      the relief valve sits on the element and the line starts there.

---

## Deviations from live (approved)

1. **`Senda!` → `Send`.** Live's contact button still carries the Icelandic
   template's label; ours says `Send` (`components/home/ContactSection.tsx`,
   `app/(site)/kontakt-oss/page.tsx`). This is the one place our visible text
   deliberately differs from live, and `scripts/verify.mjs` allows it.
2. **Footer "Artikler" link.** Live points that footer link at
   `/kontakt-oss`; ours points at `/artikler` (`lib/site.ts`, commented at
   the line).
3. **Article `<title>` suffix.** Every live article title ends in
   `— Skralli` (the Framer site was cloned from skralli.is); the generator
   rewrites it to `— Elba` (`scripts/gen-artikler.mjs`, locked by
   `tests/artikler.test.ts`).
4. **U+200B product URLs and the table widget.** Two live product URLs carry
   a leading zero-width space (`/produkter/​skottgjennomføring`,
   `/produkter/​lynfittings`). We serve the clean slugs and redirect the
   U+200B form (`app/(site)/produkter/[slug]/page.tsx`). The Framer table widget's
   own chrome (`Search…`, `Previous`, `Page X of Y`, `Next`, CSV export) is
   not reproduced — `scripts/verify.mjs` carries a `WIDGET_CHROME` ignore
   list for it.
5. **The hero e-mail/phone pills are real links.** Live's anchors have no
   `href`; ours are `mailto:` and `tel:` (text verbatim).

6. **Produkter is its own item, not a service.** Requested by Hlynur
   (2026-09-16): "Produkter" is a fifth main-nav item and a footer link, and is
   gone from the Tjenester panel and from the "Våre tjenester" cards on `/` and
   `/tjenester`, which now show Anlegg + Industri (`lib/site.ts`,
   `components/ServiceCards.tsx`). The home page gains a "Produkter" section at
   the top, directly under the hero (`components/home/ProductsSection.tsx`): the card's old line of copy, a
   search form and a pill per category. With five items the desktop nav no
   longer fits a 768px band, so it starts at `lg` (1024px); tablets get the
   hamburger menu.
7. **Catalog search on `/produkter`.** One search box plus Kategori and
   Materiale filter chips across all 215 table rows at once
   (`components/produkter/ProductCatalog.tsx`, logic in `lib/catalog.ts`,
   tests in `tests/catalog.test.ts`). It matches Art.Nr., category, table
   heading and every cell, ignoring case, `ø/æ/å`, `,` vs `.` and spaces
   (`04014701013` finds `0401 4701 013`, `M10x1` finds `M 10x1`); several words
   must all match. Until a search or filter is active the page shows the
   eleven category cards as before. State lives in the URL
   (`?q=…&kategori=a,b&materiale=x`), so searches can be shared, and the home
   section and every `/produkter/<kategori>` page carry a small form that
   deep-links into it. The page order changed to catalog → "Vi leverer" → "Et
   bredt produktspekter"; the copy itself is untouched. Material is derived
   from the table heading ("Forsinket…", "Syrefast…", "Messing") or the
   `Material` column, which covers 5 of the 11 categories — rows without a
   material only drop out while a Materiale chip is on.
8. **Breadcrumb band, as on kode-is/skralli-v2.** A full-width cream band
   directly under every hero with a text trail `Hjem › Produkter › Rørender`
   (muted ink, brand-red on hover, current page in black), rendered by
   `PageHero`'s `crumbs` prop (`components/Breadcrumb.tsx`). It replaces live's
   red house-icon-and-chevron trail inside each page's content column. The
   article trail still says `Artikle` (sic) — that is live's own copy.

9. **Site-wide search palette.** A search button in the header (every width;
   beside the hamburger below `lg`) opens a command palette over the pages,
   the eleven product categories, all 215 product rows and the five articles
   (`components/SearchPalette.tsx`, ranking and highlighting in
   `lib/search.ts`, tests in `tests/search.test.ts`). Modelled on
   kode-is/totus's search — `⌘K` / `Ctrl+K` — plus: `/` opens it too; ↑ ↓ Home
   End Enter walk the results; it is a native modal `<dialog>` with combobox
   semantics (focus trap, Esc, focus back to the button); matched words are
   highlighted; an exact Art.Nr. ranks first and "rørender" leads with the
   category rather than its thirty rows; each group shows six hits with an
   "N av M" count, and the product group ends in "Se alle N treff i
   produktkatalogen" → `/produkter?q=…`; before anything is typed it lists the
   categories and pages as shortcuts. A product row opens the `/produkter`
   catalog filtered down to itself. The index is a prerendered static file,
   `/search-index.json` (`app/search-index.json/route.ts`, ~90 KB, ~15 KB
   gzipped), fetched the first time the palette opens and warmed when the
   button is hovered or focused — nothing is added to the pages' own bundles.
   The page keywords in `lib/search.ts` (`PAGES`) are search-only and worth a
   look from Hlynur: add the words customers actually use.

10. **Sub-category tabs.** The pill row above a product's tables is a tab
    control on the original Framer site, and it works here too
    (`components/produkter/SubnavFilter.tsx`): `aria-pressed` buttons that show
    one tab's tables and hide the others, all of them server-rendered and kept
    mounted so the prerendered HTML carries the whole catalogue. The choice is
    in `?type=<slug>`; the header search has an `Underkategorier` group linking
    straight to a tab, and `/produkter` catalog rows are found by their
    sub-type. Each category page's own search box searches that category
    (`Søk i <Kategori>`).

11. **Fire suppression: Protega Solutions (2026-10-16).** ELBA now sells and
    installs Protega's automatic fire suppression, so the site gains a new
    service, which never existed on live: `/brannslukking` (in `ROUTES`, the
    sitemap and the search palette), a third entry in the Tjenester panel and
    a third "Våre tjenester" card (the grid is now three across from `lg`), a
    "Nyhet" pill in the home hero styled like its e-mail/phone pills, and a
    red Protega tile on `/` (directly below Produkter, which stays first under
    the hero), `/anlegg` and `/industri`
    (`components/brannslukking/ProtegaBand.tsx`).
    **It is in ELBA's brand, not Protega's** (Hlynur, 2026-10-16): red, white
    and black per the brand folder's Logo Cheatsheet, the site's existing
    cream/`surface` tokens, no Protega gold, hexagon or logo — Protega is
    named in text as the manufacturer only. The page is built from the
    existing components: `PageHero`, `FeatureTileGrid` (the three audiences,
    laid out as `/anlegg`'s intro), `StatsSection`, `FeatureCard`,
    `IconCardGrid`, `CheckList`, `StepCard` (new `tone="white"` for cream
    sections), `ExperienceSection`, `PhotoCollage`, `Faq`, `ContactCta`. New
    pieces are limited to what had no equivalent: `SegmentGrid` (FeatureCard
    style with live's overlapping red 55px badge), `HeatScale`,
    `ComparisonTable` (dressed as `SpecTable`) and `SuppressionDemo`, an
    animated direct/indirect drawing (a client component that only runs on
    screen and holds one still frame under `prefers-reduced-motion`), plus
    sparks drifting through the hero (`PageHero` gained a `decoration` slot
    for them). Icons are the ELBA brand set ("Graphics/Icons/SVG",
    incl. the Extinguisher icon) in `public/images/icons/brand/` and
    `segments/anlegg.svg`, painted by the new shared `components/BrandIcon.tsx`
    (which `IndustryStrip` now uses too). The nav itself is unchanged (five
    items), and so is the footer.

12. **`/anlegg` rewritten around a lubrication demo (2026-10-18).** Hlynur
    asked for the lubrication page to be rewritten with an animation in the
    spirit of `/brannslukking`'s suppression demo, drawn on BEKA EP-1 and
    MX-F parts on an excavator.
    - `components/sentralsmoring/LubricationDemo.tsx` plays one working day
      (07–15) in about a minute. The excavator's geometry is in
      `lib/gravemaskin.ts`: a 50-tonne class machine at CAT 350 proportions
      (6.9 m reach boom, 3.35 m stick, 5.4 m track) with a large GP bucket
      modelled on a Cat GP bucket (raked mouth, long floor, teeth ahead of
      the top lip, tip radius about 2 m), laid out in metres and solved as a
      linkage. `Machine.tsx` draws it; the upper structure is one plain
      rectangular body with panel lines and handrails. Neutral grey, branded
      lightly in ELBA red: a small wordmark on the counterweight (cropped from
      `public/logos/elba-logo.svg`), a thin stripe along the body and a
      pinstripe along the boom; no machine maker's livery.
    - The dig cycle (`lib/smoremodell.ts` `DIG_KEYS`) is planned as an
      operator digs: cut in at the far end, drag the stick in while the
      bucket curls, lift out curled with the stick pulled in, carry out to
      the spoil heap and open the bucket there; soil is drawn in the bucket
      and falls on the heap once the mouth tips past `SPILL`. The cut is
      planned by the tooth tip (ramp down at the far end, along the floor, up
      the near wall) and the trench (`TRENCH`) is that tooth path; the rest of
      the bucket rides inside the cut. `tests/gravemaskin.test.ts`
      checks that the bucket never passes through the stick or the ground,
      rests on its heel for greasing, empties only over the heap, and that
      the trench still matches the cut — change the keys and the trench
      together.
    - "Sentralsmøring": after each pause the pump runs, and while it runs the
      main divider on the upper frame (five points, three outlets combined
      into the feed up the boom) and the secondary divider on the boom (seven
      points, two outlets combined for the bucket pin) both cycle; lines run
      along the boom flanges and cross every joint at its pivot.
      "Manuell smøring": parked with the bucket flat in front of the tracks,
      one round with the gun, overflow on the machine, film thinning.
    - Under the drawing: an illustrative chart and the bucket pin in section
      (not to scale; the pin bears on its lower side in both modes).
    - `components/sentralsmoring/DividerDemo.tsx` is a schematic cutaway of a
      progressive divider: each piston's groove joins the inlet to the
      channel that drives the next piston (A→B→C→A), outlets 1–6, indicator
      pin on A, gauge and relief valve on the pump; "Tett utløp" stalls the
      block.
    - All three demos (incl. `/brannslukking`) share `components/demo/Demo.tsx`
      (status line, toggle, play control, steps, on-screen clock, phone
      scaling). They run only on screen, can be paused, hold one still frame
      under `prefers-reduced-motion`, and the status text changes per phase
      (tested to stay at least a second). Illustration colours are in
      `lib/illustrasjon.ts`; the grease amber is the one non-brand hue (also
      `--color-grease`), and red is kept for ELBA's curve and for faults.
    - `FeatureTileGrid` tile headings are now H3 (were H1, as on live) so each
      page has one H1; `ExperienceSection` stat values are no longer H2.

Two small additions of our own, for accessibility: a "Gå til innhold" skip
link, and `sr-only` labels on the contact-form fields. Both show up under
`extra` in `docs/verify-report.md`.

---

## Known differences from live (screenshot pass, Task 11)

Measured against `docs/reference/*.jpg` with local production screenshots of
`/`, `/om-oss`, `/anlegg`, `/produkter/rørender`, `/artikler/nytt-eierskap`
and `/kontakt-oss` at 1440×900 and 390×844. What was fixed is in the Task 11
commits; what is left:

- **Hero photo crop.** Framer stores a per-image focal point, which the
  scrape does not record: live renders the hero photo with
  `object-position: 31.5% 32%` on `/kontakt-oss`, `48.9% 9.4%` on `/anlegg`
  and `50.6% 12.3%` on `/artikler/nytt-eierskap` (and dead centre on
  `/om-oss` and `/produkter/rørender`). Ours centres every hero, so on the
  first three a different part of the photo is visible. Fixable by measuring
  `object-position` for all 26 heroes and passing it through `PageHero`.
- **Framer icon glyphs.** Three decorative glyphs come from a Framer icon set
  the scraper could not capture and are missing here: the red 55×55 badge
  overlapping each service card's photo (a bulldozer glyph on "Anlegg"), the
  red bookmark glyph at the right of home's "Få fast pris i dag", and the
  small red badge above the hero title on `/anlegg`. `PageHero` already has
  an `icon` prop for the last one.
- **Product tables are stacked, not paired.** Live puts a table that has its
  own images beside the next one in a two-column row — clearest on
  `/produkter/rørender`, where "Forsinket stål (Zn-Ni)" and "Syrefast
  (316 / V4A)" sit side by side under their own images. `ProductTables`
  stacks every table full width. Same content, same order, single column.
- **`/produkter/skruhylser`'s three-image group** renders 2 + 1; live shows
  two side by side with the third inset over the second.
- **`/produkter` card order.** The eleven product cards (now inside the
  catalog, in the 1240px band rather than live's 960px column) are a CSS
  `columns-3` masonry, so the browser's height balancing doesn't always put the same card
  in the same column as live. All eleven are present in scrape order.
- **Per-row tile widths on `/anlegg` and `/industri`.** Live's feature-tile
  rows aren't a uniform grid: rows 1 and 3 are 470/470 and row 2 is 388/552
  inside the same 960px column. Ours is an even two-column grid.
- **Inline italic/bold inside a paragraph.** Live italicises the article lede
  sentence with an inline element; the scrape only records whole-block
  `bold`, so that sentence renders upright. (The pull-quotes themselves now
  match live exactly: italic Inter 16px/1.8 in #999, indented 22px.)
- **`/etikk-og-ansvar`** lays its four cards out in a ~860px column
  (x=340..1200) on live; we use the full 1240px band there.
- **Product pages use the full band.** Live's product body column is 1200px
  (x=120..1320) against our 1240px — a 20px difference each side.
- **Tablet gutters.** Live's page gutter is ~20–30px between 768px and
  1024px; ours steps straight to 50px at the `md` breakpoint.
- **Footer address block.** Live sets those three lines at 18px/14.4px
  line-height; we use 18px with `leading-2`, which reproduces live's 36px
  row pitch but not the computed line-height.
- **Footer copyright year.** `components/Footer.tsx` is a statically
  prerendered server component, so `new Date().getFullYear()` would freeze at
  the build year forever. `components/CurrentYear.tsx` renders that same
  build year on the server (so the client's first render matches, with no
  hydration warning), then corrects it to the real year in a `useEffect` once
  mounted — the same client-side mechanism live's own footer uses (see the
  spec's "Footer year" note).
- **Two mobile headings are deliberately smaller than live.** Live keeps
  `/anlegg`'s "Nøkkelfunksjoner" and `/industri`'s "Industriell pålitelighet"
  at 50px on a 390px screen, where they break mid-word ("Nøkkelfunksjone /
  r" in `docs/reference/anlegg.mobile.jpg`); ours uses the 32px mobile
  section size every other heading on the site uses.
- **Product tables scroll inside their own box on mobile.** `SpecTable` keeps
  a `min-w-[560px]` table inside `overflow-x-auto`, so a wide table scrolls
  sideways within the page rather than reflowing; live's widget ships its own
  responsive mobile table instead.
- Two things in the reference screenshots are capture artefacts, not
  differences: the FAQ rows on `/anlegg` are open (the scraper expanded them
  before shooting), and the stat counters animate, so any screenshot taken
  mid-count shows different numbers. Some `*.mobile.jpg` references also end
  in a blank strip, which is a capture artefact too.
- **Checked and not a difference:** all six `/anlegg` and `/industri` key-
  feature badges are brand red on live today (70×70, 10px radius, white
  glyph) — an earlier note about a cream badge on "Økt sikkerhet" does not
  hold against the live page.
- **Checked and not a difference: `/404` (and any unknown path) has no
  footer, same as live.** Every real page route lives under `app/(site)/`,
  whose own layout renders the footer; `app/not-found.tsx` sits outside that
  group at the app root, so it (and every unmatched URL) renders through
  `app/layout.tsx` alone — header and content, no footer — matching live's
  own Framer 404 template.

---

## Typography, colour and layout (Task 11)

Everything in `app/globals.css`'s `@theme` was measured on the live site
rather than guessed. `scripts/measure.mjs` dumps the computed family, weight,
size, line-height and colour of every visible text element on a set of
routes; `docs/measure.txt` is its committed output for `/`, `/om-oss`,
`/anlegg`, `/produkter/fett`, `/artikler/nytt-eierskap` and `/kontakt-oss` at
1440px. `node scripts/measure.mjs --local` runs the same pass against
`http://localhost:3000`, which is how local and live were diffed element by
element.

- **Fonts.** Figtree for headings, leads and the industry strip; Inter
  (`font-ui`) for card titles, body copy, footer links, article text and
  table cells; **Satoshi is kept** — live really does render the stats band
  in it (digits Satoshi 700 64px `#eaecf0`, labels Satoshi 500 18px/28px
  `#d9d9d9`), and nothing else on the site uses it.
- **Type scale.** Role-named tokens (`text-section`, `text-card`,
  `text-label`, `text-sub`, `text-lead`, `text-body`, `text-cell`,
  `text-eyebrow`, `text-meta`, `text-stat`), each with a `-lg` variant
  holding the ≥768px value. Framer's line-height ratios: 1.2 display,
  1.25 section heading, 1.3 sub-heading, 1.4 card title, 1.6 card heading,
  1.9 body copy.
- **Colours.** `brand #c11e31`, `brand-soft #ffb6c1` (copy on the red tiles),
  `surface #f5f2ef`, `surface-cool #ebeef5`, `ink-muted #444` (all body
  copy), `ink-faint #919191`, `ink-quote #999`, `line #e0e0e0`,
  `table-head #f7f7f8`, `table-ink #111`, `stat-digit #eaecf0`,
  `stat-label #d9d9d9`. Headings are pure black, as live. No raw hex is left
  outside `@theme`.
- **Buttons have no hover colour.** Live fades the button to `opacity: .5`
  rather than darkening the red, so `--color-brand-hover` is gone and every
  button uses `hover:opacity-50`, with live's 10px radius and 20/30px
  padding.
- **Container.** The content band is 1240px (`--container-site`) with 50px
  desktop / 20px mobile gutters; `/anlegg`, `/industri`, `/om-oss` and
  `/produkter` lay their body sections out in live's narrower 960px column
  (`--container-narrow`, `<Container narrow>`), the same width the article
  pages read in.
- **Hero heights** are measured minimums: 318/534 on inner pages,
  438/479 on product and article pages, 656/580 on the home page (mobile
  first, then ≥768px), so a hero with a long wrapping subtitle grows the way
  `/anlegg`'s does.
- **Two tone swaps worth knowing:** the home page's form card is cream with
  white fields (the inverse of `/kontakt-oss`, which puts cream fields on a
  white section), and home's "Se utvalget" button only exists from `md` up,
  because live's 390px layout has no such anchor at all.

---

## Logos

The live site uses a single logo file in both header and footer:

- **Location in scraped JSON:** `docs/scrape/home.json`, one `image` block with `role: "logo"`
- **Header logo:** `/images/home/00-d1c05434.png`, 216×64 px, red ELBA wordmark
- **Footer logo:** `/images/home/00-d1c05434.png`, 216×64 px, red ELBA wordmark (same file)
- **Visual confirmation:** header top-left and footer bottom-left of `docs/reference/home.desktop.jpg`
- **Notes:** the pages render these scraped logo files (what the live site shows). The official Drive SVG logo (`public/logos/elba-logo.svg`) is kept for print/brand use.

## Contact form

Real send verified 2026-09-19 on the Vercel preview (see "Still needs you or
Hlynur" #1). Validation errors, the honeypot rejection and the friendly failure
message (env vars missing) were verified against the dev server earlier; see
`.superpowers/sdd/2026-09-13-elba-website-recreation/task-5-report.md`.

## Content pages (Task 7)

- **`/anlegg` FAQ answer patch:** `docs/scrape/anlegg.json`'s "Hvordan fungerer det?" accordion pass captured answers for Q1 and Q3 but missed Q2 ("Hvor driftssikkert er systemet?"). Recovered via a one-off Playwright script (goto `https://www.elba.no/anlegg`, click the question, read the row's revealed text) and inserted as a `text` block right after the question heading in the scrape JSON. Exact recovered text: "Systemene er dimensjonert for krevende miljøer og kontinuerlig drift. Komponentene er robuste og tilpasset nordiske forhold. Elektronisk overvåking kan integreres for varsling ved avvik." Full script and transcript are in the Task 7 report.
- **`/anlegg` block 23 misidentified, then corrected:** `docs/scrape/anlegg.json` block 23 (`local: "/images/anlegg/07-74a78715.jpg"`) has the generic stock-photo alt "Interior work", which reads like the FAQ section's second collage photo (mirroring `/industri`'s identically-alt'd pair) — but the actual file is the tablet+phone software-mockup graphic shown under "Digital overvåking" on the live page. Rendered accordingly: the FAQ section shows only image06 (no inset collage), and image07 is the left-column image of the "Digital overvåking" section. `/industri`'s equivalent pair (blocks 16/17, "Interior work"/"Bedroom work") *are* two real photos and *are* rendered as a main+inset collage (`components/PhotoCollage.tsx`) — don't assume the alt text is reliable without opening the file.
- **`Faq` component restyled:** `components/Faq.tsx` was built in Task 6 speculatively (single seamless card, divide-y rows, "+"-icon on the left) but had no live consumer yet. `/anlegg` is its first real usage, and `docs/reference/anlegg.desktop.jpg` shows each question as its own separate rounded white card with a right-aligned chevron — so the component was restyled to match (still one row per `<FaqRow>`, same accordion/DOM contract `scripts/lib/accordion.mjs` needs).
- **`components/artikler/ArticleCard.tsx` redesigned:** switched from the horizontal image-left/text-right card (tuned for the home page's narrow sidebar list) to a vertical image-top/cream-footer grid card, matching `/artikler`'s own reference screenshots. Home's `components/home/ArticlesSection.tsx` still imports this same component and now renders the new vertical shape inside its sidebar column instead of the old horizontal one — visually different from Task 6's original build, but text content is unchanged (home's own `npm run verify -- /` still passes).
- **`/produkter` "Vi leverer" pills:** no icons. `docs/reference/produkter.desktop.jpg` shows plain white rounded-full pills (heading text only), and `docs/scrape/inline-svg.json`'s `/produkter` entry has no per-item icon set — matches the brief's fallback instruction.
- **`/produkter` U+200B:** the live `Skottgjennomføring`/`Lynfittings` product links carry a leading zero-width space (U+200B) in both their link text and their `href` slug. Stripped in `app/(site)/produkter/page.tsx`'s data (clean text, clean `/produkter/<slug>` hrefs matching `lib/routes.ts`), and `scripts/verify.mjs`'s `norm()` now also strips U+200B before comparing live vs. local text so the two sides read as equal.
- **`/produkter` card order:** `components/produkter/ProductLinkList.tsx` renders the eleven product cards as a CSS `columns-3` masonry (to match each card's own image aspect ratio, unlike a row-locked CSS grid). The live page's three visible screenshot rows are actually a column-major read of the same DOM order (col 1 = items 1-4, col 2 = items 5-8, col 3 = items 9-11); a plain `columns-3` container reproduces that shape but its browser height-balancing heuristic doesn't always assign the exact same item to the exact same column as the live page. All eleven cards are present and in scrape order in the DOM either way — this is a minor, cosmetic per-column assignment difference only.
- **Shared components added/changed:** `components/ServiceCards.tsx` (service-card grid, shared by home + `/tjenester`), `components/FeatureTileGrid.tsx` + `components/PhotoCollage.tsx` + `components/TextureDivider.tsx` + `components/CheckList.tsx` + `components/IconCardGrid.tsx` (shared by `/anlegg` + `/industri`), `components/icons.tsx` (hand-drawn glyphs not present in the scrape, same rationale as `components/home/AdvisorySection.tsx`'s `CalendarIcon`/`ClockIcon`).

## Product pages (Task 9)

- **Live table widget not reproduced:** the Framer "Table" widget's own chrome (its `Search...` box, `Previous`/`Page X of Y`/`Next` pager, CSV export) isn't rendered — `SpecTable` just lists every row of `docs/scrape/tables.json`'s already-hydrated data instead, which is why `scripts/verify.mjs` carries a dedicated `WIDGET_CHROME` ignore list for every `/produkter/*` route. The sub-navigation pill labels (`Product.subnav`, e.g. rørender's "Rørender rette/90 grader/45 grader") are static text on the live site too, not links — `components/produkter/SubnavLabels.tsx` renders them as plain `<span>` pills, not `<Link>`s.
- **Table-to-heading pairing is by document order, not by heading text:** four routes (fett, fylleutstyr, banjokoblinger, slanger) have tables with no heading at all. `scripts/gen-produkter.mjs` pairs the k-th contiguous run of table-cell text in a product's `blocks` to the k-th entry in that route's `tables.json` list, purely by position, and throws if the counts don't match. Table text-runs are recognised by membership in that route's set of `tables.json` header/cell strings (trimmed) — a non-member text block mid-run (the widget's own "Page X of Y" pager, or an occasional cell whose whitespace doesn't exactly match, e.g. fett's `"-30  til 150"` double space) is discarded since the run's real data always comes from `tables.json`; a non-member text block *outside* a run is kept as `Product.intro` (only fylleutstyr has one — a caption between its first group's images and its first table: "Fyllepresse til sentralsmøreanlegg for fettpatron iht. DIN 1284").
- **Images per table are not capped at two:** skruhylser's first group has 3 (a diagram + two product photos) and fylleutstyr's has 4 (two diagram+photo pairs). A live image-count probe confirmed the live page really does render all of them, and the generated `lib/produkter.ts`'s per-table image counts match the live unique-image count exactly on every route checked (skruhylser 9/9, fylleutstyr 7/7, fett 3/3, rørender 14/14). `ProductTables` renders a single image full-width (no card, matching fett's product photo), and two-or-more in a two-column grid wrapping as needed, each on a light `surface-cool` card — the scrape doesn't distinguish "diagram" from "photo" blocks, so both get the same card treatment; live only puts the card behind photos, so a diagram (already a white-background PNG) sits inside a faint extra border.
- **Nine routes have sub-navigation, not eight:** all eleven product routes except `fett` and `skruhylser` carry `href: null` label links in the scrape (banjokoblinger, forlengere, fyllenippler, fylleutstyr, lynfittings, rørender, skottgjennomføring, slanger, snittringmatur).

## Articles (Task 10)

- **`— Skralli` → `— Elba` in every `<title>`:** all five `docs/scrape/artikler__*.json` carry the live page's real `<title>`, which ends in `— Skralli` (Skralli is Elba's Icelandic co-owner's own company, and elba.no's Framer site was seemingly cloned from skralli.is without updating this one string). `scripts/gen-artikler.mjs` rewrites it to `— Elba`; `tests/artikler.test.ts` locks this in. The body copy itself does say "Skralli" where it's actually about the acquisition (nytt-eierskap) — that's real content, left untouched.
- **No visible publish date:** none of the five live article pages show a date — Framer's own `<time>` element renders empty on all of them, and no scrape block anywhere matches a date pattern. `Article.date` is typed `date?: string` but the generator never sets it and no template renders a date line.
- **Two H1s, kept:** every article's DOM has a second `<h1>` right after the breadcrumb (`Article.subtitle`) — on nytt-design it's verbatim identical to the title H1; on the other four it's a distinct sentence. Rendered either way (as its own `<h1>`, matching live).
- **Body reading column is narrower than the standard `Container`:** measured against `docs/reference/artikler__nytt-eierskap.desktop.jpg` and `artikler__velge-system.desktop.jpg` at 1440px — both start their breadcrumb and body text at x≈241px, i.e. a 960px column centered inside the 1240px content band. `app/(site)/artikler/[slug]/page.tsx` wraps breadcrumb + body in `mx-auto max-w-[var(--container-narrow)]` (960px) to match.
- **nytt-eierskap's scrape glues three pull-quotes' closing quote mark directly onto their attribution** with no space (e.g. `…selskapene."sier Villi…`) — confirmed against a fresh live capture that the real page has a space there. `scripts/gen-artikler.mjs`'s `splitGluedQuote()` fixes this; one of the three instead glues on a "- Ronny, daglig leder" byline, which live renders as its own line, so that one splits into two `text` blocks instead of just gaining a space.
- **Bullet lists and whole-block bold come from `npm run scrape-formatting`:** `nytt-design` (list=4, bold=1), `passiv-og-aktiv-overvaaking` (list=14, bold=1), `hvorfor-smoresystem-industri` (list=15, bold=0) and `velge-system` (list=31, bold=8) carry real annotations; `nytt-eierskap` has none (no `<ul>`/`<strong>` on live at all). Re-running `scrape-formatting` after any `scrape` re-run is required — a `scrape.mjs` re-run regenerates the article JSON and drops the annotations.
- **Residual gap: inline (mid-sentence) bold and italic.** `scrape-formatting.mjs` only annotates a text block `bold: true` when the *entire* block's text matches a live `<strong>`/`<b>`; a `<strong>` around part of a sentence stays plain, since `ArticleBlock.text.bold` is a whole-block boolean, not inline spans. The same limit is why live's italic lede sentence renders upright here. Pull-quotes, which *are* whole blocks, now carry live's italic grey treatment (Task 11).

---

## Done

Tasks 1-11 are dated 2026-09-13.

| Task | Date | What landed |
| --- | --- | --- |
| 1 | 2026-09-13 | Bootstrapped from the kode-is/skralli template on branch `site-recreation`, stripped the Icelandic content and rebranded the scaffold; spec and implementation plan committed. |
| 2 | 2026-09-13 | Scrape pipeline: page text/blocks/nav JSON, images, the hero video, the PDF, hydrated tables, inline SVGs, mobile-only text and the reference screenshots for all 26 routes, plus `scripts/verify.mjs`. |
| 3 | 2026-09-13 | Elba logos, favicon set and brand cheatsheet pulled from Drive into `public/logos/` and `app/`. |
| 4 | 2026-09-13 | Site data (`lib/site.ts`), Header with the Tjenester panel, mobile menu, Footer, ContactCta and the 404 page. |
| 5 | 2026-09-13 | Contact form in Norwegian with Resend, server action, honeypot and validation (TDD), and `/kontakt-oss`. |
| 6 | 2026-09-13 | Home page: video hero, industry strip, steps, services, advisory, mini form, stats and the articles list. |
| 7 | 2026-09-13 | Content pages — `/tjenester`, `/anlegg`, `/industri`, `/etikk-og-ansvar` and the `/produkter` and `/artikler` indexes. |
| 8 | 2026-09-13 | `/om-oss`: story collages, values, stat counters and the team grid. |
| 9 | 2026-09-13 | Products — `scripts/gen-produkter.mjs`, `lib/produkter.ts`, the `/produkter/[slug]` template, `SpecTable`/`ProductTables` and the U+200B redirects. |
| 10 | 2026-09-13 | Articles — `scripts/gen-artikler.mjs`, `lib/artikler.ts`, the `/artikler/[slug]` template and the home/index cards. |
| 11 | 2026-09-13 | Typography, colour and container measured off live (`scripts/measure.mjs`, `docs/measure.txt`) and applied; metadata finished for all 26 routes; full verification (lint, tsc, 31 tests, build, `npm run verify` 26/26 `missing=0`); screenshot pass against the reference at 1440 and 390; this handover. |
| 12 | 2026-09-18 | Produkter as its own nav item and home section, the cross-catalog search on `/produkter` (`lib/catalog.ts`, 18 tests), and the skralli-v2 breadcrumb band — approved deviations 6-8; lint, tsc, 50 tests, build and `npm run verify` 26/26 all pass. |
| 13 | 2026-09-19 | Site-wide search palette in the header, after kode-is/totus (`components/SearchPalette.tsx`, `lib/search.ts`, `/search-index.json`, 14 tests) — approved deviation 9; lint, tsc, 64 tests, build and `npm run verify` 26/26 all pass. |
| 14 | 2026-09-20 | Service cards back to live's size, tablet-width layout fixes (article cards, stats band, advisory row, /om-oss overhang), dot separators matched to live's measured values; `www.elba.no` + `elba.no` added to the Vercel project. |
| 15 | 2026-09-20 | Category-page search boxes scoped to their own category; audit of the 33 sub-category pills (mapping missing — see "Still needs you or Hlynur" #2). |
| 16 | 2026-09-22 | Sub-category pills pressable on all nine product pages (`lib/subnav.ts`, `SubnavFilter`, 11 tests), `Underkategorier` in the header search, pointer cursor on buttons; branch rebased onto the post-DNS-switch `main`; `npm run verify` 26/26 against production. |
| 17 | 2026-09-22 | Sub-category tabs re-scraped from Framer: the site has 77 tables / 495 rows where the first release shipped 24 / 215. New `scrape-subnav` + `fetch-subnav-images` scripts, `Product.tabs` replaces the flat table list, and the pills now switch real content. |
