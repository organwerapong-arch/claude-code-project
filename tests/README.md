# Tests

Start a local server in the repository root, then run any of these (Playwright with Chromium is needed):

    python3 -m http.server 8765

    node tests/keys.js              # every phrase exists in Thai, Lao and English
    node tests/sweep.js 360         # every page, role and language at one width (360, 400, 700, 1280)
    node tests/sweep.js odd         # midnight, year end and other awkward dates
    node tests/t_forms.js davoni    # fill in and send every check (davoni or namkhan)
    node tests/t_sop.js             # SOP review from start to finish, and the tools
    node tests/t_edge.js            # day change, damaged or full storage, no internet
    node tests/t_frame.js           # saving files and AI answers inside Claude

`keys.js` always lists `chatS` as missing. That is the start of `chatS1` to `chatS3`, not a real gap.
