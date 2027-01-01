# Home Interior Plans

A static website with build drawings for the home interior work. The **kitchen** is complete: plan view, wall elevations, island views, handle-free details, shutter schedule, WPC cut list, hardware list, 3D model and a printable PDF. The TV unit, floating beds and pocket wardrobes have their own folders. Every kitchen drawing is generated from a few numbers in one HTML file, so a size change updates every view at once.

All dimensions are in **cm**, measured from the tile floor, unless a line says **mm**.

## Live site

**https://indrajithc.github.io/kitchen-cabinet-drawings/**

| Page | Link |
|---|---|
| Home (all projects) | https://indrajithc.github.io/kitchen-cabinet-drawings/ |
| Kitchen drawings | https://indrajithc.github.io/kitchen-cabinet-drawings/kitchen/ |
| Kitchen 3D | https://indrajithc.github.io/kitchen-cabinet-drawings/kitchen/3d.html |
| Kitchen PDF | https://indrajithc.github.io/kitchen-cabinet-drawings/kitchen/kitchen-plan.pdf |
| Kitchen carpenter guide | https://indrajithc.github.io/kitchen-cabinet-drawings/kitchen/carpenter-guide.pdf |
| Bed drawings | https://indrajithc.github.io/kitchen-cabinet-drawings/beds/ |
| Bed 3D | https://indrajithc.github.io/kitchen-cabinet-drawings/beds/3d.html |
| Bed PDF | https://indrajithc.github.io/kitchen-cabinet-drawings/beds/beds-plan.pdf |
| Bed wall carpenter guide | https://indrajithc.github.io/kitchen-cabinet-drawings/beds/carpenter-guide.pdf |
| Bed frame welder guide | https://indrajithc.github.io/kitchen-cabinet-drawings/beds/welder-guide.pdf |
| House lights electrician guide | https://indrajithc.github.io/kitchen-cabinet-drawings/house/electrician-guide.pdf |
| TV unit drawings | https://indrajithc.github.io/kitchen-cabinet-drawings/tv/ |
| TV unit 3D | https://indrajithc.github.io/kitchen-cabinet-drawings/tv/3d.html |
| TV unit PDF | https://indrajithc.github.io/kitchen-cabinet-drawings/tv/tv-unit-plan.pdf |
| TV unit carpenter guide | https://indrajithc.github.io/kitchen-cabinet-drawings/tv/carpenter-guide.pdf |

Handy 3D links (add to the end of a 3D page link):

| Opens | Add |
|---|---|
| Full screen | `?full-screen=true` |
| Kitchen from a given side | `?view=corner` · `b` · `c` · `island` · `top` |
| Kitchen without the fridge | `?fridge=hide` |
| Kitchen without the sink bowl (sub-top and cut-out visible) | `?sink=hide` |
| Kitchen without the base and island cabinets (skirting and base frame visible) | `?base=hide` |
| Any 3D page with the piece labels on | `?labels=show` |

**Show in 3D:** every Parts finder card (all projects) has a "Show in 3D" link that opens the 3D view with that piece pinned.

**The link follows what you do.** On every 3D page the address bar keeps the current state, so a reload or a shared link opens the same view (`assets/urlstate3d.js`):

- `ui=`: every toggle, colour and option changed from the page's start ("-t-stone" = Stone top off, "c-navy", "w-W2", "room=GF-S", "lift=30").
- `cam=`: the camera position and target.
- `piece=`: the pinned piece, e.g. `piece=IC1~Shelf, L-shaped (runs on behind CB3)`. The link opens with Labels on and that piece highlighted, with its tip and Parts finder link. To point a carpenter at one piece, pin it, then copy the address.

The older start options above still work. Once you change anything, the link switches to `ui` / `cam` / `piece`.
| A given bedroom | `?room=GF-M` · `FF-M` · `GF-S` · `FF-S` |
| Bed lifted | `?lift=45` |
| Bed hinge close-up | `?view=hinge` |

Example: https://indrajithc.github.io/kitchen-cabinet-drawings/beds/3d.html?room=GF-S&view=hinge&full-screen=true

The live site updates about a minute after each `git push`. Hard-refresh (Ctrl+Shift+R) if a page still shows the old version.

## Site layout

This folder is a **static website**. Upload the whole folder to any static host and it works. There is no build step and no server code.

```
index.html              Home page: list of projects (kitchen now, TV unit and wardrobes later)
assets/site.css         Shared header and nav for every page
assets/nav3d.js         Shared 3D controls: move pad, zoom + / −, double-click to set the centre
assets/carpenter.css    Shared look of the 3 carpenter guides (A4 landscape pages, step pictures, tables)
assets/carpenter.js     Fills the kitchen and TV carpenter guides: loads the drawing page in a hidden frame and copies its drawings (with their styles) and tables, so the guide never has its own numbers. Needs http (GitHub Pages or a local server), not file://
assets/cutsheet.js      Shared cutting sheets for tile / stone workers (pieces, cut-outs with distances, mitred edges): basin boxes on misc/index.html, slab layout on kitchen/index.html
kitchen/index.html      Kitchen drawings, schedule, cut list, hardware, install order (prints to PDF)
kitchen/3d.html         Kitchen 3D model (rotate, walk, colour swatches, works on phones). Tap a shutter, drawer or the oil pull-out to open just that one; Open buttons for all shutters, all drawers, close all.
                        Link options: ?full-screen=true opens it filling the screen, ?view=corner|b|c|island|top picks the start view
kitchen/kitchen-plan.pdf   69-page A4 print set for workers (Download PDF button)
kitchen/carpenter.html  Carpenter guide: pictures + numbers, A4 landscape. 6 step pictures (kitchen/img/carpenter/: base frame + skirting, base boxes, stone top, upper boxes, fronts, top fillers; fridge hidden), a doors off / doors on page (corner + island pictures), a handle-free page (grip gap close-ups, open shutters, upper shutter drop, + grip details A–C), an L-shaped boards page (top view of every notched bottom / top / shelf, drawn from the cut list data), a words page, then copied live from kitchen/index.html: codes, plan, base frame, boxes, shutter fronts, island, shutter list, cut list, loose pieces + board totals, sink cabinet, drawers + oil pull-out, hardware plan, fixing details, every sheet layout with its cutting order and piece table
kitchen/carpenter-guide.pdf 39-page print of the kitchen carpenter guide (no prices)
beds/index.html         Floating bed frames: rooms, frame plan, side views, pivot detail, steel cut list, bed wall (panel, side tables, side cover) cut list + sheet layouts, buying list, cost
beds/3d.html            Bed 3D model: room picker, lift slider (0–45°, mattress off), dimensions (incl. wall panel, table and side cover board sizes), toggles for wall panel + side tables and side cover, show frame without ply. Link options ?room=GF-M|FF-M|GF-S|FF-S&lift=45&full-screen=true
beds/wakefit.html       Mattresses + pillows list for the Wakefit salesperson: summary with photos (beds/img/wakefit/) and OK boxes, memory-foam pillow option, by room, notes on exact size, open questions. Prices (Amazon.in, 26 Dec 2026) in beds/wakefit-prices.json, shown only with ?price. PDF (no prices): beds/wakefit-list.pdf.
beds/wakefit-mattresses.pdf   A4 print of beds/wakefit.html?mattress (1 page, no prices): the 4 mattresses only (2 King, one 8″ and one 6″; 2 Queen 6″), one row per bedroom with size, thickness, qty and an OK box, plus the exact-size note
tv/index.html           TV unit: wall elevation, side section, mitre detail, sheet cutting layout, cut list, hardware
tv/3d.html              TV unit 3D: TV 55″/65″, colours, see-through, cables. Link options ?view=front|corner|side|top&tv=65&full-screen=true
tv/tv-unit-plan.pdf     11-page A4 print set for the carpenter
tv/carpenter.html       Carpenter guide: pictures + numbers, A4 landscape. 5 step pictures + done (tv/img/carpenter/: wall cleat, box, top + corner brackets, hang + anti-tilt, LED tube), then copied live from tv/index.html: wall view, side cut, sheet layout, cut list, hardware plan, fixing details
tv/carpenter-guide.pdf  7-page print of the TV unit carpenter guide
beds/beds-plan.pdf      26-page A4 print set for the welder and carpenter (frame + bed wall + side cover)
beds/carpenter.html     Carpenter guide for the bed wall: pictures + numbers, little text, A4 landscape. 6 step pictures (beds/img/carpenter/, made by tools/carpenter-steps.mjs from the bed 3D); its sizes are typed in the page (check it after a bed wall change), wall marking from the bed centre line, P1/P2 with notches, window and Z-clips, table pieces T1/T2/T5 + bracket, side cover S1/S2 with mitres and fixing, 6 sheet layouts in finished sizes (P1 = frame − 0.6, GF-S frame + 1.4; P2 56.7)
beds/carpenter-guide.pdf 8-page print of the carpenter guide (no prices)
beds/welder.html        Welder guide for the steel bed frame: pictures + drawings, few words (English + short Malayalam headings), A4 landscape. 7 step pictures + done + finished bed (beds/img/welder/, tools/carpenter-steps.mjs welder); steel list, buy list (metres, 6 m lengths for 4 beds), cut pieces with end cuts, frame plans, rail joint / mitre / diagonal / screw-hole drawings, leg detail (front + side), hinge drawings, site fitting. All sizes live from beds/index.html (assets/carpenter.js + CARP_EXTRA)
beds/welder-guide.pdf   10-page print of the welder guide (no prices)
wardrobes/index.html    Pocket wardrobes: front and inside elevations, side section, plan, front schedule, cut list, sheet cutting layout
wardrobes/3d.html       Wardrobe 3D: W1 / W2 picker, open shutters, drawers and locker, shutter colours, clothes, see-through. Link options ?w=W1|W2&view=front|corner|close|top&open=true&full-screen=true
wardrobes/wardrobes-plan.pdf   A4 print set for the carpenter
misc/index.html         Miscellaneous: bed-head light bar (drawings, parts, fixing order), floating basin boxes (4: GF / FF master 75 × 50, FF toilet 1 70 × 50, GF wash area 85 × 55; only the top tiled, front / sides / bottom in 17 mm WPC set 1 in under the top (drip edge); GF wash area: fixed box front, below it a floating WPC cabinet with 2 doors (Z 20 – 52) opened the kitchen way (3 grip gap, closed C finger pocket with pocket top, single full-height sides), no panel under the basin, front and side 2D drawings, requirement (buy) list; basin 3 from the wall, 10 in front; toilet boxes 45 high (Z 40 – 85) so the trap fits inside, wash area box 30 over its cabinet, top 85, floor clear; basin brackets bolted to 2 steel tube bearers; waste point Z about 50; Jaquar under-counter basins: Continental CNS-WHT-701 48.5 × 37 in all 3 toilets, Fonte FNS-WHT-40701 60.5 × 41 in the GF wash area; plans with the free space, section, build, tile need 16 × 60 × 120, a cutting sheet per tile with the basin hole and the basin rim for the tile worker, and an optional open 17 mm WPC shelf under each box, no hinges, about 1 sheet) and the Lights section in 3 tabs: By room (where each light goes), Products (catalogue photo + specs, photos in misc/img/luker/) and Price list; data from house/lights-data.js
misc/index.html#bath    Bathroom fittings (Jaquar, from bathroom-parts.ignore.pdf): 21 parts with photo (misc/img/jaquar/), code, qty mark (4 / 3 / 2P / 2S / 1C / 1PG / 1PF), where; per-toilet list; dealer checks (diverter body vs kits, ALD-441 missing, traps / angle valves). MRP in misc/bath-prices.json, shown only with ?price.
misc/ceiling-template.html  Ceiling cut-out templates, actual size (1:1), landscape. PDF misc/ceiling-template.pdf (A4, 3 pages): page 1 is one bedroom group of 2 LCOBR07 N in a straight row (Ø 65 holes, centres 100, centre cross midway), pages 2–3 one cut-out each for LNPR12N, LCOB602SQ, LVR08D / LECOBB07 RG (also the bay window), LAGCOB12, LAGBCOB07 BK. Sizes read from house/lights-data.js; each page has a 100 mm check bar.
house/3d.html           Whole house 3D. Light spacing button: red lines from each ceiling light to the nearest walls with the distance in cm (for marking the false ceiling). Shower heads and shower glass always show up to the ceiling (glass drawn full height; ceiling lights keep 8 clear of it). With Electrical codes on, tap a light's EL code: its popup links to that product's line in the Lights list
house/3d.html (BF)      Bathroom fittings and niches (BF tags, toilet wall drawing frame-88-toilet-walls.ignore.png): diverter + spout per shower, bib cocks, wash area wall spout, health faucets, shower niches 60 × 30, 35 × 60 basin-side niches, low 20 × 60 toilet-brush niches; shower heads 30 (masters) / 24 (toilet 1s).
house/lights.html       Lights list for the quotation: one line per Luker code and colour, with catalogue photo, specs, qty, where it goes, no prices by default (safe to share with the electrician). Add ?price for Rate / Amount / total at MRP, ?price=dlp for dealer price. Find box; #L-<code> marks a code's lines; each line has Show in 3D (opens house/3d.html?light=<code>&col=WW|NW: only that light's points, ringed in yellow, with a list to jump between them)
house/electrician.html  Lights fitting notes for the electrician, starting with a 2D wiring plan per floor (every EL point, a line from each light or fan to its switch board: solid = from the Figma electrical drawing, dashed = proposed for lights added since; 2-way board pairs; a board schedule; tap a point to name it). Then: colour rule, ceiling cut-outs (from the data), outdoor 220 V channel (no driver; drawings: one run start to end, 4 fitting steps, the 5 runs with strip length, watts and switch board, do/don't cards), 12 V cove feeds, magnetic track circuits, then picture-first sections for local electricians: a 'what goes where' overview (MCB → switch → driver → pieces / track, wire colour key), strip parts (photos), driver terminals (L N ⏚ in, +V −V out), strip cut / solder / corner join, star wiring (each piece ≤ 5 m), where the driver sits (side view), a loop plan for every room drawn from the room shapes (pieces 5 + 5 + rest from the board-side corner, feed points, corner joins, cable lengths; hall 2 halves 5 + 5 + 3 + rest), a 5 m roll cutting plan (12 WW + 8 NW rolls, matching the buy list), the small LSD02 drivers, how much one driver takes (m of strip / heads), a card for each of the 10 drivers, do / don't cards with icons and a switch-on checklist; magnetic track parts (photos), 6 connection steps (driver, start, straight, corner, split, heads), the 3 circuits straightened out with lengths, and a ground floor hall track plan drawn from elec-plan.json (track paths exported from the 3D, access panels A and B, feeds, 230 V runs from boards 3 and 1), with do / don't cards; then outdoor spots, tubes, fans, checks. PDF: house/lights-electrician.pdf (15 pages)
house/electrician-guide.html  Lights guide for the local electrician (like the carpenter / welder guides): pictures first, one topic per A4 landscape page, short Malayalam headings. Every drawing, list and table is copied live from house/electrician.html (assets/carpenter.js, data-wait for the late track drawings): the 3 kinds (230 V outdoor strip with no driver, 12 V cove strip, 48 V track), item lists (lights from lights.html, fans + exhaust fans from fans.html via data-from, no prices), each floor on one page (vector, zoom in) and in 4 zoomed parts, drawn from elec-plan.json + lights-data.js (walls, doors, windows, every EL point with its Luker code / fan model / board name, height of wall items, dashed distance in cm from every ceiling light and fan to the nearest wall face, key map; pages numbered after drawing), outdoor strip, cove strip steps, every room loop, drivers, do / don't, track steps + circuits + hall plan, other lights, colour, fans, cut-outs, then the wiring plan + switch board list per floor.
house/electrician-guide.pdf   34-page print of the electrician guide (no prices). Print: headless Chrome --print-to-pdf of electrician-guide.html (virtual time budget 20 s so the copied drawings are in).
house/elec-plan.json    Walls and every electrical point (code, text, X / Y / Z), exported from house/3d.html for the 2D wiring plan. Remake it after any electrical change: serve the site on port 8000, then node tools/export-elec-plan.mjs
house/lights-data.js    The one lights list (products, rooms, quotation lines) used by house/lights.html, house/3d.html and misc/index.html; no prices in it
house/lights-prices.json   Luker MRP and DLP per code (May 2026); loaded only by house/lights.html?price and the misc Products tab
house/lights-quotation-v2.pdf   A4 print of the Lights list v2 (no prices). Page 1 is a summary table for the salesperson to check (name, body colour, light colour, code, qty, tick box); detail pages with photos follow: bedrooms LDR05 MTL, toilets LVR08D (dry area) + LBKRDSL10 IP65 (shower, cool white), kitchen / dressing LNPR12N (fallback LVR12D), work area ceiling LT5-24P tube, strip spare (WW 60 m, outdoor 48 m, profile 24 × 2 m), staircase LAGCOB12, FF family living 3 × LCOB602SQ, GF family living 4 × LMTLN20, under-bed LT510P 10 W, kitchen panels over the counter edges, 1 vent-ring driver at the fan panel, hall drivers LSD12
house/fans.html         Fans list (Luker, from lukerindia.com, 26 Dec 2026): the 7 fans to buy from the 3D view (6 ceiling, 1 wall) with photo, model, Luker colour name and SKU (where each goes, order list); the 5 ceiling exhausts (4 toilets, kitchen, 6" duct) are already bought (30 Dec 2026), so only a fitting note. All Luker. All BLDC with remote (expert review 30 Dec 2026): Nano XL ivory in the GF master and GF secondary (white not in stock, 31 Dec 2026; the secondary was the 1-star Nano XL Standard), both FF bedrooms Size Alpha Cosmos snow white (₹3,450 each; the Size Zero Crown was only about ₹100 less), dining black Size Zero Neo, kitchen black Size Zero Crown 900 mm (decided 31 Dec 2026: 1200 too big for the 10 m² kitchen; over the outer end of the island, about 1.8 m from the hob, run low while cooking; Jaguar Plus discontinued), main hall wall fan black Pablo BLDC (400 mm, 28 W, remote, swings; seller ₹3,300, in place of the Tornado Neo); no fan needs a regulator; expert review 31 Dec 2026. Running estimate per room (hours a day, units a year from the motor power; all 7 about 520 units a year). Order list, other options, open questions. Photos misc/img/luker/fans/; dealer rates (30 Dec 2026) and online prices in house/fans-prices.json, shown only with ?price.
house/fans-dealer.pdf   A4 print of house/fans.html?dealer (1 page, no prices), the 7 ceiling and wall fans: model, colour, SKU, sweep, type, qty and a tick box, plus the Pablo BLDC black wall fan note (model code, colour), downrods (18" ×6, 15" kitchen) and remote pairing, to give the dealer
house/fans-dealer-priced.pdf   Same sheet with the agreed seller rates (house/fans.html?dealer&price): rate and amount per line, total ₹21,100 for the 7 fans (31 Dec 2026). The plain fans-dealer.pdf stays without prices.
assets/analytics.js     Visitor analytics on every page (not tools/). GA4 (+ optional Clarity / GTM): IDs at the top, empty = off. Off on localhost, with ?notrack, and inside a frame (a carpenter guide loading its drawing page). Per-person links with ?u=<code>. Events: section_view, ui_click, ui_change, search, scroll_depth, three_d_interact, three_d_tag_open, three_d_piece_open, file_download, print, copy_text, js_error, page_leave (engaged_sec, scroll_pct, sections_seen, three_d_sec). ?andebug logs events to the console.
house/lights-quotation.pdf   v1 (earlier) A4 print of the Lights list, kept for reference
house/lights-dec2026.html   Quotation from the Luker Dec 2026 price lists (main + Energy Series, w.e.f. 28.12.2026): what changed from the Lights list (LSD12 → LESD10V1, LSD02 → LESD02V1, LMTDR100 → LMTDR100N) and the full list with the new codes, plus a Premium panel option column for the panel lines (LNPR12N → fallback LVR12D); no prices unless ?price (MRP) or ?price=dlp, which load house/lights-prices-dec2026.json, compare with the May total and show a checklist of questions for the call with the shop (not printed)
house/lights-prices-dec2026.json   Luker MRP and DLP per code, Dec 2026 lists (also the parts of the light ideas)
house/lights-ideas.html   Possible extra lights, not in the quotation: toilet ceiling options (top-corner glow, T5 batten, surface light) and hidden T5 / strip ideas room by room, each with how hard it is and how to bring power (toilets are tiled to the ceiling); approximate cost only with ?price
house/lights-quotation-dec2026.pdf   A4 print of house/lights-dec2026.html (no prices), to give the shop
house/quote-compare.html   Quotation check (not linked: open by its address): our list against the shop's quote SQ-1 24-Dec-26 (fourth version, 30 Dec 2026: LCOBR07 N WW ×34 at ₹489, LVR08 WW ×2, LAGBCOB12RG rate cut to ₹518 + GST but still the wrong model; total ₹83,219; raw file `QUATATION 01-8.ignore.xlsx`, the one before `QUATATION 01 (2).ignore.xlsx` ₹83,832), spec by spec. Prices only with ?price (house/quote-sq1-prices.json; "said" = rates the shop gave since). Starts with a dealer sheet (✓ CORRECT green, ✓ CHECK, NEW, ✗ CHANGE, ✗ REMOVE, what to do); ?dealer shows only that sheet.
house/quote-check-dealer.pdf   A4 print of house/quote-compare.html?dealer (2 pages, no prices), to give the dealer
luker-*-dec2026*.ignore.pdf   The Dec 2026 Luker price lists (git-ignored)
C4100.ignore.pdf   Main door order (Cuirass PO C4100, 24.01.2026): painted GI single pivot door 147.5 × 239.5, frame 241 × 100 × 1.5 mm with sill and architrave, SS pivot hinges right, digital lock, 6 ft SS handle both sides, lens, Asian Paints Mineshaft 8285 matt (git-ignored; drawn in house/3d.html)
readme.md               This file: full context, every decision and size
tools/                  Helper scripts to sync the readme, tables and PDF; export-elec-plan.mjs writes house/elec-plan.json; carpenter-steps.mjs makes the carpenter guide step pictures and PDFs
.nojekyll               Tells GitHub Pages to serve files as they are
```

Every kitchen page has a header with **Drawings**, **3D view**, **Carpenter guide**, **Download PDF** (saves the PDF to the phone or computer, for offline use) and **Print / Save as PDF** (the browser prints the live page using the same A4 layout).

### Add the next project (TV unit, wardrobes)

1. Copy the `kitchen/` folder to a new folder, for example `tv-unit/`.
2. Change the data at the top of its `<script>` blocks (sizes, shutters, cabinets). The drawings, tables and cut list are generated from that data.
3. Generate its PDF (see below) as `tv-unit/tv-unit-plan.pdf`, and update the header's Download link.
4. On the home page `index.html`, change that project's card from **Planned** to **Ready** and add its links.
---

## Project context

**Read this first.** It explains the whole plan, so anyone (or any AI assistant) can pick it up from here.

- **What:** a handle-free modular kitchen in **17 mm three-layer prelaminated WPC**, for an Indian home kitchen. Cooking is on gas, with a wall-mounted tap and an undermount sink.
- **Who builds it:** a **local WPC carpenter**, working from this drawing set (`kitchen/kitchen-plan.pdf` or the hosted site). The stone/tile fabricator, plumber, gas and electrical work are **separate contractors** with their own budget.
- **Main user:** about **160 cm** tall. Upper shelf heights are set for this reach.
- **Look:** calm, classic, proportioned. Shutters are about **47 wide** everywhere. Shutter edges line up between upper and base cabinets. There is one top line (264) and one bottom line for the uppers (164, also the window top).
- **Hard rules from the owner:**
  - No handles.
  - No push-to-open latches: every shutter closes fully on a soft-close hinge.
  - Upper cabinets 40 deep everywhere.
  - Counter 60 deep, with base cabinets 4 cm back for a drip groove.
- **Budget:** **cabinet work max ₹1.5 lakh** (WPC materials + hardware + carpentry). Stone/tile, sink, hob, tap, chimney and their fitting are **outside** this budget. The rough estimate for the cabinet work is about ₹1.12 lakh. With branded hinges and channels plus a ₹10,000 buffer it is about ₹1.3 lakh. These are rough 2026 Indian city rates, so get local quotes.
- **Status:** drawings, cut list and hardware list are complete (Rev 4). Some items are still open; see **Open items** at the end.

### Names and codes used everywhere

| Code | Meaning |
|---|---|
| Walls A, B, C, side D | Clockwise. A = plain wall (356). B = window wall (282). C = hob wall (243 solid + 113 opening). D = open side |
| B1–B5 | Wall B upper shutters (B1, B2 above the fridge) |
| C1–C6 | Wall C uppers: C1 fixed panel, C2/C3 chimney box, C4/C5 shutters, C6 open bottle shelf |
| BB1–BB3 | Wall B base shutters (sink unit, blind corner) |
| CB0–CB3 | Wall C base: CB0 filler, CB1/CB2 under the hob, CB3 fixed panel |
| IB1–IB5 | Island fronts: IB1 shutter, IB2–IB4 drawers, IB5 oil pull-out |
| BC1, BC2, CC1, IC1–IC3 | Base cabinet boxes (carcasses) |
| UB1–UB3, CU2, CU3 | Upper cabinet boxes (no CU1: UB3 runs on behind C1) |
| 40A | Hidden upper corner (41.7 × 40), part of box UB3, reached through B5 |
| K1 | Hidden base corner (56 × 56), part of box BC2, reached through BB3 |
| K2 | Island corner (76 × 56) where the island meets the C run. Part of box IC1, reached through IB1 |
| F-B, F-C | Top fillers to the false ceiling |
| SK-B, SK-C, SK-I | Skirting pieces |

### How to read the drawings

- **Elevation x:** measured from the **left end of that wall as you face it**. Wall B: from the wall A corner. Wall C: from the wall B corner. Island: from wall C.
- **Heights:** from the tile floor.
- **Plan:** x from side D toward wall B, y from wall A toward wall C.
- **Shutters:** a dashed V points to the hinge side. Small circles are hinge cups.

---

## Host and share

### Preview on your computer

```bash
cd Ktn
python3 -m http.server 8000
```
Then open http://localhost:8000. Opening `index.html` by double-click also works, but the 3D page needs internet for its 3D library either way.

### GitHub Pages (free)

1. Create a repository on GitHub. Free Pages needs a **public** repository, which means anyone with the link can see the house layout. A private repository needs a paid plan.
2. Push this folder:
   ```bash
   git add -A
   git commit -m "Home interior plans site"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://<your-user>.github.io/<repo>/`. Share that link with the workers.

### Other free static hosts

- **Netlify Drop:** drag the `Ktn` folder onto app.netlify.com/drop. You get a link at once.
- **Cloudflare Pages:** connect the GitHub repository, no build command, output folder `/`.

Both can keep the site private behind a password on paid plans. On free plans, anyone with the link can open it.

### Claude artifact copies

Private preview copies exist at https://claude.ai/artifact/NUiVrNKJwP6kYj6aaeEenr (drawings) and https://claude.ai/artifact/LF25SB1dsRscFGbEw33ecR (3D). They are copies of the site pages without the site header. The site files in this folder are the master copy.

### Helper scripts (`tools/`)

- `tools/sync.py`: copies the project context, key decisions and decision log from this readme into `kitchen/index.html`, keeps the budget out of the site, refreshes the readme tables from the page, and regenerates `kitchen/kitchen-plan.pdf`. Needs Python 3, Chromium and `pdfinfo`.
- `tools/preview.py`: makes stand-alone copies of the kitchen pages (no site header) for the Claude preview links.
- `tools/carpenter-steps.mjs`: with the site on `http://localhost:8000` (`python3 -m http.server 8000`), renders the step pictures of the 3 carpenter guides from the 3D pages (`beds/`, `kitchen/`, `tv/` `img/carpenter/`) and prints `carpenter-guide.pdf` for each. `node tools/carpenter-steps.mjs [beds|kitchen|tv|welder] [--no-pics] [--no-pdf]` (`welder` = bed frame welder guide: `beds/img/welder/`, `beds/welder-guide.pdf`; not in the default run). The 3D pages expose `PAGE3D` / `KITCHEN3D` (scene, camera, controls) for it.

Run `python3 tools/sync.py` after any change to the kitchen data or this readme, then `node tools/carpenter-steps.mjs` to refresh the carpenter guides.

### Make the PDF again

After changing the kitchen data, refresh `kitchen/kitchen-plan.pdf`, or the Download PDF button will give the old version:

```bash
chromium --headless --no-pdf-header-footer --print-to-pdf=kitchen/kitchen-plan.pdf kitchen/index.html
```

Or open `kitchen/index.html` in Chrome or Edge, press **Print / Save as PDF**, choose **Save as PDF**, turn **Headers and footers** off and **Background graphics** on, and save over `kitchen/kitchen-plan.pdf`.

## Change a size

Open `kitchen/index.html` and find the `<script>` block near the end. The main values are constants at the top:

| Constant | Meaning |
|---|---|
| `ROOM` | Room width, depth, false ceiling height |
| `CTR_H`, `PLINTH`, `TOP_T` | Counter height, skirting, slab thickness |
| `FRIDGE` | Fridge width, depth, height |
| `HOOD`, `HOB` | Chimney and hob sizes and position |
| `UP`, `FTOP`, `LIP` | Upper cabinet line, above-fridge line, upper shutter lip |
| `GRIP`, `BF`, `OVERHANG` | Base grip gap, base front zone, slab overhang |
| `GBACK` | Grip backs: boards on edge 3 behind the box front that close the finger gaps (under the slab and between the IC2 drawers) |
| `SUB` | BC1 sink sub-top: thickness, rim recess, rails |
| `T`, `BK` | Board thickness 1.7 (17 mm WPC), back panel 0.8 |
| `TP`, `BRUN0`, `BMOD`, `UFACE` | Fridge panel thickness (0, panel removed), start of the wall B run (100), wall B module (47.3), upper shutter face from wall (41.7) |
| `HINGE_END` | Hinge centre from shutter top and bottom (9) |
| `UPPER_B`, `UPPER_C`, `BASE_B`, `BASE_C`, `BASE_I`, `TPANEL` | Every shutter, panel and drawer, with position, size and hinge side |
| `CABS`, `SHELF_H`, `DRAWERS`, `LOOSE` | Cabinet boxes for the cut list, shelf heights, drawer boxes, loose panels |

Each shutter entry has `x` (distance from the left of that wall's elevation), `w` (width), and `y1`/`y2` (bottom and top, from tile). Save and refresh the browser.

---

## Room

- Rectangle, **356 × 282**. Walls named clockwise: A, B, C, D.
- **Wall A:** 356, plain wall.
- **Wall B:** 282. Fixed glass window **180 wide × 60 high**, from 102 to 282 measured from the wall A corner (its right edge meets wall C). Sill at **104**, top at **164**.
- **Wall C:** solid for **243** from the wall B corner. The remaining **113** is a full-height opening to the next room.
- **Side D:** fully open.
- **False ceiling:** **268** from tile.

## Layout

C-shaped counter plus an island:

- **Fridge** in the A/B corner, back on wall B, side on wall A, doors facing side D.
- **B counter** along wall B, from the fridge to wall C.
- **C counter** along wall C, the full 243 of the solid wall.
- **Island** (peninsula) starting at wall C, flush with the end of the solid wall (113 from side D). It runs 180 toward wall A and is 80 wide. Its far end is 102 from wall A.
- **Walkway** between the island and the B counter: **103** slab to slab, **111** shutter to shutter.

## Appliances

| Item | Model / size | Position |
|---|---|---|
| Fridge | Space 100 W × 75 D × 190 H | A/B corner, doors toward side D |
| Sink | **Ruhe 32 × 18 × 10** handmade single bowl, SS 304, 1.2 mm (bought, delivery expected 21 Dec 2026). Bowl 76.2 × 40.7, 25.4 deep; outside 81.3 × 45.8, rim 2.55 | Wall B, 109.2 to 185.4 from the wall A corner, centred on base units BB1 + BB2. Sub-top cutout = bowl, 11 from slab front, 8.3 from the wall; slab cutout 6 mm smaller all round (75 × 39.5), so the stone overhangs the bowl edge |
| Tap | Wall-mounted | Wall B, about 98 from tile, just below the window sill |
| Hob | Faber Superia HT763 BR AI, 3 brass burners, gas. **76 × 45**, slab cutout **73 × 43** | Wall C counter, 69 to 145 from wall B, 22 from the island |
| Chimney | Faber Hood Silencio BLDC HC SC FL BK IN 90-T. **90 W × 41 D × 49.5 H**, 1500 m³/h | Centred at 107 from wall B (62 to 152). Bottom at **164**, which is 79 above the counter |
| Duct | Ø15 (assumed) | Up through the false ceiling, about 107 in the ceiling void, exit through wall B about 269 from the wall A corner |

## Counter top

- **Material:** Kajaria Calacatta White slab, **15 mm**, slab size **80 × 240**.
- **Finished height:** **85**: skirting 10 + base front zone + grip gap 3 + slab 1.5.
- **Depth:** **60** on walls B and C. Island **80**.
- **Overhang:** shutter faces sit **4** behind the slab edge.
- **Drip groove:** **5 × 4 mm** under the slab, 15 mm from the front edge, so water drips off the groove and not onto the shutters.
- **Backsplash, wall C (hob and chimney wall):** the same slab on the wall between the counter and the upper cabinets, **85 to 164** (79 high), the full **243** of wall C. It runs behind the hob and under the chimney hood.
- **Island cladding:** the same slab on the island top, the back (facing side D, 180 × 85) and the free end (facing wall A, 80 × 85). **All island corners are 45° mitre joints**: top to back, top to end, back to end. The stone wraps the island like a waterfall, with no visible edge thickness.
- **Suggested slab pieces:**

| Piece | Size |
|---|---|
| B counter (fridge to corner front) | 122 × 60 |
| C counter (wall B to island) | 163 × 60 |
| Island top | 180 × 80, 45° mitre on the back and end edges |
| Island back | 180 × 85, 45° mitre on top and end edges. Slab is 80 wide, so 180 × 80 + a 180 × 5 strip at the floor |
| Island end | 80 × 85, 45° mitre on top and back edges (cut along the slab length) |
| Backsplash, wall C | 243 × 79 (one 80 × 240 slab plus a 3 cm strip, or two pieces) |

About **5 slabs** with the backsplash: the kitchen page's **Slab cutting layout** draws each 80 × 240 slab with its pieces, the undermount sink cut-out (75 × 39.5: 6 mm inside the 76.2 × 40.7 bowl all round, so the stone overhangs it; 11.6 from the front, 8.9 from the wall, bowl dotted, rim dashed) and the hob cut-out (73 × 43), mitred edges marked; backsplash in two pieces, joint at 154 from wall B; island back 180 × 80 + a 5 floor strip in two pieces. The island back is 83.5 high but the slab is 80 wide, so it needs a joint or a 3.5 base strip. Confirm with the fabricator.

---

## Key geometry decisions

| Decision | Value | Why |
|---|---|---|
| Upper line | Shutter bottoms at **164**, tops at **264**, 4 filler to the false ceiling (268) | 164 = window top. Same line on wall B, the chimney hood and the C6 shelf |
| Upper depth | Box **40**, shutter face **41.7** from wall | Owner rule. Matches the 41 deep hood |
| Wall B modules | B3, B4 and BB1, BB2 all **47.3**, sharing edges | 142 between the fridge space and the corner, split in three |
| B5 | **45.6**, 1.7 narrower | Its edge must stop at the wall C shutter face (41.7), or it hits C1 |
| Wall C lines | Upper and base edges share **60, 107, 154** | Chimney box 60–154, hob and hood centred at 107 |
| C1 | **18.3** fixed panel (cut 20) | Fills 41.7 to 60. The extra 1.7 sits behind the B5 edge. No CU1 box behind it: UB3 runs on to the CU2 side |
| C2, C3 | 176.5 – 264 (87.5) | 2.5 finger gap above the hood canopy (174), same lip as others, no push latch |
| C4, C5 | 44.5 each, 181 – 264 | Room for the C6 bottle shelf (15.3 open at the front) |
| Fridge side | No side panel. Fridge stands free in its 100 space | Owner decision: panel not needed. BC1 and UB2 sides facing the fridge are prelam, edge banded |
| Base | Box 54.3 + shutter 1.7 = 56, slab 60 | 4 overhang with a drip groove |
| Base fronts | 70 high (10.5 – 80.5), 3 grip gap under the slab | Handle-free with a half bevel. A grip back on edge, 3 behind the box front, closes each gap so the inside is not seen |
| Upper lip | **2.5** below the box bottom, back bevel | Owner chose 2.5 over 3, for a cleaner line |
| Island | Cabinets open toward the walkway. Back and end are clad | Usable front 122.5: IB1 47.5, drawers 50, oil pull-out 25 |

## Decision log

In order, with the reason for each change:

1. The room was measured, side D is open, and the wall C opening is 113.
2. Fridge in the A/B corner. C-shaped counter plus an island from wall C, about 100 walkway.
3. Undermount sink on wall B near the fridge. Hob and chimney on wall C.
4. Real models chosen: Faber Superia HT763 BR AI hob and Silencio BLDC 90-T chimney. 15 mm Calacatta slab. Counter 85.
5. Upper cabinets set from the window top to the ceiling (164–264). The chimney bottom lines up with them.
6. Chimney top fully boxed with shutters.
7. Shutter plan from the owner, then adjusted for proportion: about 47 modules, with edges lined up top and bottom.
8. Island cabinets turned to open toward the room centre. Back and end clad.
9. Handle-free throughout:
   - Base: 3 grip gap with a half bevel. A full bevel chips, so only the back half is bevelled.
   - Uppers: a lip.
10. Base set 4 back from the slab edge, with a drip groove so water does not run onto the shutters.
11. Board changed to 17 mm WPC, which changed every depth and width by 0.1–0.3.
12. Corners: the upper corner is reached through B5, the base corner through BB3. K2 was closed at first, then opened into IC1 (reached through IB1).
13. Upper lip reduced from 3 to 2.5.
14. Push-to-open removed. Every shutter closes on a soft-close hinge, which suits an Indian kitchen (dust, grease, closing fully).
15. Upper shelves set for a 160 cm user: UB2/UB3 at 205 and 235, CU3 at 222.
16. Budget fixed: cabinet work under ₹1.5 lakh, with stone and appliances separate.
17. Hinge positions added: 9 from each end, plus a third hinge in the middle on 100-high shutters.
18. Print layout added. `kitchen/kitchen-plan.pdf` is the set for the carpenter.
19. Fridge side panel TP removed: not needed. The wall B run starts right at the fridge space (100). Modules went back to 47.3, B5 to 45.6, BB3 to 31.3, and the sink to 109.3–185.3.
20. Backsplash on wall C in the same Calacatta slab, 85 to 164, full 243 length.
21. Turned into a static site to host and share with workers: home page with projects, kitchen drawings and 3D in `kitchen/`, Download PDF and Print buttons on every page. TV unit and room wardrobes will be added as new folders.
22. Island stone joints set to 45° mitres on all corners (top to back, top to end, back to end).
23. Sink bought: Ruhe 32 × 18 × 10 handmade, SS 304, 1.2 mm (bowl 76.2 × 40.7 × 25.4, outside 81.3 × 45.8, rim 2.55). Cutout moved to 11 from the slab front so the wider rim stays on the sub-top. Hardware bought: Onsys 0 crank hinges, KA channels, Cargo IQ 240 bottle pull-out; boards and edge band bought.
24. Finger pockets in 17 mm: every pocket floor, the sink grip back and CB3-G changed from 8 mm to 17 mm (stronger, better screw hold, cut from 17 mm offcuts). Only the CC1 hob grip back stays 8 mm, so it keeps clear of the hob cut-out. Still 13 sheets of 17 mm.
25. Inside corners closed: CB3 cut 14.7 (13 shows) and CB0 cut 5.7 (4 shows). The extra 1.7 sits behind the IB1 and BB3 edges and fills the 17 × 17 hole at each inside corner. Both shutters are hinged on the far side, so they swing clear. CC1 Side R stays: CB2 hangs on it. Instead the strips behind CB3 (14.7) and CB0 (5.7) become part of IC1 and BC2: their wall C side, bottom and shelf each run on into the strip as one piece (bottoms and shelves L-shaped, shelves fixed at 45, full depth), to the CC1 side. Nothing can fall into the strips, CB3-B and its rail CB3-R are gone, and CB0-G / CB0-P close the grip gap above CB0 like CB3-G / CB3-P.
26. No CU1 box: the space behind the fixed C1 panel belongs to UB3 (the 40A corner, reached through B5). UB3's wall C side, top, bottom and both shelves run on 20 behind C1 to the CU2 side, one board each (top, bottom and shelves L-shaped, shelves fixed); the UB3 wall C side also replaces the CU1 back. CU1's sides, top, bottom and back are gone, so one less hanger pair (5) and 12 sheets of 17 mm instead of 13. C1 is cut 20 (18.3 shows) and F-C 1.7 longer, so the 17 × 17 hole at the upper inside corner is closed like CB0 below. Hang UB3 before CU2.

## Handle-free system

No handles anywhere.

| Where | How it opens | Size |
|---|---|---|
| Base shutters, drawers, oil pull-out | Open grip gap under the slab, top edge half-bevelled | Gap **3 cm (30 mm)** |
| Between drawer fronts | Same open grip gap | **3 cm (30 mm)** |
| Upper shutters | Shutter drops below the cabinet bottom, pull from below ("lip"), back bevel on the lip | **2.5 cm (25 mm)** |
| Chimney shutters C2, C3 | Same lip as other uppers, with a 2.5 finger gap above the hood canopy. No push latches: every shutter closes fully | **2.5 cm** |
| Side gap between shutters | — | **3 mm** |

**Half bevel (17 mm board):** the front 8.5 mm of the top edge stays flat. Only the back 8.5 mm is cut at 45°. A full 45° edge is sharp and chips easily.

**Base heights from tile:**

| Layer | From | To | Height |
|---|---|---|---|
| Skirting | 0 | 10 | 10 |
| Gap | 10 | 10.5 | 0.5 |
| Shutter front | 10.5 | 80.5 | **70** |
| Grip gap | 80.5 | 83.5 | **3** |
| Slab | 83.5 | 85 | 1.5 |

**Base depth:** carcass 54.3 + shutter 1.7 = **56**, plus 4 overhang = 60 slab.

**Upper cabinets:** carcass **40 deep** everywhere, shutter face at 41.7, including above the fridge. Bottom line **164** (matches the window top and chimney bottom). Top line **264**. A **4** filler strip closes the gap up to the false ceiling (268).

---

## Shutter schedule

"Space" is the opening. "Cut" is the size to order: 3 mm less in width (and in height for uppers; base heights already include the gaps). In the drawings, the dashed V on a shutter points to its hinge side.

| Code | Wall | Part | Type | Space W × H | Cut W × H | Grip edge | Hinge side · qty · from top | From tile |
|---|---|---|---|---|---|---|---|---|
| B1 | B upper | Above fridge, left, 40 deep | Shutter | 50 × 71 | 49.7 × 70.7 | Drops 2.5 below carcass | Left · 2 · 9, 62 | 193 – 264 |
| B2 | B upper | Above fridge, right, 40 deep | Shutter | 50 × 71 | 49.7 × 70.7 | Drops 2.5 below carcass | Right · 2 · 9, 62 | 193 – 264 |
| B3 | B upper | Upper run | Shutter | 47.3 × 100 | 47 × 99.7 | Drops 2.5 below carcass | Left · 3 · 9, 50, 91 | 164 – 264 |
| B4 | B upper | Upper run | Shutter | 47.3 × 100 | 47 × 99.7 | Drops 2.5 below carcass | Right · 3 · 9, 50, 91 | 164 – 264 |
| B5 | B upper | Upper run, box runs on into the corner (blind storage). 1.7 narrower so it clears the C run shutter plane | Shutter | 45.6 × 100 | 45.3 × 99.7 | Drops 2.5 below carcass | Left · 3 · 9, 50, 91 | 164 – 264 |
| F-B | B upper | Top filler to false ceiling, wall A to inside corner | Filler | 240.3 × 4 | — | — | — | 264 – 268 |
| C1 | C upper | Fixed panel (in front of the UB3 run-on) | Fixed panel | 18.3 × 100 | — | — | — | 164 – 264 |
| C2 | C upper | Chimney box, left | Shutter | 47 × 87.5 | 46.7 × 87.2 | Drops 2.5 below carcass | Left · 2 · 9, 78.5 | 176.5 – 264 |
| C3 | C upper | Chimney box, right | Shutter | 47 × 87.5 | 46.7 × 87.2 | Drops 2.5 below carcass | Right · 2 · 9, 78.5 | 176.5 – 264 |
| C4 | C upper | Shutter right of chimney | Shutter | 44.5 × 83 | 44.2 × 82.7 | Drops 2.5 below carcass | Left · 2 · 9, 74 | 181 – 264 |
| C5 | C upper | Shutter at run end | Shutter | 44.5 × 83 | 44.2 × 82.7 | Drops 2.5 below carcass | Right · 2 · 9, 74 | 181 – 264 |
| C6 | C upper | Open bottle shelf: 15.3 clear at front, 17.8 inside | Open | 89 × 17 | — | — | — | 164 – 181 |
| F-C | C upper | Top filler to false ceiling, inside corner to run end | Filler | 201.3 × 4 | — | — | — | 264 – 268 |
| BB1 | B base | Sink unit, left | Shutter | 47.3 × 70 | 47 × 70 | Top 45°, back half | Left · 2 · 9, 61 | 10.5 – 80.5 |
| BB2 | B base | Sink unit, right | Shutter | 47.3 × 70 | 47 × 70 | Top 45°, back half | Right · 2 · 9, 61 | 10.5 – 80.5 |
| BB3 | B base | Blind corner shutter, box runs into hidden corner | Shutter | 31.3 × 70 | 31 × 70 | Top 45°, back half | Left · 2 · 9, 61 | 10.5 – 80.5 |
| CB0 | C base | Filler at inside corner | Filler | 4 × 70 | — | — | — | 10.5 – 80.5 |
| CB1 | C base | Under hob, left | Shutter | 47 × 70 | 46.7 × 70 | Top 45°, back half | Left · 2 · 9, 61 | 10.5 – 80.5 |
| CB2 | C base | Under hob, right | Shutter | 47 × 70 | 46.7 × 70 | Top 45°, back half | Right · 2 · 9, 61 | 10.5 – 80.5 |
| CB3 | C base | Filler at island corner | Fixed panel | 13 × 70 | — | — | — | 10.5 – 80.5 |
| IB1 | Island | Island shutter, hinge on drawer side | Shutter | 47.5 × 70 | 47.2 × 70 | Top 45°, back half | Right · 2 · 9, 61 | 10.5 – 80.5 |
| IB2 | Island | Drawer, top | Drawer | 50 × 15 | 49.7 × 15 | Top 45°, back half | — | 65.5 – 80.5 |
| IB3 | Island | Drawer, middle | Drawer | 50 × 22 | 49.7 × 22 | Top 45°, back half | — | 40.5 – 62.5 |
| IB4 | Island | Drawer, bottom | Drawer | 50 × 27 | 49.7 × 27 | Top 45°, back half | — | 10.5 – 37.5 |
| IB5 | Island | Oil pull-out (25 standard), free end | Oil pull-out | 25 × 70 | 24.7 × 70 | Top 45°, back half | — | 10.5 – 80.5 |
| — | Island | End cladding | Filler | 1.5 × 70 | — | — | — | 10.5 – 80.5 |

---

## WPC construction rules

- Board. 17 mm three-layer prelaminated WPC for carcasses, shutters and panels. 8 mm WPC for backs and drawer bottoms. Density 0.65 g/cc or more.
- Carcass joint. Sides run full height. Top, bottom, rails and fixed shelves fit between the sides. Back panel screws onto the rear of the carcass.
- Base carcass. 73.5 high (10 to 83.5 from tile), 54.3 deep including the 8 mm back. Stands on a 10 high WPC base frame (H1, F1), packed level. Top edges exactly at 83.5 and level: the slab sits on them.
- Upper carcass. 40 deep including the 8 mm back. Hung on concealed adjustable hangers.
- Shutters. Full overlay, 35 mm cup soft-close hinges: Hettich Onsys 4447i, 0 crank (item 9336570), 35 bought (33 + 2 spare), rated for doors up to 25 mm (shutters are 17). Up to 90 high: 2 hinges. Over 90: 3 hinges. Gap 3 mm between shutters.
- Hinge marks. In the elevations, the dashed V points to the hinge side. Small circles show each hinge cup.
- Hinge positions. Cup centre 21.5 mm from the hinge edge. Top and bottom hinges 9 cm from the shutter ends. Shutters over 90 high (B3, B4, B5) get a third hinge in the middle.
- Hinge fixing in WPC. Screw-fixed cups (not press-in), 35 mm hole, 11.5 mm deep (Onsys spec). Mounting plates on plastic expansion dowels or Euro screws in pre-drilled holes. Full-thread 4 × 16 mm screws. Board density 0.65 g/cc or more.
- Tall shutters. Cut along the sheet length, band all four edges, store flat until fitting. Retighten screws and reset the 3 mm gaps after 2–3 weeks.
- Edge band. 1 mm PVC, laminate colour, on every visible edge. All four shutter edges, except the bevelled top edge, which is sanded and sealed.
- Water. Seal all cut edges in the sink cabinet with silicone or edge band.

## Cabinet cut list

Length × width in cm, thickness in mm. Each heading gives the cabinet code, outside size (W × H × D), position and its fronts.

#### BC1 · Sink cabinet · 94.7 W × 71.8 H × 54.3 D (1.7 shorter, for the sub-top) · Wall B base, 100 – 194.7 from wall A · BB1 hinge L, BB2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 71.8 | 53.5 | 17 | Front |  |
| Bottom | 1 | 91.3 | 53.5 | 17 | Front |  |
| Sink sub-top | 1 | 94.7 | 52.7 | 17 | Front | Sits on the box, flush at the back, set back 1.6 from the box front and flush with the sink grip back, so the front looks like the other boxes. Cutout 76.2 × 40.7 (the bowl opening; the slab cutout is 6 mm smaller all round), 9.2 from the left end, 8.3 from the back. Rout a 1.5 mm deep recess for the sink rim around it, about 81.5 × 46, traced from the real sink (detail F4); about 1 of WPC stays in front of it. Seal the cut edges |
| Sub-top cleat, inside top of each side | 2 | 53.5 | 4 | 17 | — | Sub-top screws down into these |
| Sub-top rail, back, on edge | 1 | 91.3 | 6 | 17 | — | Flush with the top of the sides, against the back. Stops the strip behind the bowl sagging. No shelf |
| Sink grip back, on edge (set back 1.6) | 1 | 91.3 | 6.3 | 17 | Front | Under the front edge of the sub-top, flush with it, 1.6 behind the box front, 2 clear of the bowl. Finger pocket for BB1 and BB2, and stiffens the front strip. Screw through the sides and up into the sub-top |
| Grip pocket floor | 1 | 91.3 | 1.6 | 17 | Front | At 75.5, joins the bottom of the sink grip back to the box front. Seal strip on its front edge |
| Back panel | 1 | 94.7 | 71.8 | 8 | — | Cut-outs for waste (Ø5 at 40) and water (at 55) |
| Base frame, back rail, on edge | 1 | 94.7 | 10 | 17 | — | Against the wall, under the back of the box. Packed level on the tile, silicone along the floor |
| Base frame, cross rail under each side, on edge | 2 | 47.6 | 10 | 17 | — | Under each side, flush with its outer face, from the back rail to the skirting. Packed level, silicone along the floor |

#### BC2 · Blind corner cabinet (K1) · 87.3 W × 73.5 H × 54.3 D · Wall B base, 194.7 – 282, runs into the corner · BB3 hinge L

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 1 | 73.5 | 53.5 | 17 | Front | BB3 end |
| Side, wall C end (runs on behind CB0) | 1 | 73.5 | 59.2 | 17 | — | Wall C end. Runs 5.7 past the box front, behind CB0, to the CC1 side, so the strip behind CB0 is closed at the back. 2 L-brackets to the CC1 side. Hidden: no edge band |
| Bottom, L-shaped (runs on behind CB0) | 1 | 83.9 | 59.2 | 17 | Front | Cut 83.9 × 59.2, then notch out 31.3 × 5.7 at the BB3-end front corner, so it is L-shaped: over the K1 part a 5.7 tab runs on past the box front, behind CB0, to the CC1 side, flush at 10. Screwed through both sides (the wall C side runs on too); 2 L-brackets from the tab end to the CC1 side. No frame rail needed under the tab |
| Grip back, on edge (set back 3) | 1 | 83.9 | 8 | 17 | Front | Under the slab, 3 behind the box front. Closes the finger gap: you see this board, not the inside. Screw through the sides and into the top rail |
| Top rail, front (set back 4.7) | 1 | 83.9 | 10 | 17 | — | Flat, right behind the grip back |
| Grip pocket floor | 1 | 83.9 | 3 | 17 | Front | Joins the bottom of the grip back to the box front, so the finger pocket is closed. Glue and pin to the grip back, screw through the sides. Seal strip on its front edge |
| Top rail, back | 1 | 83.9 | 10 | 17 | — |  |
| Shelf, fixed at 45, L-shaped (runs on behind CB0) | 1 | 83.7 | 59 | 17 | Front | Cut 83.7 × 59, then notch out 31.3 × 5.7 at the BB3-end front corner, so it is L-shaped: full depth to the box front (0.2 short) in front of BB3, and over the K1 part a 5.7 tab runs on past the box front, behind CB0, to the CC1 side. Bottom at 45, screwed through both sides (the wall C side runs on behind CB0 too); the tab end sits on a 3 × 3 batten on the outer face of the CC1 side. Fit it while building the box, before the top rails, and set the box in place before CB0 |
| Back panel | 1 | 87.3 | 73.5 | 8 | — |  |
| Base frame, back rail, on edge | 1 | 87.3 | 10 | 17 | — | Against the wall, under the back of the box. Packed level on the tile, silicone along the floor |
| Base frame, cross rail under each side, on edge | 2 | 47.6 | 10 | 17 | — | Under each side, flush with its outer face, from the back rail to the skirting. Packed level, silicone along the floor |

#### CC1 · Hob cabinet · 94 W × 73.5 H × 54.3 D · Wall C base, 60 – 154 from wall B · CB1 hinge L, CB2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 90.6 | 53.5 | 17 | Front |  |
| Back rail, flat at top | 1 | 90.6 | 8 | 17 | — | Stays clear of hob cutout (8.5 – 51.5 from slab front) |
| Grip back, on edge, in front of the hob cutout (set back 2) | 1 | 90.6 | 8 | 8 | Front | 75.5 – 83.5 from tile, up to the slab, 2 behind the box front, so it stays just in front of the hob cutout (8.5 from the slab front). Closes the finger gap fully and carries the stone strip in front of the cutout. Screw through the sides |
| Grip pocket floor | 1 | 90.6 | 2 | 17 | Front | At 75.5, joins the bottom of the grip back to the box front, so the finger pocket is closed. Seal strip on its front edge |
| Shelf, adjustable | 1 | 90.4 | 50.5 | 17 | Front | Keep 15 or more below the hob base |
| Back panel | 1 | 94 | 73.5 | 8 | — | Hole Ø5 for the gas hose |
| Base frame, back rail, on edge | 1 | 94 | 10 | 17 | — | Against the wall, under the back of the box. Packed level on the tile, silicone along the floor |
| Base frame, cross rail under each side, on edge | 2 | 47.6 | 10 | 17 | — | Under each side, flush with its outer face, from the back rail to the skirting. Packed level, silicone along the floor |

#### IC1 · Island corner shutter cabinet · 103.5 W × 73.5 H × 72.8 D · Island, 0 – 103.5 from wall C (0 – 56 is the K2 corner, behind the C run) · IB1 hinge R (drawer side). The K2 corner part is reached through IB1

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 1 | 73.5 | 71.1 | 17 | Front | IB1 end |
| Side, wall C end (runs on behind CB3) | 1 | 73.5 | 85.8 | 17 | — | Wall C end. Runs 14.7 past the box front, behind CB3, to the CC1 side, so the strip behind CB3 is closed at the back. 2 L-brackets to the CC1 side. Hidden: no edge band |
| Bottom, L-shaped (runs on behind CB3) | 1 | 100.1 | 85.8 | 17 | Front | Cut 100.1 × 85.8, then notch out 47.5 × 14.7 at the IB1-end front corner, so it is L-shaped: over the K2 part a 14.7 tab runs on past the box front, behind CB3, to the CC1 side, flush at 10. Screwed through both sides (the wall C side runs on too); 2 L-brackets from the tab end to the CC1 side. No frame rail needed under the tab |
| Grip back, on edge (set back 3) | 1 | 100.1 | 8 | 17 | Front | Under the slab, 3 behind the box front. Closes the finger gap: you see this board, not the inside. Screw through the sides and into the top rail |
| Top rail, front (set back 4.7) | 1 | 100.1 | 10 | 17 | — | Flat, right behind the grip back |
| Grip pocket floor | 1 | 100.1 | 3 | 17 | Front | Joins the bottom of the grip back to the box front, so the finger pocket is closed. Glue and pin to the grip back, screw through the sides. Seal strip on its front edge |
| Top rail, back | 1 | 100.1 | 10 | 17 | — |  |
| Shelf, fixed at 45, L-shaped (runs on behind CB3) | 1 | 99.9 | 85.6 | 17 | Front | Cut 99.9 × 85.6, then notch out 47.5 × 14.7 at the IB1-end front corner, so it is L-shaped: full depth to the box front (0.2 short) in front of IB1, and over the K2 part a 14.7 tab runs on past the box front, behind CB3, to the CC1 side. Bottom at 45, screwed through both sides (the wall C side runs on behind CB3 too); the tab end sits on a 3 × 3 batten on the outer face of the CC1 side. Fit it while building the box, before the top rails, and set the box in place before CB3 |
| Back panel (down to the floor) | 1 | 103.5 | 83.5 | 17 | — | Runs down to the floor. Backing for the island back stone |
| Base frame, cross rail under each side, on edge | 2 | 66.1 | 10 | 17 | — | Under each side, flush with its outer face, from the back panel to the skirting. Packed level, silicone along the floor |
| Base frame, front rail under the corner part, on edge | 1 | 47.6 | 10 | 17 | — | In line with SK-I, from the back of SK-C to the cross rail at wall C. Carries the hidden front of the K2 part |

#### IC2 · Island drawer cabinet · 50 W × 73.5 H × 72.8 D · Island, 103.5 – 153.5 from wall C · IB2, IB3, IB4 on 500 mm soft-close channels

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 71.1 | 17 | Front |  |
| Bottom | 1 | 46.6 | 71.1 | 17 | Front |  |
| Grip back, on edge (set back 3) | 1 | 46.6 | 8 | 17 | Front | Under the slab, 3 behind the box front. Closes the finger gap: you see this board, not the inside. Screw through the sides and into the top rail |
| Top rail, front (set back 4.7) | 1 | 46.6 | 10 | 17 | — | Flat, right behind the grip back |
| Grip pocket floor | 1 | 46.6 | 3 | 17 | Front | Joins the bottom of the grip back to the box front, so the finger pocket is closed. Glue and pin to the grip back, screw through the sides. Seal strip on its front edge |
| Top rail, back | 1 | 46.6 | 10 | 17 | — |  |
| Back panel (down to the floor) | 1 | 50 | 83.5 | 17 | — | Runs down to the floor. Backing for the island back stone |
| Base frame, cross rail under each side, on edge | 2 | 66.1 | 10 | 17 | — | Under each side, flush with its outer face, from the back panel to the skirting. Packed level, silicone along the floor |
| Grip back between drawers, IB4 / IB3 (set back 3) | 1 | 46.6 | 9.5 | 17 | Front | Fixed to the sides, 33 – 42.5 from tile, 3 behind the box front, between the drawer boxes. Closes the finger gap between the fronts |
| Grip back between drawers, IB3 / IB2 (set back 3) | 1 | 46.6 | 7.5 | 17 | Front | Fixed to the sides, 59.5 – 67 from tile, 3 behind the box front, between the drawer boxes. Closes the finger gap between the fronts |
| Grip pocket floor, between drawers | 2 | 46.6 | 3 | 17 | Front | At 33 and 59.5, under each grip back, to the box front. Closes the pockets. Seal strip on the front edge |
| IB2 drawer box side | 2 | 50 | 7.5 | 17 | Top | Box 44 wide × 50 deep × 7.5 high. Box underside 66.7 from tile: set the channels to this |
| IB2 drawer box front + back | 2 | 40.6 | 7.5 | 17 | Top |  |
| IB2 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |
| IB3 drawer box side | 2 | 50 | 15 | 17 | Top | Box 44 wide × 50 deep × 15 high. Box underside 43.1 from tile: set the channels to this |
| IB3 drawer box front + back | 2 | 40.6 | 15 | 17 | Top |  |
| IB3 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |
| IB4 drawer box side | 2 | 50 | 20 | 17 | Top | Box 44 wide × 50 deep × 20 high. Box underside 11.7 from tile: set the channels to this |
| IB4 drawer box front + back | 2 | 40.6 | 20 | 17 | Top |  |
| IB4 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |

#### IC3 · Oil pull-out cabinet · 25 W × 73.5 H × 72.8 D · Island, 153.5 – 178.5 (free end) · IB5 on the basket frame

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side, inner | 1 | 73.5 | 71.1 | 17 | Front |  |
| Side, outer (down to the floor) | 1 | 83.5 | 71.1 | 17 | Front | Runs down to the floor. Backing for the island end stone |
| Bottom | 1 | 21.6 | 71.1 | 17 | Front |  |
| Grip back, on edge (set back 3) | 1 | 21.6 | 8 | 17 | Front | Under the slab, 3 behind the box front. Closes the finger gap: you see this board, not the inside. Screw through the sides and into the top rail |
| Top rail, front (set back 4.7) | 1 | 21.6 | 10 | 17 | — | Flat, right behind the grip back |
| Grip pocket floor | 1 | 21.6 | 3 | 17 | Front | Joins the bottom of the grip back to the box front, so the finger pocket is closed. Glue and pin to the grip back, screw through the sides. Seal strip on its front edge. Two notches 2 × 2 at the front corners for the basket frame |
| Top rail, back | 1 | 21.6 | 10 | 17 | — |  |
| Back panel (down to the floor) | 1 | 25 | 83.5 | 17 | — | Runs down to the floor. Backing for the island back stone |
| Base frame, cross rail under each side, on edge | 1 | 66.1 | 10 | 17 | — | Under the inner side (the outer side runs to the floor), flush with its outer face, from the back panel to the skirting. Packed level, silicone along the floor |
| Oil pull-out basket | 1 | — | — | — | — | 3-tier basket for 250 mm cabinet, inner 21.6 |

#### UB1 · Above-fridge cabinet · 100 W × 68.5 H × 40 D · Wall B, 0 – 100, 195.5 – 264 from tile · B1 hinge L, B2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 68.5 | 39.2 | 17 | Front |  |
| Top | 1 | 96.6 | 39.2 | 17 | Front |  |
| Bottom | 1 | 96.6 | 39.2 | 17 | Front |  |
| Shelf, adjustable | 1 | 96.4 | 37.2 | 17 | Front | At 230 from tile |
| Back panel | 1 | 100 | 68.5 | 8 | — |  |

#### UB2 · Upper B3 + B4 · 94.7 W × 97.5 H × 40 D · Wall B, 100 – 194.7, 166.5 – 264 · B3 hinge L, B4 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 97.5 | 39.2 | 17 | Front |  |
| Top | 1 | 91.3 | 39.2 | 17 | Front |  |
| Bottom | 1 | 91.3 | 39.2 | 17 | Front |  |
| Shelf, adjustable | 2 | 91.1 | 37.2 | 17 | Front | At 205 and 235 from tile |
| Back panel | 1 | 94.7 | 97.5 | 8 | — |  |

#### UB3 · Upper B5, blind corner (40A) · 87.3 W × 97.5 H × 40 D · Wall B, 194.7 – 282, 166.5 – 264 · B5 hinge L

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 1 | 97.5 | 39.2 | 17 | Front | UB2 end |
| Side, wall C end (runs on behind C1) | 1 | 97.5 | 59.2 | 17 | — | Wall C end. Runs 20 past the box front, behind C1, to the CU2 side, so the space behind C1 is closed at the back (no CU1 box). 2 L-brackets to the CU2 side. Hidden: no edge band |
| Top, L-shaped (runs on behind C1) | 1 | 83.9 | 59.2 | 17 | Front | Cut 83.9 × 59.2, then notch out 45.6 × 20 at the UB2-end front corner, so it is L-shaped: one board; over the 40A part a 20 tab runs on past the box front, behind C1, to the CU2 side. Screwed through both sides; L-brackets to the CU2 side. The hangers (H3) go in its back corners as usual |
| Bottom, L-shaped (runs on behind C1) | 1 | 83.9 | 59.2 | 17 | Front | Cut 83.9 × 59.2, then notch out 45.6 × 20 at the UB2-end front corner, so it is L-shaped: one board; over the 40A part a 20 tab runs on past the box front, behind C1, to the CU2 side. Screwed through both sides; L-brackets to the CU2 side |
| Shelf, fixed, L-shaped (runs on behind C1) | 2 | 83.7 | 59 | 17 | Front | Cut 83.7 × 59, then notch out 45.6 × 20 at the UB2-end front corner, so it is L-shaped: full depth to the box front (0.2 short) in front of B5, and over the 40A part a 20 tab runs on past the box front, behind C1, to the CU2 side. At 205 and 235 from tile, screwed through both sides; the tab end on a 3 × 3 batten on the CU2 side. Fit them while building the box, and hang UB3 before C1 |
| Back panel | 1 | 87.3 | 97.5 | 8 | — |  |

#### CU2 · Chimney box · 94 W × 100 H × 40 D · Wall C, 60 – 154, 164 – 264 · C2 hinge L, C3 hinge R, 2.5 lip like the others

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 100 | 39.2 | 17 | Front |  |
| Top, duct hole Ø16 at centre | 1 | 90.6 | 39.2 | 17 | Front | No full bottom, no back. Inner width 90.6 takes the 90 hood |
| Front bottom rail | 1 | 90.6 | 10 | 17 | Front | Bottom face at 179. Hood body passes behind it |

#### CU3 · C4 / C5 with bottle shelf C6 · 89 W × 100 H × 40 D · Wall C, 154 – 243, 164 – 264 · C4 hinge L, C5 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 100 | 39.2 | 17 | Front | Right side is the visible run end: band front and bottom |
| Top | 1 | 85.6 | 39.2 | 17 | Front |  |
| Bottom | 1 | 85.6 | 39.2 | 17 | Front | Bottle shelf floor, bottom face at 164 |
| Fixed floor for C4/C5, roof of C6 | 1 | 85.6 | 39.2 | 17 | Front | Bottom face at 183.5 |
| C6 centre support | 1 | 17.8 | 39.2 | 17 | Front | Middle of the bottle shelf |
| Shelf, adjustable | 1 | 85.4 | 37.2 | 17 | Front | At 222 from tile |
| Back panel | 1 | 89 | 100 | 8 | — |  |

## Panels, fillers, skirting, island frame

| Code | Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|---|
| C1 | Fixed panel, wall C upper corner | 1 | 100 | 20 | 17 | All | Fixed, does not open. 18.3 shows; the extra 1.7 runs behind the B5 edge and closes the 17 × 17 hole at the upper inside corner (as CB0 does below). Behind it the UB3 top, bottom, shelves and wall C side run on to the CU2 side (40A storage, reached through B5). 2 L-brackets to the CU2 side, and screwed into the front edges of the UB3 top and bottom tabs |
| CB0 | Corner filler, base | 1 | 70 | 5.7 | 17 | Front | Fixed on a 3 × 70 batten to CC1 side. 4 shows; the extra 1.7 runs behind the BB3 edge and closes the 17 × 17 hole at the inside corner |
| CB3 | Island corner panel, base | 1 | 70 | 14.7 | 17 | All | Fixed to the CC1 side and to the IC1 front (bottom and grip back) with 2 L-brackets each. 13 shows; the extra 1.7 runs behind the IB1 edge, out to the IC1 box front, and closes the 17 × 17 hole at the corner. The space behind it opens into the IC1 corner part |
| CB0-G | Grip back behind CB0, on edge (set back 2) | 1 | 5.7 | 8 | 17 | Front | 75.5 – 83.5, up to the slab, 2 behind CB0, in line with the CC1 grip back. Closes the grip gap above CB0. L-brackets to the CC1 side and the BC2 wall C side |
| CB0-P | Grip pocket floor behind CB0 | 1 | 5.7 | 2 | 17 | Front | At 75.5, from the grip back to CB0. Seal strip on its front edge |
| CB3-G | Grip back behind CB3, on edge (set back 2) | 1 | 14.7 | 8 | 17 | Front | 75.5 – 83.5, up to the slab, 2 behind CB3, in line with the CC1 grip back. Closes the grip gap above CB3. L-brackets to the CC1 side and the IC1 grip back |
| CB3-P | Grip pocket floor behind CB3 | 1 | 14.7 | 2 | 17 | Front | At 75.5, from the grip back to CB3. Seal strip on its front edge |
| F-B | Top filler, wall B | 1 | 240.3 | 4 | 17 | Front | Scribe to false ceiling |
| F-C | Top filler, wall C | 1 | 203 | 4 | 17 | Front | Scribe to false ceiling. 1.7 longer than it shows at the corner end: it runs behind the end of F-B and closes the corner hole above C1 |
| SK-B | Skirting, wall B | 1 | 131 | 10 | 17 | Top | Base frame front rail. Set back 5 from shutter face. Runs from the fridge space into the corner, to the SK-C line |
| SK-C | Skirting, wall C | 1 | 121 | 10 | 17 | Top | Base frame front rail. Set back 5. Butts against SK-B and SK-I faces, no gap at either corner |
| SK-I | Skirting, island front | 1 | 127.5 | 10 | 17 | Top | Base frame front rail. Set back 5. Runs from the end cladding to the SK-C line |

## Board and hardware totals

| Item | Qty | Note | Bought |
|---|---|---|---|
| 17 mm WPC, 8 × 4 ft sheets | 12 + 1 spare | 32.3 m² incl. shutters and panels. Count from the sheet cutting layout | 15 (K Board, grey): 12 kitchen + 1 TV unit + 2 spare |
| 8 mm WPC, 8 × 4 ft sheets | 3 | 6.1 m² backs and drawer bottoms. Count from the sheet cutting layout | 3 (1 K Board + 2 Thomson Woodplus) |
| Concealed hinge 35 mm, soft-close, full overlay (Hettich Onsys 4447i) | 33 | 15 shutters | 35 (33 + 2 spare) |
| Drawer channel 500 mm, soft-close, pair | 3 | IB2, IB3, IB4 | 4 pairs: KA 4732 soft-close 450 ×1 and 500 ×1, KA 5332 500 ×2 (not soft-close) |
| Oil pull-out basket, 250 mm cabinet | 1 | IB5 | Cargo IQ 240 mm bottle pull-out, 2 tier, on KA runners (check its inside width against IC3) |
| Levelling packers, plastic, 1–5 mm | 1 pack (about 50) | Under the base frame rails. See H2. The frame itself is in the cut list (H1) | — |
| Upper cabinet hanger, concealed adjustable (pair) | 5 | One pair per upper cabinet | — |
| Shelf supports | 20 | 5 adjustable shelves | — |
| Undermount sink, single bowl, SS 304: Ruhe 32 × 18 × 10 handmade, bowl 76.2 × 40.7 × 25.4 deep, outside 81.3 × 45.8 | 1 | BC1, rim sandwiched between the sub-top and the slab | Ruhe 32 × 18 × 10, 304, no tap hole (delivery expected 21 Dec 2026) |
| Self-adhesive seal strip, about 3 mm (brush or rubber) | 5 m | Front edge of every grip pocket floor | — |
| Sanitary silicone, clear, neutral cure | 3 tubes | Sink rim, above and below, the sub-top cut edges, and the base frame along the tile | — |
| PVC edge band 1 mm, laminate colour | about 60 m | Visible edges | 60 m Allure 0.8 × 22, HG |
| WPC screws 50 mm and 35 mm | 2 boxes | Use full-thread WPC screws | — |


## 3D labels

Every 3D page (kitchen, TV unit, beds, wardrobes) has a **Labels** button (off by default; `?labels=show` turns it on).

- **Stickers:** each piece's code and name is printed on the piece itself. Fronts show their code on the room side. Box pieces show "code + piece" on the face that looks into their box: "T3 Side L", "F1 Side rail, right", "W1 Main box Partition".
- **Hover:** pointing at a piece paints it yellow and names it.
- **Click or tap:** pins the piece, so the tip stays put with a working "Parts finder →" link. Click empty space, × or Esc to let go. In the kitchen, a click with Labels on only pins; use the Open buttons to open shutters.
- **Code:** the kitchen has this built into `kitchen/3d.html`. The other three use the shared `assets/labels3d.js` (`Labels3D({...})`). The page tags each mesh with `userData.code` and `piece`, plus `face` / `front` / `grp` where needed, and calls `labels.refresh()` after building the model, while shutters are shut and the bed is down.

### Kitchen details

The kitchen 3D page has a **Labels** button (off by default; `?labels=show` turns it on). Every piece in the model carries its code and name, and the button prints them on the pieces themselves, like stickers:

- **Fronts:** shutters, drawer fronts, the pull-out front, the fixed panels C1, CB0, CB3, the fillers F-B, F-C and the skirtings SK-B, SK-C, SK-I show their code on the room side. A shutter's sticker opens with it.
- **Inside the boxes:** every side, back panel, bottom, top, shelf, top rail, grip back, pocket floor, the sink sub-top and its rails, the drawer box parts and the C6 support show "code + piece" (e.g. "BC1 Side L", "IC2 Grip back", "UB2 Shelf"), on the face that looks into the box. Side L / Side R are as seen standing in front of the box. Hide "Shutters & drawers" or open them to read these.
- **Hidden corners:** a yellow "K1 corner", "K2 corner" or "40A corner" sticker on the back panel inside that corner.
- **Point at a piece** (tap on a phone) with Labels on: that one piece turns yellow and a tip names it, with a link to it in the Parts finder.
- Pieces too small for a readable sticker (thin rails seen on edge) are still named by the highlight.
- Code: every `box()` made while `CODE` / `PIECE` are set carries them (`hollow()` names its own sides, back, bottom, top and shelves); the stickers are built from those tags after the model is made.

## Section menu

The kitchen, TV unit, beds and wardrobes drawing pages each have a section menu, built by the shared `assets/toc.js` with styles in `assets/site.css` (`.toc`). Each page calls `initToc([...groups])` last in its script, so sheets added by the script are listed too.

- **Wide screens (1380 px and up):** a fixed panel on the left. « hides it, and the "☰ Sections" button brings it back. The choice is remembered.
- **Phones and narrow windows:** the "☰ Sections" button opens it as a drawer over a dimmed page. A tap on a section, the backdrop, × or Esc closes it.
- **Groups** fold and unfold, remembered per page. The search box filters by title; Enter jumps to the first match. The sheet being read is highlighted.
- **Not printed:** the menu is hidden in print and the PDFs.

## Parts finders (for the carpenters and the welder)

Every project has a `parts.html` search page (header link "Parts finder", also on each home page card): type a code, get everything about that part, in English or Malayalam. Technical terms stay in English, and the language choice is shared by all four pages.

- **Kitchen** (`kitchen/parts.html`): has its own script, described below.
- **TV unit, beds, wardrobes:** share the engine `assets/parts.js` and the styles `assets/parts.css` (the kitchen uses the same CSS). Each `parts.html` has a short `build()` that reads the drawings page's top-level data through the hidden frame (`w.eval('NAME')`), plus joint texts for each part in both languages. The hardware key rows come from `window.HW_KEYS`, which `assets/hw.js` fills when the page calls `hwKey()`.
  - **TV unit:** boards T1 – T5 (where, cut size, joints, hardware), H1 – H7, and sheet pieces `1-1` … `1-8` from the one-sheet layout.
  - **Beds:** steel parts F1 – F8 and W1 – W2 with King and Queen lengths and how each is welded, the 4 rooms (GF-M … FF-S) with bed and frame size, and H1 – H6. No sheet pieces.
  - **Wardrobes:** W1 and W2 (every piece, grouped by box, each with its joints and the sheet pieces it is cut from), every front W1-D1 … W2-L3 (position, cut size, hinge count and centres, which panel takes the plates), H1 – H10, and sheet pieces (`2-7`, `8-1-3`). `W1 partition` opens that piece.
- A new piece name needs a joint text in that project's `parts.html`, or it shows none.

### Kitchen parts finder

`kitchen/parts.html` (header link "Parts finder", also on the home page card) is a search page for the workers. Type a code and it shows everything about that part:

- **Codes it knows:**
  - Boxes BC1 … CU3.
  - Corners K1 (→ BC2), K2 (→ IC1) and 40A (→ UB3).
  - Every shutter, drawer front and fixed panel (B1, BB1, IB2, C1, CB3 …).
  - Panels, fillers and skirting (CB3-G, F-B, SK-B …).
  - Hardware H1–H8.
  - Sheet pieces from the cutting layout: `5-12` is 17 mm sheet 5, piece 12, and `8-1-4` is 8 mm sheet 1, piece 4.
  - A box code plus a word opens that piece, e.g. `IC1 side`. Plain words search names, e.g. `hinge`.
- **What a card shows:**
  - What the part is and where it goes (wall, distance from the reference corner, height from tile).
  - Outside size or cut size and the board thickness, edge band and grip edge.
  - Hinges: side, count, centres from the shutter top and from tile, cup and mounting plate positions.
  - How it joins to the other pieces, and the hardware on it.
  - Which sheet and piece number it is cut from, with that sheet drawn and the piece highlighted.
  - Every piece of a box, each opening to show its joints.
  - Links to the matching sheet in the drawings.
- **Language:** English or Malayalam (button, or `?lang=ml`). Technical terms stay in English in both. The choice is remembered.
- **Data:** the page loads `index.html` in a hidden frame and reads `window.KITCHEN` (set at the end of the drawings script), so it always matches the drawings. It needs the website or a local server; it does not work when opened as a file. Deep links work: `parts.html#K2`.

## Buying list

What has been bought is marked on the kitchen Buying list ("✓ Bought") and in the Bought column above, without prices. The bills, with expected and actual prices, are in [kitchen/purchases.md](kitchen/purchases.md).

Every project page (kitchen, TV unit, beds, wardrobes) has a **Buying list** section, built by the shared `assets/buy.js` with styles in `assets/site.css`. Prices show on the website only: print and the PDFs hide them (quantities stay). The kitchen page is the exception: it shows no prices at all, on screen or in print (`renderBuy(..., { noPrice: true })`), and its prices are only in kitchen/purchases.md. The kitchen drawings page has a **Buying list** section (header link "Buying list"): one card per item with a simple drawing, the quantity from the totals, and a "✓ Bought" line for items already bought. Hinges: Hettich Onsys 0 crank (9336570), 35 bought for 33 needed. Materials and hardware come to about ₹1,02,300 – ₹1,25,200 including the sink, without labour, stone, tap, hob and chimney.

### Hardware locations and fixing details: TV, beds and wardrobes

The other three pages follow the kitchen pattern. Each has a "Hardware locations" sheet with numbered marks and a key table, and a "Fixing details" sheet. The shared helpers are in `assets/hw.js` (number tags and the key table) and in `assets/site.css` (`.fixgrid`). Each main buying-list card links to its mark ("Where: …"). Screws, glue, edge band, shelf pins and paint are not marked.

- **TV unit** (front view of the box, H1–H7):
  - French cleat with 6 anchors at 15, 55, 95, 145, 185 and 225 from the left end. The middle two are 25 each side of the conduit.
  - Anti-tilt brackets in the middle of the two end bays.
  - Corner brackets and divider brackets.
  - Conduit and the 2 socket boards.
  - H7: the foot-light tube under the bottom panel (dashed).
  - Details F1–F4: cleat, anti-tilt bracket, corner and divider brackets, conduit.
- **Beds** (King frame top view, H1–H6):
  - Barrel hinges, which link to the barrel hinge sheet.
  - M10 sleeve anchors, 2 per wall plate, at 28.5 and 38.5 from the floor.
  - Rubber pads under the legs.
  - Stay rod parts.
  - Plywood: 3 panels of 79, 38.5 and 81.6, with joints on cross rails 2 and 3. Panels 1 and 2 come from one sheet.
  - Grip mat.
  - Details F1–F4: anchors, leg pad, stay rod, ply and mat.
  - The drawing flags that the folded 120 stay hinged at 100 from the head ends at 220, 19.4 past the 200.6 frame. This is still open.
- **Wardrobes** (W1 front views with shutters on and off, H1–H10):
  - Hinge cups and plates, with heights from tile.
  - Locker inset hinges and cam lock.
  - Drawer channels.
  - Rod and brackets.
  - Mirror.
  - Handles.
  - Legs: 3 back and 3 front under the drawer box.
  - Skirting clips on the front legs.
  - Wall L-brackets: 2 per box.
  - Details F1–F6: legs, wall bracket, locker, drawer channel, rod, mirror and handle.

### Kitchen hardware locations and fixing details

The kitchen drawings page has three more sheets before the install order. Each main buying-list card links to them ("Where: …").

- **Hardware locations · plan.** Numbered marks H1–H8 show exactly where each main item goes. The table under the plan gives the quantity, the position and the fixing detail.
  - H1, WPC base frame (no legs): 15 rails plus the 3 skirtings, all in the cut list. The skirting is the front rail, 5 behind the shutter face. BC1, BC2 and CC1 get a back rail against the wall and a cross rail under each side. The island boxes get a cross rail under each side (not under the IC3 outer side), and IC1 a front rail under its hidden corner part, because their 17 mm backs and the IC3 outer side stand on the floor.
  - H2, levelling packers: under both ends of every cross rail and about every 40 along the skirting and back rails.
  - H3: upper hangers. H4: 17 mm WPC sink sub-top on BC1. H5: duct. H6: drawer channels. H7: oil basket. H8: hinges, which refer to the shutter schedule.
- **Base frame · plan.** All the H1 frame rails to scale under the box lines (skirtings as front rails, back rails, cross rails under every box side, the IC1 corner front rail), dimension chains to mark the box side lines on the tile, a per-box rail table (19 pieces) and the build steps: mark, level from the high point with packers, join, silicone, set and fix the boxes.
- **Fixing details F1–F5.**
  - F1: base frame section. Skirting as the front rail, cross rail under the side, packers, screws down through the carcass bottom, silicone to the tile.
  - F2: concealed upper hanger with the hook plate and the notch in the back.
  - F3: sandwich sink rim. The rim sits in a 1.5 mm routed recess on the WPC sub-top with silicone above and below, and the slab clamps it. No clips.
  - F4: sink sub-top plan. 94.7 × 52.7 WPC, 1.6 behind the box front, cutout 76.2 × 40.7 (the bowl; the slab cutout above is 75 × 39.5, 6 mm inside it) (9.2 from each end, 8.3 from the back, 3.7 from the front), rim recess about 81.5 × 46 traced from the sink, back rail and grip back below.
  - F5: duct route from the hood through the CU2 top and the false ceiling to wall B, with a collar and a non-return flap.

## Sheet cutting layout

The drawings page (`kitchen/index.html`, section "Sheet cutting layout") draws every 8 × 4 ft sheet with each piece numbered, and lists where each piece goes. The layout is computed from the same cut list, so it updates when any size changes.

- **Same size, same colour:** pieces of the same size share a colour on the sheet drawings and in the "#" column of each sheet table, so they can be cut together at one saw setting. One-off sizes stay plain. The wardrobes page does the same.
- **Click a piece → 3D:** every piece on the kitchen and wardrobe sheet drawings is a link. It opens the 3D view in a new tab with that piece pinned (Labels on), the camera turned to it, and the shutters hidden first if the piece is inside a box. The 3D page matches the cut list name to its piece by code and shared words ("Side" → "Side L", "IB2 drawer box side" → IB2 "Drawer box side").
- **Sheet layout page:** `kitchen/sheets.html` (header link "Sheet layout") is where the kitchen sheets live on screen. The drawings page shows a button to it, and prints the full sheets in the PDF. The page has a colour legend: one button per repeated size with its piece count. Tap one to pick out all pieces of that size on every sheet. It also has a filter: type a code, a name or "sheet 5". The link keeps the selection (`?size=`, `?q=`). It reads the drawings page in a hidden frame, so it always matches the drawings and the PDF.
- **How good is the layout:** pieces are packed in full-length rip strips, then crosscut (easy on a panel saw). The page tries 8 strategies and keeps the fewest sheets. A check of about 75,000 shuffled orders found nothing better than 12 sheets of 17 mm (about 90 % of the board used; area alone would allow 11, but not with strip cutting and kerf) and 3 sheets of 8 mm (the minimum). With the TV unit added it takes 13, so the TV unit keeps its own sheet.
- **L-shaped pieces** (the IC1 and BC2 bottoms and shelves, which run on behind CB3 and CB0) are nested as their full rectangle, marked "L", with the notch drawn dashed at one corner: cut the rectangle, then cut the notch out. The Parts finder mini sheet shows the notch too.

- Sheet 244 × 122, 5 mm trimmed off every edge, 4 mm saw kerf.
- Panel-saw order: rip strips along the full length, crosscut to length, then rip any crosscut piece that holds two or more parts.
- Shutters and drawer fronts keep their height along the sheet length. Other pieces may turn.
- Result: 12 sheets of 17 mm and 3 sheets of 8 mm. Buy one spare 17 mm sheet for mistakes and the scribe fillers (15 bought: 12 kitchen + 1 TV unit + 2 spare).

## Sink cabinet (ready for the undermount sink)

- Ready for the undermount sink. No front rail and no shelf. Only a 6 back rail and two 4 high side cleats under the slab. The bowl (Ruhe 32 × 18 × 10: 76.2 × 40.7, hanging 25.4) fits inside the 91.3 clear width with 7.6 to spare each side; with its rim (81.3 outside) 5 to spare.
- Sink sub-top (sandwich mount). BC1 is 1.7 shorter (71.8) and carries a 17 mm WPC sub-top on a back rail and a front grip back, set back 1.6 from the box front, so the slab stays at 85 and the front looks like the other boxes. The sink rim sits in a 1.5 mm recess on the sub-top and the slab clamps it: no clips, no studs or epoxy in the stone, no stainless bar. Both cutouts are 76.2 × 40.7, 11 from the slab front and 8.3 from the wall, so the 2.55 rim ends 0.65 inside the sub-top front edge. The sink can only be replaced by lifting the slab.
- Below the bowl. 46.4 clear from the cabinet floor (11.7) to the bowl bottom (58.1) for the trap, waste pipe and a bin.
- Pipes. Waste out through the back panel at about 40 from tile. Water inlet about 55 from tile, to the wall tap at 98.

## Install order

1. Mark level lines on the walls: 10 (base carcass bottom), 83.5 (slab underside), 164 (upper line), 264 (upper top). Check the false ceiling at 268.
2. Finish gas, water, waste and electrical points before any carcass goes in.
3. Lay the base frames (skirting, back rails, cross rails, detail F1), pack them level and silicone them to the tile. Fix base carcasses BC1, BC2, CC1 and island IC1–IC3 on them, screwed down into the rails. Level every top at 83.5 (BC1 at 81.8). Fix the H4 sub-top on BC1 and rout the rim recess. Screw neighbours together.
4. Fix fillers CB0 and CB3, then their grip backs and pocket floors (CB0-G, CB0-P, CB3-G, CB3-P). The bottoms, shelves and wall C sides of BC2 and IC1 already run on behind CB0 and CB3. K2 is the corner part of IC1, open inside. The island cabinets' 17 mm backs and the outer side of IC3 run down to the floor. They are the backing for the island stone cladding.
5. Fabricator templates the slab on the fixed carcasses: sink cutout 76.2 × 40.7 over the sub-top cutout (check against the real sink), hob cutout 73 × 43, drip groove.
6. Set the sink in its recess on silicone, silicone on top of the rim, then place the slab and bond it to the sub-top with stone adhesive or silicone. Wait 24 hours before load.
7. Mount the hood on its wall bracket with its bottom at 164. Run the duct up through CU2's top hole into the false ceiling, out through wall B.
8. Hang the upper carcasses: UB1, UB2, UB3 (its top, bottom, shelves and wall C side run on behind C1), then CU2 (around the hood), CU3. Then fix C1 to the CU2 side and the UB3 tabs.
9. Fit shutters, drawers and the oil pull-out. Set 3 mm gaps. All shutters close fully on soft-close hinges.
10. Fit top fillers (scribed to the false ceiling), and silicone along slab and walls.

---

## Upper shelf heights (160 cm user)

| Cabinet | Shelves at (from tile) | Use |
|---|---|---|
| UB2, UB3 (B3–B5) | 205 and 235 | Below 205 (37 clear): daily items, easy reach. 205 shelf: light items, fingertip reach. Above 235: step stool, spare stock |
| CU3 (C4/C5) | 222 | Floor at 185: daily spices and tea next to the hob. Above 222: stool |
| UB1 (above fridge) | 230 | Stool only, rarely used items |

All shelves stay adjustable on pins.

## Materials

- **Board:** **17 mm three-layer prelaminated WPC** (drawings and cut list use 17 mm). 8 mm WPC for backs and drawer bottoms.
  - Good: waterproof (sink unit), termite-proof, no site lamination.
  - Watch: a bevel cut exposes the core colour, so test one bevelled sample. Screw holding is lower than plywood: ask for 0.65–0.7 g/cc density, WPC screws, good hinges, and hinge screws into faces, not edges. WPC sags more, so keep shelf spans about 60 or less or add support. WPC softens at about 60–80 °C, so keep it away from the burners. It is heavy, so use strong wall anchors for the uppers.
  - Option: WPC for all carcasses, and HDHMR or BWP plywood with laminate for shutters only if the WPC bevel looks poor.
- **Hardware:** soft-close hinges on every shutter (no push-to-open latches anywhere). Simple shelves in the blind corners B5 and BB3. Oil pull-out basket for a 250 mm cabinet.

## Budget options

The cabinet budget is ₹1.5 lakh. The estimate is about ₹1.12 lakh, so these are optional. None is applied yet.

1. **Island back and end in WPC, not stone.** This mostly saves on the stone/tile budget, which is separate. The island cabinets' 17 mm backs act as the backing either way.
2. **Normal hinges instead of soft-close** on uppers, which are opened less often. Keep soft-close on the base shutters.
3. **Ball-bearing telescopic drawer channels** (local brands) instead of premium tandem runners.
4. **Fewer adjustable shelves:** use fixed shelves screwed in place, so no shelf-support pins are needed.
5. **Skip the C6 open shelf.** Run C4/C5 down to 164, with one less fixed panel and no centre support.
6. **WPC base frame instead of legs** (already chosen): offcut strips, no legs or clips to buy. Avoid aluminium skirting.

Keep: 17 mm WPC everywhere water reaches (sink and base), soft-close on base shutters, and the WPC sub-top under the sink.

## Colour idea (not decided)

- **Uppers:** light matte, close to the Calacatta white.
- **Base and island:** darker colour (deep green, navy or walnut grain). The grip lines read better on a darker colour.
- **Island back and end:** Calacatta slab as the feature.
- **Skirting:** base colour, set back about 5 cm.
- **Hood front and C6 shelf edge:** same colour, so the band under the uppers reads as one line.

---

## Open items

- [ ] **Chimney height:** bottom at 79 above the counter. Gas hobs usually want 65–75. Check the Silencio manual.
- [ ] **Hood canopy thickness:** drawn 10. Measure the real one. C2/C3 bottoms follow it (canopy top + 2.5 finger gap).
- [ ] **Fridge:** check side clearance in the 100 space, and that its doors open past 90° next to wall A.
- [ ] **Fridge model:** confirm it fits the 100 space between wall A and the B run, including side ventilation gaps.
- [x] **K2 island corner:** opened into IC1. IC1 runs to wall C (103.5 long) and K2 is reached through IB1, like K1 through BB3.
- [ ] **Budget extras:** branded hinges and channels, prelaminated WPC inside the boxes, buffer.
- [ ] **Print set:** keep or drop the wall A page (it shows only the fridge panel).
- [x] **Sink:** bought, Ruhe 32 × 18 × 10 (bowl 76.2 × 40.7 × 25.4). Delivery expected 21 Dec 2026. Still to do: measure the real rim and corner radius before the recess and the slab cutout are made.
- [ ] **Duct:** real diameter (Ø15 assumed) and the wall B exit position.
- [ ] **Board:** cut one bevelled 17 mm WPC sample and check the core colour before cutting all shutters.
- [ ] **Slab:** confirm 45° mitre joints and the 5 strip at the bottom of the island back. Final slab count from the fabricator.
- [ ] **Gas:** cylinder under the hob or piped gas? A cylinder needs a ventilated cabinet.
- [ ] **Colours.**
- [ ] **LED strip** under C6 and the uppers (optional).

## Floating beds (Rev 7, budget build, draft for the welder)

- **Rooms:** ground floor and first floor main bedrooms 360 × 360 (King 78″ × 72″), ground floor and first floor secondary 360 × 330, bed head on the 360 wall (Queen 78″ × 66″). Mattresses: Wakefit ShapeSense Orthopedic, 8″ in the ground floor main, 6″ elsewhere.
- **Steel (ISI MS ERW, IS 4923):** outer frame 60×40×1.6 rectangular tube on edge (2.0 mm for heavy jumping); 4 cross rails and a centre rail 40×40×1.6 square tube; 2 legs 50×50×2, each up to the 40 deep 4th cross rail through a 6 mm cap plate 60 × 80 (welded all round), with 2 gussets 75×75×4 (one along the cross rail, one along a new 40×40 leg rail F8 from the 4th cross rail to the foot rail) and a 70×70×4 base plate on a 5 mm rubber pad (each leg cut to fit on site after the head hinges are fixed; a thin packer if 1 – 2 mm short; levelling feet considered and dropped (cost, can work loose), left as the welder's option); no tie between the legs (expert review 1 Jan 2027: the glued ply and the 2 wall hinges take all sway; tight hinges with a 1 – 2 mm washer each, anchors re-tightened after a month; a bed on 4 legs needs a tie between the head legs); stay rod 20 NB pipe, 100 long, hinged at 95 (folded it ends short of the foot), with an R-clip locking pin; weld-on barrel hinges Ø20; wall plates, hinge arms, hinge lugs and gussets in 6 mm plate. About 39–41 kg steel per bed (King 41.4, Queen 39.5).
- **Top:** 12 mm MR plywood in 3 panels, glued (PU adhesive) and screwed every 15 cm to every rail, Ø25 vent holes on a 15 cm grid.
- **Why this strength:** the first draft (50×25×1.6 rails, 40×20 cross rails, 12 mm ply) would bend at the 40–45 cm foot overhang if someone jumped on the foot edge and would feel springy. The upgraded frame stays within safe stress when jumping and feels like a normal solid bed. It cannot tip: the bed's weight holds the head pins down and the legs sit right under a cross rail.
- **Head:** the frame sits **3 cm from the wall**. Two **mirrored weld-on barrel hinges** (bullet hinge Ø20 × 100, heavy duty, grease nipple): the rod half on a wall bracket (6 mm wall plate 100 × 150 with 2 × M10 anchors + 33 × 35 arm), the pipe half on a 50 × 30 lug on the head rail back face. Axis 3.3 cm from the wall, 34.3 cm from the floor (level with the ply top). Both rods point to the bed centre, so the bed cannot come off or lift on a jump. Fit: slide the brackets onto the bed's pipes, then bolt them to the wall. Ply starts 2 cm in from the head end, clear of the pipes.
- **Cleaning (rare):** take the mattress off, lift the foot end up to 45°, fold the stay rod down. Because the hinge axis is level with the ply top, the bare frame swings up clear of the wall. Day to day, a flat mop or robot vacuum reaches under the 26 cm gap. Lifting the bare frame needs two people (about 43 kg at the foot end for a King).
- **Bed wall (no padded headboard, carpenter; beds/index.html#wall, bed 3D "Wall panel + side tables"):** 17 mm prelaminated WPC panel, Z 26 – 116 (bottom level with the frame bottom), 57 past the frame each side, in 3 pieces (centre = frame width, sides 57) with 6 mm shadow grooves (black U-channel) at the bed frame edges; panel face no more than 2.0 from the wall (head rail at 3.0; 8 mm gauge), on 4 pairs of low-profile Z-clips per piece in 2 rows (about Z 108 and 45) rebated into the back + PU adhesive beads on 2 mm packers; 2 hinge notches 16 × 16 (Z 26 – 42) in the panel bottom at the bed edges (9 in the side piece, 7 in the centre piece) so the wall hinge plates bolt straight to the wall and the hinge pipes clear; cut round the socket boards (Z 65 – 75, one above each table, with USB; 25 mm box extenders); the bed-side switch board (about Z 120) should go to Z 100 (on the panel) or 125+, not on the top edge. Floating side tables 40 × 30 × 15, top at 57, bottom at 42, 12 from the frame, open front with a 17 mm back (T5), front corners and edges eased with a 3 mm round, on a welder-made bracket (wall plate 30 × 13 × 6 mm with 4 M8 anchors in 2 rows, resin in hollow block, + 2 arms 25×25×1.6 × 28) through a 32 × 14 window in the panel. GF secondary: door beside the bed head, so the bed is set 12 off centre away from the door (the right hinge plate, 8 past the frame, must clear the opening at 270), the panel ends flush with the side cover on that side, and 1 table (left). 5 WPC sheets for all 4 rooms (6 with the side cover). At the head, the hinge pipe halves (2.4 cm above the ply) stop the mattress sliding toward the wall. Shown in house 3D too. Light bar (misc page) at 145 – 150, 29 above the panel top.
- **Side cover (bed 3D "Side cover"):** 17 mm prelaminated WPC boards, same as the wall panel: S1 side boards 196.8 × 7.2 ×8 (frame bottom to ply top, from 5.5 past the head end, clear of the hinges), S2 foot boards King 187.3 × 8.7 ×2, Queen 172.0 × 8.7 ×2 (stand 15 mm above the ply: the mattress stop along the whole foot, so no steel foot stops). 45° mitres at the foot corners, edge band top and bottom (about 50 m for all 4 beds). Screwed from inside: welder drills Ø10 (inner face) + Ø5 (outer face) every 30 cm at mid-height of the side and foot rails, carpenter drives 4 × 16 pan-head screws into the board backs (2 per bay between the cross rails, about 26 per bed; a 25 would come through the face). Foot mitres eased with a 3 mm round. Lifts with the bed. Bed 3.4 wider; side tables 10.3 from the boards. Cut from a 6th 17 mm sheet (the 7 table backs T5 moved to sheet 5, so sheet 6 keeps about 1 cm spare; sheet layouts on the beds page). Edge band about 95 m in all (2 rolls of 50 m).
- **Mattress grip:** anti-slip rubber mesh mat on the ply; the 17 mm foot cover board stands 15 mm above the ply at the foot; the hinge pipe halves at the head. (The steel foot corner stops F9 are dropped.)
- **Made to the measured mattress:** buy the mattresses first and measure each one. Frame width = mattress width + 1 cm (0.5 each side); frame length = mattress length + 2.5 cm (2 at the head so the mattress clears the hinge pipes, 0.5 at the foot). The drawings use Wakefit label sizes (King frame 183.9 × 200.6, Queen 168.6 × 200.6); the welder adjusts every length by the measured difference.
- **Heights:** frame underside 26, frame top 32, ply top 33.2. Mattress top 53.5 (8″) or 48.4 (6″).
- **Rejected options:** a 10 cm Japanese-style platform ledge round the mattress (needs a wider steel frame to stand on, heavier to lift, loses 10 cm of walkway, shin edge), a 23 cm deep side skirt (too heavy-looking), a flat 6 mm WPC strip and an aluminium L angle 76 × 38 (₹12,000–20,000 for 10 lengths; the 17 mm board is cheaper, stronger and covers the top edge itself), a 16 cm wall ledge (bed far from the headboard), an 18 cm pull-out slot (extra cost), an open-top hook cup (can lift on a hard jump, needs keeper pins), a headboard fixed to the bed (hits the wall when lifting).
- **Cost (rough; item prices are on the site's Buying list, never in the PDF):** budget build about ₹9,000–12,000 per frame (King ₹9,100–11,900, Queen ₹9,000–11,700): steel ₹2,900–3,700, 2 barrel hinges ₹200–300, 12 mm MR ply ₹2,200–3,000, hardware + grip mat ₹700–1,000, welding ₹2,500–3,000, enamel paint ₹600–900. No padded headboard (dropped for the wall panel). The earlier spec (2.0 mm rails, 18 mm BWR ply, powder coat) was about ₹14,000–20,700 per frame.
- **Finish:** red-oxide primer + 2 coats matt enamel (black or gray). Powder coat optional.
- **Open:** wall type at each bed head (needs brick or RCC for the hinge brackets), door and window positions.

## TV unit (Rev 1)

- **Wall:** 350 wide. Unit centred, 55 free each side.
- **Box:** 240 long × 30 deep (wall to front edge) × 25 high, floating, bottom 30 cm off the floor (top at 55). Open front, no back panel, no shutters.
- **Board:** one 8 × 4 ft sheet of 17 mm prelam WPC gives everything: top and bottom 240 × 30 (sheet ends trimmed square first, so 240 rather than the full 244), 2 sides 25 × 30, 2 dividers 21.6 × 26.6, 2 cleat strips 220 × 8, with a spare offcut.
- **Joints:** all 4 outer corners mitred at 45° with PU glue and a 25 × 25 L-bracket inside each. Front edges edge-banded.
- **Bays:** 2 dividers, 3 equal bays of 77.7. Dividers stop 3.4 short of the wall, leaving a cable channel along the whole back.
- **Hanging:** French cleat (two 45° WPC strips) inside, under the top at the back, wall strip on 6 anchors. 2 anti-tilt L-brackets at the bottom back.
- **Cables:** 32 mm PVC conduit in the wall from a box behind the TV (about 105 cm) down to a box in the middle bay (about 40 cm). Socket board in the middle bay and one behind the TV.
- **TV:** drawn as 55″ (123 × 71) on its own wall bracket, bottom at 70 cm. For 65″ keep the bottom at 70.
- **Foot light (H7):** one LED T5 tube, 1100 mm (Luker Lumos Ecco LT5-24P, 24 W, neutral white 4000 K, ₹480; the 4 ft LT520P is not made in neutral white), screwed under the bottom panel, centred, about 10 back from the front edge, so it is hidden and lights the floor below. Own switch, wired from the middle-bay box.
- **Cost (rough; item prices are on the site's Buying list, never in the PDF):**

  | Item | ₹ |
  |---|---|
  | 17 mm prelam WPC sheet, 8 × 4 ft | 4,500 – 7,500 |
  | Edge band about 6 m + PU glue | 300 – 450 |
  | L-brackets, screws, 8 wall anchors | 300 – 550 |
  | LED T5 tube 1100 mm (foot light, H7) | 480 |
  | Carpenter (about 1 day) | 1,500 – 3,000 |
  | **Unit total** | **7,100 – 12,000** |

  The WPC sheet is more than half the cost: compare 2–3 brands at 0.65 g/cc, ask for a fixed job price, and reuse a kitchen offcut if one is 240 × 90 or larger. Glass doors or an LED strip add about ₹2,000–5,000.
- **Options later:** glass flap or sliding doors (needs a vent slot along the top back), LED strip under the top.

## Pocket wardrobes (Rev 1, draft for review)

Three wardrobes, each filling a small pocket with walls on three sides, floor to false ceiling. All sizes come from the DATA block at the top of the script in `wardrobes/index.html`.

- **Pockets:** type W1 128 wide × 204 deep (assumed 2 of these), type W2 155 wide × 184 deep (1). To confirm: which size is doubled, and the false ceiling height (assumed 268).
- **Three stacked boxes** because a sheet is only 244 long: drawer box 10 – 45, 85 deep; main box 45 – 220, 70 deep; loft box 220 – 266, 70 deep. Ceiling filler scribed to the false ceiling. Plinth 10 with skirting set back 5.
- **Ledge:** the drawer box is 15 deeper than the main box, so its top makes a 15 cm ledge at 45. Chosen over a ledge at 75 (cuts the mirror short) and no ledge (cheapest).
- **Width:** carcass = pocket − 2 × 2.5 wall fillers. Three equal shutters per zone (40.7 for W1, 49.7 for W2), 3 mm gaps.
- **Inside:** one partition behind the S1/S2 joint. Left bay: locker at the bottom (up to a fixed shelf at 80), adjustable shelves at 115, 150, 185. Right bay: hanging rod at 212. Three drawers (600 mm channels) in the drawer box, lined up with the shutters.
- **Toilet doors (80 × 240, swing into the toilet, hinged at the pocket-opening edge, owner confirmed):** W1 pocket in the right side wall, W2 pocket in the left side wall, both with the far edge at the pocket opening (W1 124 – 204, W2 104 – 184 from the back wall). Clear with everything closed. In W2 the open S1 (to 119.7) and the pulled-out D1 (to 131.7) pass the door edge at 104; in W1 only the pulled-out D3 (131.7) passes 124. Close them before using the door.
- **Mirror:** on the middle main shutter S2, 4 mm glass, 3 border, 50 – 215 from tile.
- **Locker (not a steel safe):** the bottom of the left bay, closed by a small 17 mm WPC door set 2 behind the box front, with 2 normal inset hinges and a cam lock. Owner decision: just a lockable box, the same lock as a cupboard shutter.
- **Handles:** drawn as aluminium bar handles (not decided; handle-free is an option).
- **Boards (all three, from the sheet layout):** 20 sheets of 17 mm + 1 spare, 6 sheets of 8 mm.

## Drawing labels (all pages)

No label in any drawing may overlap another label, run off the drawing, or have a line drawn through it. The rules the pages follow:

- **Short dimensions:** when a dimension label is longer than its line, it moves one row out (horizontal) or is written level beside the line, on the side away from the part (vertical).
- **Halo:** dimension labels have a white halo, so any line behind them is broken around the text. Labels on shutters, panels and slabs get a halo in the panel colour, so swing lines and panel lines stop short of the text.
- **Narrow parts:** labels on narrow panels are turned along the height or set smaller to fit. Cutting-layout pieces show the number and size, or just the number when space is short.
- **Notes:** long notes go outside the part, under the drawing or beside it with a leader, never across rails, shelves or the stone hatch.

## Sources

- [Faber India: Hood Silencio BLDC HC SC FL BK IN 90-T](https://faberindia.com/products/hood-silencio-bldc-hc-sc-fl-bk-in-90-t)
- [Vijay Sales: Faber Silencio BLDC 90](https://www.vijaysales.com/p/246215/faber-silencio-bldc-90cm-1500-m-hr-suction-bldc-motor-single-layer-filter-auto-clean-gesture-touch-control-9-speed-options-2-led-lamps-325-0741-623-black)
- [Decure: Faber Superia HT763 BR AI](https://decure.in/products/faber-hob-superia-ht763-br-ai-100045)
- [Multibrand Appliances: HT763 specs](https://multibrandappliances.com/product_specs?id=6036)

## House 3D model

`house/3d.html` is the whole building in 3D (three.js, like the other 3D pages), built from the architect's permit drawing (`Chandran Aickadu permit-A2.ignore.pdf`, 1:100, 19/07/2024; git-ignored) and `house-3d-spec.md`.

- **Axes:** plan X 0 – 1504 left to right (east to west), Y 0 – 792 back to front (south to north, verandah to 992), Z up from the GF floor. In three.js x = X, y = Z, z = Y; north (the road) is +z.
- **What is modelled:** plinth 50 with stone band and footings 120 below ground; GF and FF walls (24) with every door and window from the plan, plus a 90 door from the work area into the ground floor bedroom's back-east corner (from the electrical drawing); in that bedroom and first floor bedroom 1 the bed head is on the east wall (switch board side), not under the window; one ground floor level (no sunken living); Kajaria floor tiles, full white body, long side across the front: Aesthetic Bianco 120 × 180 glossy in the open hall (dining, family living, drawing) and the living extension, Statuario Luxe 60 × 120 glossy in every other room and on the first floor balconies, Statuario Luxe 60 × 120 matte in the toilets; toilet walls tiled floor to ceiling in Statuario Luxe 60 × 120 glossy, with the two 90 wide shower walls in Onyx Terquoise 60 × 120 glossy; the dog-leg stair (19 risers × 16.32) as floating treads (6 thick, open risers) on a central spine beam, flight 1 treads from the bottom 120, 60, then 30, the bottom 3 sharing one back edge (step 1 sticks out 60 past step 2, step 2 30 past step 3; foot at X 425), flight 2 treads 25, with a glass balustrade standing on the treads (top edge free) and a round handrail fixed to the glass face on the walking side; the FF slab with the stair hole and the double-height void; the open terrace and 90 ledge; side balcony 260 and front balcony 200 with glass railings (every glass railing frameless, top edge free, round handrail fixed to the glass face on the walking side); the roof slab at 620 with 50 deep edge beams (570 – 620) flush with the slab edge, the same as the ground floor top (260 – 310), 150 overhang over the stair core, and its front edge at 992 across the whole front (over the stair and dining front, the extension and the balconies); the old courtyard as a double-height, roofed extension of the family living (same floor level and tiles), with a fixed glass 60 wide × 180 high in its east side wall (EX2, Y 820 – 880, sill 30, position assumed), its walls clad in Kajaria light timber oak wood-look tile 20 × 120 (horizontal rows) rising to about 718; the ground floor base under the verandah as one smooth 50 band (−50 – 0) mirroring the ground floor top, with the verandah floor top in timber oak wood-look tile 60 × 120 and the entry steps cut into its front edge, and no planter; the open verandah under the whole balcony footprint (no ground floor pillars; two first floor pillars on the balcony corners); the bay window; ground floor windows and the side stair window (GW 150 × 145, sill 90 above the landing) as Tata Pravesh steel windows in wood finish (glass casements, mosquito mesh, safety grill); the kitchen window 180 × 60 fixed glass (sill 104, Y 258 – 438 from the wall C corner, as in the kitchen drawing); a plain gypsum false ceiling over the kitchen at 268, the top of the upper cabinets, with the kitchen lights, fan and ceiling exhaust fan in it; every exhaust fan (kitchen and all toilets) is a ceiling exhaust in the false ceiling, ducted out through the wall above it, so the wall EF openings are now high duct outlets (265 – 295 above each floor); a plain gypsum false ceiling at 260 in every toilet, toilet tiles floor to false ceiling; a plain false ceiling at 268 in all 4 dressing areas (ground floor wash / dress, first floor dress 1 and 2), the same as the kitchen and the wardrobe pages, the wardrobes running up to it; the stair front window fixed glass about 400 tall in four panes; the old courtyard's front wall 60 behind the balcony / beam line; the first floor slab's 90 overhang on the east only beside the kitchen and work area; the four first floor sliding glass doors full height to 260, under a gypsum false ceiling at 260 (Z 570) that hides the beams: floating (15 short of the walls, LED cove strip washing the walls) in both bedrooms and over the hall, void and extension, plain over the toilets (260), dress areas (268), stair and balconies; the same floating false ceiling at 260 in both ground floor bedrooms (the ground floor hall, under the first floor corridor round the void, has a plain gypsum false ceiling at 260 flush to the walls with the magnetic track concealed in it, no cove); furniture: the real models from the kitchen, beds, wardrobes and TV pages, opened in hidden frames and copied in place (kitchen, all four floating beds, W1 in both 204 × 128 dress areas, W2 in first floor dress 1, the 65" TV unit on the extension wall), with simple stand-ins until they load or if the pages cannot be opened (e.g. from file://); lights, boards, bed-head light bars and the under-bed lights (one 2 ft LT510P 10 W warm white tube under each ground floor bed frame, a soft night light) placed round that furniture; the plot, road, well, septic tank, soak pit, rain water tank and 3 m gate from the site plan.
- **Controls:** Level (whole house, or cut at 1.5 m above either floor), Roof, Furniture, Room names, Part labels, Walls (hide), See-through walls, Electrical, Electrical codes (EL code on every fitting, coloured by type; board codes K1 … in their descriptions), CCTV, Site, Foundation (see-through ground), and views Aerial, Front, West, Back, East, Plan, Inside. Everything changed is kept in the link (`assets/urlstate3d.js`).
- **Colours:** beams, bands, roof, balcony and verandah tops, base band, steps, pillars and outside undersides in Asian Paints Mineshaft (8285, #484a48 from the swatch); outside walls plain light grey (#d1d3c8, the Archi Concrete Distressed colour, no texture); inside full white. Outer wall faces get a 1 cm colour skin made in `wall()`.
- **Part labels:** a code on every wall (WL), window (WN), door (DR), sliding door (SD), exhaust duct outlet, the kitchen chimney duct hole and the hall exhaust (all 8": two ceiling vents with fan-on LED rings (LS2835 WW about 1.05 m each from the bedroom rolls, one LSD02 / LESD02V1 driver for both rings at the inline fan service panel in the master toilet ceiling, on the fan's switched line; in the quotation) over the double-height area, Y-joined ducts, trunk to an inline fan in the first floor master toilet ceiling over the WC, out through the 8" hole on the WC side), the master toilets' exhaust hole at the centre and air-in hole on the basin side, the new fresh-air inlet hole and grille of each toilet (EF; the ducts show with the Ventilation button; toilet holes 6", kitchen 8"; outside bends: inlet elbow down with mesh, below the exhaust; exhaust cowl sideways away from the inlet with a gravity flap; passive inlet: hole beside the outlet, Ø 10 aluminium duct above the false ceiling, air-in grille on the far side near the door), beam and band (BM), slab (SB), gypsum ceiling (GY), pillar (PL), railing (RL), stair part (ST), plinth / floor / step (PN), footing (FT), extension part (EX), bay window part (BW), roof item (RF), site item (SI) and electrical fitting (EL), so each can be called right or wrong by code. Tap a code for what it is and its size; the list under the view flies to any code; `?piece=WN3` opens on it. Wall, opening and railing codes are made in `wall()` and `glassRail()`, the rest with `tag()` / `tagBox()`; numbers follow build order, so adding a part can shift later numbers.
- **Electrical:** the Electrical button shows the fittings from the Figma electrical drawings (`Frame 29.ignore.pdf` ground floor, `Frame 30.ignore.pdf` first floor; git-ignored): fans, LED ceiling lights, spot lights, outside wall lights (7 Luker Boxy LBKOVD12 oval bulkheads, 12 W), tube lights, LED strips and cove strips, outside LED channel lights (5 runs ≈ 44 m, 48 m ordered incl. 2 m spare, Luker LSO2835N 220 V outdoor strip in LPL2414E BK black profile), the hall magnetic track (concealed in the hall false ceiling; one track to look at, 3 circuits M1 dining, M2 family living, M3 drawing, each with its own LMTDR100 driver; 8 linear heads, 3 / 3 / 2: dining 2 LMTLN18 lens heads beside the table + 1 LMTLN20 at the table end (56 W), family living 3 LMTLN20 diffuser heads over the sofa (60 W), drawing 2 LMTLN18 (36 W)), 9 mini linear COB lights (Luker LCOB602SQ, 12 W, 4 heads) in the first floor floating ceiling: 6 spread from the first floor family living along the void railing (not a line look) (reachable from the first floor), and 3 in the first floor family living (one at each end, one in the middle) about 85 in from the front wall (clear of a possible TV), toilet fittings and lights from the toilet drawing (Frame 84, git-ignored) and the Jaquar list (wall-hung WC 36 × 58, under-counter basins 60.5 × 41 (master, floating vanity box, floor clear) / 48.5 × 37, 30 × 30 overhead shower on a 20 ceiling arm, glass between wet and dry): each toilet has a mirror light bar over the basin (Luker LMR14, 14 W, 3-IN-1) one dry-zone ceiling light (Luker Vito LVR08D, 8 W round downlight, Ø 10) and one sealed IP65 surface panel in the shower (Luker Gesto LBKRDSL10, 10 W, cool white), in the shower corner farthest from the overhead shower so steam does not reach it; a ceiling light in the work area, fewer outside spots (side balcony 3, verandah west 3, stair / dining front one row of 3, front balcony 2, verandah under the front balcony 2; the LED track lights cover the edges), outside lights in amber (inside spots yellow-green), groups of 2 small COB downlights (Luker Corvus LCOBR07 N, 7 W, 60° beam, white body, Ø 8.4 cm, centres 10, 1.6 apart; chosen 2026-12-29 at ₹515, was 3 × LDR05 MTL, then LAGCOB07 S2 (20°), then LEAGCOB07 (probably 20°)) in the bedrooms (4 groups = 8 each; the bay window has 2 Vito LVR08D in warm white), one Luker Elegant Neo LNPR12N (12 W slim panel, NW; fallback Vito LVR12D) in each of the 4 dressing areas (wash area included), LNPR12N also in the kitchen; an LT5-24P tube on the work area ceiling, 2 anti-glare COB downlights only in the staircase (Luker Corvus LAGCOB12, 12 W, 25° narrow beam, white; one per flight, no wall lights), outside ceiling spots 26 – 30 from the wall to wash it (13 Luker Louis LECOBB07 RG, 7 W concealed COB, black; the 3 over the 400-high stair / dining window narrow 38° Corvus LAGBCOB07 BK; normal types for price), switch boards with their codes (K1 – K8, D1 – D4, B1 – B6, T1, S1, S2, 1 – 8), doorbell camera, TV, router, MDB and CCTV console (the drawing's Dolby speakers are hidden for now: `SPEAKERS = false`). A separate CCTV button (off at start) shows the cameras with their view cones. A Light beams button (off at start) shows the beam and light colour of every light: cones for spots and downlights, wedges for linear lights, the cove wash up onto the ceiling and the bed-head glow; orange = warm white 3000 K (everything in the 4 bedrooms: panels, bay window, cove, bed-head and under-bed), cream = neutral white 4000 K (everything else, inside and out), with a small key on the view. Picking a floor shows only that floor's fittings and beams: Ground floor hides the first floor lights and their beams reaching down, First floor hides everything of the ground floor. While Walls is on, each beam stops at the nearest wall on each side of its light (found by a ray from the light, so light does not pass into the next room); with Walls off the beams run free. An Electrical codes button (off at start; turns Electrical on) shows only the EL codes of the electrical fittings, without the other part labels; tap one to see what it is, or quote the code to ask about that fitting. Every fitting has an EL part code. Positions are scaled off the drawings (±10) and set on the model's walls; board heights are assumed. They are drawn in their own scene (`elecScene`) after the house with their own cut, so a level cut still shows that floor's ceiling fittings. The switch board schedules are listed on the page.
- **Assumptions** are listed on the page (slab 12, window heads 210, sills, a 100 high concrete parapet round the terrace, no roof over the open terrace). The front sunshade outline on the FF plan is left out because the front elevation does not show it. At the back, both the ground floor top and the roof have a thin 90 sunshade (slab thickness only); the deep 50 top stops at the pillar line, and the side balcony's back rail runs straight from the house wall to the back pillar. The roof water tank sits over the centre of the two first floor toilets.

