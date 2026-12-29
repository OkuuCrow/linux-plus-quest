# Retro RPG interface (8.1)

Notes from studying how role-playing games of the 1980s, 1990s and early 2000s built their screens, and the rules
Linux+ Quest follows to look like them. The code is in `src/71_retro.css` and `src/86_retro.js`.

## What the old games did

**Console JRPGs (NES, SNES, PlayStation).**
Dragon Quest put the whole game into windows: a command window (TALK, SPELL, ITEM...), a status window, and a
message window at the bottom of the screen. Windows were plain black with a thick white rounded border, white text
and a small triangle cursor. Final Fantasy IV to VI and Chrono Trigger kept the idea but filled the windows with a
deep blue gradient, used a bevelled white and grey border, a white pointing-hand cursor, and white text with a hard
one-pixel drop shadow. Final Fantasy let the player change the window colour with red, green and blue sliders.
EarthBound let the player pick a window "flavour" (a colour and pattern scheme), plus text speed and sound, before the
game began. Common to all of them:
- Everything lives in a framed window, and windows sit on a plain black or simple background.
- One bitmap font, chunky and high-contrast. No anti-aliased shadows: shadows are offset by whole pixels.
- A cursor (hand or triangle) shows the current choice; the arrow keys move it, one button confirms, another cancels.
- Every cursor move, confirm and cancel makes a short square-wave sound.
- Message text types out letter by letter and a blinking ▼ says there is more.
- Numbers are right-aligned in columns: HP 1290/1290, MP, Gold, Time.
- A small window names where you are. Screen changes use quick wipes, mosaics or flashes.

**PC role-playing games (late 80s to early 2000s).**
Ultima, Wizardry and early roguelikes ran on text screens: monochrome green or amber, a fixed-width font, boxes drawn
with lines. Baldur's Gate, Icewind Dale and Diablo used carved stone panels with gold trim, inset icon buttons whose
borders light up when chosen, serif fonts and parchment for long text. Fallout used a green CRT terminal look for its
in-game computer. PlayStation-era games (Final Fantasy VII to IX) rendered low-polygon 3D characters at low
resolution.

## Rules for Linux+ Quest

1. **Window styles.** Options, Window style: 16-bit (blue gradient windows, hand cursor), 8-bit (black windows,
   white border, triangle cursor), Pastel (patterned windows in five flavours), Stone (carved stone and gold, PC
   style), Terminal (green or amber phosphor with scanlines), and Parchment (the 8.0 look). 16-bit can be recoloured
   with red, green and blue sliders.
2. **Every box is a window.** Cards, dialogs, tables, the menu, the status panel and toasts share one frame per style.
3. **Pixel type.** Headings and menus use a block pixel font (Press Start 2P), text uses a dot font (DotGothic16),
   Terminal uses VT323. The reading font setting still wins for lessons when someone picks Easy-to-read or
   OpenDyslexic.
4. **Hard edges.** No blurred shadows, no soft glows (except the Terminal phosphor), whole-pixel text shadows,
   pixelated images, and the 3D party drawn at low resolution.
5. **Cursor and keys.** A cursor appears next to the focused or hovered choice. Arrow keys move between the choices in
   a window, Enter confirms, Escape goes back. Cursor moves and confirms make a short sound when Sounds is on.
6. **Message windows** keep the ▼ prompt; text speed can be set (Slow, Normal, Fast, Instant).
7. **Status and gold windows** show LV, EXP and currency with right-aligned numbers.
8. **Title screen** on start-up: New game or Continue, with the cursor. It can be turned off.
9. **Transitions**: a short window unfold and a battle flash. Calm motion and Quiet mode turn them off.
10. **Accessibility stays**: keyboard focus is always visible, contrast is checked for every style, and text size,
    spacing, high contrast and One thing on screen work in every style.
