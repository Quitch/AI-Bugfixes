# Where the carried fixes come from

Every file under `pa/` is a whole copy of a base-game file with fixes applied. A
copy replaces its source whole, so it also hides every later change to that
source. When a source ships a fix, delete the copy, or rebuild it from the new
source if other fixes in it are still unshipped.

Last checked: 2026-12-06, against PA 124731 (the public branch).

## Load order

`modinfo.json` has `priority` 95. Of two server mods that ship one path, the one
with the lower priority wins. So:

- **Penchant AI** (`com.pa.quitch.qaipersonalities`, priority 90 from the release
  after 3.6.5) wins. Its gated copies of 9 of the TITANS files replace
  these, so while Penchant AI is enabled those files have only the fixes that its
  copies carry.
  Penchant AI 3.6.5 has priority 100: do not release this mod before a Penchant AI
  release with priority 90, or these copies strip Penchant AI's gates.
- **Exiles** (99), **Bug Faction** (100) and **Legion** (100) lose. Exiles' own copy
  of `pa/ai/platoon_templates/platoon_templates.json` is replaced by this mod's.
  That drops its `Offense`-only land raid, land attack, and bot scout rows, and the
  `- Custom6` on `UnitCannon` that kept the Lamya out, as Exiles' PR #36 does by
  deleting that copy.

## TITANS AI

Source: Quitch/GW-AI-Overhaul `develop` at `ce7069ce4`. The 11 files are byte copies
of GWO's `pa/ai/` files, with one exception below. GWO's `docs/shadowing.md`,
"What GWO changes in the `pa/ai/` files, and why", explains each item and lists the
45 differing entries; `npm run diff:titans-ai` in GWO prints them against the
install. Delete a file here when the base game ships every item in it.

| File                                                         | GWO items                  |
| ------------------------------------------------------------ | -------------------------- |
| `fabber_builds/fabber_defense_builds.json`                   | 1, 11                      |
| `factory_builds/factory_air_builds.json`                     | 2                          |
| `factory_builds/factory_air_builds_additional.json`          | 2                          |
| `factory_builds/factory_land_builds.json`                    | 3                          |
| `factory_builds/factory_land_builds_additional.json`         | 3, 5                       |
| `factory_builds/factory_land_builds_x1.json`                 | 3                          |
| `factory_builds/factory_misc_builds.json`                    | 10                         |
| `factory_builds/factory_uc_builds_x1.json`                   | 4                          |
| `platoon_builds/platoon_air_builds.json`                     | 9                          |
| `platoon_templates/platoon_templates.json`                   | 6, 7, 8, and the exception |
| `platoon_templates/tutorial/platoon_tutorial_templates.json` | 12                         |

Items 1 and 2 apply only to an AI with the `GalacticWar` personality tag. They are
kept so the files stay the same as GWO's.

**The exception:** the five `Boom_Raid_*` templates take `Bot & Mobile & SelfDestruct`
here, where GWO and the base game take `Bot & SelfDestruct`. This mod's templates
replace Exiles' copy, which kept Exiles' `tin_ded` (immobile, `Bot & SelfDestruct`)
out of Boom raids with `Mobile`. Bug Faction's `bug_boomer_mine_unlock` also matches
the base rows. No base-game unit changes.
