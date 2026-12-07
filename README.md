# Read the Picture

A five-minute classroom reading game. Choose Basic, Intermediate, Advanced or Poetry. Each level has 50 different artworks and matching rounds (200 total). Every opening shuffles the pictures you have not shown yet. Progress is kept on the same browser for each level and mode, so a new class does not see the previous class’s pictures again before that deck has run through. The shared recent-picture list also delays repeats across modes when alternatives exist. Switching levels keeps your place in the current tab. **Play again** starts a newly shuffled cycle. An unrevealed Guess picture does not count as shown. Private browsing, clearing site data, a different device, and the standalone and hub sites each have separate histories. Let the class call out A, B or C and explain the visual clue, then click their choice or press A, B or C. A wrong guess gets a red × and stays readable while the class tries again. A correct guess shows the clue; **Reveal answer** does the same if you want to skip the guessing. **Next picture** proceeds; **Hide answer** resets guesses on the same picture. Use **Full screen** on desktop, or the browser's full-screen control. Arrow Right advances after a reveal.

## Guess Mode
Select **Guess Mode** next to the level picker. Read the single description while the artwork is hidden, and have the class describe what they imagine. **Reveal picture** lets everyone compare their ideas with the painting. Use **Difficulty** in the bottom controls. Basic has 220 straightforward scenes with direct descriptions. Intermediate has 24 paintings with clues based on actions and relationships. Advanced has 24 paintings with clues about mood, situation and context rather than a list of visible objects. Each difficulty shuffles separately and keeps its place when you switch.

## Country Mode
Choose **Country Mode** and show the class a real photograph. Ask which country it shows and what detail supports their guess. There are three choices. As in Match, wrong guesses are crossed out and the teacher can reveal the answer at any time. The reveal names the place and explains a visible clue. **Photo credit** links to the original and reuse license. The 400-photo deck covers 11 countries, with 20 additional photos each from Nepal, Myanmar, Sri Lanka, Vietnam, and Bangladesh. It shuffles on opening, with no repeat before the end of a run.

## Run
Open index.html from the extracted folder, or use the single-file offline edition. Hosted on an HTTPS origin, the app has no accounts, tracking, ads or server. The first online visit downloads the full collection in the background so it can be played offline after the download completes. On iPhone, use Safari's Add to Home Screen if you want an app icon.

## GitHub Pages
Publish the root of the main branch with GitHub Pages. All files are static and paths are relative to the repository. The public-domain source of each painting is recorded in art-catalog.json and accessible via **Art credit** after the reveal; the match descriptions and poems are original to this game. The Homer reproduction was brightened for classroom projection.


## Teaching from a laptop / projector

The wide layout places Match controls in a single bar below the picture and
choices. Full screen is optional. All three modes fit the whole artwork inside
a bounded frame. The picture stays in place during reveal; in Match and Country
the correct answer and one clue replace the distractors. A/B/C and Right Arrow
still work. Wrong choices keep their text contrast and get a visible ×.

The **⋯** teacher menu includes a remembered **Wider answers** setting,
**Enlarge picture**, **Skip this picture** and, after reveal, reset and credits.
The verified child-and-tiger round also has **Show checked detail** after reveal.
There is no automatic crop, and no card is removed by default. Classroom check:
from the back row, verify the key clue on the smallest screen you teach on. If
it is too small, use checked detail if available or skip it. Fitting the image
mathematically cannot certify real-world clue legibility.

Before publishing, run the Chromium release check (see the repository's tests).
It plays every deck at four laptop/projector viewport sizes and one phone size,
checks image decoding and inside-frame boundaries, and exercises the tiger
round's keyboard, reveal, checked detail and reset. Run with TEST_OFFLINE=1 to
also verify the cached app after network disconnection.

Run the release checks locally with Node.js:

`node tests/read-the-picture-shuffle.cjs` for shuffle behavior. For browser layout checks, run `npm install --no-save --no-package-lock playwright`, `npx playwright install chromium`, then `TEST_OFFLINE=1 node tests/read-the-picture-projector.cjs`.
