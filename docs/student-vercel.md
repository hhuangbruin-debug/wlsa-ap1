# Student site on Vercel

The production student site is https://wlsa-ap1.vercel.app/. The original browser storage keys are unchanged. The Mock exam tab offers WLSA AP Physics 1 Final Exam Tailored Practice. The regular mock forms, unit bank and private scoring service stay out of this build. The exam runs online. Students can resume in the same browser, view results, download their MCQ report and confirm a reset. Scores and responses stay in that browser. The offline edition links to the online final. Web Analytics runs only on the student production origin.

An unpublished candidate can also include the separate teacher dashboard at `/teacher/` by setting `AP1_TEACHER_API_URL` to a configured HTTPS backend origin. Only students who explicitly opt in share their submitted work. With this variable unset, the student build retains the existing local-only behavior and does not include the dashboard. See [teacher dashboard setup](../teacher-dashboard/README.md); this candidate has not been released to the production domain.

## Build and test

Use the revision-notes and Formal Style Revision Notes directories and ensure Pandoc is on the path. Run these commands from the project root.

```sh
npm ci --prefix edition --ignore-scripts
AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1 python3 build.py
python3 -m http.server 8746 --bind 127.0.0.1 --directory dist
```

With Chrome and playwright-core available, run in another terminal.

```sh
export PRACTICE_URL=http://127.0.0.1:8746/
AP1_STUDENT_FINAL=1 node tests/final-browser.js
node tests/final-timer-browser.js
node tests/final-report-browser.js
node tests/reading-position.js
```

The report test uses synthetic student details and blocks network delivery. It checks both languages, both paper versions, a manual submission, time expiry, PDF contents, reset confirmation and the unavailability of regular mocks. To test the textbook offline, set PRACTICE_OFFLINE to the extracted HTML path when running tests/reading-position.js.

To close both exams, build with only AP1_STUDENT_SITE=1 and use MOCK_BASE=http://127.0.0.1:8746/ node tests/mock-closed.js. The ordinary upstream build without either flag includes the full bank. Keep these outputs separate.

## Restore

Deployment archives and recovery instructions are in the local .tools/backups folder. Verify the SHA-256 before extracting a package into an empty directory. Run bash build.sh in the extraction to reconstruct the site and check every published file. For a restore, use a clean extraction linked to wl-guys/wlsa-ap1. The score service on Olive, GitHub Pages and the analytics dashboard are separate projects.
