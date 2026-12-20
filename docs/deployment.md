# Deployment workflow

Olive is the development and staging site at https://wlsa-ap1-olive.vercel.app/. Use the existing Vercel project `ujones582-3895/wlsa-ap1` for routine releases.

The `codex/olive-original-parity` release restores the original release's sidebar, home, mock exam and six library forms in OLIVE while retaining the current FRQ scoring and local revision notes. `python3 build.py` copies the unit-bank index into `dist/local-exam-library/questions.js` and writes `dist/vercel.json` to serve card images through a rewrite to the original public asset host. Keep that rewrite with the OLIVE deployment. The offline archive includes the two core mock forms, but not the 8,757 library card images.

The build also writes the complete offline ZIP locally and splits it into `offline-part-*.bin` files with `offline-parts.json`. The OLIVE download link fetches those pieces and assembles the identical ZIP in the browser. `dist/.vercelignore` excludes the complete ZIP from Vercel upload; deploy from `dist` or copy the output with that exclusion, retaining the manifest and every part. Verify the downloaded ZIP against the local build before promotion.

The student-facing production site is https://wlsa-ap1.vercel.app/, managed by Victor-dwh1220. Publishing an approved release there requires access to its owning Vercel project. Repository access alone does not provide that access.

GitHub remains the shared source repository and runs build validation. The workflow does not publish to GitHub Pages. Each future production promotion requires the user's approval. The original-site integration was deferred on 2026-12-19. The user will present olive to Victor and decide later. Require fresh approval before promoting that integration.

## Original-site compatibility audit

The original public build inspected on 2026-12-19 identifies itself as release `3a66c114aa4e5096`.

| Existing production capability | Requirement for the merged release |
| --- | --- |
| Unit question library | Retain all 1,286 library items, including 1,111 MCQs and 175 FRQs, with their question IDs and image assets |
| Library forms | Retain the six forms in the original library index |
| Timed mock exam | Retain the timer, section transitions, breaks, question selection, grading and previous results |
| Practice and dashboard | Retain attempts, responses, elapsed time, bookmarks and review records |
| Legacy FRQ self-checks | Retain previous verdicts and responses without inventing criterion-level points |
| FRQ attachments | Retain the existing IndexedDB database and stored images |
| New olive FRQ workflow | Add interactive criteria, earned and maximum points, response/guide comparison and green scoring highlights |

The shared source formerly contained a placeholder at the mock-exam route. The OLIVE parity branch now includes the original public build's `mockExam` implementation and `local-exam-library/questions.js`. Keep its timed-session behavior and existing browser-storage formats when considering a future production merge.

## Saved student work

Update the original site in place at its existing HTTPS origin. Redirecting to olive would put students on a separate browser-storage origin.

Preserve these identifiers and the existing data formats when integrating the original implementation.

| Identifier | Stored work |
| --- | --- |
| `hh-physics-27-v2` | Course progress and saved topics |
| `wlsa-ap1-language` | Language preference |
| `wlsa-ap1-sources-log-v1` | Practice attempts, dashboard history and elapsed time |
| `wlsa-ap1-practice-v1-*` | Practice drafts, source preferences and bookmarks |
| `wlsa-ap1-frq-images` | IndexedDB FRQ response images |
| `wlsa-ap1-exam-notes` | Exam annotations |
| `wlsa-physics.mock.active.v1` | Active mock-exam sitting |
| `wlsa-physics.mock.results.v1` | Mock-exam results |

Use synthetic fixtures to verify existing attempts, unfinished drafts, images and mock results before production promotion. Preserve unrecognized records rather than deleting them during a storage migration. Keep the preceding production deployment available for rollback.

The original production site's owning Vercel project is still inaccessible from the current account. Any future production merge needs its owner's participation and a fresh approval from the user.

OLIVE and the original domain currently use separate localStorage and IndexedDB origins. Neither build exposes a shared sync endpoint. Matching storage keys preserve each site's own data, but do not synchronize between the two sites. Live cross-domain progress requires changes to both sites or a shared backend and approval to modify the original deployment. Do not claim that deploying the OLIVE branch transfers a student's existing work from the original domain.

## Current presentation release

Olive serves release `0080632cdffb6101`, deployment `dpl_7S98EEtT5ThiKszcgRRczeS6v72v`, from source commit `d9dbf1a` on `codex/revision-answer-feedback`. Chapter 1 Concept Review now includes answer checks and explanations for all eight questions. It corrects the WK-23 and WK-70 keys, recalculates saved grades and updates 45 MCQ explanations and four FRQ guides. The build regenerates textbook equations from LaTeX and uses continuous SVG radicals for root expressions throughout the site. It uses consecutive answer labels and matching workbook guides, removes the blue workbook clarifications and includes the vector accent and reasoning symbol fixes from `5fe5231`. The collaborator's readable revision equations and steady MCQ controls, original-interface parity features and full-topic review remain built in. The formula bank, MathLive editor, local font assets, and revision assets are included by the ordinary `python3 build.py` pipeline and in the offline ZIP. Do not use the snapshot-based `build_vercel_preview.py` pipeline for this edition.

The prior workbook release `f52c3adb66c763f2`, deployment `dpl_9fpSRxDzDp7PpEq9VvHSu8EKq44Z`, remains available for rollback. The original production site is unchanged.

Verify the actual olive alias after uploading a candidate. Explicitly promote the intended tested deployment when needed, and check for concurrent releases before replacing the shared alias.
