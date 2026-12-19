NEXAVANTH - An Infinite Digital Universe
=======================================

Every positive integer ID is a unique, deterministic person with a biography,
portrait, cover photograph and an endless stream of posts. Static site: vanilla
HTML/CSS/JS, no build step, no backend, no external libraries.

FILES (all in the project root)
  index.html   page shell
  style.css    styling
  script.js    generator, router, virtualised feed, painters, audio engine
  data.js      word pools used by the generator
  README.txt   this file

RUN LOCALLY
  Open index.html in Chrome, or serve the folder:  python -m http.server 8000

DEPLOY TO GITHUB PAGES
  1. Create a new public repository on GitHub.
  2. Upload index.html, style.css, script.js, data.js and README.txt to the
     repository root (drag and drop in the web UI works).
  3. Settings > Pages > Build and deployment > Source: "Deploy from a branch",
     Branch: main, folder: / (root). Save.
  4. Wait a minute; the site appears at https://<user>.github.io/<repo>/
  All paths are relative, so no configuration is needed.

HOW IT WORKS
  Identity: ID -> BigInt FNV-1a hash -> mulberry32 PRNG. IDs are only ever handled
  as BigInt/strings (never Number/parseInt). Names come from a bijective permutation
  of (first x middle initial x last), so every ID in the first ~5 million maps to a
  distinct full name; beyond that a base-36 lineage tag is appended. Usernames always
  end in the ID in base 36, so they are unique for every ID. Valid IDs: 1 to 300
  digits, no leading zeros, exact match only. Nothing depends on Math.random or the
  clock for identity (a fixed reference date is used), so refreshes never change a person.
  Photos: portraits, covers and photographs are painted on <canvas> from each
  profile's/post's seed (no image files, no SVG, nothing to break).
  Audio: sounds are synthesised live with the Web Audio API (cinematic pads, music,
  nature, voice-style recordings). Visualisations read a real AnalyserNode.
  Video: posts use real <video> elements pointing at public sample clips (MDN and
  W3Schools). Posters are painted locally; if the clip cannot be reached (offline),
  a message is shown instead of pretending it plays. Videos never autoplay.
  Feed: batches of 300 lightweight slots appended via IntersectionObserver (plus a
  scroll-based fallback). Each slot's profile/post is resolved only when it approaches
  the viewport; filtered explorers do not eagerly generate content for all 300 slots.
  Slots outside a 1600px window are emptied and re-created on demand, so media DOM
  and canvas memory stay small. Only compact keys are kept per resolved slot.
  Routes: #/home #/profiles #/discover #/trending #/media #/photos #/videos #/audio
  #/random #/search #/p/<id>[/photo|video|audio]

NOTES
  Likes toggle locally for the session only; there is no server to store them.
  The Share button copies the profile link (or opens the system share sheet).
  Profile IDs and post content stay identical on every device and refresh.

SEARCH AND PROFILE HISTORY
  The search bar accepts exact numeric profile IDs or text keywords. Text search
  checks a deterministic discovery sample against names, usernames, locations,
  occupations, interests, hobbies, biographies and recent generated post text.
  Each profile's Profile History combines identity milestones with dated entries
  generated from that same profile's posts. This is a static-site discovery index,
  not a global server-side search across every mathematically possible ID.
