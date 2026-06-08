# Qitchen — Design System Reference (for Khushi's adaptation)
Studied end-to-end from qitchen-template.framer.website (home, /about, /menu, /reservation) at 1440px & 390px.

## Design DNA (the "feel")
Dark, editorial, gallery-quiet luxury. Near-black ground, warm cream type, one dramatic serif voice, lots of negative space, everything inside **rounded cards floated on the dark frame** (the background shows as a generous gutter around content). Bento/asymmetric grids. Calm, slow motion. Photography is moody, low-key, spotlit.

## Tokens (measured)
- **Ground:** `#0A0B0A` (near-black). Cards: `#181818` / charcoal at ~50–100% with hairline borders `rgba(255,255,255,0.08)`.
- **Type colour:** warm cream `#EFE7D2`. Muted body: cream at ~55–65%.
- **Display font:** **Forum** (classical Roman serif) — uppercase, weight 400, very tight line-height (~0.8), large (hero ~112px). Available on Google Fonts ✓.
- **UI / body font:** **Satoshi** (geometric sans; free from Fontshare) with Inter fallback. Small, uppercase, tracked for labels.
- **Radius:** large — pill navbar/buttons (full), cards ~16–22px.
- **Accent:** gold-cream stars in rating badges; no bright brand colour anywhere.

## Components / patterns
1. **Navbar:** floating rounded-pill, dark, with hamburger + serif wordmark on the left, text links + a bordered "BOOK A TABLE" pill on the right. Sits *inside* the top gutter, not edge-to-edge.
2. **Hero (home):** left ~70% = stone-textured dark panel, a single dramatic **circular dish** image, giant cream serif headline pinned bottom-left, tiny social icons. Right ~30% = vertical stack of 3 **image nav-tiles** (Menu / Reservation / Our Story), each labelled with a circular arrow button.
3. **Page hero (about/menu):** sticky **left image-tile** with one giant serif word ("ABOUT", "MENU"); content scrolls on the right.
4. **Bento cards (about):** mixed grid — a headline+body card, small portrait image cards with arrow buttons, three **star-rating badge cards** (label + sub-label), an "OUR STORY" image+text card.
5. **Menu list:** centred serif category header with a small **diamond ornament divider**; rows of [small rounded dish thumb] · [serif dish name + optional veg leaf] · [muted sans description] · [serif price, right]. Filter **pills** at top.
6. **Motion:** gentle fade/rise on enter, slow; hover lifts and arrow-buttons rotate/slide. Nothing flashy.
7. **Mobile:** everything stacks into full-width rounded cards with the dark gutter preserved; hero image card with serif overlaid at bottom; nav-tiles stack below.

## Adaptation notes for Khushi's
- Khushi's wordmark replaces "QITCHEN" (Forum-styled or our supplied wordmark).
- Real Khushi's content only (Mrs Khushi's Mutton Bhuna, Chicken Tikka Masala, Kerala Prawn Stew, tandoor, Berry Blush, 1947 Club, Forrest Road, SevenRooms). No Qitchen copy reused.
- **Photography gap:** Qitchen's look is dark/moody/spotlit; our harvested shots are brighter and warmer. The dining-room and several food shots can be **colour-graded darker** to fit; the circular hero dish may need grading or a generated stand-in. Flagged.
- **Palette tension:** Qitchen has no bright brand colour; Khushi's brand is navy/orange/tan. Decision required (see plan).
