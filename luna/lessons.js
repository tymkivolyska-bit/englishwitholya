/* Luna's lessons.
   To add a lesson, copy one block below and change the text. Each lesson has:
     id       a short unique id, e.g. "l7" (progress is saved by this id, so don't rename old ones)
     title    English title;  ua  Ukrainian subtitle
     words    new words: [english, ukrainian]
     tasks    a list of tasks. Task types:
       choose  { type:"choose", title, items:[{ q:"Sentence with ___", options:[...], answer:"..." }] }
       fill    { type:"fill", title, bank:[optional word hints], items:[{ q:"Sentence with ___", answer:"word" or ["word","other ok answer"] or "*" (any answer is fine) }] }
       match   { type:"match", title, pairs:[[left,right], ...] }
       order   { type:"order", title, items:["Full correct sentence.", ...] }   (the words are mixed up for her)
     Every task can also have  ua:"instruction in Ukrainian",  intro:"<p>html shown above the task</p>",  say:"text read aloud by the Listen button".
     choose and fill items can have  img:"img/panda.webp";  a match pair can use a picture path instead of a word.
     A lesson can have  rule:[[english, ukrainian], ...]  shown as a "Remember" card (title from ruleTitle).
*/
window.LESSONS = [
  {
    id: "there",
    title: "There is a panda on the bus!",
    ua: "There is / there are · Хто їде в рожевому автобусі?",
    words: [["panda", "панда"], ["wolf", "вовк"], ["giraffe", "жирафа"], ["bus", "автобус"], ["car", "машина"], ["balloon", "повітряна кулька"], ["cloud", "хмара"],
            ["tall", "високий"], ["short", "низький"], ["big", "великий"], ["small", "маленький"], ["cute", "милий"], ["scary", "страшний"]],
    ruleTitle: "There is · There are",
    rule: [
      ["There is a panda.", "є одна панда (1)"],
      ["There are four balloons.", "є чотири кульки (2, 3, 4…)"],
      ["There isn't a car.", "немає машини (1)"],
      ["There aren't any cats.", "немає котів (багато)"],
      ["Is there a wolf? — Yes, there is. / No, there isn't.", "питання про одного"],
      ["Are there any balloons? — Yes, there are. / No, there aren't.", "питання про багатьох"]
    ],
    tasks: [
      {
        type: "match", title: "Warm-up: Who is who?", ua: "Розминка: з'єднай картинку зі словом",
        pairs: [["img/panda.webp", "panda"], ["img/wolf.webp", "wolf"], ["img/bus.webp", "bus"], ["img/giraffe.webp", "giraffe"]]
      },
      {
        type: "fill", title: "Oops! The wolf mixed up the letters", ua: "Ой! Вовк переплутав літери. Напиши слово правильно",
        intro: '<p class="speech">Hee-hee! I like mixing letters! 🐺</p>',
        bank: ["tall", "cute", "big", "short", "small", "scary"],
        items: [
          { q: "tlla → ___", answer: "tall" },
          { q: "teuc → ___", answer: "cute" },
          { q: "gib → ___", answer: "big" },
          { q: "sothr → ___", answer: "short" },
          { q: "lslma → ___", answer: "small" },
          { q: "yrcas → ___", answer: "scary" }
        ]
      },
      {
        type: "choose", title: "What is it like?", ua: "Яке воно? Обери прикметник",
        items: [
          { img: "img/bus.webp", q: "It's a ___ pink bus.", options: ["big", "small", "short"], answer: "big" },
          { img: "img/panda.webp", q: "It's a ___ panda with balloons.", options: ["scary", "cute", "tall"], answer: "cute" },
          { img: "img/giraffe.webp", q: "Giraffes are very ___!", options: ["short", "small", "tall"], answer: "tall" },
          { img: "img/wolf.webp", q: "The wolf wants to be scary… but he is ___! 😄", options: ["cute", "big", "tall"], answer: "cute" }
        ]
      },
      {
        type: "choose", title: "Help the wolf! Which sentence is correct?", ua: "Вовк наробив помилок. Яке речення правильне?",
        items: [
          { q: "1)", options: ["Is a bus big.", "It's a big bus."], answer: "It's a big bus." },
          { q: "2)", options: ["What its is?", "What is it?"], answer: "What is it?" },
          { q: "3)", options: ["It's a small car.", "It's a smol car."], answer: "It's a small car." },
          { q: "4)", options: ["It qut cat.", "It's a cute cat."], answer: "It's a cute cat." }
        ]
      },
      {
        type: "choose", title: "All aboard the pink bus!", ua: "Подивись на картинку і обери is або are",
        intro:
          '<div class="scene" role="img" aria-label="A pink bus. A panda with four balloons is on the roof. A giraffe sits on a cloud. A little wolf sits next to the bus.">' +
            '<img class="s-giraffe" src="img/giraffe.webp" alt="">' +
            '<img class="s-bus" src="img/bus.webp" alt="">' +
            '<img class="s-panda" src="img/panda.webp" alt="">' +
            '<img class="s-wolf" src="img/wolf.webp" alt="">' +
          '</div>' +
          '<p>Look! <b>There is</b> a pink bus. <b>There is</b> a panda on the bus. <b>There are</b> four balloons. ' +
          '<b>There is</b> a giraffe on a cloud and <b>there is</b> a little wolf next to the bus. But wait… <b>there isn\'t</b> a driver! Who is driving the bus?! 😱</p>',
        say: "Look! There is a pink bus. There is a panda on the bus. There are four balloons. There is a giraffe on a cloud, and there is a little wolf next to the bus. But wait... there isn't a driver! Who is driving the bus?",
        items: [
          { q: "There ___ a pink bus.", options: ["is", "are"], answer: "is" },
          { q: "There ___ four balloons.", options: ["is", "are"], answer: "are" },
          { q: "There ___ a giraffe on a cloud.", options: ["is", "are"], answer: "is" },
          { q: "There ___ any cats on the bus. (No cats!)", options: ["is", "are", "aren't"], answer: "aren't" },
          { q: "There ___ a driver. Oh no!", options: ["isn't", "aren't"], answer: "isn't" }
        ]
      },
      {
        type: "choose", title: "True or silly?", ua: "Правда чи нісенітниця? Подивись на картинку вище",
        items: [
          { q: "There is a panda on the bus.", options: ["True ✓", "Silly ✗"], answer: "True ✓" },
          { q: "There are ten wolves on the bus.", options: ["True ✓", "Silly ✗"], answer: "Silly ✗" },
          { q: "There are four pink balloons.", options: ["True ✓", "Silly ✗"], answer: "True ✓" },
          { q: "There is a giraffe in the car.", options: ["True ✓", "Silly ✗"], answer: "Silly ✗" },
          { q: "There isn't a driver.", options: ["True ✓", "Silly ✗"], answer: "True ✓" }
        ]
      },
      {
        type: "fill", title: "Write is, are, isn't or aren't", ua: "Впиши is, are, isn't або aren't (✗ = немає)",
        bank: ["is", "are", "isn't", "aren't"],
        items: [
          { img: "img/panda.webp", q: "There ___ four balloons.", answer: "are" },
          { img: "img/giraffe.webp", q: "There ___ a pink bow on the giraffe.", answer: "is" },
          { img: "img/wolf.webp", q: "✗ There ___ a hat on the wolf.", answer: ["isn't", "is not"] },
          { img: "img/bus.webp", q: "✗ There ___ any people on the bus.", answer: ["aren't", "are not"] },
          { img: "img/bus.webp", q: "There ___ lots of pink seats on the bus.", answer: "are" }
        ]
      },
      {
        type: "choose", title: "Questions: Is there…? Are there…?", ua: "Обери правильну відповідь",
        items: [
          { img: "img/giraffe.webp", q: "Is there a giraffe on the cloud?", options: ["Yes, there is.", "Yes, there are."], answer: "Yes, there is." },
          { img: "img/panda.webp", q: "Are there any balloons?", options: ["Yes, there are.", "No, there isn't."], answer: "Yes, there are." },
          { img: "img/wolf.webp", q: "Is there a scary wolf?", options: ["No, there isn't. He is cute!", "No, there aren't."], answer: "No, there isn't. He is cute!" },
          { img: "img/bus.webp", q: "Are there any cars on the bus?", options: ["No, there aren't.", "No, there isn't."], answer: "No, there aren't." }
        ]
      },
      {
        type: "order", title: "Make the sentences", ua: "Склади речення",
        items: ["There is a cute panda on the bus.", "There are four pink balloons.", "There isn't a driver on the bus.", "Is there a giraffe on the cloud?"]
      },
      {
        type: "fill", title: "Your turn! Make the bus funny", ua: "Твоя черга! Придумай, хто ще їде в автобусі (будь-яке слово англійською)",
        intro: '<p>Write any animal or thing. Be silly! 🦄🍕🐸 · <span class="ua">Напиши будь-яку тварину чи річ — чим смішніше, тим краще!</span></p>',
        free: true,
        items: [
          { q: "There is a ___ on the bus.", answer: "*" },
          { q: "There are three ___ on the roof.", answer: "*" },
          { q: "There isn't a ___ next to the bus.", answer: "*" }
        ]
      }
    ]
  },
  {
    id: "kitchen",
    title: "What's in the kitchen?",
    ua: "На кухні · Is there…? Are there…?",
    words: [["kitchen", "кухня"], ["oven", "духовка"], ["refrigerator (fridge)", "холодильник"], ["microwave", "мікрохвильовка"], ["plate", "тарілка"], ["bowl", "миска"],
            ["cup", "чашка"], ["mug", "кухоль, горнятко"], ["knife (two knives)", "ніж (ножі)"], ["fork", "виделка"], ["spoon", "ложка"], ["chopsticks", "палички для їжі"]],
    ruleTitle: "Is there…? Are there…?",
    rule: [
      ["one = singular: a fork, a cup, an oven", "однина (одна річ)"],
      ["more than one = plural: forks, cups, knives", "множина (багато)"],
      ["Is there a fork? — Yes, there is a fork.", "так, є"],
      ["Is there a fork? — No, there isn't a fork.", "ні, немає"],
      ["Are there any spoons? — Yes, there are some spoons.", "так, є (some)"],
      ["Are there any spoons? — No, there aren't any spoons.", "ні, немає (any)"]
    ],
    tasks: [
      {
        type: "plate", title: "Warm-up: What is on your plate today?", ua: "Розминка: що сьогодні на твоїй тарілці? Натискай на їжу, щоб покласти її на тарілку. Натисни на їжу на тарілці, щоб її забрати.",
        intro: '<p class="speech">Hmm… I am SO hungry! What is on your plate today, Luna? 🐼</p>',
        foods: [
          { e: "🍕", one: "a pizza", many: "pizzas" },
          { e: "🍎", one: "an apple", many: "apples" },
          { e: "🍌", one: "a banana", many: "bananas" },
          { e: "🍓", one: "a strawberry", many: "strawberries" },
          { e: "🥚", one: "an egg", many: "eggs" },
          { e: "🥕", one: "a carrot", many: "carrots" },
          { e: "🍅", one: "a tomato", many: "tomatoes" },
          { e: "🥪", one: "a sandwich", many: "sandwiches" },
          { e: "🍪", one: "a cookie", many: "cookies" },
          { e: "🧁", one: "a cupcake", many: "cupcakes" },
          { e: "🍩", one: "a doughnut", many: "doughnuts" },
          { e: "🧦", one: "a sock", many: "socks", name: "sock?! 😄" }
        ]
      },
      {
        type: "match", title: "Kitchen things", ua: "З'єднай картинку зі словом",
        pairs: [["img/oven.webp", "oven"], ["img/knife.webp", "knife"], ["img/fork.webp", "fork"], ["img/cups.webp", "cups"], ["img/bowl.webp", "bowl"], ["img/mug.webp", "mug"], ["img/plate.webp", "plate"]]
      },
      {
        type: "cvc", title: "Let's read! Sound it out", ua: "Читаємо! Звук за звуком",
        intro: '<p class="speech">Psst, Luna! Every letter makes a sound. Put the sounds together and you can read! 🐼</p>',
        items: [
          { w: "cup", pic: "☕", options: ["☕", "🐶", "🍳"] },
          { w: "pan", pic: "🍳", options: ["🍳", "🐷", "🚌"] },
          { w: "pot", pic: "🍲", options: ["🥜", "🍲", "☀️"] },
          { w: "can", pic: "🥫", options: ["🐱", "🥫", "🛏️"] },
          { w: "nut", pic: "🥜", options: ["🥜", "🍳", "🦊"] },
          { w: "bun", pic: "🍞", options: ["☀️", "🚌", "🍞"] },
          { w: "pig", pic: "🐷", options: ["🐷", "🐔", "☕"] },
          { w: "bus", pic: "🚌", options: ["🛏️", "🚌", "🐶"] },
          { w: "hot", pic: "🔥", options: ["🔥", "🐱", "🥫"] },
          { w: "fox", pic: "🦊", options: ["📦", "🦊", "🐷"] }
        ]
      },
      {
        type: "fill", title: "Writing: the missing letter", ua: "Письмо: впиши пропущену літеру (a, e, i, o, u)",
        bank: ["a", "e", "i", "o", "u"],
        items: [
          { q: "☕  c ___ p", answer: "u" },
          { q: "🍳  p ___ n", answer: "a" },
          { q: "🍲  p ___ t", answer: "o" },
          { q: "🐷  p ___ g", answer: "i" },
          { q: "🛏️  b ___ d", answer: "e" },
          { q: "🚌  b ___ s", answer: "u" }
        ]
      },
      {
        type: "order", letters: true, title: "Writing: build the word", ua: "Склади слово з літер",
        items: [{ s: "mug", img: "img/mug.webp" }, { s: "cup", img: "img/cups.webp" }, { s: "fork", img: "img/fork.webp" }, { s: "bowl", img: "img/bowl.webp" }, { s: "oven", img: "img/oven.webp" }]
      },
      {
        type: "fill", title: "Writing: write the word", ua: "Напиши слово сама 🖊",
        items: [
          { img: "img/mug.webp", q: "It's a ___.", answer: "mug" },
          { img: "img/plate.webp", q: "It's a ___.", answer: "plate" },
          { img: "img/knife.webp", q: "It's a ___. (k is silent! 🤫)", answer: "knife" },
          { img: "img/bowl.webp", q: "It's a ___.", answer: "bowl" },
          { img: "img/cups.webp", q: "There are three ___.", answer: "cups" },
          { img: ["img/fork.webp", "img/fork.webp"], q: "There are two ___.", answer: "forks" }
        ]
      },
      {
        type: "choose", title: "One or more than one?", ua: "Однина (одна річ) чи множина (багато)?",
        items: [
          { q: "plates", options: ["one", "more than one"], answer: "more than one" },
          { q: "knife", options: ["one", "more than one"], answer: "one" },
          { q: "spoons", options: ["one", "more than one"], answer: "more than one" },
          { q: "chopsticks", options: ["one", "more than one"], answer: "more than one" },
          { q: "mug", options: ["one", "more than one"], answer: "one" },
          { q: "bowl", options: ["one", "more than one"], answer: "one" },
          { q: "cups", options: ["one", "more than one"], answer: "more than one" },
          { q: "refrigerator", options: ["one", "more than one"], answer: "one" },
          { q: "forks", options: ["one", "more than one"], answer: "more than one" },
          { q: "oven", options: ["one", "more than one"], answer: "one" }
        ]
      },
      {
        type: "choose", title: "Riddles: What am I?", ua: "Загадки: хто я? Прочитай підказки",
        items: [
          { q: "You use me to cut things. I am sharp. What am I?", options: ["a knife", "a fork"], answer: "a knife" },
          { q: "I am big. I keep your food cold. What am I?", options: ["a microwave", "a refrigerator"], answer: "a refrigerator" },
          { q: "I come in a pair. You use me to eat. What am I?", options: ["chopsticks", "spoons"], answer: "chopsticks" },
          { q: "I am small. You use me for tea. What am I?", options: ["a bowl", "a cup"], answer: "a cup" },
          { q: "I am pink and hot. I cook pizza. What am I?", options: ["an oven", "a plate"], answer: "an oven" },
          { q: "I have little teddy bears on me. You drink cocoa from me. What am I?", options: ["a mug", "a knife"], answer: "a mug" }
        ]
      },
      {
        type: "choose", title: "Luna's pink kitchen", ua: "Подивись на кухню і дай відповідь",
        intro:
          '<div class="scene kitchen" role="img" aria-label="A pink kitchen: a pink oven with a striped bowl on it, a teddy-bear mug, three cups, a plate with a fork and a knife, and a panda with balloons.">' +
            '<img class="k-oven" src="img/oven.webp" alt="">' +
            '<img class="k-bowl" src="img/bowl.webp" alt="">' +
            '<img class="k-mug" src="img/mug.webp" alt="">' +
            '<img class="k-cups" src="img/cups.webp" alt="">' +
            '<img class="k-plate" src="img/plate.webp" alt="">' +
            '<img class="k-fork" src="img/fork.webp" alt="">' +
            '<img class="k-knife" src="img/knife.webp" alt="">' +
            '<img class="k-panda" src="img/panda.webp" alt="">' +
          '</div>' +
          '<p>Welcome to the pink kitchen! <b>There is</b> a pink oven. <b>There is</b> a bowl on the oven. <b>There are</b> three cups: blue, yellow and pink. ' +
          '<b>There is</b> a mug with little teddy bears. <b>There is</b> a plate, a fork and a knife. And look… the panda from the bus is here! He is hungry, but <b>there isn\'t</b> any food on the plate! 🐼</p>',
        say: "Welcome to the pink kitchen! There is a pink oven. There is a bowl on the oven. There are three cups: blue, yellow and pink. There is a mug with little teddy bears. There is a plate, a fork and a knife. And look, the panda from the bus is here! He is hungry, but there isn't any food on the plate!",
        items: [
          { q: "Is there an oven?", options: ["Yes, there is.", "No, there isn't."], answer: "Yes, there is." },
          { q: "Are there any cups?", options: ["Yes, there are some cups.", "No, there aren't any cups."], answer: "Yes, there are some cups." },
          { q: "Is there a spoon?", options: ["Yes, there is a spoon.", "No, there isn't a spoon."], answer: "No, there isn't a spoon." },
          { q: "Is there a refrigerator?", options: ["Yes, there is a refrigerator.", "No, there isn't a refrigerator."], answer: "No, there isn't a refrigerator." },
          { q: "Are there any chopsticks?", options: ["Yes, there are some chopsticks.", "No, there aren't any chopsticks."], answer: "No, there aren't any chopsticks." },
          { q: "Is there a panda in the kitchen? 😄", options: ["Yes, there is!", "No, there isn't."], answer: "Yes, there is!" }
        ]
      },
      {
        type: "choose", title: "Look at the picture", ua: "Обери речення, яке підходить до картинки (🚫 = немає)",
        items: [
          { img: "img/bowl.webp", q: "", options: ["There is a bowl.", "There isn't a bowl."], answer: "There is a bowl." },
          { img: "img/knife.webp", no: true, q: "", options: ["There is a knife.", "There isn't a knife."], answer: "There isn't a knife." },
          { img: "img/cups.webp", q: "", options: ["There are some cups.", "There aren't any cups."], answer: "There are some cups." },
          { img: "img/plate.webp", no: true, q: "", options: ["There are some plates.", "There aren't any plates."], answer: "There aren't any plates." },
          { img: ["img/fork.webp", "img/fork.webp"], q: "", options: ["There is a fork.", "There are some forks."], answer: "There are some forks." },
          { img: "img/oven.webp", no: true, q: "", options: ["There is an oven.", "There isn't an oven."], answer: "There isn't an oven." }
        ]
      },
      {
        type: "fill", title: "Answer the questions", ua: "Впиши is, are, isn't або aren't",
        bank: ["is", "are", "isn't", "aren't"],
        items: [
          { img: "img/mug.webp", q: "Is there a mug? Yes, there ___ a mug.", answer: "is" },
          { img: "img/oven.webp", no: true, q: "Is there an oven? No, there ___ an oven.", answer: ["isn't", "is not"] },
          { img: "img/cups.webp", q: "Are there any cups? Yes, there ___ some cups.", answer: "are" },
          { img: "img/plate.webp", no: true, q: "Are there any plates? No, there ___ any plates.", answer: ["aren't", "are not"] },
          { img: "img/knife.webp", q: "Is there a knife? Yes, there ___ a knife.", answer: "is" },
          { img: ["img/bowl.webp", "img/bowl.webp"], q: "Are there any bowls? Yes, there ___ some bowls.", answer: "are" }
        ]
      },
      {
        type: "choose", title: "The panda made mistakes! Which is correct?", ua: "Панда помилилася! Обери правильне речення",
        items: [
          { q: "1)", options: ["Yes, there isn't a mug.", "Yes, there is a mug."], answer: "Yes, there is a mug." },
          { q: "2)", options: ["Yes, there are some chopsticks.", "No, there are some chopsticks."], answer: "Yes, there are some chopsticks." },
          { q: "3)", options: ["Yes, there is a spoons.", "Yes, there are some spoons."], answer: "Yes, there are some spoons." },
          { q: "4)", options: ["No, there aren't any cups.", "No, there are cups."], answer: "No, there aren't any cups." },
          { q: "5)", options: ["Yes, there are a microwave.", "Yes, there is a microwave."], answer: "Yes, there is a microwave." },
          { q: "6)", options: ["Yes, there is an oven.", "Yes, there isn't a oven."], answer: "Yes, there is an oven." },
          { q: "7)", options: ["No, there aren't any knife.", "No, there aren't any knives."], answer: "No, there aren't any knives." },
          { q: "8)", options: ["No, there isn't a bowls.", "No, there isn't a bowl."], answer: "No, there isn't a bowl." }
        ]
      },
      {
        type: "order", title: "Make the sentences", ua: "Склади речення",
        items: ["Yes, there are some chopsticks.", "No, there isn't a fork.", "No, there aren't any spoons.", "Yes, there is a microwave.", "Is there a mug in the kitchen?"]
      },
      {
        type: "speak", title: "Speaking: say your own sentences", ua: "Говоріння: скажи власні речення",
        intro: '<p class="speech">I want to hear YOUR sentences, Luna! Say them out loud! 🐼🎤</p>',
        items: [
          { img: "img/oven.webp", q: "Start with: There is …", need: ["there is"], hint: "There is a …", example: "There is a pink oven." },
          { img: "img/cups.webp", q: "Start with: There are …", need: ["there are"], hint: "There are …", example: "There are three cups." },
          { img: "img/plate.webp", no: true, q: "Start with: There isn't …", need: ["there isn't|there is no"], hint: "There isn't a …", example: "There isn't a plate." },
          { q: "What is on your plate today? (look at task 1)", need: ["there is|there are"], hint: "On my plate there is …", example: "On my plate there is a pizza and there are two strawberries." },
          { img: "img/knife.webp", q: "Ask a question: Is there …?", need: ["is there"], hint: "Is there a …?", example: "Is there a knife?" },
          { img: ["img/fork.webp", "img/fork.webp"], q: "Ask a question: Are there any …?", need: ["are there"], hint: "Are there any …?", example: "Are there any forks?" },
          { q: "Make a funny sentence! 😄", need: ["there"], hint: "There is a panda in the …", example: "There is a panda in the oven!" }
        ]
      },
      {
        type: "fill", title: "Your turn! What is in YOUR kitchen?", ua: "Твоя черга! Що є на твоїй кухні? Напиши будь-які слова англійською",
        free: true,
        items: [
          { q: "In my kitchen there is a ___.", answer: "*" },
          { q: "In my kitchen there are some ___.", answer: "*" },
          { q: "In my kitchen there isn't a ___.", answer: "*" }
        ]
      }
    ]
  },
  {
    id: "winter",
    title: "Snowy CVC words",
    ua: "Зимові слова: читаємо звук за звуком ❄️",
    words: [["hat", "шапка"], ["log", "колода"], ["mug", "горнятко"], ["sock", "шкарпетка"], ["dig", "копати"], ["fun", "весело"], ["dog", "собака"], ["mop", "швабра"], ["hen", "курка"],
            ["van", "фургон"], ["net", "сачок, сітка"], ["box", "коробка"], ["sun", "сонце"], ["bed", "ліжко"], ["tin", "бляшанка"], ["web", "павутина"], ["map", "мапа"], ["mud", "багнюка"]],
    video: { id: "RbKPdwBOPF8", title: "Watch the cartoon", ua: "Подивись мультик 🍿" },
    ruleTitle: "How to read a CVC word",
    rule: [
      ["c - a - t", "1) say each sound"],
      ["c-a-t → cat!", "2) say them fast together"],
      ["a, e, i, o, u", "vowels (голосні) are pink"],
      ["s-o-ck, d-u-ck", "ck = one sound /k/"]
    ],
    tasks: [
      {
        type: "spy", title: "Warm-up: I spy in the snow!", ua: "Розминка: прочитай слово і знайди це на картинці",
        intro: '<p class="speech">Brrr! It\'s snowy! I spy with my little eye… can you find everything? ❄️🔎</p>',
        img: "img/w/spy.webp", alt: "A snowy park with people, a cat, a van, a bag, a hat, a log, a web and a bun.",
        items: [
          { w: "cat", box: [22, 56, 34, 74] },
          { w: "van", box: [37, 55, 51, 68] },
          { w: "man", box: [2, 28, 22, 96] },
          { w: "hat", box: [34, 80, 48, 97] },
          { w: "bag", box: [72, 56, 81, 69] },
          { w: "kid", box: [29, 40, 39, 71] },
          { w: "web", box: [0, 0, 17, 21] },
          { w: "log", box: [76, 84, 100, 100] },
          { w: "bun", box: [93, 56, 100, 68] }
        ]
      },
      {
        type: "join", title: "Say it, join it", ua: "Скажи слово і склади його з літер",
        items: [
          { img: "img/w/hat.webp", w: "hat", cols: [["h", "j"], ["c", "a"], ["t", "v"]] },
          { img: "img/w/log.webp", w: "log", cols: [["p", "l"], ["o", "x"], ["g", "t"]] },
          { img: "img/w/mug.webp", w: "mug", cols: [["m", "s"], ["u", "a"], ["p", "g"]] },
          { img: "img/w/sock.webp", w: "sock", cols: [["s", "w"], ["a", "o"], ["ck", "ff"]] },
          { img: "img/w/dig.webp", w: "dig", cols: [["d", "k"], ["i", "e"], ["g", "ss"]] },
          { img: "img/w/fun.webp", w: "fun", cols: [["g", "f"], ["u", "a"], ["t", "n"]] }
        ]
      },
      {
        type: "fill", title: "Write it", ua: "Напиши слово сама 🖊",
        items: [
          { img: "img/w/hat.webp", q: "___", answer: "hat" },
          { img: "img/w/log.webp", q: "___", answer: "log" },
          { img: "img/w/mug.webp", q: "___", answer: "mug" },
          { img: "img/w/sock.webp", q: "___", answer: "sock" },
          { img: "img/w/sun.webp", q: "___", answer: "sun" },
          { img: "img/w/bed.webp", q: "___", answer: "bed" }
        ]
      },
      {
        type: "match", title: "Help the winter elf!", ua: "Допоможи зимовому ельфу: з'єднай слово з картинкою",
        pairs: [["img/w/dog.webp", "dog"], ["img/w/mop.webp", "mop"], ["img/w/hen.webp", "hen"], ["img/w/van.webp", "van"], ["img/w/net.webp", "net"], ["img/w/box.webp", "box"]]
      },
      {
        type: "colour", title: "Read and colour the scarf", ua: "Прочитай слова і розфарбуй шарф",
        key: [
          { w: "sun", img: "img/w/sun.webp", c: "#f6c915" },
          { w: "bed", img: "img/w/bed.webp", c: "#4cb562" },
          { w: "log", img: "img/w/log.webp", c: "#4a90d9" },
          { w: "tin", img: "img/w/tin.webp", c: "#e5484d" },
          { w: "cat", img: "img/w/cat.webp", c: "#9b59c4" },
          { w: "bus", img: "img/w/bus.webp", c: "#f39232" }
        ],
        words: ["bed", "bus", "sun", "log", "sun", "bed", "tin", "cat", "bus", "tin", "cat", "log", "cat", "log", "bus", "bed", "sun", "tin", "bed", "tin", "cat", "log", "bus", "sun"]
      },
      {
        type: "choose", title: "Rhyming snowmen ☃️", ua: "Римуємо: обери слово, яке римується (звучить схоже в кінці)",
        items: [
          { q: "hat rhymes with…", options: ["bat", "bed", "bug"], answer: "bat" },
          { q: "hat rhymes with…", options: ["dog", "cat", "pen"], answer: "cat" },
          { q: "bug rhymes with…", options: ["rug", "hen", "box"], answer: "rug" },
          { q: "bug rhymes with…", options: ["mug", "map", "log"], answer: "mug" },
          { q: "cog rhymes with…", options: ["dog", "bed", "hat"], answer: "dog" },
          { q: "cog rhymes with…", options: ["sun", "log", "net"], answer: "log" },
          { q: "pen rhymes with…", options: ["hen", "pig", "mud"], answer: "hen" },
          { q: "pen rhymes with…", options: ["tin", "cup", "ten"], answer: "ten" }
        ]
      },
      {
        type: "cvc", title: "Help the snowman through the maze", ua: "Допоможи сніговику пройти лабіринт: прочитай слово, обери картинку",
        intro: '<p class="speech">I\'m lost in the snow! Read the words and show me the way! ☃️</p>',
        items: [
          { w: "hat", pic: "img/w/hat.webp", options: ["img/w/hat.webp", "🕸️", "🗺️"] },
          { w: "web", pic: "🕸️", options: ["img/w/log.webp", "🕸️", "img/w/sock.webp"] },
          { w: "log", pic: "img/w/log.webp", options: ["img/w/mug.webp", "🗺️", "img/w/log.webp"] },
          { w: "mug", pic: "img/w/mug.webp", options: ["img/w/mug.webp", "img/w/hat.webp", "🕸️"] },
          { w: "s-o-ck", pic: "img/w/sock.webp", options: ["🗺️", "img/w/sock.webp", "img/w/log.webp"] },
          { w: "map", pic: "🗺️", options: ["img/w/mug.webp", "img/w/sock.webp", "🗺️"] }
        ]
      },
      {
        type: "order", title: "Unjumble the sentences", ua: "Склади речення",
        items: [
          { s: "The mug is hot.", img: "img/w/s-mug.webp" },
          { s: "I put on the red sock.", img: "img/w/s-sock.webp" },
          { s: "The dog is in the mud.", img: "img/w/s-mud.webp" },
          { s: "The man has a hat.", img: "img/w/s-hat.webp" }
        ]
      },
      {
        type: "speak", title: "Speaking: tell me about the pictures", ua: "Говоріння: розкажи про картинки",
        items: [
          { img: "img/w/s-mug.webp", q: "What is hot?", need: ["mug"], hint: "The mug is …", example: "The mug is hot." },
          { img: "img/w/s-mud.webp", q: "Where is the dog?", need: ["dog"], hint: "The dog is in the …", example: "The dog is in the mud." },
          { img: "img/w/s-hat.webp", q: "What has he got?", need: ["hat"], hint: "He has a …", example: "He has a blue hat." },
          { img: "img/w/s-sock.webp", q: "What does he put on?", need: ["sock|socks"], hint: "He puts on a …", example: "He puts on a red sock." },
          { img: "img/w/spy.webp", q: "What is in the snow? Start with: There is …", need: ["there is|there are"], hint: "There is a … in the snow.", example: "There is a cat in the snow." }
        ]
      }
    ]
  },
  {
    id: "wintervocab",
    title: "Warm winter clothes",
    ua: "Зима: одяг і зимові забави ⛄🧣",
    words: [["snowflake", "сніжинка"], ["snowman", "сніговик"], ["snowball", "сніжка"], ["snowboard", "сноуборд"], ["snow globe", "сніжна куля"], ["sledge", "санки"], ["hot chocolate", "гарячий шоколад"],
            ["scarf", "шарф"], ["gloves", "рукавички"], ["coat", "пальто"], ["boots", "чоботи"], ["earmuffs", "навушники від холоду"], ["is wearing", "вдягнений, носить"]],
    ruleTitle: "What is this? What are these?",
    rule: [
      ["What is this? — It is a scarf.", "одна річ"],
      ["What are these? — They are gloves.", "багато / пара"],
      ["The moose is wearing a scarf.", "лось у шарфі (одягнений)"],
      ["The children are wearing coats.", "діти в пальтах"]
    ],
    tasks: [
      {
        type: "spy", title: "Warm-up: What can you see in the picture?", ua: "Розминка: прочитай слово і знайди це на картинці",
        intro: '<p class="speech">Snow day! Everybody is playing in the park. Can you find these things? ❄️🔎</p>',
        img: "img/wv/park.webp", alt: "Children playing in a snowy park: a snowman, a sledge, snowballs, birds and the sun.",
        items: [
          { w: "snowman", box: [7, 22, 18, 54] },
          { w: "sledge", box: [73, 37, 93, 56] },
          { w: "snowball", box: [[44, 50, 51, 59], [18, 46, 24, 53]] },
          { w: "sun", box: [57, 0, 67, 11] },
          { w: "bird", box: [[32, 6, 38, 13], [47, 5, 54, 13], [61, 22, 69, 30], [69, 3, 74, 10]] },
          { w: "scarf", box: [[9, 32, 16, 47], [22, 54, 33, 71]] },
          { w: "boots", box: [[24, 76, 31, 95], [32, 75, 38, 87], [58, 80, 66, 93], [76, 68, 83, 77]] },
          { w: "coat", box: [[26, 54, 39, 73], [61, 54, 78, 78], [17, 36, 24, 49], [78, 34, 87, 47]] }
        ]
      },
      {
        type: "match", title: "Snow fun", ua: "З'єднай картинку зі словом",
        pairs: [["img/wv/snowflake.webp", "snowflake"], ["img/wv/snowman.webp", "snowman"], ["img/wv/snowboard.webp", "snowboard"], ["img/wv/snowglobe.webp", "snow globe"], ["img/wv/sledge.webp", "sledge"], ["img/wv/hotchocolate.webp", "hot chocolate"]]
      },
      {
        type: "match", title: "Warm clothes", ua: "Теплий одяг: з'єднай картинку зі словом",
        pairs: [["img/wv/scarf.webp", "scarf"], ["img/wv/gloves.webp", "gloves"], ["img/wv/coat.webp", "coat"], ["img/wv/boots.webp", "boots"], ["img/wv/earmuffs.webp", "earmuffs"]]
      },
      {
        type: "choose", title: "What is this? What are these?", ua: "Одна річ — It is a… Пара або багато — They are…",
        items: [
          { img: "img/wv/snowflake.webp", q: "What is this?", options: ["It is a snowflake.", "They are snowflakes."], answer: "It is a snowflake." },
          { img: "img/wv/gloves.webp", q: "What are these?", options: ["It is a glove.", "They are gloves."], answer: "They are gloves." },
          { img: "img/wv/coat.webp", q: "What is this?", options: ["It is a coat.", "They are coats."], answer: "It is a coat." },
          { img: "img/wv/boots.webp", q: "What are these?", options: ["They are boots.", "It is a boot."], answer: "They are boots." },
          { img: "img/wv/earmuffs.webp", q: "What are these?", options: ["It is a scarf.", "They are earmuffs."], answer: "They are earmuffs." },
          { img: "img/wv/snowglobe.webp", q: "What is this?", options: ["It is a snow globe.", "It is a snowball."], answer: "It is a snow globe." },
          { img: "img/wv/sledge.webp", q: "What is this?", options: ["It is a snowboard.", "It is a sledge."], answer: "It is a sledge." }
        ]
      },
      {
        type: "choose", title: "Let's play! What am I?", ua: "Загадки: прочитай підказки і вгадай",
        items: [
          { q: "I am made from snow. People like to put a scarf on me. What am I?", options: ["a snowman", "a snowflake"], answer: "a snowman" },
          { q: "I help people go down a mountain. You can stand on me. What am I?", options: ["a snowboard", "a coat"], answer: "a snowboard" },
          { q: "You drink me when it is cold outside. I am sweet and warm. What am I?", options: ["a snow globe", "a hot chocolate"], answer: "a hot chocolate" },
          { q: "I am tiny, white and cold. I fall from the sky. What am I?", options: ["a snowflake", "a sledge"], answer: "a snowflake" },
          { q: "We keep your hands warm. What are we?", options: ["boots", "gloves"], answer: "gloves" },
          { q: "We keep your ears warm. We look like fluffy balls! What are we?", options: ["earmuffs", "boots"], answer: "earmuffs" }
        ]
      },
      {
        type: "fill", title: "What are they wearing?", ua: "Що вони вдягнули? Впиши слово",
        bank: ["scarf", "earmuffs", "coats", "sledge"],
        items: [
          { img: "img/wv/moose.webp", q: "The moose is wearing a ___. 🫎", answer: "scarf" },
          { img: "img/wv/moose.webp", q: "The moose is wearing blue ___ on his ears.", answer: "earmuffs" },
          { img: "img/wv/children.webp", q: "The children are wearing ___.", answer: ["coats", "scarves", "boots", "hats", "gloves"] },
          { img: "img/wv/children.webp", q: "They are on a ___. Wheee!", answer: "sledge" }
        ]
      },
      {
        type: "order", letters: true, title: "Writing: build the word", ua: "Склади слово з літер",
        items: [{ s: "coat", img: "img/wv/coat.webp" }, { s: "boots", img: "img/wv/boots.webp" }, { s: "scarf", img: "img/wv/scarf.webp" }, { s: "gloves", img: "img/wv/gloves.webp" }, { s: "snowman", img: "img/wv/snowman.webp" }]
      },
      {
        type: "fill", title: "Writing: write the word", ua: "Напиши слово сама 🖊",
        items: [
          { img: "img/wv/coat.webp", q: "It is a ___.", answer: "coat" },
          { img: "img/wv/scarf.webp", q: "It is a ___.", answer: "scarf" },
          { img: "img/wv/boots.webp", q: "They are ___.", answer: "boots" },
          { img: "img/wv/sledge.webp", q: "It is a ___.", answer: ["sledge", "sled"] },
          { img: "img/wv/snowman.webp", q: "It is a ___.", answer: "snowman" },
          { img: "img/wv/snowflake.webp", q: "It is a ___.", answer: "snowflake" }
        ]
      },
      {
        type: "order", title: "Make the sentences", ua: "Склади речення",
        items: [
          { s: "It is a snowman.", img: "img/wv/snowman.webp" },
          { s: "They are warm gloves.", img: "img/wv/gloves.webp" },
          { s: "The moose is wearing a scarf.", img: "img/wv/moose.webp" },
          { s: "The children are on a sledge.", img: "img/wv/children.webp" }
        ]
      },
      {
        type: "speak", title: "Speaking: talk about winter", ua: "Говоріння: скажи вголос",
        intro: '<p class="speech">Your turn, Luna! Say it out loud! 🎤❄️</p>',
        items: [
          { img: "img/wv/scarf.webp", q: "What is this?", need: ["it is|it's", "scarf"], hint: "It is a …", example: "It is a scarf." },
          { img: "img/wv/boots.webp", q: "What are these?", need: ["they are|they're", "boots"], hint: "They are …", example: "They are boots." },
          { img: "img/wv/moose.webp", q: "What is the moose wearing?", need: ["wearing"], hint: "The moose is wearing …", example: "The moose is wearing a scarf and earmuffs." },
          { img: "img/wv/park.webp", q: "What can you see in the picture?", need: ["i can see|there is|there are"], hint: "I can see …", example: "I can see a snowman and a sledge." },
          { q: "What are YOU wearing today?", need: ["wearing"], hint: "I am wearing …", example: "I am wearing a pink coat and boots." }
        ]
      }
    ]
  },
  {
    id: "xmas",
    title: "Decorate the Christmas tree",
    ua: "Різдвяна ялинка: читаємо CVC-слова · урок на 60 хвилин 🎄",
    words: [["cat", "кіт"], ["fox", "лис"], ["bat", "бита"], ["pig", "порося"], ["pan", "сковорідка"], ["zip", "блискавка"], ["sun", "сонце"], ["bus", "автобус"],
            ["net", "сачок"], ["bed", "ліжко"], ["log", "колода (тут: торт-поліно)"], ["jam", "джем"], ["tap", "кран"], ["pin", "кнопка"], ["pen", "ручка"], ["box", "коробка"], ["bun", "булочка"], ["hat", "шапка"]],
    ruleTitle: "Lesson plan · 60 minutes",
    rule: [
      ["1–2. Decorate the tree · First sound", "10 min"],
      ["3–4. Build the word · Match", "13 min"],
      ["5–6. Missing letter · Write the word", "12 min"],
      ["7–8. Read the story and answer · True or false", "15 min"],
      ["9–10. Story sentences · Speaking", "10 min"]
    ],
    tasks: [
      {
        type: "tree", min: 7, title: "Warm-up: Decorate the Christmas tree!", ua: "Розминка: прикрась ялинку",
        intro: '<p class="speech">Ho-ho-ho! Our tree has no baubles! Read the words and decorate it, Luna! 🎄</p>',
        items: [
          { img: "img/xmas/cat.webp", w: "cat", options: ["cat", "cot", "cut"] },
          { img: "img/xmas/fox.webp", w: "fox", options: ["fix", "fox", "box"] },
          { img: "img/xmas/sun.webp", w: "sun", options: ["sun", "son", "sit"] },
          { img: "img/xmas/pig.webp", w: "pig", options: ["peg", "pig", "big"] },
          { img: "img/xmas/bus.webp", w: "bus", options: ["bus", "bat", "bun"] },
          { img: "img/xmas/bed.webp", w: "bed", options: ["bad", "bud", "bed"] },
          { img: "img/xmas/jam.webp", w: "jam", options: ["jam", "ham", "jet"] },
          { img: "img/xmas/net.webp", w: "net", options: ["nut", "net", "not"] },
          { img: "img/xmas/pan.webp", w: "pan", options: ["pin", "pen", "pan"] },
          { img: "img/xmas/zip.webp", w: "zip", options: ["zip", "zap", "lip"] },
          { img: "img/xmas/tap.webp", w: "tap", options: ["top", "tap", "tip"] },
          { img: "img/xmas/pen.webp", w: "pen", options: ["pen", "pan", "pin"] }
        ]
      },
      {
        type: "choose", baubles: true, min: 3, title: "Flash cards: what is the first sound?", ua: "З якого звуку починається слово? Обери кульку з літерою",
        items: [
          { img: "img/xmas/cat.webp", q: "", options: ["c", "b", "a"], answer: "c" },
          { img: "img/xmas/fox.webp", q: "", options: ["x", "f", "o"], answer: "f" },
          { img: "img/xmas/log.webp", q: "", options: ["l", "g", "d"], answer: "l" },
          { img: "img/xmas/zip.webp", q: "", options: ["s", "p", "z"], answer: "z" },
          { img: "img/xmas/bat.webp", q: "", options: ["b", "d", "p"], answer: "b" },
          { img: "img/xmas/jam.webp", q: "", options: ["g", "j", "m"], answer: "j" }
        ]
      },
      {
        type: "order", letters: true, baubles: true, sayWord: true, min: 8, title: "Word mat: use the bauble letters to build the word", ua: "Склади слово з кульок-літер",
        items: [{ s: "cat", img: "img/xmas/cat.webp" }, { s: "fox", img: "img/xmas/fox.webp" }, { s: "bat", img: "img/xmas/bat.webp" }, { s: "pig", img: "img/xmas/pig.webp" },
                { s: "pan", img: "img/xmas/pan.webp" }, { s: "zip", img: "img/xmas/zip.webp" }, { s: "log", img: "img/xmas/log.webp" }, { s: "pin", img: "img/xmas/pin.webp" }]
      },
      {
        type: "match", min: 5, title: "Match the baubles", ua: "З'єднай кульку зі словом",
        pairs: [["img/xmas/net.webp", "net"], ["img/xmas/bed.webp", "bed"], ["img/xmas/jam.webp", "jam"], ["img/xmas/tap.webp", "tap"], ["img/xmas/pin.webp", "pin"], ["img/xmas/pen.webp", "pen"]]
      },
      {
        type: "fill", min: 6, title: "The missing letter", ua: "Впиши пропущену голосну (a, e, i, o, u)",
        bank: ["a", "e", "i", "o", "u"],
        items: [
          { img: "img/xmas/cat.webp", q: "c ___ t", answer: "a" },
          { img: "img/xmas/fox.webp", q: "f ___ x", answer: "o" },
          { img: "img/xmas/pig.webp", q: "p ___ g", answer: "i" },
          { img: "img/xmas/sun.webp", q: "s ___ n", answer: "u" },
          { img: "img/xmas/bed.webp", q: "b ___ d", answer: "e" },
          { img: "img/xmas/jam.webp", q: "j ___ m", answer: "a" },
          { img: "img/xmas/pen.webp", q: "p ___ n", answer: "e" },
          { img: "img/xmas/log.webp", q: "l ___ g", answer: "o" }
        ]
      },
      {
        type: "fill", min: 6, title: "Write the word", ua: "Напиши слово сама 🖊",
        items: [
          { img: "img/xmas/net.webp", q: "___", answer: "net" },
          { img: "img/xmas/tap.webp", q: "___", answer: "tap" },
          { img: "img/xmas/bus.webp", q: "___", answer: "bus" },
          { img: "img/xmas/zip.webp", q: "___", answer: "zip" },
          { img: "img/xmas/pin.webp", q: "___", answer: "pin" },
          { img: "img/xmas/sun.webp", q: "___", answer: "sun" }
        ]
      },
      {
        type: "choose", min: 10, title: "Read the story: Pip and the Big Red Box", ua: "Прочитай історію сама (повільно, слово за словом) і дай відповіді",
        intro: '<div class="storybox"><img src="img/xmas/pig.webp" alt=""><h4>Pip and the Big Red Box</h4><p>Pip is a pig. Pip has a big red box.</p><p>In the box is a red hat, a pen and a pot of jam. Yum!</p><p>Pip sits on the bed. A fox runs in. The fox gets the jam!</p><p>&ldquo;Stop, fox!&rdquo; Pip gets a net. The fox hops on the bus.</p><p>Pip is sad. Then Tom the cat comes in. Tom has a bun. Pip and Tom sit in the sun.</p></div>',
        items: [
          { q: "Who is Pip?", options: ["a cat", "a pig", "a fox"], answer: "a pig" },
          { q: "What has Pip got?", options: ["a big red box", "a big bus", "a red bed"], answer: "a big red box" },
          { q: "What is in the box?", options: ["a hat, a pen and jam", "a cat and a dog", "a bun and a net"], answer: "a hat, a pen and jam" },
          { q: "What does the fox get?", options: ["the hat", "the jam", "the pen"], answer: "the jam" },
          { q: "What does Pip get?", options: ["a net", "a pan", "a bat"], answer: "a net" },
          { q: "Where does the fox hop?", options: ["on the bed", "in the box", "on the bus"], answer: "on the bus" },
          { q: "What has Tom got?", options: ["a bun", "a hat", "a jam"], answer: "a bun" }
        ]
      },
      {
        type: "choose", min: 5, title: "True or false?", ua: "Правда чи ні? (подивись в історію вище)",
        items: [
          { q: "Pip has a big red box.", options: ["True ✓", "False ✗"], answer: "True ✓" },
          { q: "The hat is red.", options: ["True ✓", "False ✗"], answer: "True ✓" },
          { q: "Pip sits on the bus.", options: ["True ✓", "False ✗"], answer: "False ✗" },
          { q: "The fox gets the jam.", options: ["True ✓", "False ✗"], answer: "True ✓" },
          { q: "Tom is a dog.", options: ["True ✓", "False ✗"], answer: "False ✗" },
          { q: "Pip and Tom sit in the sun.", options: ["True ✓", "False ✗"], answer: "True ✓" }
        ]
      },
      {
        type: "order", min: 3, title: "Story sentences", ua: "Склади речення з історії",
        items: [{ s: "Pip is a pig.", img: "img/xmas/pig.webp" }, { s: "The fox gets the jam.", img: "img/xmas/jam.webp" }, { s: "Pip gets a net.", img: "img/xmas/net.webp" }, { s: "Pip and Tom sit in the sun.", img: "img/xmas/sun.webp" }]
      },
      {
        type: "speak", min: 7, title: "Speaking: tell me about the story", ua: "Говоріння: дай відповідь вголос повним реченням",
        intro: '<p class="speech">Close your eyes and remember the story. Now tell me! 🎤🎄</p>',
        items: [
          { img: "img/xmas/pig.webp", q: "Who is Pip?", need: ["pig"], hint: "Pip is a …" },
          { img: "img/xmas/jam.webp", q: "What is in the box?", need: ["hat|pen|jam"], hint: "In the box is a …" },
          { img: "img/xmas/fox.webp", q: "What does the fox do?", need: ["fox"], hint: "The fox gets the …" },
          { img: "img/xmas/bus.webp", q: "Where does the fox go?", need: ["bus"], hint: "The fox hops on the …" },
          { img: "img/xmas/cat.webp", q: "Who is Tom? What has he got?", need: ["cat|bun"], hint: "Tom is a … He has a …" },
          { q: "What is on YOUR Christmas tree?", need: ["there is|there are|i have|on my tree"], hint: "On my tree there is a …" }
        ]
      }
    ]
  },
  {
    id: "thisorthat",
    title: "This or That? Winter talk",
    ua: "Говоримо! Що тобі більше подобається? · урок на 60 хвилин ❄️🎤",
    words: [["hot chocolate", "гарячий шоколад"], ["slush", "крижаний напій"], ["sledging", "катання на санках"], ["ice skating", "катання на ковзанах"], ["skiing", "катання на лижах"], ["snowboarding", "сноубординг"],
            ["snow angel", "сніжний ангел"], ["snowball", "сніжка"], ["mittens", "рукавиці"], ["earmuffs", "навушники від холоду"], ["icicle", "бурулька"], ["biscuits", "печиво"], ["gingerbread house", "пряниковий будиночок"],
            ["jumper", "светр"], ["inside", "вдома, всередині"], ["outside", "надворі"], ["owl", "сова"], ["chipmunk", "бурундук"]],
    ruleTitle: "Questions · Питання",
    rule: [
      ["What is it? — It's a snowman.", "Що це?"],
      ["Who is it? — It's a girl. / It's Luna.", "Хто це?"],
      ["What colour is it? — It's blue.", "Якого це кольору?"],
      ["Where is it? — It's in the snow / on the table.", "Де це?"],
      ["Do you like A or B? — I like A because it is fun!", "Що тобі більше подобається?"]
    ],
    tasks: [
      {
        type: "match", min: 5, title: "Warm-up: Match the picture to the word", ua: "Розминка: з'єднай картинку зі словом",
        pairs: [["img/tot/w-hotchocolate.webp", "hot chocolate"], ["img/tot/w-snowman.webp", "snowman"], ["img/tot/w-sledge.webp", "sledge"], ["img/tot/w-snowball.webp", "snowball"],
                ["img/tot/w-mittens.webp", "mittens"], ["img/tot/w-iceskates.webp", "ice skates"], ["img/tot/w-snowangel.webp", "snow angel"], ["img/tot/w-snowboard.webp", "snowboard"]]
      },
      {
        type: "name3", min: 7, seconds: 30, title: "Game: Name 3! (round 1)", ua: "Гра «Назви 3»: раунд 1",
        intro: '<p class="speech">Quick, quick! You have 30 seconds. Ready, steady… GO! ⏱</p>',
        items: [
          { e: "🧣", cat: "winter clothes", ua: "3 речі зимового одягу", ok: ["hat", "hats", "scarf", "scarves", "gloves", "glove", "mittens", "mitten", "coat", "boots", "boot", "earmuffs", "jumper", "sweater", "socks", "sock", "jacket", "hoodie", "trousers", "jeans", "tights", "cap"] },
          { e: "❄️", cat: "snow things", ua: "3 речі зі снігу або взимку", ok: ["snowman", "snowball", "snow angel", "snowflake", "icicle", "igloo", "snow", "ice", "sledge", "sled", "skates", "skis", "snowboard", "snow globe", "frost"] },
          { e: "🎨", cat: "colours", ua: "3 кольори", ok: ["red", "blue", "green", "yellow", "pink", "purple", "orange", "black", "white", "brown", "grey", "gray", "gold", "silver"] }
        ]
      },
      {
        type: "choose", min: 6, title: "Which question?", ua: "Прочитай відповідь і обери питання",
        items: [
          { img: "img/tot/w-snowman.webp", q: "“It's a snowman.”", options: ["What is it?", "Who is it?", "Where is it?"], answer: "What is it?" },
          { img: "img/tot/snowangel.webp", q: "“It's a girl. Her name is Mia.”", options: ["What colour is it?", "Who is it?", "What is it?"], answer: "Who is it?" },
          { img: "img/tot/hat.webp", q: "“It's blue and yellow.”", options: ["Where is it?", "What is it?", "What colour is it?"], answer: "What colour is it?" },
          { img: "img/tot/owl.webp", q: "“It's in the snow.”", options: ["Where is it?", "Who is it?", "What colour is it?"], answer: "Where is it?" },
          { img: "img/tot/chipmunk.webp", q: "“It's a chipmunk.”", options: ["Who is it?", "What is it?", "Where is it?"], answer: "What is it?" },
          { img: "img/tot/sledging.webp", q: "“It's a boy. His name is Max.”", options: ["Who is it?", "What is it?", "Where is it?"], answer: "Who is it?" },
          { img: "img/tot/snowflake.webp", q: "“It's white.”", options: ["What is it?", "What colour is it?", "Where is it?"], answer: "What colour is it?" },
          { img: "img/tot/hotchocolate.webp", q: "“It's on the table.”", options: ["Who is it?", "What colour is it?", "Where is it?"], answer: "Where is it?" }
        ]
      },
      {
        type: "fill", min: 5, title: "Write the question word", ua: "Впиши: What, Who, Where або What colour",
        bank: ["What", "Who", "Where", "What colour"],
        items: [
          { img: "img/tot/icicle.webp", q: "___ is it? — It's an icicle.", answer: "What" },
          { img: "img/tot/iceskating.webp", q: "___ is it? — It's my friend Anna.", answer: "Who" },
          { img: "img/tot/earmuffs.webp", q: "___ is it? — It's blue.", answer: "What colour" },
          { img: "img/tot/snowball.webp", q: "___ is the snowball? — It's in the air!", answer: "Where" },
          { img: "img/tot/jumper.webp", q: "___ is it? — It's a jumper.", answer: "What" },
          { img: "img/tot/coat.webp", q: "___ is the coat? — It's green.", answer: "What colour" }
        ]
      },
      {
        type: "tot", min: 15, title: "This or That? Choose and say why!", ua: "Це чи те? Обери і скажи вголос чому",
        intro: '<p class="speech">Hot chocolate or slush? Hmm… I like hot chocolate because it is warm! What about YOU? 🐼</p>',
        whyWords: "warm, cold, fun, fast, yummy, sweet, cute, funny, pretty, soft",
        items: [
          { q: "Hot chocolate or slush?", why: "it is warm / cold / yummy", o: [{ w: "hot chocolate", img: "img/tot/hotchocolate.webp", key: "chocolate" }, { w: "slush", img: "img/tot/slush.webp" }] },
          { q: "Sledging or ice skating?", why: "it is fun / fast", o: [{ w: "sledging", img: "img/tot/sledging.webp", key: "sledg" }, { w: "ice skating", img: "img/tot/iceskating.webp", key: "skating" }] },
          { q: "Build a snowman or make a snow angel?", why: "it is fun / cool", o: [{ w: "building a snowman", img: "img/tot/buildsnowman.webp", key: "snowman" }, { w: "making a snow angel", img: "img/tot/snowangel.webp", key: "angel" }] },
          { q: "Skiing or snowboarding?", why: "it is fast / fun", o: [{ w: "skiing", img: "img/tot/skiing.webp", key: "ski" }, { w: "snowboarding", img: "img/tot/snowboarding.webp", key: "snowboard" }] },
          { q: "Throw a snowball or make a snow angel?", why: "it is fun / funny", o: [{ w: "throwing snowballs", img: "img/tot/snowball.webp", key: "snowball" }, { w: "making a snow angel", img: "img/tot/snowangel.webp", key: "angel" }] },
          { q: "Hat or earmuffs?", why: "they are warm / cute", o: [{ w: "hats", img: "img/tot/hat.webp", key: "hat" }, { w: "earmuffs", img: "img/tot/earmuffs.webp", key: "earmuff" }] },
          { q: "Snowflake or icicle?", why: "they are pretty / cold", o: [{ w: "snowflakes", img: "img/tot/snowflake.webp", key: "snowflake" }, { w: "icicles", img: "img/tot/icicle.webp", key: "icicle" }] },
          { q: "Biscuits or gingerbread house?", why: "they are yummy / sweet", o: [{ w: "biscuits", img: "img/tot/biscuits.webp", key: "biscuit" }, { w: "gingerbread houses", img: "img/tot/gingerbread.webp", key: "gingerbread" }] },
          { q: "Cosy jumper or warm coat?", why: "they are warm / soft", o: [{ w: "cosy jumpers", img: "img/tot/jumper.webp", key: "jumper" }, { w: "warm coats", img: "img/tot/coat.webp", key: "coat" }] },
          { q: "Play inside or outside?", why: "it is warm / fun", o: [{ w: "playing inside", img: "img/tot/inside.webp", key: "inside" }, { w: "playing outside", img: "img/tot/outside.webp", key: "outside" }] },
          { q: "A winter owl or a winter chipmunk?", why: "they are cute / funny", o: [{ w: "owls", img: "img/tot/owl.webp", key: "owl" }, { w: "chipmunks", img: "img/tot/chipmunk.webp", key: "chipmunk" }] }
        ]
      },
      {
        type: "speak", min: 10, title: "Picture talk: ask and answer", ua: "Подивись на картинку і дай відповідь повним реченням",
        intro: '<div class="spypic" style="cursor:default"><img src="img/wv/park.webp" alt="Children playing in a snowy park: a snowman, a girl in a purple coat, a boy in a green coat, a boy on a sledge, birds and the sun."></div>',
        items: [
          { q: "Look at the white ball in the air. What is it?", need: ["snowball"], hint: "It's a snowball." },
          { q: "Look at the girl in the purple coat. Who is it?", need: ["girl"], hint: "It's a girl. Her name is …" },
          { q: "What colour is the boy's coat?", need: ["green"], hint: "It's green." },
          { q: "What colour is the girl's scarf?", need: ["orange"], hint: "It's orange." },
          { q: "Where is the snowman?", need: ["snowman"], hint: "The snowman is next to the tree / in the snow." },
          { q: "Where is the boy with the sledge?", need: ["sledge|hill|snow"], hint: "He is on the sledge / on the hill." },
          { q: "What is in the sky?", need: ["sun|bird|birds|snow"], hint: "The sun and the birds are in the sky." }
        ]
      },
      {
        type: "name3", min: 7, seconds: 30, title: "Game: Name 3! (final round)", ua: "Гра «Назви 3»: фінальний раунд",
        intro: '<p class="speech">Final round! Can you beat the clock? ⏱🏆</p>',
        items: [
          { e: "🐾", cat: "animals", ua: "3 тварини", ok: ["cat", "dog", "fox", "pig", "owl", "chipmunk", "panda", "wolf", "giraffe", "hen", "bird", "fish", "rabbit", "bear", "polar bear", "penguin", "mouse", "horse", "cow", "duck", "lion", "tiger", "monkey", "elephant", "frog", "moose", "deer", "reindeer", "squirrel", "hamster", "snake", "sheep", "goat", "bat", "bee", "zebra"] },
          { e: "🍪", cat: "things you can eat or drink", ua: "3 речі, які можна їсти або пити", ok: ["hot chocolate", "chocolate", "biscuits", "biscuit", "cookie", "cookies", "gingerbread", "cake", "pizza", "apple", "banana", "milk", "tea", "juice", "water", "bread", "cheese", "egg", "jam", "bun", "ice cream", "sweets", "candy", "soup", "carrot", "tomato", "orange", "strawberry", "sandwich", "slush", "cupcake", "doughnut", "nut", "nuts", "fish", "pasta", "rice", "cocoa"] },
          { e: "🏠", cat: "things in your house", ua: "3 речі у твоєму домі", ok: ["bed", "table", "chair", "sofa", "lamp", "tv", "door", "window", "oven", "fridge", "refrigerator", "microwave", "cup", "mug", "plate", "bowl", "fork", "knife", "spoon", "pan", "pot", "tap", "box", "book", "pen", "computer", "phone", "toy", "toys", "clock", "mirror", "bath", "shower", "carpet", "rug", "bag", "desk", "shelf", "picture", "teddy", "doll", "ball", "mop", "christmas tree", "tree"] }
        ]
      },
      {
        type: "order", min: 5, title: "Make the questions", ua: "Склади питання",
        items: ["What is it?", "Who is it?", "What colour is it?", "Where is the owl?", "Do you like hot chocolate?"]
      }
    ]
  },
  {
    id: "doing",
    title: "What are you doing?",
    ua: "Що ти зараз робиш? Дієслова + ing · урок на 60 хвилин 🏃‍♀️",
    words: [["cook", "готувати їжу"], ["read", "читати"], ["write", "писати"], ["play", "гратися"], ["run", "бігати"], ["swim", "плавати"], ["hike", "ходити в похід"], ["ride a bike", "їздити на велосипеді"], ["drive", "керувати машиною"],
            ["he", "він"], ["she", "вона"], ["they", "вони"]],
    ruleTitle: "What are you doing? · verb + ing",
    rule: [
      ["cook → cooking, read → reading, play → playing", "+ ing"],
      ["write → writing, ride → riding, drive → driving, hike → hiking", "e зникає (-e + ing)"],
      ["run → running, swim → swimming", "подвоюємо останню літеру"],
      ["I am running. · He / She is running. · They are running.", "am / is / are + ing"],
      ["What are you doing? — I am reading.", "Що ти робиш?"],
      ["What is he doing? — He is swimming.", "Що він робить?"]
    ],
    tasks: [
      {
        type: "name3", min: 6, seconds: 30, title: "Warm-up: Name 3 things you can do!", ua: "Розминка: назви 3 речі, які ти вмієш робити",
        intro: '<p class="speech">What can you do? I can eat and sleep… a LOT! 🐼 What about you, Luna?</p>',
        items: [
          { e: "🏫", cat: "things you can do in class", ua: "3 речі, які ти робиш на уроці", ok: ["read", "write", "draw", "sing", "listen", "speak", "talk", "count", "colour", "color", "paint", "learn", "play", "spell", "sit", "cut", "glue", "think"] },
          { e: "🏠", cat: "things you can do at home", ua: "3 речі, які ти робиш вдома", ok: ["cook", "read", "write", "draw", "sleep", "eat", "drink", "play", "watch tv", "watch", "sing", "dance", "clean", "wash", "help", "bake", "paint", "talk", "sit", "listen", "brush", "tidy"] },
          { e: "🌳", cat: "things you can do outside", ua: "3 речі, які ти робиш надворі", ok: ["run", "swim", "hike", "ride", "ride a bike", "play", "jump", "walk", "climb", "skate", "ski", "fly", "dig", "drive", "skip", "throw", "catch", "kick", "sledge", "sled", "dance", "sing", "hop"] }
        ]
      },
      {
        type: "match", min: 6, title: "Action words", ua: "З'єднай картинку з дією",
        pairs: [["img/act/cook.webp", "cook"], ["img/act/read.webp", "read"], ["img/act/hike.webp", "hike"], ["img/act/write.webp", "write"], ["img/act/run.webp", "run"],
                ["img/act/swim.webp", "swim"], ["img/act/play.webp", "play"], ["img/act/ride.webp", "ride"], ["img/act/drive.webp", "drive"]]
      },
      {
        type: "fill", min: 8, title: "Add -ing", ua: "Додай -ing. Подивись на картку «Remember» вгорі!",
        intro: '<p class="speech">Careful! Some words lose the <b>e</b>, and some words get a double letter: swi<b>mm</b>ing! 🏊‍♀️</p>',
        items: [
          { img: "img/act/cook.webp", q: "cook → ___", answer: "cooking" },
          { img: "img/act/read.webp", q: "read → ___", answer: "reading" },
          { img: "img/act/play.webp", q: "play → ___", answer: "playing" },
          { img: "img/act/write.webp", q: "write → ___", answer: "writing" },
          { img: "img/act/ride.webp", q: "ride → ___", answer: "riding" },
          { img: "img/act/hike.webp", q: "hike → ___", answer: "hiking" },
          { img: "img/act/run.webp", q: "run → ___", answer: "running" },
          { img: "img/act/swim.webp", q: "swim → ___", answer: "swimming" },
          { img: "img/act/drive.webp", q: "drive → ___", answer: "driving" }
        ]
      },
      {
        type: "order", letters: true, sayWord: true, min: 5, title: "Build the -ing word", ua: "Склади слово з літер",
        items: [{ s: "running", img: "img/act/run.webp" }, { s: "swimming", img: "img/act/swim.webp" }, { s: "cooking", img: "img/act/cook.webp" }, { s: "riding", img: "img/act/ride.webp" }]
      },
      {
        type: "choose", min: 8, title: "What is he doing? What are they doing?", ua: "Подивись на картинку і обери речення",
        items: [
          { img: "img/act/run-kids.webp", q: "What are they doing?", options: ["They are running.", "They are swimming.", "He is running."], answer: "They are running." },
          { img: "img/act/write-boy.webp", q: "What is he doing?", options: ["She is writing.", "He is writing.", "He is reading."], answer: "He is writing." },
          { img: "img/act/read.webp", q: "What are they doing?", options: ["They are reading.", "They are cooking.", "They is reading."], answer: "They are reading." },
          { img: "img/act/hike.webp", q: "What are they doing?", options: ["They are hiking.", "They are driving.", "They are hike."], answer: "They are hiking." },
          { img: "img/act/swim.webp", q: "What is he doing?", options: ["He is swimming.", "He is swiming.", "He are swimming."], answer: "He is swimming." },
          { img: "img/act/cook.webp", q: "What is she doing?", options: ["She is reading.", "She is cooking.", "She cooking."], answer: "She is cooking." },
          { img: "img/act/ride.webp", q: "What is she doing?", options: ["She is riding a bike.", "She is driving.", "She is ride a bike."], answer: "She is riding a bike." },
          { img: "img/act/play.webp", q: "What are they doing?", options: ["They are playing.", "They are swimming.", "He is playing."], answer: "They are playing." }
        ]
      },
      {
        type: "match", min: 7, title: "Read and match", ua: "Прочитай речення і з'єднай з картинкою",
        pairs: [["img/act/run-pool.webp", "She is running."], ["img/act/ride.webp", "She is riding."], ["img/act/read.webp", "They are reading."], ["img/act/write.webp", "She is writing."],
                ["img/act/drive.webp", "He is driving."], ["img/act/play.webp", "They are playing."], ["img/act/swim.webp", "He is swimming."], ["img/act/hike.webp", "They are hiking."]]
      },
      {
        type: "choose", min: 5, title: "Is this correct?", ua: "Це правильно? Подивись на картинку",
        items: [
          { img: "img/act/hiker.webp", q: "She is hiking.", options: ["Yes ✓", "No ✗ He is hiking."], answer: "No ✗ He is hiking." },
          { img: "img/act/drive.webp", q: "He is driving.", options: ["Yes ✓", "No ✗"], answer: "Yes ✓" },
          { img: "img/act/cook.webp", q: "She is cooking.", options: ["Yes ✓", "No ✗"], answer: "Yes ✓" },
          { img: "img/act/run-pool.webp", q: "She is swimming.", options: ["Yes ✓", "No ✗ She is running."], answer: "No ✗ She is running." },
          { img: "img/act/write-boy.webp", q: "They are writing.", options: ["Yes ✓", "No ✗ He is writing."], answer: "No ✗ He is writing." }
        ]
      },
      {
        type: "order", min: 5, title: "Make the sentences", ua: "Склади речення",
        items: [{ s: "She is swimming.", img: "img/act/run-pool.webp" }, { s: "They are cooking.", img: "img/act/cook.webp" }, { s: "What are you doing?", img: "img/act/write-boy.webp" }, { s: "I am reading a book.", img: "img/act/read.webp" }]
      },
      {
        type: "speak", min: 10, title: "Speaking: What are you doing?", ua: "Говоріння: подивись на картинку і скажи повним реченням",
        intro: '<p class="speech">Let\'s play! Pretend you are doing it, and say what you are doing! 🎭</p>',
        items: [
          { img: "img/act/run.webp", q: "What are you doing? (pretend!)", need: ["i am|i'm", "running"], hint: "I am running." },
          { img: "img/act/cook.webp", q: "What is she doing?", need: ["she", "cooking"], hint: "She is cooking." },
          { img: "img/act/swim.webp", q: "What is he doing?", need: ["he", "swimming"], hint: "He is swimming." },
          { img: "img/act/hike.webp", q: "What are they doing?", need: ["they", "hiking"], hint: "They are hiking." },
          { img: "img/act/drive.webp", q: "What is he doing?", need: ["he", "driving"], hint: "He is driving." },
          { q: "What are YOU doing now?", need: ["i am|i'm"], hint: "I am …ing." },
          { q: "What is your mum or dad doing now?", need: ["is"], hint: "My mum is …ing." }
        ]
      }
    ]
  },
  {
    id: "doing2",
    title: "Busy day! What is she doing?",
    ua: "Повторюємо: am / is / are + ing · урок на 60 хвилин 🤸‍♀️",
    words: [["cook", "готувати їжу"], ["read", "читати"], ["write", "писати"], ["swim", "плавати"], ["drive", "керувати машиною"], ["hike", "ходити в похід"],
            ["sit", "сидіти"], ["hop", "стрибати на одній нозі"], ["dig", "копати"], ["hug", "обіймати"], ["nap", "дрімати"], ["cut", "різати"]],
    ruleTitle: "I am · he / she is · you / they are",
    rule: [
      ["I am cooking.", "Я готую."],
      ["He is hiking. · She is riding.", "він / вона → is"],
      ["You are swimming. · They are running.", "ти / ви / вони → are"],
      ["run → running, sit → sitting, hop → hopping", "короткі слова: подвоюємо останню літеру"],
      ["write → writing, ride → riding", "-e зникає"],
      ["What is she doing? — She is reading.", "Що вона робить?"]
    ],
    tasks: [
      {
        type: "tot", min: 6, title: "Warm-up: This or That?", ua: "Розминка: що тобі більше подобається? Обери і скажи чому",
        intro: '<p class="speech">Swimming or running? Hmm… I like swimming because it is fun! What about YOU? 🐼</p>',
        whyWords: "fun, cool, fast, easy, yummy, exciting",
        items: [
          { q: "Swimming or running?", why: "it is fun / fast", o: [{ w: "swimming", img: "img/act/swim.webp", key: "swim" }, { w: "running", img: "img/act/run.webp", key: "run" }] },
          { q: "Cooking or reading?", why: "it is fun / yummy", o: [{ w: "cooking", img: "img/act/cook.webp", key: "cook" }, { w: "reading", img: "img/act/read.webp", key: "read" }] },
          { q: "Riding a bike or driving a car?", why: "it is fast / cool", o: [{ w: "riding a bike", img: "img/act/ride.webp", key: "rid" }, { w: "driving a car", img: "img/act/drive.webp", key: "driv" }] },
          { q: "Hiking or playing?", why: "it is fun / exciting", o: [{ w: "hiking", img: "img/act/hike.webp", key: "hik" }, { w: "playing", img: "img/act/play.webp", key: "play" }] }
        ]
      },
      {
        type: "match", min: 5, title: "Match the words with the pictures", ua: "З'єднай слово з картинкою",
        pairs: [["img/act/cook.webp", "cook"], ["img/act/read.webp", "read"], ["img/act/write.webp", "write"], ["img/act/swim.webp", "swim"], ["img/act/drive.webp", "drive"], ["img/act/hike.webp", "hike"]]
      },
      {
        type: "cvc", min: 6, title: "Let's read! Short action words", ua: "Читаємо короткі слова-дії: звук за звуком",
        intro: '<p class="speech">These words are short: three sounds! Read them and find the picture. 🐸</p>',
        items: [
          { w: "run", pic: "🏃‍♀️", options: ["🏃‍♀️", "🪑", "✂️"] },
          { w: "sit", pic: "🪑", options: ["🐸", "🪑", "🤗"] },
          { w: "hop", pic: "🐸", options: ["😴", "⛏️", "🐸"] },
          { w: "dig", pic: "⛏️", options: ["⛏️", "🏃‍♀️", "😴"] },
          { w: "hug", pic: "🤗", options: ["✂️", "🤗", "🪑"] },
          { w: "nap", pic: "😴", options: ["😴", "🐸", "⛏️"] },
          { w: "cut", pic: "✂️", options: ["🤗", "🏃‍♀️", "✂️"] }
        ]
      },
      {
        type: "fill", min: 7, title: "Write the sentences in the correct form", ua: "Напиши правильно: додай -ing",
        intro: '<p class="speech">Example: I am cook → I am <b>cooking</b>. 🍳</p>',
        items: [
          { img: "img/act/run.webp", q: "I am run → I am ___", answer: "running" },
          { img: "img/act/write.webp", q: "I am write → I am ___", answer: "writing" },
          { img: "img/act/swim.webp", q: "I am swim → I am ___", answer: "swimming" },
          { img: "img/act/play.webp", q: "I am play → I am ___", answer: "playing" },
          { img: "img/act/ride.webp", q: "I am ride → I am ___", answer: "riding" },
          { img: "img/act/hiker.webp", q: "I am hike → I am ___", answer: "hiking" },
          { img: "img/act/drive.webp", q: "I am drive → I am ___", answer: "driving" }
        ]
      },
      {
        type: "fill", min: 4, title: "Double the letter!", ua: "Короткі слова: подвоюємо останню літеру і додаємо -ing",
        intro: '<p class="speech">r-u-n → ru<b>nn</b>ing. Now you try! ✏️</p>',
        items: [
          { q: "🪑 sit → ___", answer: "sitting" },
          { q: "🐸 hop → ___", answer: "hopping" },
          { q: "⛏️ dig → ___", answer: "digging" },
          { q: "🤗 hug → ___", answer: "hugging" }
        ]
      },
      {
        type: "choose", min: 6, title: "Choose am, is or are", ua: "Обери правильне слово",
        items: [
          { img: "img/act/cook.webp", q: "I ___ cooking.", options: ["am", "is", "are"], answer: "am" },
          { img: "img/act/ride.webp", q: "She ___ riding.", options: ["am", "is", "are"], answer: "is" },
          { img: "img/act/swim.webp", q: "You ___ swimming.", options: ["am", "is", "are"], answer: "are" },
          { img: "img/act/run-kids.webp", q: "They ___ running.", options: ["am", "is", "are"], answer: "are" },
          { img: "img/act/hiker.webp", q: "He ___ hiking.", options: ["am", "is", "are"], answer: "is" },
          { img: "img/act/drive.webp", q: "You ___ driving.", options: ["am", "is", "are"], answer: "are" },
          { img: "img/act/write.webp", q: "I ___ writing.", options: ["am", "is", "are"], answer: "am" },
          { img: "img/act/write-boy.webp", q: "He ___ reading.", options: ["am", "is", "are"], answer: "is" }
        ]
      },
      {
        type: "order", min: 6, title: "Rearrange the sentences", ua: "Склади речення",
        items: [{ s: "You are cooking.", img: "img/act/cook.webp" }, { s: "I am riding.", img: "img/act/ride.webp" }, { s: "She is swimming.", img: "img/act/swim.webp" },
                { s: "He is driving.", img: "img/act/drive.webp" }, { s: "They are cooking.", img: "img/act/cook.webp" }, { s: "They are hiking.", img: "img/act/hike.webp" }]
      },
      {
        type: "fill", min: 5, title: "Fill in the missing words", ua: "Встав пропущене слово",
        bank: ["is", "are", "he", "she", "they"],
        items: [
          { img: "img/act/write.webp", q: "What is ___ doing?", answer: "she" },
          { img: "img/act/play.webp", q: "What ___ they doing?", answer: "are" },
          { q: "👦 ___ is running.", answer: ["he", "He"] },
          { img: "img/act/read.webp", q: "___ are reading.", answer: ["they", "They"] },
          { img: "img/act/ride.webp", q: "She ___ riding.", answer: "is" }
        ]
      },
      {
        type: "choose", min: 7, title: "Read the story: A busy day", ua: "Прочитай історію і дай відповідь на питання",
        intro: '<div class="storybox"><h4>A busy day</h4><p>Tom is a cat. Tom is running to the bus. 🐱</p><p>Ben is a dog. Ben is digging in the mud. 🐶</p><p>Pam is a hen. Pam is sitting on a box. 🐔</p><p>Now Tom, Ben and Pam are hot. They are having a nap! 😴</p></div>',
        items: [
          { q: "What is Tom doing?", options: ["He is running.", "He is digging.", "He is cooking."], answer: "He is running." },
          { q: "Who is digging in the mud?", options: ["Tom", "Ben", "Pam"], answer: "Ben" },
          { q: "What is Pam?", options: ["a cat", "a dog", "a hen"], answer: "a hen" },
          { q: "Where is Pam sitting?", options: ["on a box", "on a bus", "in the mud"], answer: "on a box" },
          { q: "What are they doing now?", options: ["They are running.", "They are having a nap.", "They are swimming."], answer: "They are having a nap." }
        ]
      },
      {
        type: "speak", min: 8, title: "Speaking: answer in full sentences", ua: "Говоріння: подивись на картинку і скажи повним реченням",
        intro: '<p class="speech">Say a full sentence: He is… / She is… / They are… 🎤</p>',
        items: [
          { img: "img/act/swim.webp", q: "What is he doing?", need: ["he", "swimming"], hint: "He is swimming." },
          { img: "img/act/run.webp", q: "What is she doing?", need: ["she", "running"], hint: "She is running." },
          { img: "img/act/play.webp", q: "What are they doing?", need: ["they", "playing"], hint: "They are playing." },
          { img: "img/act/cook.webp", q: "What is she doing?", need: ["she", "cooking"], hint: "She is cooking." },
          { q: "What are you doing now?", need: ["i am|i'm"], hint: "I am …ing." }
        ]
      }
    ]
  },
  {
    id: "revise1",
    title: "Let's revise! Beach, park and me",
    ua: "Повторення всього, що ми вивчили · опиши картинки · інтерв'ю · урок на 60 хвилин 🌟",
    words: [["beach", "пляж"], ["park", "парк"], ["sandcastle", "замок з піску"], ["boat", "човен"], ["umbrella", "парасолька"], ["slide", "гірка"], ["swing", "гойдалка"],
            ["bench", "лавка"], ["butterfly", "метелик"], ["ball", "м'яч"], ["tree", "дерево"], ["flowers", "квіти"]],
    ruleTitle: "Describe a picture",
    rule: [
      ["This is a beach. · This is a park.", "Це пляж. Це парк."],
      ["There is a dog. · There are two boats.", "Є (один) · Є (багато)"],
      ["There isn't a cat. · There aren't any snowmen.", "Немає"],
      ["The boy is running. · They are swimming.", "is / are + ing"],
      ["The slide is red. · The dog is on the grass.", "колір · де?"],
      ["My name is Luna. I am … years old. I like …", "Розкажи про себе"]
    ],
    tasks: [
      {
        type: "name3", min: 5, seconds: 30, title: "Warm-up: Name 3! What do you remember?", ua: "Розминка: назви 3 слова, які ми вчили",
        intro: '<p class="speech">Big revision day! Let\'s see what you remember. Ready, steady… GO! ⏱🐼</p>',
        items: [
          { e: "🍽️", cat: "things in the kitchen", ua: "3 речі на кухні", ok: ["plate", "plates", "cup", "cups", "mug", "bowl", "fork", "knife", "spoon", "oven", "fridge", "table", "chair", "pan", "pot", "glass", "kettle", "sink", "cooker", "microwave", "can", "jar"] },
          { e: "🧣", cat: "winter clothes", ua: "3 речі зимового одягу", ok: ["hat", "hats", "scarf", "scarves", "gloves", "glove", "mittens", "mitten", "coat", "boots", "boot", "earmuffs", "jumper", "sweater", "socks", "sock", "jacket"] },
          { e: "🏃‍♀️", cat: "action words", ua: "3 дії (що ти робиш?)", ok: ["run", "running", "swim", "swimming", "cook", "cooking", "read", "reading", "write", "writing", "play", "playing", "ride", "riding", "drive", "driving", "hike", "hiking", "sit", "sitting", "hop", "hopping", "dig", "digging", "jump", "jumping", "sing", "dance", "eat", "sleep", "draw"] }
        ]
      },
      {
        type: "match", min: 5, title: "Do you remember?", ua: "Пам'ятаєш ці слова? З'єднай картинку зі словом",
        pairs: [["img/panda.webp", "panda"], ["img/bus.webp", "bus"], ["img/plate.webp", "plate"], ["img/fork.webp", "fork"], ["img/wv/scarf.webp", "scarf"],
                ["img/wv/snowman.webp", "snowman"], ["img/w/hat.webp", "hat"], ["img/act/swim.webp", "swim"]]
      },
      {
        type: "spy", min: 5, tall: true, title: "At the beach: I spy!", ua: "На пляжі: прочитай слово і знайди це на картинці",
        intro: '<p class="speech">Wow, it\'s hot and sunny! I spy with my little eye… 🏖️🔎</p>',
        img: "img/rev/beach.webp", alt: "A sunny beach with children building a sandcastle, people swimming, boats, palm trees and umbrellas.",
        items: [
          { w: "sun", box: [62, 5, 82, 15] },
          { w: "sandcastle", box: [24, 67, 63, 89] },
          { w: "boat", box: [[69, 41, 78, 48], [88, 41, 97, 49]] },
          { w: "ball", box: [[88, 61, 100, 69], [0, 82, 7, 91]] },
          { w: "bird", box: [23, 57, 35, 65] },
          { w: "umbrella", box: [[0, 43, 19, 53], [16, 43, 30, 49]] },
          { w: "basket", box: [0, 85, 20, 100] },
          { w: "duck", box: [72, 68, 94, 77] },
          { w: "palm tree", box: [[0, 9, 31, 43], [78, 20, 100, 41]] }
        ]
      },
      {
        type: "choose", min: 6, title: "At the beach: read and choose", ua: "Подивись на пляж і обери правильну відповідь",
        items: [
          { img: "img/rev/beach-castle.webp", q: "What are they doing?", options: ["They are building a sandcastle.", "They are swimming.", "They are cooking."], answer: "They are building a sandcastle." },
          { img: "img/rev/beach-swim.webp", q: "What are they doing?", options: ["They are running.", "They are swimming.", "They are reading."], answer: "They are swimming." },
          { img: "img/rev/beach-boats.webp", q: "There ___ two boats.", options: ["is", "are"], answer: "are" },
          { img: "img/rev/beach.webp", q: "There ___ a sandcastle.", options: ["is", "are"], answer: "is" },
          { img: "img/rev/beach.webp", q: "Is there a snowman on the beach?", options: ["Yes, there is.", "No, there isn't."], answer: "No, there isn't." },
          { img: "img/rev/beach.webp", q: "What is the weather like?", options: ["It is sunny and hot.", "It is snowy and cold."], answer: "It is sunny and hot." }
        ]
      },
      {
        type: "spy", min: 5, tall: true, title: "In the park: I spy!", ua: "У парку: прочитай слово і знайди це на картинці",
        intro: '<p class="speech">Now we are in the park! Can you find everything? 🌳🔎</p>',
        img: "img/rev/park.webp", alt: "A sunny park with children on a slide and swings, boys playing football, a dog, a bench, ducks and flowers.",
        items: [
          { w: "slide", box: [10, 28, 50, 56] },
          { w: "swing", box: [42, 20, 80, 48] },
          { w: "dog", box: [0, 68, 37, 92] },
          { w: "ball", box: [58, 74, 76, 86] },
          { w: "sun", box: [19, 0, 36, 9] },
          { w: "butterfly", box: [73, 84, 89, 95] },
          { w: "bench", box: [86, 32, 100, 43] },
          { w: "duck", box: [[65, 26, 75, 33], [87, 27, 96, 34]] },
          { w: "cap", box: [73, 49, 99, 62] }
        ]
      },
      {
        type: "choose", min: 6, title: "In the park: What? Who? What colour? Where?", ua: "Подивись на парк і дай відповідь на питання",
        items: [
          { img: "img/rev/park-slide.webp", q: "Who is on the slide?", options: ["a boy", "a girl", "a dog"], answer: "a boy" },
          { img: "img/rev/park-slide.webp", q: "What colour is the slide?", options: ["It's red.", "It's blue.", "It's green."], answer: "It's red." },
          { img: "img/rev/park-dog.webp", q: "Where is the dog?", options: ["on the grass", "on the bench", "in the water"], answer: "on the grass" },
          { img: "img/rev/park-football.webp", q: "What are the boys doing?", options: ["They are playing football.", "They are swimming.", "They are reading."], answer: "They are playing football." },
          { img: "img/rev/park-football.webp", q: "What colour is the cap?", options: ["It's yellow.", "It's blue.", "It's pink."], answer: "It's blue." },
          { img: "img/rev/park-swings.webp", q: "What is it?", options: ["It's a swing.", "It's a bus.", "It's a bench."], answer: "It's a swing." }
        ]
      },
      {
        type: "cvc", min: 5, title: "Let's read! Words from the pictures", ua: "Читаємо слова з картинок: звук за звуком",
        intro: '<p class="speech">All these words are in the beach and park pictures! 🐶☀️</p>',
        items: [
          { w: "sun", pic: "☀️", options: ["☀️", "🐶", "🧢"] },
          { w: "dog", pic: "🐶", options: ["⛵", "🐶", "🦆"] },
          { w: "cap", pic: "🧢", options: ["🧢", "☀️", "🧺"] },
          { w: "run", pic: "🏃‍♀️", options: ["🐶", "🏃‍♀️", "🧢"] },
          { w: "dig", pic: "⛏️", options: ["☀️", "🦆", "⛏️"] },
          { w: "hot", pic: "🔥", options: ["🔥", "🧢", "🐶"] }
        ]
      },
      {
        type: "fill", min: 5, title: "Write the words", ua: "Напиши слово, яке бачиш на картинці",
        bank: ["dog", "sun", "ball", "boat", "slide", "swing"],
        items: [
          { img: "img/rev/park-dog.webp", q: "It is a ___.", answer: "dog" },
          { img: "img/rev/park-slide.webp", q: "It is a red ___.", answer: "slide" },
          { img: "img/rev/beach-boats.webp", q: "It is a ___.", answer: "boat" },
          { img: "img/rev/park-football.webp", q: "The boys are playing with a ___.", answer: "ball" },
          { img: "img/rev/park-swings.webp", q: "The girl is on the ___.", answer: "swing" },
          { q: "☀️ The ___ is hot.", answer: "sun" }
        ]
      },
      {
        type: "speak", min: 8, title: "Speaking: describe the pictures", ua: "Говоріння: опиши картинки повними реченнями",
        intro: '<p class="speech">Look at the beach and the park. Tell me what you can see! There is… There are… He is… They are… 🎤</p>',
        items: [
          { img: "img/rev/beach.webp", q: "What is this place? What is the weather like?", need: ["beach", "sunny|hot|warm"], hint: "This is a beach. It is sunny and hot." },
          { img: "img/rev/beach.webp", q: "What can you see at the beach?", need: ["there is|there are|i can see|i see"], hint: "There is a sandcastle. There are two boats." },
          { img: "img/rev/beach-castle.webp", q: "What are the children doing?", need: ["they|children", "building|playing"], hint: "They are building a sandcastle." },
          { img: "img/rev/park.webp", q: "What is this place? What can you see?", need: ["park", "there is|there are|i can see|i see"], hint: "This is a park. There is a slide." },
          { img: "img/rev/park-swings.webp", q: "What colour are their T-shirts?", need: ["purple|pink|blue"], hint: "Her T-shirt is purple. His T-shirt is blue." },
          { img: "img/rev/park-dog.webp", q: "What is the dog doing?", need: ["running|playing|jumping"], hint: "The dog is running." },
          { q: "Which place do you like: the beach or the park? Why?", need: ["i like", "because"], hint: "I like the beach because it is fun." }
        ]
      },
      {
        type: "speak", min: 10, title: "Interview: tell me about you!", ua: "Інтерв'ю: вчителька питає, Луна відповідає повним реченням",
        intro: '<p class="speech">I am a reporter! 🎤 Can I ask you some questions, Luna?</p>',
        items: [
          { q: "What is your name?", need: ["my name is|i am|i'm"], hint: "My name is Luna." },
          { q: "How old are you?", need: ["i am|i'm"], hint: "I am … years old." },
          { q: "Where are you from?", need: ["i am from|i'm from"], hint: "I am from Ukraine." },
          { q: "What is your favourite colour?", need: ["my favourite colour is|my favorite color is|my favourite color is|i like"], hint: "My favourite colour is pink." },
          { q: "What is your favourite food?", need: ["my favourite food is|my favorite food is|i like"], hint: "My favourite food is pizza." },
          { q: "Have you got a pet?", need: ["i have|i've got|i have got|i don't|no|yes"], hint: "Yes, I have got a cat. / No, I haven't." },
          { q: "What do you like doing?", need: ["i like"], hint: "I like swimming and reading." },
          { q: "Do you like winter? Why?", need: ["yes|no|i like|i don't"], hint: "Yes, I do. I like snowmen!" },
          { q: "What are you doing now?", need: ["i am|i'm"], hint: "I am speaking English!" }
        ]
      },
      {
        type: "cards", title: "Homework: flashcards 🏠", ua: "Домашнє завдання: подивись на картку, скажи слово вголос і переверни, щоб перевірити",
        intro: '<p class="speech">Homework time! Look, say the word, then flip the card. Can you get 12 stars? ⭐🐼</p>',
        items: [
          { w: "beach", ua: "пляж", img: "img/rev/beach.webp" },
          { w: "park", ua: "парк", img: "img/rev/park.webp" },
          { w: "sandcastle", ua: "замок з піску", img: "img/rev/beach-castle.webp", ok: ["sand castle"] },
          { w: "boat", ua: "човен", img: "img/rev/beach-boats.webp" },
          { w: "umbrella", ua: "парасолька", e: "⛱️" },
          { w: "slide", ua: "гірка", img: "img/rev/park-slide.webp" },
          { w: "swing", ua: "гойдалка", img: "img/rev/park-swings.webp" },
          { w: "bench", ua: "лавка", img: "img/rev/park-bench.webp" },
          { w: "butterfly", ua: "метелик", img: "img/rev/park-butterfly.webp" },
          { w: "ball", ua: "м'яч", img: "img/rev/park-football.webp" },
          { w: "tree", ua: "дерево", img: "img/rev/park-tree.webp" },
          { w: "flowers", ua: "квіти", img: "img/rev/park-flowers.webp", ok: ["flower"] }
        ]
      }
    ]
  },
  {
    id: "pcont",
    title: "What's Nico doing? This, that, these, those",
    ua: "Що зараз відбувається? Повторюємо і вчимо Present Continuous · транспорт · урок на 60 хвилин 🚌",
    words: [["eat", "їсти"], ["drink", "пити"], ["sleep", "спати"], ["play tennis", "грати в теніс"], ["play golf", "грати в гольф"], ["play the flute", "грати на флейті"],
            ["board game", "настільна гра"], ["hot chocolate", "гарячий шоколад"], ["magazine", "журнал"], ["homework", "домашнє завдання"],
            ["bus", "автобус"], ["train", "потяг"], ["truck", "вантажівка"], ["subway", "метро"], ["helicopter", "гелікоптер"], ["plane", "літак"],
            ["skateboard", "скейтборд"], ["roller skates", "ролики"], ["bike", "велосипед"], ["car", "машина"], ["taxi", "таксі"], ["drone", "дрон"]],
    ruleTitle: "Present Continuous: what is happening now?",
    rule: [
      ["I am eating. · I'm eating.", "я"],
      ["He is / She is / Nico is sleeping. · He's sleeping.", "він / вона / одне ім'я → is"],
      ["You are / They are / Pieter and Valentina are playing.", "ти / вони / два імені → are"],
      ["What is Nico doing? · What's Nico doing?", "Що робить Ніко?"],
      ["What are they doing?", "Що вони роблять?"],
      ["eat → eating, sleep → sleeping, swim → swimming", "+ ing"],
      ["👇 This is a bus. · 👉 That is a plane.", "this — близько, that — далеко (одне)"],
      ["👇 These are bikes. · 👉 Those are drones.", "these — близько, those — далеко (багато)"]
    ],
    tasks: [
      {
        type: "order", min: 8, title: "Revision: unjumble the sentences", ua: "Повторення: склади речення у правильному порядку",
        intro: '<p class="speech">Oh no! My sentences are all mixed up! Can you fix them? 🐼🔀</p><p><a class="vlink" href="https://wordwall.net/uk/resource/769689/english/present-continuous-unjumbe" target="_blank" rel="noopener">▶ Play the Wordwall unjumble ↗</a></p><p class="ua">Спочатку пограй у Wordwall, потім склади речення нижче.</p>',
        items: [{ s: "I am reading a book.", img: "img/act/read.webp" }, { s: "She is cooking.", img: "img/act/cook.webp" }, { s: "He is swimming.", img: "img/act/swim.webp" },
                { s: "They are playing.", img: "img/act/play.webp" }, { s: "He is driving a car.", img: "img/act/drive.webp" }, { s: "She is riding a bike.", img: "img/act/ride.webp" },
                { s: "They are hiking.", img: "img/act/hike.webp" }, { s: "What are you doing?", img: "img/act/write-boy.webp" }]
      },
      {
        type: "choose", min: 6, title: "Look at the pictures and answer the questions", ua: "Подивись на картинку і обери правильну відповідь",
        items: [
          { img: "img/pc/bike.webp", q: "What's James doing?", options: ["He's flying a plane.", "He's driving a car.", "He's riding a skateboard.", "He's riding a bike."], answer: "He's riding a bike." },
          { img: "img/pc/eat.webp", q: "What's Nina doing?", options: ["She's eating food.", "She's sleeping.", "She's drinking water.", "She's riding a bike."], answer: "She's eating food." },
          { img: "img/pc/tennis.webp", q: "What's Ernesto doing?", options: ["He's playing tennis.", "He's playing basketball.", "He's playing football.", "He's playing hockey."], answer: "He's playing tennis." },
          { img: "img/pc/swim.webp", q: "What's Yasmina doing?", options: ["She's baking a cake.", "She's jumping.", "She's swimming.", "She's talking."], answer: "She's swimming." },
          { img: "img/pc/read.webp", q: "What's Helena doing?", options: ["She's reading a magazine.", "She's writing.", "She's reading a book.", "She's doing her homework."], answer: "She's reading a book." }
        ]
      },
      {
        type: "order", min: 6, title: "Write the sentences in the correct order", ua: "Склади питання і відповіді",
        items: [{ s: "What is Nico doing?", img: "img/pc/sleep.webp" }, { s: "Nico is sleeping.", img: "img/pc/sleep.webp" }, { s: "What is Emily drinking?", img: "img/pc/drink.webp" },
                { s: "She is drinking hot chocolate.", img: "img/pc/drink.webp" }, { s: "What are Pieter and Valentina doing?", img: "img/pc/boardgame.webp" }, { s: "They are playing a board game.", img: "img/pc/boardgame.webp" }]
      },
      {
        type: "fill", min: 6, title: "Write about the pictures", ua: "Напиши, що роблять люди на картинках",
        bank: ["eating", "playing", "golf", "flute", "are", "is"],
        items: [
          { img: "img/pc/lunch.webp", q: "Brett and Simon ___ eating lunch.", answer: "are" },
          { img: "img/pc/lunch.webp", q: "They are ___ lunch.", answer: "eating" },
          { img: "img/pc/flute.webp", q: "Veronica ___ playing the flute.", answer: "is" },
          { img: "img/pc/flute.webp", q: "She is playing the ___.", answer: "flute" },
          { img: "img/pc/golf.webp", q: "Jakob is ___ golf.", answer: "playing" },
          { img: "img/pc/golf.webp", q: "He is playing ___.", answer: "golf" }
        ]
      },
      {
        type: "match", min: 5, title: "Transport: match the words", ua: "Транспорт: з'єднай картинку зі словом",
        pairs: [["img/tr/bus.webp", "bus"], ["img/tr/train.webp", "train"], ["img/tr/truck.webp", "truck"], ["img/tr/subway.webp", "subway"], ["img/tr/helicopter.webp", "helicopter"], ["img/tr/plane.webp", "plane"],
                ["img/tr/skateboards.webp", "skateboard"], ["img/tr/rollerskates.webp", "roller skates"], ["img/tr/bikes.webp", "bike"], ["img/tr/cars.webp", "car"], ["img/tr/taxis.webp", "taxi"], ["img/tr/drones.webp", "drone"]]
      },
      {
        type: "choose", min: 5, title: "This, that, these or those?", ua: "👇 близько або 👉 далеко? Одне чи багато? Обери правильну відповідь",
        intro: '<p class="speech">👇 <b>this</b> = one, close · 👉 <b>that</b> = one, far<br>👇 <b>these</b> = many, close · 👉 <b>those</b> = many, far</p>',
        items: [
          { img: "img/tr/truck.webp", q: "👇 What is this?", options: ["These are trucks.", "This is a truck.", "That is a truck."], answer: "This is a truck." },
          { img: "img/tr/helicopter.webp", q: "👉 What is that?", options: ["That is a helicopter.", "This is a helicopter.", "Those are helicopters."], answer: "That is a helicopter." },
          { img: "img/tr/skateboards.webp", q: "👇👇 What are these?", options: ["Those are skateboards.", "That is a skateboard.", "These are skateboards."], answer: "These are skateboards." },
          { img: "img/tr/drones.webp", q: "👉👉 What are those?", options: ["This is a drone.", "Those are drones.", "These are drones."], answer: "Those are drones." },
          { img: "img/tr/taxis.webp", q: "👉👉 The taxis are far away.", options: ["Those are taxis.", "These are taxis."], answer: "Those are taxis." },
          { img: "img/tr/train.webp", q: "👇 The train is close.", options: ["That is a train.", "This is a train."], answer: "This is a train." },
          { img: "img/tr/bikes.webp", q: "👇👇 The bikes are close.", options: ["These are bikes.", "Those are bikes."], answer: "These are bikes." },
          { img: "img/tr/plane.webp", q: "👉 The plane is far away.", options: ["This is a plane.", "That is a plane."], answer: "That is a plane." }
        ]
      },
      {
        type: "fill", min: 4, title: "Find the mistake and correct it", ua: "Знайди помилку і напиши правильно",
        items: [
          { img: "img/tr/cars.webp", q: "Those are car. → Those are ___.", answer: "cars" },
          { img: "img/tr/plane.webp", q: "That is a planes. → That is a ___.", answer: "plane" },
          { img: "img/tr/truck.webp", q: "These are truck. → These are ___.", answer: "trucks" },
          { img: "img/tr/drones.webp", q: "This is a drones. → This is a ___.", answer: "drone" }
        ]
      },
      {
        type: "order", min: 3, title: "Put the sentences in order", ua: "Склади речення",
        items: [{ s: "These are roller skates.", img: "img/tr/rollerskates.webp" }, { s: "That is the subway.", img: "img/tr/subway.webp" }, { s: "Those are taxis.", img: "img/tr/taxis.webp" }, { s: "This is a train.", img: "img/tr/train.webp" }]
      },
      {
        type: "speak", min: 6, title: "Speaking: make a sentence", ua: "Говоріння: скажи речення. Починай так, як написано",
        intro: '<p class="speech">Start your sentence like this: This is a… / That is a… / These are… / Those are… 🎤</p>',
        items: [
          { img: "img/tr/bus.webp", q: "👇 What is this?", need: ["this is", "bus"], hint: "This is a bus." },
          { img: "img/tr/helicopter.webp", q: "👉 What is that?", need: ["that is|that's", "helicopter"], hint: "That is a helicopter." },
          { img: "img/tr/rollerskates.webp", q: "👇👇 What are these?", need: ["these are", "roller skates|skates"], hint: "These are roller skates." },
          { img: "img/tr/taxis.webp", q: "👉👉 What are those?", need: ["those are", "taxis"], hint: "Those are taxis." },
          { img: "img/tr/subway.webp", q: "👉 What is that?", need: ["that is|that's", "subway"], hint: "That is the subway." },
          { img: "img/tr/cars.webp", q: "👇👇 What are these?", need: ["these are", "cars"], hint: "These are cars." }
        ]
      },
      {
        type: "speak", min: 6, title: "Dialogue: ask and answer", ua: "Діалог: Луна питає, вчителька відповідає, потім навпаки. Покажи на речі в кімнаті!",
        intro: '<p class="speech">Look around your room! Point and ask your teacher: “What is this?” Then answer her questions! 👀</p>',
        items: [
          { q: "Point at something close and ask", need: ["what is this|what's this"], hint: "What is this?" },
          { q: "Point at something far and ask", need: ["what is that|what's that"], hint: "What is that?" },
          { q: "Point at many things close and ask", need: ["what are these"], hint: "What are these?" },
          { q: "Point at many things far and ask", need: ["what are those"], hint: "What are those?" },
          { q: "Your teacher points: answer about one thing", need: ["this is|that is|that's|it is|it's"], hint: "This is a pen. / That is a window." },
          { q: "Your teacher points: answer about many things", need: ["these are|those are|they are"], hint: "These are books. / Those are toys." }
        ]
      },
      {
        type: "speak", min: 5, title: "Let's talk about transport!", ua: "Поговоримо про транспорт: відповідай повним реченням",
        intro: '<p class="speech">Beep beep! 🚗 Tell me about YOU!</p>',
        items: [
          { q: "Can you ride a bike?", need: ["yes|no|i can"], hint: "Yes, I can. / No, I can't." },
          { q: "Do you like planes? Why?", need: ["yes|no|i like|i don't"], hint: "Yes, I do. They are fast!" },
          { q: "How do you go to school?", need: ["bus|car|bike|walk|foot|train|taxi|subway|scooter"], hint: "I go by car. / I walk." },
          { img: "img/tr/helicopter.webp", q: "What colour is the helicopter?", need: ["red"], hint: "It is red." },
          { q: "Which is faster: a bike or a plane?", need: ["plane"], hint: "A plane is faster." }
        ]
      },
      {
        type: "cards", title: "Homework: transport flashcards 🏠", ua: "Домашнє завдання: подивись на картку, скажи слово вголос і переверни, щоб перевірити",
        intro: '<p class="speech">Homework time! Look, say the word, then flip the card. Collect all the stars! ⭐🐼</p>',
        items: [
          { w: "bus", ua: "автобус", img: "img/tr/bus.webp" }, { w: "train", ua: "потяг", img: "img/tr/train.webp" }, { w: "truck", ua: "вантажівка", img: "img/tr/truck.webp" },
          { w: "subway", ua: "метро", img: "img/tr/subway.webp" }, { w: "helicopter", ua: "гелікоптер", img: "img/tr/helicopter.webp" }, { w: "plane", ua: "літак", img: "img/tr/plane.webp", ok: ["airplane", "aeroplane"] },
          { w: "skateboard", ua: "скейтборд", img: "img/tr/skateboards.webp" }, { w: "roller skates", ua: "ролики", img: "img/tr/rollerskates.webp", ok: ["roller skate", "skates"] },
          { w: "bike", ua: "велосипед", img: "img/tr/bikes.webp", ok: ["bicycle"] }, { w: "car", ua: "машина", img: "img/tr/cars.webp" },
          { w: "taxi", ua: "таксі", img: "img/tr/taxis.webp" }, { w: "drone", ua: "дрон", img: "img/tr/drones.webp" }
        ]
      }
    ]
  },
  {
    id: "transport2",
    title: "What is this? Transport review",
    ua: "Інтерв'ю · повторюємо транспорт · читаємо · this, that, these, those · урок на 60 хвилин 🚕",
    words: [["bus", "автобус"], ["train", "потяг"], ["truck", "вантажівка"], ["subway", "метро"], ["helicopter", "гелікоптер"], ["plane", "літак"],
            ["skateboard", "скейтборд"], ["roller skates", "ролики"], ["bike", "велосипед"], ["car", "машина"], ["taxi", "таксі"], ["drone", "дрон"],
            ["van", "фургон"], ["jet", "реактивний літак"], ["cab", "таксі"], ["near", "близько"], ["far", "далеко"]],
    ruleTitle: "this · that · these · those",
    rule: [
      ["👇 This is a bus.", "this — одне, близько (near)"],
      ["👉 That is a plane.", "that — одне, далеко (far)"],
      ["👇👇 These are bikes.", "these — багато, близько"],
      ["👉👉 Those are drones.", "those — багато, далеко"],
      ["What is this? · What are those?", "Що це?"]
    ],
    tasks: [
      {
        type: "speak", min: 7, title: "Warm-up: a short interview", ua: "Розминка: вчителька питає, Луна відповідає повним реченням",
        intro: '<p class="speech">Hello, Luna! I am a reporter again! 🎤 Can I ask you some questions?</p>',
        items: [
          { q: "How are you today?", need: ["i am|i'm"], hint: "I am fine, thank you!" },
          { q: "How old are you?", need: ["i am|i'm"], hint: "I am … years old." },
          { q: "What is your favourite transport?", need: ["my favourite|my favorite|i like"], hint: "My favourite transport is a plane." },
          { q: "How do you go to school?", need: ["bus|car|bike|walk|foot|train|taxi|subway|scooter"], hint: "I go by car. / I walk." },
          { q: "Can you ride a bike?", need: ["yes|no|i can"], hint: "Yes, I can. / No, I can't." },
          { q: "What are you doing now?", need: ["i am|i'm"], hint: "I am speaking English!" }
        ]
      },
      {
        type: "name3", min: 4, seconds: 30, title: "Revision: Name 3!", ua: "Повторення: назви 3 види транспорту",
        intro: '<p class="speech">Do you remember our transport words? Ready, steady… GO! ⏱</p>',
        items: [
          { e: "🚦", cat: "things on the road", ua: "3 види транспорту на дорозі", ok: ["bus", "car", "cars", "truck", "taxi", "bike", "bicycle", "motorbike", "van", "tram", "scooter", "lorry", "tractor", "skateboard", "roller skates", "cab"] },
          { e: "☁️", cat: "things that fly", ua: "3 речі, які літають", ok: ["plane", "airplane", "aeroplane", "helicopter", "drone", "jet", "bird", "rocket", "kite", "balloon", "butterfly", "bee"] }
        ]
      },
      {
        type: "choose", min: 5, title: "Revision: What is this?", ua: "Повторення: подивись на картинку і обери слово",
        items: [
          { img: "img/tr/helicopter.webp", q: "What is this?", options: ["a plane", "a helicopter", "a drone"], answer: "a helicopter" },
          { img: "img/tr/subway.webp", q: "What is this?", options: ["the subway", "a bus", "a truck"], answer: "the subway" },
          { img: "img/tr/rollerskates.webp", q: "What are these?", options: ["skateboards", "bikes", "roller skates"], answer: "roller skates" },
          { img: "img/tr/truck.webp", q: "What is this?", options: ["a taxi", "a truck", "a train"], answer: "a truck" },
          { img: "img/tr/drones.webp", q: "What is this?", options: ["a drone", "a helicopter", "a car"], answer: "a drone" },
          { img: "img/tr/taxis.webp", q: "What is this?", options: ["a bus", "a car", "a taxi"], answer: "a taxi" }
        ]
      },
      {
        type: "cvc", min: 5, title: "Let's read! Transport words", ua: "Читаємо! Звук за звуком",
        intro: '<p class="speech">Short words, three sounds. Sound them out! 🚐</p>',
        items: [
          { w: "bus", pic: "🚌", options: ["🚌", "🚐", "🚕"] },
          { w: "van", pic: "🚐", options: ["✈️", "🚐", "🚌"] },
          { w: "cab", pic: "🚕", options: ["🚕", "✈️", "🚐"] },
          { w: "jet", pic: "✈️", options: ["🚌", "🚕", "✈️"] },
          { w: "sun", pic: "☀️", options: ["☀️", "🚐", "🔟"] },
          { w: "ten", pic: "🔟", options: ["🚕", "🔟", "☀️"] }
        ]
      },
      {
        type: "choose", min: 8, title: "Read the story: Sam, Pam and Max", ua: "Прочитай історію і дай відповідь на питання",
        intro: '<div class="storybox"><h4>Sam, Pam and Max</h4><p>Sam has a red van. 🚐 The van can go fast!</p><p>Pam has a big bus. 🚌 Ten kids sit on the bus.</p><p>Max has a jet. ✈️ The jet is up in the sun.</p><p>Sam, Pam and Max get in a cab. 🚕 It is fun!</p></div>',
        items: [
          { q: "What has Sam got?", options: ["a red van", "a big bus", "a jet"], answer: "a red van" },
          { q: "What colour is the van?", options: ["red", "blue", "green"], answer: "red" },
          { q: "How many kids sit on the bus?", options: ["two", "six", "ten"], answer: "ten" },
          { q: "Who has a jet?", options: ["Sam", "Pam", "Max"], answer: "Max" },
          { q: "Where is the jet?", options: ["on the bus", "up in the sun", "in the cab"], answer: "up in the sun" },
          { q: "What do they get in at the end?", options: ["a cab", "a van", "a bus"], answer: "a cab" }
        ]
      },
      {
        type: "match", min: 5, title: "Match the transport to the pictures", ua: "З'єднай транспорт з картинкою",
        pairs: [["img/tr/bus.webp", "bus"], ["img/tr/train.webp", "train"], ["img/tr/truck.webp", "truck"], ["img/tr/subway.webp", "subway"], ["img/tr/helicopter.webp", "helicopter"], ["img/tr/plane.webp", "plane"],
                ["img/tr/skateboards.webp", "skateboard"], ["img/tr/rollerskates.webp", "roller skates"], ["img/tr/bikes.webp", "bike"], ["img/tr/cars.webp", "car"], ["img/tr/taxis.webp", "taxi"], ["img/tr/drones.webp", "drone"]]
      },
      {
        type: "choose", min: 5, title: "Near or far?", ua: "Близько чи далеко? this / these = 👇 near, that / those = 👉 far",
        items: [
          { img: "img/tr/bus.webp", q: "This is a bus.", options: ["👇 near", "👉 far"], answer: "👇 near" },
          { img: "img/tr/subway.webp", q: "That is the subway.", options: ["👇 near", "👉 far"], answer: "👉 far" },
          { img: "img/tr/skateboards.webp", q: "These are skateboards.", options: ["👇 near", "👉 far"], answer: "👇 near" },
          { img: "img/tr/plane.webp", q: "That is a plane.", options: ["👇 near", "👉 far"], answer: "👉 far" },
          { img: "img/tr/cars.webp", q: "Those are cars.", options: ["👇 near", "👉 far"], answer: "👉 far" },
          { img: "img/tr/train.webp", q: "This is a train.", options: ["👇 near", "👉 far"], answer: "👇 near" },
          { img: "img/tr/bikes.webp", q: "These are bikes.", options: ["👇 near", "👉 far"], answer: "👇 near" },
          { img: "img/tr/drones.webp", q: "Those are drones.", options: ["👇 near", "👉 far"], answer: "👉 far" },
          { img: "img/tr/helicopter.webp", q: "That is a helicopter.", options: ["👇 near", "👉 far"], answer: "👉 far" },
          { img: "img/tr/rollerskates.webp", q: "These are roller skates.", options: ["👇 near", "👉 far"], answer: "👇 near" }
        ]
      },
      {
        type: "fill", min: 6, title: "Fill in: this, that, these or those", ua: "Встав this, that, these або those. 👇 = близько, 👉 = далеко",
        bank: ["This", "That", "These", "Those"],
        items: [
          { img: "img/tr/truck.webp", q: "👇 ___ is a truck.", answer: ["This", "this"] },
          { img: "img/tr/train.webp", q: "👇 ___ is a train.", answer: ["This", "this"] },
          { img: "img/tr/rollerskates.webp", q: "👇👇 ___ are roller skates.", answer: ["These", "these"] },
          { img: "img/tr/taxis.webp", q: "👉 ___ is a taxi.", answer: ["That", "that"] },
          { img: "img/tr/bikes.webp", q: "👇 ___ is a bike.", answer: ["This", "this"] },
          { img: "img/tr/cars.webp", q: "👉👉 ___ are cars.", answer: ["Those", "those"] },
          { img: "img/tr/drones.webp", q: "👇👇 ___ are drones.", answer: ["These", "these"] },
          { img: "img/tr/skateboards.webp", q: "👉👉 ___ are skateboards.", answer: ["Those", "those"] }
        ]
      },
      {
        type: "order", min: 7, title: "Rearrange the sentences", ua: "Склади речення у правильному порядку",
        items: [{ s: "This is a car.", img: "img/tr/cars.webp" }, { s: "Those are drones.", img: "img/tr/drones.webp" }, { s: "These are roller skates.", img: "img/tr/rollerskates.webp" },
                { s: "That is the subway.", img: "img/tr/subway.webp" }, { s: "That is a helicopter.", img: "img/tr/helicopter.webp" }, { s: "Those are taxis.", img: "img/tr/taxis.webp" },
                { s: "These are bikes.", img: "img/tr/bikes.webp" }, { s: "This is a bus.", img: "img/tr/bus.webp" }]
      },
      {
        type: "speak", min: 8, title: "Build your own sentences", ua: "Склади свої речення і скажи вголос (потім можна записати в зошит)",
        intro: '<p class="speech">Use the words: train, bus, cars, subway, roller skates, drones, helicopter, taxis, skateboards, plane, truck, bikes. Start with This is… / That is… / These are… / Those are… 🎤</p>',
        items: [
          { img: "img/tr/train.webp", q: "👇 one, near", need: ["this is"], hint: "This is a train." },
          { img: "img/tr/plane.webp", q: "👉 one, far", need: ["that is|that's"], hint: "That is a plane." },
          { img: "img/tr/skateboards.webp", q: "👇👇 many, near", need: ["these are"], hint: "These are skateboards." },
          { img: "img/tr/taxis.webp", q: "👉👉 many, far", need: ["those are"], hint: "Those are taxis." },
          { q: "Your choice: one thing", need: ["this is|that is|that's"], hint: "This is a bus." },
          { q: "Your choice: many things", need: ["these are|those are"], hint: "Those are trucks." },
          { q: "Look out of the window. What can you see?", need: ["that is|that's|those are|i can see|i see"], hint: "That is a car. Those are trees." }
        ]
      }
    ]
  }
];
