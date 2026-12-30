# Cram

Flashcards without the hassle: no account, no ads, no tracking, and it works offline.
It is one HTML page plus a manifest, a service worker and two icons, so it installs
on Android as an app ("Add to Home screen" / "Install app" in Chrome).

## Features

- **Sets:** create, edit, star cards, search, and delete.
- **Import:** paste the card list copied from a Quizlet set page (term and definition on lines
  of their own), text exported from Quizlet (a tab between term and definition), or use commas,
  dashes or your own separators. You can also open a .txt or .csv file.
- **Flashcards:** tap to flip, swipe right if you know the card and left if not, go back,
  shuffle, read aloud, then review the cards you missed or skipped. Drag the slider to go to any card,
  hold ‹ or › to run through them, or tap the counter to type a number.
  The pencil edits or deletes the card you are looking at, and the plus adds a new one.
  The magnifier lists every card of the set: drag the dots to change their order, search the terms
  (capitals and accents do not matter), and pick a card to open it.
- **Learn:** rounds of 7 cards. Each card is first asked as multiple choice, then as a written
  answer. Missed cards come back in the same round. Progress is saved.
- **Test:** true or false, multiple choice and written questions, then a score.
- **Answer checking:** ignores case and punctuation, and accepts `a / b` alternatives and a
  missing `(note)`. A small typo or a missing accent counts as correct, and you are shown the exact answer.
- **Backup:** export one set from its page, or save all of them in Settings, to a JSON file. Restore either one in Settings.
- **Built-in sets:** sets in `decks.js` are added on first start. A deleted one stays deleted; raising its `v` updates open copies and keeps stars and progress for cards whose term did not change, and every card you edited or added. Cards you deleted stay deleted, and your own order stays unless the new version sets `order` to its `v`.
- **Keyboard:** Esc goes back on every screen. Flashcards: Space flips, → know it, ← still learning,
  Backspace goes back one card, E edits the current one (Ctrl+Enter saves), N adds a card, F opens the card list, Page Up and Page Down move 10 cards, Home and End go to the ends.
- Light and dark themes.

## Copying a set from Quizlet

On the Quizlet website, open the set and scroll down to "Terms in this set". Select the list from
the first term to the last definition (click before the first term, then Shift+click after the last
definition), copy it and paste it into Import. Cram recognises the format; check that the preview
shows as many cards as the set has. If the set's ⋯ menu still offers Export → Copy text, that works too.

## Hosting

Installing the app and using it offline need HTTPS, so host the folder on any static host,
such as GitHub Pages or Netlify. Opening `index.html` straight from disk works for a quick try,
but it can't be installed that way.

After changing the files, bump `CACHE` in `sw.js` so phones pick up the new version.
