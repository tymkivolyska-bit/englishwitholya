// Advent calendar A2-B1: settings and the 24 daily tasks.
//
// Item types:
//   choice: { type:"choice", q:"...", options:["right", "wrong", ...], answer:0 }  (answer = index of the right option; leave answer out for an unmarked opinion question)
//   gap:    { type:"gap", q:"Text with ___ gap.", answer:["word", "other accepted word"] }
//   match:  { type:"match", q:"Instruction", pairs:[["left","right"], ...] }
//   order:  { type:"order", q:"Instruction", answer:"The sentence in the right order" }
//   wordsearch: { type:"wordsearch", q:"...", grid:["ROW1", ...], words:["WORD", ...] }
//   write:  { type:"write", q:"Open question" }   (free answer, saved but not marked)
//   heading: { type:"heading", text:"Task 1. ...", sub:"optional note", bank:["optional", "word bank"], deco:"optional picture" }
// A day may have "bonus": ["img/..."] — extra stickers given when the day is passed (shown under the sticker book).
//   reading: { type:"reading", text:"A text shown between tasks" }
//   video:  { type:"video", youtube:"VIDEO_ID", title:"..." }   (embedded YouTube clip)
//   picture: { type:"picture", src:"img/...", alt:"...", caption:"..." }
//   script: { type:"script", title:"...", legend:[["/","short pause"],...], lines:[{ who:"Ron", text:"...", guide:"sound guide" }, ...] }
//   match with images:true uses picture paths on the left.
//   notebook: { type:"notebook", title:"...", by:"...", numbered:true, paras:["...", ...] }  (story on the green notebook, with page turning)
//   comic: { type:"comic", title:"...", panels:[{ scene:"name from comic.js", caption:"...", say:[{ who, text }] }, ...] }  (original drawn comic, 4 panels a page)
//   links: { type:"links", links:[{ href, text }] }  (buttons that open in a new tab)
//   gallery: { type:"gallery", small:true, pics:[{ src, caption }, ...] }  (labelled pictures, not marked)
//   checklist: { type:"checklist", title:"...", items:["...", ...] }  (tick boxes for self-check, not marked)
//   script may have roles:["Della","Jim"] for the "Practise as" buttons.
// A day may have "cover": { src, alt } (a book cover next to the intro) and "levels": [{ id, label, tag, intro, glossary, items }]
//   (students choose a level; each level has its own tasks and saved answers).
// A day may also have "text" (a short reading shown above the questions) and "glossary" (word lists shown in a fold-out).

window.ADVENT = {
  settings: {
    year: 2026,
    unlockByDate: true,   // day N opens on N December (on the student's device clock)
    teacherPin: "2512",   // typed into "Teacher preview" at the bottom to open every day
    passPercent: 50       // score needed to earn the day's sticker
  },

  presents: [
    { at: 6,  name: "Word Collector badge", gift: "A winter idiom for you: “to break the ice” means to start a friendly conversation with someone new. Try it at your next party!" },
    { at: 12, name: "Halfway Hero badge", gift: "A Christmas joke: What do snowmen eat for breakfast? Snowflakes! ❄" },
    { at: 18, name: "Snow Star badge", gift: "Did you know? The word “December” comes from the Latin “decem”, which means ten. It was the tenth month of the old Roman calendar." },
    { at: 24, name: "Advent Champion certificate", gift: "certificate" }
  ],

  days: [
    { day: 1, title: "The Grinch", skill: "Film workbook · Vocabulary, reading, grammar",
      bonus: ["img/grinch/g-cheeky.png", "img/grinch/g-arms.png", "img/grinch/g-grumpy.png", "img/grinch/g-plotting.png", "img/grinch/g-sulky.png", "img/grinch/heart.png"],
      intro: "Watch The Grinch (2018) and do the tasks. Your answers are saved as you go, so you can stop and come back.",
      glossary: [
        { title: "Vocabulary", rows: [
          ["a cave", "печера"], ["a cellar", "підвал, погріб"], ["a feast", "бенкет"], ["a size", "розмір"], ["a sleigh", "сани"],
          ["a trick", "трюк, фокус, хитрість, жарт"], ["antlers", "оленячі роги"], ["be surprised", "бути здивованим"], ["beast", "звір"],
          ["bell", "дзвіночок"], ["below", "внизу"], ["bow", "бантик"], ["can't stand / can't bear", "терпіти не можу"], ["care", "турбота"],
          ["catch, caught, caught", "зловити"], ["chef", "кухар"], ["chimney", "труба, димохід"], ["Christmas Eve", "Святвечір"],
          ["Christmas season", "Різдвяний сезон"], ["close", "близький"], ["collar", "нашийник"], ["come up with", "придумати"],
          ["complain", "скаржитися"], ["crowd", "натовп; товпитися"], ["different", "різний"], ["early", "рано"], ["empty", "порожній"],
          ["fair", "справедливий"], ["fake", "фальшивий"], ["find, found, found", "знаходити"], ["fireplace", "камін"], ["frown", "хмуритися"],
          ["get stuck (in)", "застрягти"], ["grow, grew, grown", "рости"], ["hang, hung, hung", "вішати"], ["horn", "ріг"],
          ["How's business?", "Як справи?"], ["I will not put up with it anymore", "Більше не хочу це терпіти"], ["icebox", "холодильник"],
          ["instead of", "замість"], ["It's rude to stare", "Витріщатися нечемно"], ["lie", "брехати"], ["light", "світло, лампочка"],
          ["load", "вантажити"], ["look for", "шукати"], ["merry", "веселий"], ["mistletoe", "омела"], ["noise", "шум"], ["Oh my!", "Боже мій!"],
          ["perhaps", "можливо"], ["pleasant", "приємний"], ["present", "подарунок"], ["puzzle", "спантеличувати"], ["ramshackle", "старий, хиткий"],
          ["reason", "причина"], ["reindeer", "північний олень"], ["ring, rang, rung", "дзвонити"], ["roast", "смажити"], ["rush", "мчати, поспішати"],
          ["rush hour", "година пік"], ["same", "однаковий"], ["scarce / rare", "рідкісний"], ["screwdriver", "викрутка"], ["smoke", "дим"],
          ["snarl", "гарчати"], ["sneer", "насміхатися"], ["snooze", "дрімати"], ["stare (at)", "пильно дивитися, витріщатися"],
          ["steal", "вкрасти"], ["stocking", "панчоха для подарунків"], ["tag", "етикетка"], ["target", "мішень"], ["thief, thieves", "злодій, злодії"],
          ["This is a tricky question", "Це складне питання"], ["thread", "нитка"], ["tie", "зав'язувати"], ["tight", "тісний"], ["tinsel", "мішура"],
          ["together", "разом"], ["toward", "у напрямку до"], ["trimming", "прикраса, оздоблення"], ["unpleasant", "неприємний"], ["unwrap", "розпаковувати"],
          ["wake up, woke, woken", "прокидатися"], ["whole", "цілий"], ["workshop", "майстерня"], ["wrap", "загортати"], ["wrapping", "упаковка"],
          ["wreath", "вінок"], ["to be sour", "бути кислим"], ["to chuckle", "хихикати"], ["to grin", "посміхатися"], ["to look around", "озирнутися"],
          ["to make noise", "шуміти"], ["to put up with sth", "терпіти"], ["to wake sb up", "будити когось"]
        ] },
        { title: "Useful phrases", rows: [
          ["That is known far and wide", "це відомо всім і всюди"], ["Hit its stride", "досягти успіху"], ["I'm venting", "я випускаю пар, виговорююсь"],
          ["I need to get into character", "я маю ввійти в образ"], ["The task at hand", "завдання, яке треба зробити зараз"], ["mother lode", "золота жила"],
          ["Brace yourselves!", "Готуйтеся!"], ["make sth up", "вигадувати"], ["make an appointment", "призначити зустріч"], ["don't come with", "не мати нічого спільного"]
        ] },
        { title: "Christmas phrasal verbs", rows: [
          ["look forward to", "чекати з нетерпінням"], ["put up", "поставити щось на видному місці"], ["dress up", "вдягнутися святково"],
          ["come down", "спускатися"], ["wrap up", "запаковувати"]
        ] }
      ],
      items: [
        { type: "heading", deco: "img/grinch/heart.png", text: "Start here: watch the trailer", sub: "Watch the film trailer, then answer the questions." },
        { type: "video", youtube: "vjnqABgxfO0", title: "The Grinch trailer" },
        { type: "choice", q: "How does the Grinch feel about Christmas?", options: ["He hates it.", "He loves it.", "He doesn't know about it."], answer: 0 },
        { type: "choice", q: "What does the Grinch want to do?", options: ["steal Christmas", "buy presents for everyone", "go on holiday"], answer: 0 },
        { type: "choice", q: "Where does the Grinch live?", options: ["in a cave on a mountain above Whoville", "in a big house in the centre of Whoville", "at the North Pole with Santa"], answer: 0 },
        { type: "choice", q: "Who is Max?", options: ["the Grinch's dog", "the Grinch's brother", "a little girl from Whoville"], answer: 0 },
        { type: "choice", q: "Did the trailer make you want to watch the film?", options: ["Yes, a lot!", "A little.", "Not really."] },
        { type: "write", q: "Which moment in the trailer was the funniest? Describe it in one or two sentences." },
        { type: "write", q: "Describe the Grinch in three words." },
        { type: "heading", deco: "img/grinch/g-cheeky.png", text: "Task 1. Match the synonyms" },
        { type: "match", q: "Choose a word with the same meaning.", pairs: [["cave", "pothole"], ["icebox", "fridge"], ["beast", "creature"], ["present", "gift"], ["wreath", "garland"], ["snarl", "growl"]] },

        { type: "heading", deco: "img/grinch/g-arms.png", text: "Task 2. Match the opposites" },
        { type: "match", q: "Choose the opposite.", pairs: [["early", "late"], ["empty", "full"], ["fair", "unfair"], ["fake", "real"], ["close", "distant"], ["merry", "sad"]] },

        { type: "heading", deco: "img/grinch/g-grumpy.png", text: "Task 3. Translate into English" },
        { type: "match", q: "Choose the English phrase.", pairs: [["Готуйтесь!", "Brace yourselves!"], ["Золота жила", "mother lode"], ["Не мати нічого спільного", "don't come with"], ["Вигадувати", "make something up"], ["Це відомо всім і всюди", "That is known far and wide"], ["Боже мій!", "Oh my!"], ["Як справи?", "How's business?"], ["Це складне питання", "This is a tricky question"], ["Більше не хочу це терпіти!", "I will not put up with it anymore!"], ["Досягти успіху", "hit its stride"]] },

        { type: "heading", deco: "img/grinch/heart.png", text: "Task 4. Fill in the gaps with the missing phrasal verb", bank: ["put up", "dressed up", "looking forward to", "wrapping up", "comes down"] },
        { type: "gap", q: "When do you usually ___ your Christmas tree?", answer: ["put up"] },
        { type: "gap", q: "Last Christmas we ___ our baby son in a Buddy the Elf costume.", answer: ["dressed up"] },
        { type: "gap", q: "Are you ___ the holiday season or are you feeling a little grinch-like?", answer: ["looking forward to"] },
        { type: "gap", q: "Many people love ___ Christmas presents in a pretty way.", answer: ["wrapping up"] },
        { type: "gap", q: "Father Christmas doesn't go through the door, he ___ the chimney on Christmas Eve.", answer: ["comes down"] },

        { type: "heading", deco: "img/grinch/g-plotting.png", text: "Task 5. Storyline: read the text" },
        { type: "reading", text: "Whoville is a wondrous little town where the residents, the human-like Whos, celebrate and keep the joy of Christmas close to their hearts all year round. But at Christmas time, the Whos pronounce their joy for the season loud and proud. However, not far from Whoville lives a creature who despises everything about Christmas. The creature, known as the Grinch, is a green-furred outcast whose only company in his lonely cave is his loyal dog Max. The Grinch wishes he could stop Christmas from coming, but he has not quite found a way how." },

        { type: "heading", deco: "img/grinch/g-sulky.png", text: "Task 6. True or false?" },
        { type: "choice", q: "Whoville is a large village.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The Whos never celebrate Christmas.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The Grinch's favourite holiday is Christmas.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The Whos like to decorate their houses with lights.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "The Grinch has green fur.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "The Grinch lives in a big house.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "Max is a cat.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The Grinch wishes he could stop Christmas from coming.", options: ["True", "False"], answer: 0 },

        { type: "heading", deco: "img/grinch/g-cheeky.png", text: "Task 7. Label the pictures" },
        { type: "match", images: true, q: "Choose the word for each picture.", pairs: [["img/grinch/pic1.jpg", "present"], ["img/grinch/pic2.jpg", "sleigh"], ["img/grinch/pic3.jpg", "fireplace"], ["img/grinch/pic4.jpg", "wreath"], ["img/grinch/pic5.jpg", "tinsel"], ["img/grinch/pic6.jpg", "target"]] },

        { type: "heading", deco: "img/grinch/g-arms.png", text: "Task 8. Word search" },
        { type: "wordsearch", q: "Find the 18 hidden words. Tap the first letter, then the last letter. Words go across or down.",
          grid: ["NAKQQDRPRESENTSSEB", "SAHFEASTVIUQQMFLOG", "TCHRISTMASAVZIDEEW", "OVLUORNAMENTSSLISI", "CDJDCSMERRYYHTIGIV", "KFBLHOAGRINCHLGHNS", "IKCYIKIKVHCMREHNGT", "NAIFMHTRICKGWTTLIU", "GREINDEERRLZTOSMNN", "SVUFEFAWFULMVEGXGK", "NQJFYYMYDWHOVILLEF", "RAPGIFTZTVTSNRSYCG"],
          words: ["AWFUL", "CHIMNEY", "CHRISTMAS", "FEAST", "GIFT", "GRINCH", "LIGHTS", "MERRY", "MISTLETOE", "ORNAMENTS", "PRESENTS", "REINDEER", "SINGING", "SLEIGH", "STOCKINGS", "STUNK", "TRICK", "WHOVILLE"] },

        { type: "heading", deco: "img/grinch/g-grumpy.png", text: "Task 9. Read the descriptions. Who is it?" },
        { type: "choice", q: "He was an orphan and he was really sad that he had no one to celebrate Christmas with. He didn't fit in with the people of Whoville, so he left and lived on Mount Crumpit for 53 years.", options: ["the Grinch", "Max"], answer: 0 },
        { type: "choice", q: "He is very loving and loyal to his owner. He is smart and acts almost like the house's butler. He doesn't like it when his master is mean to Cindy-Lou Who, but he knows his master has a good heart.", options: ["the Grinch", "Max"], answer: 1 },

        { type: "heading", deco: "img/grinch/heart.png", text: "Task 10. Fill in the gaps with the correct verb", bank: ["says", "attack", "remember", "have", "are"] },
        { type: "reading", text: "GRINCH: Now, ___ (1), Max, this is the time of year when the Whos ___ (2) at their most deceptive. You ___ (3) my full permission to ___ (4) anyone who so much as ___ (5) one kind word to us." },
        { type: "gap", q: "Gap 1: Now, ___, Max…", answer: ["remember"] },
        { type: "gap", q: "Gap 2: …when the Whos ___ at their most deceptive.", answer: ["are"] },
        { type: "gap", q: "Gap 3: You ___ my full permission…", answer: ["have"] },
        { type: "gap", q: "Gap 4: …to ___ anyone…", answer: ["attack"] },
        { type: "gap", q: "Gap 5: …who so much as ___ one kind word to us.", answer: ["says"] },

        { type: "heading", deco: "img/grinch/g-plotting.png", text: "Task 11. Put the verbs into the past simple" },
        { type: "reading", text: "From the edge of his ledge, way up in the sky,\nthe Grinch (feel) upset, though he (not be) sure why.\nIt could've been Christmas, all that joy and the such,\nor some thoughts from his past that he just (not can) quite touch.\nBut whatever it (be), it (make) his heart moan." },
        { type: "gap", q: "the Grinch ___ (feel) upset", answer: ["felt"] },
        { type: "gap", q: "though he ___ (not be) sure why", answer: ["wasn't", "was not"] },
        { type: "gap", q: "some thoughts from his past that he just ___ (not can) quite touch", answer: ["couldn't", "could not"] },
        { type: "gap", q: "But whatever it ___ (be)", answer: ["was"] },
        { type: "gap", q: "it ___ (make) his heart moan", answer: ["made"] },

        { type: "heading", deco: "img/grinch/g-sulky.png", text: "Task 12. Describe the characters", sub: "Use adjectives from the list: evil, kind, smart, cruel, selfish, uncaring, deceitful, soft-hearted, loyal, cunning, aggressive, big-hearted, unselfish, thoughtful, helpful, mischievous, optimistic, nice, kind-hearted, energetic, feisty, adventurous, humble, empathetic, open-minded, naive, emotional, sensitive, greedy." },
        { type: "write", q: "The Grinch is…" },
        { type: "write", q: "Cindy-Lou is…" },
        { type: "write", q: "Describe your favourite scene from the film." },

        { type: "heading", deco: "img/grinch/g-cheeky.png", text: "Task 13. Answer the questions about the film", sub: "Write short answers. Your teacher will check them with you." },
        { type: "write", q: "Why was the Grinch out of food?" },
        { type: "write", q: "How many sizes did the Grinch's heart grow?" },
        { type: "write", q: "What's the name of the Grinch's dog?" },
        { type: "write", q: "What colour is the Grinch?" },
        { type: "write", q: "How many brothers does Cindy-Lou have?" },
        { type: "write", q: "How many reindeer does the Grinch have?" },
        { type: "write", q: "What did the Grinch spit out?" },
        { type: "write", q: "Who did Max make friends with?" },
        { type: "write", q: "What does the Grinch use as an instrument?" },
        { type: "write", q: "Why does the Grinch steal Christmas?" },
        { type: "write", q: "What present did the Grinch give Max?" },
        { type: "write", q: "Who scared all of the reindeer away?" },

        { type: "heading", deco: "img/grinch/g-grumpy.png", text: "Grammar. The Grinch: state vs action verbs", sub: "Who is this? What do you know about him? Why do you think he's so grumpy at Christmas? Talk about it, then write your answer." },
        { type: "write", q: "Why do you think the Grinch is so grumpy at Christmas?" },

        { type: "heading", deco: "img/grinch/g-plotting.png", text: "G1. Read the story", sub: "Read quickly. Does the Grinch change by the end?" },
        { type: "reading", text: "It's Christmas Eve in Whoville. Everyone **is decorating** their houses and the children **are singing**. But up on Mount Crumpit, the Grinch **hates** all of it. He **doesn't understand** why the Whos **love** Christmas so much. He **has** a little dog, Max, who **is sitting** next to him and looks worried.\n\n“I think they're too noisy,” the Grinch says. “And right now I'm thinking about how to stop Christmas forever!” He **wants** to steal every present. The plan **seems** perfect…\n\nBut tonight something strange **is happening**. The Grinch is looking down at Whoville, and his small heart **is growing**. Maybe he doesn't hate Christmas after all." },
        { type: "choice", q: "Does the Grinch change by the end?", options: ["Yes, maybe: his heart is growing and he doesn't hate Christmas after all.", "No, he still hates Christmas.", "Yes, he steals every present."], answer: 0 },

        { type: "heading", deco: "img/grinch/g-sulky.png", text: "G2. Notice the verbs", sub: "Look at the verbs in red in the story. Does each one describe an action (something we do, something happening) or a state (a feeling, a thought, owning something)?" },
        { type: "match", q: "Action or state?", pairs: [["is decorating", "action"], ["are singing", "action"], ["is sitting", "action"], ["is happening", "action"], ["is growing", "action"], ["hates", "state"], ["doesn't understand", "state"], ["love", "state"], ["has (a dog)", "state"], ["wants", "state"], ["seems", "state"]] },

        { type: "heading", deco: "img/grinch/heart.png", text: "G3. The rule" },
        { type: "reading", text: "**Action (dynamic) verbs** describe things we do: actions and processes. We can use them in the continuous (be + -ing).\nExamples: decorate, sing, sit, happen, grow → Max **is sitting** by the fire.\n\n**State (stative) verbs** describe feelings, thoughts, possession and senses. We usually do NOT use them in the continuous.\nExamples: hate, love, understand, want, seem, have (= own) → The Grinch **hates** Christmas. (NOT is hating)\n\n⚠ Some verbs have two meanings:\nI think they're noisy. (opinion = state) → I'm thinking about a plan. (a process in my head = action)\nHe has a dog. (owns = state) → He's having a bad day / dinner. (experience / eat = action)\nMax looks worried. (appearance = state) → The Grinch is looking at Whoville. (using his eyes = action)\nThe cake tastes sweet. (state) → The Grinch is tasting the roast beast. (action)\n\nPronunciation: say the short forms: He's thinking /hiːz ˈθɪŋkɪŋ/ · doesn't /ˈdʌznt/" },
        { type: "choice", q: "“The Grinch hates Christmas.” Is this a feeling or an action?", options: ["a feeling", "an action"], answer: 0 },
        { type: "choice", q: "Can we say “He is hating Christmas”?", options: ["No, not usually.", "Yes, always."], answer: 0 },
        { type: "choice", q: "“Max is sitting.” Can we see it happening?", options: ["Yes, it's an action.", "No, it's a feeling."], answer: 0 },
        { type: "match", q: "Two meanings: what does the verb mean here?", pairs: [["I think they're noisy.", "an opinion"], ["I'm thinking about a plan.", "a process in my head"], ["He has a dog.", "he owns it"], ["He's having a bad day.", "he's experiencing it"], ["Max looks worried.", "how he seems"], ["The Grinch is looking at Whoville.", "using his eyes"]] },

        { type: "heading", deco: "img/grinch/g-cheeky.png", text: "G4. Fix the Grinch's diary", sub: "Choose the correct form." },
        { type: "choice", q: "I ___ the sound of Christmas bells.", options: ["hate", "am hating"], answer: 0 },
        { type: "choice", q: "Right now, Max ___ by the fire.", options: ["is sleeping", "sleeps"], answer: 0 },
        { type: "choice", q: "I ___ why the Whos are so happy.", options: ["don't understand", "am not understanding"], answer: 0 },
        { type: "choice", q: "Look! The Whos ___ a giant tree.", options: ["are building", "build"], answer: 0 },
        { type: "choice", q: "This roast beast ___ horrible.", options: ["smells", "is smelling"], answer: 0 },
        { type: "choice", q: "I ___ a brilliant idea right now!", options: ["am having", "have"], answer: 0 },
        { type: "choice", q: "I ___ Christmas is silly.", options: ["think", "am thinking"], answer: 0 },
        { type: "choice", q: "Cindy Lou ___ at me strangely. Does she know?", options: ["is looking", "looks"], answer: 0 },
        { type: "choice", q: "I ___ all the presents!", options: ["want", "am wanting"], answer: 0 },
        { type: "choice", q: "Something ___ to my heart…", options: ["is happening", "happens"], answer: 0 },

        { type: "heading", deco: "img/grinch/g-arms.png", text: "G5. Grinch or Who?", sub: "Part A: hot seat. Imagine you are the Grinch and Whoville reporters are asking you questions. Answer them. Part B: answer about yourself. Use state verbs and action verbs!", bank: ["I think…", "I hate…", "I love…", "Right now I'm…", "I have…", "These days I'm…"] },
        { type: "write", q: "You are the Grinch. What do you think about Christmas?" },
        { type: "write", q: "You are the Grinch. What are you doing these days?" },
        { type: "write", q: "You are the Grinch. What are you thinking about right now? Do you still hate the Whos?" },
        { type: "write", q: "Are you more of a Grinch or a Who at Christmas? Why?" },
        { type: "write", q: "What do you love and hate about the holidays?" },
        { type: "write", q: "What are you planning for this Christmas or New Year?" },
        { type: "write", q: "What smells and tastes remind you of winter?" },

        { type: "heading", deco: "img/grinch/g-grumpy.png", text: "G6. Find the mistakes", sub: "Is the sentence correct? Fun fact: “I'm loving it” is informal modern English (think of McDonald's), but in normal English we say “I love it”." },
        { type: "choice", q: "I am not knowing the answer.", options: ["Wrong: I don't know the answer.", "Correct"], answer: 0 },
        { type: "choice", q: "Max is sleeping by the fire.", options: ["Correct", "Wrong: Max sleeps by the fire."], answer: 0 },
        { type: "choice", q: "I am wanting a new phone for Christmas.", options: ["Wrong: I want a new phone for Christmas.", "Correct"], answer: 0 },
        { type: "choice", q: "This hot chocolate tastes great.", options: ["Correct", "Wrong: This hot chocolate is tasting great."], answer: 0 },
        { type: "choice", q: "She is having a party on Saturday.", options: ["Correct", "Wrong: She has a party on Saturday."], answer: 0 }
      ] },

    { day: 2, title: "Harry meets Ron and Hermione", skill: "Film scene · Listening, vocabulary and shadowing",
      bonus: ["img/hp/harry.png", "img/hp/ron.png", "img/hp/hermione.png", "img/hp/owl.png", "img/hp/platform.png", "img/hp/snitch.png", "img/hp/hat.png", "img/hp/glasses.png"],
      intro: "Watch the Hogwarts Express scene from Harry Potter and the Philosopher's Stone. Listen, fill in the missing words, then copy how the characters speak. Your answers are saved as you go.",
      items: [
        { type: "picture", src: "img/hp/harry-ron.jpg", alt: "Harry and Ron in their Hogwarts uniforms", caption: "Harry and Ron. Today you'll see how they meet." },
        { type: "heading", deco: "img/hp/ticket.png", text: "1. Before you watch", sub: "Think about starting somewhere new where you know nobody." },
        { type: "write", q: "Have you ever started somewhere new where you knew nobody? What happened?" },
        { type: "write", q: "How do you start a conversation with a stranger on a train? Write two opening lines." },

        { type: "heading", deco: "img/hp/books.png", text: "2. Words from the scene" },
        { type: "match", q: "Match the words with their meanings.", pairs: [["compartment", "a small room in a train"], ["trolley", "a small cart that sells food on a train"], ["wand", "a magic stick"], ["spell", "magic words that make something happen"], ["scar", "a mark on your skin from an old injury"], ["toad", "an animal like a big frog"], ["robes", "long loose clothes that wizards wear"], ["flavour", "the taste of a food"]] },
        { type: "match", q: "Match the informal British phrases with their meanings.", pairs: [["Wicked!", "Brilliant! Really cool!"], ["the lot", "everything"], ["I'm all set.", "I've got everything I need."], ["rotten luck", "very bad luck"], ["pathetic", "weak and silly"], ["by the way", "used to add new information"]] },
        { type: "choice", q: "Is a compartment the whole train or a small room in it?", options: ["a small room in it", "the whole train"], answer: 0 },

        { type: "heading", deco: "img/hp/castle.png", text: "3. Watch for the main idea", sub: "Watch the whole clip with subtitles off." },
        { type: "video", youtube: "R9U5qEp_7eE", title: "Harry meets Ron and Hermione on the Hogwarts Express" },
        { type: "match", q: "Put the events in order.", pairs: [["A chocolate frog jumps out of the window.", "4th"], ["Ron asks to sit with Harry.", "1st"], ["Hermione mends Harry's glasses.", "6th"], ["Harry buys sweets from the trolley.", "3rd"], ["Ron tries a spell on his rat.", "5th"], ["Ron sees Harry's scar.", "2nd"]] },
        { type: "write", q: "Write one adjective for your first impression of each person (for example: shy, friendly, confident, bossy). Ron is… Hermione is…" },

        { type: "heading", deco: "img/hp/harry.png", text: "4. Who says it?", sub: "Watch again and choose the speaker." },
        { type: "choice", q: "“Excuse me, do you mind? Everywhere else is full.”", options: ["Ron", "Harry", "Hermione"], answer: 0 },
        { type: "choice", q: "“Anything off the trolley, dears?”", options: ["the trolley lady", "Ron", "Hermione"], answer: 0 },
        { type: "choice", q: "“We'll take the lot!”", options: ["Harry", "Ron", "Hermione"], answer: 0 },
        { type: "choice", q: "“These aren't real frogs, are they?”", options: ["Harry", "Ron", "Hermione"], answer: 0 },
        { type: "choice", q: "“Has anyone seen a toad?”", options: ["Hermione", "Ron", "Harry"], answer: 0 },
        { type: "choice", q: "“You've got dirt on your nose, by the way.”", options: ["Hermione", "Harry", "Ron"], answer: 0 },

        { type: "heading", deco: "img/hp/letter.png", text: "5. Listen and fill in the gaps", sub: "Write one word in each gap. Watch again if you need to." },
        { type: "gap", q: "Ron: Excuse me, do you mind? Everywhere else is ___.", answer: ["full"] },
        { type: "gap", q: "Ron: I'm Ron, by the ___. Ron Weasley.", answer: ["way"] },
        { type: "gap", q: "Ron: So it's true? Do you really have the… the ___?", answer: ["scar"] },
        { type: "gap", q: "Ron: No, thanks. I'm all ___.", answer: ["set"] },
        { type: "gap", q: "Ron: They mean every ___.", answer: ["flavour", "flavor"] },
        { type: "gap", q: "Ron: Each pack's got a famous witch or ___.", answer: ["wizard"] },
        { type: "gap", q: "Ron: This is Scabbers, by the way. ___, isn't he?", answer: ["pathetic"] },
        { type: "gap", q: "Hermione: Has anyone seen a ___? A boy named Neville's lost one.", answer: ["toad"] },
        { type: "gap", q: "Hermione: You two better change into your ___.", answer: ["robes"] },

        { type: "heading", deco: "img/hp/glasses.png", text: "6. Watch for details" },
        { type: "choice", q: "Why does Ron sit with Harry?", options: ["Everywhere else is full.", "They are old friends.", "Harry asks him to."], answer: 0 },
        { type: "choice", q: "Why is Ron so surprised when he hears Harry's name?", options: ["Harry is famous.", "Harry is his cousin.", "Harry has a funny name."], answer: 0 },
        { type: "choice", q: "Which is NOT a flavour of Bertie Bott's beans that Ron names?", options: ["strawberry", "spinach", "peppermint"], answer: 0 },
        { type: "choice", q: "What does Ron want to do to his rat?", options: ["turn him yellow", "make him fly", "make him bigger"], answer: 0 },
        { type: "choice", q: "What happens when Ron tries the spell?", options: ["Nothing happens.", "The rat turns yellow.", "The rat disappears."], answer: 0 },
        { type: "choice", q: "What does Hermione fix with her spell?", options: ["Harry's glasses", "Ron's wand", "the window"], answer: 0 },

        { type: "heading", deco: "img/hp/snitch.png", text: "7. Listen to the music of English" },
        { type: "choice", q: "“Do you mind?” is a yes/no question. At the end, the voice usually goes…", options: ["up ↗", "down ↘"], answer: 0 },
        { type: "choice", q: "“And you are…?” Hermione's voice goes up because…", options: ["she is waiting for Ron to say his name", "she is angry", "she is finishing the conversation"], answer: 0 },
        { type: "choice", q: "Which words get the stress in “Everywhere else is full”?", options: ["EVERYwhere, ELSE, FULL", "is, else", "every word the same"], answer: 0 },
        { type: "choice", q: "In “I'm all set”, the words join together: “I'm-all-set”. This is called…", options: ["linking", "spelling", "stress"], answer: 0 },
        { type: "choice", q: "Who speaks faster, with very clear consonants?", options: ["Hermione", "Ron"], answer: 0 },

        { type: "heading", deco: "img/hp/wand.png", text: "8. Shadowing", sub: "Read the script, then copy the actors. Start with a short part (for example from “Excuse me” to “Wicked!”) and add more each day." },
        { type: "reading", text: "1. Silent mouthing: subtitles off, move your lips with the actors, no sound.\n2. Read along: say the words quietly at the same time as the actors. Use 0.75 speed if it's too fast.\n3. Pause and repeat: pause after every line and say it straight away, copying the stress and the tune.\n4. Full speed: shadow at normal speed, then try without the words.\n5. Character roles: be Harry or Ron and say only their lines. Then swap.\nRecord your last try on your phone." },
        { type: "script", title: "The train scene", legend: [["/", "short pause"], ["//", "longer pause"], ["‿", "join the words (linking)"], ["CAPS", "stressed syllable"], ["ə", "weak sound “uh” (schwa)"], ["↗", "voice goes up"], ["↘", "voice goes down"]],
          lines: [
            { who: "Ron", text: "Excuse me, do you mind? Everywhere else is full.", guide: "ex-CUSE me / d'yə MIND? ↗ // EV-ry-where ELSE‿iz FULL ↘" },
            { who: "Harry", text: "Not at all.", guide: "NO-tə-TALL ↘" },
            { who: "Ron", text: "I'm Ron, by the way. Ron Weasley.", guide: "I'm RON / by thə WAY ↘ // ron WEEZ-lee ↘" },
            { who: "Harry", text: "I'm Harry. Harry Potter.", guide: "I'm HA-rry ↘ // ha-rry POT-tə ↘" },
            { who: "Ron", text: "So… so it's true? I mean, do you really have the… the…", guide: "so… // so‿its TRUE? ↗ // I MEAN / d'yə REAL-ly HAVE thə… thə…" },
            { who: "Harry", text: "The what?", guide: "thə WHAT? ↗" },
            { who: "Ron", text: "The scar?", guide: "thə SCAR? ↗ (almost a whisper)" },
            { who: "Harry", text: "Oh. Yeah.", guide: "OH ↘ / YEAH ↘" },
            { who: "Ron", text: "Wicked!", guide: "WI-ckid! ↘ (big and excited)" },
            { who: "Trolley lady", text: "Anything off the trolley, dears?", guide: "AN-y-thing‿off thə TROL-ley / DEARS? ↗" },
            { who: "Ron", text: "No, thanks. I'm all set.", guide: "NO thanks ↘ / I'm‿all SET ↘" },
            { who: "Harry", text: "We'll take the lot!", guide: "we'll TAKE thə LOT! ↘" },
            { who: "Ron", text: "Wow! Bertie Bott's Every Flavour Beans!", guide: "WOW! ↘ // BER-tie BOTTS / EV-ry FLA-və BEANS! ↘" },
            { who: "Ron", text: "They mean every flavour.", guide: "they MEAN / EV-ry FLA-və ↘" },
            { who: "Ron", text: "There's chocolate and peppermint, and there's also spinach, liver and tripe.", guide: "there's CHOC-lət‿ən PEP-pə-mint ↗ / ən there's‿AL-so SPIN-ach ↗ / LIV-ə ↗ / ən TRIPE ↘" },
            { who: "Ron", text: "George swears he got a bogey-flavoured one once.", guide: "GEORGE SWEARS / he GOT‿ə BO-gey FLA-vəd‿one ONCE ↘" },
            { who: "Harry", text: "These aren't real frogs, are they?", guide: "these‿AREN'T REAL FROGS / ARE they? ↗" },
            { who: "Ron", text: "It's just a spell. Besides, it's the card you want.", guide: "its JUST‿ə SPELL ↘ // be-SIDES / its thə CARD yə WANT ↘" },
            { who: "Ron", text: "Each pack's got a famous witch or wizard. I've got about 500 myself.", guide: "EACH PACK'S got‿ə FA-məs WITCH‿ə WIZ-əd ↘ // I've GOT‿ə-bout FIVE HUN-drəd my-SELF ↘" },
            { who: "Ron", text: "Watch it! That's rotten luck. They've only got one good jump in them to begin with.", guide: "WATCH‿it! ↘ // that's ROT-tən LUCK ↘ // they've ON-ly got ONE GOOD JUMP‿in thəm / tə be-GIN with ↘" },
            { who: "Harry", text: "I've got Dumbledore!", guide: "I've got DUM-bəl-dore! ↘" },
            { who: "Ron", text: "I've got about six of him.", guide: "I've got‿ə-bout SIX‿əv‿im ↘" },
            { who: "Harry", text: "Hey, he's gone!", guide: "HEY / he's GONE! ↘" },
            { who: "Ron", text: "Well, you can't expect him to hang around all day, can you?", guide: "well / yə CAN'T ex-PECT‿im tə HANG‿ə-round‿all DAY ↘ / CAN you? ↘" },
            { who: "Ron", text: "This is Scabbers, by the way. Pathetic, isn't he?", guide: "this‿iz SCAB-bəz / by thə WAY ↘ // pə-THET-ic ↘ / IS-n't he? ↘" },
            { who: "Harry", text: "Just a little bit.", guide: "JUST‿ə LIT-tle BIT ↘" },
            { who: "Ron", text: "Fred gave me a spell to turn him yellow. Want to see?", guide: "FRED GAVE me‿ə SPELL / tə TURN‿im YEL-low ↘ // WAN-nə SEE? ↗" },
            { who: "Hermione", text: "Has anyone seen a toad? A boy named Neville's lost one.", guide: "has‿AN-y-one SEEN‿ə TOAD? ↗ // ə BOY named NEV-ille's LOST‿one ↘" },
            { who: "Ron", text: "No.", guide: "NO ↘" },
            { who: "Hermione", text: "Oh, are you doing magic? Let's see, then.", guide: "OH / are yə DO-ing MA-gic? ↗ // let's SEE then ↘" },
            { who: "Ron", text: "Sunshine, daisies, butter mellow, turn this stupid, fat rat yellow!", guide: "SUN-shine / DAI-sies / BUT-tə MEL-low // TURN this STU-pid / FAT RAT YEL-low! ↘ (say it like a little poem)" },
            { who: "Hermione", text: "Are you sure that's a real spell? Well, it's not very good, is it?", guide: "are yə SURE that's‿ə REAL SPELL? ↗ // well / its NOT ve-ry GOOD ↘ / IS‿it? ↘" },
            { who: "Hermione", text: "Of course, I've only tried a few simple ones myself, but they've all worked for me. For example… Oculus Reparo!", guide: "of COURSE / I've ON-ly TRIED‿ə few SIM-ple ones my-SELF / but they've ALL WORKED fə ME ↘ // fər‿ex-AM-ple… // OC-u-lus re-PA-ro! ↘" },
            { who: "Hermione", text: "That's better, isn't it?", guide: "that's BET-tə ↘ / IS-n't‿it? ↘" },
            { who: "Hermione", text: "Holy cricket! You're Harry Potter!", guide: "HO-ly CRICK-et! ↘ // you're HA-rry POT-tə! ↘" },
            { who: "Hermione", text: "I'm Hermione Granger. And you are…?", guide: "I'm her-MY-ə-nee GRAN-jə ↘ // ənd YOU are…? ↗" },
            { who: "Ron", text: "I'm Ron Weasley.", guide: "I'm ron WEEZ-lee ↘" },
            { who: "Hermione", text: "Pleasure. You two better change into your robes. I expect we'll be arriving soon.", guide: "PLEA-sure ↘ // you TWO bet-tə CHANGE‿in-tə yə ROBES ↘ / I ex-PECT we'll be‿ə-RRI-ving SOON ↘" },
            { who: "Hermione", text: "You've got dirt on your nose, by the way. Did you know? Just there.", guide: "you've got DIRT‿on yə NOSE / by thə WAY ↘ // DID‿jə KNOW? ↗ // JUST THERE ↘" }
          ] },
        { type: "write", q: "Which line feels most natural now? Which line is still hard?" },

        { type: "heading", deco: "img/hp/ron.png", text: "9. Meeting someone new" },
        { type: "match", q: "Match what you want to do with a phrase from the scene.", pairs: [["ask to sit down", "Do you mind?"], ["introduce yourself", "I'm Ron, by the way."], ["say no politely", "No, thanks. I'm all set."], ["show you're impressed", "Wicked!"], ["ask someone's name", "And you are…?"], ["meet someone politely", "Pleasure."]] },
        { type: "write", q: "Role-play: it's your first day at a new school or course. You sit with a stranger on the train. Write a short conversation (6–8 lines) using at least three phrases from above." },

        { type: "heading", deco: "img/hp/hat.png", text: "Homework: 5-day shadowing challenge", sub: "Shadow the same part of the scene for 5 minutes a day. Record yourself on day 1 and day 5 and send both recordings to your teacher. After each recording, check: I linked words smoothly · I stressed the key words · my questions went up or down correctly · I kept up with the speaker." }
      ] },

    { day: 3, title: "Let's talk about Christmas", skill: "Word revision · Speaking and writing · Two levels: A2 and B1",
      bonus: ["img/xmas/santa.png", "img/xmas/penguin.png", "img/xmas/reindeer.png", "img/xmas/tree.png", "img/xmas/snowman.png", "img/xmas/present.png", "img/xmas/cocoa.png", "img/xmas/stocking.png", "img/xmas/gingerbread.png", "img/xmas/candle.png", "img/xmas/mittens.png", "img/xmas/wreath.png"],
      intro: "Start with fun games to revise the words from Day 1 and Day 2. Then talk about nine Christmas questions with your teacher or a friend. Choose your level: A2 or B1.",
      levels: [
        { id: "easy", label: "A2", tag: "Word games · 9 questions",
          intro: "First, play five games with words from The Grinch and Harry Potter. Then, for each of the nine questions, do the short language task, write your own answer and say it out loud!",
          items: [
          { type: "heading", deco: "img/xmas/gingerbread.png", text: "Warm-up. Words from Day 1 and Day 2", sub: "Do you remember the words from The Grinch (Day 1) and Harry Potter (Day 2)? Let's play with them before we start!" },
          { type: "match", q: "Game 1. The Grinch or Harry Potter? Where does each word come from?", pairs: [["wand", "Harry Potter"], ["sleigh", "The Grinch"], ["chimney", "The Grinch"], ["scar", "Harry Potter"], ["toad", "Harry Potter"], ["stocking", "The Grinch"], ["trolley", "Harry Potter"], ["reindeer", "The Grinch"]] },
          { type: "heading", text: "Game 2. Unscramble the words", sub: "Tap the letters in the right order to make a word. The clue helps you." },
          { type: "order", q: "Clue: Santa (and the Grinch!) rides in it.", answer: "s l e i g h" },
          { type: "order", q: "Clue: a magic stick.", answer: "w a n d" },
          { type: "order", q: "Clue: smoke goes up it; Santa comes down it.", answer: "c h i m n e y" },
          { type: "order", q: "Clue: a person who steals things.", answer: "t h i e f" },
          { type: "order", q: "Clue: a mark on your skin, like Harry's.", answer: "s c a r" },
          { type: "heading", text: "Game 3. The secret word", sub: "Write the words. Their first letters make a secret Christmas word!" },
          { type: "gap", q: "1. A long sock for Christmas presents: ___", answer: ["stocking"] },
          { type: "gap", q: "2. An animal like a big frog (Neville loses one!): ___", answer: ["toad"] },
          { type: "gap", q: "3. The Grinch puts these on his dog Max's head to look like a reindeer: ___", answer: ["antlers"] },
          { type: "gap", q: "4. Long, loose clothes that wizards wear: ___", answer: ["robes"] },
          { type: "gap", q: "The secret word is… ___", answer: ["star"] },
          { type: "heading", text: "Game 4. Word search", sub: "Find 10 words from Day 1 and Day 2. Tap the first letter, then the last letter. Words go across or down." },
          { type: "wordsearch", q: "Find: SLEIGH, CHIMNEY, WAND, SCAR, TOAD, WREATH, TINSEL, SPELL, THIEF, ROBES", grid: ["TTCROBESSA", "IOPAIHISCD", "NATWFMKLAC", "SDHFFISERF", "EIIYKPLIRR", "LDEAKNLGOG", "IDFISGWHOA", "HANEWREATH", "SPELLBWAND", "FCHIMNEYPS"], words: ["SLEIGH", "CHIMNEY", "WAND", "SCAR", "TOAD", "WREATH", "TINSEL", "SPELL", "THIEF", "ROBES"] },
          { type: "heading", text: "Game 5. Finish the sentence", sub: "Use a word or phrase from Day 1 or Day 2.", bank: ["Wicked!", "by the way", "rotten luck", "wrap", "put up"] },
          { type: "gap", q: "You got a new phone for Christmas? ___", answer: ["Wicked!", "Wicked"] },
          { type: "gap", q: "I'm Ron, ___. Ron Weasley.", answer: ["by the way"] },
          { type: "gap", q: "You lost your ticket? That's ___!", answer: ["rotten luck"] },
          { type: "gap", q: "Let's ___ the presents in shiny paper.", answer: ["wrap"] },
          { type: "gap", q: "Every December we ___ the Christmas tree in the living room.", answer: ["put up"] },

            { type: "heading", deco: "img/xmas/santa.png", text: "1. How do you usually celebrate Christmas?", bank: ["We usually…", "We always…", "On Christmas Eve we…", "My family…"] },
            { type: "picture", src: "img/xmas/photo-cocoa.jpg", alt: "Friends with hot chocolate by the Christmas tree", caption: "Hot chocolate with friends by the tree. What do you usually do?" },
            { type: "choice", q: "Which sentence is correct?", options: ["We usually celebrate with my grandparents.", "We celebrate usually with my grandparents.", "Usually we celebrating with my grandparents."], answer: 0 },
            { type: "gap", q: "On Christmas Eve we ___ (have) a big dinner together.", answer: ["have"] },
            { type: "write", q: "Your answer: how do you usually celebrate Christmas?" },

            { type: "heading", deco: "img/xmas/present.png", text: "2. What is your favourite Christmas memory?", bank: ["I remember when…", "When I was…, I…", "It was the best Christmas because…"] },
            { type: "gap", q: "When I was seven, I ___ (get) a red bike for Christmas.", answer: ["got"] },
            { type: "gap", q: "We ___ (go) skating with my cousins.", answer: ["went"] },
            { type: "gap", q: "It ___ (be) so much fun!", answer: ["was"] },
            { type: "write", q: "Your answer: what is your favourite Christmas memory?" },

            { type: "heading", deco: "img/xmas/candle.png", text: "3. What does Christmas mean to you?", bank: ["For me, Christmas means…", "It's a time for…", "The most important thing is…"] },
            { type: "choice", q: "For me, Christmas means ___ time with my family.", options: ["spending", "spend", "to spending"], answer: 0 },
            { type: "choice", q: "It's a time ___ being kind to other people.", options: ["for", "to", "at"], answer: 0 },
            { type: "write", q: "Your answer: what does Christmas mean to you?" },

            { type: "heading", deco: "img/xmas/tree.png", text: "4. How do you decorate your home for Christmas?", bank: ["We put up…", "We hang…", "We decorate the tree with…"] },
            { type: "match", q: "Match the decorations with their descriptions.", pairs: [["fairy lights", "small electric lights"], ["tinsel", "shiny strips of decoration"], ["wreath", "a ring of leaves on the door"], ["baubles", "round balls for the tree"], ["star", "it goes on the top of the tree"]] },
            { type: "gap", q: "Every year we ___ up the Christmas tree in the living room.", answer: ["put"] },
            { type: "write", q: "Your answer: how do you decorate your home?" },

            { type: "heading", deco: "img/xmas/wreath.png", text: "5. What are some typical Christmas traditions in your country?", bank: ["In Ukraine, people…", "It's traditional to…", "On Christmas Eve, families…"] },
            { type: "match", q: "Match the Ukrainian traditions with their descriptions.", pairs: [["kutia", "a sweet dish of wheat, honey and poppy seeds"], ["koliadky", "Christmas carols"], ["Sviata Vecheria", "Holy Supper with twelve dishes"], ["didukh", "a decoration made of wheat"]] },
            { type: "choice", q: "It's traditional ___ carols on Christmas Eve.", options: ["to sing", "singing to", "sing"], answer: 0 },
            { type: "write", q: "Your answer: what are the Christmas traditions in your country?" },

            { type: "heading", deco: "img/xmas/reindeer.png", text: "6. What do you know about Christmas traditions in other countries?", bank: ["In the UK, people…", "I know that in… they…", "I find it interesting that…"] },
            { type: "picture", src: "img/xmas/photo-market.jpg", alt: "A big Christmas tree at a night Christmas market", caption: "A Christmas market. Which countries are famous for them?" },
            { type: "match", q: "Match the countries with their traditions.", pairs: [["the UK", "pulling Christmas crackers at dinner"], ["Germany", "visiting Christmas markets"], ["Australia", "Christmas lunch on the beach"], ["Mexico", "breaking a piñata"], ["Japan", "eating fried chicken for Christmas dinner"]] },
            { type: "write", q: "Your answer: which tradition from another country do you like most and why?" },

            { type: "heading", deco: "img/xmas/snowman.png", text: "7. What is your opinion about Christmas movies? Do you have a favourite one?", bank: ["In my opinion…", "I think they're…", "My favourite one is… because…"] },
            { type: "picture", src: "img/xmas/photo-movie-night.jpg", alt: "A cosy outdoor movie night with Home Alone on the screen", caption: "A cosy movie night. Would you like to watch a film like this?" },
            { type: "choice", q: "In my opinion, Christmas movies ___ a bit predictable, but I love them.", options: ["are", "is", "be"], answer: 0 },
            { type: "choice", q: "My favourite Christmas movie is Home Alone ___ it's really funny.", options: ["because", "so", "but"], answer: 0 },
            { type: "write", q: "Your answer: what do you think about Christmas movies? What's your favourite?" },

            { type: "heading", deco: "img/xmas/stocking.png", text: "8. Do you enjoy Christmas shopping, or do you find it stressful? Why?", bank: ["I enjoy… because…", "I find it…", "The worst thing is…"] },
            { type: "gap", q: "I find Christmas shopping quite ___ (stress).", answer: ["stressful"] },
            { type: "gap", q: "I really enjoy ___ (choose) presents for my friends.", answer: ["choosing"] },
            { type: "choice", q: "The shops are always so ___ in December.", options: ["crowded", "crowding", "crowd"], answer: 0 },
            { type: "write", q: "Your answer: do you enjoy Christmas shopping? Why or why not?" },

            { type: "heading", deco: "img/xmas/penguin.png", text: "9. If you could travel anywhere for Christmas, where would you go?", bank: ["If I could…, I would…", "I'd love to…", "because…"] },
            { type: "gap", q: "If I could travel anywhere, I ___ go to Lapland to meet Santa.", answer: ["would", "'d"] },
            { type: "gap", q: "If I ___ (have) more money, I would visit New York at Christmas.", answer: ["had"] },
            { type: "order", q: "Put the words in order.", answer: "I would go to a Christmas market in Vienna" },
            { type: "write", q: "Your answer: if you could travel anywhere for Christmas, where would you go and why?" }
          ] },
        { id: "hard", label: "B1", tag: "Harder word games · 9 questions, richer grammar",
          intro: "First, play five harder games with words from The Grinch and Harry Potter. Then answer nine questions with more advanced language: used to, past continuous, the passive, conditionals and more. Write your answers and say them out loud!",
          items: [
          { type: "heading", deco: "img/xmas/gingerbread.png", text: "Warm-up. Words from Day 1 and Day 2", sub: "Do you remember the words from The Grinch (Day 1) and Harry Potter (Day 2)? Let's play with them before we start!" },
          { type: "match", q: "Game 1. How does the Grinch look? Match each word with its meaning.", pairs: [["frown", "pull your eyebrows together because you are angry or worried"], ["sneer", "smile in an unkind way that shows you think you are better"], ["grin", "a big, wide smile"], ["snarl", "say something angrily, showing your teeth like a dog"], ["chuckle", "laugh quietly"], ["stare (at)", "look at someone for a long time"]] },
          { type: "heading", text: "Game 2. Odd one out", sub: "Which word doesn't belong? Think about the meaning." },
          { type: "choice", q: "wand · spell · robes · chimney", options: ["chimney", "wand", "spell", "robes"], answer: 0 },
          { type: "choice", q: "wreath · tinsel · mistletoe · trolley", options: ["trolley", "wreath", "tinsel", "mistletoe"], answer: 0 },
          { type: "choice", q: "grin · chuckle · sneer · unwrap", options: ["unwrap", "grin", "chuckle", "sneer"], answer: 0 },
          { type: "choice", q: "compartment · trolley · reindeer · wand (Which one is NOT from the Hogwarts Express scene?)", options: ["reindeer", "compartment", "trolley", "wand"], answer: 0 },
          { type: "heading", text: "Game 3. Phrasal verbs and phrases", sub: "Complete the sentences. Change the form if you need to.", bank: ["put up with", "come up with", "look forward to", "can't stand", "get stuck", "by the way", "the lot", "I'm all set"] },
          { type: "gap", q: "The Grinch ___ the noise from Whoville any more, so he makes a plan.", answer: ["can't stand", "cannot stand", "can't put up with"] },
          { type: "gap", q: "He ___ a terrible idea: to steal Christmas!", answer: ["comes up with", "came up with"] },
          { type: "gap", q: "I won't ___ his rude jokes any longer!", answer: ["put up with"] },
          { type: "gap", q: "The Grinch ___ in the chimney, but he gets out.", answer: ["gets stuck", "got stuck"] },
          { type: "gap", q: "Harry buys ___ from the trolley – every sweet she has!", answer: ["the lot"] },
          { type: "gap", q: "“Do you need anything?” “No, thanks. ___.”", answer: ["I'm all set", "I'm all set."] },
          { type: "gap", q: "Kids always ___ the winter holidays.", answer: ["look forward to"] },
          { type: "heading", text: "Game 4. Big word search", sub: "Find 12 words from Day 1 and Day 2. They go across, down or diagonally." },
          { type: "wordsearch", q: "Find: SLEIGH, CHIMNEY, COMPARTMENT, TROLLEY, FLAVOUR, MISTLETOE, WREATH, TINSEL, ANTLERS, STOCKING, PATHETIC, WICKED", grid: ["BNRRWTROLLEY", "LCOMPARTMENT", "SLEIGHTWWCUM", "STRCHIMNEYNI", "PPAFSWREATHS", "OANTNTSPBDPT", "UETWIDOSFCNL", "KPLHINACIDME", "HFEAECSEKOCT", "LYRPBTKERIHO", "CRSETAIELENE", "FLAVOURCDSTG"], words: ["SLEIGH", "CHIMNEY", "COMPARTMENT", "TROLLEY", "FLAVOUR", "MISTLETOE", "WREATH", "TINSEL", "ANTLERS", "STOCKING", "PATHETIC", "WICKED"] },
          { type: "heading", text: "Game 5. Your turn", sub: "Use at least three words from Day 1 or Day 2." },
          { type: "write", q: "Write a short (3–4 sentences) funny Christmas story about the Grinch on the Hogwarts Express." },

          { type: "heading", deco: "img/xmas/santa.png", text: "1. How do you usually celebrate Christmas?", bank: ["We tend to…", "It's become a tradition to…", "We always end up…", "Every year without fail, we…"] },
          { type: "picture", src: "img/xmas/photo-cocoa.jpg", alt: "Friends with hot chocolate by the Christmas tree", caption: "Hot chocolate with friends by the tree. What does your Christmas look like?" },
          { type: "choice", q: "Which sentence sounds natural?", options: ["We hardly ever stay at home on Christmas Eve.", "We stay hardly ever at home on Christmas Eve.", "Hardly ever we stay at home on Christmas Eve."], answer: 0 },
          { type: "gap", q: "When I was little, we ___ (use) to spend every Christmas at my grandma's.", answer: ["used"] },
          { type: "gap", q: "We always end up ___ (watch) the same old films.", answer: ["watching"] },
          { type: "write", q: "Your answer: how do you usually celebrate? How is it different from when you were younger?" },

          { type: "heading", deco: "img/xmas/present.png", text: "2. What is your favourite Christmas memory?", bank: ["I'll never forget the time…", "I must have been about…", "While we were…, suddenly…", "Looking back, …"] },
          { type: "gap", q: "We ___ (decorate) the tree when the lights suddenly went out.", answer: ["were decorating"] },
          { type: "gap", q: "By the time we got home, it ___ (stop) snowing. (past perfect)", answer: ["had stopped"] },
          { type: "choice", q: "I was about six. → I ___ about six.", options: ["must have been", "must be", "should have been"], answer: 0 },
          { type: "write", q: "Your answer: tell the story of your favourite Christmas memory (5–6 sentences)." },

          { type: "heading", deco: "img/xmas/candle.png", text: "3. What does Christmas mean to you?", bank: ["To me, Christmas is all about…", "What matters most is…", "It reminds me that…", "It's not so much about… as about…"] },
          { type: "choice", q: "What matters most to me ___ being with the people I love.", options: ["is", "are", "it is"], answer: 0 },
          { type: "choice", q: "For me, Christmas is not so much about presents ___ about spending time together.", options: ["as", "than", "like"], answer: 0 },
          { type: "gap", q: "___ (give) presents makes me happier than getting them.", answer: ["Giving"] },
          { type: "write", q: "Your answer: what does Christmas mean to you? Has it changed as you've got older?" },

          { type: "heading", deco: "img/xmas/tree.png", text: "4. How do you decorate your home for Christmas?", bank: ["The tree is usually decorated with…", "We get the decorations down from…", "We have it put up by…", "It wouldn't feel like Christmas without…"] },
          { type: "match", q: "Match the decorations with their descriptions.", pairs: [["fairy lights", "a string of tiny electric lights"], ["mistletoe", "a plant people kiss under"], ["garland", "a long chain of leaves or flowers to hang up"], ["baubles", "shiny balls for the tree"], ["Advent calendar", "a calendar with a little door for each day of December"]] },
          { type: "gap", q: "Our tree ___ (decorate) with handmade ornaments every year. (passive)", answer: ["is decorated"] },
          { type: "gap", q: "The decorations ___ (keep) in the attic for the rest of the year. (passive)", answer: ["are kept"] },
          { type: "write", q: "Your answer: describe how your home looks at Christmas. Who does what?" },

          { type: "heading", deco: "img/xmas/wreath.png", text: "5. What are some typical Christmas traditions in your country?", bank: ["It's customary to…", "People are supposed to…", "Traditionally, …", "One tradition that's coming back is…"] },
          { type: "match", q: "Match the Ukrainian traditions with their descriptions.", pairs: [["kutia", "a sweet dish of wheat, honey and poppy seeds"], ["koliadky", "carols sung from house to house"], ["Sviata Vecheria", "the Holy Supper with twelve meatless dishes"], ["didukh", "a sheaf of wheat, a symbol of the ancestors"], ["vertep", "a traditional Christmas puppet or street theatre"]] },
          { type: "choice", q: "On Christmas Eve, you ___ eat until the first star appears.", options: ["are not supposed to", "don't supposed to", "aren't suppose"], answer: 0 },
          { type: "gap", q: "It's customary ___ (leave) a spoon of kutia for the ancestors.", answer: ["to leave"] },
          { type: "write", q: "Your answer: explain two Ukrainian traditions to a foreign friend." },

          { type: "heading", deco: "img/xmas/reindeer.png", text: "6. What do you know about Christmas traditions in other countries?", bank: ["In…, Christmas is celebrated…", "Unlike in Ukraine, …", "What surprised me is that…", "…, which is where…"] },
          { type: "picture", src: "img/xmas/photo-market.jpg", alt: "A big Christmas tree at a night Christmas market", caption: "A Christmas market. Which countries are famous for them?" },
          { type: "match", q: "Match the countries with their traditions.", pairs: [["the UK", "pulling crackers and wearing paper crowns at dinner"], ["Germany", "Christmas markets and mulled wine"], ["Australia", "a barbecue on the beach"], ["Japan", "fried chicken for Christmas dinner"], ["Iceland", "giving books on Christmas Eve and reading all night"], ["Italy", "La Befana, a kind witch who brings sweets"]] },
          { type: "choice", q: "Japan is a country ___ many people eat fried chicken at Christmas.", options: ["where", "which", "who"], answer: 0 },
          { type: "choice", q: "___ Ukraine, Christmas in Australia is in summer.", options: ["Unlike", "Despite", "Although"], answer: 0 },
          { type: "write", q: "Your answer: which foreign tradition would you add to your family's Christmas, and why?" },

          { type: "heading", deco: "img/xmas/snowman.png", text: "7. What is your opinion about Christmas movies? Do you have a favourite one?", bank: ["As far as I'm concerned, …", "Even though they're…, …", "What I like about… is…", "It's worth watching because…"] },
          { type: "picture", src: "img/xmas/photo-movie-night.jpg", alt: "A cosy outdoor movie night with Home Alone on the screen", caption: "A cosy movie night. Which film would you choose?" },
          { type: "choice", q: "___ Christmas films are predictable, I watch them every year.", options: ["Even though", "Despite", "However"], answer: 0 },
          { type: "choice", q: "The Grinch is worth ___.", options: ["watching", "to watch", "watch"], answer: 0 },
          { type: "gap", q: "What I like ___ Home Alone is Kevin's clever traps.", answer: ["about"] },
          { type: "write", q: "Your answer: give your opinion of Christmas films and recommend one. Give reasons." },

          { type: "heading", deco: "img/xmas/stocking.png", text: "8. Do you enjoy Christmas shopping, or do you find it stressful? Why?", bank: ["What stresses me out is…", "I'd rather… than…", "I tend to leave it until…", "The best thing about it is…"] },
          { type: "choice", q: "The queues were so long that I felt completely ___.", options: ["exhausted", "exhausting", "exhaust"], answer: 0 },
          { type: "choice", q: "Shopping on 24 December is really ___.", options: ["stressful", "stressed", "stress"], answer: 0 },
          { type: "gap", q: "I'd rather shop online ___ go to a crowded shopping centre.", answer: ["than"] },
          { type: "gap", q: "I always leave it until the last minute, so I end up ___ (panic).", answer: ["panicking"] },
          { type: "write", q: "Your answer: how do you feel about Christmas shopping? Give tips for making it less stressful." },

          { type: "heading", deco: "img/xmas/penguin.png", text: "9. If you could travel anywhere for Christmas, where would you go?", bank: ["If I had the chance, I'd…", "I've always wanted to…", "I wish I could…", "It would be amazing to…"] },
          { type: "gap", q: "If I ___ (can) go anywhere, I'd spend Christmas in Lapland.", answer: ["could"] },
          { type: "gap", q: "I wish I ___ (be) in New York right now, skating at the Rockefeller Center.", answer: ["were", "was"] },
          { type: "choice", q: "If I had gone to Vienna last year, I ___ the famous markets.", options: ["would have seen", "would see", "will have seen"], answer: 0 },
          { type: "order", q: "Put the words in order.", answer: "I have always wanted to see the northern lights at Christmas" },
          { type: "write", q: "Your answer: where would you go and what would you do there? Use at least two conditionals." }
          ] }
      ] },

    { day: 4, title: "The Gift of the Magi", skill: "Classic Christmas story · Reading and reading aloud",
      cover: { src: "img/magi/cover.jpg", alt: "Book cover: The Gift of the Magi by O. Henry. A young woman holds a present and a man holds a comb, next to a Christmas tree." },
      intro: "A famous Christmas story by O. Henry (1905). Choose your level: the easier version is a short adapted story, the harder version is O. Henry's original text. You can change your level at any time.",
      levels: [
        { id: "easy", label: "Easier", tag: "A2 · short story, about 430 words",
          intro: "Read the short version of the story in the notebook, then do the tasks. Turn the pages with the arrows.",
          glossary: [
            { title: "Story words", rows: [
              ["flat /flæt/", "квартира"], ["mirror /ˈmɪrə/", "дзеркало"], ["sell – sold /səʊld/", "продавати – продав"], ["watch /wɒtʃ/", "годинник (наручний, кишеньковий)"],
              ["chain /tʃeɪn/", "ланцюжок"], ["comb /kəʊm/", "гребінь (для волосся)"], ["package /ˈpækɪdʒ/", "пакунок"], ["grow /ɡrəʊ/", "рости"],
              ["leather strap", "шкіряний ремінець"], ["curls", "кучері"], ["earn", "заробляти"], ["scream", "кричати"]
            ] }
          ],
          items: [
            { type: "heading", text: "Task 1. Story words", sub: "Match the words with their meanings." },
            { type: "match", q: "Match.", pairs: [["flat", "an apartment"], ["mirror", "you look at yourself in it"], ["sell", "give something and get money"], ["watch", "a small clock you wear"], ["chain", "metal rings joined together"], ["comb", "you put it in your hair"], ["package", "a present in paper"], ["grow", "get longer or bigger"]] },
            { type: "heading", text: "Task 2. Before you read", sub: "Look at the book cover at the top. What is in the man's hand? What is the woman holding?" },
            { type: "write", q: "What do you think happens in the story? Write one or two sentences." },

            { type: "heading", text: "Read the story", sub: "Read quickly the first time. You don't need every word." },
            { type: "notebook", title: "The Gift", by: "a story by O. Henry (easy version)", paras: ["Della counted her money three times. She had only one dollar and eighty-seven cents. Tomorrow was Christmas. She wanted to buy a present for her husband, Jim, but she did not have enough money. She sat on the old sofa and cried.", "Della and Jim lived in a small, cheap flat. They were not rich. Jim earned only twenty dollars a week. He needed a new coat, and he had no gloves. But Della and Jim loved each other very much.", "They had two special things. Jim had a beautiful gold watch. It was his father's and his grandfather's watch. Della had beautiful long brown hair. It was very, very long — it came down below her knees.", "Della stood in front of the mirror and looked at her hair. Then she had an idea. She put on her old brown coat and her old brown hat and walked quickly to the shops.", "She stopped at a shop with the sign “Madame Sofronie. Hair of All Kinds.”", "“Will you buy my hair?” Della asked.", "“Take off your hat. Let's look at it,” said Madame. She touched the hair. “Twenty dollars.”", "“Give it to me quickly,” said Della.", "For two hours Della looked in all the shops for a present for Jim. At last she found it: a beautiful chain for his watch. Jim's watch had only an old leather strap. The chain cost twenty-one dollars.", "At home, Della looked in the mirror. Her hair was very short now, with small curls. “Please, God, make him think I am still pretty,” she said quietly.", "At seven o'clock Jim came home. He looked at Della and did not speak. His face was very strange.", "“Jim, darling, don't look at me like that,” said Della. “I sold my hair because I wanted to buy you a present. It will grow again. Say ‘Merry Christmas!’ and let's be happy.”", "Jim took a small package from his coat and put it on the table. “I love you with short hair or long hair, Dell,” he said. “But open the package.”", "Della opened it and screamed with happiness — then she started to cry. Inside were beautiful combs for long hair. She wanted these combs for a long time. But now her long hair was gone.", "She smiled and said, “My hair grows very fast, Jim!” Then she gave Jim his present. “Isn't it beautiful? Give me your watch. I want to see the chain on it.”", "Jim sat down on the sofa and smiled. “Dell,” he said, “let's put our presents away for now. I sold my watch to buy your combs.”", "Their presents were not useful now. But Della and Jim gave the most important present of all: love."] },

            { type: "heading", text: "Task 3. The main idea" },
            { type: "choice", q: "What did Della sell?", options: ["her hair", "her watch", "her coat"], answer: 0 },
            { type: "choice", q: "What did Della buy for Jim?", options: ["a chain for his watch", "a new coat", "some gloves"], answer: 0 },
            { type: "choice", q: "What did Jim sell?", options: ["his watch", "his coat", "his chain"], answer: 0 },
            { type: "choice", q: "What did Jim buy for Della?", options: ["combs for her hair", "a mirror", "a brown hat"], answer: 0 },

            { type: "heading", text: "Task 4. True or false?", sub: "Read the story again. Then say the false sentences correctly." },
            { type: "choice", q: "Della had a lot of money.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Jim and Della lived in a big house.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Jim's watch was his grandfather's.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Madame paid twenty dollars for Della's hair.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "The chain cost twenty dollars.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Jim was angry about Della's hair.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Della cried when she saw the combs.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Jim sold his watch.", options: ["True", "False"], answer: 0 },

            { type: "heading", text: "Task 5. How do we say -ed?", sub: "/t/ after sounds like k, s, sh, ch · /d/ after most other sounds · /ɪd/ (an extra syllable) only after t or d.", bank: ["/t/ looked", "/d/ lived", "/ɪd/ wanted"] },
            { type: "match", q: "Choose the sound of -ed for each verb. Say each verb out loud.", pairs: [["walked", "/t/"], ["asked", "/t/"], ["touched", "/t/"], ["cried", "/d/"], ["earned", "/d/"], ["smiled", "/d/"], ["counted", "/ɪd/"], ["needed", "/ɪd/"], ["started", "/ɪd/"]] },

            { type: "heading", text: "Task 6. Tricky words", sub: "Some letters are silent: we write them, but we don't say them." },
            { type: "choice", q: "comb /kəʊm/ – which letter is silent?", options: ["b", "c", "m"], answer: 0 },
            { type: "choice", q: "Christmas /ˈkrɪsməs/ – which letter is silent?", options: ["t", "h", "s"], answer: 0 },
            { type: "choice", q: "knees /niːz/ – which letter is silent?", options: ["k", "n", "s"], answer: 0 },
            { type: "choice", q: "bought /bɔːt/ – which letters are silent?", options: ["gh", "ou", "b"], answer: 0 },
            { type: "choice", q: "How many syllables are in beautiful /ˈbjuːtɪfl/?", options: ["3", "2", "4"], answer: 0 },
            { type: "choice", q: "Where is the stress in happiness?", options: ["HAPpiness", "hapPIness", "happiNESS"], answer: 0 },

            { type: "heading", text: "Task 7. Read aloud like a storyteller", sub: "Listen to your teacher, then read each line. Pause at /, say the CAPITAL words strongly, and let your voice go up ↗ or down ↘." },
            { type: "script", title: "Read these lines aloud", roles: ["Della", "Jim"],
              legend: [["/", "pause"], ["CAPITALS", "stress"], ["↗", "voice goes up"], ["↘", "voice goes down"]],
              lines: [
                { who: "Narrator", text: "She had only one dollar and eighty-seven cents.", guide: "She had ONly / one DOLLar / and EIGHty-SEVen CENTS. ↘" },
                { who: "Della", text: "“Will you buy my hair?” Della asked.", guide: "“Will you BUY my HAIR?” ↗ / DELla ASKED." },
                { who: "Della", text: "“Give it to me quickly,” said Della.", guide: "“GIVE it to me QUICKly,” ↘ / said DELla." },
                { who: "Della", text: "“My hair grows very fast, Jim!”", guide: "“My HAIR grows VERy FAST, / JIM!” ↘" },
                { who: "Jim", text: "“I sold my watch to buy your combs.”", guide: "“I SOLD my WATCH / to BUY your COMBS.” ↘" }
              ] },
            { type: "checklist", title: "Now read the whole story aloud. Record yourself and listen. Tick what you did well:", items: ["-ed endings are correct (/t/, /d/, /ɪd/)", "I paused in the right places", "I said the important words strongly", "My voice went up ↗ in questions and down ↘ in statements", "Silent letters were silent (comb, Christmas, knees)"] },

            { type: "heading", text: "Task 8. What do you think?" },
            { type: "write", q: "Would you sell something you love to buy a present for someone? Why or why not?" },

            { type: "heading", text: "Task 9. Grammar: past simple", sub: "The story happened in the past, so it uses the past simple. Read the rules and the examples about presents and love." },
            { type: "reading", text: "**When do we use it?**\nFor things that started and finished in the past: yesterday, last Christmas, two days ago, in 1905.\n\n**Regular verbs: add -ed**\nlove → lov**ed** · want → want**ed** · hug → hug**ged** · cry → cr**ied**\nDella **loved** Jim. Jim **hugged** Della.\n\n**Irregular verbs: learn them by heart**\nbuy → **bought** · sell → **sold** · give → **gave** · get → **got** · make → **made**\nDella **sold** her hair. Jim **bought** combs for her.\n\n**Negatives: didn't + base verb**\nJim **didn't keep** his watch. (not “didn't kept”)\n\n**Questions: Did + base verb?**\n**Did** Della **buy** a chain? Yes, she **did**.\nWhat **did** Jim **buy**? He **bought** combs.\n\nRemember: love is not about expensive presents. Della and Jim **gave** the thing they **loved** most." },

            { type: "heading", text: "Task 10. Put the two forms together", sub: "Match each verb with its past simple form." },
            { type: "match", q: "Regular verbs (+ -ed)", pairs: [["love", "loved"], ["want", "wanted"], ["hug", "hugged"], ["cry", "cried"], ["smile", "smiled"], ["kiss", "kissed"]] },
            { type: "match", q: "Irregular verbs", pairs: [["buy", "bought"], ["sell", "sold"], ["give", "gave"], ["get", "got"], ["make", "made"], ["find", "found"], ["go", "went"], ["feel", "felt"]] },

            { type: "heading", text: "Task 11. Presents and love", sub: "Write the verb in the past simple." },
            { type: "gap", q: "Della ___ (sell) her hair to buy a present for Jim.", answer: ["sold"] },
            { type: "gap", q: "Jim ___ (buy) beautiful combs for Della.", answer: ["bought"] },
            { type: "gap", q: "They ___ (love) each other very much.", answer: ["loved"] },
            { type: "gap", q: "Last Christmas my grandma ___ (give) me a warm scarf.", answer: ["gave"] },
            { type: "gap", q: "I ___ (make) a card for my mum.", answer: ["made"] },
            { type: "gap", q: "My mum ___ (hug) me and said thank you.", answer: ["hugged"] },
            { type: "gap", q: "Jim ___ (not / keep) his gold watch.", answer: ["didn't keep", "did not keep", "didn’t keep"] },
            { type: "gap", q: "___ Della cry? Yes, she did.", answer: ["Did"] },
            { type: "gap", q: "What ___ you get for your birthday?", answer: ["did"] },

            { type: "heading", text: "Task 12. Speaking: presents I remember", sub: "Talk with your teacher or a partner. Answer in full sentences in the past simple." },
            { type: "reading", text: "1. What was the best present you **got**? Who **gave** it to you?\n2. What present **did** you **give** to someone you love? **Did** you buy it or make it?\n3. How **did** you **feel** when you opened your present?\n4. What **did** you **do** last Christmas or New Year? Who were you with?\n5. Tell the story of Della and Jim in five sentences.\n\n**Example:** Last Christmas my dad **gave** me a book. I **opened** it and I **smiled**. I **made** a card for my sister. She **loved** it!" },
            { type: "checklist", title: "Tick what you did:", items: ["I used past forms (gave, made, loved…)", "I used didn't + base verb", "I asked a question with Did…?", "I spoke for one minute without stopping"] },

            { type: "heading", text: "Homework", sub: "Watch the video. Then record yourself reading the story and send it to your teacher." },
            { type: "video", youtube: "CUATJU_CQfE", title: "Homework video" }
          ] },

        { id: "hard", label: "Harder", tag: "B1+ · O. Henry's original text, about 2,000 words",
          intro: "Read O. Henry's original story in the notebook. It is difficult, and that's OK: you don't need every word. The numbers in the margin are paragraph numbers. Open the word list if you get stuck.",
          glossary: [
            { title: "Key words", rows: [
              ["flat /flæt/", "an apartment"], ["pier-glass /ˈpɪə ɡlɑːs/", "a tall, narrow mirror on the wall"], ["fob chain /fɒb tʃeɪn/", "a chain for a pocket watch"], ["combs /kəʊmz/", "decorations you put in long hair (silent b)"],
              ["tortoise shell /ˈtɔːtəs ʃel/", "the hard shell of a tortoise, used for jewellery"], ["to ransack /ˈrænsæk/", "to search a place quickly and completely"], ["to sacrifice /ˈsækrɪfaɪs/", "to give up something important for someone else"], ["the magi /ˈmeɪdʒaɪ/", "the three wise men who brought gifts to baby Jesus"]
            ] },
            { title: "Difficult words in the text (no need to learn)", rows: [
              ["parsimony", "being too careful with money"], ["mendicancy", "begging"], ["vestibule", "entrance hall"], ["depreciate", "make less valuable"], ["meretricious", "cheap-looking"],
              ["chaste", "simple, pure"], ["prudence", "being careful"], ["truant", "a child who skips school"], ["setter", "a hunting dog"], ["quail", "a small bird"]
            ] }
          ],
          items: [
            { type: "heading", text: "Task A. Key words", sub: "Match the words with their meanings. Then say each word: check the stress in the word list." },
            { type: "match", q: "Match.", pairs: [["flat", "an apartment"], ["pier-glass", "a tall, narrow mirror on the wall"], ["fob chain", "a chain for a pocket watch"], ["combs", "decorations you put in long hair"], ["tortoise shell", "a hard shell used for jewellery"], ["to ransack", "to search a place quickly and completely"], ["to sacrifice", "to give up something important for someone else"], ["the magi", "the three wise men who brought gifts to baby Jesus"]] },
            { type: "heading", text: "Before you read", sub: "Look at the book cover at the top: a gold watch, a comb, a present." },
            { type: "write", q: "What is the most valuable thing you own? Would you sell it to buy a present for someone you love?" },
            { type: "write", q: "Predict: what do you think happens in the story?" },

            { type: "heading", text: "Read the story", sub: "First read for the main idea (Task B). Don't stop at every new word." },
            { type: "notebook", title: "The Gift of the Magi", by: "O. Henry, 1905 (original text)", numbered: true, paras: ["One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies. Pennies saved one and two at a time by bulldozing the grocer and the vegetable man and the butcher until one's cheeks burned with the silent imputation of parsimony that such close dealing implied. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.", "There was clearly nothing to do but flop down on the shabby little couch and howl. So Della did it. Which instigates the moral reflection that life is made up of sobs, sniffles, and smiles, with sniffles predominating.", "While the mistress of the home is gradually subsiding from the first stage to the second, take a look at the home. A furnished flat at $8 per week. It did not exactly beggar description, but it certainly had that word on the lookout for the mendicancy squad.", "In the vestibule below was a letter-box into which no letter would go, and an electric button from which no mortal finger could coax a ring. Also appertaining thereunto was a card bearing the name “Mr. James Dillingham Young.” The “Dillingham” had been flung to the breeze during a former period of prosperity when its possessor was being paid $30 per week. Now, when the income was shrunk to $20, the letters of “Dillingham” looked blurred, as though they were thinking seriously of contracting to a modest and unassuming D. But whenever Mr. James Dillingham Young came home and reached his flat above he was called “Jim” and greatly hugged by Mrs. James Dillingham Young, already introduced to you as Della. Which is all very good.", "Della finished her cry and attended to her cheeks with the powder rag. She stood by the window and looked out dully at a grey cat walking a grey fence in a grey backyard. Tomorrow would be Christmas Day, and she had only $1.87 with which to buy Jim a present. She had been saving every penny she could for months, with this result. Twenty dollars a week doesn't go far. Expenses had been greater than she had calculated. They always are. Only $1.87 to buy a present for Jim. Her Jim. Many a happy hour she had spent planning for something nice for him. Something fine and rare and sterling—something just a little bit near to being worthy of the honor of being owned by Jim.", "There was a pier-glass between the windows of the room. Perhaps you have seen a pier-glass in an $8 flat. A very thin and very agile person may, by observing his reflection in a rapid sequence of longitudinal strips, obtain a fairly accurate conception of his looks. Della, being slender, had mastered the art.", "Suddenly she whirled from the window and stood before the glass. Her eyes were shining brilliantly, but her face had lost its color within twenty seconds. Rapidly she pulled down her hair and let it fall to its full length.", "Now, there were two possessions of the James Dillingham Youngs in which they both took a mighty pride. One was Jim's gold watch that had been his father's and his grandfather's. The other was Della's hair. Had the Queen of Sheba lived in the flat across the airshaft, Della would have let her hair hang out the window some day to dry just to depreciate Her Majesty's jewels and gifts. Had King Solomon been the janitor, with all his treasures piled up in the basement, Jim would have pulled out his watch every time he passed, just to see him pluck at his beard from envy.", "So now Della's beautiful hair fell about her, rippling and shining like a cascade of brown waters. It reached below her knee and made itself almost a garment for her. And then she did it up again nervously and quickly. Once she faltered for a minute and stood still while a tear or two splashed on the worn red carpet.", "On went her old brown jacket; on went her old brown hat. With a whirl of skirts and with the brilliant sparkle still in her eyes, she fluttered out the door and down the stairs to the street.", "Where she stopped the sign read: “Mme. Sofronie. Hair Goods of All Kinds.” One flight up Della ran, and collected herself, panting. Madame, large, too white, chilly, hardly looked the “Sofronie.”", "“Will you buy my hair?” asked Della.", "“I buy hair,” said Madame. “Take yer hat off and let's have a sight at the looks of it.”", "Down rippled the brown cascade. “Twenty dollars,” said Madame, lifting the mass with a practised hand.", "“Give it to me quick,” said Della.", "Oh, and the next two hours tripped by on rosy wings. Forget the hashed metaphor. She was ransacking the stores for Jim's present.", "She found it at last. It surely had been made for Jim and no one else. There was no other like it in any of the stores, and she had turned all of them inside out. It was a platinum fob chain simple and chaste in design, properly proclaiming its value by substance alone and not by meretricious ornamentation—as all good things should do. It was even worthy of The Watch. As soon as she saw it she knew that it must be Jim's. It was like him. Quietness and value—the description applied to both. Twenty-one dollars they took from her for it, and she hurried home with the 87 cents. With that chain on his watch Jim might be properly anxious about the time in any company. Grand as the watch was, he sometimes looked at it on the sly on account of the old leather strap that he used in place of a chain.", "When Della reached home her intoxication gave way a little to prudence and reason. She got out her curling irons and lighted the gas and went to work repairing the ravages made by generosity added to love. Which is always a tremendous task, dear friends—a mammoth task.", "Within forty minutes her head was covered with tiny, close-lying curls that made her look wonderfully like a truant schoolboy. She looked at her reflection in the mirror long, carefully, and critically.", "“If Jim doesn't kill me,” she said to herself, “before he takes a second look at me, he'll say I look like a Coney Island chorus girl. But what could I do—oh! what could I do with a dollar and eighty-seven cents?”", "At 7 o'clock the coffee was made and the frying-pan was on the back of the stove hot and ready to cook the chops.", "Jim was never late. Della doubled the fob chain in her hand and sat on the corner of the table near the door that he always entered. Then she heard his step on the stair away down on the first flight, and she turned white for just a moment. She had a habit for saying little silent prayers about the simplest everyday things, and now she whispered: “Please God, make him think I am still pretty.”", "The door opened and Jim stepped in and closed it. He looked thin and very serious. Poor fellow, he was only twenty-two—and to be burdened with a family! He needed a new overcoat and he was without gloves.", "Jim stopped inside the door, as immovable as a setter at the scent of quail. His eyes were fixed upon Della, and there was an expression in them that she could not read, and it terrified her. It was not anger, nor surprise, nor disapproval, nor horror, nor any of the sentiments that she had been prepared for. He simply stared at her fixedly with that peculiar expression on his face.", "Della wriggled off the table and went for him.", "“Jim, darling,” she cried, “don't look at me that way. I had my hair cut off and sold it because I couldn't have lived through Christmas without giving you a present. It'll grow out again—you won't mind, will you? I just had to do it. My hair grows awfully fast. Say ‘Merry Christmas!’ Jim, and let's be happy. You don't know what a nice—what a beautiful, nice gift I've got for you.”", "“You've cut off your hair?” asked Jim, laboriously, as if he had not arrived at that patent fact yet even after the hardest mental labor.", "“Cut it off and sold it,” said Della. “Don't you like me just as well, anyhow? I'm me without my hair, ain't I?”", "Jim looked about the room curiously.", "“You say your hair is gone?” he said, with an air almost of idiocy.", "“You needn't look for it,” said Della. “It's sold, I tell you—sold and gone, too. It's Christmas Eve, boy. Be good to me, for it went for you. Maybe the hairs of my head were numbered,” she went on with sudden serious sweetness, “but nobody could ever count my love for you. Shall I put the chops on, Jim?”", "Out of his trance Jim seemed quickly to wake. He enfolded his Della. For ten seconds let us regard with discreet scrutiny some inconsequential object in the other direction. Eight dollars a week or a million a year—what is the difference? A mathematician or a wit would give you the wrong answer. The magi brought valuable gifts, but that was not among them. This dark assertion will be illuminated later on.", "Jim drew a package from his overcoat pocket and threw it upon the table.", "“Don't make any mistake, Dell,” he said, “about me. I don't think there's anything in the way of a haircut or a shave or a shampoo that could make me like my girl any less. But if you'll unwrap that package you may see why you had me going a while at first.”", "White fingers and nimble tore at the string and paper. And then an ecstatic scream of joy; and then, alas! a quick feminine change to hysterical tears and wails, necessitating the immediate employment of all the comforting powers of the lord of the flat.", "For there lay The Combs—the set of combs, side and back, that Della had worshipped long in a Broadway window. Beautiful combs, pure tortoise shell, with jewelled rims—just the shade to wear in the beautiful vanished hair. They were expensive combs, she knew, and her heart had simply craved and yearned over them without the least hope of possession. And now, they were hers, but the tresses that should have adorned the coveted adornments were gone.", "But she hugged them to her bosom, and at length she was able to look up with dim eyes and a smile and say: “My hair grows so fast, Jim!”", "And then Della leaped up like a little singed cat and cried, “Oh, oh!”", "Jim had not yet seen his beautiful present. She held it out to him eagerly upon her open palm. The dull precious metal seemed to flash with a reflection of her bright and ardent spirit.", "“Isn't it a dandy, Jim? I hunted all over town to find it. You'll have to look at the time a hundred times a day now. Give me your watch. I want to see how it looks on it.”", "Instead of obeying, Jim tumbled down on the couch and put his hands under the back of his head and smiled.", "“Dell,” said he, “let's put our Christmas presents away and keep ’em a while. They're too nice to use just at present. I sold the watch to get the money to buy your combs. And now suppose you put the chops on.”", "The magi, as you know, were wise men—wonderfully wise men—who brought gifts to the Babe in the manger. They invented the art of giving Christmas presents. Being wise, their gifts were no doubt wise ones, possibly bearing the privilege of exchange in case of duplication. And here I have lamely related to you the uneventful chronicle of two foolish children in a flat who most unwisely sacrificed for each other the greatest treasures of their house. But in a last word to the wise of these days let it be said that of all who give gifts these two were the wisest. Of all who give and receive gifts, such as they are wisest. Everywhere they are wisest. They are the magi."] },

            { type: "heading", text: "Task B. The main idea" },
            { type: "choice", q: "What did Della sell, and what did she buy?", options: ["Her hair; a platinum fob chain for Jim's watch", "Her hair; a new overcoat for Jim", "Her combs; a gold watch for Jim"], answer: 0 },
            { type: "choice", q: "What did Jim sell, and what did he buy?", options: ["His gold watch; tortoise-shell combs for Della", "His overcoat; a mirror for Della", "His gold watch; a brown hat for Della"], answer: 0 },
            { type: "choice", q: "Why are their presents useless now?", options: ["Della has no long hair for the combs, and Jim has no watch for the chain.", "The presents are broken.", "They bought the same present for each other."], answer: 0 },

            { type: "heading", text: "Task C. Details", sub: "Read again. The paragraph number is in brackets." },
            { type: "choice", q: "How much money did Della have at the start? (para 1)", options: ["$1.87", "$8", "87 cents"], answer: 0 },
            { type: "choice", q: "How much does Jim earn now? (para 4)", options: ["$20 a week", "$30 a week", "$8 a week"], answer: 0 },
            { type: "choice", q: "How much did he earn before? (para 4)", options: ["$30 a week", "$20 a week", "$21 a week"], answer: 0 },
            { type: "choice", q: "What were the couple's two most valuable possessions? (para 8)", options: ["Jim's gold watch and Della's hair", "Jim's overcoat and Della's combs", "Their flat and their couch"], answer: 0 },
            { type: "choice", q: "How much did Madame Sofronie pay for the hair? (para 14)", options: ["$20", "$21", "$1.87"], answer: 0 },
            { type: "choice", q: "How much did the chain cost? (para 17)", options: ["$21", "$20", "$87"], answer: 0 },
            { type: "choice", q: "What did Della do to her hair when she got home? (paras 18–19)", options: ["She curled it with curling irons.", "She coloured it.", "She hid it under a hat."], answer: 0 },
            { type: "choice", q: "What did Della pray before Jim came in? (para 22)", options: ["“Please God, make him think I am still pretty.”", "“Please God, give us more money.”", "“Please God, make my hair grow fast.”"], answer: 0 },
            { type: "choice", q: "What does Jim suggest at the end? (para 42)", options: ["To put the presents away for a while and cook the chops", "To sell the combs and buy the watch back", "To go out for dinner"], answer: 0 },

            { type: "heading", text: "Task D. Word stress and tricky sounds", sub: "Choose the stressed syllable. Then say the word out loud." },
            { type: "choice", q: "tortoise /ˈtɔːtəs/ (not “tor-TOYS”)", options: ["TOR-toise", "tor-TOISE"], answer: 0 },
            { type: "choice", q: "platinum /ˈplætɪnəm/", options: ["PLAT-i-num", "pla-TI-num", "pla-ti-NUM"], answer: 0 },
            { type: "choice", q: "possessions /pəˈzeʃənz/", options: ["po-SSESS-ions", "POS-sess-ions", "pos-sess-IONS"], answer: 0 },
            { type: "choice", q: "ecstatic /ɪkˈstætɪk/", options: ["ec-STAT-ic", "EC-stat-ic", "ec-stat-IC"], answer: 0 },
            { type: "choice", q: "hysterical /hɪˈsterɪkl/", options: ["hys-TER-i-cal", "HYS-ter-i-cal", "hys-ter-I-cal"], answer: 0 },
            { type: "choice", q: "laboriously /ləˈbɔːriəsli/", options: ["la-BOR-i-ous-ly", "LA-bor-i-ous-ly", "la-bor-i-OUS-ly"], answer: 0 },
            { type: "choice", q: "Which letter is silent in Christmas /ˈkrɪsməs/?", options: ["t", "h", "s"], answer: 0 },
            { type: "choice", q: "How many syllables are in jewelled /ˈdʒuːəld/?", options: ["2", "3", "1"], answer: 0 },
            { type: "match", q: "How do we say -ed in these verbs from the story?", pairs: [["worshipped", "/t/"], ["looked", "/t/"], ["hugged", "/d/"], ["whispered", "/d/"], ["counted", "/ɪd/"], ["needed", "/ɪd/"]] },

            { type: "heading", text: "Task E. Read aloud: chunks, stress, weak forms, intonation", sub: "Listen to your teacher read first. Then read each line: pause at /, stress the CAPITALS, make small words weak (ə) and link words with ‿." },
            { type: "script", title: "Extracts to practise", roles: ["Della", "Madame"],
              legend: [["/", "short pause"], ["//", "long pause"], ["CAPITALS", "stressed syllable"], ["(ə)", "weak form"], ["‿", "link the words"], ["↗", "voice goes up"], ["↘", "voice goes down"]],
              lines: [
                { who: "Narrator", text: "One dollar and eighty-seven cents. That was all.", guide: "ONE DOLLar / ən(d) EIGHty-SEVen CENTS. // That w(ə)z ALL. //" },
                { who: "Narrator", text: "And sixty cents of it was in pennies.", guide: "ən(d) SIXty CENTS‿of it / w(ə)z‿in PENnies. //" },
                { who: "Narrator", text: "Pennies saved one and two at a time.", guide: "PENnies SAVED / ONE ən(d) TWO‿at ə TIME" },
                { who: "Narrator", text: "Three times Della counted it. One dollar and eighty-seven cents.", guide: "THREE times / DELla COUNTed‿it. // ONE DOLLar ən(d) EIGHty-SEVen CENTS. //" },
                { who: "Narrator", text: "And the next day would be Christmas.", guide: "ən(d) the NEXT DAY / w(ə)d be CHRISTmas. ↘ (slow down)" },
                { who: "Della", text: "“Will you buy my hair?” asked Della.", guide: "“Will you BUY my HAIR?” ↗ asked DELla. (nervous, fast)" },
                { who: "Madame", text: "“I buy hair,” said Madame. “Take yer hat off and let's have a sight at the looks of it.”", guide: "“I BUY HAIR,” ↘ said MADame. / “Take y(ə)r HAT‿off / ən(d) let's HAVE ə SIGHT / ət the LOOKS‿of it.” (cold, slow)" },
                { who: "Madame", text: "“Twenty dollars,” said Madame.", guide: "“TWENty DOLLars,” ↘ said MADame." },
                { who: "Della", text: "“Give it to me quick,” said Della.", guide: "“GIVE‿it t(ə) me QUICK,” ↘ said DELla." }
              ] },
            { type: "heading", text: "Challenge: paragraph 26", sub: "Della speaks quickly and emotionally. Read paragraph 26 in the notebook, mark your own pauses on paper, then read it aloud." },
            { type: "checklist", title: "Record yourself reading paragraphs 23–42 (Narrator, Della and Jim). Listen and tick:", items: ["Pauses in the right places (thought groups)", "Key words stressed, small words weak", "Words linked smoothly", "Questions and statements have the right intonation", "Tricky words pronounced correctly (Christmas, tortoise, combs…)", "My voice shows the character's feelings"] },

            { type: "heading", text: "Task G. Think deeper" },
            { type: "choice", q: "Why does Jim stare at Della “with that peculiar expression”?", options: ["He has already sold his watch to buy combs she can't use now.", "He is angry that she cut her hair.", "He doesn't recognise her."], answer: 0 },
            { type: "choice", q: "Why does the narrator call them “foolish children” and then “the wisest”?", options: ["Their gifts are useless, but they show perfect, unselfish love.", "They are young, but they are very good with money.", "They made mistakes, but they got their things back."], answer: 0 },
            { type: "write", q: "Was their sacrifice wise or foolish? What would you do?" },

            { type: "heading", text: "Task H. Grammar: past simple", sub: "O. Henry tells the whole story in the past simple. Read the rules and the examples about presents and love." },
            { type: "reading", text: "**When do we use it?**\nFor finished actions and events in the past, often with a time: last Christmas, the next day, in 1905, an hour ago. A story is a chain of past simple actions: Della **counted** the money, **sold** her hair and **bought** the chain.\n\n**Regular verbs: + -ed (watch the spelling)**\nlove → lov**ed** · hug → hug**ged** (one short vowel + consonant: double it) · cry → cr**ied** (consonant + y → ied) · stay → stay**ed**\n\n**Irregular verbs: learn them by heart**\nsell → **sold** · buy → **bought** · find → **found** · think → **thought** · leave → **left** · hold → **held**\n\n**be: was / were**\nDella **was** nervous. Her presents **were** useless now.\n\n**Negatives and questions use did + base verb**\nJim **didn't sell** his coat. He **sold** his watch.\n**Did** Della **regret** it? No, she **didn't**.\nWhy **did** they **sacrifice** their treasures? Because they **loved** each other.\n\nThe gifts **didn't work**, but the love behind them **did**. That is why O. Henry **called** them the wisest." },

            { type: "heading", text: "Task I. Put the two forms together", sub: "Match each verb from the story with its past simple form." },
            { type: "match", q: "Irregular verbs from the story", pairs: [["sell", "sold"], ["buy", "bought"], ["find", "found"], ["take", "took"], ["run", "ran"], ["fall", "fell"], ["think", "thought"], ["leave", "left"], ["stand", "stood"], ["hold", "held"]] },
            { type: "match", q: "More verbs about presents and love", pairs: [["give", "gave"], ["get", "got"], ["feel", "felt"], ["bring", "brought"], ["choose", "chose"], ["hug", "hugged"], ["cry", "cried"], ["wrap", "wrapped"]] },

            { type: "heading", text: "Task J. Presents and love", sub: "Write the verb in the past simple (positive, negative or question)." },
            { type: "gap", q: "Della ___ (find) the perfect chain after two hours in the shops.", answer: ["found"] },
            { type: "gap", q: "She ___ (pay) twenty-one dollars for it.", answer: ["paid"] },
            { type: "gap", q: "When Jim came in, he ___ (stand) at the door without a word.", answer: ["stood"] },
            { type: "gap", q: "Della ___ (think) Jim didn't love her any more, but she was wrong.", answer: ["thought"] },
            { type: "gap", q: "Jim ___ (not / care) about her short hair at all.", answer: ["didn't care", "did not care", "didn’t care"] },
            { type: "gap", q: "Last year I ___ (wrap) a present for my brother.", answer: ["wrapped"] },
            { type: "gap", q: "Then I ___ (hide) it under my bed.", answer: ["hid"] },
            { type: "gap", q: "Why ___ Jim sell his watch? To buy combs for Della.", answer: ["did"] },
            { type: "gap", q: "My parents ___ (be) so happy when I gave them a photo book.", answer: ["were"] },

            { type: "heading", text: "Task K. Speaking: a present with a story", sub: "Talk with your teacher or a partner for about two minutes. Use the past simple, and ask your partner at least three Did…? questions." },
            { type: "reading", text: "1. Tell your partner about a present that **meant** a lot to you. Who **gave** it to you? Why **was** it special?\n2. **Did** you ever **give** up something to make someone you love happy? What **happened**?\n3. Describe your best Christmas or New Year: where **were** you, what **did** you **do**, what **did** you **eat**?\n4. Retell the story of Della and Jim from Jim's point of view: “That morning I **sold** my watch…”\n\n**Useful phrases:** At first… · Then… · When I opened it, I felt… · I didn't expect… · In the end…\n\n**Example:** Two years ago my little sister **made** me a bracelet. It **wasn't** expensive, but she **spent** a whole evening on it. When I **opened** it, I **felt** like Della with her combs!" },
            { type: "checklist", title: "Tick what you did:", items: ["I used regular and irregular past forms correctly", "I used was / were", "I used didn't + base verb", "I asked at least three Did…? questions", "I spoke for about two minutes"] },

            { type: "heading", text: "Homework", sub: "Watch the video. Then record yourself reading paragraphs 5–6, using the same marking, and send it to your teacher." },
            { type: "video", youtube: "CUATJU_CQfE", title: "Homework video" }
          ] }
      ] },

    { day: 5, title: "Home Alone: Kevin's traps", skill: "Film workbook · Two levels: A2 and B1/B2",
      cover: { src: "img/homealone/cover.png", alt: "Kevin sitting on a giant mousetrap" },
      bonus: ["img/homealone/kevin.png", "img/homealone/buzz.png", "img/homealone/van.png", "img/homealone/paint-cans.png", "img/homealone/doorknob.png", "img/homealone/burglars.png"],
      intro: "Kevin is home alone, and two burglars want to get into his house. Choose your level: the easier version is for A2, the harder version is for B1/B2. You can change your level at any time.",
      levels: [
        { id: "easy", label: "Easier", tag: "A2 · comic, workbook, traps",
          intro: "Kevin is home alone, and two burglars want to get into his house. Learn the words, watch two short clips, read Kevin's letter and invent your own trap! Your answers are saved as you go.",
          glossary: [
            { title: "Vocabulary", rows: [
              ["burglar", "грабіжник (який вламується в будинок)"], ["alarm", "сигналізація, тривога"], ["defend", "захищати"], ["trap", "пастка"], ["neighbour (US neighbor)", "сусід"],
              ["thief", "злодій"], ["sneaky", "підступний, хитрий (діє потай)"], ["clumsy", "незграбний"], ["cunning", "хитрий, підступний"], ["smart", "розумний, кмітливий"], ["greedy", "жадібний"]
            ] }
          ],
          items: [
                { type: "heading", deco: "img/homealone/kevin.png", text: "The story: a comic", sub: "Read the comic. Turn the pages with Next. Then answer the questions." },
                { type: "comic", title: "Alone for Christmas", panels: [
                  { scene: "packing", caption: "It's December. Kevin's big family is going to Paris for Christmas.", say: [{ who: "Mum", text: "Pack your bag, Kevin!" }, { who: "Kevin", text: "Nobody helps me!" }] },
                  { scene: "attic", caption: "At dinner Kevin is angry with everyone. He sleeps in the attic.", say: [{ who: "Kevin", text: "I don't need my family. I want to be alone!" }] },
                  { scene: "airport", caption: "In the morning there is no electricity. The alarm clocks don't ring! Everyone runs to the airport…", say: [{ who: "Dad", text: "Quick! We're late!" }] },
                  { scene: "alone", caption: "…but they forget Kevin! He wakes up in an empty house.", say: [{ who: "Kevin", text: "Mum? Dad? Nobody is here. Hooray! The house is mine!" }] },
                  { scene: "icecream", caption: "Kevin eats ice cream for dinner and watches TV all night.", say: [{ who: "Kevin", text: "No rules today!" }] },
                  { scene: "burglars", caption: "But two burglars, Harry and Marv, are watching the house.", say: [{ who: "Harry", text: "This family is on holiday." }, { who: "Marv", text: "Let's go in on Christmas Eve!" }] },
                  { scene: "plan", caption: "Kevin hears them. He is scared, but he is smart. He draws a plan.", say: [{ who: "Kevin", text: "This is my house. I'm going to defend it!" }] },
                  { scene: "ice", caption: "On Christmas Eve the burglars come. Kevin put water on the steps, and now they are ice.", say: [{ who: "Harry", text: "Whoa! Help!" }] },
                  { scene: "paint", caption: "Inside the house there are more traps. Two paint cans swing down the stairs.", say: [{ who: "Marv", text: "Ouch! My head!" }] },
                  { scene: "police", caption: "Kevin calls the police. They catch Harry and Marv.", say: [{ who: "Police officer", text: "You're going to prison, boys." }] },
                  { scene: "hug", caption: "On Christmas morning, Kevin's mum comes home. The family is together again.", say: [{ who: "Mum", text: "Merry Christmas, Kevin. I missed you!" }, { who: "Kevin", text: "I missed you too!" }] }
                ] },
                { type: "order", q: "Put the words in order.", answer: "The family forgot Kevin at home" },
                { type: "choice", q: "Where is Kevin's family going?", options: ["to Paris", "to London", "to the mountains"], answer: 0 },
                { type: "choice", q: "Who wants to rob Kevin's house?", options: ["two burglars, Harry and Marv", "his neighbour", "his brother"], answer: 0 },
                { type: "choice", q: "Who comes home on Christmas morning?", options: ["Kevin's mum", "the burglars", "Santa"], answer: 0 },
                { type: "choice", q: "Why doesn't the family wake up on time?", options: ["There is no electricity, so the alarm clocks don't ring.", "Kevin hides the clocks.", "They go to bed very late."], answer: 0 },
                { type: "choice", q: "How does Kevin feel when he finds the empty house?", options: ["happy", "angry", "tired"], answer: 0 },
                { type: "choice", q: "What does Kevin put on the steps outside?", options: ["water, and it becomes ice", "paint", "toy cars"], answer: 0 },

            { type: "heading", deco: "img/homealone/van.png", text: "Task 1. Vocabulary", sub: "Look at the pictures and say the words. Then match the words with their meanings." },
            { type: "gallery", pics: [{ src: "img/homealone/v1.jpg", caption: "burglar" }, { src: "img/homealone/v2.jpg", caption: "trap" }, { src: "img/homealone/v3.jpg", caption: "defend" }, { src: "img/homealone/v4.jpg", caption: "thief" }, { src: "img/homealone/v5.png", caption: "sneaky" }, { src: "img/homealone/v6.jpg", caption: "clumsy" }, { src: "img/homealone/v7.jpg", caption: "greedy" }, { src: "img/homealone/v8.jpg", caption: "smart" }, { src: "img/homealone/v9.jpg", caption: "cunning" }] },
            { type: "match", q: "People and things", pairs: [["burglar", "a person who breaks into houses to steal"], ["alarm", "a loud sound for warning"], ["defend", "to protect from danger"], ["trap", "a device or method to catch someone"], ["neighbour", "a person living next to you"]] },
            { type: "match", q: "What are they like?", pairs: [["thief", "a person who steals things"], ["sneaky", "doing things in a secret and dishonest way"], ["clumsy", "moving or acting awkwardly and carelessly"], ["cunning", "clever in planning to do something wrong"], ["smart", "intelligent, especially in tricky situations"], ["greedy", "wanting more money or things than needed"]] },

            { type: "heading", deco: "img/homealone/harry.png", text: "Task 2. Fill in the blanks", sub: "Complete the sentences with words from the list.", bank: ["trap", "burglar", "alarm", "clumsy", "smart", "neighbour", "greedy", "cunning"] },
            { type: "gap", q: "Kevin set a clever ___ to stop the burglars.", answer: ["trap"] },
            { type: "gap", q: "The ___ broke the window to get inside the house.", answer: ["burglar", "thief"] },
            { type: "gap", q: "A loud ___ scared the thieves away.", answer: ["alarm"] },
            { type: "gap", q: "The burglars were ___ and fell into Kevin's traps.", answer: ["clumsy"] },
            { type: "gap", q: "Kevin had a ___ plan to protect his home.", answer: ["smart", "cunning"] },
            { type: "gap", q: "The ___ next door heard strange noises and called the police.", answer: ["neighbour", "neighbor"] },
            { type: "gap", q: "A ___ person might steal because they want more than they need.", answer: ["greedy"] },
            { type: "gap", q: "Marv is very ___ and often trips over things.", answer: ["clumsy"] },
            { type: "gap", q: "Harry is ___ and always comes up with tricky plans.", answer: ["cunning", "sneaky"] },

            { type: "heading", deco: "img/homealone/marv.png", text: "Task 3. Odd one out", sub: "Find the word that doesn't fit in each group." },
            { type: "choice", q: "burglar, thief, robber, alarm", options: ["alarm", "burglar", "thief", "robber"], answer: 0 },
            { type: "choice", q: "sneaky, clumsy, cunning, smart", options: ["clumsy", "sneaky", "cunning", "smart"], answer: 0 },
            { type: "choice", q: "neighbour, defend, trap, thief", options: ["defend", "neighbour", "trap", "thief"], answer: 0 },
            { type: "choice", q: "greedy, clumsy, sneaky, smart", options: ["smart", "greedy", "clumsy", "sneaky"], answer: 0 },

            { type: "heading", deco: "img/homealone/kevin-face.png", text: "Task 4. Synonyms and antonyms", sub: "A synonym has the same meaning. An antonym has the opposite meaning." },
            { type: "choice", q: "A synonym for sneaky:", options: ["sly", "honest", "slow"], answer: 0 },
            { type: "choice", q: "A synonym for clumsy:", options: ["awkward", "careful", "quick"], answer: 0 },
            { type: "choice", q: "A synonym for smart:", options: ["clever", "silly", "tired"], answer: 0 },
            { type: "choice", q: "A synonym for greedy:", options: ["selfish", "generous", "kind"], answer: 0 },
            { type: "choice", q: "An antonym for sneaky:", options: ["honest", "secret", "cunning"], answer: 0 },
            { type: "choice", q: "An antonym for cunning:", options: ["naive", "clever", "sneaky"], answer: 0 },
            { type: "choice", q: "An antonym for clumsy:", options: ["graceful", "awkward", "careless"], answer: 0 },
            { type: "choice", q: "An antonym for greedy:", options: ["generous", "selfish", "hungry"], answer: 0 },

            { type: "heading", deco: "img/homealone/pizza.png", text: "Task 5. Watch and answer", sub: "Watch the short clip. Choose your answers, then talk about them with your teacher. These three questions are not marked." },
            { type: "video", youtube: "4bQ0JP6Vs_o", title: "Home Alone short clip" },
            { type: "choice", q: "What is the most likely reason the speaker mentions their age of 8 years old?", options: ["To explain why they are alone at a hotel", "To emphasize their small stature", "To highlight their maturity for their age", "To provide context for their ability to make a hotel reservation"] },
            { type: "choice", q: "Which detail suggests the speaker is exaggerating or being sarcastic?", options: ["Saying they can barely look over the camera", "Stating they have hardly touched the ground", "Referring to themselves as “Fam”", "Questioning whether a child could make a hotel reservation"] },
            { type: "choice", q: "What does the speaker's tone imply about their relationship with the person they are addressing?", options: ["They are strangers", "They are close friends", "They are family members"] },

            { type: "heading", deco: "img/homealone/envelope.png", text: "Task 6. Reading: Kevin's letter", sub: "Read Kevin's thank-you letter to Mr. Duncan, the owner of a toy store." },
            { type: "reading", text: "Dear Mr. Duncan,\n\nMy name is Kevin McCallister. I visited your toy store a few days ago and had a wonderful time there. I want to thank you for your kindness and for giving me the turtle doves. It meant a lot to me, especially since I was away from my family during Christmas.\n\nYour store is magical, and I admire how you use it to help children in need. It's inspiring to see someone so generous. You've reminded me that Christmas is not just about presents; it's about sharing and caring for others.\n\nI hope you had a wonderful Christmas, and I promise to take good care of my turtle dove. Maybe one day, I will share it with someone very special.\n\nThank you again for everything.\n\nWarm regards,\nKevin McCallister" },
            { type: "heading", text: "True or false?" },
            { type: "choice", q: "Kevin visited Mr. Duncan's toy store.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Mr. Duncan gave Kevin a Christmas card.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Kevin thought the toy store was magical.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Kevin didn't like the turtle doves.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Kevin learned that Christmas is about sharing and caring.", options: ["True", "False"], answer: 0 },
            { type: "heading", deco: "img/homealone/letter.png", text: "Answer the questions" },
            { type: "choice", q: "Who is Kevin writing the letter to?", options: ["Mr. Duncan, the toy store owner", "his mum", "Santa Claus"], answer: 0 },
            { type: "choice", q: "What gift did Kevin receive from Mr. Duncan?", options: ["turtle doves", "a toy car", "a Christmas card"], answer: 0 },
            { type: "choice", q: "What does Kevin admire about Mr. Duncan?", options: ["He uses his store to help children in need.", "He sells very cheap toys.", "He has a very big store."], answer: 0 },
            { type: "choice", q: "What promise does Kevin make in the letter?", options: ["To take good care of his turtle dove", "To visit the store every day", "To buy a present for Mr. Duncan"], answer: 0 },
            { type: "write", q: "Why was Kevin away from his family during Christmas? Write what you know from the film." },

            { type: "heading", deco: "img/homealone/paint-cans.png", text: "Task 7. Kevin's traps", sub: "Watch the video of Kevin's traps." },
            { type: "video", youtube: "yv2V4lF6ZHI", title: "Kevin's traps" },
            { type: "picture", src: "img/homealone/traps-poster.jpg", alt: "Poster: Happy New Year, ya filthy animal! Drawings of Kevin's traps: hot iron, fan feathers, BB gun, blow torch, tarantula, hot door knob, fire crackers, paint cans, big nail", caption: "Kevin's traps. Which ones can you see in the video?" },
            { type: "match", q: "Match each trap with its effect on the burglars.", pairs: [["hot doorknob", "burns Harry's hand"], ["icy stairs", "the burglar falls backward onto the icy steps"], ["swinging paint cans", "knock both burglars over"], ["tar-covered stair", "Marv loses his shoes and steps on a nail"]] },
            { type: "match", q: "Put the traps in the order they happen in the video.", pairs: [["Marv steps on a nail.", "3rd"], ["The burglars slip on icy stairs.", "1st"], ["Paint cans swing down the stairs.", "4th"], ["Kevin heats the doorknob.", "2nd"]] },

            { type: "heading", deco: "img/homealone/fireworks.png", text: "Task 8. Create your own trap", sub: "Kevin used everyday household things to make clever traps. Now it's your turn! Imagine you are protecting your house. Use the equipment below to invent your own trap.", bank: ["buckets", "ropes", "glue", "marbles", "chairs", "paint", "flour"] },
            { type: "gallery", small: true, pics: [{ src: "img/homealone/eq-bucket.png", caption: "buckets" }, { src: "img/homealone/eq-rope.png", caption: "ropes" }, { src: "img/homealone/eq-glue.png", caption: "glue" }, { src: "img/homealone/eq-marbles.png", caption: "marbles" }, { src: "img/homealone/eq-chairs.png", caption: "chairs" }, { src: "img/homealone/eq-paint.png", caption: "paint" }, { src: "img/homealone/eq-flour.png", caption: "flour" }] },
            { type: "reading", text: "Example trap: Sticky Surprise\n\nItems used: glue, flour and a bucket.\n\nHow it works: Put a bucket of glue on top of a door. When the burglar opens the door, the bucket tips over and pours glue all over them. Put flour on the floor, so they stick to the ground when they try to walk.\n\nResult: The burglar gets covered in glue and stuck to the floor. It's impossible to move!" },
            { type: "picture", src: "img/homealone/burglars.png", alt: "Cartoon of the two burglars and Kevin", caption: "The burglars are coming! Is your trap ready?" },
            { type: "picture", src: "img/homealone/battle-plan.png", alt: "Kevin's battle plan: a drawing of the house with heavy cans, tar, ice, fire, glue, toy cars, feathers and a fan", caption: "Kevin's battle plan. Draw your own on paper!" },
            { type: "write", q: "What is the name of your trap?" },
            { type: "write", q: "What items do you need for it?" },
            { type: "write", q: "Describe step by step how the trap works. Use First, Then, After that, Finally." },
            { type: "write", q: "What will happen to the burglar?" }
          ] },
        { id: "hard", label: "Harder", tag: "B1/B2 · film language, grammar, Christmas words",
          intro: "Words and phrases the characters really use, advanced grammar from the film's dialogue, the plot, Christmas vocabulary and some surprising facts. Watch the clips with the links. Your answers are saved as you go.",
          glossary: [
            { title: "Rude words from the film (don't use them with your teacher!)", rows: [
              ["puke breath", "someone whose breath smells bad (very rude)"], ["cheek face", "an unpleasant person (rude)"], ["moron", "a very stupid person (rude)"], ["scum", "a very bad, immoral person (rude)"],
              ["cheapskate", "a person who hates spending money"], ["egghead", "a person who is too clever, a nerd"], ["jerk", "a stupid or unkind person, usually a man"], ["dummy", "a stupid or silly person"], ["wimp", "a person who is not brave"],
              ["to act up", "to behave badly (about a child)"], ["to dump on someone", "to criticise someone or treat them badly"], ["to wet the bed", "to pee in bed at night"]
            ] },
            { title: "Christmas words and useful phrases", rows: [
              ["a wreath", "a ring of leaves and flowers, often on a door"], ["a nativity scene", "figures that show the birth of Jesus"], ["eggnog", "a Christmas drink of milk, sugar and eggs"], ["a sledge", "you ride it on snow"], ["a stocking", "a big sock for Christmas presents"],
              ["Christmas ball ornaments", "round decorations for the tree"], ["tinsel", "long shiny strips for decoration"], ["to sleep in", "to sleep later than usual"], ["on the button", "exactly on time"], ["Beat it!", "Go away!"],
              ["ridiculous", "stupid, silly, worth laughing at"], ["Give it a shot!", "Try it!"], ["You name it!", "everything you can think of"]
            ] }
          ],
          items: [
            { type: "heading", deco: "img/homealone/van.png", text: "Task 1. Start with the words", sub: "Learn the film's words with flashcards first." },
            { type: "links", links: [{ href: "https://quizlet.com/547615735/home-alone-1-flash-cards/?x=1jqt", text: "Home Alone flashcards on Quizlet" }] },

            { type: "heading", deco: "img/homealone/kevin-face.png", text: "Task 2. Unscramble the words", sub: "All the words are in the word list (open “Word lists for this lesson”). Write them without spaces." },
            { type: "gap", q: "ebtahperuk", answer: ["pukebreath", "puke breath", "puke-breath"] },
            { type: "gap", q: "acfeheekc", answer: ["cheekface", "cheek face", "cheek-face"] },
            { type: "gap", q: "noorm", answer: ["moron"] },
            { type: "gap", q: "katespchea", answer: ["cheapskate"] },
            { type: "gap", q: "gedheag", answer: ["egghead"] },
            { type: "gap", q: "krej", answer: ["jerk"] },
            { type: "gap", q: "pwmi", answer: ["wimp"] },

            { type: "heading", deco: "img/homealone/marv.png", text: "Task 3. Fill in the gaps", sub: "Use the words from the list. Some words can be used more than once.", bank: ["wimp", "puke", "moron", "cheapskate", "egghead", "jerk", "face", "dummy", "scum", "act up", "dump on", "wet the bed"] },
            { type: "gap", q: "You spilled juice on my new jumper, you ___!", answer: ["moron", "jerk", "dummy"] },
            { type: "gap", q: "Get away from me, ___ breath! Go and brush your teeth.", answer: ["puke"] },
            { type: "gap", q: "Stop calling me names, cheek ___!", answer: ["face"] },
            { type: "gap", q: "My grandad is such a ___ that he wraps last year's presents again.", answer: ["cheapskate"] },
            { type: "gap", q: "I'm not a ___! I can sleep with the lights off.", answer: ["wimp"] },
            { type: "gap", q: "At my school, if you read in the break, they called you an ___.", answer: ["egghead"] },
            { type: "gap", q: "The burglars are the worst kind of people. They are ___.", answer: ["scum"] },
            { type: "gap", q: "Little children often ___ when they are tired.", answer: ["act up"] },
            { type: "gap", q: "Why does everyone always ___ me? It's not fair!", answer: ["dump on"] },
            { type: "gap", q: "My little brother is five and he sometimes still ___.", answer: ["wets the bed"] },

            { type: "heading", deco: "img/homealone/pizza.png", text: "Task 4. Watch: the family dinner", sub: "Watch Clip 1: the evening before the trip, when everyone is angry with Kevin. Then answer." },
            { type: "links", links: [{ href: "https://drive.google.com/file/d/1PpqvTcZ5WNQZYdTVnd6VblfG0PI0vDJr/view", text: "Clip 1: the family dinner" }] },
            { type: "choice", q: "Why does the fight at dinner start?", options: ["Kevin thinks Buzz ate his pizza on purpose.", "Kevin broke a window.", "Kevin didn't pack his suitcase."], answer: 0 },
            { type: "choice", q: "What does Kevin's mum tell him to do?", options: ["go upstairs", "say sorry to everyone", "clean the kitchen"], answer: 0 },
            { type: "choice", q: "How does Kevin feel at the end of the scene?", options: ["Everyone is against him.", "Happy and excited about Paris.", "Sorry for what he did."], answer: 0 },
            { type: "write", q: "Kevin says he is the only one who always gets blamed. Do you think that's fair? Why or why not?" },

            { type: "heading", deco: "img/homealone/envelope.png", text: "Task 5. Read the dialogue and fill in the gaps", sub: "A family evening before a holiday (our own dialogue, like the scene in Clip 1).", bank: ["jerk", "dummy", "wets the bed", "dumped", "moron", "acting up", "either", "should", "would", "mean"] },
            { type: "reading", text: "Mum: Tom, get off your sister! What's the matter with you?\nTom: She started it! She took the last piece of cake.\nSister: You're such a (1) ___!\nMum: Tom, go to your room. Now.\nTom: Why is everybody always (2) ___ on me?\nDad: There are ten people in this house, and you're the only one (3) ___.\nTom: I don't want to share a room with Max. He still (4) ___!\nMum: Don't be (5) ___. He's four.\nTom: Nobody listens to me. I (6) ___ ask Santa for a new family.\nMum: You don't (7) ___ that.\nTom: I do! I wish they (8) ___ all disappear. And I don't want to see you (9) ___!\nSister: Good night, you little (10) ___." },
            { type: "gap", q: "(1) You're such a ___!", answer: ["jerk", "moron", "dummy"] },
            { type: "gap", q: "(2) Why is everybody always ___ on me?", answer: ["dumped", "dumping"] },
            { type: "gap", q: "(3) you're the only one ___.", answer: ["acting up"] },
            { type: "gap", q: "(4) He still ___!", answer: ["wets the bed"] },
            { type: "gap", q: "(5) Don't be ___. He's four.", answer: ["mean"] },
            { type: "gap", q: "(6) I ___ ask Santa for a new family.", answer: ["should"] },
            { type: "gap", q: "(7) You don't ___ that.", answer: ["mean"] },
            { type: "gap", q: "(8) I wish they ___ all disappear.", answer: ["would"] },
            { type: "gap", q: "(9) I don't want to see you ___!", answer: ["either"] },
            { type: "gap", q: "(10) Good night, you little ___.", answer: ["moron", "dummy", "jerk"] },

            { type: "heading", deco: "img/homealone/harry.png", text: "Task 6. Rude words in the film", sub: "The McCallister kids are not very polite to each other! Choose the right word.", bank: ["wimp", "cheapskate", "egghead", "jerk", "moron", "dummy"] },
            { type: "choice", q: "My uncle never pays for anything. He's such a ___.", options: ["cheapskate", "wimp", "egghead"], answer: 0 },
            { type: "choice", q: "“I'm not a ___! I'm not scared of anything!”", options: ["wimp", "cheapskate", "jerk"], answer: 0 },
            { type: "choice", q: "At my old school, if you liked books and maths, the others called you an ___.", options: ["egghead", "dummy", "wimp"], answer: 0 },
            { type: "choice", q: "He pushed in front of everyone in the queue. What a ___!", options: ["jerk", "egghead", "wimp"], answer: 0 },
            { type: "choice", q: "Which word is about breath that smells bad?", options: ["puke breath", "cheek face", "scum"], answer: 0 },
            { type: "match", q: "Match the phrasal verbs and phrases with their meanings.", pairs: [["to act up", "to behave badly"], ["to dump on someone", "to criticise someone unfairly"], ["to wet the bed", "to pee in bed at night"]] },

            { type: "heading", deco: "img/homealone/pizza.png", text: "Task 7. Watch more clips", sub: "Watch Clips 2 and 3 from the workbook (they open in Google Drive) and the traps scene. Then do Tasks 8 and 9." },
            { type: "links", links: [
              { href: "https://drive.google.com/file/d/1v_klVH_cF12-WlE0mT-GyYY-_3lIxqp9/view", text: "Clip 2" },
              { href: "https://drive.google.com/file/d/1bxnJqoSYdWs5rBuyTaoPbj6bvBqeEyru/view", text: "Clip 3" }
            ] },
            { type: "video", youtube: "yv2V4lF6ZHI", title: "Kevin's traps" },

            { type: "heading", deco: "img/homealone/kevin-face.png", text: "Task 8. The plot: true or false?", sub: "Think about the whole film." },
            { type: "choice", q: "The family is flying to Paris for Christmas.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "The family wakes up late because of a power cut.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Kevin's mum gets home in a polka band's van, not by plane.", options: ["True", "False"], answer: 0 },
            { type: "choice", q: "Kevin is never afraid of his neighbour, old Marley.", options: ["True", "False"], answer: 1 },
            { type: "choice", q: "Kevin takes a toothbrush from a shop without paying, by accident.", options: ["True", "False"], answer: 0 },
            { type: "heading", text: "Choose the correct option" },
            { type: "choice", q: "What do the burglars call themselves?", options: ["the Wet Bandits", "the Sticky Bandits", "the Silver Bandits"], answer: 0 },
            { type: "choice", q: "Where does Kevin really talk to old Marley for the first time?", options: ["in a church", "at the airport", "in a shop"], answer: 0 },
            { type: "choice", q: "What tool do burglars often use to force doors open?", options: ["a crowbar", "a hammer", "a screwdriver"], answer: 0 },
            { type: "choice", q: "What do people often drink in the USA at Christmas?", options: ["eggnog", "a mojito", "lemonade"], answer: 0 },

            { type: "heading", deco: "img/homealone/marv.png", text: "Task 9. New grammar", sub: "Match each sentence with the grammar it shows." },
            { type: "match", q: "Which structure is it?", pairs: [
              ["If I lived alone, I would eat pizza every day.", "second conditional (unreal)"],
              ["If you call the police, they will come.", "first conditional (possible future)"],
              ["I wish my brothers would stop teasing me.", "wish + would (annoying behaviour)"],
              ["We were supposed to leave at eight.", "be supposed to (what was expected)"],
              ["By Christmas Day, Mum will have got home.", "future perfect (finished by a future time)"],
              ["You locked the door, didn't you?", "tag question (checking information)"],
              ["“I don't like spiders.” “Me neither!”", "agreeing with a negative sentence"],
              ["The burglars must have seen the empty house.", "past modal of deduction"],
              ["I shouldn't have shouted at my mum.", "criticising a past action"],
              ["You'd better call the police now.", "had better (strong advice)"],
              ["We're having the time of our lives!", "enjoying something very much"]
            ] },
            { type: "heading", text: "Use the grammar" },
            { type: "choice", q: "If Kevin's family ___ him, they wouldn't have flown to Paris.", options: ["had noticed", "noticed", "would notice"], answer: 0 },
            { type: "choice", q: "The family ___ have counted the children more carefully.", options: ["should", "must", "might"], answer: 0 },
            { type: "choice", q: "Harry and Marv ___ have known the house was empty. All the lights were off.", options: ["must", "shouldn't", "can't"], answer: 0 },
            { type: "choice", q: "You ___ lock the doors before you go to bed.", options: ["'d better", "'d better to", "better had"], answer: 0 },
            { type: "choice", q: "Kevin's mum ___ be in Paris until tomorrow, but she came home early.", options: ["was supposed to", "is supposed", "was suppose to"], answer: 0 },
            { type: "choice", q: "By the time the police arrive, Kevin ___ the burglars.", options: ["will have stopped", "will stop", "has stopped"], answer: 0 },
            { type: "choice", q: "You aren't scared, ___?", options: ["are you", "aren't you", "do you"], answer: 0 },
            { type: "choice", q: "“I'm not going to the basement.” “___!”", options: ["Me neither", "Me too", "So am I"], answer: 0 },
            { type: "choice", q: "I wish my sister ___ my things without asking!", options: ["wouldn't take", "doesn't take", "won't take"], answer: 0 },
            { type: "heading", text: "Open the brackets", sub: "Write the correct form of the verb." },
            { type: "gap", q: "You'd better ___ (not/touch) the oven. It's hot!", answer: ["not touch"] },
            { type: "gap", q: "We shouldn't ___ (leave) the windows open last night.", answer: ["have left"] },
            { type: "gap", q: "If I ___ (have) a big garden, I would build a huge snowman.", answer: ["had"] },
            { type: "gap", q: "Look at us! We ___ (have) a great time on the ice rink.", answer: ["are having", "'re having"] },
            { type: "gap", q: "If it ___ (snow) tomorrow, we'll go sledging.", answer: ["snows"] },
            { type: "gap", q: "I wish the dog next door ___ (stop) barking at night.", answer: ["would stop"] },
            { type: "gap", q: "“I can't ski.” “Me ___! Let's learn together.”", answer: ["neither"] },
            { type: "gap", q: "Your parents are in Paris, ___ they?", answer: ["aren't"] },
            { type: "gap", q: "You like gingerbread, ___ you?", answer: ["don't"] },
            { type: "gap", q: "The cookies are gone. The dog might ___ (eat) them.", answer: ["have eaten"] },
            { type: "heading", text: "Match the halves of the sentences" },
            { type: "match", q: "Match.", pairs: [["If I lived near the sea,", "I would swim every day."], ["We're having", "a brilliant holiday so far."], ["I wish my phone", "would stop freezing."], ["“I'm not hungry.”", "“Me neither.”"], ["He plays the guitar,", "doesn't he?"], ["You can go out", "if you finish your homework."], ["Someone must have", "eaten the last cookie."], ["By New Year, I will have read", "five books."]] },
            { type: "heading", text: "Choose the correct option" },
            { type: "choice", q: "I wish my little brother ___ singing the same song.", options: ["would stop", "would stopped", "stops"], answer: 0 },
            { type: "choice", q: "What time ___ be at the airport?", options: ["are we supposed to", "are we suppose to", "we supposed"], answer: 0 },
            { type: "choice", q: "If I were you, I ___ eat so many sweets before dinner.", options: ["wouldn't", "won't", "don't"], answer: 0 },
            { type: "choice", q: "By the time you arrive, I ___ the table.", options: ["will have laid", "laid", "have lay"], answer: 0 },
            { type: "choice", q: "___ new here, aren't you?", options: ["You're", "Are you", "Do you"], answer: 0 },
            { type: "choice", q: "“Where are my keys?” “I don't know. You ___ them at school.”", options: ["might have left", "must left", "mustn't have"], answer: 0 },
            { type: "choice", q: "If the shop ___ open, we ___ buy the tree tomorrow.", options: ["is; will", "will be; will", "will be; —"], answer: 0 },
            { type: "write", q: "Write two sentences about the film: one with “should have” and one with “must have”." },

            { type: "heading", deco: "img/homealone/envelope.png", text: "Task 10. More vocabulary: Christmas and useful phrases" },
            { type: "gallery", pics: [{ src: "img/xmas/wreath.png", caption: "wreath" }, { src: "img/xmas/stocking.png", caption: "stocking" }, { src: "img/xmas/tree.png", caption: "ornaments" }, { src: "img/xmas/cocoa.png", caption: "eggnog?" }] },
            { type: "match", q: "Match the Christmas words with their meanings.", pairs: [["a wreath", "a ring of leaves, often on a door"], ["a nativity scene", "figures that show the birth of Jesus"], ["eggnog", "a drink of milk, sugar and eggs"], ["a sledge", "you ride it on snow"], ["a stocking", "a big sock for presents"], ["tinsel", "long shiny strips for decoration"]] },
            { type: "match", q: "Match the phrases with their meanings.", pairs: [["We slept in.", "We woke up late."], ["On the button!", "Exactly on time!"], ["Beat it!", "Go away!"], ["This is ridiculous!", "This is so silly!"], ["Give it a shot!", "Try it!"], ["You name it!", "and everything else"]] },
            { type: "choice", q: "The bus came at 8:00 ___. Not a minute late!", options: ["on the button", "you name it", "give it a shot"], answer: 0 },
            { type: "choice", q: "It's Saturday, so we ___ until eleven.", options: ["slept in", "beat it", "acted up"], answer: 0 },
            { type: "choice", q: "The shop sells everything: toys, food, clothes, ___!", options: ["you name it", "beat it", "on the button"], answer: 0 },
            { type: "choice", q: "You've never tried ice skating? ___!", options: ["Give it a shot", "Beat it", "This is ridiculous"], answer: 0 },
            { type: "match", q: "Match the words with the pictures.", images: true, pairs: [["img/xmas/wreath.png", "wreath"], ["img/xmas/stocking.png", "stocking"], ["img/xmas/tree.png", "Christmas tree with ornaments"], ["img/xmas/candle.png", "candle"]] },
            { type: "heading", text: "Fill in the gaps with the phrases", bank: ["Now beat it", "you name it", "give it a shot", "ridiculous", "slept in", "on the button", "silver tuna", "you dope"] },
            { type: "gap", q: "I told you, don't bother me. ___!", answer: ["Now beat it", "beat it"] },
            { type: "gap", q: "The market sells toys, sweets, decorations, ___.", answer: ["you name it"] },
            { type: "gap", q: "This film is great, I promise. Just ___!", answer: ["give it a shot"] },
            { type: "gap", q: "Hiding under the bed from a cat? That's ___!", answer: ["ridiculous"] },
            { type: "gap", q: "Oh no, it's 10 a.m.! We ___!", answer: ["slept in"] },
            { type: "gap", q: "The train leaves at 8:00 ___.", answer: ["on the button"] },
            { type: "gap", q: "This house is the best one on the street. It's the ___.", answer: ["silver tuna"] },
            { type: "gap", q: "Watch out, ___! You almost fell over the box.", answer: ["you dope"] },
            { type: "heading", text: "Find the spelling mistakes", sub: "Each sentence has one spelling mistake. Write the word correctly." },
            { type: "gap", q: "He's not very clever. He's a complete morron.", answer: ["moron"] },
            { type: "gap", q: "It's ridicolos to expect a baby to read!", answer: ["ridiculous"] },
            { type: "gap", q: "My uncle is such a cheepskate that he never buys presents.", answer: ["cheapskate"] },
            { type: "gap", q: "I'm such a weemp when it comes to spiders.", answer: ["wimp"] },
            { type: "gap", q: "We hung a big reeth on the front door.", answer: ["wreath"] },
            { type: "gap", q: "There is gold tinsle all over the tree.", answer: ["tinsel"] },
            { type: "heading", text: "Find the words", sub: "Tap the first letter, then the last letter of each word." },
            { type: "wordsearch", q: "Find the 10 words.", grid: ["MNATODMNUAPWBF", "WGDHPOMSMSIINP", "DUCMKPBOCGLMAS", "WMWHEEMLITCPTS", "RKLREKFOCYEKII", "RIFBEACWRTNBVL", "HWDMIAPPYOOEIV", "BYBIRLTSGENJTE", "UEYOCDFHKOMEYR", "EBOKEUPWFASRPT", "RLRIKRLNEDTKNU", "TFYRLFCORISETN", "SMCMUBKMUTIRIA", "KLTINSELYSFUAR"], words: ["DOPE", "JERK", "CHEAPSKATE", "RIDICULOUS", "TINSEL", "WIMP", "NATIVITY", "MORON", "SILVERTUNA", "WREATH"] },

            { type: "heading", deco: "img/homealone/fireworks.png", text: "Task 11. Interesting facts about the film", sub: "Read and answer." },
            { type: "reading", text: "• Home Alone came out in 1990 and became one of the most successful family comedies ever.\n• The actor who played Kevin, Macaulay Culkin, was about ten years old during filming. His real younger brother appears in the film as Kevin's cousin.\n• The film Kevin watches on TV, with the famous gangster lines, is not a real old film: it was made especially for Home Alone.\n• The McCallisters' house is a real house near Chicago, and it is now a popular place for fans to visit.\n• The tarantula in the film was a real spider." },
            { type: "choice", q: "When did the film come out?", options: ["in 1990", "in 2000", "in 1980"], answer: 0 },
            { type: "choice", q: "The gangster film Kevin watches on TV…", options: ["was made especially for Home Alone", "is a famous old film", "is a real news programme"], answer: 0 },
            { type: "choice", q: "Who played Kevin's cousin?", options: ["Macaulay Culkin's real brother", "the director's son", "a famous singer"], answer: 0 },
            { type: "choice", q: "The tarantula was…", options: ["a real spider", "a toy", "made by a computer"], answer: 0 },

            { type: "heading", deco: "img/homealone/burglars.png", text: "Task 12. Your turn", sub: "Write, then talk about it with your teacher." },
            { type: "write", q: "If you were home alone for three days, what would you do? Use the second conditional." },
            { type: "write", q: "What should Kevin's parents have done differently? Use “should have” / “shouldn't have”." },
            { type: "write", q: "Which character do you like most, and why?" }
          ] }

      ] },

    { day: 6, title: "A Christmas Carol", skill: "Film workbook · Vocabulary, watching and speaking",
      intro: "Ebenezer Scrooge loves money and hates Christmas, until three spirits visit him one night. Learn the words, watch the film part by part with your teacher, and answer the questions. Your answers are saved as you go.",
      glossary: [
        { title: "Words", rows: [
          ["generous", "щедрий"], ["selfish", "егоїстичний"], ["ghost", "привид"], ["regret", "жаль"], ["kindness", "доброта"],
          ["Christmas spirit", "Різдвяний дух"], ["forgiveness", "прощення"], ["transformation", "перетворення"], ["charity", "благодійність"]
        ] }
      ],
      items: [
        { type: "heading", text: "Task 1. Learn the words", sub: "Look at the pictures and say each word." },
        { type: "gallery", pics: [{ src: "img/carol/generous.png", caption: "generous – щедрий" }, { src: "img/carol/selfish.png", caption: "selfish – егоїстичний" }, { src: "img/carol/ghost.png", caption: "ghost – привид" }, { src: "img/carol/regret.png", caption: "regret – жаль" }, { src: "img/carol/kindness.png", caption: "kindness – доброта" }, { src: "img/carol/spirit.png", caption: "Christmas spirit – Різдвяний дух" }, { src: "img/carol/forgiveness.png", caption: "forgiveness – прощення" }, { src: "img/carol/transformation.png", caption: "transformation – перетворення" }, { src: "img/carol/charity.png", caption: "charity – благодійність" }] },

        { type: "heading", text: "Task 2. Words and meanings", sub: "Match each word with its meaning." },
        { type: "match", q: "Match.", pairs: [
          ["generous", "happy to give money, time or help to others"],
          ["selfish", "thinking only about yourself"],
          ["ghost", "the spirit of a dead person that people can see"],
          ["regret", "feeling sorry about something you did or didn't do"],
          ["kindness", "being friendly and caring to other people"],
          ["Christmas spirit", "the happy, loving feeling of the Christmas season"],
          ["forgiveness", "stopping being angry with someone who did something wrong"],
          ["transformation", "a big change, usually for the better"],
          ["charity", "helping people in need without wanting anything back"]
        ] },

        { type: "heading", text: "Task 3. Your sentences", sub: "Write one sentence with each word." },
        { type: "write", q: "generous" }, { type: "write", q: "selfish" }, { type: "write", q: "ghost" },
        { type: "write", q: "regret" }, { type: "write", q: "kindness" }, { type: "write", q: "Christmas spirit" },
        { type: "write", q: "forgiveness" }, { type: "write", q: "transformation" }, { type: "write", q: "charity" },

        { type: "heading", text: "Task 4. Before we start", sub: "Answer in full sentences." },
        { type: "write", q: "What do you usually do at Christmas?" },
        { type: "write", q: "What do you like most about Christmas?" },
        { type: "write", q: "What does “Christmas spirit” mean to you?" },

        { type: "heading", text: "Task 5. The story in short", sub: "Complete the text with the words.", bank: ["kindness", "ghost", "generous", "selfish", "regret", "forgiveness", "Christmas spirit", "charity"] },
        { type: "reading", text: "**A Christmas Carol** is a film based on a book by Charles Dickens. It is about Ebenezer Scrooge, an old man who loves money and hates Christmas." },
        { type: "gap", q: "Scrooge is a cold, ___ man who thinks only about money.", answer: ["selfish"] },
        { type: "gap", q: "One night, the ___ of his dead business partner, Marley, visits him.", answer: ["ghost"] },
        { type: "gap", q: "Three spirits show him his past, other people's problems, and a sad future full of ___.", answer: ["regret"] },
        { type: "gap", q: "Scrooge learns that ___ (being nice to people) is very important.", answer: ["kindness"] },
        { type: "gap", q: "He also learns about ___: saying “it's OK” when people make mistakes.", answer: ["forgiveness"] },
        { type: "gap", q: "In the end, he feels the ___ for the first time in years.", answer: ["Christmas spirit"] },
        { type: "gap", q: "He becomes ___ and gives money and presents to others.", answer: ["generous"] },
        { type: "gap", q: "He starts helping poor people and gives money to ___.", answer: ["charity"] },

        { type: "heading", text: "Task 6. Watch: the first 15 minutes", sub: "Watch the beginning of the film with your teacher, or open the link. Then put the events in order." },
        { type: "links", links: [{ href: "https://qrfy.io/sAXTGNo3il", text: "Watch the film (link from the workbook)" }] },
        { type: "match", q: "What happens 1st, 2nd, 3rd…?", pairs: [
          ["Two men come to ask for money for poor people.", "7th"],
          ["Scrooge leaves Marley's funeral. He isn't sad at all.", "2nd"],
          ["His nephew Fred comes to say “Merry Christmas!”", "5th"],
          ["Marley dies. Scrooge signs the paper about his death.", "1st"],
          ["Scrooge counts money in his cold, dark office.", "4th"],
          ["Scrooge laughs at Fred and says no to his dinner invitation.", "6th"],
          ["Scrooge says no: poor people can go to prisons and workhouses.", "8th"],
          ["Seven years pass. It is Christmas Eve in London.", "3rd"]
        ] },

        { type: "heading", text: "Task 7. Let's talk!", sub: "Talk about these questions with your teacher. Give reasons." },
        { type: "reading", text: "1. Do you know anyone like Scrooge in real life? What would you think of a person like him?\n2. Scrooge thinks Christmas is a waste of time. Do you agree? Why or why not?\n3. Scrooge doesn't give money to the poor. Can you understand him, or is he wrong?\n4. Fred invites Scrooge to dinner every year. Would you keep inviting him? Why?\n5. What does Christmas mean to you? How is it different from Scrooge's idea of Christmas?\n6. Are people born like Scrooge, or does life make them like that?" },

        { type: "heading", text: "Task 8. Watch: minutes 15 to 30", sub: "True or false?" },
        { type: "choice", q: "The ghost of Jacob Marley visits Scrooge.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Marley says that two spirits will visit Scrooge.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "Scrooge is happy to listen to Marley and says thank you.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "Marley's chains are made of the things he loved in life, like money boxes and locks.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Marley says Scrooge can't change his future.", options: ["True", "False"], answer: 1 },

        { type: "heading", text: "Task 9. Let's talk!" },
        { type: "reading", text: "1. Imagine you see a ghost like Scrooge did. How would you feel? Would you believe it?\n2. Marley says three spirits will come. What should Scrooge do now?" },

        { type: "heading", text: "Task 10. Watch: minutes 30 to 45", sub: "True or false?" },
        { type: "choice", q: "The Ghost of Christmas Past looks like a small, shining child.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Scrooge sees himself as a young boy, alone at Christmas.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Scrooge is happy to see his young self having fun at Christmas.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The ghost takes Scrooge to Fezziwig's happy Christmas party.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "At the party, young Scrooge dances with Belle, the girl he wants to marry.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Old Scrooge feels only joy when he watches his past.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "Scrooge sees a memory where money is more important to him than Belle.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Scrooge tries to stop Belle, but she leaves and doesn't listen.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Scrooge isn't sad at all when Belle leaves him.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The Ghost of Christmas Past disappears after showing Scrooge his young days.", options: ["True", "False"], answer: 1 },

        { type: "heading", text: "Task 11. Let's talk!" },
        { type: "reading", text: "1. How does Scrooge feel when he sees himself as a boy? Is he sorry about his choices? Why?\n2. Why did Scrooge and Belle break up? Was money the only reason?" },

        { type: "heading", text: "Task 12. Watch: minutes 45 to 60", sub: "Choose the correct answer." },
        { type: "choice", q: "What does the Ghost of Christmas Present show Scrooge about the Cratchit family?", options: ["They are rich and live in a big house.", "They are angry and fight all the time.", "They are poor, but they are full of love and happiness.", "They are having Christmas without Scrooge."], answer: 2 },
        { type: "choice", q: "How does Scrooge feel when he sees that Tiny Tim is ill?", options: ["He doesn't care.", "He feels guilty and worried about Tim.", "He laughs at Tim.", "He wants to go back to his office."], answer: 1 },
        { type: "choice", q: "What is the ghost's warning about Scrooge's future?", options: ["He will be rich forever.", "More ghosts will visit him.", "People will love him for his kindness.", "He will die alone and nobody will love him, like Marley."], answer: 3 },
        { type: "choice", q: "How does Scrooge feel when he watches the Cratchits' Christmas?", options: ["Angry and upset", "Warm, and he feels sorry for them", "Jealous of them", "Nothing at all"], answer: 1 },
        { type: "choice", q: "What does the ghost say about Tiny Tim's future?", options: ["Tim will die if nothing changes.", "Tim will grow up healthy and successful.", "Tim will become a great leader.", "Someone will take Tim away from his family."], answer: 0 },

        { type: "heading", text: "Task 13. Watch: 1:02 to 1:03", sub: "Listen and complete Scrooge's words to the last ghost. (These lines come from Dickens's book.)" },
        { type: "gap", q: "“Am I in the presence of the ___ of Christmas Yet to Come?”", answer: ["Ghost"] },
        { type: "gap", q: "“You're about to ___ me shadows of the things…”", answer: ["show"] },
        { type: "gap", q: "“…that have not ___, …”", answer: ["happened"] },
        { type: "gap", q: "“…but will ___.”", answer: ["happen"] },
        { type: "gap", q: "“Is that so, ___?”", answer: ["Spirit"] },
        { type: "gap", q: "“___ of the Future, I fear you more than any spectre I have seen.”", answer: ["Ghost"] },
        { type: "gap", q: "“But I know your ___ is to do me good.”", answer: ["purpose"] },
        { type: "gap", q: "“I ___ to bear your company. Lead on.” (2 words)", answer: ["am prepared"] },
        { type: "gap", q: "“The ___ is waning fast.”", answer: ["night"] },
        { type: "gap", q: "“It's precious ___ to me.”", answer: ["time"] },
        { type: "gap", q: "“Lead on, ___.”", answer: ["Spirit"] },

        { type: "heading", text: "Task 14. What happens next?", sub: "Before you watch the last part, write your predictions." },
        { type: "write", q: "What do you think the last ghost shows Scrooge? How does the story end?" },

        { type: "heading", text: "Task 15. Watch to the end", sub: "Answer the questions. Then talk about them with your teacher." },
        { type: "write", q: "Nobody cares that Scrooge is dead. How does he feel when he sees this? Does it make him want to change?" },
        { type: "write", q: "The Cratchit family are sad about Tiny Tim. What does Scrooge learn from this?" },
        { type: "write", q: "Does Scrooge really want to change, or is he just afraid of his future?" },
        { type: "write", q: "Scrooge wakes up on Christmas morning and understands he can still change. How does he feel?" },
        { type: "write", q: "Imagine you get a second chance, like Scrooge. What would you do?" },
        { type: "write", q: "Why does Scrooge change so fast, from mean to kind?" },
        { type: "write", q: "How will the Cratchit family feel when Scrooge is kind to them?" },
        { type: "write", q: "What does the story teach us about changing ourselves?" },
        { type: "write", q: "Will Scrooge stay kind, or will he become greedy again? Why?" },
        { type: "write", q: "What is the most important lesson of the story for you?" }
      ] },

    { day: 7, title: "Little deer", skill: "Grammar · Present simple or continuous",
      intro: "Choose or write the right form.",
      items: [
        { type: "choice", q: "Deer ___ grass and leaves.", options: ["eat", "are eating"], answer: 0 },
        { type: "choice", q: "Look! A little deer ___ in the snow.", options: ["is sleeping", "sleeps"], answer: 0 },
        { type: "choice", q: "In winter, many animals ___ less.", options: ["move", "are moving"], answer: 0 },
        { type: "gap", q: "Shh! The baby deer ___ (sleep) right now.", answer: ["is sleeping", "'s sleeping"] },
        { type: "gap", q: "Reindeer ___ (live) in cold countries.", answer: ["live"] },
        { type: "choice", q: "What ___ you doing at the moment?", options: ["are", "do", "is"], answer: 0 }
      ] },

    { day: 8, title: "Last night by candlelight", skill: "Grammar · Past simple",
      intro: "Match the verbs and write the past forms.",
      items: [
        { type: "match", q: "Match each verb with its past form.", pairs: [["buy", "bought"], ["make", "made"], ["give", "gave"], ["eat", "ate"]] },
        { type: "gap", q: "Last night we ___ (light) a candle and read stories.", answer: ["lit", "lighted"] },
        { type: "gap", q: "My grandma ___ (make) a cake for us yesterday.", answer: ["made"] },
        { type: "gap", q: "We ___ (not go) out because it was cold.", answer: ["didn't go", "did not go"] },
        { type: "choice", q: "___ you buy any presents last weekend?", options: ["Did", "Do", "Were"], answer: 0 },
        { type: "order", q: "Put the words in order.", answer: "I bought a new candle" }
      ] },

    { day: 9, title: "Christmas films worth watching", skill: "Reading a film blog · Film opinions · but, although, despite…",
      intro: "A blogger writes about the only Christmas films she thinks are worth watching. Read her opinions, learn useful words for talking about films, and learn how to say “It's not a good film, but I love it”. Then defend your favourite Christmas film! The article is for higher levels, so don't worry about every word: you only need the writer's opinion.",
      glossary: [
        { title: "Phrases from the article", rows: [
          ["give something too much slack", "бути надто поблажливим до чогось"], ["suspend your disbelief", "на час повірити в неймовірне"], ["sappy", "сльозливо-сентиментальний"], ["saccharine /ˈsækərɪn/", "приторно-солодкий, нещирий"],
          ["contrived /kənˈtraɪvd/", "надуманий, штучний"], ["lackluster (BrE lacklustre)", "нудний, тьмяний"], ["wholesome", "добрий, для всієї родини"], ["steal the show", "бути найкращим, усіх затьмарити"],
          ["get a little old", "трохи набриднути"], ["do the heavy lifting", "тягнути все на собі"], ["in small doses", "потроху, маленькими порціями"], ["unrequited love", "нерозділене кохання"],
          ["hold a grudge", "тримати образу"], ["make amends", "загладити провину"], ["hilarity ensues", "і починаються кумедні пригоди"], ["get your money's worth", "отримати все за свої гроші"]
        ] },
        { title: "American and British English", rows: [["favorite", "favourite"], ["lackluster", "lacklustre"], ["movie", "film"]] }
      ],
      items: [
        { type: "heading", text: "Task 1. Christmas films and you", sub: "Answer in full sentences. Then talk about your answers with your teacher." },
        { type: "write", q: "Finish the sentence: The perfect Christmas film is…" },
        { type: "write", q: "Do you watch the same Christmas or New Year films every year? Which ones?" },
        { type: "write", q: "Which Christmas film do people love, but you think is not so good (overrated)?" },
        { type: "write", q: "Why do TV channels show so many Christmas films in December?" },

        { type: "heading", text: "Task 2. Guess the clichés", sub: "The article is called “the only christmas films worth watching”. A cliché is an idea we see too often. Does the writer complain about these clichés? Guess first, then read the introduction of the article and check." },
        { type: "choice", q: "Two people who look the same swap places by mistake.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },
        { type: "choice", q: "A talking animal saves Christmas.", options: ["Yes, she complains", "No, not in the article"], answer: 1 },
        { type: "choice", q: "A woman leaves her big-city job for a man in a small town.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },
        { type: "choice", q: "A cute child actor.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },
        { type: "choice", q: "A bad guy steals all the presents.", options: ["Yes, she complains", "No, not in the article"], answer: 1 },
        { type: "choice", q: "A happy character who is only there to spread Christmas joy.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },
        { type: "choice", q: "A snowstorm traps everyone in one house.", options: ["Yes, she complains", "No, not in the article"], answer: 1 },
        { type: "choice", q: "A weak, unbelievable love story.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },
        { type: "choice", q: "A lesson about “the true meaning of Christmas”.", options: ["Yes, she complains", "No, not in the article"], answer: 0 },

        { type: "heading", text: "Task 3. The four parts of the article", sub: "Look quickly at the four section headings (they are all in small letters, like in many personal blogs). What does each heading mean?" },
        { type: "match", q: "Match the heading with its meaning.", pairs: [
          ["1. christmas as a background character", "films that happen at Christmas but are really about something else"],
          ["2. stacked cast makes up for everything else", "weak films saved by famous, talented actors"],
          ["3. childhood nostalgia is doing the heavy lifting", "films I loved as a child, though they are not that good now"],
          ["4. essential christmas viewing", "the films you simply have to watch every December"]
        ] },
        { type: "choice", q: "So, what does the writer think of Christmas films?", options: ["Something in between: she laughs at the clichés, but she still watches and loves many of the films.", "She hates all Christmas films.", "She loves every Christmas film."], answer: 0 },

        { type: "heading", text: "Task 4. Read your part", sub: "Read one section (your teacher tells you which one), or all four if you can. For each film, choose the writer's opinion: + (she likes it), – (she doesn't think it's good) or mixed. Then tell the class about your films." },
        { type: "match", q: "Section 1: christmas as a background character. She likes all five films (+). Why?", pairs: [
          ["The Apartment (1960)", "almost perfect; the happy Christmas setting is very different from the lonely story"],
          ["Little Women (2019)", "Greta Gerwig's directing and the story that jumps between past and present"],
          ["Edward Scissorhands (1990)", "only a little Christmassy, but the ending is unforgettable"],
          ["Last Holiday (2006)", "it says that things and shopping are not important, and the food"],
          ["Black Christmas (1974)", "a clever film about violence against women"]
        ] },
        { type: "match", q: "Section 2: stacked cast makes up for everything else", pairs: [["This Is Christmas (2022)", "mixed: she watches it for one actor"], ["Love Actually (2003)", "–: not a good film, but fun to shout at"], ["The Preacher's Wife (1996)", "mixed: the two main actors are great together"], ["Happiest Season (2020)", "mixed: sometimes unbelievable, but sweet"]] },
        { type: "match", q: "Section 3: childhood nostalgia is doing the heavy lifting", pairs: [["A Christmas Story (1983)", "mixed: nostalgia, but she is a bit bored of it now"], ["The Nightmare Before Christmas (1993)", "mixed: beautiful animation, thin story, too long"], ["How the Grinch Stole Christmas (2000)", "mixed: Jim Carrey saves a weak film, and she still cries"]] },
        { type: "match", q: "Section 4: essential christmas viewing", pairs: [["The Holiday (2006)", "+: the actors, the music and two different love stories"], ["National Lampoon's Christmas Vacation (1989)", "+: it laughs at Christmas but is still sincere"], ["Home Alone 1 & 2 (1990, 1992)", "+: watch both; she prefers the New York one"], ["Elf (2003)", "+: a true classic"]] },

        { type: "heading", text: "Task 5. Which film is it?", sub: "Use your notes and what your classmates told you." },
        { type: "choice", q: "She watches it in the quiet week between Christmas and New Year.", options: ["Little Women", "Elf", "The Apartment", "Love Actually"], answer: 0 },
        { type: "choice", q: "She enjoys shouting at the screen while she watches it.", options: ["Love Actually", "The Holiday", "Edward Scissorhands", "A Christmas Story"], answer: 0 },
        { type: "choice", q: "She still cries at the ending, but she thinks the story is weak.", options: ["How the Grinch Stole Christmas", "Elf", "Black Christmas", "Happiest Season"], answer: 0 },
        { type: "choice", q: "She wishes the two main actors had made a romantic comedy together.", options: ["The Preacher's Wife", "Love Actually", "Last Holiday", "Home Alone"], answer: 0 },
        { type: "choice", q: "She prefers the second film because it happens in a bigger city.", options: ["Home Alone 2", "This Is Christmas", "The Nightmare Before Christmas", "Little Women"], answer: 0 },
        { type: "choice", q: "She calls it one of the greatest films ever made.", options: ["Black Christmas", "Elf", "The Holiday", "A Christmas Story"], answer: 0 },
        { type: "choice", q: "She likes its music by Hans Zimmer.", options: ["The Holiday", "The Apartment", "Edward Scissorhands", "How the Grinch Stole Christmas"], answer: 0 },
        { type: "choice", q: "She thinks it would be better if it were shorter.", options: ["The Nightmare Before Christmas", "Elf", "Last Holiday", "The Preacher's Wife"], answer: 0 },
        { type: "choice", q: "She likes that it laughs at Christmas but is still sincere.", options: ["National Lampoon's Christmas Vacation", "Love Actually", "Little Women", "Happiest Season"], answer: 0 },
        { type: "choice", q: "She watches it mainly for one actor.", options: ["This Is Christmas", "Home Alone", "The Apartment", "A Christmas Story"], answer: 0 },

        { type: "heading", text: "Task 6. Words for talking about films", sub: "Find these phrases in the article. Read the sentence around each one and guess the meaning. The word list at the top has translations." },
        { type: "match", q: "Phrases 1–8", pairs: [
          ["give something too much slack", "accept too many faults in something"],
          ["suspend your disbelief", "choose to believe something unrealistic so you can enjoy a story"],
          ["sappy", "emotional in a silly, exaggerated way"],
          ["saccharine", "so sweet and sentimental that it feels false"],
          ["contrived", "clearly planned or artificial; not believable"],
          ["lackluster", "boring, with no energy or excitement"],
          ["wholesome", "good and right for the whole family"],
          ["steal the show", "be the best performer in something"]
        ] },
        { type: "match", q: "Phrases 9–16", pairs: [
          ["get a little old", "become boring because you have seen it too often"],
          ["do the heavy lifting", "be the main reason something works"],
          ["in small doses", "a little at a time, not too much"],
          ["unrequited love", "love for someone who doesn't love you back"],
          ["hold a grudge", "stay angry with someone for a long time"],
          ["make amends", "do something to fix a wrong you did"],
          ["hilarity ensues", "lots of funny situations follow (often said ironically)"],
          ["get your money's worth", "get full value for the money or time you spend"]
        ] },

        { type: "heading", text: "Task 7. Good or bad?", sub: "Would you use each phrase to praise a film (+), to criticise a film (–), or both (+/–)? (Unrequited love, hold a grudge and make amends are about the story, not about how good the film is.)" },
        { type: "match", q: "Praise, criticise or both?", pairs: [
          ["wholesome", "praise (+)"], ["steal the show", "praise (+)"], ["get your money's worth", "praise (+)"],
          ["sappy", "criticise (–)"], ["saccharine", "criticise (–)"], ["contrived", "criticise (–)"], ["lackluster", "criticise (–)"], ["get a little old", "criticise (–)"], ["give something too much slack", "criticise (–)"],
          ["suspend your disbelief", "both (+/–)"], ["do the heavy lifting", "both (+/–)"], ["in small doses", "both (+/–)"], ["hilarity ensues", "both (+/–)"]
        ] },
        { type: "heading", text: "Say it right", sub: "Which syllable is stressed? Say each word out loud." },
        { type: "choice", q: "saccharine", options: ["SAC-cha-rine", "sac-CHA-rine", "sac-cha-RINE"], answer: 0 },
        { type: "choice", q: "contrived", options: ["con-TRIVED", "CON-trived"], answer: 0 },
        { type: "choice", q: "lackluster", options: ["LACK-lus-ter", "lack-LUS-ter", "lack-lus-TER"], answer: 0 },
        { type: "choice", q: "wholesome", options: ["WHOLE-some", "whole-SOME"], answer: 0 },
        { type: "choice", q: "unrequited", options: ["un-re-QUI-ted", "UN-re-qui-ted", "un-RE-qui-ted"], answer: 0 },
        { type: "choice", q: "amends", options: ["a-MENDS", "A-mends"], answer: 0 },
        { type: "choice", q: "ensues", options: ["en-SUES", "EN-sues"], answer: 0 },
        { type: "choice", q: "nostalgia", options: ["nos-TAL-gia", "NOS-tal-gia", "nos-tal-GIA"], answer: 0 },
        { type: "choice", q: "juxtapose", options: ["JUX-ta-pose", "jux-TA-pose", "jux-ta-POSE"], answer: 0 },

        { type: "heading", text: "Task 8. Grammar: “It's not a good film, but I love it”", sub: "The writer often says a film is weak, but she still likes it. Read the sentences and answer the questions." },
        { type: "reading", text: "a) It isn't a good film, **but** it's great fun to watch with friends.\nb) **Admittedly**, the plot makes no sense. **Still**, I watch it every year.\nc) **For all** its flaws, it's a film I'll always love.\nd) **While** the story is thin, the animation is stunning.\ne) **Even though** I know every line, I cry at the ending.\nf) The script is weak. The cast, **however**, is excellent." + "\ng) **Despite** its silly plot, it's a family favourite." },
        { type: "choice", q: "Is the speaker's opinion in sentences a–g positive or negative overall?", options: ["Positive", "Negative"], answer: 0 },
        { type: "choice", q: "Which part of the sentence carries the main opinion?", options: ["The part without the concession word (usually the second half)", "The part with while / despite / even though"], answer: 0 },
        { type: "choice", q: "Which words come before a noun (like “its flaws”, “its silly plot”)?", options: ["despite, for all", "while, even though", "but, still"], answer: 0 },
        { type: "choice", q: "Which words come before subject + verb (like “the story is thin”)?", options: ["while, even though, although", "despite, for all", "admittedly, however"], answer: 0 },
        { type: "choice", q: "Which words stand alone, with a comma, at the start or in the middle of a sentence?", options: ["admittedly, still, however", "despite, for all", "while, even though"], answer: 0 },
        { type: "choice", q: "Which words are more conversational (used more when we speak)?", options: ["but, still", "however, while, despite, for all"], answer: 0 },
        { type: "reading", text: "**while / even though / although** + subject + verb: **While** the story is thin, …\n**despite / for all** + noun (or -ing): **Despite** its silly plot, … / **For all** its flaws, …\n**admittedly** + sentence (comma after it): **Admittedly**, the plot makes no sense.\n**still / however**: new sentence, or in the middle with commas: The cast, **however**, is excellent.\n**but** + subject + verb, in the same sentence: It isn't good, **but** it's fun.\n\nSay it with strong stress: For ALL its FLAWS, I LOVE it." },

        { type: "heading", text: "Task 9. Join the sentences", sub: "Choose the correct way to join the two sentences with the word in brackets. Example: The plot is silly. It's a family favourite. (DESPITE) → Despite its silly plot, it's a family favourite." },
        { type: "choice", q: "The script is sappy. The actors are brilliant. (WHILE)", options: ["While the script is sappy, the actors are brilliant.", "While the sappy script, the actors are brilliant.", "The script is sappy while, the actors are brilliant."], answer: 0 },
        { type: "choice", q: "The ending is contrived. I still enjoyed it. (EVEN THOUGH)", options: ["Even though the ending is contrived, I still enjoyed it.", "Even though the contrived ending, I still enjoyed it.", "Even the ending is contrived though, I still enjoyed it."], answer: 0 },
        { type: "choice", q: "It's a lackluster sequel. The soundtrack is wonderful. (HOWEVER)", options: ["It's a lackluster sequel. The soundtrack, however, is wonderful.", "However it's a lackluster sequel the soundtrack is wonderful.", "It's a lackluster sequel however the soundtrack wonderful."], answer: 0 },
        { type: "choice", q: "The dialogue is saccharine. It's a lovely film for children. (ADMITTEDLY)", options: ["Admittedly, the dialogue is saccharine, but it's a lovely film for children.", "Admittedly the saccharine dialogue, it's a lovely film for children.", "The dialogue is admittedly, saccharine it's a lovely film for children."], answer: 0 },
        { type: "choice", q: "It has a lot of flaws. I'll always love it. (FOR ALL)", options: ["For all its flaws, I'll always love it.", "For all it has a lot of flaws, I'll always love it.", "For all, its flaws I'll always love it."], answer: 0 },
        { type: "choice", q: "The jokes get a little old. I watch it every December. (DESPITE)", options: ["Despite the jokes getting a little old, I watch it every December.", "Despite the jokes get a little old, I watch it every December.", "Despite of the jokes, they get a little old, I watch it every December."], answer: 0 },
        { type: "write", q: "Now write two sentences of your own about a film you know. Use two different words: but, while, even though, despite, for all, admittedly, however." },

        { type: "heading", text: "Task 10. A mini review", sub: "Complete the review of a (made-up) film with the words and phrases.", bank: ["admittedly", "contrived", "for all", "hilarity ensues", "in small doses", "lackluster", "money's worth", "sappy", "steals the show", "suspend your disbelief", "wholesome"] },
        { type: "gap", q: "Snowed In at Fern Lodge is the kind of film you should probably watch ___.", answer: ["in small doses"] },
        { type: "gap", q: "Two strangers get trapped in a mountain cabin on Christmas Eve, and, of course, ___.", answer: ["hilarity ensues"] },
        { type: "gap", q: "___, the plot is very contrived: why would a top lawyer drive into a snowstorm to deliver one parcel?", answer: ["Admittedly"] },
        { type: "gap", q: "Admittedly, the plot is very ___: why would a top lawyer drive into a snowstorm to deliver one parcel?", answer: ["contrived"] },
        { type: "gap", q: "You will need to ___ more than once.", answer: ["suspend your disbelief"] },
        { type: "gap", q: "The romance is ___, …", answer: ["lackluster", "lacklustre"] },
        { type: "gap", q: "… and the final speech about family is so ___ that I groaned out loud.", answer: ["sappy"] },
        { type: "gap", q: "But the grandmother, played by a 78-year-old theatre actress, completely ___.", answer: ["steals the show"] },
        { type: "gap", q: "___ its faults, it's a wholesome, cosy watch.", answer: ["For all"] },
        { type: "gap", q: "For all its faults, it's a ___, cosy watch.", answer: ["wholesome"] },
        { type: "gap", q: "At £3.99 to rent, you'll get your ___.", answer: ["money's worth", "moneys worth"] },
        { type: "write", q: "Extra: rewrite the review so it is completely negative, or completely positive." },

        { type: "heading", text: "Task 11. The Christmas Film Court", sub: "A game for the class (or with your teacher)." },
        { type: "reading", text: "**1. Sort the films.** In groups of three, take the films from Task 1 or your own favourites. Put them into the writer's four groups, or invent one new group with a fun, blog-style heading (for example “so bad it's good”).\n\n**2. Put a film on trial.** Each group chooses one film.\n• The **prosecutor** says it should NOT be on the “essential viewing” list (1 minute).\n• The **defender** says it deserves its place (1 minute).\n• The **judge** asks one question. Then the whole class votes!\n\n**Useful language**\nProsecutor: Let's be honest, … / It's lackluster at best. / The plot is so contrived that… / Nostalgia is doing all the heavy lifting here.\nDefender: Admittedly, …, but… / For all its flaws, … / You have to suspend your disbelief, but then… / X absolutely steals the show.\nJudge: Could you give an example? / Would you watch it again next year? / Isn't that just nostalgia talking?" },
        { type: "heading", text: "Or talk about it", sub: "For one-to-one lessons or a quiet group. Write short answers, then discuss them with your teacher." },
        { type: "write", q: "The writer likes Christmas cheer “in small doses”. How much Christmas content is too much for you?" },
        { type: "write", q: "Why do people forgive clichés in Christmas films, but hate them in other films?" },
        { type: "write", q: "Can a film be bad but still worth watching? Give an example." },
        { type: "write", q: "Is it nostalgia or quality that makes us watch childhood films again?" },
        { type: "write", q: "Would you trust a personal blog review more or less than a professional critic? Why?" },

        { type: "heading", text: "Homework: write your own blog post", sub: "Write 150–250 words in the same informal style. Choose a title like “the only ___ worth ___”, for example “the only New Year traditions worth keeping” or “the only winter songs worth hearing twice”." },
        { type: "checklist", title: "Your post must have:", items: ["a short introduction that complains about the clichés", "three groups with fun, blog-style headings", "2–3 things in each group, with your opinion and a reason", "at least six phrases from Task 6", "at least three different structures from Task 8 (but, while, despite…)", "a friendly ending that invites readers to disagree in the comments"] },
        { type: "write", q: "Write your blog post here." }
      ] },

    { day: 10, title: "Traditions around the world", skill: "Reading",
      intro: "Read the text and answer the questions.",
      text: "Christmas traditions are different around the world. In the UK, people hang mistletoe above doors and send Christmas cards. Children leave a mince pie for Father Christmas. In Ukraine, families make kutia, a sweet dish of wheat, honey and poppy seeds, for Holy Supper on Christmas Eve. There are twelve dishes on the table, and people sing carols called koliadky. In the USA, many families put lights on their houses, and children hang stockings by the fireplace.",
      items: [
        { type: "choice", q: "Where do people in the UK hang mistletoe?", options: ["above doors", "on trees", "in the kitchen"], answer: 0 },
        { type: "choice", q: "What is kutia made from?", options: ["wheat, honey and poppy seeds", "rice and milk", "apples and cinnamon"], answer: 0 },
        { type: "choice", q: "How many dishes are on the Holy Supper table?", options: ["12", "7", "24"], answer: 0 },
        { type: "gap", q: "In Ukraine, people sing carols called ___.", answer: ["koliadky", "kolyadky"] },
        { type: "choice", q: "In the UK, children leave a mince pie for Father Christmas.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "Where do children in the USA hang stockings?", options: ["by the fireplace", "on the door", "under the tree"], answer: 0 }
      ] },

    { day: 11, title: "Cheer up!", skill: "Vocabulary · Phrasal verbs",
      intro: "Match the phrasal verbs and use them.",
      items: [
        { type: "match", q: "Match the phrasal verbs with their meanings.", pairs: [["warm up", "become warmer"], ["cheer up", "become happier"], ["wrap up", "put on warm clothes"], ["go out", "leave home to have fun"]] },
        { type: "gap", q: "I can't wait for the holidays! I'm looking forward ___ them.", answer: ["to"] },
        { type: "choice", q: "You look sad. This cocoa will ___.", options: ["cheer you up", "cheer up you", "look you up"], answer: 0 },
        { type: "choice", q: "It's snowing. ___ warm before you go outside!", options: ["Wrap up", "Turn up", "Give up"], answer: 0 }
      ] },

    { day: 12, title: "The gingerbread house", skill: "Grammar · There is, there are",
      intro: "Describe the gingerbread house.",
      items: [
        { type: "gap", q: "___ a small door at the front of the house.", answer: ["there is", "there's"] },
        { type: "gap", q: "___ two windows next to the door.", answer: ["there are"] },
        { type: "choice", q: "___ there any sweets on the roof?", options: ["Are", "Is", "Do"], answer: 0 },
        { type: "choice", q: "There ___ much snow this year.", options: ["isn't", "aren't", "not"], answer: 0 },
        { type: "match", q: "Match the parts of the house.", pairs: [["roof", "the top of a house"], ["chimney", "smoke goes up here"], ["door", "you open it to go in"], ["window", "you look out of it"]] }
      ] },

    { day: 13, title: "The brightest star", skill: "Grammar · Superlatives",
      intro: "Write the superlative form or choose the right answer.",
      items: [
        { type: "gap", q: "This is the ___ (big) star on the tree.", answer: ["biggest"] },
        { type: "gap", q: "December is the ___ (busy) month of the year.", answer: ["busiest"] },
        { type: "gap", q: "That was the ___ (good) Christmas ever!", answer: ["best"] },
        { type: "gap", q: "This is the ___ (beautiful) decoration in the shop.", answer: ["most beautiful"] },
        { type: "choice", q: "21 December is the ___ day of the year.", options: ["shortest", "most short", "shorter"], answer: 0 },
        { type: "choice", q: "Who is the ___ person in your family?", options: ["funniest", "most funny", "funnyest"], answer: 0 }
      ] },

    { day: 14, title: "Christmas in Ukraine", skill: "Vocabulary · Listening · Speaking",
      intro: "Learn 8 words and phrases to talk about Ukrainian Christmas traditions in English. Watch parts of the video Christmas in Ukraine, then make a mini guide for Emily, an exchange student from the UK. You know these traditions, so the challenge is the English!",
      glossary: [
        { title: "New words", rows: [
          ["decorate /ˈdekəreɪt/", "прикрашати"], ["ornament /ˈɔːnəmənt/", "ялинкова прикраса (НЕ орнамент!)"], ["carol /ˈkærəl/ · go carolling", "колядка · колядувати"], ["a symbol of /ˈsɪmbl/", "символ чогось"],
          ["meatless /ˈmiːtləs/", "пісний, без м'яса"], ["tell fortunes /ˈfɔːtʃuːnz/", "ворожити"], ["gingerbread /ˈdʒɪndʒəbred/", "імбирний пряник"], ["bring good luck", "приносити удачу"]
        ] }
      ],
      items: [
        { type: "heading", text: "Task 1. What do you have at Christmas?", sub: "Look at the pictures. Which of these do you have at Christmas? Which is your favourite? Talk with a partner or your teacher." },
        { type: "gallery", small: true, pics: [{ src: "img/ukraine/didukh.svg", caption: "1" }, { src: "img/ukraine/kutia.svg", caption: "2" }, { src: "img/ukraine/star.svg", caption: "3" }, { src: "img/ukraine/vertep.svg", caption: "4" }, { src: "img/xmas/gingerbread.png", caption: "5" }, { src: "img/xmas/tree.png", caption: "6" }] },
        { type: "write", q: "Which of these do you have at Christmas? Which one is your favourite?" },

        { type: "heading", text: "Task 2. Watch: what comes first?", sub: "Watch part A, then part B. Number the pictures in the order you see them. You don't need to understand every word." },
        { type: "video", youtube: "R2WHzzP4X1g", start: 68, end: 247, title: "Christmas in Ukraine, part A (01:08–04:07)" },
        { type: "video", youtube: "R2WHzzP4X1g", start: 326, end: 465, title: "Christmas in Ukraine, part B (05:26–07:45)" },
        { type: "match", images: true, q: "Put the pictures in order.", pairs: [["img/ukraine/didukh.svg", "6th"], ["img/ukraine/star.svg", "5th"], ["img/xmas/snowman.png", "3rd"], ["img/xmas/tree.png", "1st"], ["img/ukraine/kutia.svg", "7th"], ["img/ukraine/vertep.svg", "2nd"], ["img/ukraine/carollers.svg", "4th"], ["img/xmas/gingerbread.png", "8th"]] },

        { type: "heading", text: "Task 3. Watch again: details", sub: "First read the questions and guess the answers with a partner. Then watch part B again and part C (the Christmas spider). Answer in 1–3 words." },
        { type: "video", youtube: "R2WHzzP4X1g", start: 326, end: 465, title: "Christmas in Ukraine, part B again (05:26–07:45)" },
        { type: "video", youtube: "R2WHzzP4X1g", start: 591, end: 625, title: "Christmas in Ukraine, part C: the Christmas spider (09:51–10:25)" },
        { type: "gap", q: "How many dishes are there on Christmas Eve? ___", answer: ["12", "twelve"] },
        { type: "choice", q: "Is there meat in them?", options: ["No", "Yes"], answer: 0 },
        { type: "gap", q: "What is the most important dish? ___", answer: ["kutia", "kutya"] },
        { type: "gap", q: "Kutia is a symbol of ___ (a rich year).", answer: ["prosperity"] },
        { type: "choice", q: "What do people use to tell fortunes?", options: ["hot wax and water", "cards and candles", "snow and ice"], answer: 0 },
        { type: "choice", q: "What shapes are the gingerbread cookies?", options: ["roosters, horses and ladies", "stars, hearts and trees", "cats, dogs and birds"], answer: 0 },
        { type: "gap", q: "What is the Christmas spider made of? ___", answer: ["straw"] },
        { type: "choice", q: "Why do people hang the spider?", options: ["to guard the family and bring good luck", "to catch flies", "to decorate the window for guests"], answer: 0 },

        { type: "heading", text: "Task 4. What do the words mean?", sub: "Read the sentences from the video. Then match the bold words with their meanings." },
        { type: "reading", text: "1. People **decorate** the Christmas tree with **ornaments** and garlands.\n2. At Christmas, children go carolling and sing **carols** to their neighbours.\n3. The Christmas star is **a symbol of** the coming of Christmas.\n4. On Christmas Eve, families eat 12 **meatless** dishes.\n5. Girls and boys **tell fortunes** with hot wax and water.\n6. There are **gingerbread** cookies shaped like roosters and horses.\n7. People hang the Christmas spider to **bring good luck**." },
        { type: "match", q: "Match.", pairs: [
          ["decorate", "make something look nice by putting pretty things on it"],
          ["ornaments", "small pretty things you hang on a Christmas tree"],
          ["carols", "traditional Christmas songs"],
          ["a symbol of", "a thing that shows or means an idea"],
          ["meatless", "with no meat"],
          ["tell fortunes", "say what will happen in the future"],
          ["gingerbread", "a sweet brown biscuit with ginger"],
          ["bring good luck", "make good things happen"]
        ] },

        { type: "heading", text: "Task 5. Check the words", sub: "Answer the questions about the new words." },
        { type: "choice", q: "When we decorate a tree, does it look nicer or worse?", options: ["nicer", "worse"], answer: 0 },
        { type: "choice", q: "What is an ornament in English?", options: ["a small pretty thing on a Christmas tree", "a pattern on a vyshyvanka or rushnyk"], answer: 0 },
        { type: "choice", q: "When we go carolling, do we stay at home?", options: ["No, we go to our neighbours' houses.", "Yes, we sing at home."], answer: 0 },
        { type: "choice", q: "A heart is a symbol of…", options: ["love", "Christmas Eve", "food"], answer: 0 },
        { type: "choice", q: "Can a meatless dish have fish?", options: ["Yes (fish is one of the 12 dishes)", "No"], answer: 0 },
        { type: "choice", q: "When people tell fortunes, is it about the past or the future?", options: ["the future", "the past"], answer: 0 },
        { type: "choice", q: "Is gingerbread sweet or salty?", options: ["sweet", "salty"], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["It brings good luck.", "It brings a good luck."], answer: 0 },
        { type: "heading", text: "Say it right", sub: "Ukrainian words have stress in a different place! Choose the stressed syllable, then say each word out loud." },
        { type: "reading", text: "**Remember these chunks:**\ndecorate the tree **with** ornaments · **go carolling** · **a symbol of** + noun · **meatless** dishes · **tell** fortunes · gingerbread cookies · **bring good luck** (no a!)\n\nornament ≠ pattern · carol /æ/ as in **cat**, not /e/ as in bed" },
        { type: "choice", q: "decorate", options: ["DEC-o-rate", "dec-o-RATE", "de-CO-rate"], answer: 0 },
        { type: "choice", q: "ornament", options: ["OR-na-ment", "or-NA-ment", "or-na-MENT"], answer: 0 },
        { type: "choice", q: "symbol", options: ["SYM-bol", "sym-BOL"], answer: 0 },
        { type: "choice", q: "carol", options: ["CAR-ol", "car-OL"], answer: 0 },
        { type: "choice", q: "gingerbread", options: ["GIN-ger-bread", "gin-GER-bread", "gin-ger-BREAD"], answer: 0 },
        { type: "choice", q: "bring good luck", options: ["bring good LUCK", "BRING good luck"], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["We go carolling.", "We go to carols.", "We sing carolling."], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["The star is a symbol of Christmas.", "The star is a symbol for Christmas."], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["Girls tell fortunes.", "Girls say fortunes."], answer: 0 },

        { type: "heading", text: "Task 6. A letter to Emily", sub: "Complete the letter. Use each word once.", bank: ["meatless", "decorate", "ornament", "carolling", "symbol", "luck", "fortunes", "gingerbread"] },
        { type: "reading", text: "Hi Emily! Christmas in my family is amazing." },
        { type: "gap", q: "On Christmas Eve, my mum cooks twelve ___ dishes – there's no meat in them!", answer: ["meatless"] },
        { type: "gap", q: "My little sister and I ___ the Christmas tree every year.", answer: ["decorate"] },
        { type: "gap", q: "My favourite ___ is a glass star from my grandma.", answer: ["ornament"] },
        { type: "gap", q: "In the evening, we go ___ and get sweets from our neighbours.", answer: ["carolling", "caroling"] },
        { type: "gap", q: "Kutia is a ___ of a rich and happy year.", answer: ["symbol"] },
        { type: "gap", q: "My grandma hangs a straw spider because it brings good ___.", answer: ["luck"] },
        { type: "gap", q: "My friends and I tell ___ with hot wax and water.", answer: ["fortunes"] },
        { type: "gap", q: "We bake ___ cookies in the shape of stars and horses.", answer: ["gingerbread"] },
        { type: "write", q: "Extra: write 2 riddles with the new words. Example: It's made of straw. People hang it to bring good luck. What is it?" },

        { type: "heading", text: "Task 7. A guide for Emily", sub: "Emily, an exchange student from the UK, is spending Christmas with our class. In groups of 3, make a mini poster: “Top 3 Ukrainian Christmas traditions Emily must try”." },
        { type: "reading", text: "• Choose 3 traditions and write 1–2 sentences about each.\n• Use at least 4 new words.\n• Roles: **writer**, **presenter** (tells the class about your guide in 1 minute) and **language checker** (ticks the new words you used).\n• Then vote for the best guide (not your own!).\n\n**Phrase bank:** You must try … because … · It's a symbol of … · People believe it brings good luck. · On Christmas Eve we …" },
        { type: "write", q: "Top 3 Ukrainian Christmas traditions Emily must try:" },
        { type: "checklist", title: "Language checker: tick the new words in your guide.", items: ["decorate", "ornament", "carol / go carolling", "a symbol of", "meatless", "tell fortunes", "gingerbread", "bring good luck"] },

        { type: "heading", text: "Task 8. Wrap-up", sub: "Your teacher writes some sentences from your presentations on the board. Find and fix the mistakes with a partner. Then finish the sentence below." },
        { type: "write", q: "My favourite Ukrainian Christmas tradition is … because …" },
        { type: "video", youtube: "R2WHzzP4X1g", start: 528, end: 562, title: "Extra: Christmas smells (08:48–09:22)" },
        { type: "write", q: "Extra: What does Christmas smell like for you?" }
      ] },

    { day: 15, title: "Last Christmas", skill: "Song · Words about friends and feelings",
      intro: "Learn 8 phrases about friends and feelings from the famous Christmas song “Last Christmas” by Wham! The song is a sad story about trust. At the end, make Christmas friendship rules with your class.",
      glossary: [
        { title: "New phrases", rows: [
          ["give (something) away", "віддати (комусь)"], ["wrap (something) up", "загорнути (подарунок)"], ["recognise /ˈrekəɡnaɪz/", "впізнати"], ["keep my distance", "триматися на відстані"],
          ["catch my eye", "впасти в око"], ["rely on /rɪˈlaɪ/", "покладатися на"], ["a shoulder to cry on", "людина, якій можна виплакатися; підтримка"], ["hide from", "ховатися від"]
        ] }
      ],
      items: [
        { type: "heading", text: "Task 1. Christmas songs", sub: "Which of these songs do you know? Which do you like? Talk with a partner or your teacher." },
        { type: "gallery", small: true, pics: [{ src: "img/xmas/reindeer.png", caption: "Jingle Bells" }, { src: "img/xmas/present.png", caption: "All I Want for Christmas Is You" }, { src: "img/xmas/santa.png", caption: "We Wish You a Merry Christmas" }, { src: "img/xmas/candle.png", caption: "Last Christmas" }] },
        { type: "choice", q: "Which song do you think is sad?", options: ["Jingle Bells", "All I Want for Christmas Is You", "We Wish You a Merry Christmas", "Last Christmas"] },
        { type: "write", q: "Look at the title “Last Christmas”. What do you think happened last Christmas?" },

        { type: "heading", text: "Task 2. Watch: what is the story?", sub: "Watch the whole video. You don't need to understand every word. Then check your guess from Task 1." },
        { type: "video", youtube: "KhqNTjbQ71A", title: "Last Christmas" },
        { type: "choice", q: "Is the song happy or sad?", options: ["sad", "happy"], answer: 0 },
        { type: "choice", q: "What did the singer give last Christmas?", options: ["his heart (his love)", "a scarf", "a Christmas card"], answer: 0 },
        { type: "choice", q: "What happened the very next day?", options: ["The other person gave it away.", "The other person said thank you.", "The other person sent a present back."], answer: 0 },

        { type: "heading", text: "Task 3. Listen again: true or false?", sub: "Read the sentences and guess first. Then listen to Verse 1 and Verse 2 again. Correct the false sentences out loud." },
        { type: "choice", q: "The singer sent a present with a short note.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "The singer stands very close to the other person.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "The singer still looks at the other person.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "It's been two years since last Christmas.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "At the party, the singer is hiding from the other person.", options: ["True", "False"], answer: 0 },
        { type: "choice", q: "The singer thought the other person was a friend he could trust.", options: ["True", "False"], answer: 0 },

        { type: "heading", text: "Task 4. What do the phrases mean?", sub: "Look at the lyrics with your teacher. Find these phrases: gave it away (chorus); keep my distance, catch my eye, recognise, wrapped it up (Verse 1); hiding from, someone to rely on, a shoulder to cry on (Verse 2). Then match them with their meanings." },
        { type: "match", q: "Match.", pairs: [
          ["keep my distance", "stay away from someone"],
          ["give away", "give something you own to another person"],
          ["rely on", "trust someone to help you"],
          ["wrap up", "cover a present with paper"],
          ["hide from", "go where someone can't see you"],
          ["recognise", "know who someone is when you see them again"],
          ["a shoulder to cry on", "a person who listens when you are sad"],
          ["catch my eye", "make me look at it or notice it"]
        ] },

        { type: "heading", text: "Task 5. Check the phrases", sub: "Answer the questions about the new phrases." },
        { type: "choice", q: "If I give my phone away, do I still have it?", options: ["No", "Yes"], answer: 0 },
        { type: "choice", q: "Do we wrap up a present before or after we give it?", options: ["before", "after"], answer: 0 },
        { type: "choice", q: "A friend has new pink hair. Is it easy to recognise her?", options: ["Maybe not", "Yes, always"], answer: 0 },
        { type: "choice", q: "When I keep my distance, do I stand close to the person?", options: ["No", "Yes"], answer: 0 },
        { type: "choice", q: "“A cake caught my eye.” Is it about catching with your hands?", options: ["No, I noticed it.", "Yes, I caught it."], answer: 0 },
        { type: "choice", q: "If I rely on my friend, do I trust her?", options: ["Yes", "No"], answer: 0 },
        { type: "choice", q: "When do you need a shoulder to cry on?", options: ["when you are sad", "when you are happy"], answer: 0 },
        { type: "choice", q: "When I hide from someone, do I want them to see me?", options: ["No", "Yes"], answer: 0 },
        { type: "heading", text: "Say it right and use it right" },
        { type: "reading", text: "give **it** away · wrap **it** up (the small word goes in the middle!)\nkeep **my** distance · catch **my** eye (one eye!)\nrely **on** · hide **from** · a shoulder to cry **on**\n\nSay it as one word: givitaWAY · wraptitUP (no w sound in wrap!)" },
        { type: "choice", q: "Which is correct?", options: ["He gave it away.", "He gave away it."], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["I wrapped it up.", "I wrapped up it."], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["I can rely on my friend.", "I can rely my friend."], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["The cake caught my eye.", "The cake caught my eyes."], answer: 0 },
        { type: "choice", q: "recognise", options: ["REC-og-nise", "rec-og-NISE", "re-COG-nise"], answer: 0 },
        { type: "choice", q: "rely", options: ["re-LY", "RE-ly"], answer: 0 },
        { type: "choice", q: "distance", options: ["DIS-tance", "dis-TANCE"], answer: 0 },

        { type: "heading", text: "Task 6. Idioms from the song", sub: "An idiom is a group of words with a special meaning. You can't always guess it from the single words! Read the explanations and examples." },
        { type: "reading", text: "**catch my eye** = make me look; I notice it quickly (not with your hands! ≈ «впасти в око»)\nThat red jumper in the shop window caught my eye.\n\n**keep my distance** = stay away from someone because I don't want problems\nMy cousin was angry, so I kept my distance at dinner.\n\n**a shoulder to cry on** = a person who listens and helps when you are sad (not a body part here!)\nWhen my dog was ill, my grandma was a shoulder to cry on.\n\n**someone to rely on** = a person you can trust to help you\nMy older brother is someone to rely on – he always helps me with maths.\n\n**give it away** = give something you own to another person, so you don't have it any more\nThe book was too easy for me, so I gave it away to my little sister.\n\n**wrap it up** = cover a present with paper\nI bought a mug for Dad and wrapped it up in blue paper.\n\n**hide from someone** = go where someone can't see you\nMy little brother always hides from me behind the sofa." },
        { type: "heading", text: "Fill in the missing words", sub: "Write the missing word in each idiom. Read the explanations above if you need help." },
        { type: "gap", q: "The shiny gold star on the tree caught my ___.", answer: ["eye"] },
        { type: "gap", q: "Tom was in a bad mood, so I kept my ___ from him.", answer: ["distance"] },
        { type: "gap", q: "When I failed my test, my best friend was a shoulder to cry ___.", answer: ["on"] },
        { type: "gap", q: "My mum is always there for me. She is someone to rely ___.", answer: ["on"] },
        { type: "gap", q: "I didn't need my old bike, so I gave it ___ to my neighbour.", answer: ["away"] },
        { type: "gap", q: "I bought a scarf for Grandma and wrapped it ___ with a red ribbon.", answer: ["up"] },
        { type: "gap", q: "At the party, Sam didn't want to talk to Kate, so he hid ___ her in the kitchen.", answer: ["from"] },
        { type: "gap", q: "A good friend is a shoulder to ___ on when you are sad.", answer: ["cry"] },
        { type: "gap", q: "She has new hair! I didn't ___ her at first. (= know who she was)", answer: ["recognise", "recognize"] },

        { type: "heading", text: "Task 7. Mia's Christmas party", sub: "Complete the sentences. Change the verb if you need to (for example, past simple).", bank: ["give", "wrap", "recognise", "keep", "catch", "rely", "shoulder", "hide"] },
        { type: "gap", q: "I bought a scarf for Tom and ___ it up in red paper.", answer: ["wrapped"] },
        { type: "gap", q: "Tom didn't like the scarf, so he ___ it away to his brother!", answer: ["gave"] },
        { type: "gap", q: "At first I didn't ___ Anna – she had new pink hair!", answer: ["recognise", "recognize"] },
        { type: "gap", q: "A big chocolate cake ___ my eye when I walked in.", answer: ["caught"] },
        { type: "gap", q: "Max was in a bad mood, so I ___ my distance from him all evening.", answer: ["kept"] },
        { type: "gap", q: "When Lily was sad, I was a ___ to cry on.", answer: ["shoulder"] },
        { type: "gap", q: "My best friend always helps me. I can ___ on her.", answer: ["rely"] },
        { type: "gap", q: "My little brother ___ from me behind the Christmas tree.", answer: ["hid"] },
        { type: "write", q: "Extra: write 3 true sentences about your own Christmas with the new phrases." },

        { type: "heading", text: "Task 8. Christmas friendship rules", sub: "In groups of 3, write 5 rules for our class poster. Use at least 4 new phrases. Roles: writer, presenter (reads the rules to the class) and language checker. Then the class votes for the best 5 rules." },
        { type: "reading", text: "**Examples:** A good friend never gives your present away. · Be someone your friends can rely on. · Be a shoulder to cry on.\n**Phrase bank:** A good friend always / never … · Be someone to rely on." },
        { type: "write", q: "Our 5 Christmas friendship rules:" },
        { type: "checklist", title: "Language checker: tick the phrases you used.", items: ["give away", "wrap up", "recognise", "keep my distance", "catch my eye", "rely on", "a shoulder to cry on", "hide from"] },

        { type: "heading", text: "Task 9. Wrap-up", sub: "Your teacher writes some sentences from Task 8 on the board. Find and fix the mistakes with a partner. Then sing the chorus together with the video!" },
        { type: "write", q: "Who is someone you can rely on?" },
        { type: "write", q: "What catches your eye in the shops at Christmas?" }
      ] },

    { day: 16, title: "Snowman weather", skill: "Grammar · will · Weather",
      intro: "Make predictions and talk about the weather.",
      items: [
        { type: "choice", q: "I think it ___ snow tomorrow.", options: ["will", "is", "does"], answer: 0 },
        { type: "choice", q: "Don't worry, I ___ help you build the snowman.", options: ["'ll", "am", "do"], answer: 0 },
        { type: "gap", q: "I'm sure you ___ (love) your present.", answer: ["will love", "'ll love"] },
        { type: "match", q: "Match the weather words.", pairs: [["snowy", "there is a lot of snow"], ["foggy", "you can't see far"], ["icy", "the road is slippery"], ["windy", "the trees move a lot"]] },
        { type: "choice", q: "It's very cold, so the snowman ___ melt today.", options: ["won't", "will not to", "isn't"], answer: 0 }
      ] },

    { day: 17, title: "Jingle Bells", skill: "Song · Pronunciation · Speaking",
      intro: "Use a famous winter song to practise tricky English sounds and letter names. Then plan a winter day out with your group and agree on one plan!",
      glossary: [
        { title: "Words from the song", rows: [
          ["sleigh /sleɪ/", "сани"], ["laughing /ˈlɑːfɪŋ/", "сміючись, сміятися"], ["bright /braɪt/", "яскравий; тут: радісний"], ["jingle /ˈdʒɪŋɡl/", "дзеленчати, дзвеніти"],
          ["dashing /ˈdæʃɪŋ/", "мчати, мчачи"], ["all the way", "всю дорогу"], ["It's fun to + verb", "Весело + дієслово (It's fun to ride. — Весело кататися.)"]
        ] },
        { title: "Only to understand", rows: [["o'er", "over – над, через (an old poetic word)"], ["bobtail", "кінь із коротким хвостом; a horse with a short tail"], ["What fun it is to ride!", "= It's really fun to ride!"]] }
      ],
      items: [
        { type: "heading", deco: "img/xmas/reindeer.png", text: "Task 1. Spell it!", sub: "Watch the start of the video. If your version spells a word at the beginning (J-I-N-G-L-E), what word is it? Then spell your name and a winter word to a partner. Your partner writes it down." },
        { type: "video", youtube: "3CWJNqyub3o", title: "Jingle Bells" },
        { type: "gap", q: "J – I – N – G – L – E spells ___.", answer: ["jingle"] },
        { type: "reading", text: "**Careful with these letters!**\nJ /dʒeɪ/ (like day) – G /dʒiː/ (like see)\nE /iː/ (like see) – I /aɪ/ (like my)\nDouble L: say “double L” (like in bell)." },
        { type: "choice", q: "Which letter sounds like “day” with a dʒ at the start?", options: ["J", "G"], answer: 0 },
        { type: "choice", q: "Which letter sounds like “my”?", options: ["I", "E"], answer: 0 },
        { type: "choice", q: "How do you spell bell out loud?", options: ["B – E – double L", "B – I – double L", "B – E – L"], answer: 0 },

        { type: "heading", deco: "img/deco/bow.png", text: "Task 2. Listen to the song", sub: "Look at the picture. What happens in the song? Who is in the sleigh? Then watch the video above again: listen to the first verse and chorus." },
        { type: "picture", src: "img/grinch/pic2.jpg", alt: "A sleigh", caption: "A sleigh. Does it have wheels? Does it go on snow?" },
        { type: "choice", q: "Are the people in the song happy or sad?", options: ["happy", "sad"], answer: 0 },
        { type: "choice", q: "Is the sleigh fast or slow?", options: ["fast", "slow"], answer: 0 },
        { type: "heading", text: "Listen again and complete", sub: "Write one word in each gap.", bank: ["snow", "sleigh", "Laughing", "bright", "fun"] },
        { type: "gap", q: "Dashing through the ___", answer: ["snow"] },
        { type: "gap", q: "In a one-horse open ___", answer: ["sleigh"] },
        { type: "reading", text: "O'er the fields we go" },
        { type: "gap", q: "___ all the way", answer: ["Laughing"] },
        { type: "reading", text: "Bells on bobtail ring" },
        { type: "gap", q: "Making spirits ___", answer: ["bright"] },
        { type: "gap", q: "What ___ it is to ride and sing", answer: ["fun"] },
        { type: "reading", text: "A sleighing song tonight!" },
        { type: "write", q: "Would you like a sleigh ride? Why or why not?" },

        { type: "heading", deco: "img/deco/sparkles.png", text: "Task 3. Word and song stories", sub: "Guess first, then read the stories." },
        { type: "choice", q: "What was the song's first name?", options: ["The One Horse Open Sleigh", "Christmas Bells in Boston"], answer: 0 },
        { type: "reading", text: "**The song.** James Lord Pierpont wrote it, and it was first published in Boston in 1857 as **The One Horse Open Sleigh**. Two years later it got the title **Jingle Bells**. In December 1965, two astronauts on Gemini 6 played it on a harmonica and small bells they had taken on board, so it was one of the first songs played in space!\n\n**Sleigh.** English took this word from Dutch **slee** about 300 years ago. It is a cousin of **sled** and **slide**: a sleigh slides on snow. Its gh was never pronounced.\n\n**Jingle.** The word copies its own sound, like ding-dong or buzz. What's the word for this sound in Ukrainian?" },
        { type: "choice", q: "Where was Jingle Bells played in 1965?", options: ["in space", "on the Moon", "at the White House"], answer: 0 },
        { type: "choice", q: "Which words are “cousins” of sleigh?", options: ["sled and slide", "sleep and sleeve", "slow and slim"], answer: 0 },

        { type: "heading", deco: "img/deco/tree.png", text: "Task 4. Useful language: three faces of gh", sub: "In sleigh and bright, gh is silent. In laughing, gh sounds like f." },
        { type: "match", q: "Is the gh silent or /f/?", pairs: [["laughing", "/f/"], ["sleigh", "silent"], ["night", "silent"], ["enough", "/f/"], ["bright", "silent"], ["eight", "silent"]] },
        { type: "choice", q: "sleigh rhymes with…", options: ["day", "eye", "egg"], answer: 0 },
        { type: "choice", q: "bright rhymes with…", options: ["night", "big", "rug"], answer: 0 },
        { type: "choice", q: "dashing: open your mouth wide, as in…", options: ["cat", "bed", "car"], answer: 0 },
        { type: "choice", q: "Which word is stressed in “all the way”?", options: ["all the WAY", "ALL THE WAY (all equal)", "all THE way"], answer: 0 },
        { type: "reading", text: "**Say it!** Back-chain jingle: gle… jingle… jingle bells. Then sing the chorus slowly once, then at normal speed.\n\n**dashing** = moving very fast. **all the way** = for the whole trip.\n\n**It's fun to + verb:** It's fun to skate. It isn't fun to wait for the bus in the snow!" },
        { type: "choice", q: "dashing means moving…", options: ["fast", "slowly"], answer: 0 },
        { type: "choice", q: "“Laughing all the way” – do they laugh for one minute or for the whole trip?", options: ["for the whole trip", "for one minute"], answer: 0 },
        { type: "choice", q: "Which is correct?", options: ["It's fun to ride.", "It's fun ride.", "It's fun riding to."], answer: 0 },
        { type: "gap", q: "It's fun ___ make snowmen with my friends.", answer: ["to"] },
        { type: "write", q: "Write three sentences about your winter: It's fun to… / It isn't fun to…" },

        { type: "heading", deco: "img/deco/snowflake.png", text: "Task 5. Our winter day out", sub: "Your group has one free Saturday together. You have 10 minutes to agree a plan. Choose one or two activities, decide what time you start, and say why it's a good plan." },
        { type: "reading", text: "**Sleigh ride in the forest** · outside · 1.5 hours · expensive\n**Ice-skating** · outside · 2 hours · cheap (skates to rent)\n**Christmas market** · outside · 1 hour · free to enter\n**Baking and a film at home** · inside · 3 hours · free\n\nEach person has a **secret card**. Tell the group about it, but don't show it. Your plan must work for all three cards.\n**Card A:** You can pay for one activity that costs money.\n**Card B:** You get cold very fast. Maximum 2 hours outside in total.\n**Card C:** You want to do something you have never done before. You have never been on a sleigh.\n\n**Useful phrases:** Let's… · What about…? · What do you think? · It's fun to… · I'm not sure, because…" },
        { type: "write", q: "Prepare: write key words only (no full sentences) for your ideas." },
        { type: "choice", q: "Card C wants a sleigh ride. The sleigh ride is expensive. What does that mean for Card A?", options: ["They can't pay for any other activity that costs money.", "They can pay for skating too.", "Nothing changes."], answer: 0 },
        { type: "choice", q: "Card B can be outside for 2 hours. Can the group do skating AND the market?", options: ["No, that's 3 hours outside.", "Yes, that's fine."], answer: 0 },
        { type: "choice", q: "Which plan works for all three cards?", options: ["A sleigh ride in the morning, then baking and a film at home", "Ice-skating and then the Christmas market", "A sleigh ride and then ice-skating"], answer: 0 },
        { type: "write", q: "Our plan: activity, time, and why (It's fun to…)." },
        { type: "write", q: "Extra: it starts snowing heavily! Do you change your plan?" },

        { type: "heading", deco: "img/deco/disco-ball.png", text: "Task 6. Report and vote", sub: "One person from each group presents the plan and one reason with It's fun to… Then everyone votes for the day they would like to join (not their own!)." },
        { type: "checklist", title: "When you speak, check:", items: ["I said sleigh, bright and laughing correctly", "I said jingle with a g sound (jin-gle, not jin-gel)", "I used It's fun to + verb", "I made suggestions: Let's… / What about…?", "I asked others: What do you think?"] },

        { type: "heading", deco: "img/deco/gold-star.png", text: "Task 7. Find and fix the mistakes", sub: "Are these sentences correct? Your teacher will also write some sentences from your group work." },
        { type: "choice", q: "It's fun ride a sleigh.", options: ["Wrong: It's fun to ride a sleigh.", "Correct"], answer: 0 },
        { type: "choice", q: "It's fun to go to the Christmas market.", options: ["Correct", "Wrong"], answer: 0 },
        { type: "choice", q: "I don't like the cold.", options: ["Wrong: I don't like cold weather / I don't like being cold.", "Correct"], answer: 0 },
        { type: "choice", q: "What about skating in the afternoon?", options: ["Correct", "Wrong"], answer: 0 },
        { type: "write", q: "Tell a new partner about your group's plan. Write one sentence you said." },

        { type: "heading", deco: "img/deco/bow-small.png", text: "Task 8. Words in Ukrainian", sub: "Match the English words with the Ukrainian translation." },
        { type: "match", q: "English → українською", pairs: [["bright", "яскравий, радісний"], ["sleigh", "сани"], ["all the way", "всю дорогу"], ["jingle", "дзеленчати, дзвеніти"], ["laughing", "сміючись"], ["dashing", "мчачи"], ["snow", "сніг"], ["bell", "дзвіночок"]] },
        { type: "heading", text: "Translate into English", sub: "Write the missing English words.", bank: ["fun to", "sleigh", "bells", "laughing", "snow", "bright"] },
        { type: "gap", q: "Весело кататися на санях. → It's ___ ride a sleigh.", answer: ["fun to"] },
        { type: "gap", q: "Сани мчать крізь сніг. → The ___ is dashing through the snow.", answer: ["sleigh"] },
        { type: "gap", q: "Дзвіночки дзеленчать. → The ___ are jingling.", answer: ["bells"] },
        { type: "gap", q: "Ми сміялися всю дорогу. → We were ___ all the way.", answer: ["laughing"] },
        { type: "gap", q: "Я люблю гратися в снігу. → I love playing in the ___.", answer: ["snow"] },
        { type: "gap", q: "Ялинка така яскрава! → The Christmas tree is so ___!", answer: ["bright"] },
        { type: "write", q: "Translate: Весело кататися на ковзанах з друзями." },
        { type: "write", q: "Translate: Не весело чекати автобус на морозі." },

        { type: "heading", deco: "img/deco/stars.png", text: "Task 9. More speaking", sub: "Work with a partner. Speak for 1 minute about each question, then swap. Write key words only." },
        { type: "write", q: "Do you know any winter songs in Ukrainian? Sing or say one line and explain it in English." },
        { type: "write", q: "Describe your perfect winter day: First, … Then, … Finally, … Use It's fun to…" },
        { type: "write", q: "Would you like to ride a sleigh, go skating or stay at home? Why? Ask your partner: What about you?" },
        { type: "write", q: "Role play: you call a friend and invite them to a winter day out. Use Let's… / What about…? / Would you like to…? Your friend says yes or gives a reason why not." },
        { type: "write", q: "Spell three winter words out loud to your partner (J-I-N-G-L-E). Your partner guesses the word and says it in Ukrainian." },
        { type: "checklist", title: "Speaking check:", items: ["I spoke for 1 minute without stopping", "I asked my partner a question", "I used It's fun to… / Let's… / What about…?", "I spelled words with the right letter names"] }
      ] },

    { day: 18, title: "Gingerbread cookies", skill: "Recipe · Pronunciation · Speaking",
      intro: "Read a gingerbread recipe, learn how to explain it step by step, and plan a cookie for your class bake sale!",
      glossary: [
        { title: "Recipe words", rows: [
          ["ingredients /ɪnˈɡriːdiənts/ (in-GRE-dients)", "інгредієнти"], ["dough /dəʊ/ (rhymes with go)", "тісто"], ["oven /ˈʌvn/ (like love + n)", "духовка"],
          ["cinnamon /ˈsɪnəmən/ (CIN-na-mon)", "кориця"], ["cream (butter and sugar) /kriːm/", "збити (масло з цукром)"], ["chill /tʃɪl/", "охолодити (у холодильнику)"],
          ["First, … Then, … After that, … Finally, …", "Спочатку … Потім … Після цього … Нарешті …"]
        ] },
        { title: "Only to understand", rows: [["flour", "борошно"], ["molasses", "патока, меляса"], ["nutmeg", "мускатний горіх"], ["cloves", "гвоздика"], ["baking soda", "харчова сода"], ["preheat", "розігріти"]] }
      ],
      items: [
        { type: "heading", deco: "img/deco/gingerbread.png", text: "Task 1. Let's talk about cookies", sub: "Look at the cookies. Talk with a partner." },
        { type: "picture", src: "img/gingerbread/cookies.svg", alt: "A gingerbread man, a star and a heart cookie", caption: "Gingerbread cookies" },
        { type: "picture", src: "img/gingerbread/photo1.jpg", alt: "Decorated gingerbread cookies", caption: "Decorated gingerbread cookies" },
        { type: "picture", src: "img/gingerbread/photo2.jpg", alt: "Gingerbread men with pink scarves", caption: "Christmas baking" },
        { type: "write", q: "Look at the photos. Describe the cookies: What shapes can you see? What colours are the decorations? Which cookie would you like to eat?" },
        { type: "write", q: "Have you ever made cookies? Who cooks in your family?" },
        { type: "write", q: "What is your favourite winter sweet?" },

        { type: "heading", deco: "img/deco/bow.png", text: "Task 2. Read the recipe", sub: "Read the recipe card carefully." },
        { type: "picture", src: "img/gingerbread/recipe.svg", alt: "Gingerbread cookies recipe card", caption: "The recipe card" },
        { type: "heading", text: "Put the steps in order", sub: "Match each step number with the right step. Try first without looking at the card!" },
        { type: "match", q: "Which step comes when?", pairs: [["Step 1", "mix the dry ingredients"], ["Step 2", "cream the butter and sugar"], ["Step 3", "add the molasses, egg and vanilla"], ["Step 4", "add the dry ingredients to the wet ones"], ["Step 5", "chill the dough"], ["Step 6", "preheat the oven"], ["Step 7", "shape the dough and roll it in sugar"], ["Step 8", "bake for 8–10 minutes"], ["Step 9", "cool the cookies"]] },
        { type: "heading", text: "Spot the mistakes", sub: "The card has two typing mistakes. Find them!" },
        { type: "choice", q: "Which ingredient line has a mistake?", options: ["½ cgp molasses", "1 cup brown sugar", "¾ cup soft butter"], answer: 0 },
        { type: "gap", q: "“½ cgp molasses” should be “½ ___ molasses”.", answer: ["cup"] },
        { type: "choice", q: "Which step has the other mistake?", options: ["Step 6: the oven temperature", "Step 5: the fridge", "Step 8: the minutes"], answer: 0 },
        { type: "choice", q: "What is the correct way to write it?", options: ["350°F (177°C)", "350”F (177 ‘C)", "350F° (177C°)"], answer: 0 },
        { type: "heading", text: "Quick questions" },
        { type: "choice", q: "How many eggs do you need?", options: ["one", "two", "three"], answer: 0 },
        { type: "choice", q: "How long are the cookies in the oven?", options: ["8–10 minutes", "1 hour", "20–25 minutes"], answer: 0 },
        { type: "choice", q: "What do you do with the dough before you shape it?", options: ["chill it", "bake it", "decorate it"], answer: 0 },

        { type: "heading", deco: "img/deco/gold-star.png", text: "Task 3. Word story: there is no bread in gingerbread!", sub: "Does gingerbread look like bread? Guess first, then read." },
        { type: "reading", text: "**1. Ginger paste.** About 700 years ago, the Old French word **gingembrat** meant ginger kept in honey: a sweet paste, not bread.\n**2. A wrong guess.** English speakers did not know the French ending, so they changed it to a word they knew: **bread**.\n**3. A new meaning.** Later the word moved from the paste to the cakes and cookies made with ginger.\n\nThe Ukrainian word **пряник** comes from **пряний** (spicy). So both names really talk about spice!\nSay it: **GIN-ger-bread** /ˈdʒɪndʒəbred/ – the stress is on the first syllable." },
        { type: "choice", q: "What was the first gingerbread?", options: ["a sweet paste with ginger and honey", "a loaf of bread with ginger", "a ginger drink"], answer: 0 },
        { type: "choice", q: "Why did English speakers say “bread”?", options: ["They changed the French ending to a word they knew.", "The first gingerbread was bread.", "Bakers wanted a shorter name."], answer: 0 },
        { type: "choice", q: "What does the Ukrainian name пряник tell us?", options: ["It is spicy.", "It is made of bread.", "It is round."], answer: 0 },

        { type: "heading", deco: "img/deco/stars.png", text: "Task 4. Useful language", sub: "Pronunciation first! Then concept checks and the sequence words." },
        { type: "choice", q: "Where is the stress? ingredients", options: ["in-GRE-dients", "IN-gredients", "ingre-DIENTS"], answer: 0 },
        { type: "choice", q: "Where is the stress? cinnamon", options: ["CIN-na-mon", "cin-NA-mon", "cinna-MON"], answer: 0 },
        { type: "choice", q: "Where is the stress? oven", options: ["O-ven", "o-VEN"], answer: 0 },
        { type: "choice", q: "Where is the stress? gingerbread", options: ["GIN-ger-bread", "gin-GER-bread", "ginger-BREAD"], answer: 0 },
        { type: "reading", text: "**Find the trap!** Some letters don't sound the way they look.\n**dough** – gh is silent; it rhymes with **go**.\n**oven** – the o sounds like the o in **love**.\n**cinnamon** – c sounds like **s**.\n\n**Say it!** Back-chain: dients… gredients… **ingredients**.\nShort or long? **chill** /ɪ/ as in fill – **cream** /iː/ as in ice cream." },
        { type: "choice", q: "dough rhymes with…", options: ["go", "dog", "off"], answer: 0 },
        { type: "choice", q: "The o in oven sounds like the o in…", options: ["love", "hot", "go"], answer: 0 },
        { type: "choice", q: "The first letter of cinnamon sounds like…", options: ["s", "k"], answer: 0 },
        { type: "match", q: "Short /ɪ/ or long /iː/?", pairs: [["cream", "long /iː/"], ["chill", "short /ɪ/"], ["ice cream", "long /iː/"], ["fill", "short /ɪ/"]] },
        { type: "heading", text: "What do the words mean?" },
        { type: "choice", q: "dough: Can you eat it now?", options: ["Not yet.", "Yes, it's ready."], answer: 0 },
        { type: "choice", q: "dough: Is it before or after the oven?", options: ["before", "after"], answer: 0 },
        { type: "choice", q: "chill: Do we put it in the oven or the fridge?", options: ["the fridge", "the oven"], answer: 0 },
        { type: "choice", q: "cream butter and sugar: Do we cut them or mix them fast?", options: ["mix them fast", "cut them"], answer: 0 },
        { type: "choice", q: "Finally: Is it the first step or the last step?", options: ["the last step", "the first step"], answer: 0 },
        { type: "heading", text: "First, … Then, … After that, … Finally, …", sub: "Make a small pause after each word. Your voice goes up, then down on the last step." },
        { type: "reading", text: "**How to make a cup of tea**\n**First,** boil the water. **Then,** put a tea bag in a cup. **After that,** pour the water into the cup. **Finally,** add some sugar or lemon and enjoy!" },
        { type: "gap", q: "___, mix the dry ingredients. (the first step)", answer: ["First"] },
        { type: "gap", q: "___, cream the butter and sugar.", answer: ["Then"] },
        { type: "gap", q: "After ___, add the molasses, egg and vanilla.", answer: ["that"] },
        { type: "gap", q: "___, cool the cookies. (the last step)", answer: ["Finally"] },
        { type: "choice", q: "Which is more natural for a recipe?", options: ["First, … Then, … After that, … Finally, …", "Firstly then after finally"], answer: 0 },
        { type: "write", q: "Explain the cookie recipe to a partner without looking at the card. Write it in four steps: First, … Then, … After that, … Finally, …" },

        { type: "heading", deco: "img/deco/tree.png", text: "Task 5. The bake sale", sub: "Your class is selling gingerbread cookies at the school winter fair. In groups of three, you have 10 minutes to agree on ONE cookie." },
        { type: "reading", text: "**Decide together:**\n1. The shape and one decoration.\n2. One change to the recipe, if you need it.\n3. A name for your cookie.\n\n**Shapes:** gingerbread man · star · heart · your idea\n**Decorations:** white icing · chocolate · sprinkles · sugar (already in the recipe, free)\n**Swaps:** egg → 3 tablespoons of apple sauce · butter → vegan butter · molasses → honey\n\nEach of you has a **secret card**. Tell the group about it, but don't show it. Your cookie must work for all three cards.\n**Card A:** Your best friend wants to buy a cookie, but she can't eat eggs.\n**Card B:** You will post the cookies online, so they must look amazing.\n**Card C:** You have money for one decoration that you buy.\n\n**Useful phrases:** Let's… · What about…? · What do you think? · I agree. · I'm not sure, because…" },
        { type: "choice", q: "How many decorations can you buy?", options: ["one", "two", "three"], answer: 0 },
        { type: "choice", q: "How many minutes do you have?", options: ["10", "5", "30"], answer: 0 },
        { type: "choice", q: "Can you show your secret card?", options: ["No, only tell the group about it.", "Yes."], answer: 0 },
        { type: "write", q: "Prepare: write key words only (no full sentences) for your ideas." },
        { type: "choice", q: "Card A: which swap do you need?", options: ["egg → apple sauce", "butter → vegan butter", "molasses → honey"], answer: 0 },
        { type: "choice", q: "Card C can pay for one decoration. Which one is free?", options: ["sugar", "chocolate", "white icing"], answer: 0 },
        { type: "write", q: "Our cookie – Name:" },
        { type: "write", q: "Shape:" },
        { type: "write", q: "Decoration:" },
        { type: "write", q: "Change to the recipe:" },
        { type: "write", q: "How we make it: First, … Then, … After that, … Finally, …" },
        { type: "write", q: "Extra: the shop has no brown sugar! What do you do?" },

        { type: "heading", deco: "img/deco/disco-ball.png", text: "Task 6. Present and vote", sub: "Each group presents its cookie: name, shape, decoration, and how to make it with First, … Finally, … Then everyone votes for the cookie they would buy (not their own!)." },
        { type: "checklist", title: "When you speak, check:", items: ["I said dough, oven and ingredients correctly", "I used First, … Then, … After that, … Finally, … with small pauses", "I made suggestions: Let's… / What about…?", "I asked others: What do you think?", "Our cookie works for all three cards"] },
        { type: "write", q: "Which cookie did you vote for? Why?" },

        { type: "heading", deco: "img/deco/sparkles.png", text: "Task 7. Find and fix the mistakes", sub: "Are these sentences correct? Your teacher will also write some sentences from your group work." },
        { type: "choice", q: "Put the dough in oven.", options: ["Wrong: Put the dough in the oven.", "Correct"], answer: 0 },
        { type: "choice", q: "Let's make star cookies with white icing.", options: ["Correct", "Wrong"], answer: 0 },
        { type: "choice", q: "Our cookie is beautifuller than yours.", options: ["Wrong: more beautiful", "Correct"], answer: 0 },
        { type: "choice", q: "What about apple sauce instead of an egg?", options: ["Correct", "Wrong"], answer: 0 },
        { type: "choice", q: "Firstly, mix the flour. Secondly, cream the butter.", options: ["OK, but First, … Then, … is more natural for a recipe.", "Wrong grammar"], answer: 0 },
        { type: "write", q: "Tell a new partner how to make your group's cookie in four steps. Use one corrected sentence. Write what you said." },

        { type: "heading", deco: "img/deco/bow-small.png", text: "Task 8. Words in Ukrainian", sub: "Match the English words with the Ukrainian translation." },
        { type: "match", q: "English → українською", pairs: [["oven", "духовка"], ["cinnamon", "кориця"], ["ingredients", "інгредієнти"], ["chill", "охолодити (у холодильнику)"], ["dough", "тісто"], ["flour", "борошно"], ["cream butter and sugar", "збити масло з цукром"], ["Finally", "Нарешті"], ["preheat", "розігріти"], ["First", "Спочатку"]] },
        { type: "heading", text: "Translate into English", sub: "Write the missing English words.", bank: ["dough", "oven", "ingredients", "cinnamon", "First", "Finally", "chill"] },
        { type: "gap", q: "Спочатку змішай борошно і корицю. → ___, mix the flour and cinnamon.", answer: ["First"] },
        { type: "gap", q: "Постав тісто в холодильник. → Put the ___ in the fridge.", answer: ["dough"] },
        { type: "gap", q: "Охолоди тісто одну годину. → ___ the dough for one hour.", answer: ["chill", "Chill"] },
        { type: "gap", q: "Розігрій духовку. → Preheat the ___.", answer: ["oven"] },
        { type: "gap", q: "Мені потрібні всі інгредієнти. → I need all the ___.", answer: ["ingredients"] },
        { type: "gap", q: "Я люблю запах кориці. → I love the smell of ___.", answer: ["cinnamon"] },
        { type: "gap", q: "Нарешті, прикрась печиво. → ___, decorate the cookies.", answer: ["Finally"] },
        { type: "write", q: "Translate: Потім збий масло з цукром." },
        { type: "write", q: "Translate: Пряники пахнуть імбиром і корицею." },

        { type: "heading", deco: "img/deco/snowflake.png", text: "Task 9. More speaking", sub: "Work with a partner. Speak for 1 minute about each question, then swap. Write key words only." },
        { type: "write", q: "What do people in your family bake for Christmas? Who bakes it? Explain one recipe in four steps: First, … Then, … After that, … Finally, …" },
        { type: "write", q: "Explain how to make your favourite food or drink (a sandwich, hot chocolate, varenyky…). Your partner listens and guesses what it is." },
        { type: "write", q: "Cooking show! Be a TV chef for 1 minute: show the ingredients and explain how to make gingerbread cookies. Your partner is the audience and asks one question." },
        { type: "write", q: "Role play at the bake sale: one of you sells cookies, the other buys. Ask about the price, the ingredients (Does it have eggs?) and the decoration." },
        { type: "write", q: "Gingerbread or пряник? Tell your partner the word story in your own words. Which name do you like more? Why?" },
        { type: "checklist", title: "Speaking check:", items: ["I spoke for 1 minute without stopping", "I used First, … Then, … After that, … Finally, …", "I said dough, oven, ingredients and cinnamon correctly", "I asked my partner a question"] }
      ] },

    { day: 19, title: "At the Christmas café", skill: "Speaking · Polite requests",
      intro: "Order in a café.",
      items: [
        { type: "choice", q: "___ I have a hot chocolate, please?", options: ["Could", "Should", "Would"], answer: 0 },
        { type: "choice", q: "Waiter: “What would you like?” You: “___”", options: ["I'd like a gingerbread cookie, please.", "I like cookie.", "Give cookie."], answer: 0 },
        { type: "gap", q: "Would you ___ cream on top?", answer: ["like"] },
        { type: "choice", q: "Waiter: “Anything else?” You: “___”", options: ["No, thank you. That's all.", "Yes, I'm fine.", "Please, no."], answer: 0 },
        { type: "choice", q: "Is it to eat in or to ___?", options: ["take away", "take out of", "go away"], answer: 0 },
        { type: "order", q: "Put the words in order.", answer: "Can I have the bill please" }
      ] },

    { day: 20, title: "The winter library", skill: "Reading · A short story",
      intro: "Read the story and answer the questions.",
      text: "Every December, Anna went to the old library in her town. One snowy evening, she found a small red book on a high shelf. There was no name on the cover. When she opened it, a piece of paper fell out. It said: “Thank you for reading. Please leave a kind message for the next reader.” Anna smiled. She wrote, “I hope this book makes your winter warm,” and put the paper back. A week later, she came back. The book was there again, and there was a new note inside: “It did! Merry Christmas, from Tom.”",
      items: [
        { type: "choice", q: "When did Anna go to the library?", options: ["every December", "every summer", "every Monday"], answer: 0 },
        { type: "choice", q: "Where did she find the book?", options: ["on a high shelf", "on the floor", "in her bag"], answer: 0 },
        { type: "choice", q: "There was a name on the cover.", options: ["True", "False"], answer: 1 },
        { type: "choice", q: "What did the paper ask her to do?", options: ["leave a kind message", "buy the book", "read it quickly"], answer: 0 },
        { type: "gap", q: "A week ___, she came back.", answer: ["later"] },
        { type: "choice", q: "Who wrote the second note?", options: ["Tom", "Anna", "the librarian"], answer: 0 }
      ] },

    { day: 21, title: "Have you ever...?", skill: "Grammar · Present perfect",
      intro: "Talk about your experiences.",
      items: [
        { type: "choice", q: "Have you ever ___ a Christmas market?", options: ["visited", "visit", "visiting"], answer: 0 },
        { type: "choice", q: "I have never ___ mulled apple juice.", options: ["tried", "try", "tryed"], answer: 0 },
        { type: "gap", q: "___ you ever made a snow angel?", answer: ["have"] },
        { type: "gap", q: "She has ___ (be) to London twice.", answer: ["been"] },
        { type: "choice", q: "I ___ to Lviv last winter.", options: ["went", "have gone", "have been"], answer: 0 },
        { type: "order", q: "Put the words in order.", answer: "I have never seen a reindeer" }
      ] },

    { day: 22, title: "Inside the snow globe", skill: "Grammar · Prepositions of place",
      intro: "Look at the snow globe and complete the sentences.",
      items: [
        { type: "gap", q: "There is a little house ___ the snow globe.", answer: ["in", "inside"] },
        { type: "gap", q: "The trees are next ___ the house.", answer: ["to"] },
        { type: "gap", q: "The snow globe is ___ the shelf.", answer: ["on"] },
        { type: "choice", q: "The wooden base is ___ the glass.", options: ["under", "above", "between"], answer: 0 },
        { type: "choice", q: "The house is ___ two trees.", options: ["between", "among of", "next"], answer: 0 },
        { type: "choice", q: "The snow is falling ___ the roof.", options: ["onto", "under", "behind of"], answer: 0 }
      ] },

    { day: 23, title: "Kind and excited", skill: "Vocabulary · -ed and -ing adjectives",
      intro: "Choose or write the right adjective.",
      items: [
        { type: "choice", q: "The film was really ___. I fell asleep.", options: ["boring", "bored"], answer: 0 },
        { type: "choice", q: "I was ___ when I got a surprise present.", options: ["surprised", "surprising"], answer: 0 },
        { type: "choice", q: "Waiting for the holidays is so ___!", options: ["exciting", "excited"], answer: 0 },
        { type: "gap", q: "The children were very ___ (excite) on Christmas morning.", answer: ["excited"] },
        { type: "gap", q: "It was an ___ (amaze) gift!", answer: ["amazing"] },
        { type: "choice", q: "Which is a kind thing to do?", options: ["help a neighbour carry bags", "forget a friend's birthday", "eat the last cookie"], answer: 0 }
      ] },

    { day: 24, title: "The big review", skill: "Review",
      intro: "Show what you learned this December!",
      items: [
        { type: "choice", q: "Christmas Day is ___ 25 December.", options: ["on", "in", "at"], answer: 0 },
        { type: "choice", q: "This is the ___ day of the year!", options: ["best", "goodest", "better"], answer: 0 },
        { type: "gap", q: "I ___ (wrap) the presents last night.", answer: ["wrapped"] },
        { type: "choice", q: "Would you like ___ cocoa?", options: ["some", "many", "a"], answer: 0 },
        { type: "gap", q: "Next year I'm going ___ learn more English!", answer: ["to"] },
        { type: "choice", q: "Have you ever ___ a snowman?", options: ["built", "build", "builded"], answer: 0 },
        { type: "order", q: "Put the words in order.", answer: "Merry Christmas and a Happy New Year" }
      ] }
  ]
};
