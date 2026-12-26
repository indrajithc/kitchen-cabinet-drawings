// Luker lights for the whole house: one list used by house/lights.html, misc/index.html (Lights) and house/3d.html
// ===== Lights data: products (catalogue specs) and where each goes (by room) =====
// cc: colour codes chosen, 'WW' warm 3000 K, 'NW' neutral 4000 K, 'WH' cool 6500 K, '3in1' switchable
const PROD = [
  { code: 'LDR05 MTL', img: 'ldr05mtl', name: 'Duro downlight, metal body, round, concealed', pg: 6, w: '5 W', size: 'Ø 98 × 45 mm', cut: 'Ø 65 mm', avail: 'WW and colours', body: 'White', unit: 'pc', warn: 'Listed as a junction-box downlight: confirm it has spring clips for a gypsum ceiling before 52 holes are cut.' },
  { code: 'LVR08D', img: 'lvr08d', name: 'Vito downlight, round, concealed', pg: 7, w: '8 W', size: 'Ø 100 × 30 mm', cut: 'Ø 75 mm', avail: 'WH, NW, WW', body: 'White', unit: 'pc' },
  { code: 'LNPR12N', img: 'lnpr12n', name: 'Elegant Neo slim panel, round, concealed', pg: 5, w: '12 W', size: 'Ø 146 × 20 mm', cut: 'Ø 130 mm', avail: 'WH, NW, WW', body: 'White', unit: 'pc' },
  { code: 'LCOB602SQ', img: 'lcob602sq', name: 'Corvus mini linear COB, 4 heads, concealed', pg: 9, w: '12 W', size: 'about 125 × 36 mm', cut: '120 × 25 mm', avail: 'ask the dealer', body: 'White (photo shows the black one, LCOBB602SQ)', unit: 'pc' },
  { code: 'LAGCOB12', img: 'lagcob12', name: 'Corvus anti-glare COB downlight 25°, trimless, concealed', pg: 8, w: '12 W', size: 'Ø 79 × 80 mm', cut: 'Ø 69 mm', avail: 'WH, WW, NW', body: 'White', unit: 'pc' },
  { code: 'LMR14', img: 'lmr14', name: 'Lita T10 mirror light bar, 3-in-1', pg: 18, w: '14 W', size: 'about 40 long (check at the shop)', cut: 'surface, on the wall', avail: '3 IN 1 (switch WH / NW / WW)', body: 'White', unit: 'pc' },
  { code: 'LT520P', img: 'lt520p', name: 'Lumos Ecco T5 tube set, 4 ft', pg: 3, w: '20 W', size: '4 ft', cut: 'surface (clips)', avail: 'WH, WW only (no NW)', body: 'White', unit: 'pc', pkg: 30 },
  { code: 'LT5-24P', img: 'lt5-24p', name: 'Lumos Ecco T5 tube set, 1100 mm', pg: 3, w: '24 W', size: '1100 mm', cut: 'surface (clips)', avail: 'WH, WW, NW', body: 'White', unit: 'pc', pkg: 30 },
  { code: 'LT510P', img: 'lt510p', name: 'Lumos Ecco T5 tube set, 2 ft', pg: 3, w: '10 W', size: '560 mm', cut: 'surface (clips)', avail: 'WH, WW, NW', body: 'White', unit: 'pc', pkg: 30 },
  { code: 'LS2835', img: 'ls2835', name: 'Vero LED strip, indoor, 12 V, 60 LED/m', pg: 13, w: '6 W/m', size: '5 m roll', cut: 'in a channel / clips', avail: 'ask the dealer (WW and NW needed)', body: '—', unit: 'm' },
  { code: 'LSD12', img: 'lsd12', name: 'Ampio strip driver 12 V, 12.5 A (150 W)', pg: 12, w: '150 W', size: '217 × 52 × 30 mm', cut: 'above the false ceiling, reachable (hall: over the FF corridor, never over the void)', avail: '—', body: '—', unit: 'pc' },
  { code: 'LSD02', img: 'lsd02', name: 'Ampio strip driver 12 V, 2 A (24 W)', pg: 12, w: '24 W', size: '97 × 37 × 26 mm', cut: 'inside the cabinet (kitchen); at the hall exhaust inline fan service panel (first floor master toilet ceiling)', avail: '—', body: '—', unit: 'pc' },
  { code: 'LPL1807', img: 'lpl1807', name: 'Aluminium surface profile 18 × 7, with diffuser', pg: 34, w: '—', size: '2 m lengths', cut: 'surface', avail: '—', body: 'Aluminium', unit: 'm' },
  { code: 'LMTLN18', img: 'lmtln18', name: 'Fuoco magnetic linear head, lens', pg: 11, w: '18 W', size: '322 mm', cut: 'on the magnetic track (48 V)', avail: 'ask the dealer', body: 'Black', unit: 'pc' },
  { code: 'LMTLN20', img: 'lmtln20', name: 'Fuoco magnetic linear head, diffuser', pg: 11, w: '20 W', size: '600 mm', cut: 'on the magnetic track (48 V)', avail: 'ask the dealer', body: 'Black', unit: 'pc' },
  { code: 'LMTDR100', img: 'lmtdr100', name: 'Fuoco magnetic track driver 48 V', pg: 11, w: '100 W', size: '—', cut: 'above the false ceiling, behind an access panel', avail: '—', body: 'Black', unit: 'pc' },
  { code: 'LMTHCNC', img: 'lmthcnc', name: 'Magnetic track wire connector, start (feed)', pg: 11, w: '—', size: '—', cut: 'track end', avail: '—', body: 'Black', unit: 'pc' },
  { code: 'LMTICNC', img: 'lmticnc', name: 'Magnetic track wire connector, straight', pg: 11, w: '—', size: '—', cut: 'between 2 m pieces', avail: '—', body: 'Black', unit: 'pc' },
  { code: 'LMTH4CNC', img: 'lmth4cnc', name: 'Magnetic track wire connector, corner', pg: 11, w: '—', size: '—', cut: 'at corners', avail: '—', body: 'Black', unit: 'pc' },
  { code: 'LECOBB07 RG', img: 'lecobb07', name: 'Louis COB downlight, concealed', pg: 40, w: '7 W', size: 'Ø 107 × 50 mm', cut: 'Ø 75 mm', avail: 'WH, WW, NW', body: 'Black, rose-gold ring', unit: 'pc', pkg: 100, warn: 'Indoor type, used outside for price: only where rain cannot reach.' },
  { code: 'LAGBCOB07 BK', img: 'lagbcob07', name: 'Corvus COB downlight 38°, concealed', pg: 8, w: '7 W', size: 'Ø 59 × 69 mm', cut: 'Ø 48 mm', avail: 'WH, WW, NW', body: 'Black', unit: 'pc' },
  { code: 'LSO2835N', img: 'lso2835n', name: 'Capo LED strip, outdoor, 220 V (no driver)', pg: 13, w: '10 W/m', size: 'per metre', cut: 'in the LPL2414E BK profile', avail: 'WH, WW, NW', body: '—', unit: 'm', warn: 'Mains voltage: electrician to fit; seal the end caps.' },
  { code: 'LPL2414E BK', img: 'lpl2414e', name: 'Energy aluminium profile 24 × 14, concealed, white diffuser', pg: 43, w: '—', size: '2 m lengths', cut: 'concealed in the ceiling', avail: '—', body: 'Black', unit: 'm' },
  { code: 'LSOC2835 ECN 220V', img: 'lsoc2835', name: 'Capo outdoor strip power connector, 220 V', pg: 13, w: '—', size: '—', cut: 'one per strip run', avail: '—', body: '—', unit: 'pc' },
  { code: 'LBKOVD12', img: 'lbkovd12', name: 'Boxy E5 oval bulkhead, sealed', pg: 30, w: '12 W', size: '—', cut: 'surface, on the wall', avail: 'WH, WW only (no NW)', body: 'White', unit: 'pc' },
  { code: 'LSO2835N end cap', img: '', name: 'Capo outdoor strip end cap, the one that fits LSO2835N (shop to give the code)', pg: 13, w: '—', size: '—', cut: 'on the unpowered end of each run, sealed with silicone', avail: '—', body: '—', unit: 'pc' },
  { code: 'LPL2414E BK end cap', img: '', name: 'End caps for the LPL2414E BK profile, plus its mounting clips if they are not supplied with it', pg: 43, w: '—', size: '—', cut: '2 per run; clips about 3 per 2 m length', avail: '—', body: 'Black', unit: 'pc' },
];
// rooms: [floor, room, [[code, qty, colour, what / where]]]
const ROOMS = [
  ['Ground floor', 'Bedroom (D4)', [['LDR05 MTL', 12, 'WW', '4 groups of 3 (4 apart, centres 14), 50 from the walls, in the floating ceiling'], ['LS2835', '≈ 12.6 m', 'WW', 'cove round the floating ceiling'], ['LSD12', 1, '', 'cove driver, reachable'], ['LT510P', 1, 'WW', 'under-bed glow, 2 ft 10 W under the bed frame (soft night light)']]],
  ['Ground floor', 'Master bedroom (B2)', [['LDR05 MTL', 12, 'WW', '4 groups of 3, in the floating ceiling'], ['LDR05 MTL', 2, 'WW', 'bay window (B3), in the bay top slab'], ['LS2835', '≈ 13.2 m', 'WW', 'cove round the floating ceiling'], ['LSD12', 1, '', 'cove driver'], ['LT520P', 1, 'WW', 'bed-head bar, hidden behind the WPC bar (see Bed-head light bar)'], ['LT510P', 1, 'WW', 'under-bed glow, 2 ft 10 W (soft night light)']]],
  ['Ground floor', 'Wash / dressing area (D1)', [['LNPR12N', 1, 'NW', 'ceiling (268); 12 W so the wardrobe fronts are lit'], ['LMR14', 1, '3in1', 'over the mirror (basin of toilet 1 is here)']]],
  ['Ground floor', 'Master dress (B6)', [['LNPR12N', 1, 'NW', 'ceiling (268); 12 W so the wardrobe fronts are lit']]],
  ['Ground floor', 'Toilet 1', [['LVR08D', 2, 'NW', 'dry area, 40 apart']]],
  ['Ground floor', 'Master toilet', [['LVR08D', 2, 'NW', 'dry area, 40 apart'], ['LMR14', 1, '3in1', 'over the mirror']]],
  ['Ground floor', 'Kitchen', [['LNPR12N', 4, 'NW', 'false ceiling (268): 3 over the counter front edges, 1 over the island edge, so the light falls on the worktop'], ['LS2835', '2 m', 'NW', 'under the wall B upper cabinets'], ['LPL1807', '2 m', '', 'profile for that strip'], ['LSD02', 1, '', 'driver, inside the cabinet']]],
  ['Ground floor', 'Work area', [['LT5-24P', 1, 'NW', 'ceiling tube, 1100 mm, surface clips (in place of a panel)'], ['LT510P', 1, 'NW', 'over the counter (K6)']]],
  ['Ground floor', 'Hall: magnetic track (installed LMTCHRC2MBK, 3 circuits)', [['LMTLN18', 2, 'NW', 'M1 dining'], ['LMTLN20', 4, 'NW', 'M2 family living (4: the seating under the void needs it; 80 W on the 100 W driver)'], ['LMTLN18', 2, 'NW', 'M3 drawing'], ['LMTDR100', 3, '', '1 driver per circuit, behind an access panel'], ['LMTHCNC', 3, '', '1 feed per circuit'], ['LMTICNC', 2, '', 'straight joints: dining 1, family living 1 (none at the 2 split points)'], ['LMTH4CNC', 3, '', 'corners: dining 2, drawing 1']]],
  ['Ground floor', 'Living extension: TV unit', [['LT5-24P', 1, 'NW', 'foot light under the TV unit (TV unit H7), 1100 mm']]],
  ['Ground floor', 'Staircase', [['LAGCOB12', 2, 'NW', 'one over each flight, ceiling at 570; narrow 25° beam so the light reaches the steps']]],
  ['Ground floor · outside', 'West verandah (under the side balcony)', [['LECOBB07 RG', 3, 'NW', 'ceiling, 26 from the wall'], ['LSO2835N', '9.3 m', 'NW', 'channel light, 60 in from the edge']]],
  ['Ground floor · outside', 'Front verandah (under the front balcony)', [['LECOBB07 RG', 2, 'NW', 'ceiling, 26 from the wall'], ['LSO2835N', '6.0 m', 'NW', 'channel light, 60 in from the edge']]],
  ['Ground floor · outside', 'Living extension, outside', [['LECOBB07 RG', 1, 'NW', 'beside the extension (east)'], ['LECOBB07 RG', 2, 'NW', 'in front of the extension, under the first floor band']]],
  ['Ground floor · outside', 'Front, over the 400-high stair / dining window', [['LAGBCOB07 BK', 3, 'NW', 'roof overhang ceiling, 5.7 m up, 26 from the wall']]],
  ['Ground floor · outside', 'East and back walls', [['LBKOVD12', 5, 'WH', 'east wall 2, back wall 3, at 230']]],
  ['First floor', 'Bedroom 1', [['LDR05 MTL', 12, 'WW', '4 groups of 3'], ['LS2835', '≈ 12.6 m', 'WW', 'cove'], ['LSD12', 1, '', 'cove driver']]],
  ['First floor', 'Bedroom 2', [['LDR05 MTL', 12, 'WW', '4 groups of 3'], ['LS2835', '≈ 13.2 m', 'WW', 'cove'], ['LSD12', 1, '', 'cove driver'], ['LT520P', 1, 'WW', 'bed-head bar (see Bed-head light bar)']]],
  ['First floor', 'Dress 1 and dress 2', [['LNPR12N', 2, 'NW', 'one in each, ceiling (268); 12 W so the wardrobe fronts are lit']]],
  ['First floor', 'Toilet 1', [['LVR08D', 2, 'NW', 'dry area'], ['LMR14', 1, '3in1', 'over the mirror']]],
  ['First floor', 'Master toilet', [['LVR08D', 2, 'NW', 'dry area'], ['LMR14', 1, '3in1', 'over the mirror']]],
  ['First floor', 'Hall (floating ceiling round the double-height void)', [['LCOB602SQ', 6, 'NW', 'along the void railing, about 1.8 m apart, reachable from the first floor'], ['LCOB602SQ', 3, 'NW', 'family living, one at each end and one in the middle'], ['LS2835', '30.8 m', 'NW', 'cove'], ['LSD12', 2, '', 'cove drivers, one per half, over the first floor corridor part of the ceiling behind an access panel (never over the void); feed the strip about every 5 m'], ['LS2835', '≈ 2.1 m', 'WW', 'fan-on glow ring round each of the 2 hall exhaust vents (≈ 1.05 m each), in a round gypsum groove; from the WW rolls'], ['LSD02', 1, '', 'one driver for both rings, at the inline fan service panel in the first floor master toilet ceiling (easy to change), on the hall exhaust fan switched line; 12 V 2-core 1.5 mm² cable along the duct to each ring']]],
  ['First floor · outside', 'Side balcony', [['LECOBB07 RG', 3, 'NW', 'ceiling, 26 from the wall']]],
  ['First floor · outside', 'Front balcony', [['LECOBB07 RG', 2, 'NW', 'ceiling, one at each end']]],
  ['First floor · outside', 'Roof overhang', [['LSO2835N', '17.9 m', 'NW', 'front, 60 in from the edge'], ['LSO2835N', '9.3 m', 'NW', 'over the side balcony'], ['LSO2835N', '1.4 m', 'NW', 'east end']]],
  ['First floor · outside', 'Open terrace', [['LBKOVD12', 2, 'WH', 'on the bedroom wall and the stair wall, at 200']]],
  ['All outdoor channel runs', 'Channel parts (5 runs)', [['LPL2414E BK', '48 m', '', 'black profile with white diffuser, 2 m lengths (24, 1 spare)'], ['LSOC2835 ECN 220V', 5, '', 'one power connector per run'], ['LSO2835N end cap', 5, '', 'one on the unpowered end of each run'], ['LPL2414E BK end cap', 10, '', 'two per run']]],
  ['Spares', 'Spares from the same batch (so the colour matches later)', [['LDR05 MTL', 2, 'WW', 'spare'], ['LVR08D', 1, 'NW', 'spare'], ['LNPR12N', 1, 'NW', 'spare'], ['LCOB602SQ', 1, 'NW', 'spare']]],
];
// totals to buy (strip rounded up to 5 m rolls)
const QTY = { 'LDR05 MTL': 52, 'LVR08D': 9, 'LNPR12N': 9, 'LCOB602SQ': 10, 'LAGCOB12': 2, 'LMR14': 4, 'LT520P': 2, 'LT5-24P': 2, 'LT510P': 3, 'LS2835': '100 m (WW 60, NW 40)', 'LSD12': 6, 'LSD02': 2, 'LPL1807': '2 m', 'LMTLN18': 4, 'LMTLN20': 4, 'LMTDR100': 3, 'LMTHCNC': 3, 'LMTICNC': 2, 'LMTH4CNC': 3, 'LECOBB07 RG': 13, 'LAGBCOB07 BK': 3, 'LSO2835N': '48 m', 'LPL2414E BK': '48 m', 'LSOC2835 ECN 220V': 5, 'LSO2835N end cap': 5, 'LPL2414E BK end cap': 10, 'LBKOVD12': 7 };
const CHOSEN = { 'LDR05 MTL': 'WW', 'LVR08D': 'NW', 'LNPR12N': 'NW', 'LCOB602SQ': 'NW', 'LAGCOB12': 'NW', 'LMR14': '3-in-1 (set to NW)', 'LT520P': 'WW', 'LT5-24P': 'NW', 'LT510P': 'NW 1 (work area counter), WW 2 (under-bed)', 'LS2835': 'WW 60 m (bedrooms 51.6, hall exhaust vent rings 2.1, spare 6.3), NW 40 m (hall 30.8, kitchen 2, spare 7.2)', 'LMTLN18': 'NW', 'LMTLN20': 'NW', 'LECOBB07 RG': 'NW', 'LAGBCOB07 BK': 'NW', 'LSO2835N': 'NW', 'LBKOVD12': 'WH (cool; no NW in this one)' };
// quotation lines: one per code and colour (never merge different codes)
const QUOTE = [
  ['LDR05 MTL', 'WW', 52, 'pc', 'includes 2 spare'], ['LVR08D', 'NW', 9, 'pc', 'includes 1 spare'], ['LNPR12N', 'NW', 9, 'pc', 'includes 1 spare; fallback LVR12D (Vito 12 W, hole Ø 100)'], ['LCOB602SQ', 'NW', 10, 'pc', 'includes 1 spare'], ['LAGCOB12', 'NW', 2, 'pc'],
  ['LMR14', '3-in-1', 4, 'pc'], ['LT520P', 'WW', 2, 'pc', 'bed-head bars'], ['LT5-24P', 'NW', 2, 'pc', 'TV unit foot light + work area ceiling'], ['LT510P', 'NW', 1, 'pc', 'work area counter'], ['LT510P', 'WW', 2, 'pc', 'under-bed glow'],
  ['LS2835', 'WW', 60, 'm', '12 rolls of 5 m (bedroom coves 51.6 + hall vent rings 2.1 + 1 roll spare)'], ['LS2835', 'NW', 40, 'm', '8 rolls of 5 m'], ['LSD12', '', 6, 'pc'], ['LSD02', '', 2, 'pc', 'kitchen strip 1, hall exhaust vent rings 1 (both rings, at the fan panel)'], ['LPL1807', '', 2, 'm'],
  ['LMTLN18', 'NW', 4, 'pc'], ['LMTLN20', 'NW', 4, 'pc'], ['LMTDR100', '', 3, 'pc'], ['LMTHCNC', '', 3, 'pc'], ['LMTICNC', '', 2, 'pc'], ['LMTH4CNC', '', 3, 'pc'],
  ['LECOBB07 RG', 'NW', 13, 'pc'], ['LAGBCOB07 BK', 'NW', 3, 'pc'], ['LSO2835N', 'NW', 48, 'm', 'cuts only at its 1 m marks: each run rounded down to fit its profile (42 m), the rest spare'], ['LPL2414E BK', '', 48, 'm', '24 lengths of 2 m (1 spare)'], ['LSOC2835 ECN 220V', '', 5, 'pc', 'check the LSO2835N comes in black packing: this connector is for that one'], ['LSO2835N end cap', '', 5, 'pc'], ['LPL2414E BK end cap', '', 10, 'pc', 'ask if supplied with the profile'],
  ['LBKOVD12', 'WH', 7, 'pc', 'no NW in this one'],
];
const lightId = c => 'L-' + c.replace(/\s+/g, '-');   // anchor on house/lights.html
