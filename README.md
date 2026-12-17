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
- Attacks with Hornets and Wyrms.
- Attacks with orbital titans when the enemy has no orbital units.
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher.
- Correctly counts targets for its Pelters.
- Leaves orbital fabbers out of the fabbers it counts before it rushes an Orbital Launcher.

### Bug Faction AI

- Builds orbital units only after their research has finished.
- Researches the Stealth Ripper.
- Builds anti-nuke missiles beside a full nuke silo.
- Correctly counts its orbital fighters and lasers.
- Builds Zappers and Tempests for another planet only when an enemy has aircraft.
- Correctly forms its scout platoons.
- A loaded Bugs nuke silo no longer freezes the game.
- Builds Belchers where its land units cannot reach the enemy.
- Correctly counts its artillery when it builds Lilu Nests.
- Leaves orbital fabbers out of the fabbers it counts before it rushes a Spire.
- No longer treats the researched Needler as artillery: it fights in the main body of its land attacks and amphibious raids, and it no longer counts as artillery when the AI decides whether to build Bombardiers, Bug Snipers, and Hydras.
- No longer keeps its Grunts, Warrior Grunts, and Crushers at base when it has few lighter land units to send with them.

### Exiles AI

- Builds anti-nuke missiles beside a full missile facility.
- Builds anti-air for another planet only when an enemy has aircraft.
- Gives each Lamya its own platoon.
- A loaded Exiles missile facility no longer freezes the game.
- Builds Lice, Meerkats, Cyclops, and Gremlins where its land units cannot reach the enemy.
- Every AI puts the Lice and the Meerkat in its amphibious platoons.
- Builds Cubs and Rhinos only where they can reach the enemy by land.
- Stops building Shahs once they make up a tenth of its combat tanks and bots, unless orbital units threaten its base, and sends Shahs with land attacks only as anti-orbital escorts.
- Builds Shahs against orbital units even when it can afford its other advanced tanks.
- Correctly counts its Boom bots.
- Builds the Hover Fabricator and the Advanced Hover Fabricator in place of the vehicle fabricators that players cannot build.
- Leaves orbital fabbers out of the fabbers it counts before it rushes an Orbital Launcher.
- Upgrades its Metal Extractors to Tweaked and then Improved Metal Extractors, as a player's Metal Extractors do. An upgrade waits until the army can see an enemy unit on the same planet.
- A game no longer stops when an Exiles Metal Extractor upgrades on water while an enemy structure stands on the same spot.

## Compatibility

- Where Penchant AI ships the same AI file, Penchant AI's copy is used, so some of these fixes do not apply while it is enabled.
- The Bug Faction and Exiles fixes, and the Ambush Turret fix, are copies of those mods' files with the fixes applied. The Shah's priority is a separate entry, so Penchant AI's copy of the Exiles land build file does not replace it. They do nothing without their faction.
- Galactic War loads this mod only with GW Server Mods. With it, Galactic War uses this mod's files as a skirmish does, for GW-AI-Overhaul's Bug Faction and Exiles armies too. GW-AI-Overhaul's Penchant AI armies use its own copies of some faction build files, as a skirmish uses Penchant AI's copies.

## Licence

This mod's own work is licensed under [CC BY 4.0](LICENSE). The Bug Faction and Exiles files it carries keep their own licences. The Exiles licence does not allow commercial use without the copyright holder's prior written permission. [Third-party notices](THIRD-PARTY-NOTICES.md) lists those files, with their changes, copyright notices, and licence texts.
