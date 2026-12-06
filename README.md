# AI Bugfixes and Enhancements

The base game AI implementation for Planetary Annihilation: TITANS features a number of flaws, primarily due to the AI failing to keep up with an evolving unit roster over the course of the game's lifespan. This mod aims to fix those issues.

Please note that there are many ways to resolve the issues handled by this mod; while its purpose is bugfixing, the solutions chosen are in accordance with my interpretation of how best to resolve them, without straying away from the AI's current implementation.

## Installation

You should download and install this mod via the Planetary Annihilation: TITANS in-game [Community Mods](https://steamcommunity.com/sharedfiles/filedetails/?id=1417396826).

## What It Does

### TITANS AI

- Builds anti-air bots and vehicles for another planet only when an enemy has aircraft.
- Builds anti-air bots from the Unit Cannon only when an enemy has aircraft.
- Keeps anti-nuke launchers, which cannot move, out of land attack platoons.
- Keeps faction units that cannot move, such as Exiles' dead Tins and Bug Faction's Boomer mine unlock, out of Boom raid platoons.
- Sends Booms and Locusts through teleporters when it reinforces another planet.
- Attacks with Hornets and Wyrms.
- Builds anti-nuke missiles beside a full Nuclear Missile Launcher.
- No longer builds Pelters because of enemy structures in orbit, which artillery cannot hit.

## Compatibility

- Where Penchant AI ships the same AI file, Penchant AI's copy is used, so some of these fixes do not apply while it is enabled.

## What It Doesn't Do

- Fix these issues in Galactic War, as this mode cannot load server mods.
