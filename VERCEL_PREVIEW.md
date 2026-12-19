# AP1 Vercel edition preview branch

This branch starts from the live build at `https://wlsa-ap1.vercel.app/`, release `3a66c114aa4e5096`, captured on 19 December 2026. The deployment's authoring repository was not accessible from this workspace, so `vercel-baseline/` is a frozen copy of its public HTML, JavaScript, CSS, unit-bank metadata and offline ZIP. The base still includes the 1,286-question unit bank and six unit-bank mock forms. `revision-notes/` holds the edition-10 textbook words and diagrams.

Run `python3 build_vercel_preview.py` to generate `dist/`. It runs the repository's normal `build.py` first, then overlays the frozen Vercel edition, adds the native AP1 notes view, and adds the notes to its offline ZIP. The notes show one continuous section at a time; the 71 “Examiner Tips and Tricks” passages appear as callouts. The original textbook data remains archived; the displayed torque-work formula has the documented correction in `revision-notes/README.md`.

The live Vercel download omits the 8,757 practice-card images used by its online unit bank. The preview's `vercel.json` rewrites those card requests to the live site so the newer practice bank remains usable. A later update should replace the frozen baseline with the actual Vercel source project when it becomes available.
