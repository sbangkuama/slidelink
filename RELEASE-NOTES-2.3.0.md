## Tameno 2.3.0 - activities and quiz mode

This release adds more ways to check understanding and a quiz mode for running activities as a timed sequence.

### What changed

- **New activity types.** True/False, Ordering (students arrange items in the correct order), Poll (no right/wrong answer), and Exit ticket (open response, ungraded).
- **Image questions.** Add an optional image to a question (image-as-question-media).
- **Quiz mode.** Run activities as a quiz: sequential questions with per-question timers, or self-paced so students answer at their own speed.
- **Timer.** Set a per-question time limit; late answers are rejected once time is up.

### Quality

- qa/phase6.cjs passes (7 checks): each new activity type round-trips through save/load and scores correctly; timer expiry behaves predictably; quiz sequential next/prev works.
- Full e2e qa/run.cjs passes; qa/scoring.cjs passes; cloud relay/join QA passes against the production relay.

### Upgrading

Install Tameno 2.3.0 over your existing install. Decks, class history, and settings are kept.

### Requirements

Windows 10 or 11 (64-bit). An internet connection is needed only for students joining from outside the classroom network. Students join from a browser - no install, no accounts.
