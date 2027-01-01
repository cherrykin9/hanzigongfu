# 文武小侠 · Wen Wu Xiao Xia — Project Notes

Called 汉字功夫 until the end of 2026; the repository and web address keep that name. 武 and 侠 are not in the MOE lists: names only.

Daily Chinese-character practice app for a 7-year-old (P1, Singapore), built as a
single-page React app. This file exists so a fresh Claude Code session has full
context without the person needing to re-explain the project.

## What this is

- Kung-fu themed: reviewing/learning characters = "battling spirits," a
  customizable hero avatar, a Jin currency (金, called Chi until the end of 2026; still `CHI` in code), a two-weekly fight in the Dark City, equipment
  shop. All built to make daily 10-15 min practice feel like a game, not drills.
- Content is sourced from the **real official MOE 2024 《欢乐伙伴2.0》Primary 1
  and Primary 2 character lists** (both 上册 and 下册), not invented vocabulary. This matters —
  the whole point is curriculum alignment, so any new words added should stay
  sourced from that syllabus, not made up.

## Stack

- Vite + React (no router — screens are managed via `useState`, not URL routes)
- `src/game/game.css` for all styling; Tailwind only supplies its base reset now
- Deploy target: **Vercel**, connected to GitHub for auto-deploy
- Storage: **Vercel Blob** via `api/progress.js` (see Storage section below)

## Key files

- `src/App.jsx` — app state, saving, voice and the daily session.
  Screens live in `src/game/`.
- `api/progress.js` — Vercel serverless function, stores/retrieves one JSON
  blob per "Family Code" using `@vercel/blob`.
- `src/game/` — the game screens. `MapHome.jsx` (home), `ClassRoom.jsx` (daily
  session with 师父, opened by the School button), `Adventure.jsx` + `world.js` (Phaser, lazy-loaded),
  `Boss.jsx`, `Words.jsx`, `Question.jsx` (shared question and duel), `ui.jsx` +
  `game.css` (shared look), `quiz.js` (question rules), `areas.js` (map areas by
  lesson). Screens are laid out on an 1180x820 stage that scales to fit.
  Every right answer in class, fights and quests fills a dot, on any day (the parent asked for this; no waiting days). A missed due review takes a dot away;
  a miss in a fight, quest or the pop quiz (`quizWords`: 5 learned characters, P1 or P2, before the new ones; up to 3 are tricky ones) does not. The boss and the class games change no dots.
  Class and adventures save every answer on the device at once and go online when they end or the app is put away, to spare Vercel's monthly allowance.
- `src/game/quests.js` — villagers (`VILLAGERS`, one per map place) and what they ask: find, bring, chase or order (three sentences; pays more, `questPay`). One a day,
  from an open place; whoever has given a present rests until the others have too. He chooses who on the sticker page (`askersOn`); if not, the earliest unfinished friend asks (the parent wanted Book 1A finished). `progress.helped` = day -> villager id, so two devices can't count a day twice; stickers and presents
  (`PRESENTS` in `rules.js`, at 5 days of help) are counted from it. `Quest.jsx` (ask, play, thanks), `FindIt.jsx`, `Friends.jsx` (sticker book).
- `src/game/village.js` (who lives there, errands) + `chats.js` + `Village.jsx` + `src/art/village.js`: 朋友村 (Friends' village), the top button down the left of the map (the sticker book is inside). A villager moves in when their place opens (`livesHere`).
  He walks (plain DOM moved each frame, no Phaser), talks (picks a reply: one fits, one is silly, neither is wrong) and goes into the house, school, shop and storybook; `stroll` in `App.jsx` remembers where he stood and what he carried.
  Two errands a day (`errandsOn`: deliver, shop, find), 20 Jin each on top of the daily limit, `progress.village` = { day, done }. What he must read has no pinyin on characters he has learned (`toRead`) until he gets it wrong or taps it. No hearts, no dots.
  Whoever has today's quest asks that first; it ends on the map. 村 is not in the MOE lists: a name only.
- `src/game/visits.js` (rules) + `Visit.jsx` + `src/art/homes.js`: visits. A friend's own home opens from their card in the village ("Visit") after one day of help: look round, hide and seek three times (he reads where they are), a snack.
  Only the Book 1A and 1B friends have a home so far: a new one needs its room and four things in `HOMES` and a snack in `SNACKS`. Things must fit the people (a chair comes to the chest). 30 Jin for the first visit a day (`progress.visited`), on top of the daily limit; no hearts, no dots, and it is not a day of help.
  About one day in three a friend he has helped waits in his living room with a present (`callerOn`, `progress.called`). Play only.
  With two or more players a family house stands in the village (`family` in `BUILDINGS`): he visits another player's living room and pet's room and leaves one present a day with a ready-made note (`GIFTS`, `NOTES`: only add at the end).
  Nobody ever writes in another player's save: the visitor keeps `progress.left` = player id -> { day, gift, note }, and the one visited reads it there (`presentFor`) and keeps `progress.greeted`. `lookIn` in `App.jsx` fetches the other players' saves when a game opens and when the app comes back, at most every ten minutes.
- `src/told.js` (words) + `src/game/telling.js` (rules) + `Telling.jsx` + `src/art/told.js` (a picture a line): the stories the friends tell in the village ("…" over who has one). Four stories of three parts, one part a day, one story at a time (`ORDER`).
  What he picks at the end of a part starts the next one (`open`), and neither choice is wrong. `progress.told` = story id -> { part, day, picks }. 50 Jin once at the end of each, on top of the daily limit; no hearts, no dots. Finished ones are in the storybook ("Friends"), all three parts in one go.
  Its pinyin was checked by eye: check it again after changing a line. The text to read is `design/v46/stories.txt`.
- `src/game/hunt.js` (which place, clues) + `Chest.jsx` (clue, locks, seals) + `src/art/chest.js`: the weekly treasure chest. From Monday one hides in an open place;
  a Chinese clue on the map says where (`CLUES`, one per area: a new area needs one), and it is only there once the clue is read. In `world.js` it counts as one more foe.
  Each chest gives the next zodiac seal and 200 Jin on top of the daily limit; a missed week loses no seal. 蛇 and 猴 are not in the MOE lists: names only, never questions.
  `Chest` is drawn over the adventure, which waits underneath (`chest` in `Adventure.jsx`), so he goes back to where he was.
- `src/game/newyear.js` (dates, jobs, greetings, riddles) + `NewYear.jsx` (the 福 button) + `Festive.jsx` (decorations) + `src/art/newyear.js`: Chinese New Year, 29 Jan to 21 Feb 2027. Dates are typed in for one year:
  add the next year's, and its animal, before January 2028. One job at home a day (missed ones wait), Nian in the Dark City (`NIAN` in `boss.js`, everyone after comes one visit later; not in `DEMONS` or the book),
  a visit a day (88 Jin on top of the daily limit), five lantern riddles. `progress.newyear` = "job:fu", "visit:<day>", "riddle:明" -> day; the prizes (`FESTIVE` in `rules.js`, goat lantern in `Room.jsx`) are counted from it.
  Jobs, visits and riddles change no dots and cost no hearts. 春 and 兽 are not in the MOE lists: names only.
- `src/game/story.js` (what is said, when a scene opens) + `Story.jsx` (scene, storybook in My friends) + `src/art/story.js` (one picture a line).
  A scene plays once on the way to the map when its place opens, after the first win over the Demon King, or (`book`) once his first visit is over; `progress.story` = scene -> day seen, "" = open but
  waiting in the storybook. Outline: the boss cannot read; the egg hatches when Book 1B opens; 2A he leaves letters with one mistake each; end of 2B he joins the school.
  The 2A scenes have a `fix`: after the first line he puts the letter right (`FixLetter`). The pinyin over the wrong character is the sound the boss meant:
  a clue the parent chose to keep. No dots or Jin. The storybook has a page for Primary 1, one for Book 2A and one for 2B.
  The 2B scenes have a `teach`: he traces a character and the king copies each stroke (`Teach.jsx`); "name" means the name he gave the king.
  After the last one (`progress.story.gold`) the king comes to the Dark City as a glad pupil; the fight itself is the same.
- `src/art/pets.js` + `Pet.jsx`: the pet he chooses when the egg hatches (story scene "school", when Book 1B opens). `progress.pet` = { id, from, size };
  it follows him (`follow` in `world.js`), cheers, and grows with characters mastered since it hatched (`PET_GROWS`). It never helps with answers and never
  gets sad about missed days, on purpose. Never mirror a pet: the 友 on its tag would read backwards.
- `Pet.jsx` + `petplay.js`: he feeds the pet by reading what it wants (`progress.fed`, three meals a day), calls out tricks it knows once he has met the character (only the bird and the dragon fly), and names it
  (`progress.petName`). Play only: no Jin, no dots. `Cheer` in `Question.jsx` is the pet cheering in fights. Art: `src/art/food.js`.
- `PetRoom.jsx` + `petroom.js` (rules) + `src/art/petroom.js`: the pet's own room, from the pet's page. Six places, two things each (`PET_THINGS`), bought and put out with the living room's `room.js` and `Buy`, so the spots
  are named "pet-bed" and so on in the same `unlocked.room` and `progress.room`. Tidy up (收拾房间): the pet says where three things go, in Chinese only; just the place words he has learned (上 and 下 always).
  `ASKS` says which places clash and are never shown together; 左 and 右 only with the table, as the pet faces him. 30 Jin the first time a day (`progress.tidied` = day), on top of the daily limit.
  Bath: rub the part it names; no Jin. A new pet needs its ears and tail in `partsOf`. No hearts, no dots, and the pet is never dirty or sad because he stayed away.
- `src/game/petstall.js` (rules) + `PetStall.jsx` + `src/art/petwear.js`: the pet stall at the village market: clothes (`WEAR`), treats (`TREATS`, paid each time) and the things for its room. He buys by choosing the name, so every name must be in the MOE lists (`npm test` checks). A friend's shopping list comes first.
  `progress.pet.worn` = slot -> id, owned in `unlocked.wear`. Always draw his pet from `petOn(progress)` (`look.pet` is that), then `petOf(...).draw` has its clothes on; only the bath draws it without. A new pet needs the `<!--back-->`, `<!--body-->`, `<!--neck-->` and `<!--head-->` marks (the helpers in `pets.js` put them in).
  With something to wear, "Its clothes" on the pet's page opens the same screen as a wardrobe. Looks only. Samples: `design/v47/`.
- `RedPacket.jsx` over the map: the red packet of the day (`GIFTS`, `giftOn` in `rules.js`, `progress.gift` = { day, n }), on top of the daily limit. Missed days lose nothing.
- The map's buttons down the left are pictures only (the parent asked); their words are inside and in the `aria-label`.
- `House.jsx` + `src/art/house.js`: his house (all he has earned, wardrobe, pet, bed) and `Rest`: he sleeps, dreams of up to four
  characters he missed and wakes with full hearts, back in the fight he lost. With no hearts left he sleeps before any fight (`goFight` in `App.jsx`);
  it gives no Jin or dots, and never blocks School or the chest.
- `Room.jsx` + `room.js` + `src/art/furniture.js`: the living room next door, filled with furniture he buys (no belt locks, no gain in fights). Eight places, two pieces each:
  `unlocked.room` = what he owns ("sofa:red"), `progress.room` = spot -> the piece that is out. Tapping one says its name. 缸 and 毯 are not in the MOE lists: names only.
- `src/players.js` + `Players.jsx`: up to four players under one Family Code. The first player's save stays at the code itself; the others are at `<code>-<id>`, too long to type.
  Names are in the first player's `progress.players` = id -> { name, gone }: a removed player is only hidden. In `App.jsx` `player` is whose game is open, `openPlayer` switches, `saverOf(id)`
  reaches the others. With two or more, "Who's playing?" (`choosing`) opens first. `progress.hero` = { girl, hairstyle, eyes, eyeShape, brows, marks, skin, glasses, frame, clip } (`PLAIN` in `players.js`), free to change in the house ("My look"); hair colours stay in the shop.
  `STYLES`, `EYES`, `SKINS`, `EYE_SHAPES`, `MARKS`, `CLIPS`… in `chars.js`. Shop slots "shoes" (`SHOES`) and "tie" (`TIES`, how the belt is tied; its colour is only earned). Clothes and Costumes are two tabs of the one slot "outfit".
  `GARB` = clothes that are more than a colour (tail, mask, long dress: `hidesFeet`). `hero()` puts the shoes where `SHOE` stands, so a new pose must use `SHOE`, not `boot`. Everything is open to boys and girls.
  Wardrobe hangers: `progress.looks` = 0-2 -> { hero, equipped } (`keepLook`, `wearLook`: only what he owns). Samples: `design/v45/`. The dashboard says he or she by `hero.girl` (`wordsFor`): write new texts there that way.
- `Prize` in `Chest.jsx` + `src/art/prize.js`: all twelve seals open the golden cloud. `progress.cloud`: true = he rides it in adventures, false = he walks (switch on the seals page),
  not there = not opened. Looks only: in `world.js` he is drawn `LIFT` higher and what he bumps into stays the same.
- `src/art/time.js`: day, sunset (6-7pm) and night (7pm-6am) by the device's clock. `atTime` recolours scenery only; the hero, foes, coins and buttons are
  drawn on top and stay bright. Nothing extra can be earned at night, on purpose.
- `src/game/sound.js` (when) + `tunes.js` (what): all sounds and music, synthesised with Web Audio, no audio files.
  `play(name)`, `music(tune)` per screen (`MUSIC` in `App.jsx`; school and My words are quiet), `hush()` turns music down for the
  voice and off for listening questions, `fanfare()`. Nothing sounds before the first tap (`wake`). Settings are per device
  (`zi-bao-sound`), not in progress. `design/v10/check.cjs` measures pitch and loudness.
- `src/game/paths.js` — the stage of each place: ledges, gaps (water, cloud), foe spots, moving clouds, mushrooms and gusts that throw him up (`up`), wind that carries him over a gap (`lift`). Four per kind of place, mirrored for P2; `nextPath` gives another each visit.
  Foes and the chest must stand on something that keeps still. Falling in costs a heart (`onFall`; not twice within 2.5 seconds) and puts him back on the last safe spot, so a stage must never throw him in by itself. Looks: `src/art/stages.js`
  (`tinted` skies, `ledgeLook`). `FindIt` always uses the first path of Home.
- `src/game/aims.js` — chase, rescue (cage), race (the fox, three times), big; a new one each play, but quests and first adventures always chase.
  When no foe is on the screen an arrow shows the way (`onWay`), as he got stuck without it; it never points at the treasure chest.
  `foesIn` in `world.js` casts them; `WAYS` there says which monsters hop, float or hide.
- `src/game/moves.js` — what a tap in an adventure means (walk, jump, climb, chase)
  and how he gets there, ledge by ledge. `moves.test.js` walks every stage to every foe and back: run it after changing a path or the jump. Keys: arrows or WASD, Enter attacks, Space attacks when something is in reach and else jumps; 1-3 answer questions; Escape leaves a fight for the map.
- `src/art/lairs.js`: where each demon from 西游记 fights (`LAIRS`); the Demon King and Nian keep the Dark City (`cityScene`).
- The admin player (`progress.admin`, `setAdmin` in `rules.js`): one player, set in the parents' Settings after a hard sum, to check the game. `owns`, `ownsPiece`, `areaState` and `sceneOpen` say yes to everything,
  and nothing of it is saved, so turning it off leaves what was earned. The Dark City opens `AnyDemon.jsx` instead: any demon on any day (`tryOut` in `boss.js`), and those fights are not saved either. New kinds of prizes must ask `progress.admin` too.
- `src/game/rules.js` — belts, shop prices and belt locks, the 2,000 Jin daily limit (`DAILY_CHI`)
  (boss is on top), pausing new characters above 16 waiting reviews, tricky
  characters, and `loadSave`, which upgrades old saves. Item ids are in saved
  progress, so never rename them. Belts are never taken away. Weapons are looks
  only (stronger hits would mean less practice); armour gives one extra heart.
- `src/game/boss.js` — the two-week fight ("boss" in code only; to him 妖怪 is a demon and 妖王 the Demon King): visits (every 14 days from `FIRST`, Friday to
  Sunday), a lantern per class day (5 give a heart), 16 characters, damage kept between tries in `progress.boss`. `DEMONS` take turns: the Demon King (three rounds),
  then five from 西游记 (Nian takes the New Year weekend), each with one kind of question (`mode`; `web` and `look` are theirs alone) and art in `src/art/demons.js` that shows how far it is worn down.
  Beaten, they go back into the book. He names only the Demon King (`NameIt.jsx`, which also names the pet, `progress.king` = word ids, `nameOf`). `alike.js`: look-alikes for the White Bone Demon.
  `bossHistory` holds one medal per win date; treasures (`TREASURES` in `rules.js`) are owned by medal count, never bought.
  Listening questions need the "No sound?" way out for a muted iPad.
- `src/game/rest.js` — one set of hearts for the whole game: `progress.hurt` = { day, lost, words }. Fights start with what is left and save each heart lost; the Dark City
  adds `EXTRA` and lanterns. After a wrong answer to a foe that hits back (`onStruck` of `useQuestion`) he can block (`Guard` in `Question.jsx`): read, a ring closes, a tap while it is gold saves the heart, once for each foe; the character still counts as missed. 挡 is not in the MOE lists: a label only.
  Sleep or a new day fills them. School never costs hearts.
- `Shop.jsx`, `BeltUp.jsx`, `Belts.jsx` — shop, belt ceremony, how belts are earned (tap the belt on the map).
- `Parents.jsx` (parent dashboard, "For parents") — four tabs: This week, Spelling (`SpellingSetup.jsx`), Lessons, Settings. The summary and the "How you can help" tips (three at most) come from `parentnotes.js`. The Family Code is hidden until Show.
- `src/art/` — all art as SVG strings: `kit.js` (drawing helpers), `chars.js`
  (characters and hero poses), `scenes.js` (scenery). The hero has no hair tie
  and starts with no weapon or armour. Approved mockups: `design/v4/` to `design/v6/`, `design/v9/`.
- The boy who plays does wushu (staff and sabre), so fights use real stances: 马步 while he thinks, 弓步 for a right answer, 抱拳 when he wins (`STANCES`, `saluting` in `chars.js`; not in `HERO_POSES`, adventures keep the old poses).
  Never mirror the salute: the right hand is the fist. 拳 is not in the MOE lists: a name only.
- `src/art/strikes.js` (`MOVES`: a move for every weapon and for empty hands, `attack`, `block`) + `Clash` in `Question.jsx`, which plays them in every fight: what flies across to the demon, the knock back, the smoke on the last hit, and the block after a miss (not for a cage or a naughty word: `calm`).
  0.9 seconds, or the next question would cut it off. A new weapon needs its move there (`npm test` checks). `landsAt` times the hit sound. Samples: `design/v40/` to `design/v42/`. `flip` = a somersault, `twirl` = a turn on the spot, `rope` = the rope dart, drawn from his hand (`handAt`).
  镖 (rope dart) is not in the MOE lists: a name only.
  `PAIRS` in `chars.js` (double swords and sabres) hold one in each hand, so their keys have six numbers. Weapon colours are the shop slot "colour" (`COLOURS`; `DYES` says what changes on each weapon; prize weapons have none on purpose). In the shop a weapon or colour he taps plays its move on `woodenDummy` (`show` in `Shop.jsx`); any tap skips it. Show a weapon with `weaponArt`, not `WEAPONS`.
  The wushu suit (outfits "wushu…") has no scarf. 剑 is not in the MOE lists: a name only.
- `src/game/warmup.js` (rules, five stances) + `Warmup.jsx`: the wushu warm-up (热身) before the first class of the day: pick the stance Teacher calls, then do it while he counts to five, three times. No Jin, no dots.
  `progress.warmed` = day done or skipped; `progress.noWarmup` = turned off in the parents' Settings. 仆, 虚 and 歇 are not in the MOE lists: names only.
- `src/words.js` — `WORDS`: all **364 P1 and 382 P2 characters, 19 lessons each**, matching
  the official MOE 2024 PDF. P2 units are named "P2 Lesson N". The PDF has no pinyin or meanings; those and the
  examples are ours. Never change an existing `id`: saved progress uses it.
  `sayOf` puts characters with two readings inside a word, so the voice reads them right.
- `progress.newFrom` ("P1" or "P2", set in the parent dashboard) picks where new characters
  come from first; reviews ignore it. P1 questions never use P2 characters as wrong answers.
- `src/write.js` — the MOE writing list (识写字): 167 P1 and 183 P2 characters. Many P2 writing characters
  are P1 reading ones, so use `writeLevel`, not `isP2`. `Write.jsx` = watch, trace, write from memory
  (`hanzi-writer` checks the strokes). `progress.written` = day each was last written; it does not affect belts.
  `public/strokes/` holds the stroke data under the Arphic licence: keep `ARPHICPL.TXT` and the `notice` key there.
- `src/game/spelling.js` (rules) + `Spelling.jsx` (his list, hear and write, his own handwriting at the end) + `SpellingSetup.jsx` (dashboard): spelling practice (听写) for the words a parent types.
  `progress.spelling` = { from, day, words }; the pencil button is on the map until the test day is over. Ready = written from memory on two days (`progress.spelt`). Help brings a word back once at the end.
  `src/lists.js`: the school's lists, typed from photos the parent sends (words, pinyin and test day only; the parent checks them). `spellingOn` gives the parent's own test first, then the next school list, so always use it, not `progress.spelling`.
  School lists are the first player's only: other players' saves carry `sibling: true`, set when they are opened.
  10 Jin a character once a day, within the daily limit; no hearts, no dots. While he writes, the screen must never show the answer. The pinyin comes from `pinyin-pro` (dashboard only) and the parent checks it.
  `public/strokes/more/`: 3,406 common characters outside the writing list, 64 files by code point, same licence.
- `src/game/naughty.js` (rules) + `Naughty.jsx` + `src/art/imps.js`: naughty words (捣蛋字), the tricky words as ink creatures, opened from My words. He catches up to five: meaning, sound, trace, into the jar.
  10 Jin each, on top of the daily limit (the parent asked); no hearts; answers count for dots like in a fight. Three days later the word asks if he still knows it: right = a star and its old misses are
  cleared (so it leaves the tricky list), wrong = it gets away again. `progress.jar` = word id -> { on, due | star | out }. 捣 is not in the MOE lists: name only.
- `src/parts.js` (data) + `src/game/workshop.js` (rules) + `Workshop.jsx` + `src/art/workshop.js`: the workshop (拼字), opened from My words. Four characters built from five stones, then one made by changing a part.
  `SPLITS`: 448 characters in two parts, with the strokes the first part has, read by hand: `npm test` checks a part has the same strokes everywhere. `FAMILIES`: 18 shared parts, only characters where the meaning shows.
  Stones that look alike are never offered together (`ALIKE`). 30 Jin for the first round a day (`progress.pinDay`), on top of the daily limit; no hearts; right with no wrong stone counts for a dot, else as a miss in a fight.
  `progress.built` = word id -> day first built. `public/strokes/parts.json` holds the strokes outside the writing list (same licence): a new split needs its strokes there. "Next" waits half a second, or the touch that placed the last stone presses it.
- `src/game/aloud.js` (rules) + `Aloud.jsx` + `recorder.js`: 读一读 (Say it aloud), opened from My words. Five sentences a day; he records himself, hears the game's voice and his own, and says himself if they match. Nobody marks him.
  The recording is only ever in the page's memory: never save or send it. No microphone, or not allowed: he still reads and listens. 30 Jin once a day (`progress.aloudDay`), on top of the daily limit; no hearts, no dots.
  `src/sayings.js`: the pinyin of the examples in `words.js`, checked by eye: after changing an example, change it there too (`npm test` checks the count). At most one character he has not met, and that one shows its pinyin.
- `src/game/gates.js` (rules) + `Gates.jsx` + `src/art/gates.js`: 过关, the P1 check-up, opened from My words. 19 gates, one a P1 lesson, one a day, each asking every character of it he has met; whole lessons come first.
  `progress.gates` = lesson -> { day, asked, miss }: 50 Jin a gate, on top of the daily limit. A miss takes no dot or heart but is due in class tomorrow (`gateWord` in `rules.js`), and is "shaky" on the parent page until his next right answer.
  After the last one a certificate to print (`Certificate`, also from the parent page). The admin player tries any gate and nothing is saved.
- `src/game/weather.js` (which day) + `Sky.jsx`: rain, leaves or petals in adventures, by place and day, clear about half the time. Looks only: drawn by CSS over the world, never in his way; `rain` in `world.js` greys the background behind him.
- `src/game/goals.js` (rules) + `Today.jsx`: three things a day (今天三件事): a finished class, a won adventure and one that changes (`CAN`: only what he can do today). 100 Jin for all three, on top of the daily limit.
  `progress.goals` = { day, third, done, open }. Call `reach` (`App.jsx`) on the progress from before the thing is saved, or the third one can change under him. `joinGoals` keeps two devices from being paid twice.
- Mastering a character pays 20 Jin once (`GOLD_JIN`, in `rightAnswer`), on top of the limit: `progress.gold` = word id -> 1 paid, 0 mastered before this came. `onAnswer` gives back "gold" then, so the question waits while `Mastered` (over any screen) is up.
  A demon with three hearts pays 40 (`FIGHT_JIN`), within the limit.
- `src/game/guide.js` (texts, `waysOf`, `nowOf`) + `Guide.jsx` + `pics.js`: how to play, behind the ? on the map. When something in the game changes or a new way to earn comes, change it here too. Go buttons lead to `go` in `App.jsx`.
- Phones: `Stage` shrinks to fit, so sideways is the only shape that works. `Turn` in `ui.jsx` covers the game while a phone (shorter side under 600) is upright, without unmounting it; `FullScreen` (phones only, not iPhone) hides the browser's bars;
  `public/manifest.webmanifest` + icons make it open like an app from the home screen. Pinch zoom is on up to 3x, but off in adventures (`useNoZoom`), which also undoes a zoom he came in with. Still backgrounds use `wideSky`, not `farLayer`: it is wide enough for phones.
- `Landing.jsx`: what the game is, for friends and family the parent sends the link to. Shown on a device with no Family Code, and from Settings on the parent page. Its pictures are `public/landing/`, taken from the real game: take them again when those screens change.
  A new family then gets a code and picks P1 or P2 (`FamilyCode` with `isNew`), makes a hero (`newlook`), sees the first story, and "Start here!" points to School until the first character is learned.
- `Loading.jsx`: `Opening` when the game opens or another player's does (a brush writes 文武小侠 and stamps the seal, `src/art/opening.js`; `opened` in `App.jsx` holds the game until it is done), and `Loading`, with his own hero, before adventures.
  The app icon is the seal (`sealIcon`; `icon-mask-512.png` is smaller inside, for Android's circles). 准 and 备 are not in the MOE lists: a label only.
- `Door.jsx` (Family Code, parents' check; must also fit an upright phone);
  `MiniGames.jsx` (the four games in class, one at random; Fill the gap shows the English because other characters can fit the Chinese).
  `progress.hints` = first-adventure hints he has done (`HINTS` in `Adventure.jsx`).
  Which monsters live where: `FOES` and `P2_FOES` in `world.js`.
- `Sentences.jsx` + `src/sentences.js`: 排句子 (put the words in order), in every class after the random game (he likes it best) and for villagers. The sentences are the examples in `words.js`, cut by hand,
  with every right order listed: after changing an example, change it there too (`npm test` checks). Rules: `sentenceRound`, `checkOrder` in `quiz.js`.
- `src/tales.js` (six short books, first choice in `asks` is the right one) + `src/game/books.js` (rules) + `Books.jsx` + `src/art/tales.js` (four pictures a book, covers, shelf): Story corner (故事角), on his living room wall.
  A book opens when he knows all but 3 of its characters (`toLearn`). Pinyin is hidden except over characters he has not learned; tapping one shows and says it. Every character must be in the MOE lists,
  P1 books only P1 (`npm test` checks). `progress.books` = book id -> day first finished: 50 Jin once, on top of the daily limit. No hearts, no dots. The question screen shows no page picture: it gave answers away.
  A new book needs its pictures in `PAGES` and a cover. The hero's "sit" pose is for the books only, so it is not in `HERO_POSES`.
- `src/dates.js` — local-time day helpers. Don't use `toISOString()` for days: it
  is UTC, and in Singapore it broke streaks and made reviews a day early.
- `npm test` runs the date, question and map tests.

## Storage architecture (important — don't casually "simplify" this)

`HAS_CLAUDE_STORAGE` detects whether `window.storage` exists (true only inside
a Claude.ai artifact preview). Based on that:

1. **Inside Claude.ai artifact preview**: uses `window.storage` directly.
   `localStorage` is explicitly NOT allowed in that sandbox — don't add it as
   a "simpler" fallback for that context, it will silently fail.
2. **Deployed (Vercel)**: calls `/api/progress` (Vercel Blob), gated behind a
   "Family Code" the user enters once per device to link them. `src/save.js` writes the
   device copy first (`zi-bao-save-<code>`), sends saves one at a time with the version
   they were based on, and combines both copies when another device saved in between
   (`combine`, against the last shared copy). A new progress field that both devices can
   change may need its own rule there. A reset sets `resetAt`, which beats older copies;
   the device keeps the copy from before it (`zi-bao-before-reset-<code>`) for the undo in the dashboard. Where that is gone, `putback.js` rebuilds progress from what a parent remembers.
3. **Function unreachable** (e.g. plain `vite dev` without `vercel dev`, or a
   network hiccup): falls back to plain `localStorage`, which is fine outside
   the Claude sandbox.

The app is now several files, so it no longer pastes into a Claude.ai preview as
one file, but keep all three tiers if restructuring storage again.

We iterated through Supabase → Netlify Blobs → Vercel Blob for the backend.
Vercel Blob was chosen over "Vercel KV" because Vercel KV was discontinued as
a first-party product (moved to Marketplace-only, e.g. Upstash, which needs a
separate account) — Blob is the current first-party, zero-account option.

## Things already fixed once — don't reintroduce

- **Pinyin spacing**: `.zh ruby` is a flex column in `game.css` on purpose: Safari
  and Chrome leave different room above a normal ruby.
- **Web Speech API quirks**: `speak()` caches the voice list (`onvoiceschanged`),
  avoids calling `speechSynthesis.cancel()` immediately before `speak()`
  (silently drops the utterance on some browsers), and primes the speech
  engine on first tap (`primeSpeechEngine()`) because iPad Safari commonly
  eats the very first `speak()` call on a page otherwise.
- **Hero avatar SVG draw order**: weapons must render *last* in the SVG
  (after the head), or they get visually clipped behind his head depending on
  rotation angle. Learned this the hard way — render and visually inspect
  (`cairosvg` + the `view` tool) before trusting any new SVG coordinates,
  rather than guessing coordinates blind.
- **ESM vs CJS in serverless functions**: `package.json` has `"type": "module"`
  project-wide (for Vite config), so `api/progress.js` must use `export default`,
  not `exports.handler =` — the CJS form silently no-ops here. It must also be
  `export default { fetch }`: a plain default function gets Node's `(req, res)` and crashes,
  which the app hid by saving on the device only.

## Where things stand

- Deployed to GitHub, Vercel project set up, Blob storage connected (a private store) as of the
  last session — but not yet confirmed working end-to-end on a real device
  (sandboxed testing can only confirm code correctness, not live
  cross-device sync — that needs a real test on the person's tablet + phone).

## Likely next steps (not committed to, just the natural backlog)

- Confirm real end-to-end sync between the tablet and a parent's phone
- More game-mode variety beyond the class games
