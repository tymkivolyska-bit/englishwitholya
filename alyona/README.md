# Alyona's English (B1/B2)

Published with GitHub Pages: https://tymkivolyska-bit.github.io/englishwitholya/alyona/

- `index.html`: Alyona's main page. Sections: Homework, Flashcards by topic (with her progress), Errors from our lessons (with a "Test myself" mode and Listen buttons), What to focus on, Timetable & Zoom, Additional materials.
- Content comes from the Google Sheet **"Alyona – English hub (B1/B2)"**: https://docs.google.com/spreadsheets/d/1f6GQaFDXwfi6hnsccZ9r-I8jV4xLSGebWluVxOzdovY/edit
  - Tabs: Overview (Miro, Zoom link, next lesson, goal), Timetable, Homework, Errors, Focus, Materials, Flashcards, Progress.
  - Header row is row 4 on every tab; keep the column names as they are.
  - The page reads the sheet live only while the sheet is shared as "Anyone with the link: Viewer". Otherwise it shows `data.json` (a copy of the sheet made on 27 Nov 2026), so update that file too if the sheet is private.
- `problem.html`: the "What seems to be the problem?" flashcards (Lesson 3, 8 Dec 2026, customer tech problems; card ids start with t).
- `phone.html`: the "Could you say that again?" flashcards (Lesson 2, 3 Dec 2026, phone calls and clarifying; card ids start with c).
- `meeting.html`: the "Following a team meeting" flashcards (Lesson 1, 1 Dec 2026), same design and progress storage as `cards.html` (card ids start with m). Add a new topic's decks to `DECKSETS` in `index.html` so the hub shows its progress.
- `cards.html`: the Lesson 7 flashcards (pronunciation with built-in British voice recordings in `audio/`, flashcards and quizzes, progress sent to the Zapier hook in `config.js`). Old `#join=` and `#teacher` links to `/alyona/` are forwarded here.
- Homework ticks and flashcard progress are saved in the browser on Alyona's phone.

## Listen buttons on the main page
Every Listen button plays a built-in recording (British female voice, Kokoro "bf_emma") from `audio/`, listed in `audio/hub.js`. That works on every phone and inside Telegram. When you add new errors or words to the sheet, copy them into `data.json` and run `python tools/make_hub_audio.py data.json audio` in this folder (setup notes at the top of the script). Until then, new words use Google's voice and then the phone's own voice.
