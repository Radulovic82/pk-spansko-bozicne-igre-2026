---
name: Božićne igre 2026. · Plivački klub Špansko
description: Christmas games results drawn as the club pool seen from above, in club blue.
colors:
  club-blue: "#35a9e7"
  pool-water: "#1572b4"
  water-grout: "#2a82c0"
  lane-ink: "#0e2a44"
  ink-muted: "#3d5a75"
  foam: "#e6f3fc"
  deck-tile: "#f3f7fa"
  deck-grout: "#e2eaf1"
  coping: "#dbe6ee"
  tile-edge: "#d3e0ea"
  wall-white: "#ffffff"
  rope-red: "#d8343d"
  rope-green: "#2f9d5a"
  cap-gold: "#f2c14e"
  cap-silver: "#d9e0e7"
  cap-bronze: "#d48a4d"
  your-cap: "#ffd84d"
  your-row: "#fff4c2"
typography:
  display:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2rem, 8vw, 3rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  pool-title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 6vw, 2.25rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  place-numeral:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  total-numeral:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\" 1"
  swimmer-name:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1.1
  game-title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.1
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.55
  caption:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.55
rounded:
  tile: "4px"
  pill: "999px"
  cap: "50% 50% 46% 46%"
spacing:
  pad: "clamp(1rem, 4.5vw, 2rem)"
  chip-gap: "0.45rem"
  tab-gap: "0.4rem"
  game-gap: "2rem"
  tile-water: "32px"
  tile-deck: "40px"
components:
  group-tab:
    textColor: "{colors.wall-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 0.5rem"
    height: "44px"
  group-tab-current:
    backgroundColor: "{colors.wall-white}"
    textColor: "{colors.pool-water}"
  name-chip:
    backgroundColor: "rgba(14, 42, 68, 0.28)"
    textColor: "{colors.wall-white}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.9rem"
    height: "40px"
  name-chip-hover:
    backgroundColor: "rgba(14, 42, 68, 0.5)"
  name-chip-pressed:
    backgroundColor: "{colors.your-cap}"
    textColor: "{colors.lane-ink}"
  lane:
    textColor: "{colors.wall-white}"
    padding: "0.65rem 0.9rem 0.6rem"
  lane-me:
    backgroundColor: "rgba(255, 216, 77, 0.18)"
  swim-cap:
    backgroundColor: "{colors.wall-white}"
    rounded: "{rounded.cap}"
    size: "24px"
  swim-cap-me:
    backgroundColor: "{colors.your-cap}"
  points-cap:
    backgroundColor: "{colors.club-blue}"
    textColor: "{colors.lane-ink}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.5rem"
    width: "2.5rem"
  result-list:
    backgroundColor: "{colors.wall-white}"
    textColor: "{colors.lane-ink}"
    rounded: "{rounded.tile}"
  result-row:
    padding: "0.7rem 0.85rem"
    height: "52px"
  result-row-me:
    backgroundColor: "{colors.your-row}"
  skip-link:
    backgroundColor: "{colors.your-cap}"
    textColor: "{colors.lane-ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1rem"
---

# Design System: Božićne igre 2026. · Plivački klub Špansko

## Overview

**Creative North Star: "The Pool Floor From Above"**

The page is the club pool photographed straight down. The top strip is the white tiled deck carrying the club logo; below it the water begins, a field of square blue tiles with darker grout, and the standings sit in a pool sunk into that floor. Every swimmer is a lane. Points are distance: a swim cap travels along the black lane line toward the T at the wall, as far as the score allows. The game results further down are carried back up onto the deck, where white sheets sit on the tiles like the scoresheets on poolside.

The world is festive through the pool's own materials, not through Christmas ornament: the lane ropes are round floats in red and white with green near the walls, which reads as Christmas without a single bauble. Montserrat at its heaviest carries every numeral and name in tabular figures, so place and points read first, at a glance, on a phone. It refuses the generic white results table for the standings and refuses the corporate dashboard tone.

The built world departs from the original direction in two places and the build is canonical: the water grout is a darker blue (#2a82c0) rather than fine white lines, and the pool's rim is a 6px club-blue edge rather than a white wall.

**Key Characteristics:**
- Two tile floors only: blue water and pale deck, each a 2px grout grid.
- Standings as lanes with a proportional cap, never as a table.
- Montserrat 800 to 900 with tabular figures for every number and name.
- Podium marked by gold, silver and bronze swim caps.
- One highlight colour, your-cap yellow, meaning "you".

## Colors

Club blue water with near-black ink, a pale tiled deck, and a small set of object colours that belong to things in the pool: rope floats, medal caps and your own cap.

### Primary
- **Club Blue** (#35a9e7): the club's own blue from pks.hr. The pool rim (6px border), the points caps in game rows, and the goggle lens on every swim cap.
- **Pool Water** (#1572b4): the floor of the whole water section; white text on it measures 5.1:1. Also the group-title colour on the deck and the text of the current group tab.
- **Water Grout** (#2a82c0): the 2px grout lines of the water tiles.

### Neutral
- **Lane Ink** (#0e2a44): the lane lines and their T, cap outlines, all text on the deck, and the footer floor.
- **Muted Ink** (#3d5a75): secondary text on the deck: the date, scoring copy, game rules, table headers, row keys and the chevron.
- **Foam** (#e6f3fc): secondary text on water: the lede, per-game points, "bodova", the finder label and pool subtitles.
- **Deck Tile** (#f3f7fa) with **Deck Grout** (#e2eaf1): the deck floor (header and games section) and the table header band.
- **Coping** (#dbe6ee): the 10px stone edge under the deck header (8px below 720px).
- **Tile Edge** (#d3e0ea): the 2px border of the result lists and tables.
- **Wall White** (#ffffff): headline text on water, result sheets on the deck, the default swim cap and white rope floats.

### Object colours
- **Rope Red** (#d8343d) and **Rope Green** (#2f9d5a): lane-rope floats only.
- **Cap Gold** (#f2c14e), **Cap Silver** (#d9e0e7), **Cap Bronze** (#d48a4d): podium caps; gold also colours the first-place numeral.
- **Your Cap** (#ffd84d) and **Your Row** (#fff4c2): the selected swimmer, on water and on the deck respectively.

### Named Rules
**The Rope Colours Rule.** Red and green exist only as lane-rope floats, red and white alternating every 10px, green for the 50px nearest each wall; they never mark status, text or decoration.

**The One Yellow Rule.** Your-cap yellow means "this is you" (pressed chip, highlighted lane ring and cap, highlighted row) and "you are here" (focus ring, selection, skip link); it is never used for emphasis or decoration.

## Typography

**Display, Body and Label Font:** Montserrat (self-hosted variable woff2, latin and latin-ext subsets, weights 100 to 900), falling back to system-ui. One family does everything; its heaviest weights give numerals the stamped weight of a scoreboard, and tabular figures (set on `body`) keep places, times and points aligned.

### Hierarchy
- **Display** (900, clamp(3rem, 6vw, 4.5rem), line-height 0.95, -0.035em; clamp(2.3rem, 10vw, 2.9rem) below 720px): the title "Božićne igre 2026." in white on the water, once.
- **Headline** (900, clamp(2rem, 8vw, 3rem), -0.03em): the games section heading on the deck.
- **Pool Title** (900, clamp(1.6rem, 6vw, 2.25rem), -0.02em): "B grupa" / "A grupa" above each pool.
- **Place Numeral** (900, 1.75rem, 2.25rem from 720px, -0.03em, line-height 1): the place at the start wall of each lane. In game rows the same voice drops to 1.3rem.
- **Total Numeral** (900, 1.9rem, -0.02em): the total at the T.
- **Swimmer Name** (800, 1.2rem, 1.35rem from 720px, line-height 1.2): the name in each lane; wraps anywhere rather than truncating.
- **Title** (900, 1.35rem, pool water colour): group titles inside the games section.
- **Game Title** (800, 1.25rem): each game's name.
- **Body** (400, 1rem, line-height 1.55, measure 65ch): scoring and rules copy; rules at 0.95rem.
- **Label** (700 to 800, 0.875rem): group tabs, finder label, date, pool subtitles.
- **Caption** (600, 0.75 to 0.8rem): per-game points under the name, "bodova", table headers.

### Named Rules
**The Heavy Numeral Rule.** Every place and points figure is Montserrat 900 with tabular figures and negative tracking, and outweighs the name beside it.

## Layout

Mobile-first, one column, built around the 390px first viewport. Side padding is one fluid value (clamp(1rem, 4.5vw, 2rem)). Water content is capped at 60rem; the games section at 72rem, with prose capped at 65ch.

- **Below 720px:** the group tabs stick to the top as a full-width bar that gains a water background once stuck; the name chips become one horizontally scrolling row faded at both edges; game results are expandable rows.
- **From 720px:** the title and lede sit side by side; tabs and chips share one sticky row; a lane becomes one line (place 3.25rem, name 11rem, track 1fr, total 5.5rem); game results become tables.
- **From 900px:** games sit two to a row (three for A group); the "kiselih" game spans the full width.

Spacing is loose between sections (clamp(2.5rem, 8vw, 4.5rem) on the deck), tight within the pool: lanes pad 0.65rem vertically on phones, 0.8rem from 720px. Tile grids set the background rhythm: 32px tiles on water, 40px on the deck.

## Elevation & Depth

The world is flat floors seen from above; depth only goes down. The pool is sunk into the water floor by an inset shadow under its rim, and the only raised objects are things that float or sit on the floor: swim caps and the sticky bar.

**Shadow Vocabulary**
- **Sunk pool** (`inset 0 10px 12px -8px rgba(5, 25, 45, 0.55), inset 0 0 0 2px rgba(14, 42, 68, 0.35)`): inside the pool rim.
- **Cap on the floor** (`0 3px 6px rgba(5, 25, 45, 0.4)`; mini caps `0 1px 2px rgba(5, 25, 45, 0.35)`): under swim caps.
- **Sticky bar** (`0 6px 14px -10px rgba(8, 30, 50, 0.6)`): under the stuck tab bar only.
- **Deck coping line** (`inset 0 -1px 0 #c8d6e1`): the inner line of the deck's coping edge.
- **Rope float** (`drop-shadow(0 1px 0 rgba(14, 42, 68, 0.25))`): ropes on the deck.

### Named Rules
**The Sunk Pool Rule.** Containers never lift off the floor; the pool reads as recessed (inset shadow and club-blue rim), and result sheets lie flat on the deck with a 2px tile-edge border and no shadow.

## Shapes

Square tiles define everything. Containers (pool, result lists, tables) have 4px corners; the lane line is a 6px ink bar with a 6px-wide T at the wall. Interactive controls are full pills (999px): group tabs, name chips, points caps, skip link. Swim caps are the one organic form: 24px (18px in game rows) with a 50% 50% 46% 46% crown, a 3px ink goggle strap and a club-blue lens, outlined 2px in ink. Rope floats are 7.8px circles on a 10px repeat.

**The Tile Edge Rule.** Only pills and caps break the square; any container rounder than 4px is off-system.

## Components

### Group tabs
Lane-marker pills that move you between B grupa, A grupa and Igre. Pill, 2px white border at 55% opacity, white 800 text, min-height 44px; flex-equal on phones, 1.5rem side padding from 720px. Hover: solid white border. Current (`aria-current="true"`, set by scroll position): white fill, pool-water text. Transitions 0.2s.

### Name chips ("Pronađi se")
The finder: one chip per swimmer, tap to highlight yourself everywhere, remembered across visits. Pill, translucent ink fill (rgba(14, 42, 68, 0.28)), white 700 text at 0.95rem, min-height 40px. Hover deepens to 0.5 alpha; active scales to 0.96; pressed turns your-cap yellow with ink text. Tapping the pressed chip clears it.

### Pool and lane (signature)
An ordered list framed by a 6px club-blue rim with the sunk-pool shadow, its lanes separated by lane ropes. Each lane: place numeral, name with per-game points ("7+5+5") in foam, total at the right, and the track below (beside, from 720px). The selected swimmer's lane gets a 0.18-alpha yellow wash and a 3px inset yellow ring.

### Track and swim cap (signature)
A 6px ink lane line ending in a 6px T at the wall. The cap sits at `calc(var(--p) * (100% - 22px) + 22px)`, where `--p` is points over the maximum, trailing a white wake gradient. Default cap white; podium caps gold, silver and bronze; your cap yellow. On load the caps swim out over 1.6s with a 90ms stagger (motion-safe only).

### Lane rope (signature)
A 10px strip of round floats: red and white alternating, green within 50px of each end. It separates lanes in the pool and heads every game card on the deck.

### Points cap
The points earned in one game, as a club-blue pill (min-width 2.5rem) with ink 900 numerals.

### Result rows (below 720px)
A white list with 2px tile-edge border and 4px corners; rows divided by 1px deck-grout lines, min-height 52px. Summary: place (900, 1.3rem, plus a mini podium cap for 1 to 3), name (700), key value (600, muted, right-aligned), points cap and a 2px-stroke SVG chevron that rotates 180 degrees when open. Opened rows list raw data as a definition list. A group rows, which carry no raw data, are static.

### Results table (from 720px)
The same sheet as a table: deck-tile header band in muted 700 caption type, 0.7rem by 0.9rem cells, numbers right-aligned, points cap in the last column. The selected swimmer's row tints to your-row.

### Skip link and focus
The skip link is a yellow pill that drops in from above on focus. Focus everywhere is a 3px your-cap outline at 2px offset.

## Do's and Don'ts

### Do:
- **Do** set every surface on one of the two floors: water (#1572b4 with 2px #2a82c0 grout on 32px tiles) or deck (#f3f7fa with 2px #e2eaf1 grout on 40px tiles).
- **Do** show overall points as distance: a cap along a 6px ink lane line toward the T, proportional to points over the group maximum.
- **Do** mark places 1 to 3 with gold (#f2c14e), silver (#d9e0e7) and bronze (#d48a4d) swim caps, 24px in lanes and 18px in game rows.
- **Do** separate stacked lanes and games with the lane rope.
- **Do** keep secondary text on water in foam (#e6f3fc) and on the deck in muted ink (#3d5a75).
- **Do** collapse game tables into expandable rows below 720px.
- **Do** gate the swim animation and smooth scrolling behind `prefers-reduced-motion`.

### Don't:
- **Don't** render the overall standings as a generic white results table.
- **Don't** use rope red (#d8343d) or rope green (#2f9d5a) for anything but rope floats.
- **Don't** use your-cap yellow (#ffd84d) for anything but the selected swimmer and focus.
- **Don't** lift containers with drop shadows or round them past 4px.
- **Don't** add a second typeface or a numeral without tabular figures.
