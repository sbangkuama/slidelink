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


## Phase 8 - Platform (in progress, local)

Implemented (D1-only fallback; R2 deferred until billing/R2 enabled):
- Optional teacher accounts: email + 6-digit magic code (no passwords), signed session token (Bearer/cookie). Dev-echo code only when no email provider is configured and AUTH_DEV_ECHO_CODE=1.
- Cloud deck library scoped per teacher (D1 metadata + D1 blob storage for deck JSON): list/save/get/delete, version conflict detection.
- Sharing links: view/copy links with server-side expiry and revocation; public share resolves by token and enforces expiry/revocation.
- Templates: save/list/get/instantiate (private; builtin supported by schema).
- Results sync endpoint: signed-in upload/list of session results (best-effort upload on class end; local results remain source of truth).

Safety/compatibility:
- Signed-out/local/offline/LAN and existing cloud relay join flows remain unchanged.
- No R2 binding required in this fallback; migrate blobs to R2 when available.

Pending before release:
- Create/bind D1, apply migration, configure RESEND_API_KEY, deploy worker/site.
- Full UI polish (cloud results view/merge), built-in template seeding, release/docs/version bump as confirmed.
