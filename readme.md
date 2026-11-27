# Kitchen Cabinet Drawings

2D drawings for a handle-free modular kitchen: plan view, wall elevations, island views, handle-free details and a full shutter schedule. Every drawing is generated from a few numbers in one HTML file, so a size change updates every view at once.

All dimensions are in **cm**, measured from the tile floor, unless a line says **mm**.

| File | What it is |
|---|---|
| `kitchen-plan.html` | The drawings. Open in any browser. |
| `index.html` | Redirects to `kitchen-plan.html`, so the GitHub Pages root URL works. |
| `readme.md` | This file: every decision and size in text form. |

---

## View it live

### Option 1: open the file

Double-click `kitchen-plan.html`. No server or install needed.

### Option 2: GitHub Pages

1. Create a repository on GitHub. Free Pages needs a **public** repository. A private repository needs a paid plan. A public repository shows your house layout to anyone.
2. Push this folder:
   ```bash
   git add kitchen-plan.html index.html readme.md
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
| Upper shutters | Shutter drops below the cabinet bottom, pull from below ("lip") | **3 cm (30 mm)** |
| Chimney shutters C2, C3 | Push-to-open latch (for example Blum Tip-On). No room for a lip above the hood | — |
| Side gap between shutters | — | **3 mm** |

**Half bevel (18 mm board):** the front 9 mm of the top edge stays flat. Only the back 9 mm is cut at 45°. A full 45° edge is sharp and chips easily.

**Base heights from tile:**

| Layer | From | To | Height |
|---|---|---|---|
| Skirting | 0 | 10 | 10 |
| Gap | 10 | 10.5 | 0.5 |
| Shutter front | 10.5 | 80.5 | **70** |
| Grip gap | 80.5 | 83.5 | **3** |
| Slab | 83.5 | 85 | 1.5 |

**Base depth:** carcass 54.2 + shutter 1.8 = **56**, plus 4 overhang = 60 slab.

**Upper cabinets:** **40 deep** everywhere, including above the fridge. Bottom line **164** (matches the window top and chimney bottom). Top line **264**. A **4** filler strip closes the gap up to the false ceiling (268).

---

## Shutter schedule

"Space" is the opening. "Cut" is the shutter size to order: 3 mm less in width. Upper shutters are also 3 mm less in height. Base heights already include the gaps.

### Wall B, upper (A corner on the left)

| Code | Part | x from A corner | Space W × H | Cut W × H | From tile |
|---|---|---|---|---|---|
| B1 | Above fridge, left | 0 | 50 × 71 | 49.7 × 70.7 | 193 – 264 |
| B2 | Above fridge, right | 50 | 50 × 71 | 49.7 × 70.7 | 193 – 264 |
| TP | Fridge side panel, 1.8 thick, 75 deep | 100 | 1.8 × 193 | — | 0 – 193 |
| B3 | Upper run | 101.8 | 46.7 × 100 | 46.4 × 99.7 | 164 – 264 |
| B4 | Upper run | 148.5 | 46.7 × 100 | 46.4 × 99.7 | 164 – 264 |
| B5 | Upper run, box runs 40 into the corner (blind storage) | 195.3 | 46.7 × 100 | 46.4 × 99.7 | 164 – 264 |
| 40A | Hidden corner 40 × 40, reached through B5 | 242 | 40 | — | — |
| F-B | Top filler | 0 | 282 × 4 | — | 264 – 268 |

The above-fridge cabinet is 71 high with a 3 gap over the fridge (190 to 193).

### Wall C, upper (wall B corner on the left)

| Code | Part | x from wall B | Space W × H | Cut W × H | From tile |
|---|---|---|---|---|---|
| 40A | Hidden corner (via B5) | 0 | 40 | — | — |
| C1 | Fixed panel | 40 | 20 × 100 | — | 164 – 264 |
| C2 | Chimney box, left, push-to-open | 60 | 47 × 89.5 | 46.7 × 89.2 | 174.5 – 264 |
| C3 | Chimney box, right, push-to-open | 107 | 47 × 89.5 | 46.7 × 89.2 | 174.5 – 264 |
| C4 | Shutter | 154 | 44.5 × 83 | 44.2 × 82.7 | 181 – 264 |
| C5 | Shutter at run end | 198.5 | 44.5 × 83 | 44.2 × 82.7 | 181 – 264 |
| C6 | Open bottle shelf under C4, C5 | 154 | 89 × 17 | — | 164 – 181 |
| F-C | Top filler | 0 | 243 × 4 | — | 264 – 268 |

- The chimney box (C2 + C3) is 94 wide, 60 to 154. The 90 hood sits centred inside it with 2 each side. The hood canopy is assumed **10** thick (164 to 174). C2 and C3 start 0.5 above it.
- **C6 bottle shelf:** bottom board 1.8. **15 clear** at the front (under the C4/C5 lip) and **18 clear** inside. Needs a centre support for the 89 span and a wipeable inner laminate.

### Wall B, base (A corner on the left)

| Code | Part | x from A corner | Space W × H | Cut W × H |
|---|---|---|---|---|
| BB1 | Sink unit, left | 101.8 | 46.7 × 70 | 46.4 × 70 |
| BB2 | Sink unit, right | 148.5 | 46.7 × 70 | 46.4 × 70 |
| BB3 | Blind corner shutter, box runs into the hidden corner | 195.3 | 30.7 × 70 | 30.4 × 70 |
| K1 | Base corner 56 × 56, reached through BB3 (same box as wall C K1) | 226 | 56 | — |

BB1, BB2 and BB3 share their edges with B3, B4 and B5 above. The sink unit needs a cut-down top rail for the bowl.

### Wall C, base (wall B corner on the left)

| Code | Part | x from wall B | Space W × H | Cut W × H |
|---|---|---|---|---|
| K1 | Base corner 56 × 56, reached through BB3 (same box as wall B K1) | 0 | 56 | — |
| CB0 | Filler at corner | 56 | 4 × 70 | — |
| CB1 | Under hob, left | 60 | 47 × 70 | 46.7 × 70 |
| CB2 | Under hob, right | 107 | 47 × 70 | 46.7 × 70 |
| CB3 | Fixed panel at island corner | 154 | 13 × 70 | — |
| K2 | Island corner 76 × 56 under the island slab, closed (same box as island K2) | 167 | 76 | — |

CB1 and CB2 sit directly under C2 and C3. Wall C upper and base share the lines at **60, 107 and 154**.

### Island, working face (faces the room centre and walkway; wall C on the left)

| Code | Part | x from wall C | Space W × H | Cut W × H | From tile |
|---|---|---|---|---|---|
| K2 | Island corner, closed (same box as wall C K2) | 0 | 56 | — | — |
| IB1 | Shutter, **hinge on the drawer side** | 56 | 47.5 × 70 | 47.2 × 70 | 10.5 – 80.5 |
| IB4 | Drawer, bottom | 103.5 | 50 × 27 | 49.7 × 27 | 10.5 – 37.5 |
| IB3 | Drawer, middle | 103.5 | 50 × 22 | 49.7 × 22 | 40.5 – 62.5 |
| IB2 | Drawer, top | 103.5 | 50 × 15 | 49.7 × 15 | 65.5 – 80.5 |
| IB5 | Oil pull-out (250 mm standard), free end | 153.5 | 25 × 70 | 24.7 × 70 | 10.5 – 80.5 |
| — | End cladding | 178.5 | 1.5 | — | — |

IB1 sits at the inside corner with no filler. If it is hinged on the corner side, it hits CB3 when opened.

---

## Materials

- **Board:** drawings assume **18 mm**. Considering **17 mm three-layer prelaminated WPC**.
  - Good: waterproof (sink unit), termite-proof, no site lamination.
  - Watch: a bevel cut exposes the core colour, so test one bevelled sample. Screw holding is lower than plywood: ask for 0.65–0.7 g/cc density, WPC screws, good hinges, and hinge screws into faces, not edges. WPC sags more, so keep shelf spans about 60 or less or add support. WPC softens at about 60–80 °C, so keep it away from the burners. It is heavy, so use strong wall anchors for the uppers.
  - Option: WPC for all carcasses, and HDHMR or BWP plywood with laminate for shutters only if the WPC bevel looks poor.
  - With 17 mm: the bevel becomes 8.5 + 8.5 and the base carcass 54.3. Shutter sizes stay the same.
- **Hardware:** push-to-open latches for C2/C3. Blind-corner fittings for B5 and BB3. Oil pull-out basket for a 250 mm cabinet.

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
- [ ] **Board:** 17 mm WPC or 18 mm. Bevel test sample.
- [ ] **Slab:** island back joint or base strip. Final slab count from the fabricator.
- [ ] **Gas:** cylinder under the hob or piped gas? A cylinder needs a ventilated cabinet.
- [ ] **Colours.**
- [ ] **LED strip** under C6 and the uppers (optional).

## Sources

- [Faber India: Hood Silencio BLDC HC SC FL BK IN 90-T](https://faberindia.com/products/hood-silencio-bldc-hc-sc-fl-bk-in-90-t)
- [Vijay Sales: Faber Silencio BLDC 90](https://www.vijaysales.com/p/246215/faber-silencio-bldc-90cm-1500-m-hr-suction-bldc-motor-single-layer-filter-auto-clean-gesture-touch-control-9-speed-options-2-led-lamps-325-0741-623-black)
- [Decure: Faber Superia HT763 BR AI](https://decure.in/products/faber-hob-superia-ht763-br-ai-100045)
- [Multibrand Appliances: HT763 specs](https://multibrandappliances.com/product_specs?id=6036)
