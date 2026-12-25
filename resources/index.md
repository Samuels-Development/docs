# Resources

Welcome to the documentation for all Samuel's Development scripts. Select a resource below to get started.

## Scripts

### [Bombs & Breakable Walls](/resources/bombs/)
Co-op bomb defusal on a real 3D bomb with a paper field manual, a hands-on bomb builder on workbenches in the world, and breakable walls in 20 styles that any explosion can blow a hole through - with an in-game admin panel over all three.

### [Shops Pro](/resources/shops/)
A comprehensive shop system featuring ownership, employees, stock management, loyalty programs, coupons, sales, and a fully featured management UI. Supports regular shops, pawn shops, armories, illegal shops, and restricted shops.

### [Horde Mission](/resources/horde/)
A wave-based horde survival game mode with multiple maps, group-based gameplay, a leveling system, mystery box weapons, and full multiplayer support.

### [Advanced Crafting](/resources/crafting/)
A complete crafting system with static and placeable workbenches, recipes, blueprints, tech trees, tool durability, and a persistent crafting queue.

### [Dumpster Diving](/resources/dumpsters/)
Loot dumpsters and trash bins, encounter the Hobo King, befriend rat companions, send them on expeditions, and recycle scrap at recycler stations.

### [Scooters](/resources/scooters/)
A complete e-scooter rental network with a custom standing-rider scooter, rental bunkers that rise from the pavement and dispense scooters, charging stations with live pay screens, a battery economy, a rental app for sd-phone and lb-phone, and an in-game admin panel with a live map, ride analytics, and a live handling editor.

### [Beekeeping](/resources/beekeeping/)
An advanced beekeeping system with hive placement, honey production from multiple regions, infection and aggression mechanics, protective clothing, and a collaborator system.

### [Multijob & Boss Menu](/resources/multijob/)
An advanced multi-job management system allowing players to hold multiple jobs simultaneously, with duty zones, boss menus, applications, society accounting, bonuses, leaderboards, and weekly goals.

### [Corner Selling](/resources/selling/)
A drug dealing and corner selling system with zone-based selling, a 5-level reputation system, delivery missions, bulk sale encounters, robbery mechanics, milestones, and money laundering.

### [Oxy Run](/resources/oxyrun/)
A NoPixel-inspired drug delivery system with supplier pickups, buyer deliveries, a 3-level reputation system, money washing, 23 routes, and a robbery minigame mechanic.

### [Bobcat Security Heist](/resources/bobcat/)
A multi-stage Bobcat Security weapons depot heist with thermite breaching, keycard doors, C4 vault bombing, weapon crate looting, and NPC guards. Supports Gabz, NoPixel, and K4MB1 MLOs.

### [Pacific Bank Heist](/resources/pacificbank/)
A comprehensive Pacific Bank heist featuring computer hacking, door consoles, laser grids, thermite breaching, vault bombing, cash tray looting, and deposit box drilling.

### [Yacht Heist](/resources/yacht/)
A puzzle-based yacht heist with security code entry, pressure management, screen sequencing, laptop hacking, password puzzles, vault access, and a cinematic beach washup ending.

### [Coke Mission](/resources/cokemission/)
A NoPixel-inspired cocaine trafficking mission with underwater vehicle drops, sealed cache looting, an optional phone booth minigame, and flare effects.

### [Traphouse Robbery](/resources/traphouse/)
A Vagos gang traphouse robbery with 22 lootable props, vault cracking, NPC guards, and hacking minigames for cash, drugs, weapons, and valuables.

### [Warehouse Heist](/resources/warehouse/)
A secured warehouse heist with thermite breaching, interior exploration, laptop hacking, six loot crates, optional NPC guards, and a two-exit escape system.

### [Vehicle Hacking Device](/resources/vehhack/)
A Watch Dogs-style vehicle hacking tool with 16 configurable hacks across sabotage, control, chaos, and intel categories. Targets cars, bikes, and helicopters, with secure server-side validation and Discord / Fivemanage / Loki logging.

### [Petty Crimes](/resources/pettycrime/)
A modular low-level crime suite with 20 activities — mailbox break-ins, pickpocketing, armed robbery, shoplifting, catalytic-converter theft, tyre/brake/fuel vehicle sabotage, ATM skimming, porch parcel theft, and more. Includes a built-in 21-minigame library, per-crime XP and levels, a black-market shop, police alerts, and a full in-game admin panel.

### [Phone](/resources/phone/)
An iOS-themed smartphone with 45+ server-backed apps: messages, mail, calls over pma-voice, social apps on a real accounts engine, a live game-view camera, online multiplayer games, ride-hailing, and a newsroom. Ships an extensive export and event surface for developers, plus a drop-in lb-phone compatibility layer with data migration.

### [Tablet](/resources/tablet/)
A companion tablet for the phone. Same apps, same accounts, same character and the same data on a bigger screen, with no pairing or syncing, plus a police MDT built for the larger layout. Requires sd-phone.

### [Computers](/resources/computers/)
A working desktop on any computer in your city, free and open source: mail, a document editor that prints to paper in the world, a browser for the city's own sites, banking, a company board and boss menu, security cameras, System Logs, and a Command Prompt with ten hacking minigames. Three original looks, live screens on the props, and an in-game admin panel to place computers, cameras and printers.

### [Trap Phone](/resources/trapphone/)
A keypad burner phone that runs a street business, free and open source: corner sales, drop-offs, haggling by text, plugs and contacts who reach out as you grow, turf run by crews, a money wash and a black market, and ten handset colours each with its own prop. Texts sd-phone both ways.

### [Interact](/resources/interact/)
Floating interaction prompts drawn on the thing you look at, free and open source: options on a drum, hold options, keyboard and controller, a small API for points on coordinates, entities, models and bones, and a drop-in stand-in for ox_target, qtarget and qb-target.

### [Advanced Housing](/resources/housing/)
A property system built for walk-in houses and apartment towers, in beta: 179 of the game's own houses in Mirror Park, South Los Santos and Paleto Bay with real interiors behind their front doors, 502 flats in four towers, a realtor with listings and floor plans, keys and door locks, a home panel on the wall, cameras, an intercom, an alarm and break-ins, full decorating with 1,877 furniture pieces, and an admin panel over it all.

---

## Common Dependencies

All scripts require one of the following frameworks:

| Dependency | Options |
|---|---|
| **Framework** | `qb-core` / `qbx_core` / `es_extended` |
| **Target System** | `ox_target` / `qb-target` / `qtarget` |
| **Library** | `ox_lib` |
| **Database** | `oxmysql` |

::: tip
Most scripts auto-detect your framework and handle database setup automatically on first start.
:::
