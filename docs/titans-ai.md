# TITANS AI fixes

What this mod changes in the base game's TITANS AI files, and why. It is the work to hand
to the base game, so that this mod can stop shipping the copies.
[`sources.md`](sources.md#titans-ai) says which file has which item.

The numbers are fixed: GW-AI-Overhaul (GWO) cites them in its docs and tests as "TITANS
AI fix 12". Do not reuse the number of a retired item.

Against PA 124763, the 13 TITANS files differ from the base game's in 75 entries, and
`platoon_builds/platoon_orbital_builds.json` in all 6. Every other entry is identical. A
`1` here against a `1.0` in base is the same value, from the minification.

## Comparing with the base game

`npm run diff:titans-ai` lists each entry that differs from the installed game's. Run it
after a PA patch, delete each file whose fixes the base game now has, and update the
counts and the list here to match. Two files have a check first: see
[`sources.md`](sources.md#titans-ai). It reads the install from Steam's default folder, or
from the media folder that `PA_MEDIA` names.

It compares each file under `pa/ai/` with the copy the game would load without this mod.
TITANS is an overlay: where a path is in both `pa/` and `pa_ex1/`, the game loads the
`pa_ex1/` copy, so a re-sync against the `pa/` one loses every TITANS entry with no error.
Key order is ignored, and a repeated entry name is numbered. For each entry that differs
it prints the changed fields, the condition groups or unit rows that only one side has,
and every commit here that changed the entry. A fix from before 2026-12-06 has its earlier
commits in GWO. The files with no base copy, which are Exiles' and Bug Faction's, are
listed at the end. `-- --no-history` skips the commits, which take most of the time, and
`-- --json <file>` also writes the whole report.

It cannot tell a change made here from one that the base game made after the file was
copied, and an entry renamed here shows as one removed and one added.

## The fixes

GWO made most of these fixes, and carried the files until it made this mod a dependency.
Commits, and pull requests marked GWO, are in
[Quitch/GW-AI-Overhaul](https://github.com/Quitch/GW-AI-Overhaul), whose history has each
file's earlier versions under `pa/ai/`. "Penchant" is Penchant AI, and the copies of its
files in GWO.

Items 1 to 5 are one change: the AI builds anti-air only when someone has aircraft. Items
1 and 2 apply only to an AI with the `GalacticWar` personality tag, which every Galactic
War AI has. Items 6 to 9, 13 to 15, 17, 19, and 20 are platoon fixes. Item 10 works
around an engine fault. Item 11 is a target count. Item 12 removes duplicate template
definitions. Item 18 makes an engine fault happen less often.

1. **Basic Air Defense** (`fabber_defense_builds.json`). Base has one `GalacticWar`
   `true` group, with `EnemyAirPresenceOnPlanet` and no other limit. This mod replaces
   it with two `true` groups. Each keeps the limits of one `false` group: fewer than two
   basic air defences in the base, and three energy or factory structures or one
   tactical or artillery structure. Both keep base's `EnemyAirPresenceOnPlanet`. Why:
   "Improved quality and consistency of TITANS AI anti-air approach to Galactic War"
   (2402ecbfb, 2024). That copy also had a `HasPersonalityTag Tutorial` `false` test in
   every group, which base does not have. 958d2a07c (2025) removed it from the `false`
   groups, and GWO #748 (2026) from the `true` groups.
2. **Basic Air Fighter** (`factory_air_builds.json`) and **Advanced Air Fighter**
   (`factory_air_builds_additional.json`). This mod adds a `GalacticWar` `true` group
   for an AI alone on its planet: `SystemThreat Air > 0`, and fewer than 20 fighters
   within the planet's radius. Every base `true` group needs `AloneOnPlanet` `false`, so
   in base a Galactic War AI alone on a planet builds fighters only from the
   `BaseThreatRatio` group. Why: "Ensure the AI also considers being alone on a planet
   properly in the context of Galactic War" (2402ecbfb, 2024; 0449c17c5 fixed an
   inverted boolean the same day).
3. **Basic AA Vehicle** (`factory_land_builds.json`), **Advanced AA Vehicle**
   (`factory_land_builds_x1.json`), and **Basic AA Bot**
   (`factory_land_builds_additional.json`). This mod adds `SystemThreat Air > 0` to the
   `AloneOnPlanet` `true` group, which builds for another planet through a teleporter.
   Base has no air test in that group, so an AI alone on a planet sends mobile anti-air
   to another planet whether or not anyone has aircraft. Why:
   - the vehicle: "Improved quality and consistency of TITANS AI anti-air approach to
     Galactic War" (2402ecbfb, 2024);
   - the Flak Tank: "TITANS and Penchant AIs recognise that they doesn't need mobile AA
     if no one has air tech" (958d2a07c, 2025);
   - the bot: "TITANS AIs build anti-air bots for another planet only when an enemy has
     aircraft" (GWO #733 for GWO #713, 2026).
4. **Basic AA Bot - UC** (`factory_uc_builds_x1.json`). This mod adds
   `SystemThreat Air > 0`; base builds it whenever it can afford it. Why: "TITANS and
   Penchant AI only build AA in Unit Cannon if air units exist within the system"
   (d578a2cfe, 2022). 958d2a07c (2025) brought it back with the current copy. Base's own
   **Basic AA Vehicle - UC** (the unshadowed
   `pa/ai/factory_builds/factory_uc_builds.json`) has the same test on its `GalacticWar`
   `true` side.
5. **Basic AA Bot - UC** in `factory_land_builds_additional.json` is in base and not in
   this mod. Base has this entry twice, here and in `factory_uc_builds_x1.json`. GWO had
   it from 601a63e56 ("TITANS AI builds Stinger from Unit Cannon", 2021) until c6165f792
   deleted the file in 2023. 958d2a07c (2025) added the file again without it. No reason
   is recorded. With the entry, a Unit Cannon could build anti-air bots from this copy,
   which has no air test, and skip the test in item 4.
6. **Land_Attack_Small, \_Medium, \_Large, \_XLarge, \_Max, \_XLarge_Transfer,
   \_Max_Transfer** (`platoon_templates.json`). The anti-nuke row takes
   `Land & NukeDefense & Mobile - Titan`. Base takes `Land & NukeDefense - Titan`, which
   also matches the anti-nuke launcher, a structure that cannot move. Why: "AI land
   attack platoons no longer accept anti-nuke launchers, which cannot move" (GWO #695,
   2026).
7. **Land_Attack_XLarge_Transfer** and **Land_Attack_Max_Transfer**
   (`platoon_templates.json`). This mod adds a `Bot & Mobile & SelfDestruct` row, squad
   `Suicide`, with the same maximum as its `Fast` and `General` rows (40, or no limit).
   No base row takes a Boom: `Fast` and `General` subtract `SelfDestruct`, and every
   other row needs a role a Boom does not have. Why: "TITANS and Penchant AI not sending
   Booms via teleporters" (e272959a6, 2025). The row has needed `Mobile` since GWO #772
   (2026), as the anti-nuke row in item 6 does. By the PA dev team's reading of the
   engine, a teleport platoon drops a unit that cannot teleport, and the unit never
   returns to the unit pool. That is not tested in a game.
8. **Land_Attack_XLarge_Transfer** and **Land_Attack_Max_Transfer**
   (`platoon_templates.json`). This mod adds a `Bot & Mobile & Deconstruction` row,
   squad `Fast`, after the `Suicide` row, with the same maximum as its `Fast` row (40,
   or no limit). No base row takes a Locust: `Fast` and `General` subtract
   `Deconstruction`, and every other row needs a role a Locust does not have. The base
   transfer pool tests count Locusts, and base builds Locusts for a transfer when the AI
   is alone on its planet. Why: "TITANS AIs take Locusts when they reinforce another
   planet" (GWO #752, 2026). The row needs `Mobile` for the reason in item 7 (GWO #772,
   2026).
9. **Heavy Bomber Attack Platoon Small, Medium, Large, XLarge, Max**
   (`platoon_air_builds.json`). This mod forms `HeavyBomber_Attack_Small` to `_Max`.
   Base forms `BomberGunship_Attack_Small` to `_Max`. The builds count
   `Air & Bomber & Advanced - Titan`, and the first row of `BomberGunship_Attack_*` in
   `platoon_templates.json` takes `Air & ((Bomber & Basic) | Gunship) - Titan`, so that
   template takes no Hornet or Wyrm. Base defines the same five names again in
   `platoon_templates/tutorial/platoon_tutorial_templates.json`, with a first row of
   `Air & (Bomber | Gunship | Titan)`. In a battle on the TITANS brain the
   `platoon_templates.json` definition was the one in effect: the AI's Hornets stayed at
   its base while its Bumblebees attacked. This mod's copy of the tutorial file does not
   define them (item 12). The `HeavyBomber_Attack_*` templates are in base with an
   `Air & Bomber & Advanced - Titan` first row, and no base build forms them. These five
   values are the only change in the file. Why: "TITANS AIs attack with Hornets and
   Wyrms" (GWO #757, 2026).
10. **Nuke Missile**, **Nuke Missile - No Antis**, and **Anti Nuke Missile**
    (`factory_misc_builds.json`). This mod gives the `FactoryHasOpenSlot` condition a
    `string0`: `nuke` on the two nuke entries and `antinuke` on the anti-nuke entry.
    Base has the bare condition on all three. The engine keeps one result for each base
    for identical conditions, so in base a full Nuclear Missile Launcher answers for an
    Anti-Nuke Launcher in the same base, and the Anti-Nuke Launcher gets no missile
    order. `FactoryHasOpenSlot` does not read `string0`; a different value makes two
    conditions. Two launchers of one kind in a base still share a result, which no build
    data can change. These three values are the only change in the file. Why: "TITANS
    and Penchant AIs build anti-nuke missiles beside a full Nuclear Missile Launcher"
    (GWO #767, 2026). The change reaches MLA armies only: a faction's missile builds are
    in its own files.
11. **Basic Artillery** (`fabber_defense_builds.json`). The `UnitCountAroundBase` count
    of enemy structures near the base takes `Structure - (Orbital - Land)`. Base takes
    `Structure`, which matches the Kessler, a structure that moves in orbit. With a unit
    that moves in orbit in the expression, the search is a column up to orbit, so enemy
    structures in orbit above the base count as targets, and artillery cannot hit the
    orbital layer. `(Orbital - Land)` is the base game's own term for structures in
    orbit, and without them the search is a ball. Why: "TITANS AIs no longer build
    Pelters, and Penchant AIs no longer build artillery, because of enemy structures in
    orbit" (GWO #790, 2026). The `TML` entry keeps `Structure`, because the tactical
    missile launcher can fire at the orbital layer. The TITANS `Long Range Artillery`
    entry is in `fabber_offense_builds.json`, which this mod does not copy, so it keeps
    `Structure`.
12. **21 tutorial templates**
    (`platoon_templates/tutorial/platoon_tutorial_templates.json`). This mod's copy
    defines only `Land_Attack_Tutorial`. Base also defines 21 names there that
    `platoon_templates.json` defines, seven of them differently:
    `BomberGunship_Attack_*` (takes Hornets, Wyrms, and Zeus), `Bot_Scout` (takes
    tactical missile bots), and `Orbital_Laser_Attack` (takes the Helios, with no
    fighter escort). Which definition the engine uses for a name defined twice is not
    established. On the Penchant tree the tutorial one won; on the TITANS brain, in one
    battle, the `platoon_templates.json` one was in effect (item 9). The base game's
    tutorial builds name `Land_Attack_Tutorial`, which only the tutorial file defines
    and this mod's copy keeps unchanged, and `Vehicle_Scout`, which
    `platoon_templates.json` defines identically. Why: so each name has one definition,
    as in GWO's Penchant AI files (GWO #759, 2026). No change in behaviour was seen.
13. **Boom_Raid_Small, \_Medium, \_Large, \_XLarge, \_Max** (`platoon_templates.json`).
    The row takes `Bot & Mobile & SelfDestruct`. Base takes `Bot & SelfDestruct`, which
    also matches two faction units that cannot move: Exiles' `tin_ded` and the Bugs
    research token `bug_boomer_mine_unlock`. Every base unit that matches is mobile, so
    an MLA army does not change. Exiles' own copy already requires `Mobile`, and this
    mod's replaces it. The builds that form these templates still count
    `Bot & SelfDestruct`: this mod's `platoon_land_builds.json` has only items 17 and 20. So
    for a Bugs army the count takes the research token too. This mod's `tin_ded` has no
    `SelfDestruct` (Exiles #36), so an Exiles army's count does not take it. Why: a Boom
    raid takes only units that can move, as the Boom row of the transfer templates does
    since GWO #772 (GWO #807, 2026).
14. **Orbital Titan Attack** (`platoon_orbital_builds.json`). The group for an enemy
    with surface units on the planet tests `CanAttackWithPoolUnits` with
    `WL_AnySurface`. Base tests `WL_Orbital`. For this test the layer only filters
    targets, so base's group also waits for a known enemy orbital unit. Against an enemy
    with no orbital units, a base AI never attacks with the Helios or Legion's Tyr.
    `Orbital Death Laser Attack Platoon` in the same file already tests `WL_AnySurface`.
    This is Bug Faction #92, and Bug Faction ships it from 1.41. Why: "TITANS AIs'
    Helios and Legion's Tyr attack the surface even when the enemy has no orbital units"
    (GWO #827, 2026).
15. **Every entry in `platoon_orbital_builds.json`**, and **Orbital_Fighter_Attack,
    Orbital_Titan_Attack, Orbital_Laser_Attack, Orbital_Offense_Transfer, and
    Orbital_Radar** (`platoon_templates.json`). Each unit count and template row
    requires `Mobile`, as in `Orbital & Titan & Mobile` and
    `Orbital & (Recon | Scout) & Mobile - Structure`. Base's expressions also match Bugs
    units that cannot move: three orbital research tokens, and the Cataclysm
    (`bug_rag`), a structure. A platoon that takes one stalls. Every base, Legion, and
    Exiles unit that matches is mobile, so an army without Bugs does not change. This
    mod's copy of the build file is Bug Faction's, so its entries name the
    `Bugs_Orbital_*` templates in `bugs.json`, which require `Mobile`, and not the five
    `Orbital_*` templates ([`sources.md`](sources.md#bug-faction)). No entry in this mod
    names those five. They are kept because `platoon_templates.json` is the copy that
    came from GWO. Why: an orbital platoon takes only units that can move, as Bug
    Faction's do (GWO #827, 2026).
16. **Orbital Launcher - Rush** and **Orbital Launcher - Rush - Commander**. Not carried
    any more: the base game has this fix from PA 124753
    ([`sources.md`](sources.md#titans-ai)). Each of the three groups counts
    `Fabber - Orbital`, because an orbital fabber cannot build the launcher. Why: GWO
    #845 (2026).
17. **Land Transfer To Planet - Alone** and **Land Transfer To Planet**
    (`platoon_land_builds.json`). This mod adds `OtherPlanetCanReceiveLandUnitAssistance`
    after base's `OtherPlanetNeedsLandUnitAssistance`. Base tests only that another planet
    asks for land units and that this planet has a teleporter. The task needs a finished
    teleporter on both planets: without one there, the platoon takes the units, gives them
    back on its first step, and logs nothing, and a unit that cannot teleport is lost from
    the unit pool (PA dev team, 2026-12-24, from the code). The added test is true only
    when a planet that asks has a finished teleporter. Base's test stays, because it also
    compares the planets' priority: it is false when this planet asks with an equal or
    higher one, and then the task finds no planet to go to. One gap stays, which no build
    data can close: the task goes to the planet with the highest priority, even when that
    planet has no teleporter and another one that asks has (PA issue #2402). The base game
    has both tests in PA 124763, a labs build (PA issue #2401). Why: "TITANS AIs send land
    units to another planet only once a planet that needs them has a teleporter" (#54,
    2026).
18. **Advanced Metal Extractor - cdr Desire** (`commander_economy_builds.json`). This mod
    adds `BaseThreatened` `false` as the first test of both groups. By the PA developers'
    reading of the code (2026-12-27, build 124758, the same on `main`), a Commander drops
    its build to fight once the enemy threat around its base reaches 400, and to go back to
    its base at a threat of 6250 or at low health. The AI then forgets the structure (PA
    bugs 1782 and 1500). The fabbers that help stop too, nobody finishes it, and it decays
    and explodes. The entry then often passes again. Neither check reads the base's status,
    so the added test stops a start while the base is under threat, but not a drop after the
    start. It reads only `AntiSurface` threat, so aircraft with no weapon against the ground
    can cause a drop that it does not see: the 400 counts every type. The fault is less
    frequent, not gone: in eight skirmishes with the test, Commanders left 44 part-built and
    finished 77, against 40 and 37 in four without it. `BaseThreat` tests for `Land` and
    `Air` below 200 beside it gave no gain in four more (23 left, 44 finished), so they are
    not in the file. While its base is under threat a Commander
    builds no Advanced Metal Extractor, so an army under attack can have fewer. The two
    added tests are the only change in the file. Delete it when the base game's Commanders
    finish what they start. Why: GWO #947 (2026).
19. **Orbital Titan Attack** (`platoon_orbital_builds.json`). This mod removes the group for
    an enemy with units in orbit, so that only item 14's group is left. Base has both. The
    removed group never led to an attack: the platoon formed, attacked nothing, broke up,
    and formed again at once. It takes up to 15 orbital fighters as an escort, and its
    priority is above that of `Orbital Fighter Attack Platoon`, so for as long as an enemy
    was in orbit those fighters did not attack it either. In headless games on PA 124763
    with a Helios, 6 Avengers, and 3 enemy Arkyds, the Arkyds all survived 150 s with the
    group and were all destroyed by 60 s without it (3 of 3 each). A Helios with no escort
    did not attack units in orbit with the group either, so nothing is lost. Bug Faction
    1.41 has the group too. Why: PA issue #2721 (2027).
20. **The five Land_Raid and seven Land_Attack templates, and Bot_Scout**
    (`platoon_templates.json`), and the land raids, land attacks, land transfers, and bot
    scout build that form them (`platoon_land_builds.json`). The fighter rows (`Fast` and
    `General`), the row of `Bot_Scout`, and the 13 pool counts end in `- RadarJammer`. The
    `Defense` row of the attack templates takes `RadarJammer` beside `Scout` and `Radar`. Two
    mobile units have that type, and neither has a weapon that the AI can attack with: the
    base game's Nyx, a tank that also has `Radar`, and the Exiles Cape, a bot that does not.
    Base takes the Cape as a fighter in the raids and as a scout, and takes both units as
    fighters in the attacks and transfers. It counts them in the same way, so five Nyxes and
    no fighter are enough for a transfer. With this change no land raid or bot scout takes a
    jammer. An attack or a transfer takes one only in its `Defense` row, with the scouts, and
    only once it has enough fighters. Two entries still take one: `Land_Attack_Tutorial`
    takes both as fighters (item 12 keeps that template as it is), and the TITANS
    `Wheeled_Scout`, in a file that this mod does not copy, takes the Nyx when the AI has no
    air factory (#69).

    Tested 2027-01-01 on PA 124763 without a client, this mod's files with and without the
    item:
    - Five Nyxes alone crossed to the other planet without it (2 of 2 games) and stayed with
      it (3 of 3). Four Ants and a Nyx crossed as five without it (2 of 2) and waited for a
      fifth Ant with it (3 of 3).
    - Attacks are not stronger. 20 Ants and a Nyx against three turrets, in the 23 of 24
      random layouts where the AI attacked, destroyed 78 buildings without it and 76 with it,
      and lost 455 and 476 units.
    - The cost is that a jammer waits at the base for a platoon with fighters. In five full
      games for each, the Nyxes spent 8% of their time in the unit pool without it and 28%
      with it. The same test on the base game's files, eight games each, gave 12% without
      it, 29% with it, and 10% with a narrower version that changes only the raids and the
      transfers' counts. The narrower one leaves jammers as fighters in the attacks. This mod
      has the wider one (user ruling, 2027-01-01).

    [`sources.md`](sources.md#exiles) has the results for the Cape. Why: #67 (2027).
