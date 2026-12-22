# Luna's English

Interactive English lessons for Luna, published with GitHub Pages at `/luna/`.
Design: cream paper clipped to a pink striped wall (from a Pinterest picture), drawn in CSS/SVG.

- `index.html`: the page. Lesson list, then each lesson with new words (with a Listen button), a "Remember" grammar card and tasks with a Check button.
- `lessons.js`: all lessons and tasks (after editing it, change the `?v=` number on the `lessons.js` script line in `index.html` so phones load the new version). Edit this file to add or change lessons. The comment at the top explains every field and task type (`choose`, `fill`, `match`, `order`), pictures (`img`), intros and free answers (`"*"`).
- `img/`: pictures for the lessons (cut-out WebP stickers).
- Progress (answers and stars) is saved in the browser on Luna's device (localStorage key `luna-english-v1`). "start again" at the bottom clears it.

Lessons:
1. "There is a panda on the bus!" is built from the ESL Level 2 Lesson 4 worksheet (adjectives tall/short/big/small/cute/scary, panda, wolf, bus, giraffe) plus there is / there are / there isn't / there aren't practice.
2. "What's in the kitchen?" from the Lesson 5 worksheet and slides (kitchen words, singular/plural, Is there…? Are there…?). Starts with the "What is on your plate today?" warm-up (`type:"plate"`: tap food to put it on the plate; the page writes the there is / there are sentence).

   Also has reading (`type:"cvc"`: tap each letter to hear its sound, "Sound it out" blends them, then she picks the picture), writing (missing vowel, build the word from letters with `letters:true` on an `order` task, write the word) and speaking (`type:"speak"`: she says her own sentence; the browser's speech recognition checks it has the words in `need`, or she taps "I said it").

3. "Snowy CVC words" from the Winter CVC Words Activity Booklet (pictures cropped from it into `img/w/`). Task types added: `spy` (read a word, tap it in the picture; `box` is [left, top, right, bottom] in % of the picture), `join` (pick one letter per column), `colour` (pick a colour from the key, tap matching words on the scarf). In `cvc` words, write digraphs with dashes (`s-o-ck`), and options can be picture paths.

4. "Warm winter clothes" from the Winter Vocabulary slides (A1-A2): snow things and warm clothes, What is this? / What are these?, is wearing. Pictures in `img/wv/`. In a `spy` task, `box` can also be a list of boxes when the thing is in several places.

5. "Decorate the Christmas tree" (60 minutes) from the Christmas CVC Word Mat and bauble Flash Cards: tree warm-up (`type:"tree"`: pick the word for each picture bauble and it goes on the tree), first sound with bauble letters, build the word (`order` with `letters`, `baubles`, `sayWord`), the CVC story "Pip and the Big Red Box" with questions. Each task has `min` (minutes, shown as a badge). Audio is on words only, not on sentences or the story. Pictures in `img/xmas/`.

6. "This or That? Winter talk" (60 minutes, speaking) from the This or That Winter Edition slides: `type:"tot"` (pick one of two pictures, then say why; mic or "I said it"), `type:"name3"` (Name 3 game with a 30-second timer; `ok` lists the accepted words), and review of What / Who / What colour / Where is it? Pictures in `img/tot/`.

7. "What are you doing?" (60 minutes) from ESL Level 2 Lesson 8: action verbs (cook, read, write, play, run, swim, hike, ride, drive), -ing spelling, he / she / they + is / are + -ing, Name 3 warm-up and speaking. Pictures in `img/act/`.
8. "Busy day! What is she doing?" (60 minutes) from the ESL Level 2 Lesson 8 worksheet: This or That warm-up, word match, CVC action words (run, sit, hop, dig, hug, nap, cut) with double-letter -ing, am / is / are, unjumble, fill-in, a short CVC story with questions, speaking. Reuses `img/act/`.
9. "Let's revise! Beach, park and me" (60 minutes): revision of lessons 1 to 8 (Name 3, picture match), I spy in a beach and a park picture, there is / are, -ing, What / Who / What colour / Where, CVC reading, writing, describing the pictures and a short interview about herself. Pictures in `img/rev/`. Ends with homework flashcards (task type `cards`: picture, flip to see the word, Listen, 🎤 Say it).
10. "What's Nico doing? This, that, these, those" (60 minutes): present continuous revision (unjumble like the Wordwall one) and the ESL Present Continuous worksheet, then ESL Level 2 Lesson 9: transport words, this / that / these / those, extra speaking (sentences, a pointing dialogue, talk about transport) and homework transport flashcards. Pictures in `img/pc/` and `img/tr/`.
11. "What is this? Transport review" (60 minutes): short interview, transport revision (Name 3, What is this?), CVC transport words and the story "Sam, Pam and Max", then the ESL Level 2 Lesson 9 worksheet (match, near or far, this / that / these / those, unjumble, build your own sentences out loud).

A lesson can show a YouTube cartoon before its tasks: `video: { id: "RbKPdwBOPF8", title, ua }` (id or full link).

Pictures in tasks: `img` can be one path or a list (shows them side by side); `no:true` draws a red "no" sign over the picture.

## Voice (girl's voice on every device)
Everything the page says is pre-recorded in `audio/` (female voice "af_heart" from the free Kokoro TTS), so it sounds the same on every phone. `audio/index.js` maps each phrase to its mp3.
After adding or changing lessons, record the new phrases: `node tools/phrases.js > phrases.json`, then `python tools/make_audio.py phrases.json audio` (see the top of that file), and bump the `?v=` on the `audio/index.js` script line. Anything not recorded falls back to the device's own voice.
