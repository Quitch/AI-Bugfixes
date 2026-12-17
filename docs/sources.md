# Where the carried fixes come from

Every file under `pa/` is a whole copy of a base-game or faction file with fixes
applied, except `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json` (see
[Exiles](#exiles)). A copy replaces its source whole, so it also hides every later change to
that source. When a source ships a fix, delete the copy, or rebuild it from the new
source if other fixes in it are still unshipped.

Last checked: 2026-12-11, against PA 124751 (the labs build).

## Load order

`modinfo.json` has `priority` 95. Of two server mods that ship one path, the one
with the lower priority wins. So:

- **Penchant AI** (`com.pa.quitch.qaipersonalities`, priority 90 since 3.7.0) wins. Its
  gated copies of 9 of the TITANS files and of `bugs/factory_land_builds.json`,
  `bugs/fabber_defense_builds.json`, `bugs/platoon_land_builds.json`,
  `exiles/factory_land_builds.json`, `exiles/factory_air_builds.json` and
  `exiles/fabber_defense_builds_air.json` replace these, so while Penchant AI is enabled
  those files have only the fixes that its copies carry. These are its copies in
  release 3.7.1 (2026-12-13), built from `develop` at `e24cfc04`, whose `pa/` files
  are the same as at `3bfa4e5`. Its copy of
  `bugs/factory_land_builds.json` carries Bug Faction #86, #88, and #93, its copy of
  `bugs/fabber_defense_builds.json` carries Bug Faction #96, and its copy of
  `bugs/platoon_land_builds.json` carries Bug Faction #89 and #105. That copy gates
  #105's Small to XLarge builds off for AIP Platoon, which runs its own copies of them
  capped by enemy strength, as it does for the base game's land attack builds. Its
  Exiles copies carry Exiles #37 and the build-condition half of Exiles #39, and keep the
  Shah at priority 97. With its gates left out, each of the six copies has the same
  entries as this mod's.
  Exiles #38's priority-199 Shah entry is in a file of its own, which Penchant AI does
  not ship, so it still applies. Penchant AI ships no unit map, so this mod's
  `unit_maps/exiles.json` (Exiles #41) also applies. Penchant AI's
  `platoon_templates.json` has the base game's `Orbital_*` templates, without
  `Mobile`; it ships no `bugs.json` and no
  `platoon_orbital_builds.json` (see [Bug Faction](#bug-faction)). Penchant AI 3.6.5 had
  priority 100, and this mod's release waited for 3.7.0, or these copies would have
  stripped Penchant AI's gates. In the same way, this mod's 3.1.0, which added #105's
  copy, waited for 3.7.1, the first Penchant AI release that ships
  `bugs/platoon_land_builds.json`: with Penchant AI 3.7.0, this mod's copy applies, and
  AIP Platoon playing Bugs attacks with #105's builds at any enemy strength.
- **Exiles** (99), **Bug Faction** (100) and **Legion** (100) lose. Exiles' own copy
  of `pa/ai/platoon_templates/platoon_templates.json` is replaced by this mod's.
  That drops its `Offense`-only land raid, land attack, and bot scout rows, and the
  `- Custom6` on `UnitCannon` that kept the Lamya out, as Exiles' PR #36 does by
  deleting that copy. Bug Faction's own copy of
  `pa/ai/platoon_builds/platoon_orbital_builds.json` is replaced by this mod's, which
  differs from it only by Bug Faction #92.

## Galactic War

Galactic War loads server mods only through GW Server Mods (GWSM), which GW-AI-Overhaul
(GWO) needs for its faction races. GWSM mounts each enabled server mod zip at the root,
and in a battle every server mod beats every client mod, GWO included (GWSM
`docs/design.md`, "Which mod wins a path"). Of two server mods that ship one path, the
one with the lower priority wins, as in a skirmish. So Galactic War uses this mod's
copies as a skirmish does: over Exiles' (99) and Bug Faction's (100), and also over GWO's
own copies of the same paths. The 13 TITANS files change nothing there only while they
stay byte copies of the files in the GWO release that runs the war. A GWO release
without item 16 has no copy of the two orbital fabber files, so there this mod's two
replace the base game's. `platoon_orbital_builds.json` is not one of the 13: its
`Bugs_Orbital_*` template names replace GWO's copy for every army. GWSM cannot mount a
folder at the root, so only a zip install, as Community Mods installs it, reaches
Galactic War. A `-dev` folder checkout does not.

Tested 2026-12-08 on PA 124749 (labs), on an isolated client with GWO `develop`
`387a81d32`, GWSM `develop` `45d1a52`, the Exiles 0.8.5.4 and Bug Faction 1.40 zips, and
this mod as a zip of `develop` `1c1280f`. The referee payload in the battle's server log
(`--ai-log`) holds each army's AI files:

- An Exiles army: its unit map gave the hover fabricators (Exiles #41), its tree had the
  Shah entry from `factory_land_builds_aibf.json`, and its specs had the Shah's
  `OrbitalDefense`, the Lice's `Amphibious`, no `SelfDestruct` on `tin_ded`, and 1 damage
  on the NI-2. With this mod disabled, the same star's army had none of these.
- A Bug Faction army: the 17 entries that this mod changes in
  `bugs/factory_land_builds.json`, `bugs/factory_misc_builds.json` and
  `bugs/factory_orbital_builds.json` had this mod's conditions, and the nuke ammo had 1
  damage.
- In both battles with this mod enabled, every tree's `platoon_orbital_builds.json` was
  this mod's copy. With it disabled, `platoon_templates.json` was Exiles' copy, not GWO's.

Both armies ran GWO's Titans brain. A Penchant brain army takes the race build lists
that GWO ships under `/pa/ai_penchant/` from GWO, as a skirmish takes them from Penchant
AI. Of this mod's files, those are Exiles' `factory_air_builds.json`,
`factory_land_builds.json` and `fabber_defense_builds_air.json`, and Bug Faction's
`factory_land_builds.json` and `fabber_defense_builds.json`. GWO's copy of
`fabber_defense_builds.json` carries Bug Faction #96 from GWO `develop` at `b6802eb79`
(Quitch/GW-AI-Overhaul#847), and its copies of the three Exiles files carry Exiles #37
from `77378edcb` (Quitch/GW-AI-Overhaul#851); no GWO release has either yet. The army
takes the rest of the race's AI, its unit map, and its specs from the root mounts above
(GWO `docs/races.md`, "Penchant").
That case was not tested.

## TITANS AI

Source: Quitch/GW-AI-Overhaul `develop` at `12bd518e9`. The 13 files are byte copies
of GWO's `pa/ai/` files. GWO's `docs/shadowing.md`,
"What GWO changes in the `pa/ai/` files, and why", explains each item;
`npm run diff:titans-ai` in GWO prints the differing entries against the install (57
in these 13 files with PA 124751, the labs build, on 2026-12-10). GWO's other file,
`platoon_builds/platoon_orbital_builds.json` (items 14 and 15), is not copied: this
mod carries its own, under [Bug Faction](#bug-faction). Delete a file here when the
base game ships every item in it.

| File                                                         | GWO items       |
| ------------------------------------------------------------ | --------------- |
| `fabber_builds/fabber_defense_builds.json`                   | 1, 11           |
| `fabber_builds/fabber_orbital_additional.json`               | 16              |
| `fabber_builds/fabber_orbital_builds.json`                   | 16              |
| `factory_builds/factory_air_builds.json`                     | 2               |
| `factory_builds/factory_air_builds_additional.json`          | 2               |
| `factory_builds/factory_land_builds.json`                    | 3               |
| `factory_builds/factory_land_builds_additional.json`         | 3, 5            |
| `factory_builds/factory_land_builds_x1.json`                 | 3               |
| `factory_builds/factory_misc_builds.json`                    | 10              |
| `factory_builds/factory_uc_builds_x1.json`                   | 4               |
| `platoon_builds/platoon_air_builds.json`                     | 9               |
| `platoon_templates/platoon_templates.json`                   | 6, 7, 8, 13, 15 |
| `platoon_templates/tutorial/platoon_tutorial_templates.json` | 12              |

Items 1 and 2 apply only to an AI with the `GalacticWar` personality tag. They are
kept so the files stay the same as GWO's.

Item 13, `Bot & Mobile & SelfDestruct` on the five `Boom_Raid_*` templates, started in
this mod and went into GWO with GW-AI-Overhaul #809. This mod's templates replace
Exiles' copy, which kept Exiles' immobile `tin_ded` out of Boom raids with `Mobile`.
This mod's `tin_ded` has no `SelfDestruct` (Exiles #36), so item 13 now matters for
Bug Faction's `bug_boomer_mine_unlock`, which also matches the base rows, and for
Exiles' own `tin_ded` if this mod's copy is deleted. No base-game unit changes.

Item 15 adds `Mobile` to the five `Orbital_*` templates. No entry in this mod names
them: its orbital file names the `Bugs_Orbital_*` templates in `bugs.json`. They are
kept so the file stays the same as GWO's.

Item 16 counts `Fabber - Orbital` in the three groups of `Orbital Launcher - Rush` and
`Orbital Launcher - Rush - Commander`, so an orbital fabber, which cannot build the
Orbital Launcher, no longer counts toward the fabbers the rush waits for. The base
game counts `Fabber - (Naval & Orbital)` in the first group, where the bracket takes
nothing away, and `Fabber` in the other two. No other mod ships either file, Penchant
AI included, so both apply with Penchant AI enabled. Bug Faction, Exiles, and Legion
run their own rush entries, in their own files, and each has an open PR for the same
count. This mod carries Bug Faction's (#97) and Exiles' (#46), under
[Bug Faction](#bug-faction) and [Exiles](#exiles). Legion's
(Legion-Expansion/Legion-Expansion #829) is not carried: this mod carries no Legion
file.

## Bug Faction

Version at the last check: **1.40** (Community Mods, build 124667, 2026-09-11), which
is Ferret-Master/Bug-Faction `main` at `d468425`. Each file below is the 1.40 file
with the PRs that touch it merged in. All the PRs were open and unmerged. Licence:
MIT.

| PR   | Head      | Fix                                                                         | Files                                                                                                                                          |
| ---- | --------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| #79  | `f318d2d` | Gate orbital research units on the token, not the station                   | `pa/ai/factory_builds/bugs/factory_orbital_builds.json`                                                                                        |
| #82  | `9c80790` | Give the nuke and anti-nuke slot tests their own `string0`                  | `pa/ai/factory_builds/bugs/factory_misc_builds.json`                                                                                           |
| #83  | `817d63c` | Count only mobile units in the orbital fighter and laser caps               | `pa/ai/factory_builds/bugs/factory_orbital_builds.json`                                                                                        |
| #85  | `1207253` | Give the Scourge Toxin Impactor 1 direct damage                             | `pa/units/structure/bug_nuke/ammo/bug_nuke_ammo.json`                                                                                          |
| #86  | `f7bc3ee` | Build Zappers and Tempests for another planet only against aircraft         | `pa/ai/factory_builds/bugs/factory_land_builds.json`                                                                                           |
| #87  | `d012b0d` | Let the AI research the Stealth Ripper                                      | `pa/ai/fabber_builds/bugs/fabber_research_builds.json`                                                                                         |
| #88  | `0fa26dd` | Test for the Stealth Ripper token, not any Bot token                        | `pa/ai/fabber_builds/bugs/fabber_research_builds.json`, `pa/ai/factory_builds/bugs/factory_land_builds.json`                                   |
| #89  | `6db03fc` | Use only Bugs units in the Bugs scout platoons                              | `pa/ai/platoon_builds/bugs/platoon_air_builds.json`, `pa/ai/platoon_builds/bugs/platoon_land_builds.json`, `pa/ai/platoon_templates/bugs.json` |
| #92  | `8762069` | Let orbital titans attack surface units when the enemy has no orbital units | `pa/ai/platoon_builds/platoon_orbital_builds.json`                                                                                             |
| #93  | `2aa720e` | Build Belchers where land units cannot reach the enemy                      | `pa/ai/factory_builds/bugs/factory_land_builds.json`                                                                                           |
| #96  | `d2019e7` | Count only Lilu Nests and Holkins in the Lilu Nest artillery cap            | `pa/ai/fabber_builds/bugs/fabber_defense_builds.json`                                                                                          |
| #97  | `243d00d` | Leave orbital fabbers out of the Spire rush count                           | `pa/ai/fabber_builds/bugs/fabber_orbital_additional.json`, `pa/ai/fabber_builds/bugs/fabber_orbital_builds.json`                               |
| #102 | `37ca64f` | Drop the Artillery unit type from the Fast Needler                          | `pa/units/land/bug_needler/bug_needler_fast.json`                                                                                              |
| #105 | `2832251` | Let Bugs land attack platoons form from Heavy units alone                   | `pa/ai/platoon_builds/bugs/platoon_land_builds.json`, `pa/ai/platoon_templates/bugs.json`                                                      |

Bug Faction ships `platoon_orbital_builds.json` at the stock path, so this copy
replaces the base game's file in every game, with or without Bug Faction, and runs
every faction's orbital platoons. Its six entries fill the `Bugs_Orbital_*` templates
in this mod's `bugs.json`, so keep `bugs.json` while this file is carried. Those
templates and the entries' pool tests are the stock ones with `& Mobile` added, and
every stock, Legion, and Exiles orbital fighter, laser platform, titan, and radar
satellite is `Mobile`. So without Bug Faction the only change in behaviour from the
base game is #92, which the base game needs too: its own `Orbital Titan Attack` entry
has the same fault. #92 is listed under TITANS AI in the README and changelog,
because the units it affects are orbital titans of every faction, such as the MLA
Helios and the Legion Tyr.

So this file follows its own rule in "Checking a source again": keep #92's fix in it
until the base game also ships the fix, even after Bug Faction ships or closes #92.
While Bug Faction ships the file, rebuild it from Bug Faction's release. Delete it only
when the base game and Bug Faction both have the fix.

GWO's own copy of this file (`12bd518e9`, items 14 and 15) has the same entries with
the base game's `Orbital_*` template names. This copy keeps the `Bugs_Orbital_*`
names because of Penchant AI: its `platoon_templates.json` replaces this mod's, and
its `Orbital_*` templates do not require `Mobile`, while nothing replaces `bugs.json`.
With the base names, a game with Penchant AI and Bug Faction would let Bugs units
that cannot move, such as the orbital research tokens and the Cataclysm, join orbital
platoons.

#102 changes a unit, not an AI file. It is for Ferret-Master/Bug-Faction#101. The Fast
Needler was made as a copy of the Needler while the Needler still had `Artillery`, and
kept the type after the Needler lost it, although both fire the same direct-fire weapon.
With the type, the AI put Fast Needlers in the Artillery squad of the base game's land
attack and amphibious raid templates, and counted them in the 35% artillery cap of
Bug Faction's Bombardier, Bug Sniper, and Hydra entries. It is carried by user ruling
(2026-12-13), as `CLAUDE.md` records. No `buildable_types` gives a different result
for it without the type.

Tested 2026-12-13 on PA 124751 (labs) with Bug Faction 1.40 and this mod's `pa/` plus a
probe file. On Duelist an Absurd Bugs AI was given 10 Fast Needlers after landing. With
the 1.40 file, its pool count of `Amphibious & Artillery & Mobile` and its planet count
of `Amphibious & Artillery & Mobile & Offense` were true at all 936 checks to sim 1:56;
with #102's file both were false at all 936, while a count of its amphibious basic tanks
was true at all 936.

#105 is for Bugs AI Grunts, Warrior Grunts, and Crushers that stay at base. They are
`Heavy`, and the base game's land attack templates take `Heavy` units only in the Close
squad, capped at 50% of the platoon. `CanAttackWithPoolUnitsLand` takes its units from
the template, so a pool of mostly `Heavy` units seldom passes it. #105 adds Bugs copies
of those templates and their builds, with the Close squad capped by count, as the Fast
and General squads are. Both of its files also carry #89, which changes other entries.
The base game's land transfer templates keep the 50% cap: #105 does not change them.

Tested 2026-12-13 on PA 124751 (labs) on Crag, an Absurd Bugs AI against an Absurd MLA
AI at 5x, with Bug Faction 1.40 and this mod's `pa/` plus a probe file. In the test
copy, the Bugs land factory built only Grunts, Warrior Grunts, Crushers, and fabbers.
Grunts came within 400 of the enemy Commander's start from sim 3:23, and from sim 4:00
the pool held 5 or more `Heavy` units at no check. `Bugs - Land Attack Platoon Small`
passed `CanAttackWithPoolUnitsLand` in 439 of 719 checks, Medium in 40 of 100.

Not carried: #84 (unit list order), #73 and #74 (assets). #73 and #74 are not AI fixes.
#84 changes no AI file, but it is for Ferret-Master/Bug-Faction #81: by that issue, Bug
Faction's unit list order lowers the metal income at which every AI starts advanced
technology from 99 to 65. Whether this mod can carry #84 has not been checked.

## Exiles

Version at the last check: **0.8.5.4** (Community Mods, build 124730, 2026-11-18),
which is NikolaMX/Exiles-Faction `main` at `638a040`. Each file below is the 0.8.5.4
file with the PRs that touch it merged in, except `factory_land_builds_aibf.json`,
which holds only #38's entry (see below). All the PRs were open and unmerged. Licence:
the Exiles Custom Mod Licence, which replaced MIT at `638a040` (2026-11-30) and does not
allow commercial use without the copyright holder's prior written permission.

| PR         | Head      | Fix                                                                                                                             | Files                                                                                                                                                                      |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #27        | `8b66f8c` | Give the nuke and anti-nuke slot conditions separate `string0` values                                                           | `pa/ai/factory_builds/exiles/factory_misc_builds.json`                                                                                                                     |
| #28        | `dd08025` | Give the Shah the `OrbitalDefense` unit type                                                                                    | `pa/units/land/shah/shah.json`                                                                                                                                             |
| #35        | `e72419f` | Give the NI-1 and NI-2 missiles 1 direct damage                                                                                 | `pa/units/land/missile_facility/large_DOT_ammo.json`, `pa/units/land/missile_facility/large_stun_ammo.json`                                                                |
| #36 (part) | `b3a1910` | The Lamya's own template and platoon, and `tin_ded` without `SelfDestruct`                                                      | `pa/ai/platoon_builds/exiles/platoon_misc_builds.json`, `pa/ai/platoon_templates/exiles/platoon_templates.json`, `pa/units/land/tin/dead/tin_ded.json`                     |
| #37        | `f0f3e72` | Build mobile anti-air for another planet only against aircraft, and split Galactic War fighters and anti-air towers as GWO does | `pa/ai/factory_builds/exiles/factory_air_builds.json`, `pa/ai/factory_builds/exiles/factory_land_builds.json`, `pa/ai/fabber_builds/exiles/fabber_defense_builds_air.json` |
| #38        | `36acc69` | Build the Shah at the Advanced AA Vehicle's priority                                                                            | `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json`                                                                                                                |
| #39        | `ed612cf` | Make the Lice and the Meerkat amphibious, and gate land units on a land route by how they move                                  | `pa/units/land/lice/lice.json`, `pa/units/land/meerkat/meerkat.json`, `pa/ai/factory_builds/exiles/factory_land_builds.json`                                               |
| #41        | `22d54c0` | Build the Hover Fabricator and the Advanced Hover Fabricator, not the `NoBuild` vehicle fabricators                             | `pa/ai/unit_maps/exiles.json`                                                                                                                                              |
| #46        | `3e24214` | Leave orbital fabbers out of the Orbital Launcher rush count                                                                    | `pa/ai/fabber_builds/exiles/fabber_orbital_builds.json`                                                                                                                    |
| #47        | `286609d` | Give the deployed Ambush Turret `production` of 1 energy, which takes its recover range out of its threat reach                 | `pa/units/land/ambush_twr/ambush_twr.json`                                                                                                                                 |
| #49        | `57e771b` | Let the upgrade weapon of the basic and Tweaked Metal Extractors fire without an order, so an AI's Metal Extractors upgrade     | The unit, weapon, and ammo file in each of `pa/units/land/t_metal_extractor_0/` and `pa/units/land/t_metal_extractor_01/`                                                  |

Exiles `main` is at `87aacee` (2026-12-10), which no release has yet. It already has
#27's and #28's changes, made by hand, with both PRs still open. #46's branch starts
from `87aacee`, which had not changed #46's file since 0.8.5.4. #47's branch starts
there too, and `87aacee` has #29's `aim_bone` change in `ambush_twr.json`. This mod's
copy is the 0.8.5.4 file with #47's `production` lines, so it does not have that change.
#49's branch starts there as well, and `87aacee` has the 0.8.5.4 content in #49's six
files, so this mod's six copies have the same content as #49's head. That head
(`57e771b`, 2026-12-15) also has the two ammo files' `collision_check` `"ground"`
(Quitch/AI-Bugfixes#42), which this mod had first.

#38 is carried differently from the other PRs. This mod's `factory_land_builds.json`
keeps the release's Shah entry at priority 97, and `factory_land_builds_aibf.json`, a
file no other mod ships, adds the same entry at priority 199 as "Exiles - Advanced
Orbital Defence Vehicle - AI Bugfixes". A factory takes the higher entry when its
conditions pass, so the Shah is built at 199 with or without Penchant AI, whose copy of
`factory_land_builds.json` replaces this mod's. The entry's cap counts
`(Tank | Bot) & OrbitalDefense`, which this mod's `shah.json` (#28) supplies.

#41's unit map loads for every AI that uses `/pa/ai/`, such as the base game's
personalities and Penchant AI, also without Exiles, because such an AI loads each file in
`pa/ai/unit_maps/`. Queller's tiers load their own unit maps. Without Exiles its specs do not exist. When the
first AI army loads the map, the server logs one `Error opening struct UnitSpec` line for
each missing spec (84), and the AI plays on. Tested 2026-12-08: two Absurd armies with
the base Commander played to sim 374.

#47 changes a unit, not an AI file, so it applies to every player and helps every AI
that faces Exiles. The AI takes a unit's threat reach from its longest weapon, and the
recover tool, a zero-damage self-destruct that hides the deployed turret again, is the
turret's longest. At 5000, one deployed turret put AntiSurface threat over every base on
the planet. The AI remembers a structure until it sees the spot again, so its bases
stayed not Active, threat response held its army at home, and its fabricators stopped
building. The AI does not read the weapon ranges of a unit that produces a resource: it
gives the unit a reach of 5 and keeps its other values. A Commander is the exception and
keeps its weapon reach. So #47 gives the deployed turret `production` of 1 energy, and
the recover tool keeps its range of 5000. The turret hides again as it does in the
release. Each deployed turret gives its owner 1 energy a second. The AI sees the
turret's 225 AntiSurface within 5 of it, where its weapon reaches 95, and it sees an
Economy value of 2.26 on the turret.

#47 replaces #42, closed 2026-12-11, which shortened the recover range to 130. The
recover shot needs an enemy in its range when it fires, and the hidden turret deploys
when an enemy comes within 80. So at 130 the turret hid again only while an enemy was 80
to 130 from it, and after a fight it stayed deployed. The user ruled that out on
2026-12-11. If a PA build stops counting self-destruct tools in threat reach, this copy
is no longer needed. If Exiles closes #47 without merging it, keep carrying its
`production` lines, on the file of the Exiles release of the day, unless Exiles shipped a
different fix or workaround instead (user ruling, 2026-12-09, given for #42).

Tested 2026-12-11 on PA 124751 (labs) with Exiles 0.8.5.4: the threat table gave the
turret reach 5, with Land 1500 and AntiSurface 225 as before. In a sandbox on Alloy a
deployed turret with no enemy within 250 hid at 49.0 seconds, as the release's does, and
each deployed turret added 1 to its owner's energy income. On Alloy a Q-Uber army facing
Absurd, both Exiles, kept building and won in two games: at 16.3 minutes with this
copy's content, and at 31.1 minutes with #47's file. Its base threat reading was set in
at most 13% and 29% of the checks of any 2 minutes. With the recover range at 5000 and
no `production`, tested 2026-12-08 on PA 124749 (labs) in the same match: Q-Uber's base
threat reading was set 96-100% of the time from 14 minutes (except at 22-24 minutes), up
to 223 of its units sat at home, and the game had no winner at the 40-minute limit.

#49 changes two units, not an AI file, so it applies to every player. It is for
NikolaMX/Exiles-Faction#48. A basic Metal Extractor becomes a Tweaked one after 120
seconds, and a Tweaked one becomes an Improved one after 150 more: a self-destruct weapon
charges for that time, and its shot spawns the next unit. In the release the weapon has
`manual_fire`, and only Exiles' `live_game` script
(`ui/mods/com.pa.nik.exiles/mechanics.js`) orders it to fire, for the local player's
army. An AI army has no client, so its extractors stayed basic. #49 lets the weapon fire
without an order:

- The weapon has `auto_attack` and `auto_fire_when_charged` in place of `manual_fire`,
  `auto_task_type`, and `no_busy_auto_attack`, and its `target_layers` are the six land,
  water, air, and orbital layers. It fires when it is charged and its army can see an
  enemy unit on the same planet, in any layer. With no enemy in sight it waits, so an
  AI's extractors on a planet where it sees no enemy stay basic. An enemy on another
  planet does not count.
- The unit keeps one `tools` entry, the `secondary_weapon` one. With both entries the
  weapon fires twice, and two units spawn on one spot.
- The ammo's `max_velocity` is 100 in place of 0. An `auto_attack` weapon whose ammo has
  both velocities at 0 stops the server when its target moves
  (`ERROR Invalid desired angle detected!`), and at 1 it did so at sim 1110 of an AI
  game. The limit depends on the speed of the target, so 100 is a tested value: do not
  lower it. The projectile still does not move, because `initial_velocity` is 0 and its
  stage has no thrust, so the new unit spawns on the metal spot. Do not swap the ammo for
  `base_bomb` ammo: with it the new unit landed up to 10.8 from the spot.
- The ammo has `collision_check` `"ground"`, as stock `unit_cannon_deploy.json` has.
  That ammo carries a unit and lets it go where it lands; it has no
  `spawn_unit_on_death`, so only the tests below show the key working with one. With the
  key the shot never tests against a unit's collision box, and that test is where the bad
  value comes from (PA developer, 2026-12-15). Without it, a shot fired at the sea
  surface while an enemy structure sits on the same point stops the server with a
  `LinearCurve::appendImpulse attempting to add a NaN` error (Quitch/AI-Bugfixes#42; PA
  issue #2163). Two AI armies can place extractors on one water metal spot at the same
  time.

The script still orders the local player's extractors, so those upgrade at the same
times as in the release. A shape that needs no target was tested and not used: `PBAOE`
ammo fires with no enemy in sight but does not act on `spawn_unit_on_death`, and
`spawn_unit_on_death` on the unit also spawns the next tier when an enemy kills the
extractor. The AI's threat table gives the three extractors the same values as before
(reach 5, and 0 for each `Anti` value).

Tested 2026-12-12 on PA 124751 (labs) with Exiles 0.8.5.4 and this mod's `pa/`. In a
sandbox on Alloy the player's extractors became Tweaked at 120.5 seconds and Improved at
271.0, 0.1 from the spot, one unit to a spot. On Alloy, Absurd facing Q-Uber, both
Exiles: both AIs upgraded their extractors (57 Tweaked and 44 Improved first seen), each
on its spot, and the game ended at sim 1257 with no server error. With #49's files over
Exiles 0.8.5.4 in a sandbox on Pacific, 36 extractors, 32 of them at the water level and
12 in an idle AI's army with an enemy in sight, all upgraded in place. With the release's
files there, the AI's 12 stayed basic.

`collision_check` tested 2026-12-14 on PA 124751 (labs) with Exiles 0.8.5.4, on Pacific.
In a sandbox, 20 basic extractors at the sea surface, each with an enemy structure on
the same point (`bug_basic_extractor` or stock `metal_extractor`): without the key the
server stopped at the first upgrade in 4 of 4 games; with it, in 2 of 2 games, all 20
became Tweaked and then Improved and the server did not stop. The same stack on land did
not stop the server with or without the key. In 4-army games (2 Bugs and 2 Exiles
Q-Uber, economy 3) the server stopped in 7 of 25 games without the key and in 0 of 12
with it, and those 12 games had 1,078 upgrades, each on its spot (762 at the sea
surface, 316 on land). Each of the 762 new extractors at the sea surface appeared at the
point of the extractor it replaced (distance 0.0), and in 41,507 unit samples no
upgraded extractor was below the height of the floating basic ones. The key also moves
the shot's target point to the ground or seafloor under its target, but that point
matters only to a shot that flies. This shot does not move: its `die_here` stage ends it
where it was fired, and the new unit is made at that point with no snap to a layer (PA
developer, 2026-12-15).

The Galactic War rows from #37 apply only to an AI with the `GalacticWar` personality
tag, like GWO items 1 and 2.

PR #36 also deletes Exiles' copies of `platoon_land_builds.json` and
`platoon_templates.json`. That is not carried: a mod cannot delete another mod's file.
Its unit-type change, `UNITTYPE_SelfDestruct` off `tin_ded`, is carried (see
`CLAUDE.md`). The Lamya platoon is carried because this mod's `platoon_templates.json`
replaces Exiles' copy, which kept the Lamya out of the base `UnitCannon` template.

Exiles' own `pa/ai/platoon_builds/platoon_land_builds.json` still loads until #36
deletes it. Its Boom raid conditions count only `Mobile` bots, which matches this
mod's Boom raid templates. Its land raid, land attack, and bot scout conditions count only
`Offense` bots that are not scouts, radar, or jammers, while this mod's templates
take any mobile bot outside their own list, so those platoons can also take a bot
that the conditions do not count.

Not carried:

- #25, #29, #30, #31, #34: not AI fixes.
- #26 (closed, superseded by #36): its anti-nuke `Mobile` row is GWO item 6, already
  in this mod's `platoon_templates.json`.

## Checking a source again

1. Compare the version on Community Mods
   (`https://mods.planetaryannihilation.net/community-mods/mods`) with the one above.
   Both factions publish `main`, so a merged PR is released once the version changes.
   Also compare each source's `LICENSE` with the text in `THIRD-PARTY-NOTICES.md`.
2. For each PR, `gh pr view <n> -R <owner>/<repo> --json state,mergedAt,headRefOid`.
   A merged PR in a release: its fix ships with the faction. A changed head: rebuild
   from the new head. A closed PR: drop its fix. A PR, open or closed, whose change the
   source made another way, as Exiles `main` has for #27 and #28: treat it as merged.
3. Rebuild each file from the new release with the PRs still carried, or delete it when
   none is left, and update this page and `THIRD-PARTY-NOTICES.md`. Except
   `pa/ai/platoon_builds/platoon_orbital_builds.json`, which also carries a base-game
   fix, and `pa/ai/platoon_templates/bugs.json`, whose `Bugs_Orbital_*` templates that
   file needs: follow the rule under [Bug Faction](#bug-faction), and keep `bugs.json`
   while the orbital file is carried. And except
   `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json`: follow step 4. And
   except `pa/units/land/ambush_twr/ambush_twr.json`: if #47 is closed, still carry its
   `production` lines, on the new release's file, unless Exiles closed #47 because it
   shipped a different fix or workaround (user ruling, 2026-12-09, given for #42). And
   except the two extractor ammo files, `t_metal_extractor_0_ammo.json` and
   `t_metal_extractor_01_ammo.json`: keep their `collision_check` `"ground"`. If a new
   head of #49 drops the key, put it back, and if #49 is merged or closed keep the two
   files, as the new release's files with the key, until an Exiles release's ammo has
   the key or the game has the fix for PA issue #2163.
4. `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json` holds #38's Shah entry
   under its own name. Rebuild the entry from #38's new head if that changes. Delete the
   file if #38 is closed and Exiles' own Shah entry is not at priority 199, or if #28 is
   closed and Exiles' Shah has no `OrbitalDefense`: the entry's cap counts the Shah only
   by that type. Once a release has the Shah at 199, by #38 or another way, keep the
   file until a Penchant AI release's copy of `exiles/factory_land_builds.json` also has
   the Shah at 199, or Penchant AI no longer ships that file: until then it is the only
   priority-199 Shah entry while Penchant AI is enabled. Meanwhile the Shah has two
   priority-199 entries when Penchant AI is not enabled, and the Exiles bullet in
   `CLAUDE.md` must say that this mod's copy of `factory_land_builds.json` has the Shah
   at 199.
