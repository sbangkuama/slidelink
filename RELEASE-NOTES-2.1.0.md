## Tameno 2.1.0 - streaks, badges, and team play

This release turns the class leaderboard into a game students want to watch.
Every answer still earns points, but now correct streaks build, badges mark
milestones, and the teacher decides when the board is revealed.

### What changed

- **Streak bonuses.** A correct answer earns 100 points. Each consecutive
  correct answer after the first adds +10, up to +50. Ungraded answers (word
  clouds, short answers, polls) keep a streak alive; a wrong answer resets it.
- **Badges.** Students earn badges automatically: First answer, Chatterbox
  (five answers), On fire (three correct in a row), Unstoppable (five correct in
  a row), Sharpshooter (five correct answers), and Century (500 points).
- **Reveal when ready.** The leaderboard is hidden from students until the
  teacher shows it from the **Leaders** tab. It is revealed automatically when
  the session ends, so the final results still land.
- **Team mode.** Four teams (Red, Blue, Green, Gold) are assigned by join order
  and their points are combined into live team standings.
- **Teacher controls.** Award +10 bonus points to any student, show or hide the
  leaderboard, turn team mode on or off, and reset scores between lessons.
- **Animated leaderboard.** Scores count up as they change, with streaks, team
  colours, and badge chips shown alongside each student.
- **Cloud parity.** The online relay applies the same scoring and controls, so
  remote students see the same board as the classroom LAN.

### Upgrading

Install Tameno 2.1.0 over your existing install. Decks, class history, and
settings are kept. There is no file-format change: `.tameno` decks from 2.0.0
open normally, and legacy `.sldk` files still open too.

### Install

1. Download `Tameno-Setup-2.1.0.exe` below.
2. Close Tameno if it is running.
3. Run the installer. Windows may show a SmartScreen warning because the app is
   not code-signed yet: choose **More info** -> **Run anyway**.
4. Your presentations and settings are kept.

### Requirements

Windows 10 or 11 (64-bit), about 250 MB of disk space. An internet connection is
needed only for students joining from outside the classroom network. Students
join from a browser - no install, no accounts.
