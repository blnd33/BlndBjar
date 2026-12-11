---
name: Blnd Bjar / Coda Tech
description: A daylight building-site hoarding where every client project is a bolted board on the fence.
colors:
  hoarding-yellow: "#ffc21a"
  asphalt: "#17181a"
  asphalt-lift: "#2a2c30"
  concrete: "#e4e1da"
  concrete-shade: "#d2cec4"
  board-white: "#f7f6f2"
  ink-grey: "#484a4f"
  drawing-blue: "#1f4fbf"
  beacon-amber: "#ff7a00"
  bolt-steel: "#6d6f74"
  whatsapp-green: "#0b6b3a"
typography:
  display:
    fontFamily: "Archivo, Noto Kufi Arabic, sans-serif"
    fontSize: "clamp(2.4rem, 4.5vw, 4.5rem)"
    fontWeight: 850
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, Noto Kufi Arabic, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 750
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "Archivo, Noto Kufi Arabic, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 75"
  body:
    fontFamily: "Archivo, Noto Sans Arabic, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, Noto Sans Arabic, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  data:
    fontFamily: "Geist Mono, Noto Sans Arabic, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  chip: "2px"
  control: "3px"
  board: "4px"
  window: "6px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  section-mobile: "96px"
  section: "128px"
  grid-gap: "24px"
components:
  plaque:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.hoarding-yellow}"
    rounded: "{rounded.board}"
    padding: "0.8rem 1.4rem 0.8rem 1.6rem"
    height: "3rem"
  plaque-light:
    backgroundColor: "{colors.board-white}"
    textColor: "{colors.asphalt}"
    rounded: "{rounded.board}"
    padding: "0.8rem 1.4rem 0.8rem 1.6rem"
  plaque-yellow:
    backgroundColor: "{colors.hoarding-yellow}"
    textColor: "{colors.asphalt}"
    rounded: "{rounded.board}"
  plaque-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "#ffffff"
    rounded: "{rounded.board}"
  board:
    backgroundColor: "{colors.board-white}"
    textColor: "{colors.asphalt}"
    rounded: "{rounded.board}"
    padding: "12px"
  filter-chip:
    backgroundColor: "{colors.board-white}"
    textColor: "{colors.asphalt}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  filter-chip-active:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.hoarding-yellow}"
    rounded: "{rounded.control}"
  live-tag:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.board-white}"
    typography: "{typography.data}"
    rounded: "{rounded.control}"
    padding: "4px 10px"
  stack-chip:
    backgroundColor: "{colors.board-white}"
    textColor: "{colors.asphalt}"
    rounded: "{rounded.chip}"
    padding: "4px 8px"
  nav-bar:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.board-white}"
    height: "64px"
  text-field:
    backgroundColor: "rgba(255,255,255,0.7)"
    textColor: "{colors.asphalt}"
    rounded: "0px"
    padding: "12px"
---

# Design System: Blnd Bjar / Coda Tech

## Overview

**Creative North Star: "The Site Hoarding & Project Board"**

The site is a construction hoarding on a Duhok street in daylight. Whole regions are hoarding yellow with panel seams and bolt heads printed into the field; the ground between them is pale concrete; each piece of work hangs on the fence as an off-white board in an asphalt frame, held by four bolts, with a viewing window into the finished site and a ruled table of facts below. Architectural drawing is the second language: drawing blue linework, dimension lines, datum markers and a blueprint grid describe the stack as a building section, from foundation to roof plant.

Density is generous and civic, like signage read from across a street: big condensed board headings, wide heavy headline type on the hoarding, short body paragraphs. Motion is mechanical: boards hang from their top bolts and settle, headings are uncovered like a panel sliding off, drawing lines extend, barrier tape unspools, and the tri-vision billboard turns its prism slats in a wave. Everything is visible without JavaScript and under reduced motion. Arabic at `/ar` is a first-class mirror, not a translation layer.

The world refuses the dark developer portfolio: no glow, no particles, no gradient text, no night mode.

**Key Characteristics:**
- Daylight palette: yellow hoarding, concrete ground, white boards, asphalt frames, one drawing blue, one amber beacon.
- Archivo's width axis is the signage system: 125% wide for the hoarding headline, 75% condensed for every board and section heading.
- Physical fixings are real UI: bolt heads on boards and plaques, barrier tape on section edges, a datum triangle on schedule rows.
- Monospace only for measurements and data: years, domains, stacks, levels.
- Mechanical, exponential ease-out motion that is visible by default and gated on `html.motion-ok`.

## Colors

A sunlit construction palette: two loud materials (yellow, asphalt), two quiet grounds (concrete, board white), one technical line colour and one signal.

### Primary
- **Hoarding Yellow** (`hoarding-yellow`): fills whole regions (hero, contact, mobile menu) as the `.hoarding` field with panel seams every 248px and bolt heads top and bottom; plaque text on asphalt; active filter text; the footer's giant wordmark; text selection.
- **Asphalt** (`asphalt`): board frames (3px inset outline), primary plaques, the nav bar, the Agency band and footer, the window frame of the tri-vision billboard, body ink.

### Secondary
- **Drawing Blue** (`drawing-blue`): blueprint grid (at 14% alpha), hatch, dimension lines, datum markers, the schedule's vertical line, mono year labels, link hover, focus outline and caret. Never a fill for buttons or panels.

### Tertiary
- **Beacon Amber** (`beacon-amber`): only the 9px site beacon that marks "live" projects and availability. Pulses where alone; still (`.beacon.still`) inside a Live tag.

### Neutral
- **Concrete** (`concrete`): page ground and the tape band.
- **Concrete Shade** (`concrete-shade`): scrollbar track and image placeholders.
- **Board White** (`board-white`): every board, light plaque, filter chip at rest and text on asphalt.
- **Ink Grey** (`ink-grey`): secondary text, `dt` labels in board rows.
- **Asphalt Lift** (`asphalt-lift`): row hover on asphalt bands.
- **Bolt Steel** (`bolt-steel`): bolt heads on boards and plaques.
- **Rule** (`rgba(23,24,26,0.16)`): hairlines of ruled board tables and schedule rows; `white/15` on asphalt.
- **WhatsApp Green** (`whatsapp-green`): only the WhatsApp contact plaque, a functional brand colour.

### Named Rules
**The Daylight Rule.** The ground is always concrete or yellow and boards are always board white; asphalt appears as frames, bands and plaques, never as the page's base.

**The One Line Colour Rule.** Blue is ink for drawing, linking and focus. If something blue is filled and clickable, it is wrong.

**The Beacon Rule.** Amber is reserved for the live/available beacon. Nothing else glows or uses orange.

## Typography

**Display Font:** Archivo (variable, `wdth` axis), Noto Kufi Arabic for Arabic letters
**Body Font:** Archivo at normal width, Noto Sans Arabic for Arabic letters
**Label/Mono Font:** Geist Mono, for measurements and data only

**Character:** One grotesque family stretched like real signage, wide and heavy for the street-facing headline, condensed for boards, plain for reading, with a mono for anything you would read off a drawing.

### Hierarchy
- **Display** (850, wdth 125, clamp to 4.5rem on desktop and about 2.6rem on phones, 0.95): the hero offer only, plus the footer wordmark at 11rem.
- **Headline** (750, wdth 75, 2.6rem / 3.75rem / 4.5rem by breakpoint, 0.95): section titles, revealed with the wipe.
- **Title** (750, wdth 75, 1.5rem to 2.25rem, 1.02): project board names, schedule entries, form title, name board, tape words.
- **Body** (400, 1.125rem sections / 15px on boards, 1.625): intros capped around 28 to 36rem.
- **Label** (600, 0.875rem): form labels, chip text, contact field captions. Sentence case.
- **Data** (Geist Mono 500, 11 to 13px; up to 1.25rem for the phone number): years, domains, stack lists, datum levels, dimension labels, stats. Tabular numerals.

### Named Rules
**The Width Axis Rule.** Hierarchy comes from width before size: wide is the street headline, condensed is the board. Do not introduce a second display family.

**The Measured Mono Rule.** Mono is for things you could measure or type into a terminal. Never mono for headings or prose.

**The Joined Script Rule.** In Arabic, letter-spacing is always zero and h1 to h3 open to line-height 1.35; Kufi carries display and board type, Noto Sans Arabic carries text.

## Layout

A 1280px (`max-w-7xl`) container with 20px gutters on phones and 32px from `sm`. Sections run 96px vertical padding on phones and 128px from `sm`; the projects grid uses 24px gaps. Desktop sections split on a 12-column grid, typically 5 + 7 (copy beside board or drawing). Bands alternate material: yellow hoarding (hero), concrete (projects, tape band, about, schedule), asphalt (agency, footer), yellow (contact), each hard-edged and often seamed by barrier tape.

The hero fills `100svh` under a fixed 64px nav. Phones stack headline, plaques, the billboard, then the name board. Projects lay out on a 6-column grid: the first two boards span 3 columns (16:10 windows), the rest span 2 (4:3 windows), eight shown before "Show all". The schedule is a ruled list with a 10rem year column and a vertical blue line on desktop, collapsing to a start-edge line on phones. All placement uses logical properties so `/ar` mirrors.

## Elevation & Depth

Depth is physical and hanging, not floating. Boards cast a long, tight drop below a 1px contact line, as if hung on a fence; plaques cast a short drop that lifts 2px on hover and presses 1px on active; the nav and tapes cast a soft shadow onto what is beneath. Flat fields (hoarding, concrete, asphalt bands) have no shadow.

### Shadow Vocabulary
- **Hung board** (`box-shadow: 0 1px 0 rgba(23,24,26,0.08), 0 18px 30px -18px rgba(23,24,26,0.55)`): every `.board`.
- **Plaque rest / lift / press** (`0 10px 18px -10px` / `0 16px 22px -12px` / `0 4px 8px -6px`, all `rgba(23,24,26,0.7)`): plaque states.
- **Window frame** (`inset 0 2px 0 rgba(255,255,255,0.08), 0 24px 40px -24px rgba(23,24,26,0.8)`): the framed tri-vision billboard.
- **Nav / tape cast** (`0 10px 24px -16px rgba(0,0,0,0.8)`; tape `0 10px 20px -14px rgba(0,0,0,0.6)`).

### Named Rules
**The Hung Not Floating Rule.** Shadows fall downward from a hanging point with negative spread; there are no ambient glows, coloured shadows or hard offset shadows.

## Shapes

Small, near-square corners everywhere: 2px for chips and images inside boards, 3px for controls (filter chips, icon buttons, tags, language switch), 4px for boards and plaques, 6px for the billboard window frame. Form fields are square with a 2px bottom rule. Fixings are circles: 9px bolt heads in board corners, 5px bolts at each end of a plaque, the 9px beacon. Barrier tape is a 45-degree asphalt and yellow stripe at 12px; tape strips are tilted about 1.6 to 1.8 degrees. Boards are framed by a 3px asphalt inset outline.

## Components

### Buttons (Plaques)
Bolted signs, tactile and confident.
- **Shape:** gently squared (4px), 48px minimum height, a 5px bolt head at each end.
- **Primary:** asphalt with yellow 750-weight text, an optional chevron arrow that flips in RTL.
- **Light:** board white with a 2px asphalt inset ring; goes pure white on hover.
- **Yellow:** yellow with asphalt text, for asphalt surfaces (nav, agency).
- **WhatsApp:** green with white text and the WhatsApp glyph, contact only.
- **Hover / Active:** lift 2px with a longer shadow over 250ms ease-out; press 1px down in 90ms. Focus is the global 3px blue outline.

### Chips
- **Filter chips:** 40px tall, 3px corners, board white with a rule ring at rest (asphalt ring on hover); active is asphalt with yellow text; `aria-pressed`.
- **Stack chips:** 2px corners, board white with a blue/30 ring, 13px medium text and the tech's own logo.
- **Live tag:** asphalt, mono 11px board-white text, a still amber beacon.

### Cards / Containers (Project Boards)
- **Corner Style:** 4px.
- **Background:** board white; framed variant adds the 3px asphalt inset outline.
- **Shadow Strategy:** Hung board (see Elevation).
- **Fixings:** four bolt heads inset 6 to 10px from the corners.
- **Internal Padding:** 12px around the window, then 8px plus 16px top for the facts; form board 24 to 36px.
- **Content:** a dark viewing window (16:10 large, 4:3 small) with a Live tag, logo + condensed title, two-line summary, ruled `board-rows` table (7.5rem label column, rule hairlines), and an asphalt 40px arrow tile that turns yellow on hover. The whole board lifts 4px on hover; large boards play their tri-vision on hover and focus.

### Inputs / Fields
- **Style:** square, borderless except a 2px asphalt/40 bottom rule, white at 70% over the board, 12px padding.
- **Focus:** bottom rule turns drawing blue and the fill goes solid white; caret is blue.

### Navigation
A fixed 64px asphalt bar. The short name sits in yellow condensed type beside the agency name; links are 15px board white at 85% with a 2px yellow underline that draws in from the start edge on hover and focus. A bordered language switch and a yellow plaque sit at the end. The bar hides on scroll down past 240px and returns on scroll up. On phones the menu is a yellow hoarding panel that unrolls downward with a clip-path (fade only under reduced motion), listing links in 2.25rem condensed type over asphalt hairlines.

### Tri-vision Billboard (signature)
A roadside billboard of nine vertical triangular-prism slats in an asphalt window frame, turning 120 degrees in a wave (1s each, 55ms stagger, `cubic-bezier(0.7,0,0.2,1)`) to change client screenshots every 3.8s. A board-white plate below names the client in condensed type and the domain in mono, with a 40px pause button. It pauses off screen, on hover, on focus and when paused; under reduced motion it cuts every 6s. Inside project boards it plays only on hover or focus.

### Barrier Tape
Tilted yellow and asphalt strips edged with 5px hazard stripes, carrying the stack in condensed type, running as a 46s linear marquee in opposite directions. Pauses on hover, off screen, and from a visible pause button. A 10 to 14px hazard stripe also seams the bottom of the hero and the top of the agency, contact and footer bands.

### Drawing Elements
Datum markers (blue triangle on a line) mark schedule rows and building levels; dimension lines with end ticks and a mono label annotate the stack section; the blueprint grid (24px, blue at 14%) and blue hatch fill the section drawing. Lines extend with `draw-x` / `draw-y` reveals.

### Motion
Reveal kinds: `rise` (18px up, fade), `board` (hang from the top: -16px and -1.6deg, settling), `wipe` (clip-path uncover in reading direction), `draw-x` / `draw-y` (scale from the start edge). Ease is `cubic-bezier(0.16,1,0.3,1)`, 0.45 to 1s, staggered by `--d`. The first screen uses CSS keyframes so it never waits on an observer; other pages get a 0.45s `page-in`. Content is visible without JS; reduced motion clamps all durations.

## Do's and Don'ts

### Do:
- **Do** give whole regions to hoarding yellow with its 248px panel seams and bolt heads, and seam bands with barrier tape.
- **Do** put every project, fact sheet and form on a board-white board with bolts and the Hung board shadow.
- **Do** set section and board headings in Archivo at 75% width, and reserve 125% width for the hero offer and the footer wordmark.
- **Do** use drawing blue for lines, dimensions, datums, links and the 3px focus outline (offset 3px).
- **Do** set years, domains, stacks and levels in Geist Mono with tabular numerals.
- **Do** keep every entrance on `cubic-bezier(0.16,1,0.3,1)`, visible by default, gated on `html.motion-ok`, with a pause control on anything that loops.
- **Do** write layout with logical properties and flip arrows, wipes and draw origins in RTL.

### Don't:
- **Don't** make the page dark, or add glow, particles, gradient text or neon to it.
- **Don't** fill a button or panel with drawing blue, or use amber for anything but the live beacon.
- **Don't** set headings, body copy or labels in mono.
- **Don't** letter-space Arabic or add uppercase tracked labels above headings.
- **Don't** use rounded pills or large radii; nothing exceeds 6px.
- **Don't** use hard offset or coloured shadows; shadows hang downward.
- **Don't** hide content until JavaScript runs or ship a loop without a pause.
