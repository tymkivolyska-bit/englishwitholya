# Flint B1 test revision (update meetings)

Published with GitHub Pages: https://tymkivolyska-bit.github.io/englishwitholya/flint-b1/

An interactive revision page for the B1+ Business English group, built from the lessons on the Miro board since 3 November (Update Meeting, Update Meeting 2, follow-up phrases, When projects go wrong). The teacher's lesson plan is in the Claude Doc "Test revision: updates, follow-ups and problem reports".

## Tasks
1 lead-in · 2 test run (15 questions) · 3 sort the phrases · 4A dialogue gaps · 4B prepositions · 5A fix the chunk · 5B what would you say? · 6 say it diplomatically · 7 right or wrong? · 8 role-play plan · 9 let's fix it (real mistakes) · 10 self-assessment and test tips.
Tasks 2, 3, 4A, 4B, 5A and 7 are checked automatically (71 points). The others show a model answer.

## Files
- `index.html`: the page and the app.
- `data.js`: every task, question, key and model answer. Keep item ids the same once students have started. After editing, bump `?v=` on the `data.js` line in `index.html`.
- `config.js`: `SHEET_URL`, the Apps Script web app link of the Google Sheet.
- `apps-script.gs`: the receiver for the sheet, with setup steps at the top.

## Saving
- Answers are saved in the student's browser as they type (localStorage key `flint-b1-revision-v1`), so closing the page loses nothing.
- **Send to my teacher** sends the student's name, scores and every answer to the Google Sheet **"Flint B1 – Test revision answers"**: https://docs.google.com/spreadsheets/d/1SzNfCWKuYLCB6s9QLZ_xhQjCc-CeGghq3eCafXNiEC4/edit
  - **Scores**: one row per send (score per task and total).
  - **Answers**: one row per answer, with Correct? and the key or model answer.
- While `SHEET_URL` is empty, sends are queued on the student's device and go to the sheet the next time they open the page after the link is added. **Copy my answers** copies everything as text to paste in Miro or a message.
