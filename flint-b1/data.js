// Flint B1 test revision: update meetings (lessons from 3 November).
// Everything students see is here. Keep item ids the same once students have started
// (their saved answers are stored by id). After editing, bump ?v= on the data.js line in index.html.
//
// Types:
//  open   - free writing, no key (prompts[])
//  mcq    - choose a/b/c (items: {q, options[], a: index})
//  sort   - choose a category for each phrase (cats[], items: {q, a: category index})
//  gaps   - fill-in text with [[id|hint]] gaps (text, keys: {id: [accepted answers]})
//  fix    - rewrite a sentence (items: {q, a: [accepted sentences]}), input starts with q
//  judge  - correct or wrong + correction (items: {q, ok: bool, fix})
//  model  - free writing with a model answer to compare (items: {q, model})
//  role   - choose a role and plan (roles: {name, text}, phrases[])
//  rate   - self-assessment 1-5 (items: [strings]) + one text line
window.REVISION = {
  title: "Test revision: update meetings",
  level: "B1+ Business English · Flint group",
  students: ["Viktoriia", "Tatyana", "Yevhenii", "Margo", "Sergei", "Alex"],
  tasks: [
    {
      id: "t1", n: "1", type: "open", title: "Lead-in: how's it coming along?",
      intro: "Choose one or two questions. Write 2-3 sentences for each. You'll say them in class.",
      prompts: [
        "How's your week coming along so far? Are you on track with your tasks?",
        "Who did you last give a heads-up to? What was it about?",
        "Think of a problem at work this month. How did you report it, and who to?",
        "Do you prefer to jump on a quick call or shoot someone a message? Why?",
        "What's one thing you're a bit behind on right now?"
      ]
    },
    {
      id: "t2", n: "2", type: "mcq", title: "Test run", score: true,
      intro: "Work alone, 7 minutes, no notes. Choose the correct answer.",
      items: [
        { q: "How's the new website ______ along?", options: ["going", "coming", "getting"], a: 1 },
        { q: "We're on track ______ the project by Friday.", options: ["finish", "finishing", "to finish"], a: 2 },
        { q: "We've hit a problem ______ the payment system.", options: ["on", "with", "at"], a: 1 },
        { q: "We're a bit behind ______ the training materials.", options: ["on", "with", "to"], a: 0 },
        { q: "______, is the issue with the price or the delivery date?", options: ["What if", "Just to clarify", "If you ask me"], a: 1 },
        { q: "What if we ______ the meeting to Thursday? (the polite suggestion form)", options: ["moved", "will move", "are moving"], a: 0 },
        { q: "A: Why don't we ask the client? B: ______ Let's call them now.", options: ["That could work.", "I don't think we should.", "Where are we?"], a: 0 },
        { q: "I'll check the numbers and get back ______ you tomorrow.", options: ["for", "to", "at"], a: 1 },
        { q: "Can I run my idea ______ you before the meeting?", options: ["to", "by", "at"], a: 1 },
        { q: "I'm on holiday next week, so please keep me ______.", options: ["in the loop", "on the loop", "in loop"], a: 0 },
        { q: "I sent the invoice last week, but they haven't paid. I'll ______ on it today.", options: ["follow up", "reach out", "touch base"], a: 0 },
        { q: "Just a ______: the meeting room has changed.", options: ["shout", "heads-up", "line"], a: 1 },
        { q: "______ a delay on our end with the delivery.", options: ["There's been", "There have", "It has been"], a: 0 },
        { q: "Looking back, we ______ how long the testing would take.", options: ["have underestimated", "underestimated", "underestimate"], a: 1 },
        { q: "To fix this, we ______ bring in two extra developers.", options: ["have gone to", "are going to", "will going to"], a: 1 }
      ]
    },
    {
      id: "t3", n: "3", type: "sort", title: "Five jobs in an update meeting", score: true,
      intro: "What is each phrase for? Choose the group.",
      cats: ["Asking for an update", "Giving an update", "Clarifying a problem", "Making a suggestion", "Responding to a suggestion"],
      items: [
        { q: "How's the ... coming along?", a: 0 },
        { q: "How are things with ...?", a: 0 },
        { q: "Where are we with ...?", a: 0 },
        { q: "So far, so good.", a: 1 },
        { q: "We're on track to ...", a: 1 },
        { q: "We've hit a problem with ...", a: 1 },
        { q: "We're a bit behind on ...", a: 1 },
        { q: "We're currently working on ...", a: 1 },
        { q: "Just to clarify, is the issue with ... or ...?", a: 2 },
        { q: "What if we (+ past form) ...?", a: 3 },
        { q: "If you ask me, we should ...", a: 3 },
        { q: "Why don't we ...?", a: 3 },
        { q: "That could work.", a: 4 },
        { q: "I don't think we should ...", a: 4 }
      ]
    },
    {
      id: "t4a", n: "4A", type: "gaps", title: "The CRM update meeting", score: true,
      intro: "Complete the dialogue. The first letters are given. Then read it aloud in class.",
      text:
        "Lena: Right, let's start. Max, [[1a|H______]] the new CRM rollout [[1b|c______ a______]]?\n" +
        "Max: [[2|S_ f__, s_ g___]]. We've trained the sales team and they love it.\n" +
        "Lena: Great. Olga, [[3|W____ a__ w_]] with the client survey?\n" +
        "Olga: Well, [[4|w_'v_ h__ a p______ w___]] the online form. Some clients can't open it on their phones.\n" +
        "Lena: [[5|J___ t_ c______]]: is the issue with the form or with the link?\n" +
        "Olga: The form. And we're [[6|a b__ b_____ o_]] the analysis because of it.\n" +
        "Max: [[7|W___ i_ w_ s___]] a paper version to our biggest clients?\n" +
        "Lena: [[8|T___ c____ w___]], but it takes time.\n" +
        "Olga: [[9|I_ y__ a__ m_, w_ s_____]] fix the form first.\n" +
        "Lena: [[10|W__ d___ w_]] ask IT to look at it today?\n" +
        "Max: Good idea. And we're still [[11|o_ t____ t_]] launch on the 15th.\n" +
        "Lena: Then [[12|I d___ t____ w_ s_____]] move the date. Let's touch base on Friday.",
      keys: {
        "1a": ["How's"], "1b": ["coming along"], "2": ["So far, so good"], "3": ["Where are we"],
        "4": ["we've hit a problem with"], "5": ["Just to clarify"], "6": ["a bit behind on"],
        "7": ["What if we sent"], "8": ["That could work"], "9": ["If you ask me, we should"],
        "10": ["Why don't we"], "11": ["on track to"], "12": ["I don't think we should"]
      }
    },
    {
      id: "t4b", n: "4B", type: "gaps", title: "Prepositions", score: true,
      intro: "Complete with with, on or to.",
      text:
        "1. Can you give me an update [[1|...]] the budget?\n" +
        "2. How are things [[2|...]] the new supplier?\n" +
        "3. We're on track [[3|...]] finish by June.\n" +
        "4. I'm still working [[4|...]] the presentation.\n" +
        "5. Where are we [[5|...]] the contract?\n" +
        "6. Is the issue [[6a|...]] the price or [[6b|...]] the timing?",
      keys: { "1": ["on"], "2": ["with"], "3": ["to"], "4": ["on"], "5": ["with"], "6a": ["with"], "6b": ["with"] }
    },
    {
      id: "t5a", n: "5A", type: "fix", title: "Follow-up phrases: fix the chunk", score: true,
      intro: "One word in each sentence is wrong. Correct the sentence in the box.",
      items: [
        { q: "I'll get back for you by 3 p.m.", a: ["I'll get back to you by 3 p.m."] },
        { q: "Can I run a new idea to you before the meeting?", a: ["Can I run a new idea by you before the meeting?"] },
        { q: "I'm following up to the invoice we sent last week.", a: ["I'm following up on the invoice we sent last week."] },
        { q: "Could you follow up by the client this afternoon?", a: ["Could you follow up with the client this afternoon?"] },
        { q: "If anything urgent comes up, just give me a voice.", a: ["If anything urgent comes up, just give me a shout."] },
        { q: "Feel free to reach up if you need any help.", a: ["Feel free to reach out if you need any help."] },
        { q: "I'm away next week, so please keep me in loop.", a: ["I'm away next week, so please keep me in the loop."] },
        { q: "Let's touch the base on Monday.", a: ["Let's touch base on Monday."] },
        { q: "Can we jump in a quick call to sort this out?", a: ["Can we jump on a quick call to sort this out?"] },
        { q: "I'll shoot you an message with the details.", a: ["I'll shoot you a message with the details."] }
      ]
    },
    {
      id: "t5b", n: "5B", type: "model", title: "What would you say?",
      intro: "Write what you would say with a follow-up phrase. Then compare with the model answer.",
      items: [
        { q: "Your manager asks for the budget figures. You need an hour to check them.", model: "I'll check them and get back to you in an hour." },
        { q: "The client meeting has moved to 9 a.m. Tell your team in advance.", model: "Just a heads-up: the client meeting has moved to 9 a.m." },
        { q: "You want your manager's opinion on a new idea before you present it.", model: "Can I run an idea by you before I present it?" },
        { q: "A supplier hasn't answered your email from Monday.", model: "I'm just following up on my email from Monday." },
        { q: "You're on holiday next week, but you want to know about any important changes.", model: "Please keep me in the loop / keep me posted while I'm away." },
        { q: "Something urgent has come up and writing will take too long.", model: "Shall we jump on a quick call?" },
        { q: "A new colleague has joined your team. Offer help.", model: "Feel free to reach out / give me a shout if you need anything." },
        { q: "You want a short catch-up with your team every Monday.", model: "Let's touch base / check in every Monday." }
      ]
    },
    {
      id: "t6", n: "6", type: "model", title: "Say it diplomatically",
      intro: "Rewrite each direct sentence in three parts: report the problem, explain the cause, propose a next step.",
      frame: [
        ["Report the problem", "We've run into a problem with ...", "There's been a delay on our end with ...", "Unfortunately, things haven't gone as planned with ..."],
        ["Explain the cause", "This happened because ...", "We didn't expect ..., which caused + noun ...", "Looking back, we underestimated ..."],
        ["Propose next steps", "To fix this, we're going to + verb ...", "Going forward, we plan to + verb ...", "We need around [X weeks] to ... / We'd suggest + noun as the next step."]
      ],
      items: [
        { q: "\"We didn't finish the mobile version.\"", model: "Unfortunately, things haven't gone as planned with the mobile version. Looking back, we underestimated how long the testing would take. We need around two more weeks to finish it properly." },
        { q: "\"The code is broken. We need to start again.\"", model: "We've run into a problem with the code quality. This happened because the requirements changed several times. We'd suggest a full code review as the next step." },
        { q: "\"We spent more than the budget.\"", model: "We've gone slightly over budget. We didn't expect the extra testing hours, which caused higher costs. To fix this, we're going to review the remaining budget with you this week." },
        { q: "\"We're going to be three weeks late.\"", model: "There's been a delay on our end with the project. This happened because two key people left the team. We need around three more weeks, and going forward, we plan to send you weekly updates." },
        { q: "\"We didn't understand what the client needed.\"", model: "Unfortunately, things haven't gone as planned with the requirements. Looking back, we didn't ask enough questions at the start. We'd suggest a joint workshop as the next step." }
      ]
    },
    {
      id: "t7", n: "7", type: "judge", title: "Right or wrong?", score: true,
      intro: "Is each sentence correct or wrong? If it's wrong, write the correct sentence.",
      items: [
        { q: "Today we begun working on the client's website.", ok: false, fix: "Today we began working on the client's website. (begin / began / begun)" },
        { q: "Last week we signed a contract with a new client.", ok: true },
        { q: "This has happened because the client changed the requirements late.", ok: false, fix: "This happened because the client changed the requirements late." },
        { q: "We've hit a problem with the server.", ok: true },
        { q: "Looking back, we have underestimated the testing time.", ok: false, fix: "Looking back, we underestimated the testing time." },
        { q: "How's the marketing campaign coming along?", ok: true },
        { q: "We're on the track to finish by Thursday.", ok: false, fix: "We're on track to finish by Thursday." },
        { q: "What if we offered the client a call instead?", ok: true },
        { q: "We didn't expect the update to break the system, which caused a full-day outage.", ok: true },
        { q: "So far we haven't bought some water for the office.", ok: false, fix: "So far we haven't bought any water for the office." },
        { q: "To fix this, we have gone to reassign two developers.", ok: false, fix: "To fix this, we're going to reassign two developers." },
        { q: "There's been a delay on our end with the shipment.", ok: true }
      ]
    },
    {
      id: "t8", n: "8", type: "role", title: "Monday update meeting: the FreshBox app",
      intro: "Your company launches a meal-kit delivery app, FreshBox, in three weeks. Choose your role and plan what you'll say in the meeting.",
      roles: [
        { name: "A. Team Lead", text: "Start and end the meeting. Ask each colleague for an update. Clarify every problem. Make at least one suggestion. At the end, agree the next steps and when you'll touch base again." },
        { name: "B. Marketing Lead", text: "The ads and social media posts are ready, ahead of schedule. Problem: the main influencer hasn't replied to your last two emails. You plan to follow up today." },
        { name: "C. Development Lead", text: "The app is on track for launch. Problem: you've hit a problem with payments on some Android phones. You think it needs 3 extra days." },
        { name: "D. Finance Lead", text: "You're 12% over budget because of extra testing hours. Report it diplomatically: problem, cause, next step. Suggest a solution and ask the team for ideas." },
        { name: "E. Customer Support Lead", text: "The training materials for the support team are a bit behind. You have an idea: a short FAQ video instead of a long manual. Run it by the team." }
      ],
      phrases: ["How's the ... coming along?", "We've hit a problem with ...", "Just to clarify ...", "What if we ...?", "That could work.", "I'll get back to you.", "Keep me in the loop.", "There's been a delay on our end with ...", "Looking back, we underestimated ...", "To fix this, we're going to ..."]
    },
    {
      id: "t9", n: "9", type: "model", title: "Let's fix it",
      intro: "These sentences are from our Miro boards. Write the correct version, then compare.",
      items: [
        { q: "How is coming along the marketing campaign?", model: "How's the marketing campaign coming along?" },
        { q: "We are on the track finish by Thursday.", model: "We're on track to finish by Thursday." },
        { q: "Want to heads-up you: the client change the call time.", model: "I want to give you a heads-up: the client has changed the call time." },
        { q: "What exactly bad you've found in template?", model: "Just to clarify, what exactly is wrong with the template?" },
        { q: "I am writing this in note so I can follow up with the team.", model: "I'm making a note of this so I can follow up with the team." },
        { q: "There is have been a delay on our end with the shipment.", model: "There's been a delay on our end with the shipment." },
        { q: "We didn't expect it which caused to delay.", model: "We didn't expect it, which caused a delay." },
        { q: "We are slighty go over the budget.", model: "We've gone slightly over budget." },
        { q: "Our IT team gave to us outdated documentation.", model: "Our IT team gave us outdated documentation." },
        { q: "Unfortunately, things haven't gone as a plan with the data analysis.", model: "Unfortunately, things haven't gone as planned with the data analysis." },
        { q: "We expects a demo next week.", model: "We expect a demo next week." },
        { q: "Today we begun working on solution errors on the client's site.", model: "Today we began fixing errors on the client's site." }
      ]
    },
    {
      id: "t10", n: "10", type: "rate", title: "How ready am I?",
      intro: "Rate yourself from 1 (not yet) to 5 (I'm confident).",
      items: [
        "I can ask for and give an update in a meeting.",
        "I can clarify a problem and make or respond to a suggestion.",
        "I can use follow-up phrases with the right preposition.",
        "I can report a problem to a client diplomatically.",
        "I can choose between the Present Perfect and the Past Simple."
      ],
      line: "One thing I'll revise before the test:",
      tips: [
        "Read the whole sentence before you choose.",
        "Look for time words: yesterday, last week, ago mean Past Simple; already, yet, so far, just mean Present Perfect.",
        "Learn phrases as chunks with their preposition: run sth BY sb, get back TO sb, follow up ON sth / WITH sb."
      ]
    }
  ]
};
