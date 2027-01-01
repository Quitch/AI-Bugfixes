# Where the carried fixes come from

Every file under `pa/` is a whole copy of a base-game or faction file with fixes
applied, except `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json` (see
[Exiles](#exiles)). A copy replaces its source whole, so it also hides every later change to
that source. When a source ships a fix, delete the copy, or rebuild it from the new
source if other fixes in it are still unshipped.

Last checked: the base game and Exiles on 2026-12-22, against PA 124757 (the labs
build); Bug Faction on 2026-12-19, against PA 124755.

## Load order

`modinfo.json` has `priority` 95. Of two server mods that ship one path, the one
with the lower priority wins. So:

- **Penchant AI** (`com.pa.quitch.qaipersonalities`, priority 90 since 3.7.0) wins. Its
  gated copies of 10 of the TITANS files and of `exiles/factory_land_builds.json`,
  `exiles/factory_air_builds.json` and `exiles/fabber_defense_builds_air.json` replace
  these, so while Penchant AI is enabled those files have only the fixes that its copies
  carry. These are its copies in release 3.7.1 (2026-12-13), built from `develop` at
  `e24cfc04`, whose `pa/` files are the same as at `3bfa4e5`. Its Exiles copies carry
  Exiles #37 and the build-condition half of Exiles #39, and keep the Shah at priority 97. With its gates left out, each of the three copies has the same entries as this
  mod's.
  Exiles #38's priority-199 Shah entry is in a file of its own, which Penchant AI does
  not ship, so it still applies. Penchant AI ships no unit map, so this mod's
  `unit_maps/exiles.json` (Exiles #41) also applies. Penchant AI's
  `platoon_templates.json` has the base game's `Orbital_*` templates, without
  `Mobile`; it ships no `bugs.json` and no
  `platoon_orbital_builds.json` (see [Bug Faction](#bug-faction)). Penchant AI 3.6.5 had
  priority 100, and this mod's release waited for 3.7.0, or these copies would have
  stripped Penchant AI's gates.
- **Exiles** (99), **Bug Faction** (100) and **Legion** (100) lose. Exiles' own copies
  of `pa/ai/platoon_templates/platoon_templates.json` and
  `pa/ai/platoon_builds/platoon_land_builds.json` are replaced by this mod's (see
  [Exiles](#exiles)). For the templates, that drops its `Offense`-only land raid, land
  attack, and bot scout rows, and the `- Custom6` on `UnitCannon` that kept the Lamya
  out, as Exiles' PR #36 does by deleting that copy. For the land platoon builds, it adds
  the teleporter test (TITANS AI item 17), as Exiles' PR #57 does. Bug Faction's own copies of
  `pa/ai/platoon_builds/platoon_orbital_builds.json` and `pa/ai/platoon_templates/bugs.json`
  are replaced by this mod's, which are Bug Faction 1.41's with item 19 added.

## Galactic War

Galactic War loads server mods only through GW Server Mods (GWSM). GW-AI-Overhaul (GWO)
depends on GWSM and, from the release after 7.14.0, on this mod. GWSM mounts each enabled
server mod zip at the root, and in a battle every server mod beats every client mod, GWO
included (GWSM `docs/design.md`, "Which mod wins a path"). Of two server mods that ship
one path, the one with the lower priority wins, as in a skirmish. So Galactic War uses
this mod's copies as a skirmish does: over Exiles' (99) and Bug Faction's (100). GWO up to
7.14.0 has its own copies of the TITANS files, which this mod's replace. Later releases
have none, so a change to a TITANS file here changes every Titans army in Galactic War,
and without this mod those armies run the base game's files. GWSM cannot mount a folder
at the root, so only a zip install, as Community Mods installs it, reaches Galactic War.
A `-dev` folder checkout does not.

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

This mod no longer ships the Shah copy named in the first item, because Exiles 0.8.6's
Shah has `OrbitalDefense`, or the Bug Faction copies named in the second: Bug Faction 1.41
ships the same files.

Both armies ran GWO's Titans brain. A Penchant brain army takes the race build lists
that GWO ships under `/pa/ai_penchant/` from GWO, as a skirmish takes them from Penchant
AI. Of this mod's files, those are Exiles' `factory_air_builds.json`,
`factory_land_builds.json` and `fabber_defense_builds_air.json`. GWO's copies of the
three carry Exiles #37 from `77378edcb` (Quitch/GW-AI-Overhaul#851). The army
takes the rest of the race's AI, its unit map, and its specs from the root mounts above
(GWO `docs/races.md`, "Penchant").
That case was not tested.

## TITANS AI

Source: the base game, with the fixes that [`titans-ai.md`](titans-ai.md) numbers and
explains. They came from Quitch/GW-AI-Overhaul `develop` at `12bd518e9`, which has since
dropped its copies; items 17 to 20 started here. `npm run diff:titans-ai` lists what
differs from the base game: 75 entries in these 13 files with PA 124763, the labs build, on
2027-01-01. `platoon_builds/platoon_orbital_builds.json` (items 14, 15, and 19) is under
[Bug Faction](#bug-faction). Item 16 is in the base game. Delete a file here when the
base game ships every item in it. Before you delete `platoon_builds/platoon_land_builds.json`
or `platoon_templates/platoon_templates.json`, read [Exiles](#exiles): Exiles ships its own
copies of both, which then run again.

| File                                                         | Items               |
| ------------------------------------------------------------ | ------------------- |
| `fabber_builds/commander_economy_builds.json`                | 18                  |
| `fabber_builds/fabber_defense_builds.json`                   | 1, 11               |
| `factory_builds/factory_air_builds.json`                     | 2                   |
| `factory_builds/factory_air_builds_additional.json`          | 2                   |
| `factory_builds/factory_land_builds.json`                    | 3                   |
| `factory_builds/factory_land_builds_additional.json`         | 3, 5                |
| `factory_builds/factory_land_builds_x1.json`                 | 3                   |
| `factory_builds/factory_misc_builds.json`                    | 10                  |
| `factory_builds/factory_uc_builds_x1.json`                   | 4                   |
| `platoon_builds/platoon_air_builds.json`                     | 9                   |
| `platoon_builds/platoon_land_builds.json`                    | 17, 20              |
| `platoon_templates/platoon_templates.json`                   | 6, 7, 8, 13, 15, 20 |
| `platoon_templates/tutorial/platoon_tutorial_templates.json` | 12                  |

Items 1 and 2 apply only to an AI with the `GalacticWar` personality tag, which every
Galactic War AI has.

Item 18 is in a file that Penchant AI does not ship, so it applies while Penchant AI is
enabled too. The base game's file has no personality gates that this copy could lose.

Item 13, `Bot & Mobile & SelfDestruct` on the five `Boom_Raid_*` templates, started in
this mod and went into GWO with GW-AI-Overhaul #809. This mod's templates replace
Exiles' copy, which kept Exiles' immobile `tin_ded` out of Boom raids with `Mobile`.
This mod's `tin_ded` has no `SelfDestruct` (Exiles #36), so item 13 now matters for
Bug Faction's `bug_boomer_mine_unlock`, which also matches the base rows, and for
Exiles' own `tin_ded` if this mod's copy is deleted. No base-game unit changes.

Item 15 adds `Mobile` to the five `Orbital_*` templates. No entry in this mod names
them: its orbital file names the `Bugs_Orbital_*` templates in `bugs.json`.

Item 16 counts `Fabber - Orbital` in the three groups of `Orbital Launcher - Rush` and
`Orbital Launcher - Rush - Commander`, so an orbital fabber, which cannot build the
Orbital Launcher, does not count toward the fabbers the rush waits for. The base game
counts the same way in PA 124753 (labs) and later, and PA 124755 is the first build on
Steam's Default Public Branch with it. This mod's `fabber_orbital_builds.json` and
`fabber_orbital_additional.json` had the same entries as the base game's, so they were
deleted. Bug Faction, Exiles, and Legion run their own rush entries, in their own files.
Bug Faction 1.41 counts the same way (#97). This mod carries Exiles' PR for it (#46),
under [Exiles](#exiles). Legion's (Legion-Expansion/Legion-Expansion #829) is not
carried: this mod carries no Legion file.

## Bug Faction

Version at the last check: **1.41** (Community Mods, build 124755, 2026-12-19), which
is Ferret-Master/Bug-Faction `main` at `d80a3a2`. Licence: MIT.

1.41 ships every Bug Faction PR this mod carried (#79, #82, #83, #85 to #89, #92, #93,
#96, #97, #102, and #105), so this mod deleted its copies of the files they change. It
keeps two. `bugs.json` is a byte copy of 1.41's file, and `platoon_orbital_builds.json` is
1.41's file with one change, item 19 of [`titans-ai.md`](titans-ai.md):

| File                                               | Why it is kept                                        |
| -------------------------------------------------- | ----------------------------------------------------- |
| `pa/ai/platoon_builds/platoon_orbital_builds.json` | #92 and item 19, which the base game needs too        |
| `pa/ai/platoon_templates/bugs.json`                | The `Bugs_Orbital_*` templates the orbital file names |

Bug Faction ships `platoon_orbital_builds.json` at the stock path, so this copy
replaces the base game's file in every game, with or without Bug Faction, and runs
every faction's orbital platoons. Its six entries fill the `Bugs_Orbital_*` templates
in this mod's `bugs.json`, so keep `bugs.json` while this file is carried. Those
templates and the entries' pool tests are the stock ones with `& Mobile` added, and
every stock, Legion, and Exiles orbital fighter, laser platform, titan, and radar
satellite is `Mobile`. So without Bug Faction the only changes in behaviour from the
base game are #92 and item 19. The base game needs #92 too: its own
`Orbital Titan Attack` entry has the same fault (PA 124755 still tests `WL_Orbital` in
both groups). Item 19 removes that entry's group for an enemy in orbit, which Bug Faction
1.41 and the base game both have. Both are listed under TITANS AI in the README and
changelog, because the units they affect belong to every faction, such as the MLA Helios
and the Legion Tyr.

So this file follows its own rule in "Checking a source again": keep #92's fix and
item 19 in it until the base game ships both. While Bug Faction ships the file, rebuild it
from Bug Faction's release, and add item 19 again if the release does not have it. Delete
it only when the base game and Bug Faction both have both fixes.

The file has items 14, 15, and 19 of [`titans-ai.md`](titans-ai.md). It keeps the
`Bugs_Orbital_*` names, not the base game's `Orbital_*` names, because of Penchant AI:
its `platoon_templates.json` replaces this mod's, and its `Orbital_*` templates do not
require `Mobile`, while nothing replaces `bugs.json`. With the base names, a game with
Penchant AI and Bug Faction would let Bugs units that cannot move, such as the orbital
research tokens and the Cataclysm, join orbital platoons.

Bug Faction has no build of its own that sends land units to another planet. Its armies use
the base game's two, so TITANS AI item 17 is the fix for them too. Tested 2026-12-24 on PA
124757 (labs) with Bug Faction 1.41, two Absurd armies on Zaphod System for 20 minutes. In
the army with the base game's file, the two builds passed 411 times, each time with no
teleporter on a planet that asked. In the army with this mod's file, they never passed: no
planet that asked had a teleporter in that game, so no Bugs units were seen to cross.

## Exiles

Version at the last check: **0.8.6** (Community Mods, build 124757, 2026-12-21),
which is NikolaMX/Exiles-Faction `main` at `ed1bd93`. Each file below is the 0.8.6
file with the PRs that touch it merged in, except `factory_land_builds_aibf.json`,
which holds only #38's entry (see below). All the PRs were open and unmerged.

Licence: the Exiles Custom Mod Licence, which replaced MIT at `638a040` (2026-11-30) and
does not allow commercial use without the copyright holder's prior written permission.
0.8.5.4 (`01c68e6`) shipped under MIT, and every Exiles file that this mod copies was in
it. 0.8.6 changes only four of them: `ambush_twr.json`, `lice.json`, `tin_ded.json`, and
`t_metal_extractor_0.json`. MIT's one condition is that its notice stays with each copy,
so `THIRD-PARTY-NOTICES.md` gives both notices, and this mod follows the custom licence
(Quitch/AI-Bugfixes#41, user ruling, 2026-12-22).

| PR         | Head      | Fix                                                                                                                             | Files                                                                                                                                                                      |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #35        | `e72419f` | Give the NI-1 and NI-2 missiles 1 direct damage                                                                                 | `pa/units/land/missile_facility/large_DOT_ammo.json`, `pa/units/land/missile_facility/large_stun_ammo.json`                                                                |
| #36 (part) | `b3a1910` | The Lamya's own template and platoon, and `tin_ded` without `SelfDestruct`                                                      | `pa/ai/platoon_builds/exiles/platoon_misc_builds.json`, `pa/ai/platoon_templates/exiles/platoon_templates.json`, `pa/units/land/tin/dead/tin_ded.json`                     |
| #37        | `f0f3e72` | Build mobile anti-air for another planet only against aircraft, and split Galactic War fighters and anti-air towers as GWO does | `pa/ai/factory_builds/exiles/factory_air_builds.json`, `pa/ai/factory_builds/exiles/factory_land_builds.json`, `pa/ai/fabber_builds/exiles/fabber_defense_builds_air.json` |
| #38        | `36acc69` | Build the Shah at the Advanced AA Vehicle's priority                                                                            | `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json`                                                                                                                |
| #39        | `ed612cf` | Make the Lice and the Meerkat amphibious, and gate land units on a land route by how they move                                  | `pa/units/land/lice/lice.json`, `pa/units/land/meerkat/meerkat.json`, `pa/ai/factory_builds/exiles/factory_land_builds.json`                                               |
| #41        | `22d54c0` | Build the Hover Fabricator and the Advanced Hover Fabricator, not the `NoBuild` vehicle fabricators                             | `pa/ai/unit_maps/exiles.json`                                                                                                                                              |
| #46        | `3e24214` | Leave orbital fabbers out of the Orbital Launcher rush count                                                                    | `pa/ai/fabber_builds/exiles/fabber_orbital_builds.json`                                                                                                                    |
| #47        | `286609d` | Give the deployed Ambush Turret `production` of 1 energy, which takes its recover range out of its threat reach                 | `pa/units/land/ambush_twr/ambush_twr.json`                                                                                                                                 |
| #49        | `57e771b` | Let the upgrade weapon of the basic and Tweaked Metal Extractors fire without an order, so an AI's Metal Extractors upgrade     | The unit, weapon, and ammo file in each of `pa/units/land/t_metal_extractor_0/` and `pa/units/land/t_metal_extractor_01/`                                                  |
| #66 (part) | `58f386a` | Leave the Cape out of the five Exiles land raids                                                                                | `pa/ai/platoon_templates/exiles/platoon_templates.json`                                                                                                                    |

0.8.6 has #27's and #28's changes, made by hand, with both PRs still open, so this mod
deleted its copies of `exiles/factory_misc_builds.json` and `shah.json`. The branches of
#46, #47, and #49 start from `87aacee` (2026-12-10). 0.8.6 adds a `captured` event, the
capture effect, to four files that this mod carries: `ambush_twr.json`, `lice.json`,
`tin_ded.json`, and `t_metal_extractor_0.json`. So this mod's copies of `ambush_twr.json`
and `t_metal_extractor_0.json` are the heads of #47 and #49 with that event added. The
other five files of #49 have the same content as its head. That head (`57e771b`,
2026-12-15) also has the two ammo files' `collision_check` `"ground"`
(Quitch/AI-Bugfixes#42), which this mod had first.

0.8.6 also changes the `unit_types` of units that this mod does not carry, and the build
conditions in its copies count some of them. The Taipan, Torch, Cyclops, and Brick gain
`Artillery`, the Tarantula gains `AirDefense`, and the anti-ballistics structure gains
`Shield`. Exiles' own files have the same conditions, so the copies need no change for
it. The two hover fabricators of #41 gain a capture tool and `ORDER_Capture`.

0.8.6 tested 2026-12-22 on PA 124757 (labs) with this mod's `pa/`, two Absurd armies to a
game. Alloy ended at sim 1518 with one army destroyed, and Duelist System ran to sim 1456.
The server did not stop and refused no build order. All four armies upgraded their Metal
Extractors and built the Hover Fabricator, and one built 3 Shahs and 9 `tank_heavy_adv`. In
a sandbox on Alloy the Ambush Turret hid 49.6 seconds after it deployed with no enemy near,
a player's extractor became Tweaked after about 120 seconds, and Advanced Hover
Fabricators captured an enemy Shah and an enemy basic Metal Extractor. The threat table
gives the turret the same row as with 0.8.5.4. Its old `aim_bone`, `bone_muzzle`, is not on
its model: a Duelist System game with v3.1.2's copy, on the same PA and Exiles, logged
`Unable to find bone [bone_muzzle]` 6 times, and these games never did. The same game
without this mod, to sim 914, had no Hover Fabricator and no upgraded extractor in either
army, so #41 and #49 are still needed.

#38 is carried differently from the other PRs. This mod's `factory_land_builds.json`
keeps the release's Shah entry at priority 97, and `factory_land_builds_aibf.json`, a
file no other mod ships, adds the same entry at priority 199 as "Exiles - Advanced
Orbital Defence Vehicle - AI Bugfixes". A factory takes the higher entry when its
conditions pass, so the Shah is built at 199 with or without Penchant AI, whose copy of
`factory_land_builds.json` replaces this mod's. The entry's cap counts
`(Tank | Bot) & OrbitalDefense`, a type that the Shah has from Exiles 0.8.6 (#28).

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
- The ammo's `max_velocity` is 100 in place of 0. An `auto_attack` weapon needs ammo that
  moves, and how fast depends on the speed of the target. 100 is a tested value: do not
  lower it. The projectile still does not move, because `initial_velocity` is 0 and its
  stage has no thrust, so the new unit spawns on the metal spot. Do not swap the ammo for
  `base_bomb` ammo: with it the new unit landed up to 10.8 from the spot.
- The ammo has `collision_check` `"ground"`, as stock `unit_cannon_deploy.json` has.
  That ammo carries a unit and lets it go where it lands; it has no
  `spawn_unit_on_death`, so only the tests below show the key working with one. With the
  key the shot never tests against a unit's collision box. Do not remove it before the
  game on Steam's Default Public Branch has the fix for PA issue #2163.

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
the same point (`bug_basic_extractor` or stock `metal_extractor`), all became Tweaked and
then Improved with the key, in 2 of 2 games. In 12 4-army games (2 Bugs and 2 Exiles
Q-Uber, economy 3) with the key there were 1,078 upgrades, each on its spot (762 at the
sea surface, 316 on land). Each of the 762 new extractors at the sea surface appeared at
the point of the extractor it replaced (distance 0.0), and in 41,507 unit samples no
upgraded extractor was below the height of the floating basic ones. The key also moves
the shot's target point to the ground or seafloor under its target, but that point
matters only to a shot that flies. This shot does not move: its `die_here` stage ends it
where it was fired, and the new unit is made at that point with no snap to a layer (PA
developer, 2026-12-15).

The Galactic War rows from #37 apply only to an AI with the `GalacticWar` personality
tag, like TITANS AI items 1 and 2.

PR #36 also deletes Exiles' copies of `platoon_land_builds.json` and
`platoon_templates.json`. A mod cannot delete another mod's file, but this mod ships both
paths, from the base game's files, so its copies replace Exiles' and have the same effect.
Its unit-type change, `UNITTYPE_SelfDestruct` off `tin_ded`, is carried (see
`CLAUDE.md`). The Lamya platoon is carried because this mod's `platoon_templates.json`
replaces Exiles' copy, which kept the Lamya out of the base `UnitCannon` template.

Exiles 0.8.6's `platoon_land_builds.json` has the same 25 builds as the base game's, with
three differences that no longer apply: its land raid, land attack, and bot scout conditions
leave out scouts and radar, which this mod's templates take, and jammers, which TITANS AI
item 20 leaves out of this mod's too; its Boom raid conditions count only `Mobile` bots; and
its raid and attack builds lack the base game's `target_layers`. Up to v3.1.3 this mod did
not ship the path, so Exiles' copy ran in every game with Exiles, for every faction.

#57 (`cf71ac0`, for NikolaMX/Exiles-Faction#56) adds TITANS AI item 17's two tests to
Exiles' copy of `platoon_land_builds.json`. This mod's copy of that file already has them
and replaces Exiles', so #57 needs no file here.

Tested 2026-12-24 on PA 124757 (labs) with Exiles 0.8.6 and this mod's file, two Absurd
armies on Zaphod System for 20 minutes, without a client. The build that ran was this
mod's: the log shows it refused by the new test, which Exiles' copy does not have. The two
builds passed 35 times, each time with a teleporter on a planet that asked, and units
crossed: in the 40 seconds after the first passes, one army went from no land units on
Zaphod Beta to more than 40. In two games with Exiles' own copy they passed 479 and 1,015
times, 452 and 561 of them with no such teleporter. The mount order was set by hand, so
the game does not test the priorities.

The PA developers merged item 17 on 2026-12-24 (PA #2404), and it comes with the first
labs build after 124758. That build does not fix a game with Exiles. Without this mod's
copy, Exiles' own copy runs again for every faction, and it brings back the fault and the
three differences above. An Exiles release with #57 ends only the fault. One with #36
deletes Exiles' copy, which ends all of it.

#66 (for NikolaMX/Exiles-Faction#65) adds `- RadarJammer` to the five `Exiles_Land_Raid_*`
templates, and to the pool counts of the five raids in Exiles'
`pa/ai/platoon_builds/exiles/platoon_land_builds.json`. The Cape is a radar jammer with no
weapon that the AI can attack with, and the templates took it as a fighter. This mod
carries only the templates (user ruling, 2027-01-01). It does not ship that build file, and
a copy would hide every later change that Exiles makes to its raids. So until an Exiles
release has #66, the counts still include the Cape, and a raid's count can pass with too few
fighters to fill its template. The raid's next test, `CanAttackWithPoolUnitsLand`, then
fails, and the AI goes on to the next raid. The base game's raids and its bot scout build
also run for an Exiles army, and TITANS AI item 20 keeps the Cape out of those.

Tested 2027-01-01 on PA 124763 (labs) with Exiles 0.8.6 and this mod's `pa/`, without a
client and with the mount order set by hand. An Exiles AI attacked four unarmed enemy
buildings for 90 seconds, in 16 random layouts of the units and buildings. These are the
totals for the layouts where the AI attacked:

| Units of the AI    | Layouts | Result                          | Before | #66 | #66 and item 20 |
| ------------------ | ------- | ------------------------------- | ------ | --- | --------------- |
| 1 Cape and 4 Cubs  | 13      | Buildings destroyed             | 36     | 34  | 36              |
|                    |         | Games where the Cape went along | 13     | 13  | 0               |
| 2 Capes and 2 Cubs | 10      | Buildings destroyed             | 8      | 10  | 11              |
|                    |         | Games where a Cape went along   | 3      | 0   | 0               |

So the changes stop the AI from sending the Cape with a raid, but they do not clearly make
the raids destroy more. The commit message of #66 says that they do. Its games repeated one
layout, and the gain was not there in the random ones.

Without an air factory, the Cape left the unit pool at once in 11 of 11 random layouts with
#66. With the raid and attack rows of item 20 too, it still left in all 11, as a scout. With
all of item 20 it stayed in the pool in all 11.

The Cape still goes out, as an escort. In three full games between two Exiles AIs, each with
a Cape given at 300 s and at 420 s, the Capes spent 9% of their time in the unit pool with
#66, and 24% with item 20 too.

With 1 Cape and 9 Cubs in one layout, before item 20, the two small raids left three Cubs
and the Cape for the medium Exiles raid, which needs four. In three games for each version,
that raid passed both tests without #66. With the templates of #66 only, its count passed
and `CanAttackWithPoolUnitsLand` failed. With the counts too, its count failed. In both of
those the base game's medium raid passed its tests in the same check.

Not carried:

- #25, #29, #30, #31, #34: not AI fixes.
- #26 (closed, superseded by #36): its anti-nuke `Mobile` row is TITANS AI item 6, already
  in this mod's `platoon_templates.json`.
- #55, the AI-only Tin that revives without Alt-Fire: it adds units, so this mod would need
  a `pa/units/unit_list.json`. Community Mods merges the lists of the active server mods,
  but uses a list as it is when only one of them has one. So the list here would have to
  name every base-game unit, and in games without a faction mod it would hide any unit that
  a later build adds. When an Exiles release has #55, rebuild `pa/ai/unit_maps/exiles.json`
  from it, or this mod's copy keeps the AI on the player's Tin.

## Checking a source again

1. Compare the version on Community Mods
   (`https://mods.planetaryannihilation.net/community-mods/mods`) with the one above.
   Both factions publish `main`, so a merged PR is released once the version changes
   and Community Mods publishes it.
   Also compare each source's `LICENSE` with the text in `THIRD-PARTY-NOTICES.md`.
   Exiles' `LICENSE` now holds only the custom licence. Keep the "Exiles 0.8.5.4: MIT License"
   text while any file here holds content from 0.8.5.4 or earlier.
2. For each PR, `gh pr view <n> -R <owner>/<repo> --json state,mergedAt,headRefOid`.
   A merged PR in a release: its fix ships with the faction. A changed head: rebuild
   from the new head. A closed PR: drop its fix. A PR, open or closed, whose change the
   source made another way, as Exiles 0.8.6 has for #27 and #28: treat it as merged.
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
   the key or the game on Steam's Default Public Branch has the fix for PA issue #2163.
   The fix on the `labs` branch alone is not enough: players on the default branch
   would lose the key without having the fix.
4. `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json` holds #38's Shah entry
   under its own name. Rebuild the entry from #38's new head if that changes. Delete the
   file if #38 is closed and Exiles' own Shah entry is not at priority 199, or if a
   release's Shah no longer has `OrbitalDefense`: the entry's cap counts the Shah only
   by that type. Once a release has the Shah at 199, by #38 or another way, keep the
   file until a Penchant AI release's copy of `exiles/factory_land_builds.json` also has
   the Shah at 199, or Penchant AI no longer ships that file: until then it is the only
   priority-199 Shah entry while Penchant AI is enabled. Meanwhile the Shah has two
   priority-199 entries when Penchant AI is not enabled, and the Exiles bullet in
   `CLAUDE.md` must say that this mod's copy of `factory_land_builds.json` has the Shah
   at 199.
