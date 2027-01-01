# CHANGELOG

## Unreleased

- Requires Mod Changelogs, which Community Mods installs with this mod

### TITANS AI

- Commanders wait until their base is safe before they start an Advanced Metal Extractor, so they less often leave one part-built to explode
- Avengers attack enemy orbital units while the AI also has an orbital titan
- No longer uses the Nyx, an unarmed radar jammer, as a fighter in its land attacks and transfers to other planets. It goes along as an escort, so it can wait longer at the base

### Exiles AI

- No longer uses the Cape, an unarmed radar jammer, as a fighter or a scout. It goes along with land attacks as an escort, so it can wait longer at the base

## v3.1.4 - 2026-12-24

### TITANS AI

- Sends land units to another planet only once a planet that needs them has a teleporter
- With Exiles enabled, every AI uses the base game's land platoon builds, with this mod's fix

## v3.1.3 - 2026-12-22

### TITANS AI

- PA 124753 has the Orbital Launcher rush fix itself, so this mod no longer carries it

### Exiles AI

- Updated for Exiles 0.8.6

## v3.1.2 - 2026-12-22

### Bug Faction AI

- Bug Faction 1.41 has these fixes itself, so this mod no longer carries them

## v3.1.1 - 2026-12-17

### Exiles AI

- A game no longer stops when an Exiles Metal Extractor upgrades on water while an enemy structure stands on the same spot

## v3.1.0 - 2026-12-13

### Bug Faction AI

- No longer treats the researched Needler as artillery
- No longer keeps its Grunts, Warrior Grunts, and Crushers at base when it has few lighter land units to send with them

### Exiles AI

- Upgrades its Metal Extractors to Tweaked and then Improved Metal Extractors

## v3.0.0 - 2026-12-11

### Every AI

- No longer keeps its army at home for the rest of the game after it sees a deployed Exiles Ambush Turret. A deployed turret now produces 1 energy a second

### TITANS AI

- Builds anti-air bots and vehicles for another planet, and anti-air bots from the Unit Cannon, only when an enemy has aircraft
- Correctly forms its land attack and Boom raid platoons
- Sends Booms and Locusts through teleporters when it reinforces another planet
- Attacks with Hornets and Wyrms
- Attacks with orbital titans when the enemy has no orbital units
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher
- Correctly counts targets for its Pelters
- Leaves orbital fabbers out of the fabbers it counts before it rushes an Orbital Launcher
- Penchant AI's personalities keep working with this mod enabled

### Bug Faction AI

- Builds orbital units only after their research has finished
- Researches the Stealth Ripper
- Builds anti-nuke missiles beside a full nuke silo
- Correctly counts its orbital fighters and lasers
- Builds Zappers and Tempests for another planet only when an enemy has aircraft
- Correctly forms its scout platoons
- A loaded Bugs nuke silo no longer freezes the game
- Builds Belchers where its land units cannot reach the enemy
- Correctly counts its artillery when it builds Lilu Nests
- Leaves orbital fabbers out of the fabbers it counts before it rushes a Spire

### Exiles AI

- Builds anti-nuke missiles beside a full missile facility
- Builds anti-air for another planet only when an enemy has aircraft
- Gives each Lamya its own platoon
- A loaded Exiles missile facility no longer freezes the game
- Builds Lice, Meerkats, Cyclops, and Gremlins where its land units cannot reach the enemy
- Every AI puts the Lice and the Meerkat in its amphibious platoons
- Builds Cubs and Rhinos only where they can reach the enemy by land
- Stops building Shahs once they make up a tenth of its combat tanks and bots, unless orbital units threaten its base, and sends Shahs with land attacks only as anti-orbital escorts
- Builds Shahs against orbital units even when it can afford its other advanced tanks
- Correctly counts its Boom bots
- Builds the Hover Fabricator and the Advanced Hover Fabricator in place of the vehicle fabricators that players cannot build
- Leaves orbital fabbers out of the fabbers it counts before it rushes an Orbital Launcher

## v2.14.0 -2023-09-02

- Build land titans
- Add minimum threat levels required before Titans are built

## v2.13.0 - 2023-06-19

- Updated for PA 116982

## v2.12.0 - 2022-09-19

- Updated builds in accordance with changes in PA 116242

## v2.11.1 - 2022-08-08

- Fix icon

## v2.11.0 - 2022-07-22

- Support amphibious platoons
- Random personality selection properly handles Penchant AI faction specific personalities
- Random personality selection excludes Queller AI from Bugs slots

## v2.10.0 - 2022-01-30

- Add option to have AI difficulty chosen at random

## v2.9.0 - 2022-01-14

- Disabled land titan builds due to it causing army pathing issues

## v2.8.3 - 2021-08-06

- Ensures Stinger Anti-Air Bots are always built by the Unit Cannon

## v2.8.2 - 2021-07-28

- Update Normal+ for changes to Normal - with thanks to quildtide

## v2.8.1 - 2021-07-13

- Require a naval threat before building torpedo launchers to avoid some occurrences of CanDeployNavalFromBase being unreliable

## v2.8.0 - 2021-07-10

- Remove Reckoner metadata as this is now in the replay feed
- Builds the Stinger Anti-Air Bot

## v2.7.0 - 2021-06-13

- Builds the Icarus Solar Drone

## v2.6.0 - 2021-05-30

- Don't build land and air Titans unless the enemy presence is one they can attack
- No longer checks the energy requirement for the Helios as it won't use the teleporter

## v2.5.0 - 2021-05-11

- Add metadata to allow Reckoner to differentiate vanilla and bugfix AIs

## v2.4.1 - 2021-04-28

- Correctly assign Normal+ difficulty in a new lobby if it was the last difficulty used

## v2.4.0 - 2021-04-27

- Added Normal+ difficulty between Normal and Hard

## v2.3.1 - 2021-01-19

- Fixed incompatibility with Legion

## v2.3.0 - 2021-01-15

- Commander builds Orbital Launcher
- Commander builds Umbrella

## v2.2.0 - 2020-10-29

- Avoid trying to form invalid squads
- Improved compatibility with Second Wave

## v2.1.0 - 2020-10-09

- Land Titan builds require some space around them
- Ensure artillery and tactical land units include each other in their ratio checks
- Scout with Stryker Attack Vehicles

## v2.0.0 - 2020-06-25

- Remove dependency on AI Mod Compatibility Framework

## v1.4.0 - 2020-05-29

- Builds the Stryker Attack Vehicle
- Builds the Piranha Gunboat
- Ensures Spark Tesla Bots are always built by the Unit Cannon
- Ensures Locust Nano Swarms are always built by the Unit Cannon
- Further adjusts how specialist unit ratios are measured to avoid units sitting in the base without a platoon

## v1.3.0 - 2020-04-25

- Enable building of Basic Metal Extractors by Orbital Fabricators
- Enable building of Basic and Advanced Torpedo Launcher
- Removed unnecessary file shadowing

## v1.2.1 - 2020-01-26

- Ensure land combat fabber build checks match the ratio check in the platoon template

## v1.2 - 2020-01-19

- Reversal of island approach, now tries to avoid putting land factories on islands

## v1.1 - 2020-01-18

- Prevents orbital scouts from getting stuck on gas giants

## v1.0.2 - 2020-01-18

- Improve compatibility with Legion Expansion

## v1.0.1 - 2020-01-18

- Fix a spacing error

## v1.0 - 2020-01-18

- Prevents hover units getting stuck on islands with land armies or in ponds with naval fleets
- Ensures Bluehawk Mobile Tactical Missiles are handled as a long-range unit
- Recognises that the Advanced Naval Factory can be effective even without a naval route
- Recognises that the Basic Vehicle Factory can be effective even without a land route
- Builds the Phoenix Advanced Fighter
- Builds the Horsefly Advanced Strafer
- Prevents the inclusion of factories in mobile unit ratio checks
- Removes unnecessary economy checks from Titan builds
- Builds the Atlas Titan
- Builds the Ares Titan
- Uncaps the Drifter Hover Tank build ratio when there is no land route
- Prevents the creation of naval fleets consisting of only Barnacle Naval Barges
