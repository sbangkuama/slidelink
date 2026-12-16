# Tameno Development Plan

This document tracks shipped behavior changes by phase. Updated with each phase release.

## Phase 7 - AI assistant (2.4.0)

Shipped behavior:
- Optional AI assistant (bring your own OpenAI-compatible key). Settings are local to the teacher machine (stored in localStorage) and used only for teacher-triggered AI requests.
- AI controls: enable toggle, offline switch (never calls provider), provider base URL/model, API key, hard USD cost cap, and spent tracking. Requests are blocked when disabled, offline, missing key, or over cap.
- Generate a question from the current slide's text in the activity inspector (MCQ/true-false/short-answer).
- Suggest distractors for MCQ/poll activities (requires a marked correct answer).
- Summarize open responses (word cloud / short answer / exit ticket) from the Results view.
- When no key/network/offline/disabled, AI UI hides itself and lesson flow continues normally (no failures).

Verification:
- `npm run typecheck`, `npm run build`
- `node qa/phase7.cjs` (mocked provider; no-key/offline/disabled/network/cap cases)
- `node qa/phase6.cjs`, `node qa/scoring.cjs`
- `node qa/run.cjs` (e2e smoke)
- `node qa/site-validate.cjs`
