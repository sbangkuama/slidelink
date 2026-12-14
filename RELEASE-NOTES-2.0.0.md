## Tameno 2.0.0 - a new name for live classrooms

SlideLink is now **Tameno**. *Tameno* means "teach" in the Gadsup dialect of the
Obura Wonenara District, Eastern Highlands, Papua New Guinea - a name for the
thing this app is actually for: teaching.

Everything you relied on still works. The app is the same classroom tool; the
name, identity, and file format are new.

### What changed

- **New name and look.** Tameno appears everywhere: the installer, Start menu,
  taskbar, window title, website, docs, and the student join page. The app icon
  is now a speech bubble, matching the idea of a class conversation.
- **New deck format: `.tameno`.** Decks now save as `Lesson.tameno`. Opening,
  saving, and file associations use the new extension.
- **Your old decks still open.** SlideLink `.sldk` files open normally, and the
  app can save them back as `.tameno`. The installer registers both extensions.
- **Your data moves with you.** On first launch Tameno copies your SlideLink data
  folder (`%APPDATA%\SlideLink`) to `%APPDATA%\Tameno` if the new folder does not
  exist. Recent decks and autosaves carry over. Nothing is deleted.
- **New online relay.** Online classes now use `tameno-relay`. The old
  `slidelink-relay` stays online so 1.x installs keep working.

### Upgrading from SlideLink

1. Install Tameno 2.0.0 over your existing SlideLink install (or uninstall
   SlideLink first - either is fine).
2. Your decks, class history, and settings are kept. Open `.sldk` files as before,
   then save them as `.tameno` when convenient.
3. If you keep both installed, they share no live session - use one at a time.

### Install

1. Download `Tameno-Setup-2.0.0.exe` below.
2. Close SlideLink or Tameno if it is running.
3. Run the installer. Windows may show a SmartScreen warning because the app is
   not code-signed yet: choose **More info** -> **Run anyway**.
4. Your presentations and settings are kept.

### Requirements

Windows 10 or 11 (64-bit), about 250 MB of disk space. An internet connection is
needed only for students joining from outside the classroom network. Students
join from a browser - no install, no accounts.
