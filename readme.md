# Kitchen Cabinet Drawings

2D drawings for a handle-free modular kitchen: plan view, wall elevations, island views, handle-free details and a full shutter schedule. Every drawing is generated from a few numbers in one HTML file, so a size change updates every view at once.

All dimensions are in **cm**, measured from the tile floor, unless a line says **mm**.

| File | What it is |
|---|---|
| `kitchen-plan.html` | The drawings. Open in any browser. Sections: plan view; wall A, B, C elevations (hinge side marked with a dashed V); island elevation and cladding; handle-free details A–C; shutter schedule; WPC rules; cabinet cut list; panels list; board and hardware totals; sink cabinet section; carcass views with shutters removed (walls B, C, island); drawer cabinet section; oil pull-out front and side; shutter overlay top view; install order. |
| `index.html` | Redirects to `kitchen-plan.html`, so the GitHub Pages root URL works. |
| `kitchen-plan.pdf` | Print set: 25 A4 landscape pages, one section per page, page numbers. For the carpenter and the stone fabricator. |
| `readme.md` | This file: every decision and size in text form. |

---

## View it live

### Option 1: open the file

Double-click `kitchen-plan.html`. No server or install needed.

### Option 2: GitHub Pages

1. Create a repository on GitHub. Free Pages needs a **public** repository. A private repository needs a paid plan. A public repository shows your house layout to anyone.
2. Push this folder:
   ```bash
   git add kitchen-plan.html kitchen-plan.pdf index.html readme.md
   git commit -m "Kitchen cabinet drawings"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
4. After a minute the page is live at `https://<your-user>.github.io/<repo>/`.

### Option 3: Claude artifact

A private copy is published at https://claude.ai/artifact/NUiVrNKJwP6kYj6aaeEenr. Only people you share it with can open it.

---

### Make the PDF again

Open `kitchen-plan.html` in Chrome or Edge (the local file or the GitHub Pages link, not the Claude link) and press **Ctrl+P**. Choose **Save as PDF**, turn **Headers and footers** off and **Background graphics** on. The page already sets A4 landscape and page breaks.

Or from a terminal:

```bash
chromium --headless --no-pdf-header-footer --print-to-pdf=kitchen-plan.pdf kitchen-plan.html
```

## Change a size

Open `kitchen-plan.html` and find the `<script>` block near the end. The main values are constants at the top:

| Constant | Meaning |
|---|---|
| `ROOM` | Room width, depth, false ceiling height |
| `CTR_H`, `PLINTH`, `TOP_T` | Counter height, skirting, slab thickness |
| `FRIDGE` | Fridge width, depth, height |
| `HOOD`, `HOB` | Chimney and hob sizes and position |
| `UP`, `FTOP`, `LIP` | Upper cabinet line, above-fridge line, upper shutter lip |
| `GRIP`, `BF`, `OVERHANG` | Base grip gap, base front zone, slab overhang |
| `UPPER_B`, `UPPER_C`, `BASE_B`, `BASE_C`, `BASE_I` | Every shutter, panel and drawer, with position and size |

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
| Sink | Single bowl undermount, **76 × 46 (assumed)** | Wall B, 110.5 to 186.5 from the wall A corner, centred on base units BB1 + BB2. 7 from slab front |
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
- **Island cladding:** the same slab on the island top, the back (facing side D, 180 × 85) and the free end (facing wall A, 80 × 85).
- **Suggested slab pieces:**

| Piece | Size |
|---|---|
| B counter (fridge to corner front) | 122 × 60 |
| C counter (wall B to island) | 163 × 60 |
| Island top | 180 × 80 |
| Island back | 180 × 83.5 |
| Island end | 80 × 83.5 |

About **4 to 5 slabs**. The island back is 83.5 high but the slab is 80 wide, so it needs a joint or a 3.5 base strip. Confirm with the fabricator.

---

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
| TP | B tall | Fridge side panel: 75 deep floor to 193, then 41.7 deep to 264 (flush with upper shutters) | Fixed panel | 1.7 × 264 | — | — | — | 0 – 264 |
| B1 | B upper | Above fridge, left, 40 deep | Shutter | 50 × 71 | 49.7 × 70.7 | Drops 2.5 below carcass | Left · 2 · 9, 62 | 193 – 264 |
| B2 | B upper | Above fridge, right, 40 deep | Shutter | 50 × 71 | 49.7 × 70.7 | Drops 2.5 below carcass | Right · 2 · 9, 62 | 193 – 264 |
| B3 | B upper | Upper run | Shutter | 46.8 × 100 | 46.5 × 99.7 | Drops 2.5 below carcass | Left · 3 · 9, 50, 91 | 164 – 264 |
| B4 | B upper | Upper run | Shutter | 46.8 × 100 | 46.5 × 99.7 | Drops 2.5 below carcass | Right · 3 · 9, 50, 91 | 164 – 264 |
| B5 | B upper | Upper run, box runs on into the corner (blind storage). 1.7 narrower so it clears the C run shutter plane | Shutter | 45.1 × 100 | 44.8 × 99.7 | Drops 2.5 below carcass | Left · 3 · 9, 50, 91 | 164 – 264 |
| F-B | B upper | Top filler to false ceiling, wall A to inside corner | Filler | 240.3 × 4 | — | — | — | 264 – 268 |
| C1 | C upper | Fixed panel (front of box CU1) | Fixed panel | 18.3 × 100 | — | — | — | 164 – 264 |
| C2 | C upper | Chimney box, left | Shutter | 47 × 87.5 | 46.7 × 87.2 | Drops 2.5 below carcass | Left · 2 · 9, 78.5 | 176.5 – 264 |
| C3 | C upper | Chimney box, right | Shutter | 47 × 87.5 | 46.7 × 87.2 | Drops 2.5 below carcass | Right · 2 · 9, 78.5 | 176.5 – 264 |
| C4 | C upper | Shutter right of chimney | Shutter | 44.5 × 83 | 44.2 × 82.7 | Drops 2.5 below carcass | Left · 2 · 9, 74 | 181 – 264 |
| C5 | C upper | Shutter at run end | Shutter | 44.5 × 83 | 44.2 × 82.7 | Drops 2.5 below carcass | Right · 2 · 9, 74 | 181 – 264 |
| C6 | C upper | Open bottle shelf: 15.3 clear at front, 17.8 inside | Open | 89 × 17 | — | — | — | 164 – 181 |
| F-C | C upper | Top filler to false ceiling, inside corner to run end | Filler | 201.3 × 4 | — | — | — | 264 – 268 |
| BB1 | B base | Sink unit, left | Shutter | 46.8 × 70 | 46.5 × 70 | Top 45°, back half | Left · 2 · 9, 61 | 10.5 – 80.5 |
| BB2 | B base | Sink unit, right | Shutter | 46.8 × 70 | 46.5 × 70 | Top 45°, back half | Right · 2 · 9, 61 | 10.5 – 80.5 |
| BB3 | B base | Blind corner shutter, box runs into hidden corner | Shutter | 30.8 × 70 | 30.5 × 70 | Top 45°, back half | Left · 2 · 9, 61 | 10.5 – 80.5 |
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
- Base carcass. 73.5 high (10 to 83.5 from tile), 54.3 deep including the 8 mm back. Stands on adjustable legs. Top edges exactly at 83.5 and level: the slab sits on them.
- Upper carcass. 40 deep including the 8 mm back. Hung on concealed adjustable hangers.
- Shutters. Full overlay, 35 mm cup soft-close hinges. Up to 90 high: 2 hinges. Over 90: 3 hinges. Gap 3 mm between shutters.
- Hinge marks. In the elevations, the dashed V points to the hinge side. Small circles show each hinge cup.
- Hinge positions. Cup centre 21.5 mm from the hinge edge. Top and bottom hinges 9 cm from the shutter ends. Shutters over 90 high (B3, B4, B5) get a third hinge in the middle.
- Hinge fixing in WPC. Screw-fixed cups (not press-in), 35 mm hole, 12 mm deep. Mounting plates on plastic expansion dowels or Euro screws in pre-drilled holes. Full-thread 4 × 16 mm screws. Board density 0.65 g/cc or more.
- Tall shutters. Cut along the sheet length, band all four edges, store flat until fitting. Retighten screws and reset the 3 mm gaps after 2–3 weeks.
- Edge band. 1 mm PVC, laminate colour, on every visible edge. All four shutter edges, except the bevelled top edge, which is sanded and sealed.
- Water. Seal all cut edges in the sink cabinet with silicone or edge band. Put an aluminium liner on the sink cabinet bottom.

## Cabinet cut list

Length × width in cm, thickness in mm. Each heading gives the cabinet code, outside size (W × H × D), position and its fronts.

#### BC1 · Sink cabinet · 93.5 W × 73.5 H × 54.3 D · Wall B base, 101.7 – 195.2 from wall A · BB1 hinge L, BB2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 90.1 | 53.5 | 17 | Front | Aluminium liner on top |
| Back rail, flat at top | 1 | 90.1 | 6 | 17 | — | Carries slab behind the bowl |
| Slab cleat, inside top of each side | 2 | 53.5 | 4 | 17 | — | Carries slab at the sides. No front rail, no shelf |
| Back panel | 1 | 93.5 | 73.5 | 8 | — | Cut-outs for waste (Ø5 at 40) and water (at 55) |

#### BC2 · Blind corner cabinet (K1) · 86.8 W × 73.5 H × 54.3 D · Wall B base, 195.2 – 282, runs into the corner · BB3 hinge L

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 83.4 | 53.5 | 17 | Front |  |
| Top rail, front (set back 3) | 1 | 83.4 | 10 | 17 | — | Set back for the finger grip |
| Top rail, back | 1 | 83.4 | 10 | 17 | — |  |
| Shelf, adjustable | 1 | 83.2 | 50.5 | 17 | Front |  |
| Back panel | 1 | 86.8 | 73.5 | 8 | — |  |

#### CC1 · Hob cabinet · 94 W × 73.5 H × 54.3 D · Wall C base, 60 – 154 from wall B · CB1 hinge L, CB2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 90.6 | 53.5 | 17 | Front |  |
| Back rail, flat at top | 1 | 90.6 | 8 | 17 | — | Stays clear of hob cutout (8.5 – 51.5 from slab front) |
| Shelf, adjustable | 1 | 90.4 | 50.5 | 17 | Front | Keep 15 or more below the hob base |
| Back panel | 1 | 94 | 73.5 | 8 | — | Hole Ø5 for the gas hose |

#### IC1 · Island shutter cabinet · 47.5 W × 73.5 H × 54.3 D · Island, 56 – 103.5 from wall C · IB1 hinge R (drawer side)

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 44.1 | 53.5 | 17 | Front |  |
| Top rail, front (set back 3) | 1 | 44.1 | 10 | 17 | — | Set back for the finger grip |
| Top rail, back | 1 | 44.1 | 10 | 17 | — |  |
| Shelf, adjustable | 1 | 43.9 | 50.5 | 17 | Front |  |
| Back panel | 1 | 47.5 | 73.5 | 8 | — |  |

#### IC2 · Island drawer cabinet · 50 W × 73.5 H × 54.3 D · Island, 103.5 – 153.5 from wall C · IB2, IB3, IB4 on 500 mm soft-close channels

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front |  |
| Bottom | 1 | 46.6 | 53.5 | 17 | Front |  |
| Top rail, front (set back 3) | 1 | 46.6 | 10 | 17 | — | Set back for the finger grip |
| Top rail, back | 1 | 46.6 | 10 | 17 | — |  |
| Back panel | 1 | 50 | 73.5 | 8 | — |  |
| IB2 drawer box side | 2 | 50 | 10 | 17 | Top | Box 44 wide × 50 deep × 10 high |
| IB2 drawer box front + back | 2 | 40.6 | 10 | 17 | Top |  |
| IB2 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |
| IB3 drawer box side | 2 | 50 | 16 | 17 | Top | Box 44 wide × 50 deep × 16 high |
| IB3 drawer box front + back | 2 | 40.6 | 16 | 17 | Top |  |
| IB3 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |
| IB4 drawer box side | 2 | 50 | 20 | 17 | Top | Box 44 wide × 50 deep × 20 high |
| IB4 drawer box front + back | 2 | 40.6 | 20 | 17 | Top |  |
| IB4 drawer box bottom | 1 | 44 | 50 | 8 | — | Screwed under the box |

#### IC3 · Oil pull-out cabinet · 25 W × 73.5 H × 54.3 D · Island, 153.5 – 178.5 (free end) · IB5 on the basket frame

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 73.5 | 53.5 | 17 | Front | Outer side is behind the end slab cladding |
| Bottom | 1 | 21.6 | 53.5 | 17 | Front |  |
| Top rail, front (set back 3) | 1 | 21.6 | 10 | 17 | — | Set back for the finger grip |
| Top rail, back | 1 | 21.6 | 10 | 17 | — |  |
| Back panel | 1 | 25 | 73.5 | 8 | — |  |
| Oil pull-out basket | 1 | — | — | — | — | 3-tier basket for 250 mm cabinet, inner 21.6 |

#### UB1 · Above-fridge cabinet · 100 W × 68.5 H × 40 D · Wall B, 0 – 100, 195.5 – 264 from tile · B1 hinge L, B2 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 68.5 | 39.2 | 17 | Front |  |
| Top | 1 | 96.6 | 39.2 | 17 | Front |  |
| Bottom | 1 | 96.6 | 39.2 | 17 | Front |  |
| Shelf, adjustable | 1 | 96.4 | 37.2 | 17 | Front | At 230 from tile |
| Back panel | 1 | 100 | 68.5 | 8 | — |  |

#### UB2 · Upper B3 + B4 · 93.5 W × 97.5 H × 40 D · Wall B, 101.7 – 195.2, 166.5 – 264 · B3 hinge L, B4 hinge R

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 97.5 | 39.2 | 17 | Front |  |
| Top | 1 | 90.1 | 39.2 | 17 | Front |  |
| Bottom | 1 | 90.1 | 39.2 | 17 | Front |  |
| Shelf, adjustable | 2 | 89.9 | 37.2 | 17 | Front | At 205 and 235 from tile |
| Back panel | 1 | 93.5 | 97.5 | 8 | — |  |

#### UB3 · Upper B5, blind corner (40A) · 86.8 W × 97.5 H × 40 D · Wall B, 195.2 – 282, 166.5 – 264 · B5 hinge L

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 97.5 | 39.2 | 17 | Front |  |
| Top | 1 | 83.4 | 39.2 | 17 | Front |  |
| Bottom | 1 | 83.4 | 39.2 | 17 | Front |  |
| Shelf, adjustable | 2 | 83.2 | 37.2 | 17 | Front | At 205 and 235 from tile |
| Back panel | 1 | 86.8 | 97.5 | 8 | — |  |

#### CU1 · C1 closed box · 18.3 W × 100 H × 40 D · Wall C, 41.7 – 60 from wall B, 164 – 264 · C1 fixed panel

| Piece | Qty | Length | Width | Thk mm | Edge band | Note |
|---|---|---|---|---|---|---|
| Side | 2 | 100 | 39.2 | 17 | Front |  |
| Top | 1 | 14.9 | 39.2 | 17 | Front |  |
| Bottom | 1 | 14.9 | 39.2 | 17 | Front |  |
| Back panel | 1 | 18.3 | 100 | 8 | — |  |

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
| TP | Fridge side panel, L-shape | 1 | 264 | 75 | 17 | Front, top | Cut from 264 × 75: remove 33.3 × 71 at top front, so it is 41.7 deep above 193 |
| C1 | Fixed front of CU1 | 1 | 100 | 18.3 | 17 | All |  |
| CB0 | Corner filler, base | 1 | 70 | 4 | 17 | Front | Fixed on a 3 × 70 batten to CC1 side |
| CB3 | Island corner panel, base | 1 | 70 | 13 | 17 | All | Fixed between CC1 and P1 |
| P1 | Partition closing K2 | 1 | 83.5 | 54.3 | 17 | Front | Floor to slab, at 167 from wall B. Carries slab, closes the island corner |
| F-B | Top filler, wall B | 1 | 240.3 | 4 | 17 | Front | Scribe to false ceiling |
| F-C | Top filler, wall C | 1 | 201.3 | 4 | 17 | Front | Scribe to false ceiling |
| SK-B | Skirting, wall B | 1 | 124.3 | 10 | 17 | Top | Set back 5 from shutter face |
| SK-C | Skirting, wall C | 1 | 111 | 10 | 17 | Top | Set back 5 |
| SK-I | Skirting, island front | 1 | 122.5 | 10 | 17 | Top | Set back 5 |
| IF1 | Island back substrate (for slab cladding) | 1 | 178.5 | 83.5 | 17 | — | Slab glued on the outside |
| IF2 | Island back ribs | 3 | 83.5 | 16.8 | 17 | — | Between cabinet backs and substrate, at both ends and middle |
| IF3 | Island end strip (for end cladding) | 1 | 83.5 | 18.5 | 17 | — | Behind the end slab where there is no cabinet |

## Board and hardware totals

| Item | Qty | Note |
|---|---|---|
| 17 mm WPC, 8 × 4 ft sheets | 13 | 30.7 m² incl. shutters and panels, +20 % waste |
| 8 mm WPC, 8 × 4 ft sheets | 3 | 7.1 m² backs and drawer bottoms, +20 % waste |
| Concealed hinge 35 mm, soft-close, full overlay | 33 | 15 shutters. Self-closing, keeps every shutter shut |
| Drawer channel 500 mm, soft-close, pair | 3 | IB2, IB3, IB4 |
| Oil pull-out basket, 250 mm cabinet | 1 | IB5 |
| Adjustable cabinet leg 100 mm | 30 | 6 under cabinets over 60 wide, else 4 |
| Skirting clips | 15 | For SK-B, SK-C, SK-I |
| Upper cabinet hanger, concealed adjustable (pair) | 6 | One pair per upper cabinet |
| Shelf supports | 36 | 9 adjustable shelves |
| Undermount sink clips + epoxy / silicone | 1 set | BC1 |
| Stainless flat 25 × 5 mm, about 95 long | 1 | Under slab front strip at the sink (fabricator) |
| Aluminium liner for sink cabinet floor | 1 | 90.1 × 53.5 |
| Aluminium duct Ø150, wall collar, non-return flap | 1 set | About 1.5 m run through the false ceiling to wall B |
| PVC edge band 1 mm, laminate colour | about 60 m | Visible edges |
| WPC screws 50 mm and 35 mm | 2 boxes | Use full-thread WPC screws |

## Sink cabinet (ready for the undermount sink)

- Ready for the undermount sink. No front rail and no shelf. Only a 6 back rail and two 4 high side cleats under the slab. The bowl (76 × 46, hanging 20) fits inside the 90.1 clear width with 7 to spare each side.
- Slab front strip. Only 7 of stone remains in front of the bowl. The fabricator bonds a stainless flat bar (25 × 5 mm) under it before fitting.
- Below the bowl. 51.8 clear from the cabinet floor (11.7) to the bowl bottom (63.5) for the trap, waste pipe and a bin.
- Pipes. Waste out through the back panel at about 40 from tile. Water inlet about 55 from tile, to the wall tap at 98.

## Install order

1. Mark level lines on the walls: 10 (base carcass bottom), 83.5 (slab underside), 164 (upper line), 264 (upper top). Check the false ceiling at 268.
2. Finish gas, water, waste and electrical points before any carcass goes in.
3. Set legs. Fix base carcasses BC1, BC2, CC1 and island IC1–IC3. Level every top at 83.5. Screw neighbours together.
4. Fix partition P1, fillers CB0 and CB3, the island back frame and the end strip.
5. Fabricator templates the slab on the fixed carcasses: sink cutout, hob cutout 73 × 43, drip groove, stainless bar under the sink front strip.
6. Place the slab. Fix the undermount sink from below with clips and epoxy or silicone. Wait 24 hours before load.
7. Mount the hood on its wall bracket with its bottom at 164. Run the duct up through CU2's top hole into the false ceiling, out through wall B.
8. Hang the upper carcasses: UB1, UB2, UB3, then CU1, CU2 (around the hood), CU3.
9. Fit shutters, drawers and the oil pull-out. Set 3 mm gaps. All shutters close fully on soft-close hinges.
10. Fit skirting (set back 5), top fillers (scribed to the false ceiling), and silicone along slab and walls.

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

Ordered by saving, biggest first. None is applied yet.

1. **Island back and end in WPC, not stone.** Clad the back (180 × 85) and end (80 × 85) in the same prelam WPC as the base. Saves about 1–2 slabs plus fabrication. The slab stays on the island top only.
2. **Normal hinges instead of soft-close** on uppers, which are opened less often. Keep soft-close on the base shutters.
3. **Ball-bearing telescopic drawer channels** (local brands) instead of premium tandem runners.
4. **Fewer adjustable shelves:** use fixed shelves screwed in place, so no shelf-support pins are needed.
5. **Skip the C6 open shelf.** Run C4/C5 down to 164, with one less fixed panel and no centre support.
6. **Plastic adjustable legs** with clip-on skirting (already assumed). Avoid aluminium skirting.

Keep: 17 mm WPC everywhere water reaches (sink and base), soft-close on base shutters, and the stainless bar under the sink strip.

## Colour idea (not decided)

- **Uppers:** light matte, close to the Calacatta white.
- **Base and island:** darker colour (deep green, navy or walnut grain). The grip lines read better on a darker colour.
- **Island back and end:** Calacatta slab as the feature.
- **Skirting:** base colour, set back about 5 cm.
- **Hood front and C6 shelf edge:** same colour, so the band under the uppers reads as one line.

---

## Open items

- [ ] **Chimney height:** bottom at 79 above the counter. Gas hobs usually want 65–75. Check the Silencio manual.
- [ ] **Hood canopy thickness:** drawn 10. Measure the real one. C2/C3 bottoms follow it (canopy top + 0.5).
- [ ] **Fridge:** check side clearance in the 100 space, and that its doors open past 90° next to wall A.
- [ ] **Fridge side panel TP:** keep it (75 deep, floor to 193) or remove it.
- [ ] **Sink:** real model and size (76 × 46 assumed).
- [ ] **Duct:** real diameter (Ø15 assumed) and the wall B exit position.
- [ ] **Board:** cut one bevelled 17 mm WPC sample and check the core colour before cutting all shutters.
- [ ] **Slab:** island back joint or base strip. Final slab count from the fabricator.
- [ ] **Gas:** cylinder under the hob or piped gas? A cylinder needs a ventilated cabinet.
- [ ] **Colours.**
- [ ] **LED strip** under C6 and the uppers (optional).

## Sources

- [Faber India: Hood Silencio BLDC HC SC FL BK IN 90-T](https://faberindia.com/products/hood-silencio-bldc-hc-sc-fl-bk-in-90-t)
- [Vijay Sales: Faber Silencio BLDC 90](https://www.vijaysales.com/p/246215/faber-silencio-bldc-90cm-1500-m-hr-suction-bldc-motor-single-layer-filter-auto-clean-gesture-touch-control-9-speed-options-2-led-lamps-325-0741-623-black)
- [Decure: Faber Superia HT763 BR AI](https://decure.in/products/faber-hob-superia-ht763-br-ai-100045)
- [Multibrand Appliances: HT763 specs](https://multibrandappliances.com/product_specs?id=6036)
