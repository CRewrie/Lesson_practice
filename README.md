# Lesson Practice

Interactive, game-style practice pages for Japanese textbook lessons (Minna no Nihongo, German edition). Plain HTML/CSS/JS with no build step, published with GitHub Pages. The look follows [Language_Quiz](https://github.com/CRewrie/Language_Quiz).

## Lektion 10 — あります・います (`lesson10/`)

A 13-step path. Every step gives XP and up to 3 stars:

1. **Vocabulary cards**: flip cards with emoji, audio, and German/English meanings. Words you know turn green.
2. **Grammar in pictures**: あります vs います, `PLACE に N が`, `N は PLACE に`, positions, や…など, なにも/だれも.
3. **あります or います?**: a 45-second sorting rush with combos.
4. **Where is it?**: read a picture and pick the position, or tap where the sentence says the thing goes.
5. **Explore room & town**: tap things to hear where they are (some open up!), then a scavenger hunt.
6. **Sentence builder**: put word tiles in order, with two decoy tiles.
7. **Memory match**: match pictures with words.
8. **Spell it**: type in kana or romaji (romaji is converted).
9. **Asia Store role-play**: the lesson's conversation, then work as a clerk and help customers.
10. **Grammar check**: tricky particle questions, with explanations for every wrong option.
11. **My worksheet F㊴**: feedback on the handwritten worksheet answers.
12. **Talk about you**: worksheet part <5>, with hints as you answer.
13. **Boss exam**: 20 mixed questions. Score 80 % to win.

Audio uses the browser's Japanese text-to-speech voice. Progress is saved in `localStorage`.

## Lektion 11 — いくつ・どのくらい (`lesson11/`)

Counters and lengths of time, as a 14-step path:

1. **Vocabulary cards**: all lesson words, including ひとつ…とお and the family words.
2. **Grammar & counter tables**: tap any reading to hear it. Irregular readings are red.
3. **Which counter?**: a 45-second rush between ～つ, ～にん, ～まい and ～だい.
4. **Count it!**: count the pictures and pick or type the reading (よにん, やっつ, …).
5. **Order up!**: café and post-office customers order; fill the tray. Later rounds are listening only.
6. **How long?**: hours, minutes, days, weeks, months and years — read, hear and type.
7. **Sentence builder**: the decoy tiles tempt you to put a particle after the number.
8. **Memory match** and 9. **Spell it**.
10. **Post office role-play**: small talk with the caretaker, then send a parcel to Australia.
11. **Particle or ✕?**: where a particle goes, and where nothing goes.
12. **My worksheets**: feedback on the handwritten pages.
13. **Talk about you**: family, time in Japan, travel time.
14. **Boss exam**.

## しつもん道場 — Question Dojo (`questions/`)

All the question words (なに, だれ, どこ, いつ, どうして, どれ, どの, どんな, どう, いくら, いくつ, どのくらい, the なん + counter family, the polite versions, なにも / だれも) in one trainer. It is built around active recall rather than a fixed path:

- **Nothing is locked.** On the dashboard you choose the topics (any combination of the six groups), the kind of exercise and the number of cards, then start.
- **Every answer is typed.** There are no options to pick from. Romaji turns into kana while typing, and the particles を・は・へ may be typed as they sound (o, wa, e).
- **Exercises.** Everything mixed · whole questions (ask for the underlined part of an answer, translate, or build the sentence from its translation and the answer) · gaps · listening (dictation) · single words.
- **Spaced repetition in the background.** Each card sits in a Leitner box (1, 3, 7, 14, 30 days). Inside your choice, due cards come first, then unseen ones, then the shakiest. A missed card returns a few cards later in the same round. "Review due cards" collects everything that is due.
- **Interview game.** A stranger with twelve hidden facts: type your own questions to uncover them.
- **Question map.** The system on one page: the particle rule, こ-そ-あ-ど, なに vs なん, polite pairs.

Append `?day=3` to the URL to pretend it is three days later (useful for testing the schedule).

## 「に」道場 — the three jobs of に (`ni/`)

The particle に as a point in time (10じに ねます), as the person an action goes to (ともだちに でんわを かけます) and as the person it comes from (せんせいに ならいます). Sentences are generated from small scenes (who, to whom, what, when), so rounds do not repeat.

- **Open choice.** Pick the focus (time / to someone / from someone / all), the exercise and the length. The verb can be shown or hidden.
- **One word (fastest).** The meaning is shown and the sentence has a single gap: a particle or the verb, never a noun. A right answer moves on by itself.
- **Five typed exercises.** Picture → sentence · switch the view (かします ⇄ かります) · particles (に against は・を・で・と・へ, or nothing) · fix the mistake · answer the question.
- **Targeted feedback.** A wrong sentence is analysed: particle after the person, に after きのう, missing に after a clock time, wrong direction of the verb, wrong tense.
- **Adaptive and spaced.** Verbs you miss are drawn more often, a missed pattern returns in the same round with a new scene, and each verb comes due again after 1, 3, 7, 14 and 30 days.
- **Sort the verbs** is the worksheet's first task; the **に map** has the rules and the worksheet solution.

## より・ほうが道場 — comparing (`yori/`)

Comparisons of two things (AはBより～, Bの ほうが～, AとBと どちらが～ですか) and of three or more (＿で なに／どこ／だれ／いつが いちばん～ですか, Xが いちばん～です). Every card is built from a data set with real values (weights, speeds, temperatures, heights, areas, prices, noise levels), so you have to read the data and decide the direction yourself.

- **Exercises.** One word (fastest; for an adjective gap the translation is hidden so the data decides) · data → sentence · answer the question · turn it around (the opposite adjective) · read fast (tap who wins) · fix the mistake.
- **Feedback** recognises a sentence that contradicts the data, いちばん with two things, どちら with three, the wrong question word for the group, a missing の before ほう, な before です, and は instead of が.
- **Short answers** (on by default): the sentence exercises show the sentence and ask only for the key part — `いぬより おもい`, `どちらが はやい`, just the adjective when turning a comparison around. Switch to full sentences on the dashboard.
- **Adaptive and spaced** per pattern, like the に Dojo. Plus a one-page map and "Talk about you" (your own preferences).

## こと・の・さ道場 — making nouns (`nouns/`)

How verbs and adjectives become nouns, practised one word or chunk at a time:

- **Dictionary form** (needed for こと／の): groups 1, 2, 3, with the traps (かえります is group 1, かります group 2).
- **Verb + こと／の**: しゅみは ～ことです, ～ことが できます (only こと) · ～のが じょうず, ～のを わすれました (only の) · ～のが すき, ～のは たのしい (both).
- **Adjective + さ／み**: たかさ, しずかさ, いい→よさ, きれいさ · たのしみ, いたみ, あまみ.
- **ます-stem as noun and ～かた**: やすみ, かえり, はなし · よみかた, つかいかた, しかた.
- **Adjective + の** ("the … one"): やすいの, しずかなの.

Exercises: make the form · in context (one gap) · こと or の? · fix the word. Wrong answers are diagnosed (wrong verb group, keeping ます, いいさ, きれさ, な before さ, missing な before の, こと／の in the wrong pattern). Plus a one-page map and "Talk about you" (type only the activity).

## Code layout

- `assets/core.js`: the shared engine (progress, audio, romaji → kana typing, kanji with furigana, flashcards, sentence builder, memory, typing, multiple choice, router).
- `assets/style.css`: shared styles.
- `lessonNN/data.js`: the lesson's content and its `LESSON` settings.
- `lessonNN/app.js`: the lesson's path (`MODES`) and its own games. It ends with `boot()`.
- `ni/`: the に Dojo, with its own scene generator.
- `yori/`: the より Dojo, with its comparison data sets.
- `nouns/`: the こと・の・さ Dojo.
- `aida2/`: the AIDA2 theory trainer (standalone engine, English).
- `questions/`: the Question Dojo. It uses the shared helpers but has its own dashboard and scheduler.

## AIDA2 theory trainer (`aida2/`) — English

Preparation for the theory part of the AIDA2 Freediver course, built from the AIDA2 manual (v2.2, 2026). It does not use the Japanese engine; it has its own small engine in the same look.

- **327 cards** over all chapters (AIDA & course, physiology, breathing cycle, equalization, technique, hypoxia/LMC/BO, buddy system, rescue, risk reduction & DCI, equipment, disciplines, AIDA Green), each with its manual section.
- **Exercises:** fill the gap (typed, small typos tolerated) · put in order (SAFE, BTT, blackout rescue, duck dive, recovery breathing …) · explain it (the manual's knowledge-review questions with a key-point checklist, pre-ticked from your typed answer) · scenarios & numbers (incl. calculated pressure, Boyle's law, surface intervals) · true or false with the reason.
- **Spaced repetition** per card; due and weak cards come first, missed cards return in the same round, and a review button collects everything due.
- **AIDA2 exam simulation** (`aida2/bank.js`, `aida2/exam.js`): 148 exam-style single-best-answer questions, each with a detailed explanation and its manual section — short questions, 26 diagram questions and longer scenarios. Each attempt draws 30 by a chapter blueprint (safety chapters weigh most) with at least 5 diagram and 5 scenario questions; 45-minute timer, flag & question grid, no feedback until submission, pass mark 75 %, results by chapter, full review with explanations and diagrams, and a button that trains the weak chapters. **Learn mode** asks the same kind of questions without a timer and explains each answer right away. The 75 % pass mark is AIDA's; question count, time limit and wording are a simulation — the instructor sets the real exam.
- **Diagrams** (`aida2/figs.js`): 14 self-drawn SVG diagrams (Boyle's law, the ear, breathing cycle, O₂/CO₂ during a breath hold, hyperventilation, buddy position, duck dive, weighting, signals, blackout rescue, static check, surface interval, finning, disciplines). They follow the light/dark theme and are collected with explanations on their own page.
- **Quick quiz:** 30 multiple-choice questions built from the cards, marked at the end.
- **Key numbers:** all limits and numbers on one cover-and-reveal sheet.

## Voices

By default the lessons speak with the browser's Japanese voice. Under **🗣️ voice** at the top of every lesson you can store your own Google Cloud Text-to-Speech API key and pick one of Google's voices. The key and the choice are kept only in that browser (`localStorage`) and are sent only to Google. Each sentence is fetched once and then kept on the device. If a request fails, the browser voice is used instead.

Restrict the key in the Google Cloud Console to the Cloud Text-to-Speech API and to this site's address.

## Run locally

```sh
python3 -m http.server 8000   # then open http://127.0.0.1:8000
```

## Publish

`.github/workflows/pages.yml` deploys the repository root on every push. One-time setup: **Settings → Pages → Source: GitHub Actions**.

Alternatively, choose **Deploy from a branch** with the branch's `/ (root)` folder. The site is plain static files, so either way works.
