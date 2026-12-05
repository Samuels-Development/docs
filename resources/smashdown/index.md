# Smash Down: Los Santos <VersionBadge repo="sd-smashdown" fallback="1.0.0" />

**Smash Down: Los Santos** (`sd-smashdown`) brings a full platform fighter to your FiveM server. Players walk up to an arcade cabinet, pick a fighter, and battle friends or CPUs — with a persistent collection, rotating shop, ranked matchmaking, and scheduled tournaments to keep them coming back.

::: tip First time installing?
Start with [Installation](./installation), then use the [Admin Panel](./admin-panel) to place your arcade banks in-game.
:::

## Key Features

### A complete arcade fighting game

- A roster of **50 fighters** and **25 stages** in the current build, with alternate skins, directional attacks, specials, grabs, shields, and dodges.
- Up to four fighters in a match, with configurable stocks, time limits, items, stage hazards, and CPU difficulty.
- Keyboard controls and native controller support, plus adjustable graphics, CRT effect, and audio settings.
- A custom streamed arcade cabinet, configurable locations, map blips, targeting, and an animated camera entrance.

### More ways to compete

| Mode | What players do |
|------|-----------------|
| Casual | Share an arcade lobby, choose the rules, and fight other players or CPUs. |
| Parties & Quick Play | Meet friends across arcade locations or find an open lobby. |
| Ranked | Queue for 1v1 or 2v2, complete placements, and climb seasonal ranks. |
| Tournaments | Register for scheduled cups, enter a skill-based bracket, and advance to the final. |

### Progress that stays with the character

Unlock fighters and skins, earn Credits and XP, complete daily and weekly challenges, and work through achievements and the season pass. Friends, player cards, match history, rankings, and arcade statistics are saved to the database.

### Built for server owners

Set admission prices and optional wagers, place and manage arcade banks without editing coordinates by hand, and inspect players through the admin panel. Server-side match verification checks reward-eligible results, while wager escrow and pending payouts handle interrupted matches and offline recipients.

## Compatibility

| System | Supported |
|--------|-----------|
| Framework | Qbox / QBCore or ESX |
| Target | `ox_target`, `qb-target`, or `qtarget` |
| Shared utilities | `ox_lib` |
| Database | `oxmysql` |

Framework and target bridges are included. See [Installation](./installation#dependencies) for startup requirements.

## File Structure

```text
sd-smashdown/
├── fxmanifest.lua
├── install.sql                 # Optional manual database setup
├── configs/
│   ├── config.lua              # Locale, debug, config loading
│   ├── shared/                 # Cabinets, rules, catalog, networking, admin
│   ├── client/                 # Props, camera, controls, audio, graphics
│   └── server/                 # Economy, rewards, competitive and social systems
├── bridge/                     # Framework and target integration
├── locales/                    # Translations
├── stream/                     # Custom arcade model and textures
└── web/build/                  # Game UI, admin UI, and match verifier
```

## Quick Links

- [Installation](./installation) — dependencies, startup order, database, and first playtest.
- [Configuration](./configuration) — which file controls each feature.
- [Arcades & Admin Panel](./admin-panel) — permissions and live placement.
- [Gameplay & Controls](./gameplay) — rules, controllers, and player flow.
- [Economy & Wagers](./economy) — admission, betting, refunds, and statistics.
- [Progression & Shop](./progression) — unlocks, seasons, and rewards.
- [Ranked](./ranked) / [Tournaments](./tournaments) — competitive setup.
- [Parties & Social](./social) — friends, parties, and Quick Play.
- [Commands & Logging](./commands) / [Troubleshooting](./troubleshooting) — operating your arcade.
- [Updating](./updating) — preserve player data and keep builds in sync.
