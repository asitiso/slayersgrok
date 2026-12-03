
## 화룡전 UI reference study (v4, 2026-10-14)
Sources I inspected (the screenshots were downloaded for layout study only; none of their art, icons, logos or text assets are used in the game):
- BlueStacks 초보자 가이드: https://www.bluestacks.com/ko/blog/game-guides/breaking-bad-the-legend-of/bbtl-beginners-guide-ko.html (8 in-game screenshots: battle HUD, gear compare popup, 경지 training, 동료/편성, faction wheel, menu popup)
- BlueStacks 꿀팁 Top3: https://www.bluestacks.com/ko/blog/game-guides/breaking-bad-the-legend-of/bbtl-tips-tricks-ko.html (화룡구 filter / auto-roll)
- 컨슈머타임스 리뷰: https://www.cstimes.com/news/articleView.html?idxno=678880 (5-member party, stage structure, difficulty tiers 일반→종말)
- LDCloud 방치 가이드: https://www.ldcloud.net/ko/blog/yulgang-fire-dragon-tale-afk-guide (영지 / 문파 / 던전 loop)

### What the screenshots show (verified) → what we built
| 화룡전 (observed) | Our version |
|---|---|
| Quarter-view grass and stone field fills the whole screen; the party fights packs around it | Top-down `bg_field.jpg` tiled and mirrored, camera follow, swarms surround the party |
| Top-left: square portrait, green "Lv.39", ⚔ power, cyan EXP bar | `.prof` square portrait, green Lv, ⚔ power, cyan bar |
| Top-right: dark rectangular currency pills (gold, gem) and a ▼ dropdown | `.cur` pills plus ▼ that opens the 메뉴 grid popup |
| Top-center: "[일반] 10-10", green progress bar from a start node to a purple boss-face node, then a ⏱ timer bar with "22.24초" | `.stagebar`: same structure, boss node uses our boss art, boss timer in seconds |
| Round red lightning boss-challenge button under the stage bar | `.bossbtn` (ϟ), pulses during the fight, plus an 자동 toggle |
| Left column: event/package icons, plain art with outlined labels and red dots | `#sideL` (패키지, 일일 상점, 지도) |
| Right column: 2-column icon grid (성장, ▦ menu, 스케줄, 임무, 이벤트, 돌파…); lower right: 문파, 비무대회, 도전 | `#sideR` 2-column grid (성장, 메뉴, 장비, 임무, 배속, 소환) and `#sideR2` (협회, 투기장, 도전) |
| Left lower: party portrait column with HP bars; leader cut-in banner | `#partycol` (leader gold border); tap opens 편성 |
| Center: 방치보상 pot icon above the quest strip | `#idleBtn` 방치보상 (hourly rate popup) |
| Quest strip: round orb reward icon + "[지령 119] … (4/5)" on a dark fading bar | `.mission` with `.morb` icon and "[지령 N] … (v/goal)" |
| Skill row: round icons with dark rings, center one larger, "All Auto" at the right end | `.skills`: round icons, Dragon Slave larger in the center, All Auto toggle |
| Bottom nav: square art tiles 단련·편성·소환·상점·영지, big dragon orb (화룡구) bottom-right with count pill | `.nav` with the same five tiles; big 마정구 orb with count, tap = roll |
| Popups: dark slate rounded panel, inner light border, centered white title, big red ✕ | `#sheet` / `#menuPop` slate panel, centered title, red ✕ |
| Gear popup: 10-slot grid with rarity-colored frames + "Lv.x"; 착용 중 (beige brush header) vs NEW (red brush header); cyan power-diff box; stat rows; red 판매 / green 장착 pills | `.eqgrid` (8 slots), `.cmpc` brush headers, `.pdiff`, `.srow2`, `.pill.red/.green` |
| 경지 training: starry backdrop with the meditating hero, wooden tier plaque, milestone bar, brown panel of medallion stat cards with a green 최대 강화 button and coin cost | `.trainhero`, `.plaque` (삼류→화경 마도사 tiers), `.tprog`, `.tcards` medallion cards, green 강화 pills |
| Menu popup: 4-column icon grid with labels and red dots | `.mgrid` (12 entries) |
| Typography: bold rounded Korean sans with black outline; palette charcoal slate + white text + green/red action pills + gold accents | `text-shadow` outline, slate CSS variables, pill gradients |

Uncertain (not visible in the sources): exact pixel sizes, animation timings, and chat bar behavior. A chat bar was left out.

## v5 fidelity pass (2026-10-14)
More reference facts (BlueStacks guides, the LDCloud guide and the BlueStacks app page; text only, no new screenshots):
- Up to 4 companions plus the hero. Factions are 사파/정파/중립/신지; a faction effect needs 3 of the same faction (ours uses 2 because we only have 4 companions). Factions also counter each other in a cycle; this is only shown in the wheel image, not implemented.
- Summon has a mileage system: every pull adds mileage, which buys a pick-your-companion summon or a guaranteed summon.
- 팔대기보 relic content → our 기보 · 클레어 바이블 (8 copies, restored and upgraded with fragments from the 고대 유적 dungeon).
- 도전 has daily dungeons (경험치/골드/강화석) and 탐험 minigames (야밤의 밀회) → our 도전 screen has 3 daily dungeons (2 entries each, instant clear) and a 탐험 placeholder.
- Mailbox (우편함), coupons and account settings: [설정] > [계정 정보].
- A chat bar sits above the bottom nav (seen in the v1 screenshot).

| 화룡전 | Ours |
|---|---|
| Painted free-floating menu icons with outlined labels | `assets/ic_*.png` (12 painted icons cut to transparent PNGs) used in the HUD columns, nav and 메뉴 grid |
| 소환: banner art, 1회/10회 buttons, mileage | `summon` screen: banner, probabilities, mileage bar, pick-your-companion at 100, blue 1회 / red 10회 pills; result = grade-glow cards that flip in |
| 동료 detail / level-up | `compDetail()` modal: grade/faction frame, stars, level, attack multiplier before→after, green 레벨 업 (gold) |
| 팔대기보 | `relic` screen |
| 도전 dungeons / 탐험 | `dungeon` screen + sweep result popup |
| 방치보상 pot → claim popup | `#idleBtn` popup: accumulated-time bar (8h cap), reward tiles, 받기 (gives 50% of the offline rate, separate from the reopen reward) |
| 우편함 | `mail` screen with 받기 / 모두 받기 |
| 설정 | `settings`: sound/effects toggles, speed, account, coupon, reset |
| Chat bar | `.chat` ticker above the nav (fake messages; tap shows "not supported" toast) |
| Bright grass field in early stages | `bg_field2.jpg` is the default; the dark ruins field is used from chapter 3 and in boss fights |

## v6
- Each stage gets a bright quarter-view field (`D.FIELDS`). Chapter 1: meadow, town, autumn. Chapter 2: beach, desert, autumn. Chapter 3: snow, town, desert. On a stage change the field crossfades over about 0.2s (r755; was ~0.8s) and a stage-name banner appears. Bosses keep the stage's field with a red edge vignette; the dark ruins field is no longer used by default.
- All remaining square-tile icons are replaced with painted icons (`ic_equip`, `ic_relic`, `ic_speed`, `ic_chest`, `ic_explore`, `ic_orb`, `ic_settings`, `ic_chat`). Old `.btn` buttons are restyled as 화룡전-style pills (green, blue, red).
- 탐험 (expeditions): pick a companion and send it on a 30m / 2h / 8h trip. A progress bar shows while it's away, then 받기 gives gold, gems and Bible fragments. Sent companions still fight.
- Faction counters: the HUD shows a 상성 우세/보통/열세 tag next to 자동, and the 편성 screen shows the counter cycle.

## v7 SD sprites
- New cel-shaded SD sprites (`assets/sd_*.png`, also copied over `hero_lina`/`ally_*`/`mon_*`/`boss_*`, originals in `assets/old/`). Cut with rembg, then split into one figure per character by connected parts and nearest grid position. Stray bits were removed and edges eroded. The white wolf and Amelia's white dress also used a white flood-fill mask. Checked on dark and green backgrounds.
- Enemies by field: meadow = goblin/slime/mushroom, town = bandit/skeleton, autumn = mushroom/goblin, beach = slime/bandit, desert = scorpion/skeleton, snow = ice wolf/fire imp.
- Bosses (`BOSSPLAN`): chapter 1 = bandit chief (mid) / red ogre (end); chapter 2 = red ogre / dark sorcerer; chapter 3 = demon general / golden dragon.
- Factions: goblin, skeleton, imp, sorcerer, demon, dragon = 혼돈. Bandit = 인간. Slime, mushroom, wolf, scorpion, ogre = 야생 (no counter). Lina is now 무소속 (no penalty) unless a party faction effect gives her one.
- Movement per enemy type: slime squishes and hops, wolf and scorpion use a fast four-legged gait, goblin and mushroom hop, ogre and demon stomp, sorcerer, imp and dragon hover. Goblin and bandit are mirrored because they face right natively. Per-type size: slime 0.78, scorpion 0.88, wolf and mushroom 0.9, imp 0.92. Bosses are 132 px vs 104 px for regular units.

## Generated (fake) data list — r358 audit
Data shown to the player that is generated by code, not from real players or a server (waiting on the user's generated-data decision; do not add or change entries):
- **Boss rush 주간 순위** (보스 러시 주간 랭킹 popup and the "주간 N위" on the result screen). Fake names from `BR.names`, scores from a seeded rng `ai(w)`, and `rank()` mixes in the player's real best score (game.js ~691-707).
- **World boss 오늘의 랭킹 / "오늘 N위"**: `C.wbRank`, seeded fake names (`NM`) (core.js ~102).
- **비무대회 랭킹 TOP 10**: `C.arenaTop`, from `NAMES` (core.js ~56).
- **Chat messages**: `D.CHAT` (see the note above).
- **비무대회 대전 상대 names** (r388 note): `C.arenaRefresh` picks each of the 3 opponents with `pick(NAMES)` independently (core.js ~154), so two cards can show the same fake name (seen in r387: "금색마왕팬" twice). Left as is, waiting on the user's ranking/generated-data decision.

## r653 bottom-tab hubs
단련 and 편성 each opened a single screen, so other growth and party screens were a detour through the 메뉴 grid. Now a compact sub-tab row (`#hub653`) docks above the bottom nav whenever a screen of that tab's group is open:
- 단련: 수련 (sheet) · 강화 · 특성 · 기보 · 가방
- 편성: 편성 · 인연 · 승급 · 펫 · 코스튬
- 영지: 영지 · 마을 · 낚시
소환 and 상점 stay single screens. 장비 stays on the orb (no row on the gear sheet, so the compare layout keeps its space). Content (도전, 탑, 투기장, 협회, 탐험, 월드보스, 도감, 업적, 패스, 랭킹, 친구, 우편, 출석, 설정) stays in the 메뉴 grid, which is unchanged and still lists everything.
Locked entries stay visible, grey, with the same stage pill, and tapping them gives the same 개방 toast (G.isOpen / menuGo). The lit bottom tab stays lit on its sub-screens; re-tapping it or ‹ returns to battle. A tab's red dot also lights when one of its unlocked sub-screens has one.

## r655 동료 승급 일괄 승급
Mine (마정 광산 / 마정 농장) harvest was checked first and already matches the vault path: list 수확, map bubble, 전체 수확 (includes orbs), strip 수확 가능, nav dot, one payout, remainder kept (no change).
승급 needed one tap per star per companion. A green 일괄 승급 (N명) pill under the companion list now runs the same `C.starUp` for every owned companion until its shards run out or it hits ★max, then shows a result popup (이름 ★a → ★b). Star-up only spends that companion's own shards, so nothing is chosen for the player. 각성 (costs gold) stays manual. Costs, STARMAX, shard values and saves are unchanged.

## r656 펫 모두 부화
Pet eggs pile up (1 per 5 무한의 탑 floors), but 알 부화 opened one egg per tap with a popup each time. With 2+ eggs a green 모두 부화 (알 N개) pill now sits under the 펫 부화 card. It runs the same `C.petHatch` once per egg and shows one result popup (each pet ×count, NEW or Lv.a → Lv.b, and how many duplicates were already at max level). It stops at 0 eggs, so it never spends gems; the 300-gem hatch stays a manual tap. Rates, PMAX, level-up costs, the tower egg drop and saves are unchanged.

## r657 7일 이벤트 모두 받기
The 신규 7일 성장 이벤트 popup needed one 받기 tap per finished task, a day-tab switch for each day and a reward popup every time, so coming back after a few days meant many taps. With 2+ rewards ready a green 모두 받기 (N개) pill now sits under 전체 완료 보상. It runs the same `G.nbClaim` for every finished task on every opened day (plus `G.nbFin` once all 21 are claimed) and shows one combined reward popup. Rewards are fixed per task (보석 / 소환권 / 강화석), nothing is spent and nothing is chosen. Locked days stay locked, unfinished tasks stay unclaimed. Tasks, rewards, day unlocks and saves are unchanged.

## r658 별 보상 모두 받기
Each chapter has 3 star chests (★7 / ★14 / ★21), and each one needed its own tap: one chest at a time on the world-map pins, or one chapter popup at a time. After a few chapters the earned chests piled up. With 2+ chests ready on unlocked chapters, a green 별 보상 모두 받기 (N개) pill now sits above the bottom bar of the 지도 screen, in both the chapter view and the world map. It runs the same `G.starClaim` for every ready chest and shows one combined reward popup naming the chapters. Chest rewards are fixed per chest, nothing is spent and nothing is chosen. Chests below their ★ threshold and chests on locked chapters stay as they are. Single chest taps still work and update the count. Thresholds, rewards, star rules and saves are unchanged.

## r659 특성 red dot
특성 points are earned for free (1 per 3 new stages) and only spent on 특성 tiers, but nothing showed when a tier could be learned. Every other growth screen (수련, 강화, 승급, 펫, 도감) had a 화룡전-style red dot, so unspent points sat unnoticed. 특성 now has a ready dot whenever at least one path's next tier costs no more than the points on hand (the same `C.talPts` / `C.TALC` check as the 습득 button). It shows on the 메뉴 grid's 특성 entry (and the ▦ 메뉴 button), on the 특성 sub-tab in the 단련 hub row, and on the 단련 bottom tab. It clears once no tier is affordable or every tier is learned. Display only: talent costs, point earning, effects, unlocks and saves are unchanged.

## r660 기보 red dot
기보 (클레어 바이블) was the only 단련 growth screen with no ready dot, so 고대 유적 fragments could sit unspent. Each 복원/강화 costs both fragments and gold, so the dot only lights when some copy's next level is fully affordable right now: fragments ≥ its fragment cost and gold ≥ its gold cost (the same test as the screen's 강화 pill and `C.relicUp`). It shows on the 메뉴 grid's 기보 entry (and the ▦ 메뉴 button), the 기보 sub-tab in the 단련 hub row and the 단련 bottom tab, and stays off while 기보 is locked. There is no batch upgrade: each 강화 is still a manual tap, so the player still chooses where the gold goes. Display only: relic costs, effects, fragment drops, unlocks and saves are unchanged.

## r661 지도 최고 스테이지로
After moving back to an earlier stage (to farm, or by tapping an older node), there was no quick way back to the furthest unlocked stage: 지도 opens on the current (older) chapter, so it took 월드맵 → the right chapter → its last node → stage panel → 이동. Now, whenever the current stage is below the highest unlocked one, the 지도 screen shows a 최고 N-M button: in the chapter view it is the last button in the bottom bar (next to 월드맵 / ★ / 일일 던전), and on the world map it is a green pill at the bottom. One tap runs the same `C.selectStage` + "이동" toast + close as tapping that node. It is hidden when you are already on the highest stage. Travel only: stage unlocks, maxSi, rewards, star rules and saves are unchanged.

## r662 임무 바로가기 for every in-progress task
In 화룡전 every unfinished quest row has a shortcut. Ours had 바로가기 only on 마력 수련, 투기장, 협회 기부 and 영지 수확. 몬스터 처치, 주문 시전, 보스 처치 and 장비 뽑기 (daily and weekly) only said 진행 중, so you had to close the sheet and find the right control yourself. Those rows now show the same green 바로가기. It closes the 임무 sheet back to the battle field, shows a hint toast, and briefly highlights where the task is done: the 보스 도전 button, the skill row, or the 마정구 orb (몬스터 처치 just returns to the field). It is navigation only: it never starts a boss fight, casts a spell or rolls an orb. Ready rows still show 받기 and claimed rows are unchanged. Mission goals, progress, rewards, claims and saves are unchanged.

## r663 강화석 획득처 from the 강화 screen
In 화룡전 you can tap a material on the upgrade screen to see where it drops and jump there. Ours had a 획득처 popup with ▶ shortcuts (전투, 방치 보상, 우정 상점, 도전 던전) for 강화석, but you could only reach it through 가방. The 강화 · 육성 screen's 강화석 bar only listed the drops as plain text. Now that bar (장비 강화, 동료 육성 and 스킬 편성 tabs) has a green 획득처 ▶ chip, and tapping the bar opens the same 강화석 popup (`G.itemInfo('it2_stone')`) with the owned count. The shortcuts use the same `menuGo` stage locks, so a locked 도전 던전 still only shows its 개방 toast. Navigation only: enhance and skill costs, success rates, stone drops, rewards, unlocks and saves are unchanged.

## r664 기보 조각 → 고대 유적 from the 기보 screen
In 화룡전 a growth screen's material line leads straight to where it drops. Our 기보 · 클레어 바이블 screen only said "조각 획득: 도전 → 고대 유적 발굴" as plain text, so getting more fragments took ‹ back → 메뉴 → 도전 → the 고대 유적 card. That line is now a tappable row with a green 고대 유적 ▶ chip. It opens the 일일 던전 screen with the 고대 유적 card already selected (`G.dunK='frag'` + the same `menuGo('dungeon')`, so the 도전 던전 stage lock and its 개방 toast still apply). Navigation only: it never enters or sweeps. Relic costs, fragment drops, dungeon entries and rewards, unlocks and saves are unchanged.

## r665 펫 알 → 무한의 탑 from the 펫 screen
In 화룡전 a growth screen's material line leads to where it drops. Pet eggs only come from 무한의 탑 (1 per 5 floors), but the 펫 screen's 펫 부화 card only said "무한의 탑 5층마다 알 1개" as plain text, so getting more eggs took ‹ back → 메뉴 → 무한의 탑. A small row with a green 무한의 탑 ▶ chip now sits under that line; tapping it (or the egg line) opens 무한의 탑 through the same `menuGo('tower')` stage lock, so a locked tower still only shows its 개방 toast. Navigation only: it never starts a floor. Egg drops, hatch costs and rates, pet levels, tower floors and rewards, unlocks and saves are unchanged.

## r666 강해지는 방법 on the 탑 / 던전 도전 실패 card
In 화룡전 every lost fight shows 강해지는 방법 with one-tap growth paths. Our stage DEFEAT card already had four tiles (장비 강화 · 동료 육성 · 편성 · 소환), but losing a 무한의 탑 floor or a 일일 던전 tier only said "성장 후 다시 도전하세요!" / "장비 강화·동료 육성 후 다시 도전하세요!" as plain text, so growing took 확인 → ‹ back → finding the screen. That 도전 실패 card now shows the same four tiles above 확인 (장비 강화 shows the owned 강화석). A tap closes the card and opens the same screen as the stage DEFEAT tiles: 강화 · 육성 on its 장비 강화 or 동료 육성 tab, 편성, or 소환, through `menuGo`. 확인 still just closes. Navigation only: no retry, nothing spent. Tower and dungeon requirements, rewards, entries, unlocks and saves are unchanged. The 전직 시련 fail card is left as is.

## r667 7일 이벤트 바로가기
In 화룡전 every unfinished event task has a shortcut, and our 임무 list has 바로가기 on every in-progress row (r662). The 신규 7일 성장 이벤트 popup still only said 진행 중 on unfinished tasks, so you had to close it and find the right screen yourself. On opened days those rows now show a green 바로가기 instead. It closes the popup and goes where the task is done: 동료 소환 → 소환, 장비 강화 → 강화 · 육성 on the 장비 강화 tab, 장비 뽑기 and 레벨 → the battle field with the 마정구 orb highlighted, 몬스터 처치 → the battle field, and N-M 도달 → the battle field with the 보스 도전 button highlighted, or 지도 (where 최고 N-M sits) when you are on an older stage. It uses the same hint toast and highlight as the r662 임무 바로가기. Navigation only: it never fights, summons, enhances or rolls. Finished rows still show 받기, claimed rows show 완료, locked days stay locked, and 모두 받기 is unchanged. Tasks, goals, rewards, claims, day unlocks and saves are unchanged.

## r668 동료 상세 ‹ › 넘기기
In 화룡전 the hero detail screen has left/right arrows to flip through your heroes. Our 동료 상세 popup showed only one companion, so checking or leveling several meant 확인 → find the next card on 편성 → 상세, again and again. For owned companions the popup now has ‹ › arrows on the illustration and an N/M count at its bottom. They step through owned companions in the 편성 list order (wrapping at both ends), closing this popup and opening the same 동료 상세 for the next one, so 레벨 업 and the 출전 중 badge work as before. With only one owned companion, or on an unowned companion, no arrows are shown. Navigation only: levels, level-up costs, stars, party, unlocks and saves are unchanged.

## r669 가방: 기보 조각 · 펫 알
In 화룡전 the bag lists every material you hold, and tapping one shows where it is used and where it drops. Our 가방 listed 11 currencies and consumables but not 기보 조각 (클레어 바이블 조각) or 펫 알, so their counts only appeared deep inside the 기보 and 펫 screens. Both are now 가방 cells (under 전체 and 소모품) with their real counts (`s.frag`, `s.pet.egg`; 0 when none). Tapping one fills the detail card, and 바로 가기 ▶ opens the same 사용처 / 획득처 popup as other items: 기보 조각 → 기보 복원·강화, 고대 유적 발굴 (일일 던전 with 고대 유적 selected, as in r664) and 탐험; 펫 알 → 펫 부화 and 무한의 탑. Shortcuts go through `menuGo`, so locked content still only shows its 개방 toast. The icons (`it3_relicfrag.png`, `it3_petegg.png`) are the existing `rl_fragment.png` / `pt_egg.png` art padded to square. Display and navigation only: fragment and egg drops, relic and hatch costs, rates, unlocks and saves are unchanged.

## r670 소환 결과 → 동료 상세
In 화룡전 a hero card opens that hero's info. Our 소환 결과 popup showed each summoned companion (grade, ★, NEW or 조각 +N), but the cards did nothing when tapped, so checking what you just got (level, attack multiplier, 성급, 고유 마법) took 확인 → ‹ back → 편성 → find the card → 상세. Once a result card has flipped open, tapping it now opens the same 동료 상세 popup (`compDetail`) on top of the result, and closing it returns to the result. Cards that are still face-down ignore the tap, so 전부 열기 and the automatic flip work as before. Display only: summon costs, rates, pity, mileage, shards, levels and saves are unchanged. The result popup still has no repeat-summon button (parked for a user decision).

## r671 장착 장비 상세 → 강화
In 화룡전 an item's info window has a 강화 button that opens the upgrade screen on that item. Our 장비 sheet showed the same kind of info when you tap an equipped slot (r506: +N, stats, set count, sell price), but it was read-only, so raising that piece took 확인 → close the sheet → 단련 → 강화 → find the slot. That popup now has a green 강화 ▶ pill. It closes the popup and the sheet and opens 강화 · 육성 on the 장비 강화 tab with that slot already selected (`G.enGo671`, same `G.enTab` / `G.enSel` the screen uses). 확인 still only closes the popup, empty slots and the NEW-item compare mode still open nothing, and other popups are untouched. Navigation only: it never enhances, and enhance costs, rates, the +15 cap, 일괄 강화 and saves are unchanged.

## r672 오늘의 할 일 lists every menu red dot
The 메뉴 popup's 오늘의 할 일 bar is meant to gather the menu's red dots into one-tap chips, like 화룡전's to-do summary. It only knew the older dots, so 특성 (r659), 기보 (r660), 승급, 펫, 무한의 탑 and 도감 could be lit in the grid right below while the bar said 모두 완료! / 할 일을 모두 끝냈어요. The bar now also lists 특성 습득, 기보 강화, 동료 승급, 펫 부화, 무한의 탑 and 도감 보상, each using exactly the same test as its grid dot (`G.BD.talent`, `G.BD.relic`, `C.starRed`, the 펫 egg/first-gift test, `G.towerRed`, `C.cdxPend`). The count in the header includes them. A chip closes the menu and opens that screen through the same `menuGo`, and locked content is still filtered out by `G.isOpen`. 수련 (any stat affordable with gold) is still not listed, as before. Display and navigation only: talent points and costs, relic, star-up, hatch and tower costs and rewards, unlocks and saves are unchanged.

## r673 ▦ 메뉴 button dot follows every menu red dot
In 화룡전 the menu button carries a badge whenever anything inside the menu needs attention. Our ▦ 메뉴 button only knew the older dots, so when the only ready items were 동료 승급, 펫 부화, 무한의 탑 or 도감 보상, those icons were lit inside the grid (and listed in 오늘의 할 일) but the 메뉴 button itself stayed dark, so you had no reason to open it. The button now also lights when any unlocked one of those is ready, using exactly the same tests as their grid dots and 오늘의 할 일 chips (`C.starRed`, the 펫 egg/first-gift test, `G.towerRed`, `C.cdxPend`). Locked content still never lights it, and 수련 still does not light it, as before. Display only: costs, rewards, unlocks and saves are unchanged.

## r674 강해지는 방법 on the 투기장 패배 card
In 화룡전 a lost fight shows 강해지는 방법 with one-tap growth paths. A stage DEFEAT and (r666) a 무한의 탑 / 일일 던전 도전 실패 card already had the four tiles (장비 강화 · 동료 육성 · 편성 · 소환), but losing a 비무대회 (투기장) match only showed 패배…, the score change and 월드맵 / 확인, so growing took 확인 → ‹ back → finding the screen. A live arena loss now shows the same four tiles right above the 월드맵 / 확인 bar (장비 강화 shows the owned 강화석). A tap closes the result and opens the same screen as the other fail cards (`G.failGo666`): 강화 · 육성 on its 장비 강화 or 동료 육성 tab, 편성, or 소환. 확인 and 월드맵 work as before. A win, or a ▶ 다시보기 of an old match, shows no tiles. Navigation only: no rematch, no ticket or gem spent. Arena points, tickets, rewards, opponents, league, unlocks and saves are unchanged.

## r675 도감 동료 정보 → 동료 소환
In 화룡전 a hero's info window leads straight to where that hero is obtained. Tapping a companion in 도감 opens its info card, whose 획득 방법 box listed 동료 소환 (with its rate), 소환 마일리지 100 · 선택 소환 and the pity line as plain text with only 닫기, so getting that companion (or more copies for 성급) meant 닫기 → ‹ back → 소환. A green 동료 소환 ▶ chip now sits at the bottom of that box, on owned and unowned companions alike. A tap closes the card and opens the 동료 소환 screen through `menuGo('summon')` (`G.sumGo675`). Navigation only: it never summons; rates, pity, mileage, costs, 도감 rewards, unlocks and saves are unchanged. 닫기 still just closes the card.

## r676 업적 바로가기
In 화룡전 an unfinished achievement has a button that takes you to where it is done. Our 업적 rows only showed the dimmed reward pill until the goal was met, while 임무 (r662) and the 7일 이벤트 (r667) already have 바로가기 on every in-progress row, so pushing an achievement meant ‹ back and finding the right control. In-progress 업적 rows now show a small green 바로가기 ▶ chip on their progress line (`G.achGo676`), using the same targets as r662/r667: 몬스터 사냥꾼 → the battle field, 대마도사 → field with the skill row highlighted, 보스 슬레이어 → field with 보스 도전 highlighted, 장비 탐구가 → field with the 마정구 orb highlighted, 동료 수집가 → 소환, 대장장이 → 강화 · 육성 on the 장비 강화 tab, 세계 정복 → field with 보스 도전 highlighted, or 지도 (최고 N-M) when you are on an older stage. Claimable rows keep their 받기 pill and get no chip; finished rows are unchanged; the in-progress reward pill stays as it was. Navigation only: it never fights, casts, rolls, summons or enhances. Goals, progress, rewards, claims, 모두 받기, unlocks and saves are unchanged.

## r677 소환으로 이동 on the empty 탐험 / 인연 screens
In 화룡전 an empty screen gives you a button to where you get what it needs. Our 동료 승급 screen with no companions already shows the greyed 미보유 grid, "소환에서 동료를 얻으면 여기서 승급할 수 있어요" and a gold 소환으로 이동 button, and 강화 · 육성 with no gear has 장비 뽑으러 가기. The 탐험 screen shows the same empty grid and the same kind of line ("…탐험에 파견할 수 있어요"), and 인연 says "동료를 소환하면 인연을 쌓을 수 있어요", but neither had a button, so you had to go ‹ back and find 소환 yourself. Both empty states now have the same gold 소환으로 이동 button (same `go554` look), which opens the 동료 소환 screen through `menuGo('summon')`. It only appears while you own no companions; once you own one, both screens are unchanged. Navigation only: it never summons; summon costs, rates, mileage, expedition rewards, bond levels, unlocks and saves are unchanged.

## r678 동료 상세 별 표시 = 승급 화면
In 화룡전 a hero shows the same star and awakening marks wherever you look at it. Our 동료 상세 popup drew at most 5 stars in 5 slots, while 승급 goes up to ★6 (`C.STARMAX`) and the 승급 / 동료 육성 screens draw 6 slots plus ◆ per 각성. So a ★6 companion looked like ★5 in 동료 상세, and 각성 ◆ never showed there. The 동료 상세 header (opened from 편성, 소환 결과, 도감, ‹ › stepping) now draws 6 slots and the same purple ◆ marks as 승급. Unowned companions show 6 empty slots. Display only: star-up, 각성, costs, attack multipliers, 레벨 업 and saves are unchanged.

## r679 동료 상세 → 승급 ▶
In 화룡전 the hero info screen has a 승급 button that takes you straight to that hero's star-up. Our 동료 상세 popup (from 편성, 소환 결과 cards and the ‹ › arrows) shows ★, ◆ and 성급 but only offered 레벨 업 and 확인, so raising that companion meant 확인 → 승급 → find its card again. Owned companions now get a gold 승급 ▶ pill under 레벨 업. It carries a red dot when that companion's 승급 (or 각성, including its gold) is ready, the same test as the 승급 list dot / `C.starRed`. A tap closes the popup (and the 소환 결과 popup under it, if any) and opens 동료 승급 with that companion already selected. If 승급 is still locked, the usual lock toast shows and the popup stays. Unowned companions get no pill. Navigation only: it never stars up or awakens; shards, gold, star / 각성 costs, attack multipliers, 일괄 승급, unlocks and saves are unchanged.

## r680 동료 상세 성급 줄 = 실제 공격 보너스
In 화룡전 a hero's info shows the same star/awakening bonus that the hero really gets. Our 동료 상세 성급 (중복 소환) line showed `공격 +N%` from stars only, as (★−1)×10%, while the real attack multiplier (`C.compMul`, also shown on the 공격 배율 row) also multiplies by (1+0.15×각성), so an awakened companion's line understated its bonus (★6 ◆1 read +50% instead of +73%). The line now reads `★N · 각성 ◆… · 공격 +M%`, with M = ((1+0.1×(★−1))×(1+0.15×각성) − 1)×100 rounded, the same star and 각성 factors as `C.compMul`. Without 각성 it reads exactly as before. Display only: star-up, 각성, costs, the actual multiplier, 레벨 업 and saves are unchanged.

## r681 지도 red dot for ready 별 보상
In 화룡전 the stage map carries a badge when a star chest can be opened. Our chapter star chests (★7 / ★14 / ★21, r658 모두 받기) could sit ready while nothing outside the 지도 screen said so: the 메뉴 grid's 지도 entry had no red dot, 오늘의 할 일 had no chip, and the ▦ 메뉴 button stayed dark if that was the only thing ready. Now the 지도 entry gets a red dot whenever a chest on an unlocked chapter is ready (`G.starReady()`, the same test as the map pins and 별 보상 모두 받기), 오늘의 할 일 shows a 별 보상 ▶ chip that opens 지도 through `menuGo('map')`, and the 메뉴 button follows through the r673 `G.todoX672` path. The dot and chip clear once every ready chest is claimed. Display and navigation only: the chip never claims; thresholds, chest rewards, star rules, claims, unlocks and saves are unchanged. 수련 stays out of 오늘의 할 일 and the 메뉴 button dot.

## r682 편성 카드 별 6칸
In 화룡전 a hero shows the same star count wherever you look at it. Our 편성 screen's companion cards drew at most 5 stars in 5 slots, while 승급 goes up to ★6 (`C.STARMAX`) and the 승급 grid, 동료 육성, 도감 and 동료 상세 (r678) already show 6. So a ★6 companion looked like ★5 on 편성, and a ★5 one looked maxed. The card star line now draws 6 slots (filled ★ plus dim ☆), the same count as 승급. Unowned cards still say 미보유. 각성 ◆ is not added to the small card (the 승급 grid tile has none either). Display only: star-up, 각성, costs, attack multipliers, party taps, unlocks and saves are unchanged.

## r683 도감 opens again once a pet is owned
The 도감 tab row puts a red dot on a tab with an owned but unregistered entry. Its check skipped 인연 and 보스 but not 빛나는, so for 빛나는 it fell through to the pet list and read `cdx.h`, which never exists; as soon as any pet was owned, building the 도감 screen threw a TypeError and the screen could not render. 빛나는 is now skipped like 보스 (it has no registration). Display only: 펫/동료/몬스터 tab dots, registration rewards, 도감 bonuses and saves are unchanged.

## r684 도감 미획득 펫 정보 → 펫
In 화룡전 an info window leads straight to where the thing is obtained, and our 도감 companion card already has 동료 소환 ▶ (r675). Tapping an unowned pet in 도감 opens its small info card, whose 획득처 line only said 펫 알 부화 as plain text with just 확인, so hatching meant 확인 → ‹ back → 메뉴 → 펫. A green 펫 부화 ▶ chip now sits on that line. A tap closes the card and opens the 펫 screen through `menuGo('pet')` (`G.petGo684`), so while 펫 is still locked the usual unlock toast shows instead. Navigation only: it never hatches and spends no eggs or gems; hatch rates, egg drops, pet levels, 도감 rewards, unlocks and saves are unchanged. Owned pets open no info card, so nothing changes for them. 확인 still just closes the card.

## r685 도감 인연 미보유 펫 → 펫
In 화룡전 every place that names how to get something leads there, and our 도감 cards already have 동료 소환 ▶ (r675) and 펫 부화 ▶ (r684). On the 도감 인연 tab, a set's unowned pet member only said 펫 알 부화 under its name as plain text, and tapping it did nothing, so hatching it for the set bonus meant ‹ back → 메뉴 → 펫. A small green 펫 부화 ▶ chip now sits under that text. A tap opens the 펫 screen through `menuGo('pet')` (`G.petGo684`), so while 펫 is still locked the usual unlock toast shows instead. Navigation only: it never hatches and spends no eggs or gems; set bonuses, hatch rates, egg drops, 도감 rewards, unlocks and saves are unchanged. Owned members (보유) and companion members (소환 n%) are unchanged.

## r686 도감 인연 미보유 동료 → 동료 소환
In 화룡전 every place that names how to get something leads there. On the 도감 인연 tab, a set's unowned companion member only said 소환 n% under its name as plain text, and tapping it did nothing, so summoning it for the set bonus meant ‹ back → 소환, while the companion info card (r675) and the 인연 pet members (r685) already have a ▶ chip. A small green 동료 소환 ▶ chip now sits under the unchanged 소환 n% text. A tap opens the 동료 소환 screen through `menuGo('summon')` (`G.sumGo675`). Navigation only: it never summons and spends no gems or tickets; rates, pity, mileage, set bonuses, 도감 rewards, unlocks and saves are unchanged. Owned members (보유) and the pet-member 펫 부화 ▶ chips are unchanged.

## r687 코스튬 황금 마도사 → 마도 패스
In 화룡전 a costume you cannot buy points to where it comes from. On our 코스튬 screen the pass-only costume 황금 마도사 (granted by the 마도 패스 premium tier-20 claim) only said 패스 20단계 as plain text, and tapping it just toasted 패스 20단계 프리미엄 보상, so checking or claiming it meant ‹ back → 메뉴 → 마도 패스. A small green 마도 패스 ▶ chip now sits under that text while the costume is not owned. A tap opens 마도 패스 through `menuGo('pass')` (`G.skinPass687`), so its usual stage lock applies. Navigation only: it never buys, claims or equips anything and spends no gems; pass tiers, rewards, premium status, costume prices, ownership and saves are unchanged. Tapping the costume card itself still shows the same toast.

## r688 주간 협회 임무 바로가기
In 화룡전 an unfinished guild quest has a move button to where it is done, and our 임무 (r662) and 업적 (r676) rows already have 바로가기. The 협회 screen's 주간 협회 임무 rows only showed a grey 진행 중 until the goal was met. In-progress rows now get a small green 바로가기 ▶ chip on their progress line (`G.gmGo688`): 협회 합동 처치 closes the screen back to the battle field with the same kill hint as 임무; 협회 기부 scrolls to the 일일 기부 card on the same screen and briefly highlights it; 황금룡 레이드 scrolls to and highlights the 토벌 참여 button. Navigation only: it never donates, attacks the raid or claims; goals, progress, coin rewards, guild exp/level, the weekly chest and saves are unchanged. Done (받기) and claimed (완료) rows get no chip.

## r689 소환으로 이동 on the empty 동료 육성 tab
In 화룡전 an empty screen gives you a button to where you get what it needs. 강화 · 육성's 동료 육성 tab with no companions showed the greyed 미보유 grid and "동료는 소환에서 얻을 수 있어요…" but no button, while the empty 승급 screen and (r677) the empty 탐험 / 인연 screens already have a gold 소환으로 이동, and 장비 강화 with no gear has 장비 뽑으러 가기. The same 소환으로 이동 button (`go554` look) now sits under that line and opens the 동료 소환 screen through `menuGo('summon')` (`G.enCompSum689`). It only appears while you own no companions; once you own one, the tab is unchanged. Navigation only: it never summons; summon costs, rates, mileage, level-up and skill costs, unlocks and saves are unchanged.

## r690 마도 패스 경험치 → 임무
In 화룡전 the pass screen links to the missions that feed it. Our 마도 패스 summary only said 처치·보스·임무로 경험치 획득 as plain text, so getting more pass XP from missions meant ‹ back → 임무. A small green 임무 ▶ chip now sits at the end of that line. A tap closes the pass screen and opens the 임무 sheet through `menuGo('mission')` (`G.passMis690`). Navigation only: it never claims a mission or a pass tier and spends nothing; XP rates, tiers, rewards, premium status, mission goals and saves are unchanged. The hint text itself is unchanged.

## r691 승급 조각 획득 → 동료 소환
In 화룡전 a hero's shard counter leads to where shards come from. Our 동료 승급 card only said 조각 획득: 희귀 5 · 영웅 10 · 전설 20 (중복 1회당) as plain text, so getting more shards for 승급 or 각성 meant ‹ back → 소환. A small green 동료 소환 ▶ chip now sits at the end of that line (hidden once that companion's 각성 is complete). A tap opens the 동료 소환 screen through `menuGo('summon')` (`G.shardSum691`). Navigation only: it never summons, 승급s or 각성s and spends nothing; shard amounts, star and 각성 costs and multipliers, rates, pity, mileage, unlocks and saves are unchanged.

## r692 전투력 분석 보너스 출처: 영지 마탑 · 장비 도감 · 특성
In 화룡전 the power breakdown lists every source of its percentage bonuses. Our 전투력 분석 (tap the profile) 보너스 출처 table showed 장비 세트 · 도감 · 기보 · 동료 시너지 · 펫 · 협회 · 칭호, but three sources that really raise 공격력 / 체력 were missing even though their own screens show them: 영지 마탑 (파티 공격력 +N%, `BAL.tower.pct` × 마탑 Lv inside `C.atkPct`), 장비 도감 (공격력·체력 +N% 적용 중, `C.gcxB`) and 특성 (특성 합계, `C.talB`). They are now added at the end of the table with the same values their screens show, and the existing row tap (r384 / r385) opens 영지 / 도감 / 특성 with the same lock display. Display only: no stat, multiplier, 전투력, cost or save changes.

## r693 전투력 분석 장비 도감 row → 도감 장비 tab
The r692 장비 도감 row in 전투력 분석 → 보너스 출처 opened 도감 through the generic row tap, which lands on whatever 도감 tab was used last, so you still had to tap 장비. That one row now selects the 장비 tab before opening 도감 (`G.gcxGo693`); while 도감 is still locked it shows the usual unlock toast and leaves the last-used tab alone. The 도감 row and every other row keep their current destinations. Navigation only: no 도감 registration or reward, no spend; bonus values, unlocks and saves are unchanged.

## r694 방치 보상 골드 = 실제 수령액
In 화룡전 the idle reward window shows what you will actually receive. Our 방치 보상 popup's 골드 tile and the 방치 보상 수령 toast showed the base idle gold (`offlineCalc` × 0.5), but `C.idleClaim` adds it through `C.addGold`, which applies the existing gold bonuses (칭호, 협회 버프, 펫, 인연 세트). With any gold bonus you received more than the popup said (for example 213 shown, 291 received with 펫 +30% and 인연 +5%). The tile now shows the base amount × the current gold-bonus multiplier (`G.goldMul694`, a probe that restores gold and stats), and the toast shows the gold actually added. Display only: idle rates, the 50% rule, the 8-hour cap, 마정구, 강화석, 경험치, gold bonuses and saves are unchanged.

## r695 어서 오세요! 골드 = 실제 수령액
Same gap as r694, on the return popup. When you reopen the game, 어서 오세요! showed the offline 골드 before bonuses, and so did the 방치 보상 / 2배 보너스! reward popup after 받기, but `C.offApply` adds the gold through `C.addGold`, which applies the existing 칭호, 협회 버프, 펫 and 인연 세트 gold bonuses. The 골드 tile now shows the base amount × the current gold-bonus multiplier (`G.goldMul694`, which restores gold and the earnings counter exactly), and after a successful 받기 or 2배 받기 the reward popup shows the gold actually added. Display only: offline rates, the 8-hour cap, the 2배 gem cost, 경험치, 마정구, 강화석, gold bonuses and saves are unchanged.

## r696 빠른 사냥 결과 골드 = 실제 수령액
- 방치 보상 창의 「빠른 사냥 2시간」 결과 창(보상 획득! · 빠른 사냥 · 2시간)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 다이아 비용 · 하루 3회 · 2시간 · 경험치 · 마정구 · 강화석 그대로).

## r697 일일 던전 결과 골드 = 실제 수령액
- 일일 던전의 도전 클리어 · 소탕 · 일괄 소탕 · 전체 소탕 결과 창(보상 획득!)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 네 경로 모두 같은 지급 함수를 거치므로 한 곳에서 수정: 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 입장 횟수 · 첫 클리어 보석 · 경험치 · 강화석 · 바이블 조각 그대로).
- 던전 단계 목록의 보상 미리보기(기본값)는 이번 수정 범위 밖.

## r698 탐험 보상 골드 = 실제 수령액
- 탐험 완료 후 받기(탐험 완료! 창)와 모두 받기 결과의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 두 경로 모두 같은 수령 함수 결과를 쓰므로 한 곳에서 수정: 이제 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 보석 · 바이블 조각 · 탐험 시간 그대로, 모두 받기 후 자동 재파견 없음).
- 탐험 목록의 예상 보상(기본값 미리보기)은 이번 수정 범위 밖.

## r699 금고 수확 골드 = 실제 수령액
- 영지 금고의 수확(건물 수확 버튼 알림, 영지 지도 수확 아이콘 알림, 전체 수확 결과 창)에 보너스 적용 전 기본값이 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 세 곳 모두 같은 수확 함수의 결과를 표시하므로 한 곳에서 수정: 이제 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 생산 속도 · 저장 한도 · 소수점 잔여 · 광산 마정구 그대로).
- 금고 건물/지도의 저장량 표시(기본값)는 이번 수정 범위 밖.

## r700 일일 탑 보상 골드 = 실제 수령액
- 무한의 탑 「일일 탑 보상」 받기 결과 창의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 하루 1회 · 최고층 기준 · 강화석 그대로).

## r701 무한의 탑 층 돌파 골드 = 실제 수령액
- 무한의 탑 층 클리어 시 「무한의 탑 N층 돌파!」 결과 창의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 층 난이도 · 권장 전투력 · 강화석 · 보석 · 소환권 · 5층 알 그대로).
- 층 목록의 「첫 클리어 보상」 미리보기(기본값)는 이번 수정 범위 밖.

## r702 보스 러시 보상 골드 = 실제 수령액
- 보스 러시 종료(TIME UP) 후 「보상 받기」 결과 창(보스 러시 N점)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 점수 · 지급량 · 보석 · 강화석 · 하루 도전 횟수 · 주간 랭킹/정산 그대로).
- 예전 오버레이식 보스 러시 코드(현재 호출되지 않음)는 건드리지 않음.

## r703 접속 보상 골드 = 실제 수령액
- 전투 화면 「접속 보상」(일일 플레이 시간 상자) 모두 받기 결과 창의 5분 골드 상자가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 상자 시간 · 지급량 · 마정구 · 강화석 · 다이아 · 하루 1회 그대로).
- 확인: 월드보스 결과 창은 골드를 보너스 없이 그대로 지급하므로 표시 = 실제 수령액 (변경 없음).

## r704 협회 출석 보상 골드 = 실제 수령액
- 협회 화면 「협회 출석」 결과 창(협회 출석 보상)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 지급량 · 협회 코인 · 협회 경험치 · 하루 1회 그대로).
- 출석 카드의 예상 보상(기본값 미리보기)은 이번 수정 범위 밖.

## r705 행운 룰렛 골드 당첨 = 실제 수령액
- 행운 룰렛에서 「골드」 · 「골드 대박」 당첨 시 결과 창(룰렛 당첨 / 대박! 룰렛 당첨)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 당첨 확률 · 칸 구성/이름 · 무료 1회 + 보석 100 추가 1회 · 지급량 그대로).

## r706 전장 나무상자 골드 = 실제 수령액
- 전투 화면에 나타나는 나무상자(탭하면 바로 부서짐, 두지 않으면 4번 맞고 부서짐)의 「+골드」 표시가 보너스 적용 전 기본값이었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 탭으로 부순 경우와 저절로 부서진 경우 모두 같은 함수이므로 한 곳에서 수정: 이제 실제로 지급된 골드가 표시됨 (표시만 변경; 등장 간격 · 내구도 · 탭 25배 / 자동 20배 지급량 그대로).

## r707 떠돌이 상인 골드 특가 = 실제 수령액
- 떠돌이 상인의 「골드」 특가(보석 40)를 사면 결과 창(떠돌이 상인과 거래했습니다)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 상품 카드의 「골드 ×N」 · 가격 · 등장 간격 · 방문당 1회 구매 · 다른 상품 그대로).

## r708 장비 판매 알림 골드 = 실제 수령액
- 장비 탭에서 새 장비를 「판매」하면 뜨는 알림 「판매 +N」이 보너스 적용 전 판매가였으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 알림에는 실제로 지급된 골드가 표시됨 (표시만 변경; 판매 버튼의 「판매 +N」 미리보기 · 판매가 공식 · 지급량 그대로). 자동 뽑기 요약의 판매 골드 합계는 이번 수정 범위 밖.

## r709 일일 특가 골드 상자 = 실제 수령액
- 상점 「일일 특가」의 「골드 상자 (4시간분)」를 구매하면 결과 창(일일 특가 구매 완료)의 골드가 보너스 적용 전 기본값으로 표시되었으나, 실제로는 칭호 · 협회 버프 · 펫 · 인연 세트 보너스가 더해진 골드가 지급됨.
- 이제 결과 창에는 실제로 지급된 골드가 표시됨 (표시만 변경; 상품 목록 · 할인율 · 가격 · 구매 확인 창 · 하루 1회 · 지급량 그대로).

## r710 실제 수령액 표시 소수점 오차 보정
- r694–r709의 「실제 수령액」 표시는 (수령 후 골드 − 수령 전 골드)로 계산하는데, 보유 골드가 크면 뺄셈에 아주 작은 부동소수점 오차가 생겨(예: 1,178 → 1,177.9999999) 표시가 1 작게 내림될 수 있었음.
- 오차 범위 안이면 가장 가까운 정수로 맞춰 표시 (표시만 변경; 보유 골드 · 지급량 그대로).

## r711 우정 상점 갱신 타이머 = 실제 초기화 시각
- 친구 화면 「우정 상점」의 갱신 타이머가 기기 시간대의 05:00까지를 세고 있었으나, 실제 상점 한도 초기화는 게임 기준(한국 시간 05:00, C.today / C.nextReset)으로 일어남. 한국 외 시간대 기기에서는 타이머가 0이 되어도 초기화되지 않거나, 초기화 후에도 시간이 남은 것으로 표시됨.
- 이제 타이머는 일일 특가 타이머와 같은 기준(C.nextReset − C.now)으로 표시 (표시만 변경; 초기화 규칙 · 구매 한도 · 가격 그대로).

## r712 출석 이벤트 「오늘 보상 받기」 빠른 두 번 탭 = 1회만 수령
- 받기 버튼은 보상 아이콘이 상단으로 날아가는 짧은 연출(약 0.46초) 후에 수령이 실행됨. 연출 중 두 번째 탭이 버튼 처리로 바로 들어가 1회 수령되고, 연출이 끝난 뒤 같은 처리가 한 번 더 실행되어 하루에 출석 2일치 · 보상 2회가 지급됐음 (하루 1회 한도 위반). 화룡전은 아무리 빨리 눌러도 하루 1회만 수령.
- 이제 처리 실행 시점에 기존 규칙(오늘 이미 수령 또는 28일 완료)을 다시 확인해서, 첫 탭만 수령되고 추가 탭은 무시됨.
- 그대로: 28일 보상표와 수량, 하루 1회 한도, 28일차 사이클 리셋, 날아가는 연출, 보상 팝업, 날짜 기준(C.today, 한국 시간 05:00).

## r713 협회 주간 상자 빠른 두 번 탭 = 보상 토스트 1개만
- 주간 상자를 받은 직후 두 번째 탭이 「이번 주 상자는 이미 받았어요」 토스트를 보상 토스트 위에 하나 더 띄웠음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 추가 탭은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 「이미 받았어요」 안내는 그대로 표시 (표시만 변경).
- 그대로: 상자 보상(보석 60+협회Lv×20 · 코인 10+Lv×3 · 강화석 5), 주 1회 한도, 월요일 05시 갱신, C.gChest 결과 형태, 단일 탭 토스트 문구.

## r714 우편 모두 받기 빠른 두 번 탭 = 「받을 우편이 없습니다」 겹침 없음
- 「모두 받기」는 상자 연출 후 수령되는데, 연출 중 두 번째 탭이 먼저 수령하고 연출 끝의 처리는 남은 우편이 없어 「받을 우편이 없습니다」 토스트를 보상 팝업 위에 하나 더 띄웠음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 빈 수령은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 안내는 그대로 표시 (표시만 변경).
- 그대로: 우편 보상과 수령 한도, 보상 팝업, 개별 「받기」, C.mailClaim 결과 형태.

## r715 협회 출석 빠른 두 번 탭 = 「오늘 이미 출석했습니다」 겹침 없음
- 출석을 받은 직후 두 번째 탭이 「오늘 이미 출석했습니다」 토스트를 보상 팝업 위에 하나 더 띄웠음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 추가 탭은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 「오늘 이미 출석했습니다」 안내는 그대로 표시 (표시만 변경).
- 그대로: 출석 보상(협회 코인 5+Lv · 골드 · 협회 경험치 +10), 하루 1회 한도, 매일 05:00 초기화, C.gAttend 결과 형태, 단일 탭 보상 팝업.

## r716 금고 전체 수확 빠른 두 번 탭 = 「수확할 자원이 없습니다」 겹침 없음
- 전체 수확을 받은 직후 두 번째 탭이 「수확할 자원이 없습니다」 토스트를 보상 팝업 위에 하나 더 띄웠음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 추가 탭은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 「수확할 자원이 없습니다」 안내는 그대로 표시 (표시만 변경).
- 그대로: 금고 골드 · 마정 광산 마정구 지급량과 수확 속도 · 보관 한도 · 소수 잔여, 개별 수확, C.bCollect 반환값, 단일 탭 「영지 전체 수확」 팝업. (팝업 골드가 1 낮게 읽히는 문제는 r717에서 별도 수정.)

## r717 전투 승리 카드 · 보스 상자 골드 = 소수점 오차 보정
- 스테이지 클리어 승리 카드와 보스 상자 날아가는 골드는 「보스 시작 시 골드」를 뺀 값에 fmt(내림)을 쓰고 있어, 큰 잔액에서 빼기 오차로 실제 수령액보다 1 낮게 읽힐 수 있었음 (예: 1,178이 1,177로 표시). 화룡전은 받은 골드를 한 눈금 낮춰 보여 주지 않음.
- 이제 방치·수확 등과 같은 G.gd710 반올림 스냅을 수령액 표시에만 적용. 승리 카드의 골드 카운트업도 같은 값을 씀.
- 그대로: 실제 지급량, 강화석, 패배 카드, 소수 실수령액은 정수로 강제하지 않음 (표시만 변경).

## r718 탐험 모두 받기 빠른 두 번 탭 = 「완료된 탐험이 없습니다」 겹침 없음
- 모두 받기로 보상을 받은 직후 두 번째 탭이 「완료된 탐험이 없습니다」 토스트를 띄웠고, 결과 팝업이 떠 있는 동안은 토스트가 보류되었다가 팝업을 닫으면 그 위에(또는 바로 이어서) 나타났음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 추가 탭은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 「완료된 탐험이 없습니다」 안내는 그대로 표시 (표시만 변경).
- 그대로: 탐험 보상(골드 · 보석 · 바이블 조각), 개별 「받기」, C.expClaim 결과, 자동 재파견 없음.

## r719 미션 모두 받기 빠른 두 번 탭 = 「받을 보상이 없습니다」 겹침 없음
- 모두 받기로 보상을 받은 직후 두 번째 탭이 「받을 보상이 없습니다」 토스트를 띄웠고, 보상 팝업이 떠 있는 동안 그 위에 나타났음 (지급은 원래 1회). 화룡전은 빠른 연타에 안내를 겹쳐 띄우지 않음.
- 이제 수령 성공 후 0.8초 안의 추가 탭은 조용히 무시. 그 뒤에 누르거나 화면을 다시 열고 누르면 「받을 보상이 없습니다」 안내는 그대로 표시 (표시만 변경).
- 그대로: 일일·주간 미션 보상(보석 · 소환권), 개별 「받기」, G.missionClaimAll 반환값, 업적 모두 받기, 단일 탭 「미션 보상 N개 수령」 팝업.

## r720 전직 시련 실패 카드 = 강해지는 방법
- 화룡전은 패배 후 성장 경로를 바로 열어 준다. 스테이지 DEFEAT(r434) · 무한의 탑/일일 던전(r666) · 투기장 패배(r674)에는 이미 장비 강화 · 동료 육성 · 편성 · 소환 타일이 있었지만, 전직 시련 실패 카드(r357)는 「시련 실패… 더 강해져서 다시 도전하세요」와 확인만 있어 성장 화면을 따로 찾아야 했음. r666이 이 카드를 남겨 두었음.
- 이제 같은 네 타일이 확인 바로 위에 붙고, 누르면 카드를 닫고 해당 화면으로 이동 (장비 강화/동료 육성 → 강화 · 육성 탭, 편성, 소환). 기존 G.failGo666 / menuGo를 그대로 씀.
- 그대로: 확인은 카드만 닫음, 재도전 없음, 전직 조건(레벨 · 시련 전투 · 성공 시 전직), 권장/내 전투력 표시, 시련 실패 문구, 소모·저장 없음 (표시·이동만).

## r721 전투력 부족 확인창 = 강해지는 방법
- 화룡전은 전투력이 부족할 때도 성장 경로를 바로 열어 준다. 스테이지 DEFEAT(r434) · 무한의 탑/일일 던전 실패(r666) · 투기장 패배(r674) · 전직 시련 실패(r720)에는 이미 장비 강화 · 동료 육성 · 편성 · 소환 타일이 있었지만, 던전·무한의 탑·전직 시련 도전 전의 「전투력 부족」 확인창은 권장/내 전투력과 취소·도전만 있어 성장 화면을 따로 찾아야 했음.
- 이제 같은 네 타일이 취소·도전 바로 위에 붙고, 누르면 확인창을 닫고(도전하지 않음) 해당 화면으로 이동 (장비 강화/동료 육성 → 강화 · 육성 탭, 편성, 소환). 기존 G.failGuide666 / G.failGo666 / menuGo를 그대로 씀.
- 그대로: 취소는 창만 닫음, 도전은 기존처럼 전투 시작, 권장 전투력·입장 횟수·전직 시련 조건(시련 req는 기존처럼 현재 전투력의 95%라 이 창이 뜨지 않음) · 소모·저장 없음 (표시·이동만).

## r722 보스 정보(전투력 부족) = 강해지는 방법
- 화룡전은 스테이지 보스 도전 전에도 성장 경로를 바로 열어 준다. 패배·도전 실패 카드와 던전/탑 전투력 부족 확인창(r721)에는 이미 장비 강화 · 동료 육성 · 편성 · 소환 타일이 있었지만, 스테이지 보스 정보 창(G.bossInfo)은 권장 전투력 미달일 때 「성장하러 가기」 한 버튼만 있어 전투력 분석으로만 이동했음.
- 이제 내 전투력이 권장보다 낮을 때만 같은 네 타일이 「성장하러 가기」 바로 위에 붙고, 누르면 창을 닫고(보스는 시작하지 않음) 해당 화면으로 이동 (장비 강화/동료 육성 → 강화 · 육성 탭, 편성, 소환). 기존 G.failGuide666 / G.failGo666 / menuGo를 그대로 씀.
- 그대로: 충분하면 「보스 도전」(웨이브 미완료 시 기존 토스트, 완료 시 기존처럼 보스 시작), 「성장하러 가기」는 여전히 전투력 분석, 확인은 창만 닫음, 권장/내 전투력 · 도전 기록 · 보스 패턴 · 웨이브 조건, 소모·저장 없음 (표시·이동만).

## r723 지도 스테이지 패널(전투력 부족) = 강해지는 방법
- 화룡전은 지도에서 스테이지를 고를 때도 성장 경로를 바로 열어 준다. 패배·도전 실패 카드, 던전/탑 전투력 부족 확인창(r721), 보스 정보(r722)에는 이미 장비 강화 · 동료 육성 · 편성 · 소환 타일이 있었지만, 지도 스테이지 패널(G.stagePanel)은 권장/내 전투력과 닫기·이동만 있어 성장 화면을 따로 찾아야 했음.
- 이제 내 전투력이 권장보다 낮을 때만 같은 네 타일이 닫기·이동 바로 위에 붙고, 누르면 패널을 닫고(스테이지는 바꾸지 않음) 해당 화면으로 이동 (장비 강화/동료 육성 → 강화 · 육성 탭, 편성, 소환). 기존 G.failGuide666 / G.failGo666 / menuGo를 그대로 씀.
- 그대로: 충분하면 타일 없음, 닫기·✕·배경은 패널만 닫음, 이동/진행 중은 기존처럼 스테이지 선택, 권장/내 전투력 · 출현 몬스터 · 보상 · 별, 소모·저장 없음 (표시·이동만).

## r724 던전·탑·시련 보스 웨이브 등장 안내
- 화룡전은 보스 웨이브가 시작될 때 한눈에 들어오게 강조한다. 일반 스테이지 보스는 이미 WARNING + VS 스플래시가 있고, 던전/무한의 탑/전직 시련의 잡몹 웨이브는 `#brHud .brhn`에 WAVE N이 떴지만, 보스 웨이브는 그 안내를 건너뛰었다 (전투 내내 `C.B.boss`가 켜져 있어 필드 WAVE 리본도 막힘).
- 이제 보스 웨이브가 실제로 나올 때 `.brhn`에 보스 이름이 골드색으로 같은 페이드와 함께 뜨고, 가운데에 짧은 BOSS 리본(기존 WAVE / FINAL WAVE와 같은 wave_ribbon, 1.15초)이 한 번 나온다. 2초짜리 VS 스플래시는 쓰지 않아 45초 제한 전투의 시야를 가리지 않는다. 이펙트 끄기(nofx / tglite)에서는 이름만 남고 리본은 생략.
- 그대로: 웨이브 구성·적 HP·제한 시간·권장 전투력·보상, 스테이지 보스의 WARNING/VS, 잡몹 WAVE N 안내, 소모·저장 없음 (표시만). 전투당 한 번, 프레임마다 레이아웃 없음.

## r725 스킬 쿨 마지막 1초 = 0.1초 단위
- 화룡전 스킬 아이콘은 마지막 1초를 0.9 · 0.8 … 로 셀 수 있다. 여기 스킬 바는 이미 시계 방향 쿨 링과 남은 초(.t, Math.ceil)가 있었지만, 1초 이하에서는 준비될 때까지 "1"로만 보여 마지막 초가 읽히지 않았음.
- 이제 남은 시간이 1초 미만이면 0.9 … 0.1 (0.1초 단위, 준비 직전까지는 0.1)로 표시하고, 1초 이상은 기존처럼 올림한 정수. 아이콘에 방금 쓴 글자를 기억해 같은 텍스트면 HUD가 다시 돌아도 DOM을 쓰지 않음 (프레임마다 더 쓰지 않음).
- 그대로: 실제 쿨 값(B.cds) · 스킬 쿨 길이 · 사용/자동시전 · 준비 표시, 전투 시간·HP·권장 전투력, 소모·저장 없음 (표시만).

## r726 필드 웨이브 사이 NEXT WAVE
- 화룡전은 다음 웨이브로 걸어가는 짧은 틈에도 전환이 한눈에 들어온다. 여기 필드 스테이지는 이미 마지막 일격에 WAVE CLEAR, 적 등장 때 WAVE N/3 · FINAL WAVE 리본이 있었지만, 그 사이 1.4초 이동은 상단 스테이지 바의 「다음 웨이브 N/3」만 바뀌었음.
- 이제 필드 웨이브가 끝나고 걸어가는 동안(보스로 넘어가는 3웨이브 이후·startBoss 이동은 제외) 같은 웨이브 리본 그림으로 짧은 NEXT WAVE N/3이 한 번 뜬다. WAVE CLEAR가 아직 있으면 처음 ~0.6초는 그대로 두고 그 다음에 같은 자리에 이어 붙인다. 이펙트 끄기(nofx / 연출 끔)에서는 리본을 생략하고 기존 스테이지 바 문구만 남긴다. 프레임마다 추가 작업 없음.
- 그대로: 이동 시간(BAL.walk 1.4초) · 스폰 타이밍 · 웨이브 수, 스테이지 보스 WARNING/VS, 던전/탑 전투, HP·권장 전투력, 소모·저장 없음 (표시만).

## r727 파티 초상화 저체력 강조
- 화룡전은 체력이 위험한 동료가 초상화에서 바로 보인다. 여기에도 이미 체력 30% 미만이면 초상화에 .dng(빨간 체력바·테두리 펄스, r559)과 화면 가장자리 비네트가 붙었지만, 전투 프레임마다 클래스를 다시 썼고, HUD가 파티 열을 다시 그리면 다음 틱까지 표시가 빠질 수 있었음.
- 이제 저체력 상태가 바뀔 때만 .dng / 비네트를 켜고 끄며 (같은 상태면 DOM을 쓰지 않음), 파티 열을 다시 그려도 바로 다시 붙는다. 이펙트 끄기(nofx / tglite / 연출 끔)에서는 빨간 강조는 남기고 초상화·비네트 펄스만 끈다.
- 그대로: 실제 HP · 30% 기준 · 전투 처리, 권장 전투력, 소모·저장 없음 (표시만).

## r728 메뉴 화면 전환 150ms 페이드
- 화룡전은 메뉴를 열 때 바로 반응하고 전환은 약 100–200ms로 짧다. 여기 전체 화면(#screen: 지도·설정·소환 등)은 display로만 켜져, 내용이 그려진 뒤 그냥 뚝 나타났다.
- 이제 #screen.on이 150ms 동안만 투명도 페이드로 들어온다 (위치 transform은 쓰지 않아 내부 고정 요소가 어긋나지 않음). 닫기는 기존처럼 즉시 (퇴장 대기 없음). 이펙트 끄기(nofx / tglite)에서는 애니메이션 없이 바로 표시.
- 그대로: openScreen/closeScreen는 같은 턴에 화면을 열고 내용을 채움, 메뉴 아이콘 클릭 이펙트(fxring), HP·권장 전투력·경제, 소모·저장 없음 (표시·체감만).

## r729 자주 듣는 효과음 레이어 재구성
- 타격 · 치명타 · 클릭 · 코인 · 처치 효과음이 단순한 전자 비프(사각파 짧은 음 등)에 가까웠음. 키와 호출 위치, 재발 간격(LIM), 전투 보이스 예산(0.12초에 5개), 배경음/효과음 켜기·볼륨, 숨긴 탭에서 일시정지, 오디오 파일 없음은 그대로 두고, WebAudio로만 겹쳐 만들었다.
- 타격(hit): 짧은 필터 노이즈 트랜지언트 + 낮게 내려가는 바디 섬 + 아주 짧은 클릭.
- 치명타(crit): 더 밝은 충격, 금속성 배음(사각파 없음), 짧게 남는 꼬리.
- 클릭(click): 사각파 비프 대신 필터 노이즈 + 짧은 사인으로 부드러운 UI 틱.
- 코인(coin): 종처럼 들리지 않는 배음(비조화 부분음)을 빠르게 감쇠, 음을 살짝 무작위로 흔듦.
- 처치(kill): 짧은 노이즈 + 내려가는 바디 + 약한 배음.
- 노드는 짧게만 살고 끝나면 연결을 끊음. 소모·저장·HP·권장 전투력 없음 (음향만).

## r730 큰 효과음(스킬·승리 등) 레이어 재구성
- 마법 · 드라곤 슬레이브 · 소환 · 레벨업 · 승리(그리고 패배 · 경고 · 파괴)도 r729와 같이, 단순한 사각파/톱니파 멜로디에서 벗어나 WebAudio로만 겹쳐 재구성. 키와 호출 위치, 재발 간격, 전투 보이스 예산, 켜기·볼륨, 숨긴 탭 일시정지, 오디오 파일 없음은 그대로.
- 마법(spell): 올라가는 필터 노이즈 후시 + 낮은 바디 + 밝은 쉬머 (톱니파 비프 없음).
- 드라곤 슬레이브(ds): 크게 — 올라가는 차지(노이즈·음이 떠오름) 후 깊은 폭발, 길게 남는 저음 럼블.
- 소환(summon): 처음부터 포탈처럼 소용돌이, 종 화음, 도착할 때 낮은 섬.
- 레벨업(lvup): 사각파 아르페지오 대신 올라가는 사인/삼각 화음과 반짝임.
- 승리(win): 겹친 팡파르 화음, 올라가는 베이스, 반짝임 (사각파 멜로디 없음).
- 패배(lose): 둔한 충격, 내려가는 단3도, 낮은 지속음과 어두운 노이즈.
- 경고(warn): 세 번의 경보 펄스 — 노이즈 틱 + 어긋난 두 음 + 저음.
- 파괴(brk): 깨지는 트랜지언트 + 중저음 크런치 + 낮은 섬, 짧은 파편 꼬리 (사각파 없음).
- 노드는 짧게만 살고 끝나면 연결을 끊음. 소모·저장·HP·권장 전투력 없음 (음향만).

## r731 터치 반응 — 300ms 지연 제거
- 화룡전은 버튼을 누르면 바로 반응한다. 여기 메뉴 아이콘·일부 버튼에는 이미 touch-action:manipulation이 있어 더블탭 줌으로 생기는 약 300ms 클릭 지연을 건너뛰었지만, html·body·#app·전체 화면(#screen)·모달과 목록 줄·지도 노드 등에는 없었다.
- 이제 그 바탕과 자주 누르는 면(버튼, 칩, 토글, 행, 뒤로, 맵 노드, 스킬 등)에 touch-action:manipulation과 -webkit-tap-highlight-color:transparent를 넣는다.
- 세로로 스크롤하는 목록(#panel, #screen .sbody, 채팅·결과 상자 등)은 pan-y, 가로로 미는 지도·스트립(.mapwrap, .wmap, .town 등)은 pan-x를 유지해 스크롤이 막히지 않는다. 세이버 화면(#saver, touch-action:none)과 기존 .ntb(pan-y)는 그대로.
- 제스처/드래그 코드는 건드리지 않음. 소모·저장·HP·권장 전투력 없음 (표시·체감만).

## r732 메뉴 행·지도 노드 누름 반응
- 화룡전은 목록이나 지도 점을 누르는 즉시 눌린 느낌이 난다. 여기 누름 효과(.press 축소·밝아짐, 메뉴 아이콘의 fxring)는 사이드/메뉴 아이콘, 하단 탭, 알약·버튼, 뒤로 가기에만 붙어 있어, 설정 행이나 지도 스테이지 노드를 눌러 이동할 때는 반응이 없었다.
- 이제 #screen·모달·패널의 행, 지도 노드, 칩·토글·편성 칸 등에도 같은 방식의 누름(변환·밝기, 80ms)이 바로 보인다. 가로로 긴 행은 목록이 튀지 않게 살짝만(0.98) 줄어든다. 메뉴 아이콘 클릭 이펙트(fxring)는 그대로이며, 새 면에서는 링을 만들지 않는다. 손가락이 10px 넘게 움직이면 누름을 취소하고 튕김 없이 스크롤한다.
- 이펙트 끄기(nofx / tglite / fxoff)에서는 누름 모양은 남기고 전환·해제 애니메이션만 끈다.
- 소모·저장·HP·권장 전투력 없음 (표시·체감만).

## r733 화면 전환·보상 창 대기 150ms로 단축
- 화룡전은 메뉴와 팝업이 약 100–150ms로 빠르게 움직인다. 여기 하단 시트(#sheet)는 테마 기준 약 180ms(기본 280ms), 설정에서 절전 모드를 켜고 창이 닫히기까지 220ms, 보상 창은 350ms 동안 터치가 잠겼고, 절전 화면이 사라질 때 300ms가 걸렸다.
- 이제 #sheet 전환, 절전 토글 후 닫기, 절전 화면 페이드, 보상 창 클릭 잠금이 모두 150ms. 보상 창은 그 150ms 동안은 여전히 바로 닫히지 않아 실수 더블탭을 막는다. 우편·출석·수확·탐험·미션 등 r714–r722의 중복 수령 방지는 그대로.
- 절전 모드를 켜거나 끌 때 저장(saveNow)을 먼저 끝낸 뒤(동기) 화면을 바꾸므로, 저장이 끝나기 전에 절전 화면이 닫히지 않는다.
- 소모·저장 규칙·HP·권장 전투력 없음 (표시·체감만).

## r734 장면별 배경음
- 이전 배경음은 필드와 보스 두 가지만 있고, 아르페지오가 사각파·톱니파에 가까웠다. 이제 장면마다 화음·템포·악기가 달라진다 (사인·삼각 패드와 베이스, 부드러운 노이즈 타점, 약한 로우패스). 사각파·톱니파 리드는 쓰지 않는다.
- 모험 지도: 조금 느리고 밝은 패드. 영지·메뉴(town): 더 느리고 따뜻한 메이저. 필드: 모험적인 기존 진행을 부드럽게. 던전: 낮고 어두운 단조와 드문 럼블. 탑·시련: 조금 빠르고 긴장된 진행과 가벼운 틱. 투기장: 더 밀고 나가는 킥·틱. 보스(필드·월드 보스·보스 웨이브): 가장 낮고 촘촘한 타점. 결과(.vic): 짧고 밝은 종지.
- 장면이 바뀌면 0.4초 크로스페이드로 넘어가 루프가 겹치지 않고, 음이 끊기며 딸깍하지 않게 엔벨로프를 유지한다. 배경음 켜기·볼륨, 숨긴 탭에서 AudioContext 일시정지, 효과음 보이스 예산은 그대로. 노드는 끝나면 연결을 끊음. 오디오 파일 없음.
- 소모·저장·HP·권장 전투력 없음 (음향만).

## r735 남은 전투·회복 효과음
- 회복(heal), 공격 휘두름(swing)·시전(cast)·활(bow), 피격(hurt), 패링(parry)·방어(block), 그리고 이미 연결되어 있는 적·보스 휘두름(eswing/bswing)을 r729/r730과 같이 겹겹이 다시 짰다. 사각파·톱니파 비프는 쓰지 않는다. 필살기(ult) 효과음은 전투에 연결하지 않고 그대로 둔다.
- 회복: 세 개의 날카로운 비프 대신, 부드럽게 올라가는 종소리와 공기처럼 반짝이는 노이즈, 낮은 받침음. 휘두름: 칼·옷깃이 스치는 후쉬와 낮게 느껴지는 몸통음. 시전: 공기가 모이는 후쉬와 작은 마법 음점. 활: 짧게 튕기는 현과 가벼운 바람. 피격: 무딘 타격과 낮은 노이즈(톱니파 없음). 패링: 짧고 밝은 금속 틱과 여운. 방어: 더 무거운 방패 타격. 적 휘두름은 더 낮고 느리고, 보스 휘두름은 더 길고 깊게.
- 키·훅, 재발동 간격(LIM), 전투 효과음 5성부 예산, 효과음 켜기·볼륨, 숨긴 탭에서 AudioContext 일시정지는 그대로. 노드는 끝나면 연결을 끊음. 오디오 파일 없음.
- 소모·저장 규칙·HP·권장 전투력 없음 (음향만).

## r736 필드 동료 저체력 표시
- 화룡전은 체력이 위험한 동료가 필드 스프라이트에서도 바로 보인다. 여기에는 파티 초상화에만 30% 미만 강조(r727)가 있었고, 전투 캔버스의 동료 모습은 그대로였다.
- 이제 같은 기준(살아 있고 체력이 최대의 30% 미만)으로, 필드 동료 발밑과 몸 주변에 옅은 붉은 빛만 올린다. 상태가 바뀔 때만 표시 여부를 갱신하고, 같은 상태면 DOM을 건드리지 않는다. 빛 그림은 한 번만 만들어 두고 프레임마다 새로 만들지 않는다.
- 이펙트 끄기(nofx / tglite / 연출 끔)에서는 정적 붉은 표시는 남기고 맥동만 끈다. 메뉴 화면이 열려 있으면 그리지 않는다.
- 소모·저장 규칙·실제 HP·30% 기준·권장 전투력 없음 (표시만).

## r737 필드 동료 피격 예고
- 화룡전은 적이 때리기 직전에 맞는 동료가 잠깐 표시된다. 여기서는 적·보스 공격의 실제 체력 차감은 바로 일어나지만, 화면의 타격 연출은 기존처럼 약 0.32초 뒤에 나온다. 그 짧은 틈에 맞는 쪽 표시가 없었다.
- 이제 그 대상 동료 머리 위에 작은 "!"와 발밑 섬광이 시각 타격 직전까지 잠깐 뜬다. 실제 공격 타이밍·데미지·회피/패링/방어 판정은 그대로다. 표시 여부는 켜지거나 꺼질 때만 바꾸고, 표식 그림은 한 번만 만들어 재사용한다.
- 이펙트 끄기(nofx / tglite / 연출 끔)에서는 정적 표시만 남기고 맥동은 끈다. 메뉴 화면이 열려 있으면 그리지 않는다.
- 소모·저장 규칙·HP·권장 전투력 없음 (표시만).

## r738 회피·패링·방어 확인
- 화룡전은 피한·받아낸 공격이 그 동료 위에 짧게 확인된다. 여기에도 MISS / PARRY / BLOCK 글자는 있었지만, 색이 거의 같고(패링과 방어가 같은 청록), 회피에는 효과음이 없었으며, 피해 숫자 끄기를 켜면 확인 글자도 함께 사라졌다.
- 이제 시각 타격(기존 0.32초 뒤) 순간에 그 동료 위로 MapleStory 글씨로 구별되는 확인이 뜬다. 회피는 은빛 MISS, 패링은 금빛 PARRY, 방어는 푸른 BLOCK, 각각 짧은 섬광이 함께 한다. 실제 판정·데미지·타이밍은 그대로다. 표시는 켜지거나 꺼질 때만 바꾸고, 글씨·섬광 그림은 한 번만 만들어 재사용한다.
- 이펙트 끄기(nofx / tglite / 연출 끔)에서는 정적 표시만 남기고 맥동·떠오름은 끈다. 메뉴가 열려 있으면 그리지 않는다.
- 패링·방어 효과음(r735)은 그 순간에 나오고, 회피에는 가벼운 후쉬(miss)를 넣었다. 재발동 간격(LIM)과 전투 효과음 5성부 예산을 지킨다.
- 소모·저장 규칙·HP·권장 전투력 없음 (표시·음향만).

## r739 필드 동료 스킬 준비
- 화룡전은 필살기가 차면 그 동료가 필드에서도 바로 보인다. 여기에는 파티 초상화에만 금색 준비 표시(r308, `.ugf`)가 있었고, 전투 캔버스의 동료 모습은 그대로였다.
- 이제 같은 기준(살아 있고 필살 게이지가 가득 찬 동료)으로, 필드 스프라이트 둘레에 옅은 금색 테두리와 작은 반짝임을 올린다. 상태가 바뀔 때만 표시 여부를 갱신하고, 테두리 그림은 한 번만 만들어 재사용한다. 게이지가 차는 속도나 자동 시전, 실제 전투는 그대로다.
- 저체력 표시(r736)와 피격 예고·확인(r737/r738)보다 우선순위를 낮춘다. 피격 예고가 켜져 있을 때를 포함해, 그런 표시가 떠 있는 동안에는 스킬 준비 빛을 그리지 않아 스프라이트가 겹쳐 보이지 않게 한다.
- 이펙트 끄기(nofx / tglite / 연출 끔)에서는 정적 금색 표시만 남기고 맥동은 끈다. 메뉴가 열려 있으면 그리지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r740 메뉴를 연 동안의 전투 상태
- 회복을 받았을 때 필드 동료 위에 짧은 확인을 넣을 계획이었으나, 이미 `R.heal`이 그 동료 위치에 초록 `+N` 숫자, `fx_heal` 버스트, 초록 입자를 띄우고 있다 (파티 회복은 r305에서 합쳐진다). 같은 확인을 한 번 더 그리지 않았다.
- 그 대신, 화룡전은 메뉴를 열어도 지금 싸움이 한눈에 남는다. 여기에서는 전투가 메뉴 뒤에서도 그대로 돌아가는데 (`C.tick`은 계속, 캔버스만 생략), 전체 화면(#screen)이 상단 스테이지 바를 가려 보스 남은 시간이나 웨이브·남은 적을 볼 수 없었다.
- 이제 그런 화면이 열려 있고 전투가 진행 중이면, 하단 내비 바로 위에 짧은 상태 줄이 뜬다. 보스면 이름·남은 초·잔여 체력%, 필드면 웨이브와 남은 적 수. 줄을 탭하면 메뉴가 닫히고 전투로 돌아간다. 전투를 멈추거나 타이밍·HP를 바꾸지 않는다. 글자와 표시 여부는 바뀔 때만 갱신한다.
- 이펙트 끄기(nofx / tglite / 연출 끔)에서는 정적 표시만 남기고, 남은 시간 10초 이하의 맥동은 끈다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·화면 이동만).

## r741 결과 카드 잠시 고정
- 화룡전처럼 보상은 읽을 수 있어야 하지만, 이 게임은 방치로 다음 전투가 스스로 이어진다. 승리·패배 결과 카드가 약 2.3초에 자동으로 닫히는 흐름은 그대로 둔다. 손대지 않은 카드는 이전과 같이 2.3초에 사라지고, 자동 진행도 그대로다.
- 닫히기 전에 카드 본문(버튼이 아닌 곳)을 탭하면 자동 닫기가 멈추고, 「탭하여 계속」이 뜬다. 확인 / 다음 스테이지 / 월드맵, 그리고 강해지는 방법 칸은 이전처럼 바로 닫는다. 고정된 뒤 본문을 다시 탭해도 닫힌다.
- 고정된 카드가 자동 전투를 붙잡지 않도록, 약 8초 뒤에는 스스로 닫히고, 앱이 숨어도 닫힌다.
- 보상 창의 150ms 클릭 잠금(r733)과 우편·출석·수확 등의 빠른 두 번 탭 방지(r714–r722)는 건드리지 않는다.
- 소모·저장 규칙·HP·권장 전투력·실제 보상 액수·전투 타이밍 없음 (표시·흐름만).

## r742 파티 초상화 체력 숫자
- 화룡전 왼쪽 동료 초상화는 체력 바만으로도 대략 보이지만, 지금 몇 %인지 바로 읽히게 숫자가 있다. 여기 파티 열(#partycol)은 44px 초상화 아래 초록 바만 있어, 저체력 강조(r727)가 켜지기 전에는 남은 양을 한눈에 알기 어려웠다.
- 이제 각 초상화 체력 바 위에 짧은 퍼센트(100% · 87% · 0% 등)를 MapleStory 글씨로 올린다. 작은 크기에서도 읽히도록 검은 외곽선을 넣었다. 표시 글자가 바뀔 때만 DOM을 쓰고, 절대 위치로 올려 초상화 크기나 간격이 흔들리지 않는다. 살아있는 아주 적은 체력은 0%로 내리지 않고, 가득 찬 때만 100%다.
- r727 저체력(.dng) 표시와 함께 쓰인다. 이펙트 끄기(nofx / tglite / 연출 끔)에서도 숫자는 그대로 두고, 따로 애니메이션을 넣지 않는다.
- 소모·저장 규칙·실제 HP·30% 기준·권장 전투력·전투 타이밍 없음 (표시만).

## r743 메뉴 팝업에서도 전투 상태
- 전투는 전체 화면 메뉴 뒤에서도 돌아가서, r740에서 그런 화면이 열려 있으면 하단 상태 줄로 보스 남은 시간이나 웨이브·적을 보여 주었다. ▦ 메뉴 팝업(#menuPop)도 스테이지 바를 가리는데, 그 줄은 뜨지 않았다.
- 이제 같은 줄을 메뉴 팝업이 열려 있을 때도 쓴다. 표시·문구·이펙트 끄기 동작은 r740과 같다. 화면과 팝업이 함께 열려 있어도 줄은 하나다. 줄을 탭하면 팝업(그리고 열려 있던 전체 화면)이 닫히고 전투로 돌아간다. 팝업보다 위에 떠서 가려지지 않는다.
- 전투를 멈추거나 타이밍·HP를 바꾸지 않는다. 글자와 표시 여부는 바뀔 때만 갱신한다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·화면 이동만).

## r744 배속·자동 토글 읽기
- 화룡전은 전투 배속과 자동이 켜졌는지 버튼만 봐도 바로 안다 (꺼짐은 어둡고, 켜짐은 빛나고 색이 분명하다). 여기 배속(×1/×2)과 스킬 자동, 보스 자동은 이미 전투 HUD에 있었지만, 보스 자동은 글자 색만 바뀌고, 스킬 자동은 아이콘만 있어 켜짐·꺼짐이 약했다.
- 이제 있는 버튼을 다시 칠한다. 배속은 ×숫자 크기를 키워 항상 보이게 하고, ×2일 때 금색으로 밝힌다. 스킬 자동(스킬 줄 오른쪽 끝 AUTO)은 꺼지면 어둡고, 켜지면 금색 빛과 AUTO 글씨가 분명하다. 보스 자동은 꺼지면 어두운 칩, 켜지면 초록으로 빛난다. 새 막대는 넣지 않았다. 드래곤 슬레이브는 스킬 줄 가운데, AUTO는 오른쪽 끝(r588/r589) 그대로다.
- 표시는 상태가 바뀔 때만 바꾼다. 이펙트 끄기에서는 켜짐·꺼짐 색은 남기고 맥동은 없다. 누르는 반응은 그대로다. 배속·자동 동작은 바꾸지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r746 물약 자동 칩 읽기
- 화룡전은 자동이 켜졌는지 버튼만 봐도 바로 안다. r744에서 배속·스킬 자동·보스 자동은 꺼지면 어둡고 켜지면 빛나게 바꿨지만, 물약 줄의 「자동」 칩(#potA)은 작은 회색/초록 글씨만 바뀌고, 켜져 있을 때는 「자동」만 보여 ON이 약했다.
- 이제 그 칩만 다시 칠한다. 꺼지면 어두운 칩에 「자동 OFF」, 켜지면 초록으로 빛나며 「자동 ON」이 분명하다. 새 막대는 넣지 않았고, 물약 버튼 위치와 크기는 그대로다. 표시는 상태가 바뀔 때만 바꾼다. 이펙트 끄기에서는 켜짐·꺼짐 색은 남기고 맥동은 없다. 누르는 반응은 그대로 두고, 칩을 누를 때 살짝 줄어든다.
- 보스전 물약 자동 사용, 물약 개수, 재사용 대기, 사용 조건은 바꾸지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r747 물약 남은 쿨 초
- 스킬 줄 아이콘의 남은 쿨 초는 이미 있다 (r725). 1초 이상은 올림한 정수, 마지막 1초는 0.9…0.1, MapleStory 글씨에 검은 외곽선, 글자가 바뀔 때만 다시 쓴다. 같은 숫자를 스킬 아이콘에 하나 더 올리지 않았다.
- 회복·마나 물약 버튼은 8초 재사용 대기 동안 어두운 가림만 있고 남은 시간이 없어, 누르면 「재사용 대기 중」만 나왔다. 화룡전 물약도 남은 초가 바로 보인다.
- 이제 그 버튼 한가운데에 스킬과 같은 시계(정수 · 1초 미만은 0.1초, r725 형식)를 MapleStory 글씨와 외곽선으로 보여 준다. 보유 개수 뱃지는 그대로 두고, 버튼 크기와 위치, r746 물약 자동 칩의 켜짐·꺼짐 표시는 바꾸지 않는다. 글자가 바뀔 때만 쓴다. 이펙트 끄기에서도 숫자는 그대로이고 맥동은 없다. 물약 쿨 길이·사용·자동 사용·개수는 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍·실제 쿨 없음 (표시만).

## r748 방치보상 버튼 읽기
- 화룡전 방치 상자는 받을 수 있을 때 빛나고, 아직이면 남은 시간이 바로 보인다. 여기 방치보상 버튼(#idleBtn)은 모인 시간(0h 00m)만 보여 주고, 상자가 빛나는 건 10분이 지난 뒤였다. 실제로는 1분만 모여도 받을 수 있다(팝업의 「1분 이상 누적 후 수령 가능」, C.idleClaim). 마지막 1분은 초가 안 보여 대기가 읽히지 않았다.
- 이제 아직 받을 수 없으면 「남은 N초」로 기다림이 보이고, 받을 수 있으면 상자가 금색으로 밝아지며 모인 시간(1h 23m)은 그대로 둔다. 8시간 가득(MAX) 표시는 그대로다. 글자와 켜짐 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 밝기·색은 남기고 흔들림·맥동은 없다. 버튼 위치와 크기는 바꾸지 않는다.
- 방치 보상 양, 1분 수령 조건, 50% 지급, 8시간 한도는 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r749 스킬 아이콘을 누르고 있으면 이름
- 화룡전 스킬 줄은 아이콘을 누르고 있는 동안 스킬 이름이 보여, 어떤 스킬인지 바로 안다. 여기 전투 하단 스킬 줄은 아이콘만 있고, 짧게 누르면 사용, 0.5초 길게 누르면 자동 사용 제외/포함만 바뀌었다. 이름은 쓰지 않을 때나 편성 화면에 가야 보였다.
- 이제 스킬 아이콘을 누르고 있는 동안에만, 그 아이콘 위에 MapleStory 글씨와 외곽선으로 이름이 뜬다. 손을 떼면 바로 사라진다. 아이콘 크기와 자리, 드래곤 슬레이브 가운데·AUTO 오른쪽 끝 배치는 그대로다. 짧게 눌러 쓰는 동작과 그 타이밍, 길게 눌러 자동에서 빼거나 넣는 동작은 바꾸지 않는다. 표시는 이름·위치가 바뀔 때만 바꾼다. 이펙트 끄기에서는 이름만 남기고 애니메는 없다. 따로 한 번 더 탭할 필요는 없다.
- 스킬 쿨·사용·자동 시전·자동 제외 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r750 우편 아이콘 받을 메일 수
- 화룡전 우편 아이콘은 받을 우편이 있으면 숫자 뱃지가 분명하다. 여기 왼쪽 우편 아이콘(#sidemail)에도 빨간 뱃지(.dot)가 켜지지만, 알맹이 없이 펄럭이기만 해서 몇 통인지는 우편함을 열어야 알았다.
- 이제 같은 뱃지에 받을 수 있는 우편 수(지금 살아있는 메일, C.mailLive와 같은 규칙)를 MapleStory 글씨로 보여 준다. 0통이면 뱃지를 숨기고, 1통 이상이면 밝게 켠다. 글자와 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 숫자와 뱃지는 남기고 흔들림은 없다. 아이콘 크기와 자리는 그대로다.
- 우편 보상, 보관 기한, 받기/모두 받기 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r751 출석 아이콘 오늘 받을 표시
- 화룡전 출석 아이콘은 오늘 도장을 아직 안 찍었으면 뱃지가 분명하게 켜진다. 여기 왼쪽 출석 아이콘(#sideevent)에도 빨간 뱃지(.dot)가 켜지지만, 알맹이 없이 펄럭이기만 해서 오늘 받을 수 있는지가 잘 안 보였다.
- 이제 같은 뱃지를 우편(r750)과 같은 방식으로 밝게 켠다. 오늘 출석을 아직 안 받았고 28일이 끝나지 않았으면(출석판과 같은 규칙) MapleStory 글씨로 「1」을 보여 주고, 오늘 이미 받았거나 28일을 다 채우면 뱃지를 숨긴다. 글자와 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 숫자와 뱃지는 남기고 흔들림은 없다. 아이콘 크기와 자리는 그대로다.
- 출석 보상, 받기, 날짜 초기화, 28일 주기 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r752 임무 아이콘 받을 임무 수
- 화룡전 임무 아이콘은 받을 임무가 있으면 숫자 뱃지가 분명하다. 여기 오른쪽 임무 아이콘(#sidemission)에도 빨간 뱃지(.dot)가 켜지지만, 알맹이 없이 펄럭이기만 해서 몇 개인지는 임무 창을 열어야 알았다.
- 이제 같은 뱃지에 받을 수 있는 임무 수(일일·주간 완료 후 미수령, 그리고 같은 뱃지를 켜던 기존 규칙의 업적 받을 단계)를 MapleStory 글씨로 보여 준다. 0개이면 뱃지를 숨기고, 1개 이상이면 밝게 켠다. 글자와 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 숫자와 뱃지는 남기고 흔들림은 없다. 아이콘 크기와 자리, 모두 받은 뒤의 체크 표시는 그대로다.
- 임무 진행도, 받기, 보상, 일일·주간 초기화 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r753 패키지 아이콘 무료 상품 수
- 화룡전 상점 아이콘은 오늘 받을 무료 상품이 있으면 숫자 뱃지가 분명하다. 여기 왼쪽 패키지 아이콘(#sideshop)에는 뱃지 자리가 있지만 비어 있었고, 받을 수 있는지는 상점을 열거나 아래 상점 탭의 빨간 점을 봐야 알았다.
- 이제 같은 뱃지에 오늘 아직 안 받은 일일 무료 상품 수(상점이 켜던 것과 같은 규칙: 무료 상품이고 오늘 산 횟수가 한도보다 적음)를 MapleStory 글씨로 보여 준다. 0개이면 뱃지를 숨기고, 1개 이상이면 밝게 켠다. 글자와 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 숫자와 뱃지는 남기고 흔들림은 없다. 아이콘 크기와 자리는 그대로다.
- 상점 재고, 가격, 구매·한도, 보상 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r754 영지 아이콘 수확 가능 수
- 화룡전 영지 아이콘은 수확할 건물이 있으면 숫자 뱃지가 분명하다. 여기 아래 영지 탭(#navbase)과 영지 쪽 아이콘(#sidebase)에도 빨간 뱃지(.dot)가 켜지지만, 알맹이 없이 펄럭이기만 해서 금고와 광산 중 몇 곳이 준비됐는지는 영지를 열어야 알았다.
- 이제 같은 뱃지에 수확 준비가 된 건물 수(기존과 같은 규칙: 금고·광산의 보관량이 한도의 절반 이상, acc ≥ 시간당 생산×보관시간×0.5)를 MapleStory 글씨로 보여 준다. 0개이면 뱃지를 숨기고, 1개 이상이면 밝게 켠다. 글자와 표시는 바뀔 때만 바꾼다. 이펙트 끄기에서는 숫자와 뱃지는 남기고 흔들림은 없다. 아이콘 크기와 자리는 그대로다.
- 수확량, 보관 한도, 생산 속도, 업그레이드 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r755 스테이지 필드 전환 약 0.2초
- 화룡전은 스테이지가 바뀔 때 배경이 약 100–200ms로 짧게 바뀐다. 여기 필드 교차 페이드(R.fade, 초당 1.2)는 약 0.8초라 다음 스테이지로 넘어가는 느낌이 길었다.
- 이제 같은 페이드가 약 0.2초(초당 5)로 끝난다. R.fade를 기다리는 적 출현·입력·웨이브·자동 진행은 없어서, 보이는 속도만 바뀐다. 이펙트 끄기에서는 페이드 없이 바로 새 필드가 보인다. 스테이지 이름 배너는 그대로다.
- 전투 타이밍, HP, 보상, 스테이지 진행 규칙은 그대로다. 던전·탑 CLEAR/실패 카드가 닫히기 전 대기(0.9–1.1초)는 이번이 아니다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r756 던전·탑 CLEAR/실패 직후 복귀
- 화룡전은 던전이나 탑이 끝나면 결과 스탬프를 짧게 보여주고 바로 다음 화면으로 돌아간다. 여기 클리어(0.9초)와 실패(1.1초) 대기는, 이미 끝난 전투 뒤에 같은 글자가 사라진 뒤에도 조금 더 멈춰 있어서 복귀가 길어 보였다.
- 이제 성공은 약 0.6초, 실패는 약 0.8초 뒤에 자동으로 던전·탑 화면으로 돌아간다. 글자를 읽었으면 화면 아무 곳이나 탭해서 바로 넘어갈 수 있다. 탭은 필수가 아니다. 이펙트 끄기에서는 팝·페이드 없이 같은 시간 동안 글자만 보여 준다.
- 전투 길이(탑 층은 그대로 더 긴 전투), 45초 제한, 보상, 층 진행, 다음 층 도전 규칙은 그대로다. 클리어 시간 표시는 실제 대기(바로 스킵한 시간도 포함)만 빼고, 전투 시간 자체는 바꾸지 않는다. 챕터·스테이지 결과 카드(.chap.out, .vic.out)는 이번이 아니다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·복귀 대기만).

## r757 챕터·결과 카드가 사라지는 속도
- 화룡전은 챕터 소개와 결과 카드가 닫힐 때 짧은 페이드만 남기고 바로 다음 조작이 된다. 여기 챕터 카드(.chap.out, 0.5초)와 결과 카드(.vic.out, 0.4초)는 글자가 이미 닫히기 시작한 뒤에도 조금 더 남아 있었고, 그 동안 챕터 카드는 왼쪽·오른쪽 레일 클릭을 막고(.chapon) 카드 자리의 탭도 삼켰다.
- 이제 닫힘 페이드는 약 0.25초다. 페이드가 시작하는 순간부터 카드는 탭을 통과시키고, 챕터 카드는 레일을 바로 다시 연다. 이펙트 끄기에서는 페이드 없이 바로 사라진다. 챕터 카드가 떠 있는 시간(약 2.6초)과 결과 카드 자동 닫힘(약 2.3초, 고정 시 약 8초)은 그대로라서, 읽기도 전투·보상·자동 진행 타이밍도 바뀌지 않는다. 탭은 필수가 아니고, 기존처럼 카드를 탭하면 바로 닫힌다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·닫힘만).

## r758 보스 WARNING이 끝난 뒤 바로 조작
- 화룡전은 보스 WARNING을 분명히 보여 준 뒤, 사라지는 순간부터 다음 조작이 된다. 여기 경고는 1.5초 동안 보여 주는 것 자체는 맞지만, 그 다음 0.4초 페이드 동안에도 동료 필살 자동 발동·가이드·업적/전리품 알림이 경고 노드가 남을 때까지 기다렸다. 화면 탭은 원래 통과했다(pointer-events:none).
- 이제 경고가 닫히기 시작하는 순간 그 대기들은 풀리고, 페이드는 약 0.25초다. 이펙트 끄기에서는 페이드 없이 바로 사라진다. 경고가 떠 있는 1.5초, 히트 스톱, 컷인 쿨, 보스 등장과 전투 타이밍은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·닫힘만).

## r759 업적·전리품 알림이 닫힌 뒤 바로 다음 알림
- 화룡전은 업적 판과 레어 장비 카드를 충분히 보여 준 뒤, 사라지기 시작하면 다음 알림을 띄운다. 여기 업적 판(.acp, 약 2초)과 전설·신화 카드(.lcd, 약 1.8초)는 읽는 시간은 맞지만, 그 다음 0.42초 페이드 동안에도 서로가, 그리고 같은 자리의 다음 장이, 노드가 남을 때까지 기다렸다. 화면 탭은 원래 통과했다.
- 이제 닫히기 시작하는 순간 다른 종류 알림은 바로 나올 수 있고, 페이드는 약 0.25초다. 같은 자리의 다음 장은 겹치지 않게 이전 장이 사라진 뒤에 나온다. 이펙트 끄기에서는 페이드 없이 바로 사라지고 다음이 이어진다. 떠 있는 시간과 업적·뽑기·보상 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·닫힘만).

## r760 보스 VS가 닫히기 시작하면 바로 전투 UI
- 화룡전은 보스 등장 VS를 분명히 보여 준 뒤, 접히기 시작하는 순간부터 다른 전투 알림이 나와도 된다. 여기 VS는 약 1.8초 동안 제대로 보이고, 전투 틱도 1.9초 뒤에 다시 도는데, 그 다음 0.4초 셔터가 끝날 때(2.25초)까지 콤보 배너·가이드·스테이지 이동·콤보 숫자 같은 알림이 노드를 기다렸다. 화면 탭은 원래 통과했다.
- 이제 1.8초가 지나면 VS에 .out이 붙고, 그 순간 그 알림들은 다시 뜰 수 있다. 셔터는 약 0.25초다. 이펙트 끄기에서는 1.8초에 바로 사라진다. 떠 있는 시간, 전투 틱이 멈추는 1.9초, 컷인 쿨, 보스 등장과 히트 스톱은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·닫힘만).

## r761 보스 필살기 컷인이 닫히기 시작하면 바로 전투 UI
- 화룡전은 보스 필살 예고를 분명히 보여 준 뒤, 사라지기 시작하는 순간부터 다른 전투 알림이 나와도 된다. 여기 컷인(.bcut)은 약 1초 동안 제대로 보이고 그 다음 0.25초 페이드가 이미 들어 있었지만, 페이드가 끝날 때(1.25초, 대기 창은 1.3초)까지 콤보 배너와 가이드가 노드를 기다렸다. 화면 탭은 원래 통과했다.
- 이제 1초가 지나면 컷인에 .out이 붙고, 그 순간 콤보 배너와 가이드가 다시 나올 수 있다. 페이드는 약 0.25초로 그대로다. 이펙트 끄기에서는 1초에 바로 사라진다. 떠 있는 시간, 보스 등장, WARNING, 필살 예고와 전투 타이밍은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시·닫힘만).

## r762 남은 적 수가 한눈에 보이게
- 화룡전은 전투 중에 지금 웨이브와 남은 적 수가 상단에서 바로 읽힌다. 여기 스테이지 바도 「웨이브 1/3 · 적 5」를 같은 자리에 보여 주지만, 11픽셀 흰 글자라서 숫자 크기가 라벨과 같고, 보스 남은 시간처럼 윤곽이 뚜렷하지 않았다.
- 이제 그 문구가 떠 있을 때만, 같은 자리에서 글자에 윤곽을 넣고 남은 적 수만 조금 더 큰 골드 숫자로 보여 준다. 바 너비나 높이, 다른 상태(다음 웨이브, 보스 도전, 보스 남은 시간)는 그대로다. 이펙트 끄기에서도 깜빡임 없이 그 숫자가 유지된다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r763 보스 체력 층 숫자가 바로 읽히게
- 화룡전은 전투 중에 떠오르는 피해 숫자와 보스 체력이 한눈에 들어온다. 여기 피해 숫자(메이플스토리 글씨, 두꺼운 윤곽, 치명타는 더 큼)는 이미 잘 읽혀서 그대로 두었다. 대신 상단 보스 체력 바의 층 수(#hpx, 「×10」)가 이탤릭 11픽셀 흰 글자라 바 위에서 작아 보였다.
- 이제 같은 자리에, 같은 「×N」 문구로, 남은 적 수와 비슷한 15픽셀 굵은 글씨와 더 진한 윤곽으로 보여 준다. 바 위치와 10층 계산은 그대로라서 레이아웃이 흔들리지 않는다. 이펙트 끄기에서도 깜빡임 없이 그 숫자가 유지된다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r764 동료가 받는 피해 숫자가 적 피해만큼 크게
- 화룡전은 우리 편이 맞는 숫자도 적에게 넣는 숫자만큼 바로 읽힌다. 여기 적에게 넣는 숫자(19픽셀, 두꺼운 윤곽)는 이미 잘 보였지만, 동료가 받는 빨간 마이너스 숫자는 같은 글씨에 15픽셀이라 작아 보였다.
- 이제 동료가 받는 숫자도 같은 19픽셀로, 같은 빨간 그라데이션과 윤곽을 유지한 채 한 번만 그려 둔다. 합쳐진 스택(×N)도 그 크기를 따른다. 글씨가 바뀔 때만 다시 그리고, 매 프레임 추가 작업은 없다. MISS/PARRY/BLOCK, 회복, 적에게 넣는 숫자, HP와 전투 타이밍은 그대로다. 피해 숫자 끄기 설정에서도 숫자는 나오지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r765 필드 동료 체력 바가 낮을 때 색이 바뀌게
- 화룡전은 전투 중 동료 머리 위 체력 바가 줄어들면 노랑·빨강으로 바뀌어, 누가 위험한지 바로 보인다. 여기 필드 바(52×7, 금색 테두리)는 자리와 크기는 맞지만, 체력이 낮아져도 항상 초록이라 초상화의 30% 경고와 달리 위급함이 잘 안 읽혔다.
- 이제 같은 바의 초록 칸만, 체력이 50% 이하면 노랑, 30% 이하(초상화와 같은 구간)면 빨강으로 다시 칠한다. 바의 위치·크기·테두리·가득 찼을 때의 옅은 표시는 그대로다. 초록(50% 초과)일 때는 다시 그리지 않는다. 이펙트 끄기에서도 깜빡임 없이 그 색이 유지된다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r766 적 체력 바가 낮을 때 색이 바뀌게
- 화룡전은 잡몹 머리 위 체력 바도 줄어들면 색이 바뀌어, 누가 거의 죽었는지 한눈에 보인다. 여기 일반 몹 바(46×6, 맞으면 나타나고 가득일 때는 옅음)는 항상 같은 붉은색이라, 너비 말고는 위급함이 잘 안 읽혔다.
- 이제 같은 바의 칸만, 체력이 50% 이하면 더 밝은 주황빛 빨강, 30% 이하면 선명한 위급 빨강으로 다시 칠한다. 바의 위치·크기·테두리·늦게 따라오는 흰 칸은 그대로다. 50%를 넘는 바는 다시 그리지 않는다. 정예는 금색 바와 「정예」 이름 그대로이고, 보스 필드 바는 만들지 않는다. 이펙트 끄기에서도 깜빡임 없이 그 색이 유지된다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r767 정예 체력 바가 낮을 때 더 진한 금색으로
- 화룡전은 정예 머리 위 금색 체력 바도 줄어들면 색이 조금 깊어져, 정예인 것은 보이면서도 위급함이 읽힌다. 여기 정예 바(56×6, 금색, 「정예」 이름)는 자리와 금색 정체성은 맞지만, 체력이 낮아져도 항상 같은 금색이라 너비 말고는 위급함이 잘 안 읽혔다.
- 이제 같은 바의 칸만, 체력이 50% 이하면 더 진한 호박색, 30% 이하면 더 진한 주황 금색으로 다시 칠한다. 바의 위치·크기·테두리·늦게 따라오는 흰 칸과 「정예」 이름은 그대로다. 50%를 넘는 바는 다시 그리지 않는다. 일반 몹 바와 보스 필드 바는 건드리지 않는다. 이펙트 끄기에서도 깜빡임 없이 그 색이 유지된다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r768 스킬 총 피해가 전투 중에도 바로 읽히게
- 화룡전은 스킬이 여러 적을 때리면 가운데 금색 총 피해가 굵은 윤곽으로 분명히 보이고, 이펙트를 꺼도 그 자리에 그대로 있다. 여기 총 피해(.tdmg)는 같은 자리에 30픽셀 금색 숫자를 띄우지만, 윤곽이 1.2픽셀이라 전투 중에 묻히기 쉽고, 콤보 배너에 붙는 줄(.tdm)은 22픽셀에 다른 글씨였다. 이펙트 끄기에서도 커졌다가 위로 떠오르며 사라졌다.
- 이제 같은 자리, 같은 문구로, 숫자 윤곽을 더 굵게 하고 글씨를 메이플스토리로 맞춘다. 콤보 배너에 붙는 숫자도 같은 크기와 윤곽을 쓴다. 이펙트 끄기에서는 커지거나 떠오르지 않고, 떠 있는 동안 그 자리에 그대로 있다. 위치와 떠 있는 시간은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r769 스킬 총 피해가 떠오르지 않고 그 자리에서 사라지게
- 화룡전은 스킬 총 피해가 잠깐 튀어 나온 뒤 그 자리에 읽힐 때까지 있다가, 짧게 사라진다. 여기 총 피해는 처음 튀어 나오는 연출은 있지만, 그 다음부터 위로 떠오르기 시작하고 마지막 약 0.35초는 더 올라가며 흐려져서 전투 중에 읽기가 어려웠다.
- 이제 같은 자리, 같은 1.6초 동안, 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머문다. 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 이펙트 끄기에서는 이전처럼 연출 없이 그 자리에 그대로 있다. 문구, 크기, 2명 이상일 때만 나오는 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r770 킬 배너가 떠오르지 않고 그 자리에서 사라지게
- 화룡전은 더블·트리플·멀티 킬 배너가 잠깐 튀어 나온 뒤 그 자리에 읽힐 때까지 있다가 짧게 사라진다. 여기 연계 스킬 배너(.combo)는 이미 그 자리에서 유지된 뒤 흐려지지만, 킬 배너(.mkb)는 나온 뒤부터 위로 떠오르고 마지막에는 더 올라가며 사라져서 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 자리, 같은 1.2초 동안, 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머문다. 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 이펙트 끄기에서는 연출 없이 그 자리에 그대로 있다. 문구와 크기, 킬 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r771 킬 배너 글씨와 윤곽이 바로 읽히게
- 화룡전은 더블·트리플·멀티 킬 글씨가 굵은 윤곽의 금색 메이플스토리 글씨로 한눈에 들어온다. 여기 킬 배너(.mkb)는 같은 자리와 문구지만, 윤곽이 1.5픽셀이라 전투 중에 묻히기 쉽고, 멀티 킬만 나중에 28픽셀로 줄어 트리플(30픽셀)보다 작아 보였다.
- 이제 같은 자리, 같은 문구로, 숫자 윤곽을 더 굵게 한다. 멀티 킬은 다시 34픽셀로, 다른 킬보다 작지 않게 두고 배수는 18픽셀로 맞춘다. 화면 너비를 넘치지 않고, 피해를 피하는 위치도 그대로다. 이펙트 끄기에서는 이전처럼 연출 없이 그 자리에 그대로 있다. 떠 있는 시간과 킬 규칙은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r772 연계기 배너 글씨가 바로 읽히게
- 화룡전은 두 동료가 함께 쓰는 연계기 배너의 작은 글씨도 윤곽이 있어 전투 중에 바로 읽힌다. 여기 연계기 배너(.combo)는 같은 자리에 「연계기」가 12픽셀, 두 동료 이름이 11픽셀이라 윤곽이 거의 없었고, 실제로 그려지는 판에서는 이름 줄이 9픽셀까지 작아졌다. 이펙트 끄기에서도 위에서 접히며 등장하는 연출이 그대로였다.
- 이제 같은 자리, 같은 1.5초 동안, 「연계기」는 15픽셀, 동료 이름은 14픽셀(판에서는 13픽셀)로 조금 더 크게, 메이플스토리 글씨와 더 굵은 윤곽으로 보여 준다. 화면 너비(390픽셀)를 넘치지 않고, 위치와 사라지는 방식, 나오는 규칙은 그대로다. 이펙트 끄기에서는 접히거나 미끄러지지 않고 그 자리에 그대로 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r773 스킬 이름 태그가 바로 읽히게
- 화룡전은 스킬을 쓰는 순간 캐릭터 위에 이름 태그가 굵은 글씨로 그 자리에 보이다가 짧게 사라진다. 여기 태그(.sktag)는 11픽셀에 윤곽이 거의 없고, 마지막에는 위로 떠오르며 흐려져서 전투 중에 읽기가 어려웠다.
- 이제 같은 자리, 같은 1.25초 동안, 글씨를 14픽셀 메이플스토리로 조금 더 크게 하고 윤곽을 더 굵게 한다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다 약 0.25초 동안 제자리에서 흐려진다. 화면 가장자리에서는 잘리지 않게 살짝 안쪽으로 맞춘다. 저사양·이펙트 끄기에서는 연출 없이 그 자리에 그대로 있다가 같은 시간에 사라진다. 나오는 규칙과 스킬 독, 길게 눌러 보는 이름은 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r774 웨이브 클리어·다음 웨이브가 그 자리에 읽히게
- 화룡전은 웨이브를 클리어하거나 다음 웨이브로 넘어갈 때, 가운데 리본 글씨가 굵은 윤곽으로 그 자리에 보이다가 짧게 사라진다. 여기 리본(.wvb.wrib, WAVE CLEAR / NEXT WAVE / WAVE)은 같은 자리와 1.15초지만, 글씨 윤곽이 얇고, 약 0.6초부터 흐려지며 위로 떠올라서 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 자리, 같은 1.15초 동안, 메이플스토리 글씨 윤곽을 더 굵게 한다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 먼저 사라질 때도 같은 자리에서 0.2초 동안 흐려지고, 나오는 규칙과 웨이브 시간은 그대로다. 이펙트 끄기에서는 연출 없이 그 자리에 그대로 있다가 같은 시간에 사라진다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r775 피버 배너가 떠오르지 않고 그 자리에 읽히게
- 화룡전은 피버가 터질 때 가운데 글씨가 굵은 윤곽으로 그 자리에 보이다가 짧게 사라진다. 여기 피버 배너(.fevban)는 같은 자리와 1.4초, 40픽셀이지만, 윤곽이 한쪽으로만 두껍고 마지막에는 위로 떠오르며 흐려져서 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임이 그대로였다. 광폭화 배너(.enrb)는 이미 그 자리에서 유지된 뒤 흐려지므로, 이번엔 더 약한 피버 배너만 손본다.
- 이제 같은 자리, 같은 1.4초 동안, 글씨 윤곽을 사방으로 더 굵게 하고 설명 글씨도 조금 더 크게 한다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 나오는 규칙과 피버 효과, 광폭화 배너와 보스 광폭 표시는 그대로다. 이펙트 끄기에서는 연출 없이 그 자리에 그대로 있다가 같은 시간에 사라진다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r776 광폭화 글씨가 바로 읽히게
- 화룡전은 보스가 광폭화할 때 가운데 글씨가 사방으로 굵은 윤곽이 있어 전투 중에도 바로 읽힌다. 여기 광폭화 배너(.enrb)는 같은 자리와 1.4초, 40픽셀이고 그 자리에서 사라지지만, 윤곽이 아래로만 3픽셀이라 바쁜 화면에서 묻히기 쉽고, 이펙트 끄기에서도 커졌다가 줄어드는 연출이 그대로였다.
- 이제 같은 자리, 같은 1.4초 동안, 글씨 윤곽을 사방으로 더 굵게 하고 설명 글씨도 메이플스토리로 조금 더 크게 한다. 나오는 규칙과 보스 광폭 상태, 이름 옆 「광폭」 표시는 그대로다. 이펙트 끄기에서는 커지거나 줄어들지 않고 그 자리에 그대로 있다가 같은 시간에 사라진다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r777 격파 도장이 바로 읽히게
- 화룡전은 보스를 쓰러뜨리면 격파 도장의 글씨가 굵은 윤곽으로 그 자리에 보이다가 짧게 사라진다. 여기 격파 도장(.bsht)은 같은 자리와 1.7초이고, 이미 그 자리에서 흐려지지만, 「격파!」 윤곽 옆에 한쪽으로만 그림자가 있고 보스 이름 줄은 윤곽이 거의 없다. 이펙트 끄기에서도 잠깐 기다렸다가 나타났다가 다시 흐려졌다.
- 이제 같은 자리, 같은 1.7초 동안, 「격파!」 윤곽을 사방으로 맞추고 이름 줄에도 윤곽을 넣는다. 나오는 규칙과 보스 위치, 도장 그림은 그대로다. 이펙트 끄기·저사양에서는 커지거나 기다리지 않고 그 자리에 그대로 있다가 같은 시간에 사라진다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r778 회피·방어 글씨가 그 자리에서 바로 읽히게
- 화룡전은 동료가 피하거나 막을 때 MISS·PARRY·BLOCK 글씨가 굵은 윤곽과 선명한 색으로 그 자리에 보이다가 짧게 사라진다. 여기 적에게 넣는 숫자와 동료가 받는 숫자(19픽셀)는 이미 잘 보이지만, 이 글씨는 같은 크기에 MISS가 회색이라 묻히기 쉽고, 마지막까지 위로 떠오르며 흐려져서 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 19픽셀, 같은 약 1초 동안, MISS는 금색, PARRY는 황금, BLOCK은 더 밝은 청록으로, 윤곽을 더 진하게 한 번만 그려 둔다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 제자리에서 흐려진다. 나오는 규칙과 피해 숫자는 그대로다. 이펙트 끄기·저사양에서는 떠오르지 않고 그 자리에 있다. 피해 숫자 끄기 설정에서도 글씨는 나오지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r779 회복 숫자가 전투 중에도 바로 읽히게
- 화룡전은 회복 숫자가 공격 숫자와 같은 크기의 선명한 초록 글씨로, 그 자리에 보이다가 짧게 사라진다. 여기 적에게 넣는 숫자와 동료가 받는 숫자(19픽셀)는 이미 잘 보이지만, 회복 숫자는 17픽셀에 연한 초록이라 전투 중에 묻히기 쉽고, 마지막까지 위로 떠오르며 흐려졌다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 자리, 같은 1초 동안, 회복 숫자도 19픽셀 메이플스토리로 맞추고 초록을 더 선명하게, 윤곽을 더 진하게 한 번만 그려 둔다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 제자리에서 흐려진다. 회복량과 합쳐 보여주는 방식, 나오는 규칙은 그대로다. 이펙트 끄기·저사양에서는 떠오르지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r780 회피·공격 저지 글씨가 그 자리에서 바로 읽히게
- 화룡전은 붉은 장판을 피하거나 보스의 공격을 끊었을 때, 회피·공격 저지 글씨가 굵은 윤곽과 선명한 색으로 그 자리에 보이다가 짧게 사라진다. 여기 글씨는 16픽셀에 회피가 연한 색이라 전투 중에 묻히기 쉽고, 마지막까지 위로 떠오르며 흐려졌다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 자리, 같은 1초 동안, 19픽셀 메이플스토리로 맞추고 회피는 금색, 공격 저지는 밝은 청록으로, 윤곽을 더 진하게 한 번만 그려 둔다. 처음 위치에서 머물다, 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 피하고 끊는 규칙과 동료가 움직이는 방식은 그대로다. 이펙트 끄기·저사양에서는 떠오르지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r781 정예 출현 글씨가 그 자리에서 바로 읽히게
- 화룡전은 정예가 나올 때 위쪽 짧은 띠의 글씨가 굵은 윤곽과 선명한 금색으로 그 자리에 보이다가 짧게 사라진다. 여기 브레이크 글씨(BREAK!)는 이미 크고 윤곽이 있어 잘 보이지만, 정예 출현 띠는 13픽셀에 윤곽이 얇고, 처음 살짝 위에서 미끄러져 들어와 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임이 그대로였다.
- 이제 같은 자리, 같은 1.6초 동안, 글씨를 15픽셀 메이플스토리로 조금 더 크게 하고 금색과 윤곽을 더 진하게 한 번만 그려 둔다. 미끄러지지 않고 그 자리에 머물다, 사라질 때만 제자리에서 흐려진다. 정예가 나오는 규칙과 처치 보상 4배, 보스전에서 이 띠가 나오지 않는 규칙은 그대로다. 이펙트 끄기·저사양에서는 미끄러지지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r782 정예 처치 글씨가 그 자리에서 바로 읽히게
- 화룡전은 정예를 쓰러뜨렸을 때 금색 글씨가 굵은 윤곽으로 그 자리에 보이다가 짧게 사라진다. 여기 정예 처치 글씨는 17픽셀에, 마지막까지 위로 26픽셀 떠오르며 흐려져서 전투 중에 읽기가 어려웠다. 이펙트 끄기에서도 그 움직임과 커졌다가 줄어드는 연출이 그대로였다.
- 이제 같은 자리, 같은 1.3초 동안, 「정예 처치!」를 19픽셀 메이플스토리로 맞추고 금색과 윤곽을 더 진하게 한 번만 그려 둔다. 골드·오브 줄도 조금 더 크게 한다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 약 0.3초 동안 제자리에서 흐려진다. 정예가 나오는 규칙과 처치 보상은 그대로다. 이펙트 끄기·저사양에서는 떠오르거나 커지지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r783 이펙트 끄기에서 브레이크 글씨가 커지지 않게
- 화룡전은 이펙트를 끄면 브레이크 글씨가 커졌다 줄어들지 않고, 같은 시간 동안 그 자리에 보이다가 짧게 사라진다. 여기 브레이크 글씨(BREAK!)는 이미 크고 윤곽이 있으며, 보스 위치를 따라가고, 마지막 약 0.3초는 제자리에서 흐려진다. 하지만 이펙트 끄기·저사양에서도 처음 잠깐 커졌다가 줄어드는 연출이 그대로였다.
- 이제 이펙트를 켠 모습과 떠 있는 1.3초, 사라지는 타이밍, 보스를 따라가는 위치는 그대로 두고, 이펙트 끄기·저사양에서만 커지지 않고 그 자리에 있다. 그로기와 브레이크 규칙, 게이지와 그로기 안내는 그대로다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r784 기술 저지·저항 글씨가 그 자리에서 바로 읽히게
- 화룡전은 적의 기술을 끊거나 적이 버틸 때, 기술 저지·저항 글씨가 굵은 윤곽과 선명한 색으로 그 자리에 보이다가 짧게 사라진다. 여기 글씨는 15픽셀에 기술 저지가 연한 색이라 전투 중에 묻히기 쉽고, 마지막까지 살짝 위로 떠오르며 흐려졌다. 이펙트 끄기에서도 그 움직임과 커졌다가 줄어드는 연출이 그대로였다.
- 이제 같은 자리, 같은 약 1.1초 동안, 16픽셀 메이플스토리로 맞추고 기술 저지는 밝은 청록, 저항은 금색으로, 윤곽을 더 진하게 한 번만 그려 둔다. 처음의 짧은 연출은 그대로 두고 그 뒤에는 그 자리에 머물다, 사라질 때만 약 0.25초 동안 제자리에서 흐려진다. 끊고 버티는 규칙과, 기술이 나온다는 경고 글씨는 그대로다. 이펙트 끄기·저사양에서는 떠오르거나 커지지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r785 게이지 그로기·브레이크 임박 글씨가 바로 읽히게
- 화룡전은 보스 브레이크 게이지 안의 그로기·임박 글씨가 굵은 윤곽과 선명한 색으로 게이지 안에 바로 보인다. 여기 글씨는 8.5픽셀에 연한 분홍·크림색이라 가느다란 게이지 안에서 묻히기 쉽고, 그로기 직전과 보통 브레이크가 같은 색이라 구분이 어려웠다.
- 이제 같은 자리, 같은 게이지 크기와 타이밍으로, 9픽셀 메이플스토리로 맞추고 그로기는 붉은 산호색, 임박은 밝은 금색, 브레이크는 크림 금색으로, 윤곽을 더 가지런하고 진하게 한 번만 그려 둔다. 게이지가 나오고 차는 규칙, 보스 위치, 아래 그로기 안내 줄은 그대로다. 이펙트 끄기·저사양에서도 움직이거나 커지지 않고 그 자리에 있다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r786 그로기 안내 줄이 바로 읽히게
- 화룡전은 보스가 그로기에 들어갔을 때, 게이지 아래 짧은 안내 줄이 굵은 윤곽과 선명한 색으로 그 자리에 보이다가 그로기가 끝나기 전에 짧게 사라진다. 여기 글씨는 10픽셀에 피해 안내는 윤곽이 없고, 그로기 글씨도 단색이라 가느다란 줄 안에서 묻히기 쉬웠다.
- 이제 같은 자리, 같은 14픽셀 높이의 줄과 나타나는 타이밍으로, 11픽셀 메이플스토리로 맞추고 그로기는 금색, 피해 안내는 크림색으로, 윤곽을 가지런하고 진하게 한 번만 그려 둔다. 글씨는 기존 줄 안에 맞춰 두고, 줄의 크기와 위치, 그로기 규칙과 피해 배율, 보스 위치는 그대로다. 이펙트 끄기·저사양에서도 커지거나 움직이지 않고, 같은 속도로 나타났다가 사라진다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r787 강한 공격만 짧게 묵직하게
- 화룡전은 평타가 가볍게 지나고, 치명타·스킬·필살기가 맞을 때만 화면이 짧게 멈칫하고 한쪽으로 살짝 눌렸다가 돌아온다. 여기 평타는 이미 가벼운데, 강한 공격도 화면이 무작위로 흔들릴 뿐 묵직한 느낌이 약했고, 이펙트 끄기에서도 흔들림과 번쩍임이 남았다.
- 이제 치명타·스킬·필살기가 맞을 때만 화면이 짧게 멈칫하고 아래로 살짝 눌렸다가 돌아온다. 평타는 그대로 가볍다. 여러 대가 한 번에 맞아도 한 번만 먹고, 배속을 켜면 그만큼 짧게 끝난다. 데미지와 전투 진행, 보스 연출은 그대로다. 이펙트 끄기·저사양에서는 흔들리거나 번쩍이거나 밀리지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r788 필살기 화면 흔들림이 짧게 남고 바로 가라앉게
- 화룡전은 필살기가 맞을 때 화면이 한 번 묵직하게 눌리며, 남은 흔들림은 짧게 있다가 바로 가라앉는다. 여기 드래곤 슬레이브와 기가 슬레이브는 이미 가장 큰 연출인데, 화면이 26~30픽셀이나 무작위로 흔들려 아래로 눌리는 느낌이 묻혔다.
- 이제 필살기의 번쩍임과 이펙트, 보스 연출은 그대로 두고, 무작위 흔들림만 14픽셀 정도로 남겼다가 약 0.25초 만에 가라앉힌다. 아래로 눌리는 느낌이 더 잘 보이고, 필살기는 여전히 전투에서 가장 큰 순간이다. 이펙트 끄기·저사양에서는 흔들리거나 밀리지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r789 필살기 번쩍임이 짧고 선명하게
- 화룡전은 필살기가 맞을 때 화면이 한 번 밝게 번쩍이고 바로 가라앉는다. 여기 드래곤 슬레이브와 기가 슬레이브는 이미 가장 큰 연출인데, 화면 전체가 약 0.25초 동안 짙게 덮였고, 같은 시전 안의 다른 번쩍임이 이어져 오래 번쩍이거나 여러 번 깜빡일 수 있었다. 치명타는 번쩍임이 없었다.
- 이제 필살기가 맞는 순간의 화면 번쩍임은 짧게 한 번만 밝았다가 약 0.1초 만에 가라앉는다. 같은 시전 안의 작은 전체 화면 번쩍임은 겹치지 않게 줄였다. 빔과 폭발, 보스 연출은 그대로다. 치명타는 아주 약하게, 맞은 자리만 짧게 빛나고, 연속 치명타가 깜빡이지 않게 간격을 둔다. 이펙트 끄기·저사양에서는 번쩍이지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r790 타격 효과음이 세기별로 나뉘게
- 화룡전은 기본 타격, 치명타, 스킬, 필살기가 맞을 때 소리가 분명히 다르다. 여기는 이미 기본 타격과 치명타 효과음, 드래곤 슬레이브 시전 때의 기합과 울림이 있었지만, 스킬이 맞을 때는 뭉개진 소리가 나고, 필살기가 맞는 순간에는 같은 스킬 타격음이 여러 대상에 겹쳤다.
- 이제 기본 타격과 치명타 소리는 그대로 두고, 스킬이 맞을 때는 조금 더 묵직하고 또렷한 타격음이 난다. 드래곤 슬레이브와 기가 슬레이브가 맞는 순간에는, 화면이 아래로 눌리는 것과 같은 타이밍에 전용 타격음이 한 번 울린다. 여러 대상이나 빠른 배속에서도 소리가 쌓이거나 깨지지 않게 간격을 두었고, 효과음을 끄면 나지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r791 스킬 속성별 타격음
- 화룡전은 불, 얼음, 번개처럼 속성이 다른 스킬이 맞을 때 타격음도 다르게 들린다. 여기는 스킬이 맞을 때 같은 타격음이 나서, 파이어볼과 프리즈 애로우, 썬더 볼트가 소리만으로는 구분이 안 됐다.
- 이제 스킬이 맞을 때의 묵직한 타격음은 그대로 두고, 그 위에 속성만 짧게 덧입힌다. 불은 타오르는 소리, 얼음은 깨지는 소리, 번개는 짧게 튀는 소리이고, 독·매혹·암흑·신성·검격·방패 같은 다른 스킬도 각각 짧게 구분이 된다. 속성이 없는 타격은 기존 스킬 타격음 그대로다. 드래곤 슬레이브와 기가 슬레이브의 전용 타격음은 바꾸지 않았다. 효과음을 끄면 나지 않는다.
- 소모·저장 규칙·HP·권장 전투력·전투 타이밍 없음 (표시만).

## r792 동료마다 기본 타격이 다르게
- 화룡전은 같은 편이어도 누가 때렸는지 타격의 빛과 소리로 구분이 된다. 여기는 이미 검·마법·활의 휘두르는 소리는 나뉘고, 무기 궤적도 다르지만, 기본 타격이 맞을 때의 불꽃과 타격음은 물리와 마법 두 가지뿐이라 리나, 가우리, 젤가디스, 아멜리아가 맞아도 느낌이 비슷했다.
- 이제 기본 타격이 맞을 때, 기존 타격음은 그대로 두고 동료마다 작은 불꽃과 짧은 소리를 덧입힌다. 리나는 불꽃색, 가우리는 금빛 검흔, 젤가디스는 보랏빛 검흔, 아멜리아는 부드러운 빛, 리라는 뾰족한 초록 섬광처럼 무기와 성격이 드러난다. 스킬과 필살기 타격음은 그대로다. 이펙트나 효과음을 끄면 덧입힌 불꽃과 소리는 나지 않는다.
- 소모·저장 규칙·HP·권장 전투력·공격 속도·전투 타이밍 없음 (표시만).

## r793 동료마다 휘두르는 소리가 다르게
- 화룡전은 누가 칼을 휘두르거나 마법을 쓰는지만 들어도 구분이 된다. 여기는 이미 검·마법·활 세 가지로 나뉘어 있었지만, 가우리와 젤가디스, 피피의 휘두르는 소리는 같았고, 리나·아멜리아·제로스 같은 시전음도 서로 비슷했다.
- 이제 기존의 휘두르거나 시전하는 소리는 그대로 두고, 그 위에 동료마다 짧은 빛깔만 덧입힌다. 가우리는 금빛 검기, 젤가디스는 보랏빛 검기, 피피는 가벼운 쌍검, 리나는 불꽃 시전처럼 들린다. 적이나 보스가 휘두르는 소리, 스킬과 필살기 타격음은 그대로다. 효과음을 끄면 나지 않는다.
- 소모·저장 규칙·HP·권장 전투력·공격 속도·전투 타이밍 없음 (표시만).

## r794 동료마다 맞는 반응이 다르게
- 화룡전은 누가 맞았는지도 빛과 소리로 구분이 된다. 여기는 이미 기본 타격과 휘두르는 소리는 동료마다 달라졌지만, 맞았을 때는 누구나 같은 붉은 번쩍임과 같은 신음이었다.
- 이제 맞았을 때의 기존 신음과 움찔은 그대로 두고, 그 위에 동료마다 짧은 빛과 소리를 덧입힌다. 리나는 불꽃색, 가우리는 금빛, 젤가디스는 보랏빛, 아멜리아는 부드러운 빛처럼, 때릴 때와 같은 빛깔이다. 피하기·막기·받아치기는 그대로다. 이펙트나 효과음을 끄면 덧입힌 빛과 소리는 나지 않는다.
- 소모·저장 규칙·HP·권장 전투력·공격 속도·전투 타이밍 없음 (표시만).

## r795 회복 빛과 소리가 출처마다 다르게
- 화룡전은 누가 회복했는지도 빛과 소리로 구분이 된다. 여기는 이미 타격·휘두르기·맞는 반응은 동료마다 달라졌지만, 아멜리아와 세라의 회복, 리커버리, 회복 물약은 같은 초록 빛과 같은 종소리였고, 동료가 회복할 때는 소리도 없었다.
- 이제 기존의 회복 종소리와 초록 빛, 회복 숫자는 그대로 두고, 그 위에 출처마다 짧은 빛과 소리를 덧입힌다. 아멜리아는 부드러운 크림빛, 세라는 성스러운 초록, 리커버리는 맑은 민트, 물약은 붉은 기운이다. 이펙트나 효과음을 끄면 덧입힌 빛과 소리는 나지 않는다.
- 소모·저장 규칙·HP·회복량·권장 전투력·공격 속도·전투 타이밍 없음 (표시만).

## r796 동료 필살기 빛과 소리가 캐릭터마다 다르게
- 화룡전은 동료 필살기가 맞을 때도 누가 썼는지 빛과 소리로 바로 읽힌다. 여기는 이미 기본 타격·휘두르기·맞는 반응·회복이 캐릭터마다 다르게 입혀져 있지만, 동료 필살기가 적에게 닿는 순간은 모두 같은 청록빛 고리와 같은 스킬 타격음이었다. 리나  Inverse의 드래곤 슬레이브는 그대로 가장 큰 한 방으로 두고, 그 아래 단계의 동료 필살기에만 짧은 빛과 소리를 덧입힌다.
- 이제 기존의 스킬 타격음과 화면 연출은 그대로 두고, 그 위에 캐릭터마다 짧은 빛과 소리를 덧입힌다. 가우리는 밝은 금빛 칼날, 젤가디스는 보랏빛 파편, 제라스는 깊은 보라 별, 레아는 붉은 불꽃, 리라는 연두 다이아, 보린은 투박한 황토, 카에데는 장밋빛 칼날, 피프는 옅은 쌍점, 노엘은 냉기 푸른 별이다. 아멜리아와 세라의 필살기 회복은 기존의 회복 종소리를 그대로 쓰고, 조금 더 넓은 빛만 덧입힌다. 드래곤 슬레이브보다 빛도, 흔들림도, 소리도 한 단계 작게 유지한다. 이펙트나 효과음을 끄면 덧입힌 빛과 소리는 나지 않는다.
- 소모·저장 규칙·HP·필살기 게이지·권장 전투력·공격 속도·전투 타이밍 없음 (표시만).

## r797 던전·탑 전투 입장과 복귀가 바로 전환
- 화룡전은 던전이나 탑에 들어가면 화면이 바로 전투 배경으로 바뀐다. 여기는 스테이지가 바뀔 때의 짧은 페이드(약 0.2초)가 던전·탑·전직 시련에 들어가고 나올 때도 그대로 쓰여, 메뉴가 사라진 뒤에도 이전 들판이 잠깐 남아 있었다.
- 이제 던전·무한의 탑·전직 시련에 들어가거나 나올 때는 배경이 바로 바뀐다. 일반 스테이지가 바뀌는 짧은 페이드와 보스 WARNING·VS 연출은 그대로 둔다. 이펙트를 끄면 원래부터 바로 바뀐다.
- 소모·저장 규칙·HP·전투 시간·보상 없음 (표시만).

## r798 던전·탑 화면이 전투 후에 바로 다시 열린다
- 화룡전은 던전이나 탑 전투가 끝나면 목록 화면이 바로 다시 뜬다. 여기는 메뉴를 열 때 아주 짧은 페이드(0.15초)를 쓰고 있는데, 클리어나 실패 뒤에 던전·탑 화면이 다시 열릴 때도 그 페이드가 그대로 들어가 한 박자 늦게 보였다.
- 이제 던전·무한의 탑(같은 길로 화면이 다시 열리는 전직 시련 포함)에서 전투가 끝난 뒤에 목록이 돌아올 때는 바로 나타난다. 평소에 메뉴를 열 때의 짧은 페이드는 그대로 둔다. 이펙트를 끄면 원래부터 바로 나타난다.
- 소모·저장 규칙·HP·CLEAR 대기·전투 시간·보상 없음 (표시만).

## r799 던전·탑 전투 중 콤보와 보스 연출이 다시 보인다
- 화룡전은 던전이나 탑에 들어가면 전투 UI가 바로 보인다. 여기는 월드 보스에 들어갈 때는 메뉴 가림을 풀지만, 던전·무한의 탑·보스 러시·전직 시련은 메뉴를 닫은 뒤에도 그 가림이 남아, 콤보와 보스 WARNING·VS가 전투 내내 숨겨져 있었다.
- 이제 그 전투에 들어가면 콤보와 보스 연출이 다시 보인다. 전투가 끝나 목록 화면이 다시 열리면 메뉴를 가리는 처리는 다시 켜지고, 평소에 메뉴를 열고 닫을 때는 그대로다.
- 소모·저장 규칙·HP·전투 시간·보상 없음 (표시만).

## r800 보스 러시가 끝나면 도전 목록이 다시 열린다
- 화룡전은 보스 러시가 끝나도 도전 목록으로 돌아온다. 여기는 던전이나 탑은 이미 목록이 다시 열리지만, 보스 러시는 타임 업 뒤에 들판으로 떨어져 목록을 다시 찾아 들어가야 했다.
- 이제 보스 러시가 끝나면 기존의 결과 카드는 그대로 두고, 그 아래에 도전 목록이 바로 다시 열린다. 결과 카드를 가리거나 일찍 닫지 않고, 보상 받기 버튼도 그대로다. 평소에 메뉴를 여는 방식은 바꾸지 않는다.
- 소모·저장 규칙·점수·입장 횟수·보상·HP·전투 시간 없음 (표시만).

## r801 월드 보스가 끝나면 도전 화면이 다시 열린다
- 화룡전은 월드 보스가 끝나도 월드 보스 화면으로 돌아온다. 여기는 토벌 종료 보상 창만 뜨고 들판에 남아, 목록을 다시 찾아 들어가야 했다.
- 이제 기존의 토벌 종료 창은 그대로 두고, 그 아래에 월드 보스 화면이 바로 다시 열린다. 결과 창을 가리거나 일찍 닫지 않고, 터치로 닫기와 자동 닫힘도 그대로다. 평소에 메뉴를 여는 방식은 바꾸지 않는다.
- 소모·저장 규칙·입장 횟수·피해 기록·보상·HP·전투 시간 없음 (표시만).

## r802 메뉴·HUD 버튼을 누르면 바로 들어간다
- 화룡전은 버튼을 누르는 순간 바로 쏙 들어간다. 여기는 이미 누르는 효과가 있고 딜레이도 줄여 두었지만, 그 움직임이 0.08초 동안 서서히 들어가 한 박자 늦게 느껴졌다.
- 이제 하단 메뉴, 사이드, 알약 버튼, 스킬 슬롯 같은 주요 버튼을 누르면 바로 들어간다. 손을 뗄 때의 짧은 탄력과 반짝임은 그대로 두고, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r803 목록과 지도 칸을 누르면 바로 들어간다
- 화룡전은 설정 줄이나 지도 칸도 누르는 순간 바로 쏙 들어간다. 여기는 이미 눌린 모습이 있지만, 주요 버튼과 달리 0.08초 동안 서서히 들어가 한 박자 늦게 느껴졌다.
- 이제 설정 줄, 지도 칸, 목록의 칩과 토글도 누르면 바로 들어간다. 넓은 줄은 조금만 줄어 목록이 튀지 않고, 손을 뗄 때의 짧은 탄력과 스크롤할 때 취소되는 처리, 메뉴 아이콘의 반짝임은 그대로다. 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r804 버튼을 떼면 더 짧고 탄탄하게 돌아온다
- 화룡전은 손을 떼면 버튼이 짧고 탄탄하게 제자리로 돌아온다. 여기는 눌렀다 뗄 때 0.22초 동안 꽤 크게 튀어, 한 박자 느슨했다.
- 이제 주요 버튼과 목록·지도 칸은 약 0.13초, 더 작은 탄력으로 돌아온다. 넓은 줄은 조금만 줄어 목록이 튀지 않고, 메뉴 아이콘의 반짝임과 스크롤할 때 취소되는 처리는 그대로다. 이펙트를 끄면 움직임 없이 바로 제자리로 돌아온다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r805 화면 탭도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 상점·가방·도감 같은 화면 위의 탭도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 주요 버튼과 목록은 그렇게 됐지만, 탭은 눌린 모습이 없거나 0.12초 동안 서서히 움직였다.
- 이제 강화·도감·상점·가방·소환·유물·메일·던전 등의 탭도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 선택된 탭의 살짝 올라간 위치는 그대로다. 메뉴 아이콘의 반짝임과 스크롤할 때 취소되는 처리는 그대로고, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r806 가방·도감 칸도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 가방이나 도감의 칸도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 탭한 칸만 살짝 줄어들 뿐, 누르는 즉시 들어가는 느낌이 약했고 뗄 때의 탄력도 없었다.
- 이제 가방·도감의 칸도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 칸이 작아 격자 전체가 튀지 않고, 목록을 스크롤하면 눌림이 취소된다. 아이템 정보 보기와 메뉴 아이콘의 반짝임은 그대로며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r807 편성 카드와 기보 칸도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 파티 편성 카드나 기보 칸도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 커서는 바뀌지만 눌린 모습이 없었다.
- 이제 편성 카드와 기보 칸도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 카드가 커서 조금만 줄어 목록이 튀지 않고, 목록을 스크롤하면 눌림이 취소된다. 기보 칸 자체의 모습과 강화 버튼, 카드를 탭해 출전하는 동작은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r808 장비 칸과 진형 칸도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 장비 칸이나 파티 진형 칸도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 선택 테두리나 커서만 바뀌고, 눌린 느낌이 약했다.
- 이제 장비 칸과 진형 칸도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 칸 크기에 맞게 조금만 줄어 격자나 진형이 튀지 않고, 목록을 스크롤하면 눌림이 취소된다. 장비 상세와 출전 해제, 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·버튼 동작·배치 없음 (표시만).

## r809 상점 칸과 던전 입장 카드도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 상점 상품이나 던전 입장 카드도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 구매 버튼만 눌린 느낌이 있고, 칸이나 입장 카드 자체는 반응이 약했다.
- 이제 일일 특가·보석·골드·우정 상점 칸과 던전 입장 카드도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 큰 입장 카드는 조금만 줄어 배치가 튀지 않고, 선택된 카드의 살짝 올라간 위치는 그대로다. 목록을 스크롤하면 눌림이 취소되고, 구매·확인 창·소환 동작과 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·가격·구매·소환 동작·배치 없음 (표시만).

## r810 펫 칸과 칭호 줄도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 펫 칸이나 칭호 목록 줄도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 장착 버튼만 눌린 느낌이 있고, 칸이나 줄 자체는 반응이 약했다.
- 이제 펫 칸과 칭호 줄도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 넓은 칭호 줄은 조금만 줄어 목록이 튀지 않고, 목록을 스크롤하면 눌림이 취소된다. 펫·칭호 장착과 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·능력치·장착 동작·배치 없음 (표시만).

## r811 소환 결과 카드도 뒤집힌 뒤에만 누르면 들어가고 짧게 돌아온다
- 화룡전은 뽑기 결과 카드도 앞면이 나온 뒤에 누르면 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 카드를 눌러 자세한 정보를 볼 수는 있지만, 뒤집히는 움직임과 겹치지 않게 눌린 느낌이 없었다.
- 이제 앞면이 다 나온 소환 결과 카드도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 뒤집히는 움직임이 끝날 때까지는 그대로 두고, 카드 자체의 뒤집힘 표현은 건드리지 않는다. 목록을 스크롤하면 눌림이 취소되고, 카드를 눌러 자세한 정보를 보는 동작과 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·소환 확률·비용·공개 순서와 타이밍·배치 없음 (표시만).

## r812 인연 카드도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 동료 인연 목록의 카드도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 카드를 눌러 고를 수는 있지만, 눌린 느낌이 없었다. 리나의 영지 건물 줄과 장면 칩은 이미 같은 즉시 눌림과 짧은 탄력이 있다.
- 이제 인연 카드도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 선택된 카드의 빛나는 테두리는 그대로다. 가로 목록을 쓸면 눌림이 취소되고, 카드를 눌러 고르거나 선물을 주는 동작과 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·능력치·건물 강화·인연 보상·배치 없음 (표시만).

## r813 인연 선물 칸도 누르면 바로 들어가고 짧게 돌아온다
- 화룡전은 인연 선물을 고르는 칸도 누르는 순간 바로 들어가고, 손을 떼면 짧고 탄탄하게 돌아온다. 여기는 칸을 눌러 선물을 줄 수는 있지만, 눌린 느낌이 없었다.
- 이제 인연 선물 칸도 누르면 바로 살짝 들어가고, 약 0.13초의 작은 탄력으로 돌아온다. 오늘은 더 줄 수 없거나 재화가 부족한 칸의 흐린 모습은 그대로다. 화면을 세로로 스크롤하면 눌림이 취소되고, 칸을 눌러 선물을 주는 동작과 메뉴 아이콘의 반짝임은 그대로이며, 이펙트를 끄면 움직임 없이 눌린 모습만 보인다.
- 소모·저장 규칙·HP·능력치·인연 보상·선물 비용·배치 없음 (표시만).

## r814 메뉴 화면이 더 짧게 들어온다
- 화룡전은 메뉴를 열 때 약 0.1초 만에 화면이 들어온다. 여기는 지도·설정·소환 같은 전체 화면이 0.15초 동안 서서히 나타나, 한 박자 늦게 느껴졌다.
- 이제 그 화면은 약 0.1초 만에 들어온다. 닫기는 기존처럼 즉시이고, 던전·탑 전투가 끝난 뒤 목록이 바로 돌아오는 처리와 보스 등장 연출은 그대로다. 이펙트를 끄면 원래부터 바로 나타난다.
- 소모·저장 규칙·HP·전투 시간·보상·배치 없음 (표시만).

## r815 하단 시트가 더 짧게 열리고 닫힌다
- 화룡전은 장비나 훈련 같은 하단 메뉴도 약 0.1초 만에 열리고 닫힌다. 여기는 그 시트가 0.15초 동안 움직여, 한 박자 늦게 느껴졌다.
- 이제 장비·마력 수련·일일 지령 같은 하단 시트도 약 0.1초 만에 열리고 닫힌다. 닫히는 동안 시트를 눌러도 잘못 동작하지 않고, 이펙트를 끄면 원래부터 바로 바뀐다. 절전 화면과 보상 창의 짧은 대기는 그대로다.
- 소모·저장 규칙·HP·전투 시간·보상·배치 없음 (표시만).

## r816 채팅과 공지 창이 더 짧게 닫힌다
- 화룡전은 채팅이나 공지 창을 닫을 때도 약 0.1초 만에 사라진다. 여기는 닫힌 뒤 0.22초 동안 남아 있어, 한 박자 늦게 느껴졌다.
- 이제 채팅 창과 공지 창은 약 0.1초 만에 닫힌다. 닫히는 동안 창을 눌러도 잘못 동작하지 않고, 이펙트를 끄면 바로 사라진다. 보상 창의 짧은 잠금, 절전 화면, 스테이지가 바뀔 때의 페이드는 그대로다.
- 소모·저장 규칙·HP·전투 시간·보상·배치 없음 (표시만).

## r817 홈 화면에 앱으로 설치되고, 폰 화면에 맞게 열린다
- 이전: 브라우저 탭으로만 열렸고, 노치·펀치홀·홈 바 같은 안전 영역을 따로 피하지 않았다.
- 이제 manifest(이름 '슬레이어즈 붉은 마도사전', 세로 고정, standalone)와 아이콘(192·512·maskable 512, iOS 180)이 있어 Android Chrome에서는 설치 가능, iOS는 공유 → 홈 화면에 추가로 앱처럼 열린다. 아이콘은 게임 안의 리나 SD 일러스트로 만들었다.
- 서비스 워커(sw.js)는 https 또는 localhost에서만 등록된다. HTML·JS·CSS는 네트워크 우선이라 배포 후 옛 코드가 남지 않고, 네트워크가 끊기거나 4초 넘게 느릴 때만 저장본을 쓴다. 이미지·폰트·소리는 저장본을 바로 쓰고 뒤에서 새로 받는다(캐시 이름에 버전). Supabase·구글 로그인 등 다른 도메인 요청과 /auth·/api 경로, 로그인 복귀 주소(code=, access_token= 등)는 서비스 워커가 건드리지 않는다.
- 화면 맞춤: viewport-fit=cover. 390×844 게임 화면을 기기의 안전 영역 안에 맞춰 줄이고 가운데 정렬한다. 안전 영역이 0이면 이전과 똑같은 계산·스타일이다. 높이는 innerHeight(dvh)를 쓰고, 당겨서 새로고침·고무줄 스크롤·더블탭 확대는 막는다.
- 설정: Android에서 설치 가능할 때만 '앱 설치' 버튼, iOS 사파리에서는 '공유 → 홈 화면에 추가' 안내 한 줄. 이미 앱으로 열었으면 보이지 않는다. 팝업·강제 탭 없음.
- 소모·저장 규칙·HP·전투 시간·보상·배치 비율 없음.

## r818 ▦ 메뉴 창이 위아래로 스크롤된다
- 원인: r601에서 메뉴가 성장/콘텐츠/소셜·기록/기타 묶음으로 길어진 뒤(약 1033px) 창이 화면 높이(844px)보다 커서 위(리본·✕)와 아래(기타)가 잘렸고, 안에 스크롤 영역이 없어 밀어도 움직이지 않았다.
- 변경: 메뉴 창 높이를 화면 안으로 제한하고, 리본은 고정한 채 아이콘 목록(#mgrid)만 세로 스크롤(touch-action pan-y, overscroll contain)된다. 목록·아래 창 스크롤은 그대로, 끝에서 페이지로 번지지 않는다. 확대(핀치·더블탭)·당겨서 새로고침 차단은 유지.
- 서비스 워커 캐시 이름을 v818로 올려 폰이 새 코드를 바로 받는다. 메뉴 항목·동작·소모·저장 변경 없음.

## r819 설치한 앱이 새 버전을 스스로 받아 새로고침한다
- 새 버전 확인(서비스 워커 update): 앱을 켤 때, 백그라운드에서 화면으로 돌아올 때, 화면이 켜져 있는 동안 5분마다. 새 워커는 설치 즉시 교체되고(skipWaiting + clients.claim) 화면이 바뀐 걸 감지하면 새로고침한다.
- 루프 방지: 처음 설치할 때(이전 워커 없음)는 새로고침하지 않는다. 업데이트 한 번에 새로고침 한 번, 직전 업데이트 새로고침 후 20초 안에는 다시 하지 않는다.
- 안전할 때만: 보스·월드 보스·던전·탑·보스 러시 전투 중, 메뉴 화면·아래 창이 열려 있을 때, 팝업·보상·소환 결과·승리·챕터·스토리·튜토리얼 화면이 떠 있을 때, 클라우드 로그인 동기화 중이거나 저장이 꺼져 있을 때는 기다린다. 그 상태가 끝나 약 1.5초 조용하면(또는 앱을 다시 열면) 새로고침. 일반 자동 사냥 화면은 대기 상태로 본다.
- 새로고침 직전: 기존 저장(saveNow)을 먼저 하고 클라우드 업로드가 진행 중이면 최대 5초 기다린 뒤, 작은 안내 '새 버전 적용 중'을 잠깐 띄우고 새로고침. 탭·확인 필요 없음. 저장 구조는 건드리지 않고 저장 내용을 읽지도 않는다.
- sw.js 캐시 이름 v819, r817 우회 규칙(Supabase·구글 로그인·/auth·/api 등)과 r818 메뉴 스크롤은 그대로. 소모·보상·전투 변경 없음.

## r820 설치한 앱(PWA)에서 구글 로그인이 아무 반응 없던 문제
- 증상: 로그인 버튼이 눌리는 모양만 나고 이동이 안 되며, 로그에는 authorize 호출이 5초 안에 3번 찍혔다.
- 한 번 누르면 한 번만: 누르는 즉시 '구글로 이동 중…' 안내를 띄우고, 이후 탭은 무시한다(약 10초, 화면이 가려지면 또는 오류가 나면 해제). 로그인 주소는 skipBrowserRedirect로 받아 location.assign으로 한 번만 이동한다. 오류가 나면 조용히 끝나지 않고 '로그인 실패: …' 안내를 띄운다. redirectTo는 그대로.
- 다른 창·브라우저에서 로그인이 끝난 경우: 앱이 다시 보일 때(visible), pageshow, focus, Supabase 인증 저장소(storage) 변경 때 getSession()으로 확인해서 기존 onUser/onNoUser 경로로 넣는다. 이미 처리 중인 같은 사용자는 다시 처리하지 않고(클라우드 이중 로드 없음), 1초 안의 반복 이벤트는 한 번만 확인한다. 저장 끔·계정 전환 중·동기화 중에는 로그아웃 처리를 하지 않는다.
- game_states 내용은 읽거나 기록하지 않고 저장 구조 변경 없음.

## r821 로그아웃 (설정 → 계정)
- 로그아웃 버튼은 r610부터 이미 있었다(로그인 상태일 때만 '클라우드 저장' 줄 오른쪽 '로그아웃'). 이번에 새로 만들지 않고 동작을 확인·보강했다.
- 흐름: 확인창(취소하면 아무 일 없음) → 기존 저장(saveNow)과 클라우드 업로드를 먼저 마무리(최대 3초) → 이 기기에서만 로그아웃(signOut scope local) → 게스트 상태로 돌아간다. 기기 저장·클라우드 진행은 지우지 않는다(다시 로그인하면 이어짐).
- 추가: 로그아웃 처리 중 버튼을 연타해도 확인창과 로그아웃은 한 번만.

## r822 설치한 앱에서 게임 화면이 오른쪽으로 밀려 반쯤 잘리던 문제
- 증상: Android 설치 앱(Chrome 157)에서 왼쪽 절반이 검고, 게임 화면이 화면 가운데에서 시작해 오른쪽이 잘렸다(높이는 꽉 참). 앱을 완전히 닫고 다시 열어도 같았다.
- 원인: 게임 화면(390×844)을 "기준 상자 폭의 50% 위치 + 자기 폭 절반만큼 왼쪽으로(translateX(-50%)) + 축소"로 놓았다. r817에서 설치 앱일 때 body를 position:fixed로 바꾼 뒤로는 그 기준 상자가 기기가 주는 고정 뷰포트가 되어, 그 폭이 실제 화면과 다르거나 인라인 transform이 적용되지 않으면 화면 왼쪽 끝이 정확히 화면 가운데에 놓인다. 헤드리스 크롬에서 두 경우 모두 사진과 똑같이 재현됨(360×740: 왼쪽 끝 180px, 축소 없음).
- 변경: 50% 기준을 쓰지 않는다. 매번 실제 보이는 영역(innerWidth·clientWidth·visualViewport·고정 프로브 중 정상적인 가장 작은 폭, 안전 영역 제외)으로 배율과 왼쪽 위 좌표를 계산해 left:0 top:0 기준점 0 0 translate(x,y) scale(s)로 !important 인라인 고정하고, 그린 뒤 실제 위치를 재서 어긋난 만큼 바로 보정한다. 페이지·body의 가로 스크롤은 0으로 되돌린다.
- 다시 맞추는 때: 크기 변경, 회전, visualViewport 크기 변경, pageshow, 앱이 다시 보일 때, 표시 모드 변경, 글꼴 로드, load, <html> 크기 관찰, 시작·회전 직후 몇 차례 재시도.
- 주소 끝에 ?fit 을 붙이면 왼쪽 아래에 측정값이 작게 표시된다(문제가 남으면 그 화면을 찍어 보내면 됨).
- 서비스 워커 캐시 v822. 전투·저장·보상·배치 비율 변경 없음.

## r823 로그인한 휴대폰에서 게임이 멈춘 채(로딩 80% → Lv.1, 빈 전장, 오른쪽으로 밀린 화면) 시작되지 않던 문제
- 증상: 설치 앱과 브라우저(?fit) 모두 같은 화면. 로딩이 80%에서 오래 멈췄다가 Lv.1 HUD만 보이고 아무것도 움직이지 않았고, 화면이 축소 없이 오른쪽으로 밀렸으며 ?fit 측정값도 안 떴다.
- 원인: Supabase game_states 의 이 계정 줄에 이 게임이 아닌 다른 앱의 저장(lv/si/gold 없음, party가 5000005 같은 숫자 ID, maxStageId·experienceModel 등)이 들어 있었다. 로그인 동기화가 그것을 '클라우드 사용'으로 받아 계정 칸(slayers_save_v2_<uid>)에 썼고, 다음 시작 때 C.init → C.synergy 에서 "Cannot read properties of undefined (reading 'fac')" 오류로 game.js 가 맨 앞에서 멈췄다. 그래서 전투 루프·배경·화면 맞춤(r822)이 전부 실행되지 않았다(로딩은 배경을 기다리다 80%에서 8초 시간 제한으로 끝남). 설치 앱과 브라우저는 저장소를 같이 써서 둘 다 멈췄고, 캐시를 지워도 소용없었다.
- 변경(game.js 시작): 이 게임 형식(lv·si·maxSi·gold 중 하나가 있는) 저장만 읽는다. 다른 형식은 건너뛰고 원본을 <칸>_foreign823 에 한 번 그대로 보관(삭제 안 함). 계정 칸에 쓸 저장이 없으면 이 기기의 게스트 저장으로 이어 한다. 파티의 모르는 ID는 뺀다. 그래도 C.init 이 오류를 내면 다음 후보, 마지막엔 새 상태로 시작해서 시작이 끝까지 진행된다.
- 변경(cloud.js): 클라우드 줄이 다른 형식이면 내려받지도, 덮어쓰지도, 지우지도 않고 이번 실행 동안 동기화를 멈춘다(설정 계정 칸에 실패 사유 표시, 안내 한 번). 지우기(reset) 전에도 줄을 먼저 읽어 다른 형식이면 지우지 않는다.
- 변경(index.html): 시작 오류를 기록하고, game.js 가 끝까지 시작하지 못했으면 화면을 가운데·축소로 맞춘 뒤 10분에 한 번만 서비스 워커 등록 해제 + slayers-* 캐시 삭제 후 다시 연다. 그래도 안 되면 오류 문구와 '다시 시도' 버튼을 띄운다. 로딩 화면은 시작 실패 시 바로 끝난다. 저장은 건드리지 않는다.
- 서비스 워커 캐시 v823. 전투·보상·저장 구조 변경 없음.

## r824 이 게임 전용 클라우드 저장 칸 (같은 Supabase 프로젝트 안에서 분리)
- 원인: 같은 Supabase 프로젝트를 쓰는 다른 게임이 public.game_states 에 같은 구글 계정으로 저장해서, 이 게임과 저장 칸을 함께 쓰고 있었다(r823 에서 멈춤의 원인).
- 변경(DB): 같은 프로젝트 안에 이 게임 전용 표 public.slayers_saves 를 새로 만들었다(user_id 기본 키·auth.users 삭제 시 함께 삭제, revision ≥ 0, state jsonb 객체, updated_at). RLS 켬, 정책 4개(조회·추가·수정·삭제 모두 (select auth.uid()) = user_id, authenticated 만), anon 권한 없음. game_states 의 줄·정책·권한은 전혀 건드리지 않았다.
- 변경(cloud.js): 읽기·올리기·지우기 모두 slayers_saves 만 쓴다(game_states 이름 없음). r823 의 "다른 형식이면 동기화 멈춤" 상태(CL.foreign)는 없앴다. 이 게임 형식(lv/si/maxSi/gold)만 내려받는 검사는 방어용으로 유지하고, 혹시 형식이 다른 줄이 있으면 내려받지 않고 이 기기 저장으로 덮어쓴다.
- 처음 로그인: 새 표는 비어 있으므로 기존 규칙대로 이 기기 진행(계정 칸, 없으면 게스트)을 첫 저장(revision 1)으로 올린다.
- 동기화 기준값 저장 이름을 slayers_sync824_<uid> 로 바꿨다. 예전 slayers_sync_<uid> 에는 다른 게임 줄의 revision(703 등)이 남아 있을 수 있어, 그대로 쓰면 다른 기기에서 올린 새 저장을 못 받아올 수 있기 때문.
- 서비스 워커 캐시 v824. 전투·보상·로컬 저장 구조 변경 없음.

## r825 난이도 약간 상승 (적 HP/ATK 만, 보상·경제·해금·저장 그대로)
- 요청: "너무 쉬워서 아무것도 안 해도 다 넘긴다" → "약간 어렵게, 단계별로 세밀하게". 보상·재화 흐름·해금 기준·구매·저장 구조는 바꾸지 않았다.
- 측정(qa618/bal825sim.js, twsim.js, 가상 시계·저장 없음): 메인 스테이지는 챕터가 올라가도 보스 실패가 스테이지당 0~3번(4-x 에서야 8~18번)이라 막힘이 거의 없었다. 무한의 탑은 권장 전투력의 1/3 만 있어도 6/6 클리어(첫 클리어는 C.POW 를 우회해 보상 처리), 던전은 파티 체력이 거의 닳지 않았다(최저 HP 95~100%).
- 조절 칸은 한 곳: data.js `BAL.d825` (전부 1 이면 예전과 같음).
  - 메인 스테이지 `ch` 7줄(챕터별 1-1…7-7): [필드 HP 시작·끝, 필드 ATK 시작·끝, 보스 HP·ATK 배수, 챕터 마지막(x-7) 보스 추가 HP·ATK]. 챕터 안에서는 직선으로 올라가고 챕터 시작값은 앞 챕터 끝값 이상이라 벽이 서서히 높아진다. 1장은 그대로(1.00), 2장 ×1.03~1.14, 3장 ×1.10~1.24, 4장 ×1.18~1.30 … 7장 ×1.36~1.48. 챕터 마지막 보스는 ×1.06~1.10 HP, ×1.04~1.08 ATK 추가.
  - 무한의 탑 `tw`: 층마다 ATK·HP 가 늘고(층×1% 최대 ×1.7, HP 는 절반 비율), 기본 ATK ×1.35, 권장 전투력에 못 미치면 불리함이 (비율)^1.6 으로 커진다. 던전 `dun`: 몹 ATK ×1.8, HP ×1.25, 전투력이 모자라면 (비율)^1.5.
- 적용 위치: game.js r825 블록. C.spawn 직후에 필드/보스 적의 max·hp·atk 만 곱한다(C.mobHP·goldKill·expKill·오프라인·월드보스·레이드 계산은 그대로). 탑·던전은 전투 시작 첫 틱에 웨이브 적에 곱한다. 권장 전투력(stageReq 표시)은 보스 강해진 만큼 올려 보인다. 보스 러시(점수제)·월드 보스·레이드·전직 시련은 그대로.
- 결과(시뮬, 4명 파티가 가능한 만큼 훈련·장비 뽑기 하는 경우): 3-1 도달 시간 +0~25%, 4-1 +35~40%, 1장은 거의 그대로(보스 실패 0→0~1). 스테이지당 보스 실패 2~4번(2~3장), 4장 8~13번. 탑은 권장 전투력의 약 2/3 이상이면 클리어, 1/2 이하는 시간 초과로 패배. 던전은 권장 전투력 이상이면 그대로 클리어.
- 같은 스테이지 반복: 이미 깬 스테이지를 지도에서 골라 다시 돌리면 골드·경험치·마정구가 나온다(낮은 스테이지일수록 마정구 많이, 골드 적게). 보스에서 막히면 같은 스테이지 필드를 계속 돌며 3분 뒤 또는 전투력 +8% 때 자동 재도전.
- 테스트 qa618/r825.js: 표 모양(7챕터·점진·챕터 마지막 스파이크), 스폰 수치 = 표 끈 스폰 × 표 값(11개 스테이지), 경제 함수 동일, 탑(권장 이상 승리·1/3 패배·층별 ATK 증가), 던전 모양·배수, 전직 시련 그대로, 벽(1-6, 2-1: 강화 없는 파티는 15분 못 깸 → 같은 스테이지 반복 + 가벼운 훈련으로 통과). 서비스 워커 캐시 v825.
## r826 마력 수련 경지 균형 성장 + 방치 골드 감소
- 요청: "마력 수련 경지에서 한 가지만 골라서 많이 찍지 못하게, 공격력만 찍으면 금방 쉬워져" + "방치보상에서 금을 너무 많이 줘서 금이 빨리 모여 경지가 쉬워짐".
- 예전 규칙: 골드만 있으면 마력·체력·방어·집중을 각각 자유롭게 올릴 수 있었다. 마력(공격 배율 ×1.05/레벨)만 몰아 찍으면 같은 골드로 균형 성장보다 공격이 훨씬 높아져 r825에서 만든 벽이 금방 허물어졌다. 방치 보상(접속 중 상자)과 오프라인 수령의 골드는 `C.offlineCalc` 한 줄에서 나오며, 2-1 기준으로 방치 1시간에 경지 한 칸(수련 10회)이 나왔다. 스테이지를 다시 돌 이유가 적었다.
- 새 규칙(화룡전식 균형 성장): 한 능력치는 두 번째로 높은 능력치보다 `BAL.d826.gap`(5)레벨 이상 앞서지 못한다. 예: 나머지가 0이면 마력은 5까지만, 체력을 1 올리면 마력 6까지. 최대 강화는 원래 마력≈체력을 같이 올리므로(둘의 격차는 0~1) 성장 경로와 골드 소비가 그대로다. 방어·집중은 비용이 비싸 원래 뒤처지는데, 그 자연스러운 격차는 허용한다(최솟값·평균 기준이면 비싼 능력치를 억지로 맞춰야 해서 경제가 달라진다). 방어(최대 120)·집중(최대 90레벨)이 상한에 닿아도, 남은 능력치끼리 같은 규칙으로 올라간다.
- 이미 격차를 넘는 저장본: 레벨을 깎거나 환불하지 않는다. 앞선 능력치는 다른 능력치가 (현재 레벨 − 4)까지 따라올 때까지 더 올리지 못하고, 뒤처진 쪽은 그대로 올릴 수 있다.
- 화면: 막힌 강화 버튼은 회색이고, 아래에 "다른 능력치를 먼저 올려야 해요 (격차 n · 허용 5)"가 보인다. 눌러도 레벨·골드는 그대로고, 같은 안내가 토스트로 나온다.
- 방치 골드: `BAL.d826.offGold` 한 칸(0.25)만 `C.offlineCalc`의 골드에 곱한다. 경험치·마정구·강화석은 그대로다. 방치 상자와 오프라인 수령, 방치 보상 미리보기 숫자가 모두 이 값을 따른다. 2-1에서 경지 한 칸(수련 10회, 493골드)은 방치 약 1.1시간 → 약 4.4시간, 수련 1회는 약 0.09시간 → 약 0.37시간. 8시간 가득 찬 방치 상자는 예전 약 8칸에서 약 2칸 분량이다. 같은 스테이지를 직접 도는 골드/시간은 그대로라, 벽을 넘기려면 다시 도는 쪽이 이득이다.
- 조절 칸은 data.js `BAL.d826` 한 곳(gap, offGold). 전투·보상·강화 비용·저장 구조는 그대로. 서비스 워커 캐시는 이 수정만 나갈 때 v826이고, 이미 더 높은 버전이 있으면 그대로 둔다.
- 테스트 qa618/r826.js: 한 능력치 상한, 초과 저장본 유지, 최대 강화 경로 동일, 비용 공식 동일, 공격력만 투자해도 예전처럼 세지지 않음, 버튼 회색+안내+토스트, 방치 골드만 감소·미리보기 일치, 저장 파일 없음.

## r827 동료 소환 연출 에셋 + 소환 구성 (동료 10% · 전설 1% · 재료 90%)
- 요청: 소환 이펙트가 CSS 그라데이션 같아 게임 그림에 맞는 에셋으로 더 화려하게 / 전설 확률 1% / 모든 소환에서 동료가 나오지 않게, 동료는 10%, 나머지는 레벨업 재료나 세력 증표처럼 화룡전 비슷하게.
- 연출: 마법진·빛기둥·폭발·구슬·반짝임·등급 카드 광택을 그린 WebP(`game/assets/sumfx/`, 일반·희귀·영웅·전설 색)로 바꿨다. 애니메이션은 transform·opacity 만 쓰고, 효과 끄기(nofx / tglite / fxoff)에서는 움직임과 반짝임을 끈다. 탭으로 건너뛰기와 동료 연출 시간(1.9초 / 전설 2.6초)은 그대로, 아이템만 나온 소환은 더 짧은(~0.9초) 연출을 쓴다.
- 확률 해석: 「전설 1%」는 **전체 소환 기준 1%**(동료가 나온 10% 안의 10%). 장비 뽑기 표 `D.RAR`(전설 3.6/1000, 신화 0.4/1000)은 그대로. 동료 풀에 신화는 없다.
- 예전 동료 소환 표 `C.GW`(core.js): 희귀 72% · 영웅 25% · 전설 3%(전부가 동료). 새 표:
  - 동료 10%: 전설 1.0% / 영웅 2.5%(동료 안 25% 유지) / 희귀 6.5%(동료 안 65%, 전설이 늘어난 만큼 희귀에서 이동)
  - 아이템 90%: 동료 수련서 ×1 40% · ×3 15% · ×5 5% · 세력 증표 ×1 20% · ×3 10%(세력은 네 진영 균등)
- 천장: 80회 전설 확정, 제로스 50% UP, 마일리지 100 선택 소환은 그대로. 10연 등급 보장은 원래 없었고 새로 넣지 않았다. 중복 동료는 기존처럼 조각(`csh`)으로 바뀌어 승급/각성에 쓰인다.
- 새 재료: 기존에 동료 경험치 아이템이나 세력 증표 재화는 없었다(레벨 업은 골드만, 세력 효과는 편성 공명만). `cmat`(동료 수련서, 아이콘 `rl_tome.png`)와 `ftok`(세력 증표, `fac_*.png`)를 추가했다. 옛 저장본은 0에서 시작한다.
- 사용: 동료 레벨 업은 기존 골드 비용을 그대로 쓰고, 수련서가 있으면 1장을 함께 소모한다. 수련서가 0이면 예전처럼 골드만으로 레벨 업할 수 있다(옛 저장본·아직 재료가 없을 때). 세력 증표는 편성 화면 「세력 증표」에서 해당 세력 강화(8개, 최대 10단계, 그 세력 동료 공격 +1%/단계)에 쓴다. 큰 교환소는 만들지 않았다.
- 서비스 워커 캐시 v827, 새 에셋 미리 담음. 소환 비용·장비 확률·저장 형식(새 칸만 기본 0) 그대로.
- 테스트 qa618/r827.js: 에셋 존재·연출이 이미지를 씀·건너뛰기·효과 끄기, 확률 합 100·전설 1%·10만 회 시뮬, 아이템이 저장에 들어가고 레벨 업이 수련서를 소모, 천장 유지.

## r828 동료 등급 승급 (희귀→영웅→전설→신화)
- 요청: 동료 소환·레벨업에서 등급 자체가 승급되게. 희귀→영웅→전설→그 다음(신화) 순. 한 능력치처럼 끝없이 오르지는 않고, 신화가 현재 최고 등급이다(표에 그 위 칸이 없음).
- 조건: 해당 동료가 ★6에 각성 ◆3까지 끝난 뒤에 「등급 승급」을 할 수 있다. 별을 ★1부터 다시 쌓고, 각성(◆)은 그대로 둔다. 등급 배율(`D.RAR`의 m, 상대 값)이 별 리셋(×1.5)을 덮어서 승급 직후 전투력이 떨어지지 않고 약 4~9% 오른다. 각성까지 리셋하면 배율이 모자라고, 이전 사이클 성장을 통째로 보존하면 후반에 배가 너무 커져서, 별만 리셋하는 쪽으로 맞췄다.
- 저장: `S.crar[동료키]`가 현재 등급. 없으면 동료 원래 등급(`c.g`)을 쓴다. 옛 저장본은 그대로 두고 깎거나 바꾸지 않는다.
- 비용(여유 있되 의미 있게): 조각+골드, 그리고 r827에서 넣은 수련서·세력 증표.
  - 희귀→영웅: 조각 80 · 골드 25,000 · 수련서 5 · 증표 3
  - 영웅→전설: 조각 120 · 골드 55,000 · 수련서 10 · 증표 6
  - 전설→신화: 조각 160 · 골드 121,000 · 수련서 15 · 증표 9
- 표시: `C.rarOf` / `C.rarInfo` 한곳으로 편성·도감·상세·전투 초상·승급 화면의 등급 이름과 색을 맞춘다. 소환 결과 카드는 뽑힌 원래 등급을 그대로 보여 준다.
- 승급 화면: 다음 등급 미리보기, 비용, 막혔을 때 이유(「★6까지 승급해야 해요」 등). 레드닷·오늘의 할 일은 기존 `C.starRed`에 등급 승급이 가능한 경우를 포함. 연출은 기존 승급 반짝임(`stfx`)에 소환 폭발 에셋을 한 장 겹친다.
- 레벨업(강화·육성 동료 탭, 골드+수련서)과 별 승급·각성 규칙은 그대로. 보상·경제의 다른 값은 바꾸지 않았다. 서비스 워커 캐시 v828.
- 테스트 qa618/r828.js: 승급 경로·별 리셋·전투력 비감소·비용 차감·옛 저장본·버튼/막힘 이유. 저장 파일은 쓰지 않는다.

## r829 신화 다음 등급 「초월」 + 승급 비용 곡선 조정
- 요청: 신화 다음 등급을 만들고, 희귀→영웅은 쉽게, 전설→신화는 어렵게. 지금처럼 단계마다 약 2배는 너무 쉽다.
- 동료 등급만 `data.js` `CRAR` 한 표에 둔다(일반~신화의 이름·색·m은 장비 표와 같고, 신화 위에 초월 m 16). 장비 뽑기 표 `D.RAR`과 가중치 `w`는 그대로. 초월은 소환으로 나오지 않고 승급으로만 오른다.
- 초월 색은 신화 빨강과 구분되는 백금·무지개(#ffe7a8 + 그라데이션). 연출 에셋 `assets/sumfx/burst_x.webp`·`glow_x.webp`·`badge_x.webp`. 승급 화면 미리보기·이름표·폭발 연출에 쓴다.
- 승급 직후 전투력이 줄지 않는 규칙은 그대로. 신화→초월은 (16/9.5)/1.5 ≈ +12%.
- 비용은 `CRAR[현재].up` 한곳: 조각·골드·수련서·세력 증표. 희귀→영웅은 예전보다 낮고, 이후는 대략 3~4배씩 오른다.
  - 희귀→영웅: 조각 30 · 골드 8,000 · 수련서 3 · 증표 1
  - 영웅→전설: 조각 90 · 골드 32,000 · 수련서 12 · 증표 4
  - 전설→신화: 조각 270 · 골드 128,000 · 수련서 48 · 증표 16
  - 신화→초월: 조각 800 · 골드 512,000 · 수련서 180 · 증표 64
- 소요 시간(일상 4회 소환/일, 방치 골드 ×0.25, 이미 ★6◆3인 상태의 승급 추가 비용 기준): 증표가 병목. 희귀→영웅 약 2일, 영웅→전설 약 8일, 전설→신화 약 4주, 신화→초월 약 4개월. 해당 동료 조각을 0부터 모으면 더 걸린다. 별 ★1→★6(조각 150)과 첫 각성 비용은 그대로다.
- 서비스 워커 캐시 v829, 새 에셋 미리 담음. 장비 확률·저장 형식은 그대로.
- 테스트 qa618/r829.js: 초월 경로·비용 곡선·장비 뽑기 불변·UI. r828 기대값은 새 비용·상한에 맞게 수정.

## r830 난이도 A안 (분석 보고서 추천안 적용)
- 요청: 분석 보고서의 가장 적은 수정 추천안을 적용하고 배포.
- 마력·체력 수련 비용 증가율 1.10 → 1.11 (`D.STATS[0].g`, `D.STATS[1].g`). 초반(L20) 비용은 약 +20%, L100에서는 약 2.4배라 수련만 반복하는 성장은 느려지고 장비 강화·동료 육성·유물 투자가 상대적으로 중요해진다. 방어·집중은 그대로.
- 챕터 난이도 표 `D.BAL.d825.ch`: 공격력 열 위주로 올림(필드 ATK +2%, 스테이지 보스 ATK 1.06~1.10, 챕터 마지막 보스 추가 ATK 1.15/1.20/1.22). 체력은 1장만 조금(1-7 필드 1.04, 보스 1.03, 끝보스 1.10). 2장부터 체력 열은 그대로.
- 일일 던전 단계 개방: 기존 전투력 조건에 더해 스테이지를 깨야 열린다. 초급 1-4, 중급 2-4, 상급 3-4, 영웅 4-4, 전설 5-4 클리어(`C.DUN.tiers[].si`, 이미 있던 값). 잠긴 단계는 「x-4 클리어」로 보이고 도전·소탕이 막힌다. 일괄 소탕은 열린 단계 중 가장 높은 클리어 단계로 내려가서 소탕한다. 기존 클리어 기록은 지우지 않는다.
- 보상·비용·입장 횟수·저장 형식·결제 구조는 그대로. 시뮬레이션 예상치(실제 플레이 미확인): 골고루 키운 경우 5장 84→188분, 4-1 101→120분, 수련만 4-1 132→176분, 투자 없으면 1-5에서 막힘(변화 없음).
- 서비스 워커 캐시 v830.
- 테스트 qa618/r830.js: 수련 비용, d825 표, 던전 단계 잠금·해제·소탕 폴백·화면 표시. 저장 파일은 쓰지 않는다.

## r831 전투 화면 끊김 완화
- 요청: 전투 화면에서 조금 끊긴다.
- 헤드리스 측정(390×844, dpr 2, mid-range 모바일 에뮬레이션, CPU 4배 제한, SwiftShader, `R.noAdapt=1`). 실제 폰 측정이 아님. 고품질로 28초 자동 전투(스킬·필살기·보스 구간 포함)를 v830(ff63c12)과 r831을 같은 조건으로 이어서 비교했다. SwiftShader+4배 제한이라 프레임 간격 중앙값이 둘 다 33ms를 크게 넘긴다. 이 숫자는 환경이 보수적으로 나온 값이며 실제 기기는 다를 수 있음.
- 원인:
  - r827이 부팅 때 소환 연출 WebP 전부(`assets/sumfx/`, 약 680KB)를 `new Image()`로 걸어 디코드가 첫 전투 구간에 겹칠 수 있었음. 전투 루프 자체는 소환 에셋을 쓰지 않음. 부팅 훅 측정에서 v830은 sumfx Image 22장, r831은 0장(헤드리스).
  - r787·r788·r789가 펀치/흔들림 상한/섬광을 위해 `CanvasRenderingContext2D.prototype`의 `translate`·`fillRect`를 펀치·필살기 감시 구간(최대 약 2.2초)·효과 끄기 동안 갈아끼웠음. 모든 캔버스가 그 패치를 타고, 첫 `translate`가 다른 컨텍스트에 걸릴 수 있음.
  - r787의 짧은 렌더 프리즈(×0.35)가 이미 켜진 전투 히트스톱(`R.hs`) 위에 한 번 더 겹치면 화면이 더 끊긴 것처럼 보임.
  - 타격 효과음은 타격마다 oscillator·buffer-source를 여러 개 만들지만, 이미 재트리거 창(LIM)과 0.12초당 전투 보이스 5개 한도가 있다. 끝난 노드는 연결 해제된다. 헤드리스에서는 `ended`가 잘 안 불려 산 노드 수가 커 보이므로, 별도 상한은 넣지 않았다.
  - 파티클·플로팅 텍스트는 이 28초 구간에서 폭주하지 않음(FX 최대 약 22–25, 텍스트 6, 코인 20). `clientWidth`도 전투 캔버스에서 이미 캐시됨.
- 수정(연출·수치·전투 규칙은 그대로, 부드럽게만):
  - 펀치·필살기 흔들림 상한·섬광 스냅은 전투 캔버스 컨텍스트에 한 번만 적용. 공유 프로토타입은 건드리지 않음.
  - 이미 `R.hs`가 켜져 있으면 r787 추가 렌더 프리즈를 겹치지 않음. 기존 전투 히트스톱·렌더 프리즈 문자열과 타이머는 그대로.
  - 소환 에셋은 소환 화면·연출이 필요할 때만 읽음(`G.preloadSumFx831`, `decoding=async`, idle 콜백).
  - 효과음 한도(LIM, 5보이스, 종료 시 연결 해제)는 그대로.
- 헤드리스 전후(같은 세션, 28초, 둘 다 처치 34·보스 구간 포함). 실제 기기 결과가 아님.
  - 프레임 수 276→297. 전체 중앙값 83.4→83.3ms, 평균 98.24→91.47ms, p90 166.6→150ms, p95 200→183.3ms, p99 283.3→283.4ms, 최대 316.6→333.3ms. 100ms 초과 프레임 96→80.
  - 워밍업 이후 중앙값 99.9→83.3ms, p90 150.1→133.4ms, p95 200→166.7ms.
  - 롱태스크 157회/합 13683ms/최대 1525ms → 135회/합 11737ms/최대 1455ms.
  - `getContext` 호출은 프레임당 약 22.7→24.0으로 비슷하고, 부팅 sumfx Image는 22→0.
- 서비스 워커 캐시 v831. 저장 형식·난이도·보상은 그대로.
- 테스트 qa618/r831.js: 부팅 때 sumfx 미로드, 프로토타입 미패치, 펀치 헬퍼·기존 효과음 한도 유지. 저장 파일은 쓰지 않는다.

## r832 전투 화면 0.1초 주기 끊김
- 요청: r831 이후에도 전투 화면이 약 0.1초 단위로 규칙적으로 끊긴다.
- 헤드리스 측정(390×844, dpr 2, mid-range 모바일 에뮬레이션, CPU 1배, SwiftShader). 실제 폰 측정이 아님. 프레임마다 아군·적 발 위치와 `updateHud` 시각을 같이 찍었다.
- 원인:
  - 유닛·카메라 위치는 이미 매 rAF마다 바뀌었다(위치 변화 비율 100%). 전투 시뮬은 고정 10Hz가 아니고, 렌더 보간도 매 프레임 돌아가고 있었다.
  - 전투 rAF 경로에서 0.1초마다 맞춰 돌던 일은 전체 `updateHud`였다. 골드·파티 HP·보스 타이머뿐 아니라 `C.POW`, 지령 DOM, `C.daily`/`C.weekly`/`C.bUpdate`, 장비·상점·기보·업적·패스·특성 빨간 점 계산, 여러 `querySelectorAll`, 그리고 그 위에 쌓인 래퍼 27개가 같은 주기에 실행됐다. (헤드리스에서 `updateHud` 자체는 중앙값 0.8ms로 짧았고, `updateHud` 간격 중앙값은 137.8ms로 프레임이 길면 0.1초를 넘기기도 했다. 기기에서는 레이아웃 비용이 더 클 수 있음.)
  - 파티 HP·보스 체력·타이머 DOM도 0.1초에 한 번씩만 갱신되어, 캔버스 모션은 매 프레임인데 HUD만 10Hz로 뚝뚝 끊겨 보일 수 있음.
- 수정(연출·전투 수치·보상은 그대로, 표시만 부드럽게):
  - `G.hudBattle832`가 전투에 보이는 HUD(골드, 보석, 파티 HP, 스테이지/보스 바·타이머, 스킬 쿨)를 매 프레임 갱신한다. 값이 같으면 텍스트·너비는 쓰지 않는다.
  - 무거운 `updateHud`(전투력, 지령, 빨간 점, 건물 갱신, 래퍼)는 1초마다, 그리고 기존처럼 코드가 `updateHud()`를 직접 호출할 때는 즉시 실행한다.
  - 시뮬 스텝(최대 50ms)·프레임 dt 상한(0.1)·히트스톱은 그대로.
- 헤드리스 전후(16초 자동 전투, CPU 1배, 같은 조건). 실제 기기 결과가 아님.
  - 위치는 수정 전에도 매 프레임 바뀜(변화 비율 100%→98.9%). 위치 변화 간격 중앙값 66.7→66.7ms로, 장면 좌표는 원래부터 rAF를 따라갔다.
  - 전체 `updateHud` 횟수 100→12(16초). 간격 중앙값 137.8ms→1085.7ms.
  - 전투 HUD(`G.hudBattle832`)는 수정 후 rAF마다 188회, 중앙값 0.1ms, 합 29.3ms.
  - 전체 `updateHud` 시간 합 86ms→12.7ms. 프레임 간격 중앙값은 둘 다 66.7ms(SwiftShader 한계라 이 환경에서는 프레임 타임이 크게 줄지 않음).
- 서비스 워커 캐시 v832. 저장 형식·난이도·보상은 그대로.
- 테스트 qa618/r832.js: 매 프레임 전투 HUD, 1초 전체 HUD, 직접 `updateHud()`는 그대로. 저장 파일은 쓰지 않는다.

## r833 전투·메뉴 속도 최적화
- 요청: 속도 부분을 최적화해 달라. r832 위에 이어서 적용.
- 헤드리스 측정(390×844, 기기 픽셀비 2, mid-range 모바일 에뮬레이션, CPU 4배, SwiftShader, `R.noAdapt=1`, 16초 자동 전투). 실제 폰 측정이 아님. 게임이 잡은 해상도는 약 ×1.5.
- 수정 전(같은 조건, 헤드리스):
  - 프레임 간격 중앙값 66.8ms, p90 133.4ms, 평균 84.98ms. 100ms 초과 37프레임.
  - 가장 바깥 `R.frame`(코어+래퍼) 평균 16.3ms, 최대 110ms. `C.tick` 평균 2.7ms.
  - 프레임당 `getContext` 22.82회, `ctx.save` 80.19회, `drawImage` 302회, `measureText` 1.33회, 그라디언트 0.24회(이미 대부분 캐시됨).
  - 전투 HUD(`hudBattle832`) 평균 0.675ms. 전체 `updateHud`는 r832 이후 16초에 13회, 평균 3.65ms.
  - 편성 화면을 한 번 여는 데 41.6ms(헤드리스, 첫 호출).
- 원인과 수정(그림·전투 수치·템포·보상은 그대로):
  - `render.js`의 `R.frame`이 매 프레임 필드 `mk`/`drawField`/스크롤 캐시 헬퍼, 피해 숫자 키 함수, 비ignet 콜백, 이별 분리 콜백 같은 클로저를 새로 만들고, `forEach`로 한 번 더 할당하고 있었음. 모듈 스코프로 끌어올리고 단순 `for`로 바꿈.
  - 전투 오버레이 약 24곳이 매 프레임 `getContext`와 `clientWidth`를 다시 읽었음. `R.ovCtx833`/`R.ovSc833`이 프레임당 한 번만 캐시한다. (`#cv`의 `clientWidth`는 r3040에서 이미 캐시됨.)
  - 발 그림자 `shadow()`의 불필요한 `save`/`restore`를 뺌(그리기는 `drawImage`만).
  - 스킬 이름표 `measureText`와 HUD 스킬 칸 목록을 캐시. `updateHud` 래퍼 27개는 r832에서 이미 1초마다만 돈다.
  - 그라디언트·필드 스크롤 캐시·피해 숫자 스프라이트는 이전 릴리스에서 이미 캐시되어 있어 손대지 않음. 자동 해상도 절감(느릴 때 dpr을 2 이하로)도 그대로.
- 헤드리스 전후(16초 자동 전투, CPU 4배, 같은 조건). 실제 기기 결과가 아님. SwiftShader라 프레임 간격 중앙값은 둘 다 약 67ms로, 이 환경의 그리기 하한에 가깝다.
  - 16초 동안 프레임 수 162→187. 전체 중앙값 66.8→66.7ms, 평균 84.98→75.93ms, p95 183.4→166.6ms, 최대 333.3→283.3ms. 100ms 초과 37→33.
  - 가장 바깥 `R.frame` 평균 16.31→14.80ms. `C.tick` 평균 2.70→2.56ms.
  - 프레임당 `getContext` 22.82→8.73회, `save` 80.19→73.62회, `measureText` 1.33→0.67회. `drawImage`는 302→304로 거의 같아 그리기 양은 그대로다.
  - 편성 화면 열림 41.6→48.5ms로, 메뉴 쪽은 이번 패스에서 거의 손대지 않아 이득이 없다(호출 한 번의 편차).
- 서비스 워커 캐시 v833. 저장 형식·난이도·보상은 그대로.
- 테스트 qa618/r833.js: 헬퍼·캐시, 전투 HUD, 시뮬 스텝 유지. 저장 파일은 쓰지 않는다.

## r834 — 전투 중 저장·데이터 읽기, 0.2초 주기

사용자가 실기기에서 전투가 “시원하게 이어지지 않고, 뭔가 저장되거나 너무 많이 읽어오는 것 같다”, 이어서 “0.2초 정도로 끊긴다”고 했다. r833 위에 이어서, 헤드리스 자동 전투(여러 분, 처치·웨이브·보스·스테이지 클리어 포함)로 저장·네트워크·파생값 호출을 세었다. 실제 기기 결과가 아님.

- 원인 (헤드리스 390×844, dpr 2, CPU 4배, SwiftShader, 181초, 로컬 저장 켜짐, 클라우드 요청은 차단. 처치 131, 보스 시작 5, 클리어 4, 스테이지 10→14):
  - 로컬 세이브가 5초마다 통째로 JSON.stringify + `setItem`(tmp→본키, 60초마다 bak `getItem`/`setItem`). 181초에 36회, 약 3.3KB, 분당 약 12회. 이 환경에서 쓰기 중앙값 1.1ms·최대 13.6ms(합 59.7ms). 실기기 스토리지는 더 느릴 수 있어 “0.2초 멈춤”으로 느껴질 여지는 있지만, 주기는 5초라 0.2초 주기와는 다르다.
  - 로그아웃 상태에서는 Supabase/`slayers_saves` fetch, IndexedDB, Cache, `JSON.parse`, `structuredClone`은 0회. 클라우드 업로드는 원래 로컬 저장 뒤 3–30초 디바운스·비동기(메인 경로 await 없음). 이 측정에서는 로그인하지 않음.
  - 파생값 재계산: `C.synergy` 분당 약 5228회(초당 ~87, 매 타격 `ATK`/`MAXHP`마다 동료 표 순회), `C.POW` 분당 약 354회(초당 ~6), `C.ATK` 분당 약 2129회. `updateHud`의 `C.POW`만 있는 것이 아님.
  - 200ms 타이머: 가이드가 끝난 뒤에도 `G.tutTick`이 200ms마다 880회(분당 291, 합 99ms, 최대 4.5ms). FEVER 게이지도 200ms마다 스타일을 다시 씀. 스킬칸 `querySelectorAll`이 100ms마다 두세 곳(CD 원호, ready 플래시, 쿨 완료 팝)에서 돌고 한 곳은 `offsetWidth`로 강제 리플로우.
  - 프레임 간격 100ms 초과끼리의 간격 중앙값 191ms, 150–250ms 구간에 195건. 이 환경의 프레임 하한이 이미 약 100ms라 타이머 주기와 섞여 있다. 150ms 초과 스파이크 간격은 중앙값 892ms이고 2–5초 구간(저장 주기)도 보인다. AQ/dpr 캔버스 리사이즈는 이 런에서 적응이 꺼져 있어 반복 원인이 아님.
- 수정(전투 수치·보상·저장 형식은 그대로):
  - 로컬 저장에 dirty + 지문. 전투 화면에서는 자동 저장을 최소 8초 간격으로. `pagehide`/`visibilitychange`(숨김)에서는 대기 중인 저장을 바로 플러시. bak는 숨김 또는 5분에 한 번. 클라우드 주기는 그대로 드물고 비동기.
  - `C.synergy`/`C.codexB`/`C.relicB`/`C.ATK`/`C.MAXHP`/`C.POW`를 입력 지문으로 캐시(피버 ATK 배수는 캐시 키에 포함).
  - 가이드가 끝나면 `tutTick` 200ms 타이머를 끔. FEVER 게이지는 값이 바뀔 때만 그림. 스킬 CD 원호·ready 플래시·쿨 완료 팝은 r832의 매 프레임 HUD 루프로 옮기고 100ms 순회는 제거.
- 헤드리스 전후(같은 180초 자동 전투, CPU 4배, 로컬 저장 켜짐). 실제 기기 결과가 아님. SwiftShader라 프레임 간격 중앙값은 이 환경의 그리기 하한에 가깝다.
  - 로컬 통저장 36→15회(분당 약 12→5, 큰 JSON 11.9→5.0회/분). `setItem` 76→32회, 쓰기 시간 합 24.9→7.8ms. bak 읽기/쓰기는 이 3분 런에서 0회(숨김 또는 5분에만).
  - `C.POW` 호출 횟수는 비슷(1070→1075)하지만 비용 271→16.5ms, 평균 0.253→0.015ms. `C.ATK` 6434→1155회(POW가 매번 ATK를 다시 안 탐), 비용 309→57ms. `C.synergy` 15800→8751회.
  - `tutTick` 880→1회(가이드 종료 후 200ms 타이머 정지).
  - 프레임 수 1825→1930. 중앙값 99.9→83.4ms, 평균 97.76→92.22ms, 100ms 초과 640→496. 가장 바깥 `R.frame` 평균 15.94→14.44ms, `C.tick` 1.66→1.45ms.
  - 100ms 초과 프레임 간격에서 150–250ms 구간 195→134. 150ms 초과 스파이크 간격 중앙값은 여전히 ~0.9초 근처로, 남은 끊김의 상당 부분은 이 환경의 그리기 하한이다.
- 서비스 워커 캐시 v834.
- 테스트 qa618/r834.js: dirty 저장이 pagehide에서 플러시되는지, 캐시, 전투 클록 유지. `G.noSave`로 실제 저장 슬롯은 테스트가 끝난 뒤 남기지 않는다.

## r835 — 전투 끊김, 속도 우선

사용자가 속도를 최우선으로 다시 끊기는 곳을 찾아 고쳐 달라고 했다. 로컬 r834 위에 이어서, 헤드리스 자동 전투를 Chrome DevTools 프로토콜 CPU·힙·타임라인으로 다시 쟀다. 실제 기기 결과가 아님. 전투 수치·타이밍·보상·저장 형식은 그대로이고, 부드러운 느낌을 위해 작은 연출은 줄일 수 있게 허용됐다.

- 원인 (헤드리스 390×844, 창 dpr 2, 캔버스 dpr 1.5, CPU 4배, SwiftShader, 약 153초, 효과음 켜짐. 처치 150, 보스 시작 5, 클리어 4, 스테이지 10→14. 실제 기기 아님):
  - CPU 자기시간 상위: `(program)` 40.6%, `(idle)` 17.1%, **`getBoundingClientRect` 12.1%(18.3초)**, **캔버스 `font` 지정 6.0%(9.2초)**, `game.js` 3.6%, **`drawImage` 3.6%(5.4초, 프레임당 약 324회)**, `R.frame` 1.6%, `querySelector` 1.1%, `getImageData` 1.0%, GC 0.9%.
  - 25초 타임라인: UpdateLayoutTree 11.7초, FireAnimationFrame 7.0초, Layout 405ms, Paint 608ms, 메이저 GC 9회(155ms), 마이너 GC 17회(54ms). CSS Animation 이벤트 2975회. `backdrop-filter`는 전투 화면에 없음. 필터 5, box-shadow 11, 무한 애니메이션(MVP 뱃지 `mvpB`, 약점 `bWk`, 스킬 ready 글로우 등)이 켜져 있음.
  - 전투 캔버스는 `#cv` 하나. 컷인 중에만 같은 크기의 `#ccLayer`(585×1266)가 겹침. 메인 rAF 루프는 하나(측정용 rAF를 빼면).
  - `setInterval`/`setTimeout`는 r834 이후에도 남음(FEVER 200ms 무변경 스킵, 시너지 250ms, 스테이지바 300ms 등). 효과음은 히트마다 Oscillator/BufferSource/Filter를 만들어 153초에 osc 4710 + BufferSource 2864(분당 약 1848).
  - 전투 중 이미지 로드 183회(몬스터·보스·동료·컷인·코인). 캔버스 `width` 대입 674회 중 실제 크기 변경 651회(리사이즈는 버퍼 재할당).
  - 자동 화질은 기동 직후 dpr 2→1.5로 한 번 줄어 그 순간 캔버스를 재할당함.
- 수정:
  - 자동 화질은 처음부터 dpr 상한 1.5. 고화질은 기존처럼 `min(2, devicePixelRatio)`. 적응 화질 주기를 2초→1.5초, 하향 기준을 50/40fps→55/48fps로 당겨 60fps를 더 일찍 지킴. qLvl이 오르면 파티클·모트·오디오·무한 CSS를 줄임.
  - 떠다니는 모트 22회 `drawImage`를 오프스크린 한 장으로 합쳐 프레임당 1회만 그림. qLvl 2 이상에서는 모트를 생략(연출 타협).
  - 캔버스 `font`·`width`·`height`는 값이 같으면 다시 쓰지 않음(font는 레이아웃 비용, width 재지정은 버퍼 재할당).
  - r822 화면 맞춤: 프로브 div를 재사용하고, 뷰포트가 그대로면 리플로우를 건너뛰며, `--vh`도 값이 같을 때 쓰지 않음. 이벤트 칩 줄 스케일은 내용이 바뀔 때만 측정. 피해 숫자/리본 가림 박스 측정은 0.2초→1초.
  - 컷인이 끝나면 `#ccLayer`를 숨겨 합성 레이어를 줄임.
  - 느린 자동 화질(`qlo835`, qLvl≥1이고 고화질이 아닐 때): 스킬 ready 글로우, MVP/약점 무한 애니메이션을 멈추고, 타격음을 노드 수 적은 버전으로 바꾸며 0.12초 전투 보이스 예산을 5→3으로 줄임. 고화질·qLvl 0에서는 기존 연출 유지. 하드 캡은 넣지 않음(r651/r729 등 음성 테스트).
- 헤드리스 전후(같은 150초 자동 전투, CPU 4배, 효과음 켜짐, dpr 1.5, `noAdapt`로 측정 비교). 실제 기기 결과가 아님. SwiftShader라 프레임 간격 중앙값은 이 환경의 그리기 하한에 가깝다.
  - `getBoundingClientRect` 자기시간 18337ms(12.1%)→8302ms(5.5%). 캔버스 `font` 지정 9158ms(6.0%)→4149ms(2.8%). `drawImage` 5402ms(3.6%)→2477ms(1.7%), 프레임당 323.8→311.4회(모트 22회를 1회 레이어로).
  - 가장 바깥 `R.frame` 평균 18.69→17.55ms, 최대 205.9→145.8ms. `C.tick` 평균 2.79→2.02ms, 최대 144.3→119.2ms. 롱태스크 969→907회, 합 82757→74167ms.
  - 프레임 수 1433→1403, 간격 중앙값 둘 다 100ms(이 환경 SwiftShader 하한). 100ms 초과 617→585. 평균 104.4→106.1ms, p90 150→166.6ms는 하한 위의 흔들림이라 개선으로 보지 않는다.
  - GC 자기시간 1425→668ms. 메이저/마이너 GC 횟수와 25초 타임라인의 UpdateLayoutTree(~11.6초)는 거의 같음. qLvl 0·고화질이 아닌 자동 고정 비교라 오디오·CSS 라이트는 이 런에서 꺼져 있고, osc/분은 1848→1828로 비슷.
  - 유휴 컷인 레이어 `#ccLayer`는 캔버스는 남아 있지만 CSS 크기가 0(display:none). 이미지 로드 183→160, 실제 캔버스 리사이즈 651→637.
  - SETUP `C.POW()`는 전후 모두 35930. 처치 150 vs 133은 같은 150초 안의 진행 편차이며 전투식은 바꾸지 않음.
- 서비스 워커 캐시 v835.
- 테스트 qa618/r835.js: 플래그, font/캔버스 가드, 자동 dpr 상한, qlo 클래스, 전투 클록 유지. `G.noSave`.

## r836 — 전투 화면 Recalc Style / CSS 애니메이션

r835 뒤에도 헤드리스 25초 타임라인에서 UpdateLayoutTree가 약 11.6초, CSS Animation 이벤트가 약 3000회였다. 사용자가 남은 끊김도 고치고 배포해 달라고 해서, 레이아웃·스타일 재계산을 줄이는 패스를 이어서 넣었다. 실제 기기 결과가 아님. 전투 수치·타이밍·보상·저장 형식은 그대로이고, 보이는 연출은 기본적으로 같다.

- 원인 (헤드리스 r835 대비, 390×844, 캔버스 dpr 1.5, CPU 4배, SwiftShader. 실제 기기 아님):
  - 매 프레임 `style.width`로 쓰는 막대: 스테이지/보스 HP(`#stBar`), 보스 타이머(`#tBar`), 파티 HP(`.hpb i`). 전역 `.bar i{transition:width .15s}`까지 겹쳐 width 보간이 레이아웃을 계속 일으킴. `$sw`의 값 비교는 되지만 HP·타이머는 매 프레임 문자열이 달라진다.
  - 보스 `$('#stInfo')`에 `toFixed(2)` 초를 매 프레임 써서 텍스트 레이아웃이 남았다.
  - 스킬 쿨 스윕 `--cdp`는 0.1% 단위, 레디 플래시는 `void el.offsetWidth`로 강제 리플로우.
  - 무한 애니메이션 중 레이아웃/페인트가 비싼 것: 임무 `.mission.ready`의 `mready`(box-shadow)와 `mshine`(`left` 이동), 피버 풀 `filter:brightness`, 저체력 `.pp.dng`의 box-shadow 펄스.
  - `frame()`의 `body.cutin`/`body.lcut` 토글은 컷인 시작·끝에만 일어나서, 매 프레임 비용은 막대 width와 무한 CSS가 훨씬 크다. 바디 클래스를 `#battle`로 옮기려다 XP 오브·킬 배너·가이드 검사가 깨질 수 있어 이 부분은 빼 두었다.
- 수정:
  - 전투 HUD 막대(경험치·스테이지/보스 HP·보스 타이머·파티 HP·피버)는 `transform:scaleX`로 채운다. 0.5% 단위, 값 같으면 생략. width 트랜지션은 끈다.
  - 보스 타이머 텍스트는 0.05초 단위로만 갱신(표시는 기존처럼 소수 둘째 자리).
  - `--cdp`는 1% 단위. 레디 플래시는 rAF로 클래스를 다시 넣으며 강제 리플로우는 제거.
  - HUD 상자에 `contain: layout style`(넘치는 글로우는 paint 생략).
  - 임무 샤인·피버 풀·저체력 테두리는 transform/opacity만 애니메이션. 메뉴가 스테이지를 가리면 `#battle.menu836`으로 무한 HUD 애니메이션을 일시 정지.
  - 컷인 클래스(`cutin`/`lcut`)는 `document.body`에 그대로 둔다. `#battle`로 옮기면 바디 레벨 XP 오브(`body.lcut .xpo`), 킬 배너 위치, 가이드 숨김 검사가 깨져서 이 부분은 빼 두었다.
- 헤드리스 전후(같은 조건, UpdateLayoutTree는 25초 트레이스 창). 실제 기기 결과가 아님. SwiftShader라 프레임 간격 중앙값은 이 환경의 그리기 하한에 가깝다.
  - 25초 트레이스 창 UpdateLayoutTree 11640→11006ms(−5.4%), Layout 391→337ms(횟수 493→378). CSS Animation 이벤트 3614→2448(−32%).
  - 프레임 1403→1511. 간격 평균 106.1→99.4ms, p90 166.6→150ms, 100ms 초과 585→535, 150ms 초과 151→131, 200ms 초과 43→31. 중앙값은 둘 다 약 100ms(이 환경 SwiftShader 하한).
  - 가장 바깥 `R.frame` 최대 145.8→126.8ms, 평균 17.55→18.56ms. HUD 평균 3.69→3.50ms. `drawImage` 프레임당 311→294.
  - 롱태스크 907→971회, 합 74167→80319ms로 이 런에서는 늘었다. 한 프레임 최대 간격도 350→400ms. 전투 진행 편차(처치 133 vs 156)와 샘플 흔들림이 있어 개선으로 보지 않는다.
  - SETUP `C.POW()`는 전후 모두 35930.
- 서비스 워커 캐시 v836.
- 테스트 qa618/r836.js: bar836, scaleX 경험치 막대, 컷인 클래스는 body 유지, 전투 클록 유지. `G.noSave`.

## r837 — 메인 전투 0.1~0.2초 끊김 (히트스톱)

r836 배포 뒤에도 실제 휴대전화에서 메인 전투 화면이 0.1~0.2초마다 끊긴다는 제보가 있었다. 헤드리스 마이크로 최적화(r832–r836)와 SwiftShader 프로파일은 이 리듬을 가리고 있었고, 이번엔 코드·로직으로 모션 타이밍을 감사했다. 실제 기기에서 측정한 결과는 아님.

- 원인 (16.67ms 고정 가짜 시계, 12초 자동전투, 가나우리·젤가디스·아멜리아·제로스 파티):
  - 전투 시각은 매 rAF마다 `dt`로 보간된다. 스크롤은 `scroll+=walking*dt*260`, 유닛은 `lerp(..., dt*6)`, 카메라는 `lerp(..., dt*3)`. 스프라이트 포즈도 `dt`에 묶여 있고, 몸 위치가 100–200ms 틱에 양자화되지는 않는다.
  - 다만 `frame()`은 `R.hs>0`이면 시뮬·렌더 `dt`를 ×0.08로 줄이고, 렌더러의 로컬 `hs`는 렌더 `dt`를 다시 ×0.07로 줄인다. 둘 다 장면 전체(스크롤·유닛·카메라)를 잠깐 멈춘다.
  - 일반 자동공격마다 이 정지가 걸렸다. 들어오는 명중은 `R.dmgAlly`가 `R.hs=.09`(90ms 시뮬+화면 정지)를 넣고, 가우리·젤가디스·아멜리아 기본 근접은 로컬 `hs` 40–70ms를 넣었다. 파티 공속(가우리 1.1, 젤가디스 1.4, 아멜리아 1.6 등)과 여러 적의 공격이 겹치면 명중 간격이 약 0.1–0.2초가 된다.
  - 가짜 시계 로그(수정 전): 이동이 거의 0인 구간이 프레임의 16.1%, 한 번의 정지 길이 중앙값 67ms·평균 92ms. 정지 시작 간격 20백분위 0.15초, 중앙값 0.317초. `R.hs` 시작 0.917회/초, `R.hs`가 켜진 프레임 14.3%. 이 주기가 제보와 같다.
- 수정 (전투 수치·인게임 간격·보상·저장 형식은 그대로. 벽시계로 보면 일반 타격의 짧은 정지가 빠져 전투가 조금 더 빠르게 흘러 보일 수 있다):
  - 일반 기본 공격과 들어오는 일반 명중에는 히트스톱·화면 정지를 넣지 않는다. 피격 플린치·넉백·붉은 플래시·약한 셰이크는 남긴다.
  - 치명타·궁극기·처치와 그로기·보스 경고 같은 큰 연출만 히트스톱을 쓰며, 0.5초 쿨다운으로 그 이상 자주 걸리지 않게 한다 (`R.applyHs` / `R.applyVisHs`, `R.hs` 쓰기 가드).
  - 실기기 진단용 가벼운 오버레이: 주소에 `?perf=1`을 붙이거나, 화면 왼쪽 아래 모서리를 1.2초 안에 4번 탭하면 켜진다. FPS, 프레임타임 p95, 미니 그래프, 초당 히트스톱·화면정지 횟수를 보여 준다. 꺼져 있을 때는 매 프레임 불리언 검사만 한다.
- 가짜 시계 전후(같은 12초, 16.67ms 프레임, jsdom. 실제 기기 아님. `C.POW()`는 전후 모두 36394):
  - 거의 이동이 없는 프레임 116→36(16.1%→5.0%). 정지 구간 21→3회.
  - 정지 시작 간격 20백분위 0.15→1.73초, 중앙값 0.317→4.63초. 0.1–0.2초 주기는 사라졌다. 남은 정지는 치명타·궁극기·처치 같은 큰 연출이고, 길이 중앙값은 67ms→183ms(허용된 연출이 더 드물고 조금 길다).
  - `R.hs` 시작 11→4회(0.917→0.333회/초). `R.hs`가 켜진 프레임 14.3%→8.5%. 평균 화면 변위 3.64→4.89(움직임이 더 이어짐).
- 서비스 워커 캐시 v837.
- 테스트 qa618/r837.js: 히트스톱 게이트, 일반 피격에 `R.hs` 없음, 오버레이 기본 꺼짐, `G.noSave`.


## r838 — 캐릭터 그래픽이 뿌옇던 문제 (전투 캔버스 해상도)
- 제보: 전투 화면의 캐릭터 그림이 선명하지 않고 뿌옇다.
- 원인 (헤드리스 Chrome 390×844, devicePixelRatio 3 측정. 실기기 아님):
  - r835가 전투 캔버스 백킹 해상도를 1.5로 제한했고, 자동 품질이 곧바로 1.25까지 내렸다. 폰 화면은 CSS 픽셀당 기기 픽셀이 3이므로 캔버스(585×1266 또는 487×1055)를 브라우저가 약 2~2.4배로 늘려 그렸다. 캐릭터 원본은 약 300px 높이라 원본 문제가 아니다.
  - 스프라이트 캐시(`scaled`)가 그릴 크기의 ×1.15 높이로 구워진 뒤 다시 줄여 그려져, 쌍선형 재표집이 한 번 더 들어가 가장자리가 흐려졌다.
  - 자동 품질은 1.5초 창 한 번만 55fps 아래여도 해상도를 내렸고 다시 올리지 않았다. r837에서 끊김 원인이 사라진 뒤에도 낮은 해상도에 머물렀다.
- 수정 (전투 수치·보상·저장 형식은 그대로):
  - 백킹 해상도는 `min(2, devicePixelRatio × 맞춤된 무대 배율)`(`R.fullDpr`). 자동·고화질 모두 이 값에서 시작한다. 절약 모드는 ×1.
  - 자동 품질은 1.5초 창 두 번 연속(약 3초) 52fps 아래일 때만 2→1.5→1.25로 내린다. 탭 숨김·메뉴 등 0.4초 넘는 공백은 느린 신호로 보지 않는다. 내린 뒤 약 12초 연속 57fps 이상이면 한 단계 올린다. 올린 직후 25초 안에 다시 느려지면 그 단계를 상한으로 고정해 오르내림을 막는다. 품질 단계(qLvl)가 켜져 있으면 올리지 않는다.
  - 스프라이트 캐시를 그릴 크기의 정확한 기기 픽셀 높이(4px 단위 올림)로 굽는다.
- 전후 측정(헤드리스 Chrome 390×844, dpr 3, 같은 시드, 장면은 실시간이라 완전 동일하지 않음):
  - 주인공 영역 라플라시안 분산 중앙값(6장) 139→287(약 2.1배), 상위 1% 가장자리 기울기 33→50.
  - 프레임당 메인 태스크(소프트웨어 래스터, 실기기 GPU 아님): 백킹 1.5에서 약 11.0ms, 2에서 약 14.7~16.0ms(+약 4ms). 스크립트 시간은 약 1.3ms로 같다. 자동 품질이 느릴 때 알아서 내린다.
  - 캡처 비교 이미지: /workspace/r838/*_hero.png.
- 서비스 워커 캐시 v838.
- 테스트 qa618/r838.js: `R.fullDpr`, 모드별 해상도, 가짜 시계로 2창 하강·느린 복귀·상한 고정·탭 숨김 무시, `G.noSave`.

## r839 — 히트스톱·화면정지는 궁극기·보스 처치만, 버스트 프레임 드롭

r837 배포 뒤 실제 휴대전화 오버레이는 대기에서 FPS 59 / p95 17ms / hs/s 0이었고, 보스전에서 더블킬·치명타·보물상자가 겹치면 FPS 57 / p95 33ms / hs/s 2, 5.1M ×24 크리티컬 스타버스트와 보스 화염이 겹치면 FPS 52 / p95 33ms / hs/s 2 / freeze/s 1, 일반 웨이브(보물 고블린, 겹친 치명타 숫자)에서도 hs/s 2 / freeze/s 2, 5-1 설원 일반 웨이브에서 DOUBLE KILL·마도 패스 토스트와 함께 FPS 57 / p95 17ms / hs/s 1 / freeze/s 4가 나왔다. 치명타·일반 처치·더블킬이 여전히 화면을 멈추고 있었다. 실제 기기에서 측정한 결과는 아님(사용자 스크린샷 기준 수정).

- 수정 (전투 수치·인게임 간격·보상·저장 형식은 그대로):
  - 히트스톱(`R.hs`)과 렌더 화면정지(로컬 `hs`, r787 vis)는 궁극기와 보스 처치에만 걸린다. 치명타, 일반 처치, 더블/트리플/멀티킬, 콤보, 토스트, 그로기·웨이브 클리어·상자 같은 다른 연출은 넣지 않는다.
  - 허용된 정지는 최소 1.5초 간격(`R.applyHs` / `R.applyVisHs`, kind `ult`/`boss`). 같은 프레임에 여러 콜백이 몰려도 한 번만 센다.
  - 버스트 드롭: 파티클 동시 240개·프레임당 18개로 나누어 스폰(객체 리터럴 없이 풀), 떠다니는 숫자 상한 10(치명타 동시 2), 겹친 치명타 스타버스트는 한 번만 옆으로 밀어 겹치지 않게, 스택된 ×N 숫자는 캔버스를 재사용, 처치 코인은 기존 코인 풀, FX 상한 28, 바닥 크랙 2개.
- 헤드리스 스크립트 버스트(보스 오우거, 2.00초 타이머, 24연타 치명타 스택 + 두 번째 치명타 + 코인. Chrome SwiftShader, 390×844, dpr 2, `R.noAdapt=1`로 품질 고정, `R.frame` CPU ms. 실제 기기 아님, rAF 간격 아님). 이 환경에서는 약 5~8프레임마다 70~300ms짜리 주기적 스파이크가 전후에도 있어서, 전체 p95를 20ms 이하로 맞추지는 못했다.
  - 전(r838 HEAD, 같은 스크립트): n=72, 평균 42.4ms, 중앙값 10.3ms, p95 185.2ms, 최대 317.9ms. `hsN` 1, `visN` 2(치명타가 화면정지를 켬). 50ms 미만 프레임만 보면 평균 12.6ms, p95 26.9ms.
  - 후(r839): n=72, 평균 42.6ms, 중앙값 16.6ms, p95 162.0ms, 최대 265.4ms. `hsN` 1(셋업 구간의 궁극기), `visN` 0(치명타는 화면정지를 켜지 않음). 50ms 미만 프레임은 평균 13.1ms, p95 21.7ms.
- 진단 오버레이는 그대로(`?perf=1` 또는 왼쪽 아래 모서리 4탭).
- 전체 전투 속도감 1.2배 완화: `D.BAL.pace839 = 1/1.2`(약 0.833). `frame()`의 전투 `dt`와 `R.frame`에 곱해 시뮬·이동·스크롤·애니·이펙트가 같이 느려진다. 기존 ×1/×2 버튼과 곱해지므로 ×1은 예전 속도의 0.833배, ×2는 1.667배다. 타격당 수치·보상 공식은 그대로이고, 벽시계로만 더 천천히 흐른다.
  - 보스 타이머(`B.timer-=dt`)와 월드보스 타이머는 같은 전투 `dt`라서 공격 속도와 함께 늘어난다. 제한 시간 안에 깎아야 하는 양은 전과 같아서 더 어려워지지 않는다. 피버 8초도 전투 시간이므로 지속 중 공격 횟수는 같다.
  - 방치·오프라인 보상(`C.idleSec` / `C.offlineCalc` / `C.kps`)은 `C.now()` 벽시계와 추정 DPS라서 이 배율의 영향을 받지 않는다. 영지 건설, 일일 리셋, 레이드 추정 피해(`estDPS * raid.time`)도 그대로다.
  - 일일/주간 미션·업적은 처치·시전 횟수 기준이라 보상은 같고, 자동전투로 채우려면 벽시계로는 약 1.2배 걸린다.
- 서비스 워커 캐시는 r841이 먼저 올라가 있어 v841을 유지한다(내리지 않음).
- 테스트 qa618/r839.js: kind 게이트, 1.5초 쿨다운, 일반 피격·치명타·더블킬에 정지 없음, `pace839`가 ×1/×2와 곱해지고 방치·오프라인 보상은 그대로, `G.noSave`.

## r841 — 동료 체력이 깎이지 않던 문제 (웨이브 정리 회복 + 적 표적)
- 제보: 전투에서 동료들의 체력이 깎이지 않는다.
- 분석 (헤드리스 jsdom 시뮬레이션, `G.noSave`, 가짜 시계 0.1초 틱, 자동 육성 1시간. 실기기 아님):
  - 표시 문제가 아니었다. 파티 HUD 막대(`#partycol .hpb i`, r832/r836 `scaleX`)는 매 프레임 실제 `a.hp/a.max`를 읽고 있었고, 체력을 40%로 낮추면 `scaleX(0.4)`와 40% 글자가 바로 나왔다.
  - 원인 1 (로직): 일반 웨이브를 처치할 때마다 `reviveAll(.5)`로 살아 있는 모든 아군에게 최대 체력의 +50%를 줬다. 웨이브는 약 7초마다 끝나는데 동료가 한 웨이브에서 받는 피해는 보통 1~3%라서, 맞은 흔적이 다음 웨이브 시작 전에 전부 지워졌다. 시뮬레이션에서 동료 평균 체력 99.5%, 동료 4명이 동시에 100%인 시간 68%, 웨이브마다 가장 낮은 동료 평균 97.2%.
  - 원인 2 (로직): 적의 단일 공격 대상은 40%가 리더(리나) 고정, 나머지 60%가 살아 있는 5명 중 무작위였다. 그래서 리나가 약 52%, 동료는 각각 약 12%만 맞았다. 동료는 분당 3~4번 맞았고, 리나는 약 15번 맞았다.
  - 힐러(아멜리아 8% 회복), 회복 마법(55% 미만에서만), 물약(보스전만), v36 부활, 흡혈은 원인이 아니었다. 회복량은 총 피해량과 비슷한 수준이었고 낭비되는 쪽은 웨이브 정리 회복이었다.
- 수정 (경제 수치·보상·저장 형식·보스/던전 수치는 그대로, `core.js`의 `C.R841`):
  - 웨이브 정리 때 살아 있는 아군 회복 `+50%` → `+0%`(`C.R841.heal = 0`). 쓰러진 아군은 전과 같이 50%로 돌아온다. 스테이지 클리어, 보스 시작·실패, 월드 보스, 보스 러시, 파티 전멸 재정비는 그대로 100% 회복이다.
  - 적의 리더 우선 표적 확률 `40%` → `20%`(`C.R841.lina = 0.2`). 맞는 비율은 리나 약 36%, 동료 각각 약 16%가 된다. 적이 주는 총 피해량은 그대로이고 나눠 맞는 몫만 바뀐다. 두 값은 `C.R841`에서 바로 조정할 수 있다.
- 전후 (헤드리스 시뮬레이션, 자동 육성 1시간, 기본 파티 가우리·젤가디스·아멜리아·보린, 같은 코드 경로. 난수 오차 있음):
  - 일반 웨이브 동료 평균 체력 99.5% → 89.5%, 동료 모두 100%인 시간 68.4% → 11.2%, 웨이브마다 가장 낮은 동료 평균 97.2% → 84.5%.
  - 보스전 동료 평균 체력 94.4% → 92.5%(최저 9% → 14%, 시뮬레이션 편차 범위).
  - 파티 전멸 0회 → 0회, 보스 실패 25회 → 23회, 1시간 도달 스테이지 3-2 → 3-2. 육성을 거의 안 한 경우(1시간)도 전멸 0회, 도달 2-1 → 2-1.
  - 리나 표적 비율 52% → 35.7%, 동료 각각 12% → 15.5~16.7%(3000회 적 공격 시뮬레이션).
- 서비스 워커 캐시 v841.
- 테스트 qa618/r841.js: 웨이브 정리 후 체력 유지·쓰러진 아군 50% 복귀·스테이지/보스 시작 100%·표적 분포·`C.R841.lina` 조정·HUD 막대 값·경제 수치 불변, `G.noSave`. 시뮬레이션 스크립트 qa618/sim841c.js.

## r840: 성장 2배 어렵게 (비용 x2, 보상 x0.5, 동료 성장 포함)
- 노브: `D.BAL.g840 = {cost:2, rew:.5, orb:1, comp:{book:2, shard:.5, bookGain:.5}}` (`cost`/`rew`를 1로 두면 r841 수치로 돌아간다). 코드는 game.js 맨 끝 r840 블록 한 곳. 세이브 형식은 그대로(레벨·장비·동료 단계 유지, 마도 특성만 선택적 마커 `S.tal840`을 추가).
- 비용 x2 (성장 지출만): 경지 수련(마력·체력·방어·집중, `C.cost`), 레벨업 필요 EXP(`C.needExp`), 장비 강화 골드+강화석(`C.enCost`), 동료 스킬 강화 골드+강화석(`C.skCost`), 클레어 바이블 골드+조각(`C.relicCost`), 동료 레벨업 골드(`C.compUpCost`)와 동료 수련서(`C.compUpMat` 1→2), 동료 ★승급 조각(`C.starCost`), 각성 조각+골드(`C.awCost`), 등급 승급 조각·골드·수련서·세력 증표(`C.rarUpCost`), 펫 Lv↑ 골드(`lvC`), 영지 건물 골드(`C.bCost`), 마도 특성 포인트(`C.TALC` 1..5→2..10, 이미 배운 단계는 예전 값으로 계산해 포인트가 사라지지 않는다).
- 보상 x0.5: `C.goldKill`/`C.expKill`을 한 번 곱해서(v48 INC_TRIM과 같은 방식) 처치·보스 클리어, 방치/오프라인(r826 offGold 0.25 위에 추가로 x0.5, 방치 골드는 합쳐서 x0.125), 빠른 사냥, 일일 던전, 탑, 원정 골드, 월드보스 골드, 협회 출석, 룰렛·낚시 골드, 출석 이벤트 골드, 장비 판매가가 모두 따라간다. 강화석·조각은 처치(소수점 이월), 방치, 오프라인, 빠른 사냥, 일일 던전에서 x0.5(0이 되지 않게 최소 1).
- 동료 성장: 수련서 획득(소환 아이템 결과) x0.5(최소 1), 중복 조각(`C.SHV`) x0.5(최소 1; 팝업·장부와 같은 값). 수련서는 레벨업에 있으면 소모될 뿐 필수가 아니라(기존 규칙 유지) 막히는 곳은 없고, 등급 승급에서는 필수 재료다. 소환 확률·가격·천장은 그대로.
- 그대로: 보석, 마정구(`orb` 노브 1), 소환 가격, 보석/현금 상점 상품과 가격(골드 주머니·특가 골드·협회 기부·골드 거래 가격은 `C.goldKill0`로 r841 금액 유지), 마도 패스 보상, 업적·미션·주간 보상(전부 보석), 투기장·레이드.
- 예상치(테스트 환경 시뮬, 실제 기기 아님): 방치만 하는 프로필 2-1 도달 8.2시간→24.5시간, 3-1 41시간→99시간. r825 벽 시험의 2-1 벽(레벨 12 파티가 훈련+같은 스테이지 반복)이 35분 이내에서 약 86분(보스 실패 약 24번)으로 늘었다. 하드월은 없다(수련서는 필수가 아니고, 던전·특성은 천천히지만 계속 열린다).
- 서비스 워커 캐시 v842. 테스트 qa618/r840.js(`G.noSave`), 옛 수치를 박아 둔 r641·r640·r659·r660·r694·r696·r707·r709·r825·r826·r828·r829·r830을 새 수치로 갱신.

## r842 — 하나의 난이도 곡선 (적 피해 · 리나 · 동료 · 강화 · 장비) + 실제 전멸

음성 요청: 초보는 어렵게, 숙련자는 실력에 맞게. 성장(r840 비용 x2·보상 x0.5, 동료 수련서 x2·조각 x0.5), 적 피해, 웨이브 회복, 보스 제한시간, 전투 속도 1/1.2(r839)를 같은 곡선에 묶고, 육성을 건너뛰면 실제로 쓰러지게.

측정 (모두 헤드리스 jsdom 시뮬레이션, G.noSave, 실제 기기 아님, qa618/sim842.js · sim842w.js):
- 변경 전(r840+r839+웨이브 회복 50%): 5시간 진행에서 전멸 0회, 육성을 전혀 안 해도(방치형) 전멸 0회. 필드 웨이브에서 죽는 건 4스테이지 이상 뒤처졌을 때뿐(전투력/권장 0.3 이하).
- 원인: 적 공격력이 고정 곡선(1.42^i)이고 필드 몹 공격이 기대 체력의 1~7%라 웨이브 클리어 +50% 회복이 항상 이겼다.

변경 (knob은 core.js C.R842):
1. 기대 성장 곡선 ref: 리나 ATK 25×1.335^i, HP 172×1.33^i (헤드리스 숙련 프로필에서 맞춤). 필드 적 ATK = fA(.29, 1챕터 .47) × refHP(i) × q × r825 챕터 경사, 보스 ATK = bA(.147) × refHP(i) × r825 보스 경사. 적 HP·보스 제한시간(30초 게임시간)·보상은 그대로.
2. 성장 지수 C.gIdx842 = √(리나 ATK/refATK × 리나 HP/refHP). 1 = 곡선 위. 사망선 0.8, 전멸선 0.6 (아래 표).
3. 실제 전멸: 필드에서 파티 전멸 1회 = 재정비(웨이브 0, 체력 100%) + '전멸' 카드, 같은 스테이지 2회 = 이전 스테이지로 후퇴, 자동 보스는 보스 실패와 같은 조건(전투력 x1.08 또는 3분) 후 재도전. 골드·젬·레벨·아이템 손실 없음. 새 저장 키는 S.wp842, S.stats.wipes842뿐.
4. 이유 표시: 전멸 카드와 보스 DEFEAT 카드에 '전투력 X / 권장 Y · 가장 부족: (마력 수련 / 체력 수련 / 장비 칸 채우기 / 장비 강화 / 동료 레벨업)'. G.hint842가 5개 축을 곡선 대비 비율로 정렬.
5. 강화 체감: 단계별 +15,14,12,11,10,9,8,7,6,5,5,4,4,3,3% (합 +116%, 이전 +10%씩 +150%). 비용 곡선은 그대로라 뒤 단계일수록 골드당 효율이 줄어든다. C.enMul.
6. 장비 칸 역할 (주 스탯은 저장된 그대로 공격/체력, 보조 효과는 칸마다 하나씩, 강화 1단계당): 지팡이 주무기(보조 없음), 오브 주문 피해 +1.5%, 반지 치명타 +0.4%p, 머리장식 동료 공격력 +1%, 망토 받는 피해 -0.8%p, 장화 회피 +0.3%p, 부적 회복량 +2%, 장갑 막기 +0.4%p. 강화 화면에 '보조 효과' 줄.
7. 동료 성장: 동료 레벨당 최대 HP +1.5%, 받는 피해 -0.3%p(최대 12%p) 추가 (공격 +5%는 그대로, knob C.R842.comp.atk). 동료 유효 HP 성장률이 리나 ATK·유효 HP 대비 스테이지당 ±3%p 안에 들도록 맞춤.
8. 웨이브 클리어 회복: 살아 있는 아군 +50% (r841의 0 → 사용자 지시로 복구). 리나 표적 편중 20%, 쓰러진 동료 50% 복귀는 r841 그대로.

웨이브 사망 스윕 (헤드리스, 1-4/1-7/2-4/2-7/3-3, 각 24웨이브, 빌드 = 숙련 시뮬 스냅샷을 N스테이지 뒤처진 상태로):
| 뒤처짐 | 전투력/권장 | 성장지수 | 웨이브당 사망 전→후 | 웨이브당 전멸 전→후 |
|---|---|---|---|---|
| 0 (그 스테이지 클리어 빌드) | 0.96~1.05 | 1.0~1.2 | 0 → 0.01~0.02 | 0 → 0 |
| 1 (도착 직후) | 0.7~0.83 | 0.8~1.0 | 0 → 0.01~0.18 | 0 → 0~0.03 |
| 2 | 0.5~0.6 | 0.56~0.67 | 0 → 1.1~1.6 | 0 → 0.14~0.25 |
| 3 | 0.35~0.44 | 0.4~0.54 | 0.04~0.06 → 6~10 | 0 → 1.1~1.7 |
| 4 | 0.25~0.31 | 0.25~0.36 | 1~3.4 → 매 웨이브 전멸 | 0.2~0.5 → 매 웨이브 |

QA: qa618/r842.js (jsdom, G.noSave). r841.js는 r842가 회복 knob을 .5로 되돌린 것을 허용하도록 수정. sw v843 (r840이 v842 사용).

진행 시뮬 (헤드리스, 5시간 실시간 ×1 기준, 시드 2개 평균, 방치/오프라인 제외, sim842.js):
| 프로필 | 3-1 클리어(분) 전→후 | 5시간 도달 전→후 | 필드 전멸 전→후 | 필드 사망 후 |
|---|---|---|---|---|
| 초보(자동, 힐러 없음, 최저가 수련만) | 190 → 205 | 3-3~3-4 → 3-3~3-4 | 0 → 2 | 21 (리나 8.5) |
| 숙련(힐러·시너지, 궁극기 보스용, 강화·동료 레벨) | 114 → 130 | 3-7 → 3-6 | 0 → 0 | 0 |
| 방치(육성 안 함) | 1-6 정체 → 1-6 정체 | - | 0 → 42 (후퇴 19.5) | 404 (리나 113) |
동료 성장 정렬 (숙련, 2-7→3-5, 스테이지당): 리나 ATK +39.0%, 리나 유효 HP +41.9%, 동료 유효 HP +44.4% (허용 ±3%p 안, 동료 HP/DEF knob .015/.003 기준 스냅샷 재계산; 진행 시뮬은 .02/.004로 돌림).
회귀 (621–842, 217개): 병렬 실패 622 629 630 644 650 654 655 663 676. 622/630/650/654 기존, 629/644/663 단독 통과, 655 타이밍 불안정(r840 트리에서도 3/3 실패, master 1/3), 676은 r840 트리에서도 실패(r840 발생). 707/709/817 통과.

## r843 아이폰 홈 화면 앱에서 게임이 작게(가로·세로 약 82%) 나오던 문제
- 증상: 아이폰 홈 화면 앱에서 좌우 검은 띠 약 9%씩, 위 약 7%, 아래 약 11%. 게임 상자가 화면의 82%×82%.
- 원인: iOS 설치 앱(black-translucent, viewport-fit=cover)은 페이지가 화면 전체를 덮고 안전 영역도 화면 끝 기준인데, window.innerHeight(와 고정 측정 상자)가 화면보다 상태바 높이만큼 짧게 읽힌다(393×852 폰에서 793). r822는 찾은 높이 중 가장 작은 값을 쓰고 r817은 거기서 위·아래 안전 영역을 또 빼서 상태바가 두 번 빠졌다. 배율 0.829(원래 0.899), 게임 높이 700(759), 아래 띠 93(34).
- 변경(표시만): iOS 설치 앱일 때만 (1) 보이는 높이를 실제 화면 높이(screen.height, 가로면 맞바꿈)로 쓴다. 창 폭이 화면 폭과 같고 읽은 높이가 화면보다 20% 이내로 짧을 때만. (2) 아래 안전 영역(홈 바 줄)은 40%만 비운다(하단 메뉴에 자체 아래 여백 8px), 위(상태바·다이내믹 아일랜드)는 그대로 전부. 사파리 탭·안드로이드·PC는 변화 없음. 사파리 탭은 주소창·도구 막대가 화면을 차지해서 원래 작게 보이며, 홈 화면 앱으로 열면 더 크게 나온다.
- 헤드리스 에뮬레이션(실기기 아님) 393×852: 가로 82.3%→91.6%, 위 59px 그대로, 아래 93→14px. 화면 비율·배치·전투·경제·저장 변화 없음. sw 캐시 v844.

## r844 아이폰 홈 화면 앱에서 게임 아래쪽이 잘리던 문제 (r843 후속)
- 증상: 아이폰 15 프로 홈 화면 앱에서 하단 메뉴가 반쯤 잘리고 그 아래가 검게 비었다(화면 y 약 793에서 끊김).
- 원인: r843은 보이는 높이를 화면 높이(852)로 올려 게임 상자를 크게 놓았는데, 게임을 담는 body가 position:fixed + overflow:hidden이라 상자 높이가 짧은 레이아웃 뷰포트(793 = 852 − 상태바 59)까지만이었다. 그래서 상자 밖(793 아래)은 잘리고, 바깥 배경색만 칠해졌다. iOS 26 홈 화면 앱은 innerHeight·100dvh·100svh는 상태바만큼 짧고 100lvh·100vh만 화면 전체(852)를 알려 준다(WebKit 버그 313800 등 공개 보고와 같은 현상).
- 변경(표시만, iOS 홈 화면 앱일 때만): 보이는 높이를 가짜 화면 높이 추정이 아니라 측정한 100lvh(고정 투명 상자)로 잡고 — 없으면 screen.height — 그 높이만큼 html·body 상자 높이도 같이 올린다(!important 인라인). innerHeight가 스스로 852로 맞으면 올린 높이는 바로 걷는다. 게임 상자는 위 안전 영역(상태바·다이내믹 아일랜드) 아래에서 시작해 아래 안전 영역의 40%를 남기고 끝나므로 하단 메뉴가 홈 바 위에 놓인다. 사파리 탭·안드로이드·PC는 변화 없음.
- 한계: 기기 자체는 확인하지 못했다. 홈 화면 앱은 설치할 때의 상태바 설정을 기억하므로 그래도 이상하면 아이콘을 지우고 다시 추가해야 할 수 있다. sw 캐시 v845.

## r845 소환 결과 카드의 하얀 장식 테두리가 오른쪽·아래로 어긋나던 문제
- 증상: 동료 소환 1회 결과 팝업에서 아이템 카드(예: 인간(용병·도적) 증표 ×3)는 가운데에 있는데, 카드를 감싸야 할 하얀 장식 광원 테두리가 오른쪽·아래로 밀려 따로 떨어져 보였다. 10회 결과에서도 같은 방식이면 테두리가 카드보다 훨씬 컸다.
- 원인: r827이 테두리 그림(.sg827, glow_*.webp, 고유 크기 272×360)을 position:absolute에 inset:-18% -14% 와 width/height:auto 로 놓았다. 그림(교체 요소)은 width가 auto이면 고유 크기를 쓰고 left·top만 적용해, 오른쪽·아래 inset으로 늘리는 계산을 하지 않는다. 그래서 1회 카드(150×225) 왼쪽 위에 272×360 그림이 놓여 가로 약 40px, 세로 약 27px 밀려 보였다. 헤드리스 크롬 390×844와 아이폰 15 프로(393×852) 홈 화면 에뮬레이션에서 똑같이 재현됨. r843·r844 화면 맞춤과는 무관하고, 특정 기기만의 문제가 아니다.
- 변경(표시만): 테두리 크기를 부모 칸(.srf) 기준 width:128% · height:136%, 위치 left:-14% · top:-18% 로 명시해 카드 한가운데에 맞춘다. 1회·10회, 어떤 화면 배율에서도 같다. 동료 공개 화면의 비슷한 광원(.sh827g)도 같은 이유로 크기를 명시했다. 소환 확률·보상·저장 변경 없음. sw 캐시 v846.

## r846 — 초반 드래곤 슬레이브가 너무 세던 문제, 스킬은 강화해야 세지게
- 증상: 초반에 드래곤 슬레이브를 쓰면 화면에 나와 있는 적 무리가 한 번에 사라졌다. 스킬 위력은 리나 공격력만 따라가고, 스킬을 강화하는 칸이 없었다.
- 원인(헤드리스 시뮬, 실기기 아님): 드래곤 슬레이브는 1-1부터 쓸 수 있고, 쿨 30초, 마나 없음, 배율 ×9, 광역인데 궁극기라 다른 광역처럼 0.7배가 붙지 않는다. r842 성장 스냅샷 기준 1-1~3-1에서 화면 안(최대 6마리) 체력을 거의 100% 지웠고, 예비 소환을 뺀 웨이브 전체 체력의 약 55–62%를 한 번에 깎았다(예비는 맞히지 않음). 보스 한 방은 초반 약 5–13%. 자동 시전은 파이어볼을 먼저 써서 자동으로는 잘 안 나가지만, 직접 누르면 화면에 보이는 적이 바로 쓸린다. 동료 스킬은 이미 골드·강화석으로 강화되고 공격력이 레벨당 +8% 올라간다(C.skUp, r840 비용 x2). 이 체계는 그대로 두었다.
- 변경: 리나 스킬(파이어볼·힐·드래곤 슬레이브 등)의 기본 위력을 낮추고, 스킬 레벨(Lv.1–10)을 올려야 위력이 커지게 했다. 레벨 보너스는 강화처럼 점점 작아진다. 궁극기(드래곤 슬레이브, 기가 슬레이브)는 시작 배율이 더 낮다(Lv.1 기본 대비 22%, 일반 스킬은 40%). Lv.10이면 예전 위력(100%)으로 돌아온다. 비용은 골드와 강화석이고 r840 비용 x2를 따른다. 보석 구매·소환 확률·가격은 건드리지 않았다. 강화 칸은 기존 강화 → 스킬 편성 화면 아래쪽에 두었고, 버튼은 기존처럼 누르는 반응이 있다.
- 저장: 새 키 S.spl은 선택 사항이다. 새로 시작하는 저장본은 S.spl을 빈 객체로 두어 모든 스킬이 Lv.1이고, 스테이지만 올라간다고 세지지 않는다. 키가 없는 옛 저장본은 최고 도달 스테이지로 환산한 레벨을 쓴다(1-1은 Lv.1, 3-1부터 Lv.10). 이미 중후반인 플레이어가 갑자기 약해지지 않게 하려는 것이다. 키는 처음 강화할 때 모든 스킬을 그 환산 레벨로 적고, 그 스킬만 +1 한다.
- 숙련 플레이어가 스테이지에 맞춰 강화한다고 가정하면(C.splKept, 5-1에서 Lv.10): 1-1은 Lv.1(약한 마무리), 3-1은 Lv.6(예전 대비 약 84%), 5-1은 Lv.10(예전과 같음). 강화하지 않으면 계속 기본 배율만 쓴다. 헤드리스 숫자는 커밋 메시지·채팅 표에 적는다. sw 캐시 v847.

## r847 — 폰이 뜨거워지는 문제 (프레임 제한 · 전면 가산 합성 제거 · 숨김 때 정지)
- 증상: 아이폰 15 프로 홈 화면 앱에서 오래 켜 두면 폰이 뜨거워졌다.
- 원인(헤드리스 크롬 393×852 @3x, 소프트웨어 렌더링 — 실기기·실제 발열 측정 아님):
  1. 전투 캔버스를 화면이 새로 그려질 때마다(60Hz, ProMotion이면 최대 120Hz까지) 뒤에서 앞까지 다시 그렸다. 지금 백킹 해상도는 ×2(780×1688 = 1.3M 픽셀)라 초당 약 70M 픽셀을 그렸다.
  2. 배경의 떠다니는 빛 알갱이(motes)가 알갱이 22개(10×10)를 위해 390×844 오프스크린을 50ms마다 다시 그리고, 그 전체를 매 프레임 캔버스 전체에 'lighter'(가산)로 합성했다. 구역별 래스터 시간 측정에서 이 한 패스가 약 40%였다.
  3. 전체 화면 메뉴가 전투를 가려도 루프는 같은 속도로 돌았고(그리기만 건너뜀), 숨겨졌을 때 루프를 따로 멈추지 않았다.
  4. 화면 비율에 맞춘 해상도 자동 조절(AQ)은 fps만 보고, "폰이 60fps는 내는데 뜨겁다"는 못 잡는다.
- 변경(표시/전력만, 전투 수치·보상·저장 형식 그대로):
  - 프레임 조절기(G.gov847): 터치한 뒤 6초 동안, 컷인·히트스톱 중에는 60프레임, 가만히 두고 보기만 하거나 전체 화면 메뉴가 전투를 덮을 때는 30프레임, 120Hz 화면에서도 60을 넘기지 않는다(90Hz면 매 프레임, 144Hz면 72). 렌더 간격은 실제 화면 주사율을 재서(rAF 간격 중앙값) 그 정수 배로 맞춰서 45fps 같은 어중간한 값이 나오지 않는다. 터치하면 바로 60으로 돌아온다.
  - 게임 시간은 지난 실제 시간(dt = 경과 시간)으로 계산해서 프레임을 줄여도 전투·쿨타임·타이머 속도가 같다(같은 1초에 시뮬레이션 시간 0.833 vs 0.833 확인). 방치·오프라인 보상은 실제 시계 그대로.
  - 숨겨지면(홈으로 나가기 · 다른 앱) 루프 정지, 돌아오면 다시 시작. 오디오는 이미 숨김 때 일시정지(r735 이후).
  - 배경 빛 알갱이는 오프스크린 없이 22개를 캔버스에 바로 그린다(모양 같고 움직임은 더 부드러움).
  - 해상도 자동 조절은 조절된 프레임(60 또는 30)을 기준으로 판단해서, 30프레임으로 줄였다고 해상도를 깎지 않는다.
  - 설정 > 프레임: 자동(기본) / 60 / 30 절전. 그래픽 품질 '절약'이면 자동에서도 30프레임. 해상도(×2)는 그대로 두었다: ×1.75, ×1.5와 같은 장면 크롭을 비교하니 캐릭터 외곽선이 눈에 띄게 흐려져 r838 선명도 작업을 되돌리는 값이라 쓰지 않았다.
- 헤드리스 측정(전투 화면 10초, 소프트웨어 렌더링, 상대 비교용): 렌더러 CPU 104% → 가만히 두고 보기 63%(-39%), 터치 중 60프레임 92%(-12%), 초당 그린 픽셀 71M → 39M(-45%) / 78M, R.frame 평균 2.0ms(자바스크립트 시간은 거의 그대로, 비용은 래스터쪽). 발열 감소는 예상치이며 실기기에서는 확인하지 못했다.
- 한계: 아이폰이 홈 화면 앱에서 rAF를 60으로 이미 제한하고 있다면 "터치 중" 이득은 알갱이 패스 제거분(약 12%)뿐이고, 큰 이득은 30프레임 구간에서 나온다. 햇살(sunbeam) 패스와 구름 그림자는 그대로다. sw 캐시 v850.

## r846b — 초반 드래곤 슬레이브가 화면의 적을 한 번에 지우던 문제 (r846 후속)
- 증상: r846에서 드래곤 슬레이브 Lv.1 배율을 예전 위력의 22%로 낮췄는데도, 1-1에서 화면에 보이는 적 6마리가 거의 그대로 쓸렸다(헤드리스: 한방 90%, 화면 안 체력 98.6%). 초반(1~2챕터) 체감이 바뀌지 않았다.
- 원인: 초반 잡몹 체력이 낮아, 줄어든 ×9도 한 방에 죽이기 충분했다. 숙련 프로필은 같은 스테이지에서 공격력이 초보의 약 2배라 배율만 낮춰서는 더 잘 지워졌다.
- 변경: 리나 궁극기(드래곤 슬레이브, 기가 슬레이브)가 보스가 아닌 필드 적에게 줄 수 있는 피해를, 스킬 레벨에 따라 그 적 최대 체력의 일부로 상한한다(C.R846.ultCap). Lv.1은 55%(목표 50–65%), Lv.2·3은 62%·72%라 화면을 한 번에 지우지 못하고, 이후 상한이 올라 Lv.10에서는 상한이 없어 5-1에서 숙련 강화 시 예전 위력과 같다. 상한은 계산된 피해가 그보다 클 때만 적용된다. 보스·월드보스는 상한하지 않는다(기존 배율만). 적 체력·강화 비용·S.spl·옛 저장본 환산은 그대로다. sw 캐시 v849.

## r850 — 레벨이 너무 빨리 올라서 레벨업 간격을 늘렸다 (전투력은 그대로)
- 증상: 처음 10분에 레벨이 5까지, 30분에 11, 1시간에 17까지 올랐다(헤드리스 시뮬레이션: 숙련 프로필, 실기기 아님). 레벨업이 2~4분마다 떴다.
- 원인: 처치 EXP는 스테이지마다 ×1.24로 커지는데 다음 레벨 필요 EXP는 레벨마다 ×1.17뿐이고, 초반 스테이지는 1~5분이면 끝나서 스테이지 하나당 레벨이 약 1.4개씩 오른다. r840의 "필요 EXP ×2"는 곡선을 위아래로 옮길 뿐이라 레벨업 빈도는 그대로였다(레벨만 4쯤 낮아짐). 레벨 올리는 속도는 비용의 크기가 아니라 비용이 커지는 비율로 정해진다.
- 레벨 올리는 건 처치 EXP뿐 아니라 방치·오프라인·일일 던전·탑도 같은 C.gainExp를 쓴다. 동료 레벨(골드+수련서로 구매)과 계정 레벨(리나 Lv와 같음)은 EXP로 오르지 않는다.
- 변경(`C.R850`): 필요 EXP = 기존 필요 EXP(r840 ×2 포함) × `mult850(Lv)`. mult는 Lv1에서 ×2.0, Lv12까지 레벨마다 +9%(최대 ×5.4), 그 뒤 레벨마다 -3.5%로 내려와 Lv60에서 ×1, 그 이후는 ×1. 그래서 Lv60 누적 EXP는 예전의 ×1.31(스테이지 한 칸쯤 늦음)이다. 켜고 끄기: `C.R850.on`.
- 전투력은 그대로: 공격력/HP는 `C.lvStat()`(= 평생 EXP를 예전 곡선에 넣었을 때의 레벨, `S.xp850`)로 계산한다. 같은 EXP면 예전과 같은 공격력·HP·전투력이다. 화면에 보이는 Lv만 느려지고, 레벨 하나의 값어치는 더 커졌다. 난이도 기준(C.R842.ref)과 권장 전투력, 적 공격력 곡선은 손대지 않았다.
- 기존 저장: Lv와 EXP를 그대로 두고(레벨이 내려가지 않음), 그 시점의 평생 EXP를 예전 곡선으로 환산해 시작한다. 이후 레벨업만 느려진다. 저장 형식은 선택 키 `xp850`, `xpL850`, `lvS850`만 추가.
- 안 바뀐 것: 처치 EXP, 골드, 보석·소환·패키지·패스 보상, 전직 Lv(2차 60 / 3차 150), 개방 조건(G.UNL은 스테이지 기준), 신규 미션 레벨 목표(25/40/55, 날짜 조건은 그대로라 늦게 달성될 수 있음).
- 캐시: r834의 공격력/HP 캐시 서명에 `lvStat`을 넣어, 화면 Lv가 안 올라도 스탯 레벨이 오르면 값이 갱신된다.

## r851 — 새 게임에서 스킬 레벨이 스테이지를 따라 자동으로 오르던 문제 (r846 회귀)
- 증상: r846 이후 qa618/r717(영지 전체 수확 골드)과 r682(편성 카드 탭 시 골드가 그대로인지)가 깨졌다. r845(54b533b)에서는 통과하고 r846(9e0dc8f)부터 실패한다(헤드리스). 실제 신규 플레이도 스테이지를 밀면 스킬을 강화하지 않았는데 위력이 올라 갔다.
- 원인: 새 게임에 `S.spl={}`(모두 Lv.1, 스테이지와 무관)을 넣는 `C.load` 훅이 `game.js` 맨 아래 IIFE에 있는데, 실제 부트는 파일 맨 위 `C.init()`이라 훅을 타지 못했다. `S.spl`이 없는 채로 시작하면 `C.splLv`가 `C.splLegacy(maxSi)`로 떨어진다. 스테이지를 밀거나 테스트가 `maxSi`를 올리면 골드·강화석을 쓰지 않고 모든 리나 스킬이 올라, 3-1부터는 Lv.10이 된다. 초반 필드에서 강화된 드래곤 슬레이브가 잡을 처치하면서 나온 골드가, 수확량·편성 탭처럼 골드가 그대로여야 하는 검사에 섞였다. 강화로만 세지게 한다는 r846 설계와도 어긋난다.
- 변경: 스크립트가 다 로드된 뒤, 이미 부팅된 저장본에도 같은 신규 게임 처리를 한다(진행이 없는 세션만 `S.spl={}`). `spl` 키가 없는 옛 저장본은 그대로 `C.splLegacy`를 쓰고, `C.load` 훅·비용·배율·궁극기 상한은 그대로다.
- 같이: r850에서 화면 레벨은 그대로인데 스탯 레벨(`C.lvStat`)만 오를 때 `C.refreshMax()`를 호출해, 아군 최대 HP가 예전 레벨업 때처럼 스탯 곡선을 따라가게 한 수정을 유지한다. sw 캐시 v852.

## r852 — 가방 칸에서 아이콘이 어긋나고 장비·개수가 잘리던 문제
- 증상(아이폰 15 프로 홈 화면 앱, v852): 가방의 재화·소모품 칸에서 아이콘이 한쪽으로 밀리고, 오른쪽 아래 개수 숫자는 한 글자만 보이거나 거의 가려졌다. 장비 탭에서는 아이콘 왼쪽이 잘려 장비 그림이 반만 보였고, 오른쪽 끝에 "L"처럼 보이는 잘린 글씨(+강화 배지는 오른쪽 위에 남아 있음)가 있었다. 아래 상세 카드는 정상이었다.
- 원인: r611이 가방 칸에 `.brow611`을 붙이면서, 가로 나열(아이콘+이름+개수)용 `display:flex; flex-direction:row; gap:8px`를 4열 격자 칸에도 그대로 적용했다. 격자용 덮어쓰기는 테두리·패딩만 바꿨고, 개수를 `position:static`으로 두어 아이콘 옆에 남겼다. 칸 너비는 약 76px인데 아이콘만 48px라, 이름(`<small>`) 너비는 0으로 줄고 개수/"Lv.N"은 오른쪽 끝에 좁게 남았다(장비의 잘린 "L"은 "Lv.8"의 L). 아이콘은 왼쪽에 붙어 `bg_slot.png` 테두리(그림의 약 13%)에 가려졌고, 재화 개수는 오른쪽 테두리에 잘렸다.
- 변경(표시만, 수치·저장 형식 그대로): 가방 격자 칸(`.bagg .bi.brow611`)만 세로 배치로 되돌린다. 아이콘은 금색 테두리 안쪽 가운데, 개수는 오른쪽 위 배지, 장비는 왼쪽 위에 Lv·오른쪽 위에 +강화, 이름은 칸 아래쪽에 들어가며 길면 말줄임. 도감 칸(`.bi`, `.brow611` 없음)은 그대로다. sw 캐시 v853.

## r853 — 강화 화면에서 장비·재료 아이콘이 안 보이던 문제
- 증상(사용자 폰 스크린샷, v853): 단련 > 강화(강화 · 육성, 장비 강화 탭) 위 8칸 장비 격자에 등급 색 테두리와 +강화 숫자(+10, +2, +4 …)만 보이고 장비 그림이 없었다. 모루 위 선택한 장비 칸(떡갈나무 지팡이 +10, 능력치·성공 확률 문구는 보임)도 비어 있었고, 아래 골드·강화석 재료 칸은 어두운 흐린 사각형만 남았다. 하단 탭 아이콘은 정상.
- 원인: 장비 칸(`.eni img`)·선택 칸(`.eqbig img`)이 가로·세로를 %로 두고, 칸은 `display:flex`에 `.eni` 높이는 `aspect-ratio`로 잡는다. 웹킷(iOS)에서는 이 조합에서 이미지 높이 % 기준이 0이 되어 그림만 사라지고, 테두리와 절대 위치의 +N은 남는다. 재료 아이콘은 `class=emi`라 r353의 전역 `img.emi`(이모지 대체, `height:1.25em;width:auto`)와 겹치고, 어두운 `.emf::before`와 `fr_common.png` 테두리만 보일 수 있다. 헤드리스 크롬 393×852 @3x(소프트웨어 렌더, 실기기 아님)에서는 % 높이가 계산되어 아이콘이 보였고, 같은 레이아웃이 폰에서 접히지 않도록 px로 고정했다.
- 변경(표시만, 수치·저장 형식 그대로): 장비 칸 아이콘 48px, 선택 칸 72px, 재료 칸 30px로 크기를 고정하고 `flex:none`·z-index를 맞춰 칸 안에 그린다. `.emf .emi`는 이모지용 인라인 스타일에서 분리. 장비 편성 칸(`.eqgrid .eq>img`, 이미 46px)은 최소 크기만 보강(빈 칸 `opacity:.25`는 그대로). 가방 r852·도감 칸은 그대로. sw 캐시 v854.

## r854 — 설정의 쿠폰 입력이 작동하지 않던 문제 + 마스터 쿠폰 발급
- 증상(사용자): 메뉴 > 설정 > 쿠폰 입력 칸이 작동하지 않는다.
- 원인: 입력 칸이 아예 없었다. `쿠폰 입력` 줄의 `입력` 버튼은 어떤 코드든 `유효하지 않은 쿠폰입니다` 토스트만 띄우는 자리표시자(스텁)였고, 코드 확인도 서버도 없었다. 게임 코드·Supabase 어디에도 쿠폰 코드나 쿠폰 저장소가 없었다.
- 변경(`G.cpn854`): `입력`을 누르면 쿠폰 창이 열린다. 진짜 텍스트 입력(영문 대문자·숫자·`_`·`-`, 3~24자, 대문자 자동 변환)과 `등록` 버튼이 있고, 서버 함수 `public.slayers_redeem_coupon(p_code)`가 사용 가능 여부(중지/기간/총 횟수/계정당 1회)를 확인한 뒤 보상을 돌려준다. 보상은 골드·다이아·마정구·동료 소환권·강화석만, 정수 1~10억으로 제한해 적용하고 `보상 획득` 팝업을 띄운다. 구글 로그인이 필요하다(비로그인은 안내 + 로그인 버튼). 서버 함수가 없으면 `쿠폰 서버가 아직 준비되지 않았어요`.
- 같이: 전역 `*{user-select:none}`이 iOS/웹킷에서 입력 칸에 글자를 못 치게 막을 수 있어, 입력 칸·텍스트 영역만 `user-select:text`로 되돌렸다(닉네임 칸 포함).
- 마스터(구글 로그인 `asitiso.woo@gmail.com`)에게만 쿠폰 창에 `쿠폰 만들기 (마스터)` 탭이 보인다: 코드(랜덤 버튼), 골드·다이아·마정구·소환권·강화석 수량, 총 사용 횟수(비우면 무제한), 유효 기간(일, 비우면 무기한), 만든 쿠폰 목록(사용/한도, `중지`/`재개`). 화면 표시는 편의일 뿐이고, 실제 제한은 서버(RLS: JWT 이메일 + 구글 로그인)가 한다.
- 저장: `public.slayers_coupons`, `public.slayers_coupon_redeems`(이 게임 전용, `game_states`는 손대지 않음). 만드는 SQL은 `db/r854_coupons.sql`(배포 대상 아님). 아직 DB에 적용하지 않았다 — 적용 전에는 쿠폰 입력이 `서버가 아직 준비되지 않았어요`를 보여준다.
- 안 바뀐 것: 모든 경제 수치(BAL), 전투, 저장 형식. 보상 수치는 마스터가 만든 쿠폰에만 존재한다. 테스트는 `G.noSave` + 가짜 Supabase 클라이언트(실제 네트워크·저장 없음). 헤드리스 크롬 스크린샷: `/workspace/r854/` (실기기 아님). sw 캐시 v855.

## r855 — 설정에서 화질과 프레임이 골라지지 않던 문제
- 증상(사용자): 메뉴 > 설정에서 그래픽 품질(자동/고화질/절약)과 프레임(자동/60/30 절전)이 골라지지 않는다.
- 원인: 두 줄 모두 스크롤되는 설정 본문(`#screen .sbody`, r731 `touch-action:pan-y`) 안의 `<span>` 조각이다. 화질은 넣을 때 클릭 속성만 붙였고, 프레임은 한 번만 `click` 리스너를 붙였다. 모바일 웹킷에서는 세로 스크롤 영역 안의 버튼이 아닌 조각에 `click`이 안 떨어지는 경우가 많아, 골드 표시가 안 옮겨졌다. 헤드리스 크롬은 `click`을 그대로 보내서, 화면이 보인 뒤 `click`만 보내면 통과했다(실기기 확인은 아님. r853·r854와 같은 계열). 같이: 설정 테마 `.stpaper .card .row>div{background:none!important}`가 조각 트랙 배경을 지웠고, `#fpinfo`에는 r526의 `white-space:pre-line`이 없어 프레임 설명이 조각 쪽으로 줄바꿈됐으며, 설명 칸(`overflow:visible`) 글자가 웹킷에서 조각 위를 덮고 탭을 가로챌 수 있었고, 조각 높이는 22px뿐이었다.
- 변경(`G.r855ok`, `G.setGq855`/`G.setFp855`): 문서에서 `pointerup`(r732처럼 10px 이상 움직이면 취소)과 `click` 보조를 듣는다. 값이 바뀌면 바로 적용되고(`R.setQuality` / `G.gov847set`) `slayers_set` 로컬 설정에만 남는다. CSS로 트랙 배경을 되돌리고, 조각은 `flex:none`+z-index, 최소 높이 32px, 설명 칸은 `pre-line`+`overflow:hidden`+`pointer-events:none`이라 글자가 탭을 먹지 않는다. 표시·입력만 바꿨다.
- 안 바뀐 것: 경제 수치, 자동 화질(AQ) 기준, 전투, 저장 형식. 테스트는 `G.noSave`. 헤드리스 크롬 스크린샷: `/workspace/r855-settings/` 및 `/workspace/r855/settings_*.png` (실기기 아님). r856이 먼저 커밋되어 캐시가 v857까지 올라간 뒤라, 이 수정은 sw 캐시 v858.
- r856(전장 자동 화질이 해상도를 내리고 못 올리던 문제)과는 코드 원인이 다르다.

## r856 — 전장 캐릭터가 다시 뿌옇던 문제 (자동 화질이 바쁜 장면에서 해상도를 내리고 못 올리던 문제)
- 제보: 6-3 천공의 신전 같은 전장에서 캐릭터(필드 아군·적·보스)가 뿌옇고 번져 보이는데 글자·아이콘·컷인 그림은 선명하다.
- 원인(헤드리스 Chrome 393×852 @3x, 소프트웨어 렌더링 — 실기기 아님): 전투 캔버스만 해상도가 내려가고 DOM(글자·UI·컷인)은 그대로라서 생기는 증상이다. r838의 자동 화질은 1.5초 창 두 번이 52fps 미만이면 백킹 해상도 2→1.5(→1.25)로 내리고, 57fps 이상이 12초 이어져야만 올렸다. 아군 5명+보스+컷인이 있는 장면은 빠른 상자에서도 50~56fps로 돌아서(60이 아님) 한 번 내려가면 영원히 1.5에 머물렀다. 폰은 CSS 픽셀당 기기 픽셀이 3이라 1.5면 캔버스를 약 1.8배, 1.25면 약 2.4배 늘려 그려 흐려진다. r847의 프레임 조절기는 터치 때 60fps 목표를 쓰고 AQ가 그 목표를 기준으로 판단하므로 같은 값에서 더 자주 걸린다. 렌더 코드(스프라이트 캐시, imageSmoothing, 백킹 계산 `R.fullDpr`)는 r838 그대로이고 바뀌지 않았다.
- 변경(표시만, 전투 수치·보상·저장 그대로): `R.AQ856` = {내림 40, 품질단계 34, 올림 48, 유지 46, 올림에 필요한 창 2개}. 내리는 건 정말 느릴 때(<40fps가 두 창 연속)뿐이고, 48fps 이상이 두 창(약 3초)이면 한 단계씩 다시 올린다. 올린 직후 25초 안에 다시 느려지면 그 단계를 상한으로 고정하는 r838 규칙은 그대로. 프레임 조절기가 30으로 낮춘 때는 기준도 비례해서 낮아진다. 고화질은 계속 적응 없이 최대 해상도, 절약은 ×1.
- 같은 장면(5명 파티, 6-3, 터치 60fps 목표) 40초 측정(헤드리스, 상대 비교용): 수정 전 dpr 1.5에서 계속 머묾(rAF 55~57), 수정 후 dpr 2 유지(rAF 50~56). 필드 크롭 라플라시안 분산 124→275(장면이 실시간이라 완전 동일하지 않음). 이미지: /workspace/r855/.
- 비용: 바쁜 장면이 2에서 45~50fps쯤 나오는 폰은 예전에는 1.5로 내려가 55fps로 부드러웠을 것이고, 지금은 선명함을 우선해 2에 남는다. 더 부드러운 쪽이 좋으면 설정 > 그래픽 품질 '절약'(×1)을 쓴다. 발열은 r847 프레임 조절기 그대로이며 실기기 확인은 하지 못했다.
- 설정 화질/프레임 선택 문제(ASI-22)와는 코드 원인은 다르다. 다만 사용자가 고화질로 고정할 수 없어 자동 하강을 피할 수 없었다는 점에서 이어진다. sw 캐시 v857.

## r857 — 적의 공격이 약하고 방어가 너무 강해서 위기감이 없던 문제
- 제보: 캐릭터 공격력과 적 체력의 균형은 적당한데, 방어가 너무 강하고 적 공격력이 너무 약해서 전투에 위기감이 없다.
- 원인(헤드리스 시뮬, 실기기 아님): 받는 피해 감소가 방어 스탯+망토 강화+동료 레벨로 파티 전원에게 적용되고 상한이 60%였다(방어 120이면 상한, 망토 +15면 방어 96에서도 상한). 회피·막기까지 겹치면 실제 받는 피해는 기본의 약 30%. 적 공격력은 r842 고정 곡선(`refHp × fA/bA`)이라 후반으로 갈수록 리나 체력 성장(4-4에서 곡선 대비 약 2배)을 따라가지 못했다. 웨이브가 끝날 때마다 살아있는 아군이 최대 체력의 50%를 회복해서, 한 웨이브(약 9초)에 받는 5~30%가 쌓이지 않았다. 꾸준히 키운 프로필 기준 몹 한 대 기대 피해는 리나 최대 체력의 8.5%(1-7)에서 2.6%(4-4)로, 방어 최대면 2.7~1.4%로 줄었다. 필드 20웨이브에서 쓰러진 아군·전멸은 0이었다.
- 변경(적 공격력·피해 감소 상한만, 리나 공격력·적 체력·보상·비용·저장 형식 그대로):
  1. 필드 몹·스테이지 보스 공격력에 `(1.3 + 0.05 × 스테이지 번호)`를 곱한다(1-1=0이라 1-1 ×1.3, 1-7 ×1.6, 2-4 ×1.8, 3-4 ×2.15, 4-4 ×2.5). 정예 스킬과 보스 광역은 적 공격력을 그대로 쓰므로 같이 커진다(광역은 계속 보스 공격 ×2.6).
  2. 피해 감소 상한을 60%에서 40%로 낮춘다(`enemyAttack`, 보스 광역, 정예 스킬, 수련 카드의 `받는 피해 -x%` 표시).
  3. 무한의 탑·일일 던전 적 공격력만 ×1.5(체력은 그대로).
- 안 바뀐 것: 월드 보스, 보스 러시, 레이드, 전직 시련, 골드/경험치/드랍, 수련 비용, 방어 스탯 최대 120. 노브는 `C.R842.redCap` / `atk0` / `atkPer`, `C.atkMul857`, `D.BAL.d825.tw.atk` / `dun.atk`.
- 헤드리스 검증(시뮬레이션/예상치, 실기기 아님): 방어 최대에서 몹 한 대 기대 피해가 리나 체력의 약 5~6%, 웨이브 중 리나 최저 체력 평균 약 0.75~0.86, 보스 30초 리나 최저 약 0.5~0.76. 방어를 거의 안 올린 상태에서는 2-4~3-1에서 아군이 쓰러지거나 전멸이 날 수 있어, 방어 성장이 더 의미 있어진다.
- 테스트 `qa618/r857.js`, `G.noSave`. sw 캐시 v859.

## r859 — 적이 아군을 때리는 모션이 약하던 문제
- 제보: 적이 우리 캐릭터에게 데미지를 입히는 모션이 약하다. 타격감이 살아 보이게 고치되, 속도·성능은 유지할 것.
- 원인: 적의 공격 연출(`R.atk`, atkT=-0.18)과 아군 피격 연출(`R.dmgAlly`)은 같은 0.32초 `nextDelay`로 맞춰져 있다. 그런데 돌진 곡선이 0~0.13초에 두 번째 예비 동작(9px에서 7px로 다시 줄어듦)을 넣은 뒤 0.13~0.24초에야 본 돌진을 해서, 돌진 정점은 시작 후 약 0.42~0.48초에 온다. 0.32초 피격 순간에 적은 아직 뒤로 빠져 있다. 게다가 이 변위가 `stepSpr`(k=260, c=17)를 거쳐 실제 그려지므로, 헤드리스 60프레임 기준으로 그 순간 스프링 위치는 아군 쪽이 아니라 예비 동작 방향이다. 아군 넉백 `G.HA`는 보스가 있을 때만, 체력이 깎이는 즉시(연출보다 0.32초 먼저) 시작된다. r787 화면 쿵, r789 번쩍임, r794 캐릭터별 피격 빛은 그대로 살아 있었다.
- 변경(표시만, 전투 수치·타이밍·저장 그대로):
  - 적 전용 곡선 `R.atkE859`: 0.18초 동안 16px 예비 동작 후, 0.14초 만에 돌진이 정점(일반 36px, 보스 48px)에 닿는다. 정점은 시작 후 0.32초라 아군 피격과 같다. 회복은 0.22초. 이 구간은 스프링을 거치지 않고 바로 그린다.
  - 아군 피격 움찔(hitT 0.32초, kb=16 그대로)도 바로 그리며, 기울기와 눌림만 조금 키웠다. 히트스톱은 넣지 않는다(r837/r839).
  - 피격 순간에 짧은 접촉 검흔(`FX` arc, 0.16초)을 기존 링·버스트 옆에 하나 더 그린다. 효과 끄기·저사양에서는 그리지 않는다. 화면 흔들림·붉은 번쩍임 양은 그대로다.
- 성능(헤드리스 Chrome 390×844 @3x, 소프트웨어 렌더, 실기기 아님): 바쁜 전투(동료 5명, 고화질, 60프레임 목표, 5초)에서 수정 전 59.21fps(p95 16.8ms) → 수정 후 59.48fps(p95 16.8ms). 프레임 비용은 늘지 않았다. 같은 장면 스텝 촬영에서 피격 순간(0.32초) 적의 가로 변위는 수정 전 +4.3px(아직 예비 동작으로 멀어짐, 정점은 0.48초에 -23.4px) → 수정 후 -29.8px(아군 쪽으로 돌진). 이미지: `/workspace/hitmotion/` (compare_t032.png, compare_strip.png).
- 안 바뀐 것: 적 공격력·아군 방어·HP, 전투 진행 시각, 효과음, 저장 형식. 테스트는 `G.noSave`. sw 캐시 v860.

## r858 — 사운드 재구성: 무협풍 BGM + 비전투 효과음 (`game/snd.js`)
- 요청(사용자): 화룡전 사운드를 조회하고, 배경음·효과음을 재구성해 달라.
- 조사 결과(공개 자료): 화룡전(세시소프트/클래게임즈, 2025-11-04 출시)의 소리를 구체적으로 설명한 공개 글·리뷰는 찾지 못했다. 확인된 것은 스토어·리뷰의 표현뿐이다 — 「자동 전투 속에서도 느껴지는 묵직한 타격감」, 「시원한 타격감과 속도감」, 「스킬 쓸 때 손맛」, 무협 원작(열혈강호) 세계관, SD 캐릭터, 화룡(마스코트)의 멘트. 악기 구성·템포·BGM 곡 목록은 확인하지 못했다. (`열혈강호: 귀환`의 OST 「Burning my heart」(거문고 + 록)는 다른 게임이라 참고에서 제외.) 그래서 이번 재구성은 화룡전 소리를 복제하지 않고 「무협 게임 장르 관습」(오음음계, 가야금/거문고풍 뜯는 소리, 대금/소풍 피리, 북·징)만 따랐다. 화룡전이 실제로 이 악기들을 쓴다는 뜻이 아니다.
- 원래 구조: 모두 WebAudio 즉석 합성(오디오 파일 없음). BGM은 r734 장면 8개(map/town/field/dungeon/tower/arena/boss/result) 사인/삼각 패드 + 아르페지오였고, 에너지의 80~98%가 150Hz 아래라 폰 스피커에서는 거의 베이스 웅웅거림만 들렸다. 전투 타격음(r651~r796)은 이미 단계·속성·캐릭터별로 겹겹이 만들어져 있다.
- 변경(`snd.js`, game.js 뒤에 로드, game.js는 그대로):
  - BGM: `G.startBgm734`를 새 장면 엔진으로 교체. 장면 목록·장면 판정(`G.bgmScene734`)·칸 길이(map .28 / town .30 / field .24 / dungeon .22 / tower .20 / arena .17 / boss .16 / result .26)·이중 버스 0.4초 크로스페이드·`G._bgmState734`는 r734와 같다. 장면마다 8마디(16칸) 선율이 있고, 모두 오음음계(평조 장음 오음: map/town/result, 계면조 단음 오음: field/dungeon/tower/arena/boss). 악기: 가야금/거문고풍 뜯는 소리(삼각파 + 피치 휨), 대금/소풍 피리(사인 + 스쿱 + 떨림), 북(사인 피치 하강), 장구 채(소음), 징(비정수배음 사인). 소음 악기(장구·가죽·숨소리)는 던전/탑/비무/보스에만. BGM 음은 사인/삼각만. 에너지는 150Hz 아래 26~57%이고 나머지는 150Hz~2.5kHz에 분포(이전 80~98%가 150Hz 아래).
  - 효과음(비전투 10개만 교체): click(목탁 '탁'), coin(엽전/풍경: 뜯는 소리 + 종 배음), kill(나무 '탁' + 짧은 북), spell(바람 + 빠르게 오르는 오음), summon(징 + 상승 가야금 + 도착 북), lvup(오음 상승 + 피리 한 음 + 작은 징), win(북 + 오음 상승 + 피리 선율), lose(내려오는 피리 + 느린 북 + 낮은 징), warn(징 + 북 세 번), brk(균열 + 큰 징 + 북). ds는 기존 소리 위에 북 연타와 큰 징만 얹음. 효과음별 음량은 기존 소리와 비슷하게 보정(`SFXG`).
  - 그대로: 모든 전투 타격음과 캐릭터별 색(hit/mhit/crit/skhit/dsHit/swing/cast/bow/hurt/heal/parry/block/eswing/bswing/tick, 문자열까지 동일 확인), LIM 재발동 창, 전투 5음 예산, 배경음/효과음 토글·슬라이더, 숨김 탭 정지, 모든 노드 종료 시 disconnect.
- 성능: 한 칸에서 만드는 오실레이터/소음 노드는 최대 11개, 평균 1.1~2.9개(8장면, 모의 AudioContext 기준). 효과음 한 번 호출에 작은 게인 노드 하나만 추가.
- 안 바뀐 것: 경제·밸런스 수치, 저장 형식, 오디오 파일(없음). 테스트는 `G.noSave`. 미리듣기: `/workspace/sound-redo/`(A=현재 r734·r729/730, B=새 소리; 헤드리스 크롬 OfflineAudioContext로 게임의 snd.js를 그대로 렌더, 폰 실기기 감상 아님). sw 캐시 v861.

## r860 — 스킬 없이도 웨이브가 편하게 넘어가던 문제 (브랜치 전용, 승인 전 미배포)

- 원인(헤드리스 시뮬레이션): 필드 몹의 첫 공격 준비가 1.8~3.7초인데 파티가 몹을 0.7~2.4초 만에 잡아서, 진행 중인 상태에서 몹의 65~96%가 한 번도 공격하지 못했다. 리나는 웨이브당 1~2대만 맞았다. 기본공격이 피해의 약 95%, 리나 스펠은 3~6%라 스킬을 켜든 끄든 결과가 거의 같았다.
- 변경(1-1에서 0, 1-7부터 100%로 서서히 적용, `C.R860`):
  - 필드 몹 공속 ×1.3(.6~.9 → .78~1.17), 첫 공격 준비 -.6~-1.2 → -.2~-.5, 대기 몹 투입 -.9 → -.4
  - 필드 웨이브 몹(정예 포함) 공격력 ×1.1. 스테이지 보스 공격력은 그대로
  - 필드 웨이브에서만 기본공격 ×0.85, 스펠 피해 ×1.6. 스테이지 보스전, 월드보스, B.rb 계열(탑·던전·러시)은 그대로(r825 1-6/2-1 벽 시간 유지)
- 그대로인 것: 적 체력, 웨이브 클리어 50% 회복, 방어 상한 40%, 보상·비용, 오프라인 수익(estDPS), 저장 형식
- sw 캐시 v862
## r861 — 편성: 보유 동료 카드에 정보·스탯을 보이게, 카드 탭은 상세, 배치는 별도 버튼 (t243u, t245u)
- 요청(사용자): 편성에서 동료의 정보와 스탯을 보기가 힘들다. 이어서: 보유 동료를 누르면 배치가 아니라 동료 상세가 나와야 하고, 배치 버튼은 따로 있어야 한다.
- 원인(헤드리스 Chrome 390×844·360×640 화면으로 확인, 실기기 아님):
  1. r607 CSS(`.rcard.own.inP>.rst4{visibility:hidden}`)가 출전 중인 동료의 별(★)을 숨겼다 — 가장 궁금한 동료의 별만 안 보였다.
  2. 그리드 카드(r124)는 이름·별·10px Lv 칩만 있고, 옛 목록 카드의 `Lv.N · 공격 ×M`(공격 배율)이 빠졌으며 체력은 어디에도 없었다.
  3. 카드가 4열(약 83px 폭)이라 글자가 9~11px였고, 상세 'i' 버튼은 16px이었다. 출전 리본이 카드 하단을 차지했다.
  4. 카드 탭은 곧바로 출전/해제여서 상세를 보려면 16px 'i'를 정확히 눌러야 했다.
- 변경(`game.js` r861 블록, 표시·입력만):
  - 3열 카드(약 111px 폭), 이름 13px, 별 12px(출전 중에도 항상 표시), Lv 칩 12px.
  - 카드 안 스탯 칸: `공격 ×배율`(= C.compMul, 동료 상세와 같은 값) · `체력`(실제 전투 최대 체력 = MAXHP×hp×(1+.1×(★−1))×cHp842, 전투 동료와 같은 값). 레벨/별이 바뀌면 600ms 안에 갱신.
  - 카드 탭(보유 동료) → 동료 상세(`compDetail`). 파티는 바뀌지 않는다. 미보유 카드는 원래 동작(소환에서 획득하세요) 그대로.
  - 카드마다 별도 `배치` 버튼(30px 이상, 금색). 이미 출전 중이면 `해제`(적갈색). 이 버튼은 상세를 열지 않는다. 파티 변경 로직은 기존 tog와 같다(최대 4명, 5번째는 '최대 4명' 안내, buildAllies, refreshMax).
  - 출전 리본은 초상화 위쪽으로 옮겼고(별을 가리지 않음), 파란 테두리 표시는 그대로. 옛 '출전 가능' 칩은 배치 버튼이 대신하므로 숨김.
  - 'i' 아이콘: 카드 전체가 상세를 열기 때문에 진입 경로가 둘이 되지 않게 화면에서만 숨겼다. DOM(`[data-det]`)은 그대로라 기존 테스트/클릭은 동작한다.
  - 진형 무대의 캐릭터 탭=해제는 그대로, 안내 문구만 '캐릭터 탭: 해제 · 카드 탭: 상세 · 배치 버튼: 출전'으로 바꿈.
- 안 바뀐 것: 밸런스·경제 수치, 저장 형식, 스크롤 복원(다른 작업). 테스트 `qa618/r861.js`(jsdom, `G.noSave`, 저장 쓰기 없음). sw 캐시 v863.

### r861 추가 (t247u) — 동료 상세: 능력치 세분화
- 요청(사용자): 상세창에서 스탯을 좀 더 세분화해서 볼 수 있게.
- 변경(`game.js` r861 두 번째 블록, 표시만): 동료 상세의 기존 막대 아래에 `상세 능력치` 구역을 추가했다. 공격력 / 체력 / 방어(피해 감소) / 공격 속도 / 고유 스킬을 따로 보여주고, 각 값을 게임이 이미 쓰는 식으로 분해한다.
  - 공격력 = `C.compMul`(총 배율)과 `1타 약 N`(= ATK × 배율 × 티아라). 요소 칩: 기본(mul) × 성급(1+.1(★−1)) × 레벨(1+.05(Lv−1)) × 스킬 Lv(1+.08(Lv−1), 1보다 클 때) × 각성(1+.15×◆) × 세력 강화(1+.01×Lv) × 등급 강화(rarMul) × 전투 보정(G.COMP_TRIM ×0.85). 1이 아닌 요소만 나온다. 곱한 값이 실제 `C.compMul`과 어긋나면 `기타`로 표시해 항상 맞아떨어지게 했다. (원인: 기존 화면은 기본·성급·레벨만 보여서 제로스의 ×7.54가 어디서 나오는지 알 수 없었다.)
  - 체력 = 전투 최대 체력(= MAXHP × 체력비 × 성급 × 레벨). 칩: 리나 최대체력 · 동료 체력비 · 성급 · 레벨.
  - 방어 = 동료 레벨 몫 `C.cDef842`(레벨당 +0.3%, 상한 12%)와 방어 스탯(방어/200)·망토를 합산한 총 피해 감소(상한 40%, enemyAttack과 같은 식).
  - 공격 속도 = 동료 기본 속도(레벨·성급 성장 없음을 명시). 고유 스킬 = 이름·스킬 Lv/10·설명·광역/회복 특성, `레벨 업 시` 한 줄(공격 +5% · 체력 +1.5% · 피해 감소 +0.3%, 값은 `C.R842.comp`).
  - 미보유 동료는 ★1/Lv.1 기준으로 표시하고 그렇게 표기한다.
  - 상세 카드가 커져 작은 화면에서 위가 잘리지 않도록 카드(`.card.cd861`)를 세로 스크롤로 만들었다.
- 안 바뀐 것: 능력치 수치, 비용, 저장 형식. 계산은 읽기 전용(`G.cdCalc861`).
## r862 — 긴 화면에서 버튼·메뉴를 누르면 맨 위로 돌아가던 문제
- 제보: 모든 화면에서 메뉴를 누르면 스크롤이 긴 경우 맨 위로 가서, 다시 내려서 눌러야 하는 일이 많다.
- 원인(헤드리스 Chrome 390×844, `G.noSave`로 측정): 메뉴 화면은 `#screen.innerHTML`을 통째로 다시 만들고(`shell()`이 새 `.sbody`를 만든다) `closeScreen()`은 `#screen`을 비운다. 그래서 같은 화면 안에서 `renderScreen()`을 부르는 모든 버튼(정렬·수령·구매·강화·프리셋), 하단 탭을 눌러 열린 화면을 닫았다가 다시 여는 것, 메뉴에서 같은 화면을 다시 여는 것이 모두 스크롤 0으로 시작했다(편성 420→0, 가방 363→0, 설정 420→0, 상점 156→0, 도감 420→0 등 8개 화면 모두). 가방 정렬(r526)만 직접 저장·복원하고 있었다. 하단 시트(`#panel`)는 한 요소를 재사용해서 다시 그려도 유지됐지만, 탭을 바꾸면 이전 탭의 위치가 남았다. ▦ 메뉴 팝업은 `display:none`이라 WebKit에서는 닫았다 열면 맨 위로 돌아갈 수 있다(헤드리스 Chrome은 유지해서 재현은 안 됨).
- 변경(화면 표시·입력만, 한 곳 — `game.js` 끝의 r862 블록, 클릭 핸들러는 건드리지 않음):
  1. `#screen`의 `.sbody`가 바뀌면 같은 화면이면 이전 스크롤 위치를 새 `.sbody`에 그려지기 전에 되돌린다(MutationObserver, 스크롤 이벤트로 추적 + `renderScreen`/`openScreen`/`closeScreen` 직전에 실제 위치 확인, 이미지 로드로 높이가 늦게 늘어나면 한 번 더 맞춤). 사용자가 새로 스크롤하면 복원을 멈춘다.
  2. 화면을 나가면(‹ 뒤로, 하단 탭, 다른 화면) 화면 id별로 위치를 2분간 기억하고, 같은 화면을 다시 열면 복원한다. 다른 화면을 열면 그 화면 자체의 기억(없으면 맨 위)으로 시작한다.
  3. 의도한 탭 전환은 맨 위에서 시작한다: `G.xxT`/`G.xxTab` 탭 키(shT, bgT, suT, ptT, cdT, enTab …) 변경, 또는 탭 줄(`[class*=tabs]`)에서 강조된 탭 위치가 바뀌면 복원하지 않는다(상점·가방·소환·도감·강화·던전·갤러리·업적·유물·패스 탭 모두 0으로 시작, 탭 핸들러의 `scrollTop=0`도 그대로 유효).
  4. ▦ 메뉴 팝업: 닫을 때 `#mgrid` 위치를 기억해 두었다가 열 때 복원(2분). 하단 시트: 탭마다 위치를 따로 기억하고, 처음 여는 탭은 맨 위, 다른 탭에서 돌아오거나 닫았다 다시 열면 복원.
- 안 바뀐 것: 전투·경제·밸런스·보상·저장 형식, 지도 화면(자체 가로 스크롤), 화면 안쪽의 별도 스크롤 영역(패스 목록, 채팅). 편성의 세력 필터·프리셋 칩은 같은 화면 안의 조작으로 보고 위치를 유지한다.
- 테스트 `qa618/r862.js`(jsdom, `Element.scrollTop` 대체, `G.noSave`) + 헤드리스 Chrome 전후 측정(`/workspace/scroll-keep/`). sw 캐시 v864.

## r863 — 보스전에서도 아군 체력이 깎이게 (C안, t249s2018 / t250u)
- 요청(사용자): 보스전에서 아군 체력이 거의 안 깎인다 → 세 안 중 C(강한 안) 선택, 반영 후 배포.
- 원인(헤드리스 시뮬레이션, `/workspace/boss-probe`): 보스 공격력이 아니라 공격할 틈이 없었다. 브레이크가 터지면 3.5초 기절, 스킬 빙결·기절이 그 위에 더 붙고, 기절 중에는 예고 공격도 취소된다. 보스가 살아 있는 시간의 30~45%가 그로기, 스킬 기절이 10% 안팎 더. 적정 파티 3~4장 보스 공격 2.9회, 리나 최저 체력 83%. 월드보스는 한 대가 최대 체력의 5~8%라 85% 안팎, 던전·탑·보스 러시도 거의 안 깎였다.
- 변경(`game.js` 끝의 r863 블록, 수치는 `C.R863`):
  1. 브레이크 기절: `C.ev.grog` 때 보스 `e.st.stun`을 1.5초로 제한. `e.grog`/`C.BRK.dur`(3.5초)는 그대로라 게이지·그로기 표시·+50% 피해 구간은 3.5초 유지, 보스가 못 움직이는 시간만 1.5초.
  2. 보스(월드보스 제외)에게 걸리는 빙결·기절 시간 ×0.5(기존 보스 ×0.5 위에 추가, 그로기 중 제외). 화상·중독은 그대로.
  3. 예고 공격 첫 발동 4.5→3초, 간격 7.5→6초(준비 1.4초, 배율 2.6 그대로).
  4. 보스 능력치(등장 첫 틱에 한 번, 광폭화 ×1.3/×1.15는 그 위에 그대로): 스테이지 보스 공격 속도 ×1.4(공격력 그대로) · 월드보스 공격력 ×2.3, 속도 ×1.3 · 보스 러시 공격력 ×2.5, 속도 ×1.4 · 일일 던전/무한의 탑/전직 시련 보스 공격력 ×1.6, 속도 ×1.4, 첫 공격 대기 0(원래 −0.8).
- 시뮬레이션(적정 파티 3~4장 스테이지 보스): 보스 공격 2.9→11.0회, 리나 최저 83%→58%, 가장 많이 깎인 아군 61%→44%, 승리 100%. 2장 적정 파티는 승률 100%→88%, 리나 최저 30%까지 내려간다(강한 안이라 의도된 위험).
- 안 바뀐 것: 필드 웨이브(r860) 밸런스, 적 체력, 보상·경제, 저장 형식(`e.v863`은 전투 중 적 객체에만 붙는 표시로 저장되지 않음). 필드 몹은 손대지 않는다.
- 알려진 점: 그로기 표시·피해 보너스는 3.5초인데 보스는 1.5초 뒤 다시 공격한다. 전직 시련은 시뮬레이션상 여전히 체력이 거의 안 깎인다.
- 테스트 `qa618/r863.js`(jsdom, `G.noSave`). sw 캐시 v866.
