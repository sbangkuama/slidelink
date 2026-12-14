## Tameno 2.2.0 - presenter view and presentation tools

This release is for the teacher in front of the class. Present from a second
screen with your notes in front of you, then point, draw, zoom, and blank the
projector without leaving the keyboard.

### What changed

- **Presenter view.** Press **V** or click **Presenter** to open a second
  window. When a projector or TV is connected it moves to that display, so the
  class sees the slide while your laptop shows:
  - the current slide and a preview of the next slide,
  - the speaker notes you typed in the editor,
  - a timer you can pause and reset,
  - the same presentation tools.
- **Speaker notes.** Select a slide and add **Speaker notes** in the slide
  settings. Notes travel with the `.tameno` deck and show only in presenter
  view.
- **Laser pointer.** A red dot follows your pointer on the projected slide.
- **Spotlight.** Dims the slide except for a circle around your pointer.
- **Annotations.** Draw freehand on the current slide with a pen and colour
  palette. Annotations stay with that slide as you move through the deck during
  the presentation, and can be undone or cleared. They are not written into the
  deck file.
- **Zoom.** Magnify the slide to 1.6x or 2.4x and pan with the pointer. Press
  **0** to reset.
- **Blank screen.** Press **B** to turn the projection black while you talk, and
  again to bring the slide back.
- **On-slide timer.** Show a class timer on the slide with **T**. It stays in
  sync with presenter view.
- **Two windows, one lesson.** Everything you do in presenter view is mirrored
  to the projected slide, and changes made on the stage appear in presenter
  view. This works in Electron and in the browser.

### Shortcuts

`B` blank, `T` timer, `P` pen, `S` spotlight, `R` laser, `Z` zoom in steps,
`0` reset zoom, `C` clear annotations, `V` presenter view.

### Upgrading

Install Tameno 2.2.0 over your existing install. Decks, class history, and
settings are kept. The deck format only gains an optional notes field, so decks
from earlier versions open normally.

### Install

1. Download `Tameno-Setup-2.2.0.exe` below.
2. Close Tameno if it is running.
3. Run the installer. Windows may show a SmartScreen warning because the app is
   not code-signed yet: choose **More info** -> **Run anyway**.
4. Your presentations and settings are kept.

### Requirements

Windows 10 or 11 (64-bit), about 250 MB of disk space. An internet connection is
needed only for students joining from outside the classroom network. Students
join from a browser - no install, no accounts.
