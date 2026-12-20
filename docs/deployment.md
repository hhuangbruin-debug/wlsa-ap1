# Deployment workflow

Publish website updates only to [Henry’s GitHub Pages site](https://hhuangbruin-debug.github.io/wlsa-ap1/). Leave both Vercel deployments unchanged unless the user explicitly requests an update to one of them.

The `codex/olive-original-parity` release restores the original release's sidebar, home, mock exam and six library forms in OLIVE while retaining the current FRQ scoring and local revision notes. `python3 build.py` copies the unit-bank index into `dist/local-exam-library/questions.js` and writes `dist/vercel.json` to serve card images through a rewrite to the original public asset host. Keep that rewrite with the OLIVE deployment. The offline archive includes the two core mock forms, but not the 8,757 library card images.

The build also writes the complete offline ZIP locally and splits it into `offline-part-*.bin` files with `offline-parts.json`. The OLIVE download link fetches those pieces and assembles the identical ZIP in the browser. `dist/.vercelignore` excludes the complete ZIP from Vercel upload; deploy from `dist` or copy the output with that exclusion, retaining the manifest and every part. Verify the downloaded ZIP against the local build before promotion.

The student-facing production site is https://wlsa-ap1.vercel.app/, managed by Victor-dwh1220. Publishing an approved release there requires access to its owning Vercel project. Repository access alone does not provide that access.

GitHub remains the shared source repository and runs build validation. Pushes and pull requests run checks only. To publish a verified GitHub Pages release, run `gh workflow run check.yml --ref main -f pages_commit=<full-main-SHA>`. The workflow publishes only if the SHA matches the selected main revision and checks pass. The static site at https://hhuangbruin-debug.github.io/wlsa-ap1/ runs the final locally and sends score updates to Olive’s write-only endpoint. Browser attempts are separate on each origin. The Pages artifact omits the Vercel function and configuration. GitHub Pages loads library card images from Olive. The original-site integration remains deferred and requires fresh approval.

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

[Henry’s GitHub Pages site](https://hhuangbruin-debug.github.io/wlsa-ap1/?lang=en#mock/final) uses release `d5cb793150883766` with a topic-neutral exam listing, bilingual candidate instructions and a scoring table. Olive remains on `c4b821a59d080139` from `34e8c61`. The Olive preview deployment is `dpl_HFxUaXFZ4SMvgay1LqGwc7cT5mBM`. The [semester final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) uses a separate browser-local record, `wlsa-physics.final.units1-5.v1`. Keep that key and the paper order stable for saved attempts. This is client-side practice with a one-sitting workflow. It does not provide authenticated exam security. The downloaded edition opens Olive for the final. Run `PRACTICE_URL=http://127.0.0.1:8817/ node tests/final-browser.js` with Chrome and playwright-core against a server serving the regular build. The previous untimed Olive deployment was `dpl_6utuMs9SotGXUBhdJNohLbiNoNro`.

The final shares the practice reader and monochrome figure compiler. The navigator shows both sections together. FRQ 2 uses a split view with the bumper context immediately before the Part D comparison. Both experiments in FRQ 3 share a continuous reading column with the graph below Part C(ii). The final’s 90-minute countdown turns red at 05:00 and displays a dismissible warning below the clock. Dismissal is saved in session storage for the current attempt. The exam submits at 00:00. FRQ review uses the same split view as practice. Use the checkboxes to award points and the number row to preview the criteria. Finishing the self-check gives any unscored parts zero. Keep earlier numeric marks when no per-criterion records exist. Existing unfinished drafts gain a deadline when resumed. Each correct MCQ earns 2 points. Each FRQ has 15 one-point scoring criteria. Paper version 5 revises all 20 MCQs for new attempts, including 13 illustrated items. Earlier sittings use the archived version 4 MCQs for display, review and scoring. Paper version 4 keeps the vertical spring launch in FRQ 3 and replaces the five-part FRQ 4 with a single question adapted from BPhO Round 1, November 2012, Section 1, Q1(b). Existing FRQ 4 responses and submissions keep their original prompt and all five score components. The two current rubric categories total 15 points. Existing responses to either earlier lab retain their own data and previously recorded scores remain available. Active timed mocks disable the site’s AI tools across tabs in the same browser. Run `PRACTICE_URL=http://127.0.0.1:8817/ node tests/mock-ai-browser.js` to check AI access, saved work and the lab. Run `PRACTICE_URL=http://127.0.0.1:8817/ node tests/final-timer-browser.js` to simulate the five-minute warning, automatic submission, completion screens and draft recovery using an isolated browser clock.

### Private score export

Olive and Henry’s GitHub Pages site post semester-final scores to Olive. Browser preflight is limited to Henry’s Pages origin, which GitHub shares across that account’s Pages projects. Use `node tests/pages-browser.js` with a local server on port 8817, or `PAGES_LIVE=1 node tests/pages-browser.js` to check the deployed Pages build with intercepted writes. Run `score-service/Export-Olive-Scores.command` locally with Node 22 or later and the Vercel CLI signed in to the project. It reads the private `wlsa-olive-final-scores` store via the Preview environment and saves a user-only CSV in Downloads. Keep student records private and outside the working tree. An empty FRQ cell means scoring is incomplete. Zero is a recorded mark. Totals are pending until all four FRQs are graded. Teacher exports contain self-reported names and browser-calculated practice marks. The site does not independently authenticate identities or grades.

Deploy the contents of dist, including the generated api directory, package.json and lockfile. Keep the private Blob credential scoped to Preview and out of client files. The POST handler accepts a random attempt ID, name, correct MCQ count, FRQ self-scores, timeout flag and revision. It records server receipt times and rejects stale changes to preserve newer marks. Previously submitted anonymous records are never uploaded. Failed transfers retry after reconnection or reopening the site where the exam was taken. To test without accessing student records, run `npm ci --ignore-scripts` and `node test.cjs` from score-service. Browser regression tests intercept score submissions.

## Prior integrated release

Olive previously served release `26d8f0b9e4b989e9`, deployment `dpl_2g69hhgMzZLc8Niaoo3EaiuZ92D1`, from source commit `f9fe462` on `codex/review-question-layout`. Review opens one question at a time in all ten chapters. Each choice question includes checking and feedback. Written tasks retain their prompts, data, solutions or official scoring links. The reader and practice pages use consistent velocity notation. The revision chapter contents align their section labels and wrapped titles in consistent columns; at tablet widths the contents appear in two wider columns above the notes. All eight mock papers retain the audited keys and updated review guides. Random exams share the same corrections by question ID. The FRQ formula editor accepts Enter for another equation line and offers an Add line control. Multiple lines remain editable after saving and reach AI review as standard LaTeX. This release includes Chapter 1 Concept Review answer checks and explanations, corrected WK-23 and WK-70 keys, updated scoring guides, rebuilt textbook equations, continuous SVG radicals, consecutive answer labels, the vector accent and reasoning symbol fixes, original-interface parity features and full-topic review. The ordinary `python3 build.py` pipeline includes the formula bank, MathLive editor, local font assets and revision assets in the web and offline editions. Do not use the snapshot-based `build_vercel_preview.py` pipeline for this edition.

The prior contents alignment release `a76e3830b1085e90`, deployment `dpl_D8BZ1ajHnL7t31UunaHyAa3dYtn6`, remains available for rollback. The original production site is unchanged.

Verify the actual olive alias after uploading a candidate. Explicitly promote the intended tested deployment when needed, and check for concurrent releases before replacing the shared alias.
