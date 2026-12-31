# Airworthy

Run a small airplane rental business and get ready for the oral part of the Private Pilot Airplane (single-engine land) checkride.
It is a study aid. Your instructor, your POH and the current regulations always win.

## Put it online for free (GitHub Pages)

1. Open this repository on github.com. It must be **Public** for free hosting.
2. Tap **Settings**, then **Pages** in the side menu.
3. Under **Branch**, choose **main** and **/ (root)**, then tap **Save**.
4. Wait a minute or two and refresh. Your web address appears at the top of that page.

## Install it on your Android phone

1. Open that web address in **Chrome**.
2. Tap the three-dot menu, then **Add to Home screen** or **Install app**.
3. Open it once from the new icon while you still have signal. After that it works offline.

Keep using the same web address. Your saved progress belongs to it.

## Edit the questions

Everything is in `questions.js`, with instructions at the top.
On github.com, open the file, tap the pencil, make the change, then tap **Commit changes**.
Open the app with signal and wait a few seconds on the first screen. It updates itself.

## Files

| File | What it is |
| --- | --- |
| `questions.js` | Every fact, airplane part, event, price, answer and source |
| `sources.js` | The official FAA wording shown by the round i button (made by a script, do not edit) |
| `pics.js` | Chart symbols, drawn to match the FAA Chart Users' Guide |
| `app.js` | The game |
| `style.css` | The look |
| `sw.js` | Offline support |
| `tests/play.js` | Automatic play-through (needs Node and Playwright) |
