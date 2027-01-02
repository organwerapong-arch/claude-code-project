# Tests

Start a local server in the repository root, then run any of these (Playwright with Chromium is needed):

    python3 -m http.server 8765

    node tests/keys.js              # every phrase exists in Thai, Lao and English
    node tests/sweep.js 360         # every page, role and language at one width (360, 400, 700, 1280)
    node tests/sweep.js odd         # midnight, year end and other awkward dates
    node tests/t_forms.js davoni    # fill in and send every check (davoni or namkhan)
    node tests/t_sop.js             # SOP review from start to finish, and the tools
    node tests/t_docs.js            # the hotel documents: texts, search, paper, who sees what
    node tests/t_edge.js            # day change, damaged or full storage, no internet
    node tests/t_hr.js              # shifts, leave, overtime and pay, worked out by hand and compared
    node tests/t_people.js 1        # the people pages with sample data (parts 1 to 4; 4 is who may do what)
    node tests/sweep_people.js 360  # layout of every people page and dialog (360, 400, 700, 1280)
    node tests/t_fin.js 1           # accounting: 1 the rules, 2 the accountant's day, 3 the owner, the reports, who sees what
    node tests/sweep_fin.js 360     # layout of every accounting page and dialog (360, 400, 700, 1280)
    node tests/t_frame.js           # saving files and AI answers inside Claude

For the Google Apps Script version no local server is needed. Build it first; both tests use the stand-in for Google's
services in `gas.js`, so they do not prove that the real service behaves the same way.

    node apps-script/build.js
    node tests/t_server.js          # codes, rights, merging, pictures, archive
    node tests/t_hrserver.js        # who may see and change people's records, staff codes, clock device
    node tests/t_finserver.js       # accounting on the Google side: its own tab, rights, two payments of one bill
    node tests/t_gspeople.js        # owner, HR, manager, own phone and house clock at once
    node tests/t_gsfin.js           # accountant, owner, manager and head of department at once; a save whose answer is lost
    node tests/t_phone.js           # the install page (app/) on each kind of phone, and the app inside it
    node tests/t_short.js           # the short version for phones
    GS=Short.gs node tests/t_gs.js  # GS=Short.gs runs t_server or t_gs on the short version
    node tests/t_install.js         # the installer, with a stand-in for Google's clasp tool
    node tests/t_gs.js              # several devices at once, lost connection, signatures

`keys.js` always lists `chatS` as missing. That is the start of `chatS1` to `chatS3`, not a real gap.
