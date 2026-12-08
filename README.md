# The Darkroom: ART101 final project

A visitor develops a black-and-white print in a drawn darkroom.

1. Click the **film tank** to take out the negative. A sheet of paper appears in the tray.
2. Drag the chemicals onto the **tray** in order: **Developer, Stop Bath, Fixer, Hypo Clear, Water, Photo Flo**.
   Each correct chemical colours the tray, changes the print and ticks off a row of the Film Processing list.
   A wrong chemical shakes and the page says which one comes first.
3. When the print is finished, **Start a new print** resets everything.

## Files
- `index.html`: the room (shelf, bottles, tank, tray, processing list)
- `index.css`: layout. Every object is positioned in % on top of the background, so it scales with the window.
- `index.js`: the interaction (jQuery drag-and-drop and the step order)
- `Images/`: original drawings at full size
- `Images/web/`: cropped, smaller copies used by the page (faster to load)
- `Images/print.svg`: placeholder photo for the print. Replace it with our own drawing.

## Sources
The drag-and-drop code (`dragstart`, `dragover`, `dragleave`, `drop`, `dragend` with jQuery) is adapted from the
course drag-and-drop example. We changed it from one matching item to a sequence of six steps in a set order,
added the tank click, the tray and print states, and the reset.

Note: HTML drag-and-drop works with a mouse; it does not work on phones or tablets.
