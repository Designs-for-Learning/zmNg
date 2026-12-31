# Changelog

## [Unreleased]

## zmNg-1.2.38 (2026-12-31)

**Fixed:**

- **No change for users:** this release only updates tools used to build
  and test the app and removes a library the app never used. The app
  itself is the same as zmNg-1.2.37 apart from its version number.
- **Security (unused library):** the **socket library**
  (socket.io-client) is removed. No part of the app used it, and it was
  the only thing that brought in xmlhttprequest-ssl 2.1.2, which could
  pass sign-in details to another site after a redirect
  (CVE-2026-162206).
- **Security (developer tools):** the **script runner** (tsx) used by the
  test tools moves from 4.21.0 and 4.23.1 to 4.23.18, fixing
  CVE-2026-160213, where another user on the same computer could plant
  code in its temporary folder.
- **Security (developer tools):** the **file-matching libraries** (glob,
  minimatch and their helpers) used by the build and test tools move to
  15.0.20 and 11.0.31, fixing GHSA-c239-qjhw-c3qg and
  GHSA-j45f-28x4-x885. They only see file patterns from this project.
- **Security (unused component):** the **gRPC library** (grpc-js) that
  comes with Firebase moves from 1.13.6 to 1.13.7, fixing
  CVE-2026-101915. The flaw affects gRPC servers only, and the app does
  not contain this library.
- **Known issue:** domutils (3.2.2), css-select (7.0.0 and 5.2.2) and the
  CSS build tools' napi component remain as noted in zmNg-1.2.35; none
  has a release that can be used yet.

## zmNg-1.2.37 (2026-12-29)

**Fixed:**

- **No change for users:** this release only updates a tool used to build
  and test the app. It is not part of the installed app.
- **Security (developer tools):** the **proxy connection library**
  (https-proxy-agent) used by the test tools moves from 7.0.6 to 7.0.7.
  When a secure connection went through a web proxy, the older version
  could accept certain replies from the proxy as if they came from the
  real site, without a certificate check. The new version stops with an
  error instead. It only matters to a developer whose computer is set up
  to use a proxy.
- **Known issue:** domutils (3.2.2), css-select (7.0.0) and the CSS build
  tools' napi component remain as noted in zmNg-1.2.35.

## zmNg-1.2.36 (2026-12-28)

**Fixed:**

- **No change for users:** this release only updates tools used to build
  and test the app. None of them is part of the installed app.
- **Security (developer tools):** the **settings-passing library**
  (serialize-javascript) used by the test runner moves from 7.1.4 to
  7.1.7, fixing GHSA-pvwm-frj8-54gg, GHSA-37mx-v3p9-3rvr,
  GHSA-52rr-x8hm-qr74, GHSA-fr8f-rcx7-gghp, GHSA-qrq7-fmqm-q3p5,
  GHSA-qw9h-vcf8-hv3p, GHSA-3hpc-f82v-ffgc and GHSA-vjpf-h2p4-v7m5. The
  test runner only passes its own settings through it.
- **Security (developer tools):** the **zip library** (zip.js) used by
  the test tools' browser driver downloaders moves from 2.28.2 to 2.30.0,
  fixing GHSA-4fwg-p7fx-7p2p, where a small crafted zip file could expand
  to a very large size.
- **Security (developer tools):** the **cookie library** (tough-cookie)
  used by the simulated browser in the unit tests moves from 6.0.0 to
  6.1.1, which has security fixes for cookie name checks and for very
  large cookie stores.
- **Security (developer tools):** the **archive library** (tar) used by
  the Capacitor command line moves from 8.2.2 to 8.2.3, which refuses
  overlong owner names in an archive. The tool only unpacks templates
  that ship with Capacitor.
- **Known issue:** domutils (3.2.2), css-select (7.0.0) and the CSS build
  tools' napi component remain as noted in zmNg-1.2.35.

## zmNg-1.2.35 (2026-12-27)

**Fixed:**

- **Security (app):** the **translation library** (i18next) moves from
  27.2.16 to 27.2.17, fixing advisory GHSA-w4q2-6pcp-m7vr, where a very
  long value could freeze the app if a translation inserted it in a
  special unescaped form. No translation in the app uses that form, so
  earlier versions were not exposed; no change for users.
- **Security (developer tools):** the **file-matching libraries** (glob,
  minimatch and their helpers) used by the build and test tools move to
  15.0.14 and 11.0.26, fixing GHSA-69rp-mmxg-f33g, GHSA-p9q2-3w37-w9wr,
  GHSA-5prq-qm3m-j776 and GHSA-w4g8-mp59-hhc3. They only see file
  patterns from this project.
- **Security (developer tools):** the **archive library** (tar) used by
  the Capacitor command line moves from 8.1.9 to 8.2.2, fixing
  GHSA-q375-c72j-q2hj and GHSA-h4px-73qx-fmc4. Both affect Windows only,
  and the tool only unpacks templates that ship with Capacitor.
- **Security (developer tools):** the **settings-merge library**
  (deepmerge-ts) used by the test tools moves from 8.0.3 to 9.0.0,
  fixing GHSA-p5px-fvmx-hxch, and the **zip library** (zip.js) used by
  their browser driver downloaders moves from 2.28.1 to 2.28.2, fixing
  GHSA-x67q-r8fh-whpp. Neither is part of the installed app.
- **Known issue:** the test tools' copy of domutils (3.2.2) and the CSS
  build tools' napi component remain as noted in zmNg-1.2.26, and
  css-select (7.0.0, under the app-icon generator) now has two open
  advisories, CVE-2026-156578 and CVE-2026-160132, with no fixed
  release. None of them is part of the installed app.

## zmNg-1.2.34 (2026-12-24)

**Fixed:**

- **Security (desktop app):** the **list-storage library** (smallvec)
  inside the desktop app moves from 1.16.6 to 1.16.7, fixing
  CVE-2026-158950. The flaw is in an optional feature that the desktop
  app does not switch on, so earlier versions were not exposed; no
  change for users.
- **Security (developer tools):** the **text-comparison library**
  (diff) used by the test tools and the app-icon generator moves from
  5.2.2, 8.0.3 and 8.0.4 to 10.0.1, fixing CVE-2026-147505, where a
  patch file with thousands of sections could crash the process. The
  tools only compare text and do not apply patch files, and the
  library is not part of the installed app. This closes the diff
  known issue carried since zmNg-1.2.24.
- **Security (developer tools):** the **zip library** (zip.js) used by
  the test tools' browser driver downloaders moves from 2.15.0 to
  2.28.1, fixing advisory GHSA-gc4v-h846-9f36. The advisory is about
  writing zip files, and the downloaders only read them. This closes
  the zip.js known issue in zmNg-1.2.33.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio) and the CSS build tools' napi component
  remain as noted in zmNg-1.2.26, and css-select (7.0.0, under the
  app-icon generator) has an open advisory, CVE-2026-156578, with no
  fixed release. None of them is part of the installed app.

## zmNg-1.2.33 (2026-12-23)

**Fixed:**

- **Security (release tools):** the **HTTP libraries** (protocol-http1
  and protocol-http2) used by the script that drafts the release notes
  move from 0.37.0 to 0.42.0 and from 0.24.0 to 0.29.3, fixing
  advisories GHSA-79g5-28vp-5jx7 (request smuggling) and
  GHSA-wqfj-w7w8-c4x5 (memory exhaustion). The script only makes
  requests to GitHub from a developer's machine, and the libraries are
  not part of the installed app; no change for users.
- **Known issue:** the test tools' copies of domutils (3.2.2, under
  WebdriverIO's cheerio) and zip.js (2.15.0, under the browser driver
  downloaders) have open advisories. For domutils, no release of the
  tools accepts the fix. The zip.js fix came out on 2026-12-23 and
  follows in a later release; the advisory is about writing zip files,
  and the downloaders only read them. diff and the CSS build tools'
  napi component remain as noted in zmNg-1.2.26.

## zmNg-1.2.32 (2026-12-20)

**Fixed:**

- **Security:** the **translation library** (i18next) that shows the
  app in English, German, Spanish, French and Chinese moves from
  27.2.13 to 27.2.16, fixing advisory GHSA-5xg9-f724-hv46. The app's
  translations do not use the feature the advisory describes; no
  change for users.
- **Security (developer tools):** the **WebSocket library** (ws) used
  by the mock notification server and the test tools moves from
  8.23.2 to 8.23.4, fixing advisories GHSA-25qv-j4h4-x525 and
  GHSA-8862-65x6-997w, where a crafted message could stall the
  process. It is not part of the installed app.
- **Security (developer tools):** the **object-merging library**
  (deepmerge-ts) used by the WebdriverIO test tools moves from 8.0.2
  to 8.0.3, fixing advisory GHSA-5gm6-v9gj-3pwc. It only merges the
  test tools' own settings and is not part of the installed app.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio), diff and the CSS build tools' napi
  component remain as noted in zmNg-1.2.26; none of the tools
  involved has released a version that accepts the fixes.

## zmNg-1.2.31 (2026-12-18)

**Fixed:**

- **Security (developer tools):** the **file-matching library**
  (minimatch) used by the linter, the test tools and the Capacitor
  command-line tool moves to 11.0.15, and its pattern engine
  (@isaacs/nonrecursive-glob-match) to 1.1.4, fixing advisories
  GHSA-x3pc-7mcg-p4r2 and GHSA-5r2g-5pfx-4x5m, where a crafted
  pattern could use a lot of memory or time. These tools only match
  the project's own file patterns on a developer's machine and are
  not part of the installed app; no change for users.
- **Security (documentation site):** the **documentation build** now
  uses docutils 0.23.1 or newer, fixing CVE-2026-144965, where an
  image in a page could embed a local file from the build machine.
  This needs Sphinx 9.2, so building the documentation now needs
  Python 3.13 or newer. This affects only how the online guide is
  built.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio), diff and the CSS build tools' napi
  component remain as noted in zmNg-1.2.26; none of the tools
  involved has released a version that accepts the fixes.

## zmNg-1.2.30 (2026-12-16)

**Fixed:**

- **Security (developer tools):** the **version-checking library**
  (semver) used by the build tools and the Capacitor command-line
  tool moves to 6.3.2 and 7.8.6, fixing advisory GHSA-rfgr-cjwv-66j6
  (CVE-2026-137201), where a very long version range could stall the
  tool. It only reads the project's own package information on a
  developer's machine and is not part of the installed app; no change
  for users.
- **Security (developer tools):** the **archive library** (tar) used
  by the Capacitor command-line tool moves from 8.1.7 to 8.1.9,
  fixing advisory GHSA-4fq2-59rh-c7cw. It runs only on a developer's
  machine and is not part of the installed app.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio), diff, docutils and the CSS build tools'
  napi component remain as noted in zmNg-1.2.26; none of the tools
  involved has released a version that accepts the fixes.

## zmNg-1.2.29 (2026-12-15)

**Fixed:**

- **Security:** the **translation library** (i18next) that shows the
  app in English, German, Spanish, French and Chinese moves from
  27.2.10 to 27.2.13, fixing advisory GHSA-8wxj-2q28-5gvw. The app
  does not use the feature the advisory describes; no change for
  users.
- **Security (developer tools):** the **file-matching library** (glob)
  used by the test and packaging tools moves from 14.0.9 to 15.0.5,
  fixing advisory GHSA-ph72-6qx5-m2gq. These tools run only on a
  developer's machine and are not part of the installed app.
- **Security (documentation site):** the **documentation build** now
  requires urllib3 2.8.1, fixing four advisories (CVE-2026-141412 to
  CVE-2026-141415). This affects only how the online guide is built.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio), diff, docutils and the CSS build tools'
  napi component remain as noted in zmNg-1.2.26; none of the tools
  involved has released a version that accepts the fixes.

## zmNg-1.2.28 (2026-12-12)

**Fixed:**

- **Security (developer tools):** the **icon and splash-screen
  generator** used during development now reads web pages with
  node-html-parser 9.0.20 instead of 5.4.2. The old release used a
  version of the domutils library with published advisories
  (GHSA-42h4-gpjh-8xhf, GHSA-67qx-9g9r-35qr and three others); the
  new one uses the fixed domutils 4.1.2. The generator runs only on
  a developer's machine and is not part of the installed app; no
  change for users.
- **Known issue:** the test tools' copy of domutils (3.2.2, under
  WebdriverIO's cheerio), diff, docutils and the CSS build tools'
  napi component remain as noted in zmNg-1.2.26; none of the tools
  involved has released a version that accepts the fixes.

## zmNg-1.2.27 (2026-12-11)

**Fixed:**

- **Security (build tools):** **Rollup**, which bundles the app's
  code during the build, moves from 4.62.2 to 4.70.2. Its native
  component was built with a version of the napi library that has
  published advisories (GHSA-7qh9-r57w-m46c, GHSA-hwjc-hcp6-3fhx and
  earlier napi-rs advisories). Rollup only processes the project's
  own source files on the build machine and is not part of the
  installed app; no change for users.

## zmNg-1.2.26 (2026-12-11)

**Fixed:**

- **Security (build tooling):** the **Gradle** build tool used to
  compile the Android app moves from 8.14.8 to 8.14.9, fixing two
  advisories (GHSA-586q-8676-p43g, GHSA-882j-w269-vr32). Older
  releases let a published build plugin run its own code during the
  build, and could fetch build libraries from a repository they were
  meant to be excluded from. They concern build machines only;
  nothing in the installed app changes.
- **Known issue:** diff, domutils, docutils and the CSS build tools'
  napi component remain as noted in zmNg-1.2.24 and zmNg-1.2.25;
  none of the tools involved has released a version that accepts
  the fixes.

## zmNg-1.2.25 (2026-12-10)

**Fixed:**

- **Security (desktop app):** libraries that the desktop app's
  framework uses to handle web addresses and text are updated: the
  Unicode text libraries move to 2.4.0 (zerovec 0.11.9,
  GHSA-7fx9-626j-vqph, GHSA-3jjw-63vg-v3hh), smallvec from 1.15.1 to
  1.16.6 (GHSA-826h-qf7w-83mw), block-buffer from 0.12.1 to 0.12.2
  (GHSA-5pq6-3fh2-3h7f) and bumpalo from 3.20.2 to 3.20.4
  (GHSA-j7wg-xg3h-2pr6). Older releases could misread malformed
  data in rare cases. No visible change for users.
- **Security (test tools):** ws, the WebSocket library used by the
  automated tests, moves from 8.23.1 to 8.23.2 (GHSA-w7p6-25gg-jppr,
  GHSA-rx28-c24h-x234); older releases could crash or hold on to
  memory when sent malformed messages. The installed app uses the
  WebSocket support built into the device instead; no change for
  users.
- **Known issue (build tools):** the CSS tools used during the build
  (lightningcss and Tailwind's engine) contain a component with
  published advisories that no release of those tools has picked up
  yet. They only process the project's own style sheets and are not
  part of the app.
- **Known issue:** diff, domutils and docutils remain as noted in
  zmNg-1.2.24.

## zmNg-1.2.24 (2026-12-10)

**Fixed:**

- **Security (desktop app):** serde_json, the JSON library the
  desktop app's framework uses to pass messages between the window
  and the app, moves from 1.0.149 to 1.0.157 (RUSTSEC-2026-0649,
  RUSTSEC-2026-0650, RUSTSEC-2026-0659). Older releases could crash
  on deeply nested JSON or accept unchecked raw JSON. No visible
  change for users.
- **Security (build and test tools):** plist, which reads the iOS
  project's settings files, moves from 5.1.0 to 5.1.3
  (CVE-2026-148718); node-tar, which unpacks the Capacitor
  command-line tool's project templates, from 8.1.3 to 8.1.7
  (GHSA-qxp6-2fh7-hvwj, GHSA-q6pp-gp3x-fc7h, GHSA-5vw7-xqq4-x9hg,
  GHSA-2h56-6pjq-xv8m); js-yaml, used by the code checker and test
  runner, from 4.3.2 to 4.3.3 (GHSA-2xrw-5p2q-h55j); and glob and
  minimatch, which match file names, from 14.0.7 and 11.0.10 to
  14.0.9 and 11.0.12 (GHSA-hp5p-9wvv-f553, GHSA-c2rc-mfgr-7g6v,
  GHSA-2mvf-44v5-7m6v, GHSA-49wm-jrhm-7jr8). These run only on the
  build machine and are not part of the installed app; no change for
  users.
- **Known issue (test tools):** diff 5.2.2, 8.0.3 and 8.0.4 remain
  (CVE-2026-147505); no fixed release has been published yet. It is
  used only by the test and build tools, which do not apply patches
  from outside the project.
- **Known issue:** domutils 2.8.0 and 3.2.2 (test tools) and
  docutils 0.22.4 (documentation tools) remain, as noted in
  zmNg-1.2.23; the tools that depend on them have not released
  versions that accept the fixes.

## zmNg-1.2.23 (2026-12-06)

**Fixed:**

- **Security (test and build tools):** undici, the HTTP client the
  automated device tests use, moves from 6.29.1 and 7.30.2 to 6.29.2
  and 7.30.5 (GHSA-5p8q-mfqp-v63m, GHSA-fgj4-8x8v-fqhm,
  GHSA-h5rf-4xrf-76mc, GHSA-8gc2-q8ww-ghwg and nine related
  advisories). flatted, used by the code checker's cache, moves from
  3.5.1 to 3.6.1 (GHSA-w3xw-5r53-33f3), and node-tar, which unpacks
  the Capacitor command-line tool's project templates, from 8.1.2 to
  8.1.3 (GHSA-9pfw-68pj-348w). These run only on the build machine
  and are not part of the installed app; no change for users.
- **Known issue (documentation tools):** docutils stays at 0.22.4 in
  the documentation build (CVE-2026-144965, fixed in 0.23.1). The
  documentation theme does not accept docutils 0.23 yet. The
  documentation is built only from this project's own files and is
  not part of the app.
- **Known issue (test tools):** domutils 2.8.0 and 3.2.2 remain, as
  noted in zmNg-1.2.22; no newer release of the HTML tools used by
  the device tests accepts the fixed 4.x release yet.

## zmNg-1.2.22 (2026-12-04)

**Fixed:**

- **Security (build and test tools):** dom-serializer moves from
  1.4.1 and 2.0.0 to 3.2.0 (GHSA-q2fm-67v7-6h8w, GHSA-w993-rw2g-cjqj)
  and node-tar from 8.1.0 to 8.1.2 (GHSA-hjrx-998g-jwmr). dom-serializer
  turns parsed HTML back into text for the automated device tests and
  the icon generator; node-tar unpacks the Capacitor command-line
  tool's own project templates. These run only on the build machine
  and are not part of the installed app; no change for users.
- **Known issue (test tools):** domutils 2.8.0 and 3.2.2 stay in the
  build and test tools for now (GHSA-42h4-gpjh-8xhf,
  GHSA-67qx-9g9r-35qr and four related advisories). The fixed 4.x
  release drops functions that the HTML tools used by the device tests
  still need, and no newer release of those tools accepts it yet. They
  only read pages from the app itself and are not part of the
  installed app.

## zmNg-1.2.21 (2026-12-02)

**Fixed:**

- **Security (Android app):** Guava, a Google library the Android
  app's video player pulls in, moves from 33.7.2 to 33.8.0
  (CVE-2026-118042, rated low). Older releases could be slowed down
  when crafted data is loaded into two of its collection types.
- **Security (Firebase library):** protobufjs moves from 7.6.5 to
  7.6.6 (CVE-2026-137194, CVE-2026-137193); older releases could
  crash or misread malformed messages. It is installed with the
  Firebase library but only used by Firebase's Node.js database code,
  which the app does not use; push notifications are unaffected.
- **Security (build tools):** the tools used to build and check the
  app are updated: brace-expansion 1.1.22 and 2.1.8
  (GHSA-6jwq-xf8q-xcwh) and faraday-http-cache 2.8.0 for the
  release-notes tool (GHSA-p8jg-8p9f-pgmr, GHSA-c33f-42f2-gwcc).
  These run only on the build machine and are not part of the
  installed app; no change for users.

## zmNg-1.2.20 (2026-12-02)

**Fixed:**

- **Security (charts and timeline):** two libraries that ship inside
  the app are updated. es-toolkit, used by the dashboard Timeline
  widget's chart, moves from 1.42.0 to 1.53.2; older releases let
  crafted input change built-in object behaviour (GHSA-9qjg-mfqr-5gqq,
  GHSA-mc5p-3gj7-h877 and two related advisories). xss, which the
  Timeline screen uses to clean event text, moves from 1.0.15 to
  1.0.17 (GHSA-f256-xhmq-qx5v); the Timeline uses the default
  settings, which the advisory does not affect. The chart and the
  Timeline work as before.
- **Security (build tools):** the tools used to build the Android
  and iOS apps are updated: node-tar 8.1.0, which the Capacitor
  command-line tool uses to unpack its own project templates
  (CVE-2026-140118 to CVE-2026-140252 and five later advisories),
  websocket-driver 0.8.3 (three advisories), css-what 8.1.0
  (CVE-2026-141401), addressable 2.10.0 for the release-notes tool
  (CVE-2026-141524 to CVE-2026-141539), and several test and lint
  tools. These run only on the build machine and are not part of the
  installed app; no change for users.

## zmNg-1.2.19 (2026-12-01)

**Changed:**

- **Code clean-up, nothing new to see:** the app's automated code
  checks had been failing for several releases, which made real
  problems harder to spot. The code is tidied so the checks pass
  again. Nothing should look or work differently. The clean-up touched
  how a few screens keep themselves up to date (dashboard widgets,
  the monitor settings dialog, the kiosk PIN pad, the Timeline Reset
  button, the Events list and its Load More button, playback speed
  on event video, and theme switching), so if any of those behaves
  differently from 1.2.18, please report it.

## zmNg-1.2.18 (2026-12-01)

**Fixed:**

- **Security (Linux desktop app):** the framework behind the Windows,
  macOS and Linux app moves from Tauri 2.12.7 to 2.13.0, with its file
  and save-dialog plugins updated to match. On Linux this replaces an
  older copy of the GLib system library bindings that could crash when
  reading one kind of text list (RUSTSEC-2024-0429). The app never
  used that code, so exposure was low; the update keeps security scans
  clean. Downloads and the save dialog work as before.

## zmNg-1.2.17 (2026-12-01)

**Fixed:**

- **Security (page navigation):** React Router, the library that moves
  between the app's screens, moves from 7.18.2 to 7.18.7
  (CVE-2026-139998, CVE-2026-139994 to -139997, CVE-2026-139999).
  Older releases could be slowed down by a very long, crafted address.
  The other advisories in this batch apply to server-rendered sites,
  which the app is not. Navigation works as before.
- **Security (live connections):** the WebSocket libraries used for
  connections to your server are updated: ws moves from 8.21 to
  8.23.1 (CVE-2026-140009) and websocket-driver from 0.8.0 to 0.8.2
  (CVE-2026-140000, -140001, -140002). Older releases could be made
  to use unbounded memory by a misbehaving server. The app's web,
  Android, iOS and desktop builds use the WebView's own WebSocket, so
  exposure was low; the update keeps security scans clean.
- **Security (build tools):** the tools used to build the app are
  updated: Vite 7.3.8 (CVE-2026-140097), cross-spawn 7.1.2
  (CVE-2026-137199, -137197, -137198), glob 14.0.7 and minimatch
  11.0.10 (CVE-2026-140006, -140007, -140008). These run only on the
  build machine and are not part of the installed app; no change for
  users.

## zmNg-1.2.16 (2026-11-28)

**Fixed:**

- **Security (Android and iOS apps):** Capacitor, the framework behind
  the mobile apps, moves from 7.6.9 to 7.6.11 (GHSA-jjx3-p5hf-mvvc,
  High; GHSA-2wpp-cw6c-mj9q). In older releases, web content shown
  inside the app could use internal addresses to run script with the
  app's permissions, read files the app can read, or crash the Android
  app. The app only shows its own screens and media from your
  ZoneMinder server, so exposure was low; the update closes it.
- **Security (translations):** i18next, the library that shows the app
  in English, German, Spanish, French and Chinese, moves from 25.7.2
  to 27.2.10 (CVE-2026-63402, GHSA-q76c-gcvw-89x9,
  GHSA-5jr9-983r-c8x4). Older releases could be crashed or slowed
  down by crafted translation data, language codes or text. The app
  ships its translations built in and does not merge outside
  translation data, so exposure was low; the update keeps security
  scans clean. Translations and language switching work as before.

## zmNg-1.2.15 (2026-11-23)

**Fixed:**

- **Desktop app (Tauri update):** the framework behind the Windows,
  macOS and Linux app moves from Tauri 2.12.2 to 2.12.7, with its
  file, HTTP, dialog and log plugins updated to match. Connections to
  a server no longer fail when it sends a response header containing
  non-English characters, such as a download file name. Saving a
  download now also checks folder shortcuts (symbolic links) before
  writing, so a file can no longer land outside the folders the app
  is allowed to use. On Windows, the MSI installer no longer brings
  back a desktop shortcut you deleted each time the app updates.

## zmNg-1.2.14 (2026-11-23)

**Fixed:**

- **Security (WebSocket libraries):** websocket-driver moves from
  0.7.5 to 0.8.0 and websocket-extensions from 0.1.4 to 0.2.0
  (CVE-2026-134813, High). Older releases unpacked a compressed
  WebSocket message in full before checking its size, so a crafted
  message could use large amounts of memory. They come in with the
  Firebase SDK's Node.js database client, which the Android, iOS,
  desktop and web apps do not load, so released builds were not
  exposed; the update keeps security scans clean.
- **Security (desktop app):** cookie, the cookie library the desktop
  app uses for server connections, moves from 0.18.1 to 0.18.3
  (RUSTSEC-2026-0594). Older releases could reuse the random value
  that protects encrypted cookies in processes that fork. The app
  does not use encrypted cookies, so it was not exposed; the update
  keeps security scans clean.

## zmNg-1.2.13 (2026-11-22)

**Fixed:**

- **Security (desktop app):** url, the web address parser the desktop
  app uses for its windows and server connections, moves from 2.5.8
  to 2.5.9 (RUSTSEC-2026-0592). Older releases could crash when asked
  for the origin of a crafted address made of thousands of nested
  `blob:` prefixes. Android, iOS and the web version are not affected.

## zmNg-1.2.12 (2026-11-21)

**Fixed:**

- **Security (Android app):** Guava, a utility library bundled into
  the Android app by its video player, moves from 33.3.1 to 33.7.2
  (CVE-2026-102554, High). Older releases could be made to use
  gigabytes of memory when reading a crafted Java data stream. The
  app does not read such streams, so released builds were not
  exposed; the update keeps security scans clean.
- **Security (build tooling):** the Gradle build tool used to compile
  the Android app moves from 8.11.1 to 8.14.8, fixing seven Gradle
  advisories (GHSA-3cfg-jpcr-gfp3, GHSA-gqrr-4j89-5267,
  GHSA-pcp8-98xm-c6pr, GHSA-35pj-rg5r-8rpv, GHSA-7f7r-77ff-fr6f,
  GHSA-4mf6-7pm2-6wm8, GHSA-99wf-vhq9-wm2x). They concern build
  machines, such as other local users interfering with a running
  build. Nothing in the installed app changes.

## zmNg-1.2.11 (2026-11-20)

**Fixed:**

- **Security (test tooling):** parse5, the HTML parser under the unit
  test browser environment and the device test runner, moves from
  7.3.0 and 8.0.0 to 8.1.1 (CVE-2026-133245, High). Older releases
  could be crashed by two specific characters in a page. Developer
  machines only; the packaged app never included it.

## zmNg-1.2.10 (2026-11-16)

**Fixed:**

- **Security (desktop app dependencies):** quinn-udp, a network
  library listed under the desktop app's HTTP client, moves from
  0.5.14 to 0.5.16 (RUSTSEC-2026-0538). Older releases could get stuck
  using CPU after receiving a truncated network packet. The desktop app
  does not turn on the feature that uses this library, so released
  builds were not exposed; the update keeps security scans clean.

## zmNg-1.2.9 (2026-11-13)

**Fixed:**

- **Security (release tooling):** Active Support, a library the
  changelog generator loads when a release is cut, moves from 8.1.4
  to 8.1.4.1 (CVE-2026-126080, High). Older releases could be stalled
  by a crafted name passed to one of its lookup helpers. Release
  machines only; the packaged app never included it.

- **Security (release tooling):** Addressable, the URL parser under
  the same changelog generator, moves from 2.9.0 to 2.9.2
  (CVE-2026-126354 and related, Medium). Release machines only; the
  packaged app never included it.

- **Security (lint tooling):** minimatch, the glob matcher the
  TypeScript lint parser uses, moves from 9.0.9 to 11.0.8
  (CVE-2026-118764, Medium). Older releases could be made to use
  excessive CPU and memory by a crafted glob pattern. Developer
  machines only; the packaged app never included it.

## zmNg-1.2.8 (2026-11-08)

**Fixed:**

- **Security (test tooling):** undici, the HTTP client WebdriverIO's
  page parser uses in the device end-to-end tests, moves from 7.30.1
  to 7.30.2 (CVE-2026-116592, High). Older releases could store a
  response from an untrusted redirect hop under the trusted site's
  cache entry when redirect following and a shared cache were both
  enabled. Developer machines only; the packaged app never included
  it.

- **Security (build tooling):** plist, the property-list reader the
  Capacitor command line and iOS project tools use to read the app's
  own Info.plist, moves from 3.1.0 to 5.1.0 (CVE-2026-124078, High).
  Older releases could be sent into endless recursion by a tiny
  crafted binary plist, crashing the build tool. Developer machines
  only; the packaged app never included it.

## zmNg-1.2.7 (2026-10-31)

**Fixed:**

- **Security (build tooling):** open, the helper the Capacitor command
  line and the bundle-size report use to launch a browser or IDE,
  moves from 8.4.2 to 11.0.4 (CVE-2026-119025, High). On Windows and
  WSL, older releases passed URLs to PowerShell without escaping, so a
  crafted URL could run commands as the developer. Developer machines
  only; the packaged app never included it.

- **Security (build and test tooling):** glob, the file matcher used
  by the Capacitor command line's cleanup step, the Mocha runner and
  WebdriverIO's test discovery, moves from 9.3.5 / 10.5.0 / 13.0.0 to
  14.0.3 (CVE-2026-118773, Medium). Older releases kept walking
  directories after a cancellation signal fired, so a caller relying
  on a timeout to bound a search could be kept busy longer than
  intended. Developer machines only; the packaged app never included
  it.

## zmNg-1.2.6 (2026-10-24)

**Fixed:**

- **Security (development proxy):** body-parser moves to 2.4.0
  (CVE-2026-111181, High). The proxy developers run beside the dev
  server could be crashed by one malformed compressed request.
  Developer machines only; the packaged app never included it.

- **Security (test tooling):** serialize-javascript, used by the
  Mocha runner behind the device end-to-end tests, moves from 7.1.0
  to 7.1.4 (CVE-2026-115897, Low). Older releases could leave a
  `</script` unescaped at the end of a serialized function, letting
  crafted function source inject markup into a page. Developer
  machines only; the packaged app never included it.

- **Security (desktop app):** tokio, the async runtime Tauri uses
  inside the desktop app, moves from 1.50.0 to 1.54.1
  (RUSTSEC-2026-0386, informational). Its `AsyncFd` constructors let
  safe code register a file descriptor it did not own, which could
  lead to a use-after-free if that descriptor was closed and reused.
  The app does not call `AsyncFd` itself; this keeps the bundled
  runtime on a patched release.

## zmNg-1.2.5 (2026-10-21)

**Fixed:**

- **Security (documentation build):** the certifi floor in the
  documentation requirements moves from 2024.7.4 to 2026.10.19
  (GHSA-6q48-6c7w-9gw2, Critical). Older certifi bundles trust the
  emSign ECC Root CA - G3, and eight eMudhra intermediate certificates
  under it have compromised private keys, so an attacker on the
  network path could present a valid-looking certificate for any
  hostname. 2026.10.19 drops that root and keeps the emSign roots that
  are not affected. Only the Sphinx build uses this file; the apps do
  not ship certifi.

- **Security (desktop app):** the TLS stack inside the desktop app's
  HTTP client moves to rustls-webpki 0.103.16 (from 0.103.15) and
  webpki-roots 1.0.10 (from 1.0.6), the Rust side of the same emSign
  event (RUSTSEC-2026-0382 and RUSTSEC-2026-0381). webpki-roots no
  longer bundles the emSign ECC Root CA - G3, and rustls-webpki
  rejects any certificate path through the distrusted eMudhra
  intermediates even when a trust store still allows the root.
  RUSTSEC-2026-0383 covers webpki-root-certs, which the app does not
  use.

- **Security (test tooling):** vitest, the unit test runner, moves
  from 4.1.11 to 4.1.12 together with its coverage plugin
  (CVE-2026-112950 and CVE-2026-112949, both Medium). Both sit in the
  module mocker's dev-server handler: on Windows a backslash in a
  redirect mock's URL could escape the project root and read a file
  beside it, and a manual mock registration could inject JavaScript
  into the module served to the developer's browser. Both need a
  Vitest server that a hostile client can reach; the test script runs
  `vitest run`, which listens on no port, and none of this ships in
  the apps.

## zmNg-1.2.4 (2026-10-19)

**Fixed:**

- **Security (app):** axios, an HTTP library the app no longer used,
  is removed together with the twelve packages only it pulled in.
  Among them was follow-redirects 1.16.0 (CVE-2026-111755, High: a
  declared sensitive header whose name contains ^ or | could be
  forwarded to a cross-origin redirect target). The shipped apps use
  the browser's own HTTP stack, so follow-redirects never ran in
  them; it was only in the dependency tree.

## zmNg-1.2.3 (2026-10-19)

**Fixed:**

- **Security (desktop app):** rustls, the TLS library inside the
  desktop app's HTTP client, moves from 0.23.45 to 0.23.46
  (GHSA-w44r-93j7-qv28, GHSA-h2v8-394m-p7vv, GHSA-vp88-798v-h67f and
  GHSA-c8m5-c952-6cm4). The one that reaches zmNg: an attacker on the
  network who answers one connection attempt could make later
  connections to that server fall back to a classical key exchange.
  The other three need features the app does not enable (certificate
  compression, Encrypted Client Hello, session debug logging).

- **Security (app):** zod, the library that checks the shape of
  ZoneMinder API responses, moves from 4.1.13 to 4.6.7
  (CVE-2023-54404, High). Schemas with an array size limit now reject
  an oversized response before parsing its elements. zmNg's schemas
  set no such limits and only parse replies from the server you
  configured, so this is a precaution rather than a fix for an
  exposure.

- **Security (test tooling):** two libraries used only by the
  WebdriverIO device test runner move to patched releases. undici
  goes from 6.28.1 to 6.29.1 and 7.30.0 to 7.30.1 (CVE-2026-87018,
  CVE-2026-109869, CVE-2026-109383 and CVE-2026-109829, all High: a
  hostile HTTPS endpoint could crash a test run). modern-tar goes
  from 0.7.7 and 0.8.5 to 0.8.6 (CVE-2026-109380, High: a crafted
  browser-driver archive could exhaust memory); reaching it needs
  geckodriver 7.0.0, now pinned through an override. None of this
  code ships in the apps.

## zmNg-1.2.2 (2026-10-11)

**Changed:**

- **Build, test and Pages workflows run on current GitHub Actions**:
  checkout, setup-node, setup-java, upload-artifact, the Pages actions,
  Codecov and the release uploader move to their Node 24 releases, which
  clears the "Node.js 20 is deprecated" warning on every CI run.

**Fixed:**

- **Security (documentation build):** the documentation requirements
  now set minimum versions for the packages Sphinx pulls in (urllib3,
  requests, certifi, idna, jinja2, pygments, babel and markdown-it-py).
  The old file only named Sphinx and its plugins, so an environment
  that was never upgraded could still satisfy it with releases carrying
  published advisories, from CVE-2018-20060 (Critical) to
  CVE-2026-97689 (High). A fresh install already resolved past all of
  them. Building the documentation now needs Python 3.10 or newer.
- **Release builds fire again on tag push**: the build workflows still
  listened for upstream's `zmNinjaNG-*` tags, so no release since the
  fork moved to `zmNg-*` naming got platform installers attached (the
  last CI build ran 2025-12-31). They now trigger on `zmNg-*`, and the
  release-notes workflow leaves a hand-written release body alone
  instead of overwriting it with generated notes.

## zmNg-1.2.1 (2026-10-09)

**Fixed:**

- **Security (build tooling):** three libraries used only when icons,
  splash screens and release notes are generated move to patched
  releases: handlebars 4.7.9 to 4.7.10 (CVE-2026-106444, -106445 and
  -106446, two of them Critical: a crafted template could run code),
  sharp 0.35.4 to 0.35.5 (CVE-2026-96889, High, in the bundled SVG
  library) and source-map-js 1.2.1 to 1.2.2 (CVE-2026-93749, High, a
  crafted source map could hang the build). None of this code ships
  in the apps.
- **Security (build tooling):** Vite, the development server and
  bundler, moves from 7.3.6 to 7.3.7 (GHSA-rq7h-c2jc-7f22 and
  GHSA-9jrq-w75r-8gcw). While the development server runs, a page
  could read files outside the project when their path matched a
  system path. It does not affect the built apps.
- **Security (desktop app):** the Tauri HTTP plugin moves from 2.5.7
  to 2.8.1 and the file system plugin from 2.5.2 to 2.6.0. The HTTP
  plugin's URL matcher now uses a maintained library, which removes
  five unmaintained text-handling crates and an old random number
  crate with an open advisory (GHSA-cq8v-f236-94qc, Low) from the
  desktop build. The HTTP plugin also frees each request's memory as
  soon as it completes instead of when the window closes.

## zmNg-1.2.0 (2026-10-05)

**Changed:**

- **Styling engine:** the app is now built with Tailwind CSS 4 in
  place of version 3. Screens are meant to look and work as before.
  Version 4 needs a recent browser engine: iOS 16.4, Android System
  WebView or Chrome 111, Firefox 128. On older engines, tinted
  backgrounds show as solid colors.
- **Minimum versions:** the iOS app now requires iOS 16.4 (was 16.0)
  and the Android app Android 7.0 (was 6.0), the oldest versions the
  new styling engine supports. Devices on older versions keep the
  release they have.

**Fixed:**

- **Security (build tooling):** braces, a pattern-matching library
  used by build and test tools, is no longer installed. It has an
  open advisory with no patched release (CVE-2026-93687, High): a
  crafted pattern can crash the tool that reads it. Four things
  pulled it in: Tailwind CSS 3, an unused build plugin, the proxy
  library behind the development server and the device test runner's
  file watcher. None of this code ships in the apps.

## zmNg-1.1.12 (2026-10-05)

**Fixed:**

- **Security (desktop app):** the desktop app now lets its page
  open the **save dialog** only, not every dialog type. This works
  around CVE-2026-95627 (High), which has no patched Tauri release
  yet: a script injected into the app's page could show a folder
  picker and, after one click, read and write everything under the
  chosen folder until the app closed. Saving snapshots and videos
  uses the save dialog and works as before.
- **Security (release tooling):** five Ruby libraries behind the
  script that generates the changelog at release time move to
  patched releases: activesupport 8.1.2 to 8.1.4, addressable 2.8.8
  to 2.9.0, concurrent-ruby 1.3.6 to 1.3.8, faraday 2.14.0 to
  2.14.4 and json 2.18.0 to 2.21.2. This clears 12 advisories (4
  High, 4 Moderate, 4 Low). None of this code ships in the apps.

## zmNg-1.1.11 (2026-10-03)

**Fixed:**

- **Security (Android and iOS apps):** Capacitor, the native runtime
  under the mobile apps, moves from 7.4.4 to 7.6.9 to fix
  CVE-2026-103922 (GHSA-rvm3-566m-v7fv, CVSS 9.3). A tapped link
  could make the app load content from another site as if it were
  one of the app's own pages, with access to the app's stored data
  and native features. The fix is in the native code, so it reaches
  devices with the next Android and iOS builds.
- **Security:** moment, installed alongside the timeline library,
  moves from 2.30.1 to 2.31.0 to fix CVE-2026-17495
  (GHSA-4p3w-j4w9-5jqw, Moderate), a path traversal when loading
  locale files. It affects server-side use only; the app runs moment
  in the browser and never loads locales from disk, so it was not
  reachable here. The update clears the advisory.
- **Security (desktop app):** the HTTP and TLS libraries built into
  the desktop app move to patched releases: rustls 0.23.37 to
  0.23.45, rustls-webpki 0.103.10 to 0.103.15 and h2 0.4.13 to
  0.4.19. They fix CVE-2026-93599 (High), CVE-2026-93600 and
  CVE-2026-93601 (both Low), GHSA-2mjx-qc3c-rqvc and
  GHSA-q83h-524g-xf6h, which cover certificate checks, TLS handshake
  handling and memory use when a server sends crafted HTTP/2 frames.
  The High one needs certificate revocation lists, which the app
  does not load. Other Rust crates (anyhow, quick-xml, quinn-proto,
  rand, serde_with) also move to releases that clear open
  advisories.
- **Security (desktop app):** the Tauri file system plugin moves
  from 2.4.5 to 2.5.2 to fix GHSA-9g54-6x48-9vpw (Low). A rule meant
  to keep the app's page out of the WebView's own data folder did
  not apply once an app allowed access to its local data folder.
  The desktop app only writes to Downloads, Documents, Desktop,
  Pictures and Movies, so it was not exposed.

## zmNg-1.1.10 (2026-09-29)

**Fixed:**

- **Security:** axios moves from 1.18.1 to 1.20.0, which fixes seven
  advisories rated High (CVE-2026-101898, -101901, -101903, -101905,
  -101906, -101907, -101909) and four rated Medium (CVE-2026-101900,
  -101902, -101904, -101908). They cover HTTP/2 and proxy handling,
  redirects, and slow matching on crafted URLs. The app makes its
  requests through its own HTTP layer and does not load axios, so
  none were reachable here; the update clears the advisories.
- **Security:** brace-expansion, used by the lint, test and packaging
  tools, moves to 1.1.21, 2.1.7 and 5.0.12 to fix CVE-2026-102276 and
  CVE-2026-102278 (both High) and CVE-2026-102277 (Medium). Crafted
  or deeply nested brace patterns could crash the Node process. The
  package is not part of the shipped app, and the patterns it
  handles come from this project's own config files.
- **Security:** undici, pulled in by the device test tools, moves
  from 7.29.0 to 7.30.0 to fix CVE-2026-85024 (GHSA-3wwx-pv8p-q78v,
  Moderate), where a malformed compressed WebSocket frame could
  crash the Node process. It is not part of the shipped app.
  `npm audit` reports no open advisories again.
- **Security:** @grpc/grpc-js, pulled in by the Firebase SDK, moves
  from 1.9.16 to 1.13.6 to fix CVE-2026-101916 (High) and
  CVE-2026-101914 (Medium). The High one affects gRPC servers that
  accept connections without requiring a client certificate. The
  app runs no gRPC server and the package is not part of the
  shipped app, so it was not reachable here. No Firebase release
  uses a fixed version yet, so the version is set through an npm
  override.
- **Security (desktop app):** the Tauri runtime moves from 2.10.3
  to 2.12.0 to fix GHSA-w28w-mhc8-qvjv (High), where script running
  in one app window could read data meant for another window. The
  desktop app has one window that shows only its own content, so
  exposure was low. Building the desktop app from source now needs
  Rust 1.90 or newer.

## zmNg-1.1.9 (2026-09-15)

**Fixed:**

- **Security:** proxy-addr, pulled in by express for the local CORS
  proxy (`npm run proxy`), moves from 2.0.7 to 2.0.8 to fix CVE-2026-90711
  (GHSA-jqcg-44mw-7w3h). A trust subnet written in IPv4-mapped IPv6
  form with an IPv4-sized prefix trusted every IPv4 client, letting
  any client spoof its address through `X-Forwarded-For`. The proxy
  server sets no trust subnet, so the flaw was not reachable here;
  the update clears the advisory.
- **npm security updates:** clears the other open `npm audit`
  advisories (24 in the app, 8 in the workspace root): the xmldom
  parser advisories, browserslist, qs, js-yaml, deepmerge-ts,
  postcss-selector-parser, and sharp's libheif fixes. The unit test
  runner (vitest) moves from 3 to 4, and WebdriverIO moves to 9.31.9
  with its browser downloader pinned to a patched line through an npm
  override, since every release WebdriverIO accepts depends on an
  unpatched extract-zip. The coverage check that runs on each release
  is re-baselined for the new runner, which counts untested code more
  strictly.

## zmNg-1.1.8 (2026-08-10)

**Fixed:**

- npm security updates: resolves all open `npm audit` advisories
  (22 in the app, 1 in the workspace root), completing the pass
  started in 1.1.5. Includes the node-tar advisories, a react-router
  CSRF fix, and updates to esbuild, sharp, serialize-javascript,
  uuid, minimatch, brace-expansion, js-yaml, and nanoid. The e2e
  test runner (playwright-bdd) moved to v9; nested version pins that
  upstream packages have not yet updated are handled with npm
  overrides.

## zmNg-1.1.7 (2026-07-26)

**Fixed:**

- **Release checks** now pass: the test workflow that runs on each
  release failed its coverage gate (it also failed on the two prior
  releases) because coverage counted e2e test infrastructure,
  vendored code, and type declarations. Coverage now measures only
  unit-testable app code, with thresholds set from measured
  coverage.

## zmNg-1.1.6 (2026-07-26)

**Changed:**

- **Build toolchain** now uses Node.js 24 for all GitHub Actions
  builds and releases (GitHub no longer builds on older Node
  versions). No app behavior changes; local development now expects
  Node 24 or newer.

## zmNg-1.1.5 (2026-07-25)

(Tagged in the fork's own `zmNg-` namespace: upstream zmNinjaNG has
already used tags 1.1.5–1.1.8 on its diverged line.)

**Fixed:**

- npm security updates: non-breaking fixes for six advisories in app
  dependencies (axios, ws, and transitive packages); the unit test
  suite passes on the updated tree (1,092 tests). Remaining advisories
  need major upgrades (vite 8, vitest 4) and are tracked for a
  dedicated pass.

## 2026-07-04
- Add security-check.sh: pip-audit, bandit, npm audit, gitleaks
- security-check.sh now records each project's dependency inventory
  to dl-tech-digest/inventory/ so the daily digest can watch those
  packages for CVEs

## [zmNinjaNG-1.1.4](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.1.4) (2026-03-28)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.1.3...zmNinjaNG-1.1.4)

**Implemented enhancements:**

- feat: redesign monitor settings dialog with ZM 1.38+ support [\#85](https://github.com/pliablepixels/zmNinjaNG/issues/85)
- feat: cross-platform E2E test overhaul with real device testing [\#84](https://github.com/pliablepixels/zmNinjaNG/issues/84)

## [zmNinjaNG-1.1.3](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.1.3) (2026-03-22)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.1.2...zmNinjaNG-1.1.3)

**Implemented enhancements:**

- feat: native Android PiP via ExoPlayer for event video playback [\#83](https://github.com/pliablepixels/zmNinjaNG/issues/83)
- feat: add prev/next monitor buttons to MonitorDetail header [\#82](https://github.com/pliablepixels/zmNinjaNG/issues/82)
- feat: keep PiP video alive across navigation [\#81](https://github.com/pliablepixels/zmNinjaNG/issues/81)
- chore: change default theme to slate [\#80](https://github.com/pliablepixels/zmNinjaNG/issues/80)

**Fixed bugs:**

- fix: ZMS player progress bar doesn't advance during playback [\#79](https://github.com/pliablepixels/zmNinjaNG/issues/79)
- fix: video zoom controls overlap with video.js control bar [\#78](https://github.com/pliablepixels/zmNinjaNG/issues/78)
- fix: inconsistent resize options across views [\#77](https://github.com/pliablepixels/zmNinjaNG/issues/77)
- fix: sidebar menu items too close together on desktop [\#76](https://github.com/pliablepixels/zmNinjaNG/issues/76)
- fix: heading overlaps with device status bar on iPad/tablet [\#75](https://github.com/pliablepixels/zmNinjaNG/issues/75)

## [zmNinjaNG-1.1.2](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.1.2) (2026-03-21)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.1.1...zmNinjaNG-1.1.2)

## [zmNinjaNG-1.1.1](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.1.1) (2026-03-21)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.1.0...zmNinjaNG-1.1.1)

**Implemented enhancements:**

- feat: add kiosk mode \(lock/unlock\) with PIN and biometric auth [\#73](https://github.com/pliablepixels/zmNinjaNG/issues/73)

## [zmNinjaNG-1.1.0](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.1.0) (2026-03-20)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.0.9...zmNinjaNG-1.1.0)

**Implemented enhancements:**

- feat: add pin/lock icon to montage edit mode to prevent individual monitors from being moved [\#72](https://github.com/pliablepixels/zmNinjaNG/issues/72)
- feat: reorganize Settings page into 3 sections, remove relaxed display mode [\#71](https://github.com/pliablepixels/zmNinjaNG/issues/71)
- feat: add user-configurable time display format \(12h/24h\) with consistent formatting across all screens [\#70](https://github.com/pliablepixels/zmNinjaNG/issues/70)
- feat: add favorites, object detection, and tags filters to Timeline page [\#69](https://github.com/pliablepixels/zmNinjaNG/issues/69)
- feat: add option to disable video autoplay in event detail [\#68](https://github.com/pliablepixels/zmNinjaNG/issues/68)
- feat: add zoom/pan controls to monitor and event views [\#64](https://github.com/pliablepixels/zmNinjaNG/issues/64)

**Fixed bugs:**

- fix: montage missing notification bell and resolution placeholder flash [\#67](https://github.com/pliablepixels/zmNinjaNG/issues/67)
- fix: back button goes nowhere on cold start to detail views [\#66](https://github.com/pliablepixels/zmNinjaNG/issues/66)
- fix: iOS badge count and notification history sync [\#65](https://github.com/pliablepixels/zmNinjaNG/issues/65)

## [zmNinjaNG-1.0.9](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.0.9) (2026-03-17)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.0.8...zmNinjaNG-1.0.9)

**Implemented enhancements:**

- feat: reduce heading font sizes app-wide for space efficiency [\#63](https://github.com/pliablepixels/zmNinjaNG/issues/63)
- feat: montage view display enhancements [\#62](https://github.com/pliablepixels/zmNinjaNG/issues/62)

## [zmNinjaNG-1.0.8](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.0.8) (2026-03-15)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.0.7...zmNinjaNG-1.0.8)

**Implemented enhancements:**

- feat: notification bell icon at top of app with animated badge [\#61](https://github.com/pliablepixels/zmNinjaNG/issues/61)
- feat: reorderable sidebar menu items [\#60](https://github.com/pliablepixels/zmNinjaNG/issues/60)
- feat: display event Notes field \(detection info\) across all event views [\#59](https://github.com/pliablepixels/zmNinjaNG/issues/59)
- feat: add detected objects filter, tag filter, and tag display to dashboard events widget [\#58](https://github.com/pliablepixels/zmNinjaNG/issues/58)
- feat: add Only Detected Objects filter to events page [\#57](https://github.com/pliablepixels/zmNinjaNG/issues/57)
- feat: add All Tagged option to events tag filter [\#55](https://github.com/pliablepixels/zmNinjaNG/issues/55)
- feat: add pinch-to-zoom and fullscreen to monitor detail view [\#51](https://github.com/pliablepixels/zmNinjaNG/issues/51)

**Fixed bugs:**

- fix: event filters not persisting across navigation [\#56](https://github.com/pliablepixels/zmNinjaNG/issues/56)
- fix: remove broken Account/Logout from Settings [\#54](https://github.com/pliablepixels/zmNinjaNG/issues/54)
- fix: remove dead scale percentage widget from monitor detail [\#53](https://github.com/pliablepixels/zmNinjaNG/issues/53)
- fix: fullscreen monitor detail overlaps iOS status bar [\#52](https://github.com/pliablepixels/zmNinjaNG/issues/52)
- Montage full screen video controls opening between 2 windows and swapping continuously [\#50](https://github.com/pliablepixels/zmNinjaNG/issues/50)

## [zmNinjaNG-1.0.7](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.0.7) (2026-03-12)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.0.6...zmNinjaNG-1.0.7)

**Implemented enhancements:**

- feat: profile-aware notification tap with switch confirmation [\#48](https://github.com/pliablepixels/zmNinjaNG/issues/48)
- feat: send profile name during push token registration [\#47](https://github.com/pliablepixels/zmNinjaNG/issues/47)

**Fixed bugs:**

- fix: replace WebView SSL trust-all with certificate pinning \(TOFU\) [\#49](https://github.com/pliablepixels/zmNinjaNG/issues/49)

**Closed issues:**

- Could not find ZoneMinder API over HTTPS [\#45](https://github.com/pliablepixels/zmNinjaNG/issues/45)

## [zmNinjaNG-1.0.6](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.0.6) (2026-03-09)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNinjaNG-1.0.4...zmNinjaNG-1.0.6)

**Implemented enhancements:**

- feat: add user-togglable self-signed certificate support [\#46](https://github.com/pliablepixels/zmNinjaNG/issues/46)

**Fixed bugs:**

- Android App fails after being configured. [\#44](https://github.com/pliablepixels/zmNinjaNG/issues/44)

## [zmNinjaNG-1.0.4](https://github.com/pliablepixels/zmNinjaNG/tree/zmNinjaNG-1.0.4) (2026-03-08)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-1.0.3...zmNinjaNG-1.0.4)

**Refactoring:**

- chore: rename zmNg to zmNinjaNG across the project [\#43](https://github.com/pliablepixels/zmNinjaNG/issues/43)

## [zmNg-1.0.3](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-1.0.3) (2026-03-07)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-1.0.2...zmNg-1.0.3)

**Implemented enhancements:**

- feat: allow multiple monitor selection in events widget [\#42](https://github.com/pliablepixels/zmNinjaNG/issues/42)
- feat: add cream theme [\#40](https://github.com/pliablepixels/zmNinjaNG/issues/40)
- feat: add amber theme [\#39](https://github.com/pliablepixels/zmNinjaNG/issues/39)
- feat: add slate theme [\#38](https://github.com/pliablepixels/zmNinjaNG/issues/38)

**Fixed bugs:**

- fix: remove spacing between monitor feeds in dashboard montage widget [\#41](https://github.com/pliablepixels/zmNinjaNG/issues/41)

## [zmNg-1.0.2](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-1.0.2) (2026-03-07)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-1.0.1...zmNg-1.0.2)

**Fixed bugs:**

- fix: notification history and badge sync improvements [\#37](https://github.com/pliablepixels/zmNinjaNG/issues/37)

## [zmNg-1.0.1](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-1.0.1) (2026-03-07)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-1.0.0...zmNg-1.0.1)

**Fixed bugs:**

- fix: extra space at top after iOS rotation back to portrait [\#36](https://github.com/pliablepixels/zmNinjaNG/issues/36)
- fix: new dashboard widgets should default to full width [\#35](https://github.com/pliablepixels/zmNinjaNG/issues/35)
- fix: new dashboard widgets render tiny until refresh [\#34](https://github.com/pliablepixels/zmNinjaNG/issues/34)
- fix: exclude deleted monitors from all views [\#33](https://github.com/pliablepixels/zmNinjaNG/issues/33)
- fix: app badge count drifts higher than in-app notification count [\#32](https://github.com/pliablepixels/zmNinjaNG/issues/32)

## [zmNg-1.0.0](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-1.0.0) (2026-03-06)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.6...zmNg-1.0.0)

**Implemented enhancements:**

- feat: add Direct ZM notification mode alongside ES mode [\#30](https://github.com/pliablepixels/zmNinjaNG/issues/30)

**Closed issues:**

- chore: bump version to 1.0.0 and unify app identifier [\#31](https://github.com/pliablepixels/zmNinjaNG/issues/31)

## [zmNg-0.2.6](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.6) (2026-03-03)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.5...zmNg-0.2.6)

## [zmNg-0.2.5](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.5) (2026-02-24)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.4...zmNg-0.2.5)

**Fixed bugs:**

- fix: no visible way to exit fullscreen montage on Tauri/desktop [\#29](https://github.com/pliablepixels/zmNinjaNG/issues/29)
- Montage initially displays correctly in full screen mode but refresh halves videos [\#28](https://github.com/pliablepixels/zmNinjaNG/issues/28)

## [zmNg-0.2.4](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.4) (2026-02-04)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.3...zmNg-0.2.4)

**Fixed bugs:**

- zms tokens expire without refresh [\#27](https://github.com/pliablepixels/zmNinjaNG/issues/27)

## [zmNg-0.2.3](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.3) (2026-01-28)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.2...zmNg-0.2.3)

**Implemented enhancements:**

- Add event tags support [\#20](https://github.com/pliablepixels/zmNinjaNG/issues/20)

**Fixed bugs:**

- fix: event thumbnails and playback broken on Android [\#24](https://github.com/pliablepixels/zmNinjaNG/issues/24)
- fix: move filter popup buttons to top for better mobile accessibility [\#23](https://github.com/pliablepixels/zmNinjaNG/issues/23)
- fix: QR scanner button unresponsive after closing scanner on mobile [\#22](https://github.com/pliablepixels/zmNinjaNG/issues/22)
- fix: API queries firing before authentication completes [\#21](https://github.com/pliablepixels/zmNinjaNG/issues/21)

## [zmNg-0.2.2](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.2) (2026-01-23)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.1...zmNg-0.2.2)

**Implemented enhancements:**

- feat: Add QR code import for profiles [\#19](https://github.com/pliablepixels/zmNinjaNG/issues/19)
- Support ZoneMinder monitor groups for filtering [\#18](https://github.com/pliablepixels/zmNinjaNG/issues/18)

## [zmNg-0.2.1](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.1) (2026-01-22)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.2.0...zmNg-0.2.1)

**Implemented enhancements:**

- Reconfigure changelog generation to be issue-based [\#17](https://github.com/pliablepixels/zmNinjaNG/issues/17)
- Add bandwidth savings mode for reduced data usage [\#16](https://github.com/pliablepixels/zmNinjaNG/issues/16)

**Closed issues:**

- Unify HTTP stack and fix ZMS snapshot downloads [\#15](https://github.com/pliablepixels/zmNinjaNG/issues/15)

## [zmNg-0.2.0](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.2.0) (2026-01-14)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.5...zmNg-0.2.0)

**Implemented enhancements:**

- Add Go2RTC WebRTC streaming support [\#14](https://github.com/pliablepixels/zmNinjaNG/issues/14)
- Code cleanup: Remove duplication, split large files, update documentation [\#12](https://github.com/pliablepixels/zmNinjaNG/issues/12)

**Fixed bugs:**

- Fix infinite re-render loops caused by unstable Zustand selectors [\#13](https://github.com/pliablepixels/zmNinjaNG/issues/13)

**Refactoring:**

- Code simplification and refactoring [\#11](https://github.com/pliablepixels/zmNinjaNG/issues/11)

## [zmNg-0.1.5](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.5) (2026-01-08)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.4...zmNg-0.1.5)

**Closed issues:**

- connecting to local server with IP and Port [\#10](https://github.com/pliablepixels/zmNinjaNG/issues/10)

## [zmNg-0.1.4](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.4) (2026-01-04)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.3...zmNg-0.1.4)

## [zmNg-0.1.3](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.3) (2026-01-04)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.2...zmNg-0.1.3)

**Implemented enhancements:**

- Montage doesn't stream more than about 6 cameras [\#9](https://github.com/pliablepixels/zmNinjaNG/issues/9)

**Fixed bugs:**

- Mobile header/menu and safe-area scroll bug: header shifts and gets stuck after scrolling [\#8](https://github.com/pliablepixels/zmNinjaNG/issues/8)

## [zmNg-0.1.2](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.2) (2025-12-25)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.1...zmNg-0.1.2)

## [zmNg-0.1.1](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.1) (2025-12-25)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.1.0...zmNg-0.1.1)

## [zmNg-0.1.0](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.1.0) (2025-12-24)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.9...zmNg-0.1.0)

## [zmNg-0.0.9](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.9) (2025-12-24)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.8...zmNg-0.0.9)

## [zmNg-0.0.8](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.8) (2025-12-23)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.7...zmNg-0.0.8)

**Fixed bugs:**

- intial setup user auth placeholders make it not clear that they are empty [\#4](https://github.com/pliablepixels/zmNinjaNG/issues/4)

## [zmNg-0.0.7](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.7) (2025-12-22)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.6...zmNg-0.0.7)

## [zmNg-0.0.6](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.6) (2025-12-22)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.5...zmNg-0.0.6)

## [zmNg-0.0.5](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.5) (2025-12-20)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.4...zmNg-0.0.5)

## [zmNg-0.0.4](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.4) (2025-12-20)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.3...zmNg-0.0.4)

## [zmNg-0.0.3](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.3) (2025-12-19)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.2...zmNg-0.0.3)

## [zmNg-0.0.2](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.2) (2025-12-19)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/zmNg-0.0.1...zmNg-0.0.2)

## [zmNg-0.0.1](https://github.com/pliablepixels/zmNinjaNG/tree/zmNg-0.0.1) (2025-12-15)

[Full Changelog](https://github.com/pliablepixels/zmNinjaNG/compare/c54d94307f3abe693f2f7b4571c33fe2ad83939e...zmNg-0.0.1)

**Closed issues:**

- Incorrect CGI URL generation leads to double /zm/zm/ path and 404 errors [\#1](https://github.com/pliablepixels/zmNinjaNG/issues/1)



\* *This Changelog was automatically generated by [github_changelog_generator](https://github.com/github-changelog-generator/github-changelog-generator)*
