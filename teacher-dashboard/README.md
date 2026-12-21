# Teacher review dashboard

This is an **unpublished prototype** for the semester-final practice. The dashboard is a static site in `public/`; `api/` is a separate Vercel project. The student site retains its own origin and storage keys. The existing Olive site and its score endpoint are not changed.

Students may choose to share their submitted MCQ choices, typed FRQ responses, attached images and self-scored results. No answers are sent before submission. Existing attempts never upload automatically: a student can opt in from the submitted review screen. Work remains in the original browser as well. The dashboard polls every ten seconds; an offline student device must reconnect before its work can arrive. If a student never chose to share, the dashboard cannot reconstruct that student's written answers.

The existing private score store can optionally be shown read-only. Its older records contain scores only; the dashboard labels them accordingly. Shared response data goes to a separate private Blob store. Student names and scores are self-reported by the browser; a sharing code and a dashboard do not authenticate the student or prevent impersonation.

## Deployment inputs still needed

The user requested `https://wlsa-ap1.vercel.app/` and the candidate places the dashboard at `/teacher/` without replacing the student site. Henry's sign-in method is not yet chosen, and the current Vercel account cannot access that production project. The prototype implements **Google sign-in provisionally**; do not deploy it as ready for students until Henry agrees to that sign-in and the project owner configures and verifies it. Google identity is verified on the backend; no shared teacher password or student record is embedded in the static site.

If Henry chooses Google sign-in, setup requires:

1. A separate HTTPS backend project, created from `teacher-dashboard/`, and its own **private** Vercel Blob store. Configure `BLOB_READ_WRITE_TOKEN` as a server-side secret. Configure `GOOGLE_CLIENT_ID` for a Google web OAuth client, plus either `TEACHER_GOOGLE_SUB` (preferred stable Google account ID) or `TEACHER_GOOGLE_EMAIL` (an exact Gmail or Google Workspace address). An unconfigured backend rejects reads and writes. The OAuth client must allow the dashboard's actual browser origin.
2. Set a private `STUDENT_SHARE_CODE` of at least 12 characters on the backend and give it to the class through an appropriate channel. New submissions require this code; later updates also require that attempt's independent secret stored in the student's browser. A class code is not a substitute for student authentication or platform-level rate limiting. Set up rate limiting before collecting real student work.
3. Optionally set `LEGACY_SCORE_BLOB_TOKEN` to the current private score-store credential so the teacher can see older score-only records. This backend only reads the legacy store. Do not put either Blob token, the share code, or student records into GitHub or browser code.
4. Build the production student site and its `/teacher/` dashboard with `AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1 AP1_TEACHER_API_URL=https://<backend-origin> python3 build.py`. The build copies the public dashboard to `dist/teacher/` and writes only the public backend origin to its config. `https://wlsa-ap1.vercel.app/teacher/` shares the student site's browser origin. A separate true subdomain requires a domain Henry controls and DNS configuration; if used, set `TEACHER_DASHBOARD_ORIGIN` to its exact HTTPS origin. Add the actual dashboard origin to the Google OAuth client.
5. Publish only after the backend and teacher login have been tested, the owner's project access is available, and the latest shared code and production features have been reviewed. Without `AP1_TEACHER_API_URL`, sharing controls and `/teacher/` are absent. Verify the final deploy with synthetic records, teacher account authorization, both languages, attachments and retries. Avoid making a real student's attempt a test record.

Agree on access, retention and deletion of student work before collecting it. Private Blob data persists until deleted; this prototype does not yet provide a retention or deletion interface. The current implementation limits each typed FRQ to 100,000 characters and 50 attachments per submission; very large images are reduced for upload while the local original is retained. A failed transfer remains pending and retries while the page is open or after the same browser reopens it.

## Local verification

```sh
npm ci --prefix teacher-dashboard --ignore-scripts
node teacher-dashboard/test.cjs
AP1_TEACHER_API_URL=https://teacher-api.invalid python3 build.py
python3 -m http.server 19723 --bind 127.0.0.1 --directory dist
# In a second terminal:
python3 -m http.server 19724 --bind 127.0.0.1 --directory teacher-dashboard/public
# With playwright-core on NODE_PATH and Chrome installed:
node tests/teacher-sharing-browser.js
node tests/teacher-dashboard-browser.js
node tests/teacher-e2e-browser.js
```

The browser tests intercept the fake API or use a disposable in-memory backend, and must not be pointed at actual student records. The Google sign-in test uses a stub, not a real account or OAuth client. Regular website build, CJS, JavaScript and offline ZIP checks still apply.
