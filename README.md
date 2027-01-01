# AI Bugfixes and Enhancements

The base game AI implementation for Planetary Annihilation: TITANS features a number of flaws, primarily due to the AI failing to keep up with an evolving unit roster over the course of the game's lifespan. This mod aims to fix those issues.

Please note that there are many ways to resolve the issues handled by this mod; while its purpose is bugfixing, the solutions chosen are in accordance with my interpretation of how best to resolve them, without straying away from the AI's current implementation.

## Installation

You should download and install this mod via the Planetary Annihilation: TITANS in-game [Community Mods](https://steamcommunity.com/sharedfiles/filedetails/?id=1417396826).

## What It Does

### Every AI

- No longer keeps its army at home for the rest of the game after it sees a deployed Exiles Ambush Turret. A deployed turret now produces 1 energy a second.

### TITANS AI

- Builds anti-air bots and vehicles for another planet, and anti-air bots from the Unit Cannon, only when an enemy has aircraft.
- Correctly forms its land attack and Boom raid platoons.
- Sends Booms and Locusts through teleporters when it reinforces another planet.
- Sends land units to another planet only once a planet that needs them has a teleporter.
- Attacks with Hornets and Wyrms.
- Attacks with orbital titans when the enemy has no orbital units.
- Attacks enemy orbital units with its Avengers while it also has an orbital titan.
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher.
- Correctly counts targets for its Pelters.
- No longer uses the Nyx, an unarmed radar jammer, as a fighter in its land attacks and transfers to other planets. It goes along as an escort, so it can wait longer at the base.
- Commanders less often start an Advanced Metal Extractor that they then leave to explode.

### Exiles AI

- Builds anti-air for another planet only when an enemy has aircraft.
- Gives each Lamya its own platoon.
- No longer uses the Cape, an unarmed radar jammer, as a fighter or a scout. It goes along with land attacks as an escort, so it can wait longer at the base.
- A loaded Exiles missile facility no longer freezes the game.
- Builds Lice, Meerkats, Cyclops, and Gremlins where its land units cannot reach the enemy.
- Every AI puts the Lice and the Meerkat in its amphibious platoons.
- Builds Cubs and Rhinos only where they can reach the enemy by land.
- Builds Shahs against orbital units even when it can afford its other advanced tanks.
- Correctly counts its Boom bots.
- Builds the Hover Fabricator and the Advanced Hover Fabricator in place of the vehicle fabricators that players cannot build.
- Leaves orbital fabbers out of the fabbers it counts before it rushes an Orbital Launcher.
- Upgrades its Metal Extractors to Tweaked and then Improved Metal Extractors, as a player's Metal Extractors do. An upgrade waits until the army can see an enemy unit on the same planet.
- A game no longer stops when an Exiles Metal Extractor upgrades on water while an enemy structure stands on the same spot.

## Compatibility

- Where Penchant AI ships the same AI file, Penchant AI's copy is used, so some of these fixes do not apply while it is enabled.
- The Exiles fixes, and the Ambush Turret fix, are copies of those mods' files with the fixes applied. The Shah's priority is a separate entry, so Penchant AI's copy of the Exiles land build file does not replace it. They do nothing without their faction.
- Galactic War loads this mod only with GW Server Mods. With it, Galactic War uses this mod's files as a skirmish does, for GW-AI-Overhaul's Bug Faction and Exiles armies too. GW-AI-Overhaul's Penchant AI armies use its own copies of some faction build files, as a skirmish uses Penchant AI's copies.

## Licence

This mod's own work is licensed under [CC BY 4.0](LICENSE). The Bug Faction and Exiles files it carries keep their own licences. The Exiles licence does not allow commercial use without the copyright holder's prior written permission. [Third-party notices](THIRD-PARTY-NOTICES.md) lists those files, with their changes, copyright notices, and licence texts.
