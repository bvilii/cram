# Cram

Flashcards without the hassle: no account, no ads, no tracking, and it works offline.
It is one HTML page plus a manifest, a service worker and two icons, so it installs
on Android as an app ("Add to Home screen" / "Install app" in Chrome).

## Features

- **Sets:** create, edit, star cards, search, and delete.
- **Import:** paste text exported from Quizlet (a tab between term and definition, a new line
  between cards), or use commas, dashes or your own separators. You can also open a .txt or .csv file,
  or share text to Cram from another app once it is installed.
- **Flashcards:** tap to flip, swipe right if you know the card and left if not, undo,
  shuffle, read aloud, then review the cards you missed.
- **Learn:** rounds of 7 cards. Each card is first asked as multiple choice, then as a written
  answer. Missed cards come back in the same round. Progress is saved.
- **Test:** true or false, multiple choice and written questions, then a score.
- **Answer checking:** ignores case and punctuation, and accepts `a / b` alternatives and a
  missing `(note)`. A small typo or a missing accent counts as correct, and you are shown the exact answer.
- **Backup:** save all your sets to a JSON file, or restore them from one (Settings).
- Light and dark themes.

## Copying a set from Quizlet

On the Quizlet website, open the set, choose ⋯ → Export, then Copy text, and paste it into Import.

## Hosting

Installing the app and using it offline need HTTPS, so host the folder on any static host,
such as GitHub Pages or Netlify. Opening `index.html` straight from disk works for a quick try,
but it can't be installed that way.

After changing the files, bump `CACHE` in `sw.js` so phones pick up the new version.
