# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

AI Bugfixes and Enhancements is a server mod for Planetary Annihilation: TITANS that
fixes the TITANS, Bug Faction, and Exiles AI. The mod itself is data only: every file
under `pa/` but one is a whole copy of a base-game or faction file with fixes applied,
and shadows that file at the same path. The one exception adds entries instead (see
[Where each file comes from](#where-each-file-comes-from)). The only code is the Node release tooling in
`scripts/` and its tests in `test/`. There is no build step and no CI workflow
(`.github/` holds only Dependabot).

The base game install (a `media` folder under Steam's `.../Planetary Annihilation
Titans/`) is not part of this repo. If it is set up as an additional workspace root,
its own `CLAUDE.md` identifies it. Treat it as read-only reference. The stock copy of a
`pa/ai/…` file here may be stored in the install's `pa_ex1/ai/` or `pa/ai/` (the `_x1`,
`_additional`, and tutorial files are only in `pa_ex1/`), so check both.

## Where each file comes from

[`docs/sources.md`](docs/sources.md) is the record of every file under `pa/`: its
source, the source version or commit, the fixes it carries, and the upstream PR heads.
Read it before touching `pa/`, and change it with any change there. Bug Faction's MIT
License and Exiles' licence require a notice in each copy: `THIRD-PARTY-NOTICES.md`,
which ships, lists every file that holds Bug Faction or Exiles content, with its
changes, its source's copyright line, and its licence text. Change it with any change to
those files, or to a source's version or licence. The files fall into three groups:

- **TITANS AI**: 13 files under `pa/ai/` outside the faction folders, listed in
  `docs/sources.md`. They are byte copies of GW-AI-Overhaul's `pa/ai/` files at the
  commit named there; GWO's `docs/shadowing.md` explains each numbered fix. Keep them
  byte copies. The Boom raid fix, which started here, went into GWO (#809) rather than
  making this copy differ. With GWO checked out beside this repo, check one with:
  `git -C ../../client_mods/GW-AI-Overhaul show <commit>:pa/ai/<file> | cmp - pa/ai/<file>`
- **Bug Faction**: `bugs/` folders, `pa/ai/platoon_templates/bugs.json`,
  `pa/ai/platoon_builds/platoon_orbital_builds.json`, `pa/units/structure/bug_nuke/`,
  and the Fast Needler (`pa/units/land/bug_needler/bug_needler_fast.json`). Each is the
  released faction file with its open upstream PRs merged in. Bug Faction ships
  `platoon_orbital_builds.json` at the stock path, so this copy runs every faction's
  orbital platoons in every game, with or without Bug Faction, and it needs the
  `Bugs_Orbital_*` templates in this mod's `bugs.json`. Do not swap it for GWO's copy,
  which has the same entries with the base `Orbital_*` template names: Penchant AI's
  `platoon_templates.json` beats this mod's, and its `Orbital_*` templates lack
  `Mobile`.
- **Exiles**: `exiles/` folders, `pa/ai/unit_maps/exiles.json`,
  `pa/units/land/missile_facility/`, the Lice,
  Meerkat, Shah, and dead Tin specs (`pa/units/land/lice/`, `pa/units/land/meerkat/`,
  `pa/units/land/shah/`, `pa/units/land/tin/dead/tin_ded.json`), the deployed
  Ambush Turret (`pa/units/land/ambush_twr/ambush_twr.json`), and the basic and
  Tweaked Metal Extractors (`pa/units/land/t_metal_extractor_0/`,
  `pa/units/land/t_metal_extractor_01/`), built the same way.
  Except `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json`, which is not a
  copy: no other mod ships that path, so it adds its entries beside the faction's. It
  holds Exiles #38's Shah entry at priority 199, under its own name, while this mod's
  copy of `factory_land_builds.json` keeps the release's priority-97 entry. Penchant AI's
  copy of that file replaces this mod's, so a fix made there does not apply while
  Penchant AI is enabled; the separate file does (user ruling, 2026-12-08). This works
  only for a fix that adds an entry or raises a priority: a condition added to an
  entry in the shared file still has no effect under Penchant AI.

A copy replaces its source whole, so it also hides every later change to that source.
When a source ships the fixes, the copy is deleted or rebuilt from the new release:
follow "Checking a source again" in `docs/sources.md`.

Scope: a carried fix cannot depend on deleting another mod's file, and it changes no
`unit_types` unless the user has ruled that change in. Four changes are so ruled, three
of them Exiles'. `Amphibious` on the Lice and Meerkat: without it they join no
amphibious platoon, and the alternative is a row for those two units in every amphibious
template. `OrbitalDefense` on the Shah: without it no selector can tell the Shah from
the Exiles advanced tanks. No `SelfDestruct` on the dead Tin (`tin_ded`): with it, every
`Bot & SelfDestruct` selector that lacks `Mobile`, such as the base game's Boom raid
pool tests, counts the immobile unit as a Boom bot. No `Artillery` on Bug Faction's Fast
Needler (user ruling, 2026-12-13): it has the Needler's direct-fire weapon, and the type
put it in the artillery squads and the artillery caps that the Bombardier, Bug Sniper,
and Hydra are built against. The ammo files are not AI files: they give zero-damage
missiles 1 direct damage, because a loaded zero-damage missile can freeze the game. The
deployed Ambush Turret's unit file is not an AI file either, and it changes the turret
for players too: the copy adds `production` of 1 energy. It is carried by user ruling
(2026-12-08): the turret's recover tool has a range of 5000, the AI gives a deployed
turret that threat reach, and one sighting holds every AI that faces Exiles at home. The
AI does not read the weapon ranges of a unit that produces a resource, a Commander
excepted, so the turret's reach becomes 5 and its recover tool stays as Exiles ships it.
Do not carry a shorter recover range in its place: at 130 the turret hid again only
while an enemy was 80 to 130 from it (user ruling, 2026-12-11). If Exiles closes #47
without merging it, keep carrying its `production` lines, on the file of the Exiles
release of the day, unless Exiles shipped a different fix or workaround instead (user
ruling, 2026-12-09, given for #42, which #47 replaces). The unit, weapon, and ammo files
of the basic and Tweaked Metal Extractors are not AI files either, and they change the
units for players too: the copies let the upgrade weapon fire without an order, so an AI
army's Metal Extractors upgrade as a player's do. They are carried by user ruling
(2026-12-12). Do not remove the ammo's `collision_check` `"ground"`, do not lower its `max_velocity` from 100, and do not swap it for
bomb ammo: `docs/sources.md`, "Exiles", says what each does.

## Load order

`modinfo.json` has `priority` 95. Which mod wins a shared path, and what Penchant AI's
copies take away from this mod, is in "Load order" in `docs/sources.md`. The rule that
matters for releasing: **do not release a copy here before Penchant AI has released its
gated copy of the same path**, or Penchant AI personalities run this copy ungated.
Penchant AI 3.7.0 has priority 90 and every gated copy but
`bugs/platoon_land_builds.json` (Bug Faction #105), which is not released yet.

## Editing and formatting

On `develop`, `pa/**` is in `.prettierignore` so copies keep their source's formatting
and a re-sync diffs cleanly. The TITANS files are minified onto one line with no
trailing newline, as GWO's and the base game's are. The faction files are
pretty-printed as their sources are. Edit them as text; never reformat them or
round-trip them through a JSON serialiser. (On `master` every `pa/**/*.json` is
minified: see [Release flow](#release-flow).)

## Commands

```sh
npm run verify          # format:check, then test: the check to run before a PR
npm run format:write    # Prettier on everything except pa/**
npm test                # node --test
node --test --test-name-pattern="minifyJson"   # one suite or test by name
```

Prettier does not parse `pa/**`, but `npm test` does: the `minifyJson` suite parses
every file under `pa/`, so it fails on malformed JSON. Run it after every edit there,
because a malformed AI file crashes the PA server without naming the file.

Behaviour is verified by loading PA with the mod enabled and playing a skirmish against
the AI. Galactic War loads this mod only through GW Server Mods, and only as a zip.
There its copies win over GW-AI-Overhaul's own copies of the same paths, and the faction
copies reach GW-AI-Overhaul's Bug Faction and Exiles armies, so rows tagged `GalacticWar`
can apply (`docs/sources.md`, "Galactic War").

## Changelog and README

Adding or dropping a fix changes three places together: `docs/sources.md`, the README's
"What It Does" list, and `CHANGELOG.md` under `## Unreleased`. Both lists group fixes by
Every AI, TITANS, Bug Faction, and Exiles, and say what the AI now does, not which file
changed. Every AI holds a fix that reaches each AI whatever faction it plays, such as
the Ambush Turret's threat reach. A change to a faction's units that helps only an AI
playing that faction stays under the faction.

## Release flow

Work happens on `develop`, the default branch. `master` carries releases, tagged
`vX.Y.Z`. Community Mods publishes `master` after its daily check finds `modinfo.json`
changed, so pushing `master` is the step that ships. `master` is `develop`'s tree with
these differences, and no others:

- `pa/**/*.json` is minified. Only the whitespace between tokens is removed, so number
  literals (`1.0`), key order, and duplicate keys stay as written. The TITANS files are
  minified already, so only the faction files change.
- `modinfo.json` has the identifier `com.pa.quitch.AIBugfixEnhancement` and the display
  name `AI Bugfixes and Enhancements`. `develop`'s `-dev` identifier and `DEV` name let
  a dev build install alongside the released one. Do not "fix" that difference.

The `icon` URL points at `develop` on both branches, so `images/icon.png` must stay
there. `.gitattributes` export-ignores `docs/`, `images/`, `scripts/`, `test/`, and the
tooling, so the release archive holds only `modinfo.json`, `pa/`, `README.md`,
`CHANGELOG.md`, `LICENSE`, and `THIRD-PARTY-NOTICES.md`. Add any new dev-only file to
that list.

`npm run release:master` (`scripts/release-master.js`) builds every `master` commit
from `develop`. Never merge between the two branches by hand: merging `develop` into
`master` conflicts on every faction file `develop` changed, and merging `master` into
`develop` brings the minified data and the release identity with it. This checkout is
the live `-dev` mod folder, so never check `master` out here.

To release:

1. Check the gate in [Load order](#load-order): the Penchant AI release it names must
   be out before `master` is pushed.
2. On `develop`, a "Prep for release" commit bumps `version`, `date`, and usually
   `build` (the PA build tested against) in `modinfo.json`, and retitles
   `## Unreleased` as `## vX.Y.Z - YYYY-MM-DD`. Push it.
3. Run `npm run release:master`. It reads `develop` and `master` from git, not the
   working tree. It stops unless local `develop` is `origin/develop`, local `master`
   (if any) is `origin/master`, the CHANGELOG heading matches `modinfo.json`'s version
   and date, the version is higher than `master`'s, and the tag is unused. It also
   stops if `master` has commits since its last tag whose patch `develop` lacks:
   cherry-pick each to `develop`, or once its change is there another way, name it with
   `npm run release:master -- --drop-master-commits=<sha>[,<sha>]`. It then commits the
   new tree with `origin/master` and `develop` as parents, runs Prettier and
   `node --test` on it in a temporary worktree, and moves local `master`. It pushes
   nothing.
4. Run `git push origin master`: this ships the release to players at the next daily
   check. Then run the `gh release create` command it prints (notes from the CHANGELOG
   section, with an Announcements discussion). The tag is for GitHub's records only.

The repo has immutable releases: once a tag has been released, its name can never be
used again, even after the release is deleted. Push `master` before creating the
release, and fix a bad release with a new version.
