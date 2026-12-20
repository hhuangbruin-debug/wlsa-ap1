# Edition 10 textbook notes

This directory is a frozen copy of the reading content from the Physics Kinematics Textbook site, edition 10, source commit `370b68da` (site version 50). `book-data.js` contains the original chapter titles, page titles, text, equations, captions, and diagram markup. The adjacent `revision-figures/` and `assets/` directories contain the referenced images, font files, and KaTeX stylesheet.

`python3 build.py` turns the chapter data into `dist/revision-notes/data.js`, updates relative asset paths, regenerates the equations from their embedded LaTeX with the same KaTeX package as the editor, and copies the required files into the website and offline ZIP. The AP1 `#revision` view joins all source pages in a section into one continuous reading view and highlights examiner advice. It removes the source site's demos and upload controls while retaining its reading content and diagrams.

The archived source has one known error on chapter 6, page 5: the work equation says `W=rΔθ` although the nearby definition identifies torque as `τ`. The AP1 view displays `W=τΔθ` for that equation; the archived `book-data.js` stays unchanged.

The source project is at `/Users/kennethyao/Documents/ChatGPT/Innovation Center/physics-kinematics-textbook/.sites-checkout` in the authoring workspace. To update this copy, compare the source edition and its assets first, then run the build and `node tests/revision.cjs` to check page text and image references.

For browser regression checks, serve `dist` locally and run `node tests/revision-browser.js` with Playwright Core and Chrome available. `PRACTICE_URL` selects the server, `PRACTICE_OFFLINE` selects the extracted offline HTML, and optional `REVISION_PRIOR_DIST` supplies a previous FRQ build for a same-origin upgrade check. The browser test uses disposable profiles, not students' browser data.
