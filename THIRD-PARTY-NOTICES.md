# Third-party notices

This mod's own work is licensed under the Creative Commons Attribution 4.0 International licence in [`LICENSE`](LICENSE). The files listed below hold Bug Faction and Exiles content, changed by this mod, and each stays under its source's licence. Both licences are reproduced in full below.

## Bug Faction

[Bug Faction](https://github.com/Ferret-Master/Bug-Faction) by Ferret-Master. Copyright (c) 2021 Ferret-Master. Licensed under the MIT License.

Each file is Bug Faction 1.40's file, with these changes:

| File                                                      | Changes                                                                                                                                                                                                                            |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pa/ai/fabber_builds/bugs/fabber_defense_builds.json`     | The Lilu Nest's artillery cap does not count the Hydra research structure                                                                                                                                                          |
| `pa/ai/fabber_builds/bugs/fabber_orbital_additional.json` | The Commander's Spire rush counts no orbital fabber among the fabbers it waits for                                                                                                                                                 |
| `pa/ai/fabber_builds/bugs/fabber_orbital_builds.json`     | The Spire rush counts no orbital fabber among the fabbers it waits for                                                                                                                                                             |
| `pa/ai/fabber_builds/bugs/fabber_research_builds.json`    | The Stealth Ripper research no longer needs the AI to have no basic bot factory, and it tests for the Stealth Ripper's research token, not any bot token                                                                           |
| `pa/ai/factory_builds/bugs/factory_land_builds.json`      | The Ripper and Stealth Ripper entries test for the Stealth Ripper research token, not any bot token. Zappers and Tempests for another planet need enemy aircraft in the system. The Belcher needs no land route                    |
| `pa/ai/factory_builds/bugs/factory_misc_builds.json`      | The nuke and anti-nuke open-slot tests name their unit                                                                                                                                                                             |
| `pa/ai/factory_builds/bugs/factory_orbital_builds.json`   | The orbital research units test for their research token, not the research station. The orbital fighter and laser platform caps, the Tyrant's fighter ratio, and the Advanced Orbital Radar's fighter test count only mobile units |
| `pa/ai/platoon_builds/bugs/platoon_air_builds.json`       | Scout platoons take only Bugs units                                                                                                                                                                                                |
| `pa/ai/platoon_builds/bugs/platoon_land_builds.json`      | Scout platoons take only Bugs units                                                                                                                                                                                                |
| `pa/ai/platoon_templates/bugs.json`                       | Scout templates take only Bugs units                                                                                                                                                                                               |
| `pa/ai/platoon_builds/platoon_orbital_builds.json`        | Orbital titans attack surface units when the enemy has no orbital units                                                                                                                                                            |
| `pa/units/land/bug_needler/bug_needler_fast.json`         | Removes `UNITTYPE_Artillery`                                                                                                                                                                                                       |
| `pa/units/structure/bug_nuke/ammo/bug_nuke_ammo.json`     | `damage` 0 to 1                                                                                                                                                                                                                    |

## Exiles

[Exiles](https://github.com/NikolaMX/Exiles-Faction) by Nikola "NikolaMX" Michaylov. Copyright (c) 2026 Nikola "NikolaMX" Michaylov. Licensed under the Exiles Custom Mod Licence, which does not allow commercial use without the copyright holder's prior written permission.

Each file is Exiles 0.8.5.4's file, with these changes, except where its row says otherwise:

| File                                                                  | Changes                                                                                                                                                                                            |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pa/ai/fabber_builds/exiles/fabber_defense_builds_air.json`           | The anti-air tower entries have separate rows for Galactic War AIs, which need enemy aircraft on the planet                                                                                        |
| `pa/ai/fabber_builds/exiles/fabber_orbital_builds.json`               | The Orbital Launcher rush counts no orbital fabber among the fabbers it waits for                                                                                                                  |
| `pa/ai/factory_builds/exiles/factory_air_builds.json`                 | The fighter entries have separate rows for Galactic War AIs, which need enemy aircraft on the planet, or in the system when the AI is alone on its planet                                          |
| `pa/ai/factory_builds/exiles/factory_land_builds.json`                | Mobile anti-air for another planet needs enemy aircraft in the system. The land route test moves from units that can cross water to units that cannot                                              |
| `pa/ai/factory_builds/exiles/factory_land_builds_aibf.json`           | Not an Exiles file. Holds a copy of the Advanced Orbital Defence Vehicle entry from Exiles' `factory_land_builds.json`, renamed, with priority 199 in place of 97                                  |
| `pa/ai/factory_builds/exiles/factory_misc_builds.json`                | The nuke and anti-nuke open-slot tests name their unit                                                                                                                                             |
| `pa/ai/platoon_templates/exiles/platoon_templates.json`               | Adds the `Exiles_Lamya` template                                                                                                                                                                   |
| `pa/ai/unit_maps/exiles.json`                                         | The basic and advanced vehicle fabricators map to the Hover Fabricator and the Advanced Hover Fabricator                                                                                           |
| `pa/units/land/ambush_twr/ambush_twr.json`                            | Adds `production` of 1 energy                                                                                                                                                                      |
| `pa/units/land/lice/lice.json`                                        | Adds `UNITTYPE_Amphibious`                                                                                                                                                                         |
| `pa/units/land/meerkat/meerkat.json`                                  | Adds `UNITTYPE_Amphibious`                                                                                                                                                                         |
| `pa/units/land/missile_facility/large_DOT_ammo.json`                  | `damage` 0 to 1                                                                                                                                                                                    |
| `pa/units/land/missile_facility/large_stun_ammo.json`                 | `damage` 0 to 1                                                                                                                                                                                    |
| `pa/units/land/shah/shah.json`                                        | Adds `UNITTYPE_OrbitalDefense`                                                                                                                                                                     |
| `pa/units/land/t_metal_extractor_0/t_metal_extractor_0.json`          | Removes the first of the two `tools` entries                                                                                                                                                       |
| `pa/units/land/t_metal_extractor_0/t_metal_extractor_0_ammo.json`     | `max_velocity` 0 to 100                                                                                                                                                                            |
| `pa/units/land/t_metal_extractor_0/t_metal_extractor_0_weapon.json`   | `auto_attack` false to true. Adds `auto_fire_when_charged`. Removes `manual_fire`, `auto_task_type`, and `no_busy_auto_attack`. `target_layers` names the six land, water, air, and orbital layers |
| `pa/units/land/t_metal_extractor_01/t_metal_extractor_01.json`        | Removes the first of the two `tools` entries                                                                                                                                                       |
| `pa/units/land/t_metal_extractor_01/t_metal_extractor_01_ammo.json`   | `max_velocity` 0 to 100                                                                                                                                                                            |
| `pa/units/land/t_metal_extractor_01/t_metal_extractor_01_weapon.json` | `auto_attack` false to true. Adds `auto_fire_when_charged`. Removes `manual_fire`, `auto_task_type`, and `no_busy_auto_attack`. `target_layers` names the six land, water, air, and orbital layers |
| `pa/units/land/tin/dead/tin_ded.json`                                 | Removes `UNITTYPE_SelfDestruct`                                                                                                                                                                    |

`pa/ai/platoon_builds/exiles/platoon_misc_builds.json` is this mod's own work, not a copy of an Exiles file.

## Licence texts

### Bug Faction: MIT License

```text
MIT License

Copyright (c) 2021 Ferret-Master

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Exiles: Exiles Custom Mod Licence

```text
# Exiles Custom Mod Licence

Copyright (c) 2026 Nikola "NikolaMX" Michaylov

## 1. Grant of Permission

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and its associated documentation files (the "Software"), to use, install, copy, modify, and redistribute the Software for personal and non-commercial purposes, subject to the conditions of this licence.

This permission is granted automatically upon obtaining the Software. No individual approval or additional agreement is required.

## 2. Commercial Use

Commercial use of the Software or its associated assets is prohibited without prior written permission from the copyright holder.

This includes, but is not limited to:

- Selling or monetising the Software or its components.
- Incorporating the Software or its assets into commercial products or projects.
- Distributing the Software as part of a paid offering.
- Using the Software or its assets for commercial advertising or promotional activities.

Separate commercial licences may be granted at the copyright holder's discretion.

## 3. Asset Ownership and Reuse

All original creative assets included with the Software, including but not limited to models, meshes, textures, artwork, audio, animations, icons, and other visual or audio materials, remain the intellectual property of their respective copyright holders.

Permission to use the Software does not grant permission to extract, reuse, redistribute, or incorporate its original assets into other projects, modifications, or derivative works without prior written permission from the relevant copyright holder.

This restriction does not apply to third-party materials governed by their own licences.

## 4. Attribution

The original copyright notice and this licence must be included in all copies or substantial portions of the Software.

Modified versions must appropriately credit the original author and clearly identify the modifications made.

## 5. Redistribution and Derivative Works

Redistribution of the Software and modified versions is permitted for non-commercial purposes, provided that:

- This licence accompanies the redistributed Software.
- Original copyright notices are retained.
- Recipients are made aware of the applicable licensing conditions.
- No additional permissions are granted beyond those provided by this licence.
- Third-party materials remain subject to their respective licences.

Redistribution does not grant recipients the right to independently relicense the original Software or its assets.

## 6. Termination and Withdrawal of Permission

The copyright holder reserves the right to withdraw or restrict the permissions granted under this licence, in whole or in part, at their discretion.

Such withdrawal may be communicated through public notice or direct notification to affected recipients.

Following effective withdrawal of permission, affected recipients must cease the uses covered by that withdrawal within 30 days of notification, including further use, reproduction, modification, and redistribution, to the extent required by applicable law.

Permission may also be terminated immediately in the event of a breach of the conditions of this licence.

The copyright holder retains the right to grant individual permissions or alternative licences at their discretion.

Nothing in this section overrides mandatory provisions of applicable law or rights that cannot legally be withdrawn.

## 7. Reservation of Rights

All rights not expressly granted under this licence are reserved by the respective copyright holders.

Nothing in this licence transfers ownership of the Software or its associated assets.

## 8. Disclaimer of Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.

IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
