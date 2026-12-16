# Tameno 2.4.0 - Release notes

## Highlights

- **AI assistant (optional, bring your own key).** Generate a question from slide text, suggest distractors, and summarize open responses.
- **Private by default.** Your API key stays on the teacher machine and is only used for AI actions you trigger.
- **Safe limits.** Offline switch, hard USD cost cap/spending tracking. When AI is off, offline, missing a key, or over cap, AI controls hide and the lesson runs normally.

## Details

- Editor activity inspector: "Generate from slide" (MCQ/true-false/short answer) and "Suggest distractors" (MCQ/poll).
- Results: "Summarize open responses" for word cloud / short answer / exit ticket responses.
- OpenAI-compatible provider settings (base URL + model + key) configured locally in the app.

## Quality

- `npm run typecheck`, `npm run build`
- `node qa/phase7.cjs` (mocked provider; no-key/offline/disabled/network/cap)
- `node qa/phase6.cjs`, `node qa/scoring.cjs`
- `node qa/run.cjs` (end-to-end smoke)
- `node qa/site-validate.cjs`
