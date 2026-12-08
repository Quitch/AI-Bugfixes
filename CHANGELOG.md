# CHANGELOG

## Unreleased

### TITANS AI

- Builds anti-air bots and vehicles for another planet only when an enemy has aircraft
- Builds anti-air bots from the Unit Cannon only when an enemy has aircraft
- Keeps anti-nuke launchers out of land attack platoons
- Keeps faction units that cannot move, such as Exiles' dead Tins and Bug Faction's Boomer mine unlock, out of Boom raid platoons
- Sends Booms and Locusts through teleporters when it reinforces another planet
- Attacks with Hornets and Wyrms
- Attacks with orbital titans, such as the Helios and Legion's Tyr, when the enemy has no orbital units
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher
- No longer builds Pelters because of enemy structures in orbit
- Penchant AI's copies of the AI files both mods change take precedence, so its personalities keep working

### Bug Faction AI

- Builds orbital units only after their research has finished
- Researches the Stealth Ripper
- Builds anti-nuke missiles beside a full nuke silo
- Counts only mobile units in its orbital fighter and laser caps
- Builds Zappers and Tempests for another planet only when an enemy has aircraft
- Uses only Bugs units in its scout platoons
- The Scourge Toxin Impactor deals 1 direct damage, so a game with a loaded Bugs nuke silo can no longer freeze
- Builds Belchers where its land units cannot reach the enemy

### Exiles AI

- Builds anti-nuke missiles beside a full missile facility
- Builds anti-air for another planet only when an enemy has aircraft
- Gives each Lamya its own platoon
- The NI-1 Taser and NI-2 Chokehold missiles deal 1 direct damage, so a game with a loaded Exiles missile facility can no longer freeze
- Builds Lice, Meerkats, Cyclops, and Gremlins where its land units cannot reach the enemy
- The Lice and the Meerkat are amphibious units, so every AI puts them in its amphibious platoons
- Builds Cubs and Rhinos only where they can reach the enemy by land
- Stops building Shahs once they make up a tenth of its combat tanks and bots, unless orbital units threaten its base, and sends Shahs with land attacks only as anti-orbital escorts
- Builds Shahs against orbital units even when it can afford its other advanced tanks
- Stops counting its dead Tins as Boom bots
- No longer keeps its army at home for the rest of the game after it sees a deployed Ambush Turret, and neither does any other AI that faces Exiles. After a fight, the turret now stays deployed until an enemy has been within 130 of it for 45 seconds
- Builds the Hover Fabricator and the Advanced Hover Fabricator in place of the old vehicle fabricators that players cannot build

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
