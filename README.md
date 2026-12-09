# AI Bugfixes and Enhancements

The base game AI implementation for Planetary Annihilation: TITANS features a number of flaws, primarily due to the AI failing to keep up with an evolving unit roster over the course of the game's lifespan. This mod aims to fix those issues.

Please note that there are many ways to resolve the issues handled by this mod; while its purpose is bugfixing, the solutions chosen are in accordance with my interpretation of how best to resolve them, without straying away from the AI's current implementation.

## Installation

You should download and install this mod via the Planetary Annihilation: TITANS in-game [Community Mods](https://steamcommunity.com/sharedfiles/filedetails/?id=1417396826).

## What It Does

### Every AI

- No longer keeps its army at home for the rest of the game after it sees a deployed Exiles Ambush Turret. Every AI that faces Exiles gets this fix, Queller included. It changes the turret for players too: after a fight, the turret stays deployed until an enemy has been within 130 of it for 45 seconds.

### TITANS AI

- Builds anti-air bots and vehicles for another planet only when an enemy has aircraft.
- Builds anti-air bots from the Unit Cannon only when an enemy has aircraft.
- Keeps anti-nuke launchers, which cannot move, out of land attack platoons.
- Keeps faction units that cannot move, such as Exiles' dead Tins and Bug Faction's Boomer mine unlock, out of Boom raid platoons.
- Sends Booms and Locusts through teleporters when it reinforces another planet.
- Attacks with Hornets and Wyrms.
- Attacks with orbital titans, such as the Helios and Legion's Tyr, when the enemy has no orbital units.
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher.
- No longer builds Pelters because of enemy structures in orbit, which artillery cannot hit.

### Bug Faction AI

- Builds orbital units only after their research has finished.
- Researches the Stealth Ripper.
- Builds anti-nuke missiles beside a full nuke silo.
- Counts only mobile units in its orbital fighter and laser caps.
- Builds Zappers and Tempests for another planet only when an enemy has aircraft.
- Uses only Bugs units in its scout platoons.
- Gives the Scourge Toxin Impactor 1 direct damage, so a game with a loaded Bugs nuke silo cannot freeze.
- Builds Belchers where its land units cannot reach the enemy, because the Belcher can cross water.

### Exiles AI

- Builds anti-nuke missiles beside a full missile facility.
- Builds anti-air for another planet only when an enemy has aircraft.
- Gives each Lamya its own platoon, instead of putting it in Unit Cannon platoons.
- Gives the NI-1 Taser and NI-2 Chokehold missiles 1 direct damage, so a game with a loaded Exiles missile facility cannot freeze.
- Builds Lice, Meerkats, Cyclops, and Gremlins where its land units cannot reach the enemy, because those units can cross water.
- Makes the Lice and the Meerkat amphibious units, so every AI puts them in its amphibious platoons.
- Builds Cubs and Rhinos only where they can reach the enemy by land.
- Stops building Shahs once they make up a tenth of its combat tanks and bots, unless orbital units threaten its base, and sends Shahs with land attacks only as anti-orbital escorts.
- Builds Shahs against orbital units even when it can afford its other advanced tanks.
- Stops counting its dead Tins as Boom bots.
- Builds the Hover Fabricator and the Advanced Hover Fabricator, which its vehicle factories offer, in place of the old vehicle fabricators that players cannot build.

## Compatibility

- Where Penchant AI ships the same AI file, Penchant AI's copy is used, so some of these fixes do not apply while it is enabled.
- The Bug Faction and Exiles fixes, and the Ambush Turret fix, are copies of those mods' files with the fixes applied. The Shah's priority is a separate entry, so Penchant AI's copy of the Exiles land build file does not replace it. They do nothing without their faction.
- Galactic War loads this mod only with GW Server Mods. With it, Galactic War uses this mod's files as a skirmish does, for GW-AI-Overhaul's Bug Faction and Exiles armies too. GW-AI-Overhaul's Penchant AI armies use its own copies of some faction build files, as a skirmish uses Penchant AI's copies.

## Licence

This mod's own work is licensed under [CC BY 4.0](LICENSE). The Bug Faction and Exiles files it carries keep their own licences. The Exiles licence does not allow commercial use without the copyright holder's prior written permission. [Third-party notices](THIRD-PARTY-NOTICES.md) lists those files, with their changes, copyright notices, and licence texts.
