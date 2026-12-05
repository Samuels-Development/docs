import { defineConfig } from 'vitepress'
import { writeLlmsFiles } from './llms'
import { writeBlipsMarkdown } from './blips-md'

const globalSidebar = [
  {
    items: [
      { text: 'Getting Started', link: '/' },
    ],
  },
  {
    text: 'Economy & Jobs',
    items: [
      {
        text: 'Shops Pro',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/shops/' },
          { text: 'Installation', link: '/resources/shops/installation' },
          {
            text: 'Configuration',
            collapsed: true,
            items: [
              { text: 'Main Config', link: '/resources/shops/config-main' },
              { text: 'Shops', link: '/resources/shops/config-shops' },
              { text: 'Management', link: '/resources/shops/config-management' },
              { text: 'Fallbacks', link: '/resources/shops/config-fallbacks' },
              { text: 'Theme', link: '/resources/shops/config-theme' },
            ],
          },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/shops/full-config' },
              { text: 'shops.lua', link: '/resources/shops/full-config-shops' },
              { text: 'management.lua', link: '/resources/shops/full-config-management' },
              { text: 'fallbacks.lua', link: '/resources/shops/full-config-fallbacks' },
              { text: 'theme.lua', link: '/resources/shops/full-config-theme' },
              { text: 'logs.lua', link: '/resources/shops/full-config-logs' },
            ],
          },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/shops/exports-client' },
              { text: 'Server Exports', link: '/resources/shops/exports-server' },
            ],
          },
          {
            text: 'Hooks',
            collapsed: true,
            items: [
              { text: 'Client Hooks', link: '/resources/shops/hooks-client' },
              { text: 'Server Hooks', link: '/resources/shops/hooks-server' },
            ],
          },
        ],
      },
      {
        text: 'Advanced Crafting',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/crafting/' },
          { text: 'Installation', link: '/resources/crafting/installation' },
          {
            text: 'Configuration',
            collapsed: true,
            items: [
              { text: 'Main Config', link: '/resources/crafting/config-main' },
              { text: 'Recipes', link: '/resources/crafting/config-recipes' },
              { text: 'Tech Trees', link: '/resources/crafting/config-techtrees' },
            ],
          },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/crafting/full-config' },
              { text: 'recipes.lua', link: '/resources/crafting/full-config-recipes' },
              { text: 'techtrees.lua', link: '/resources/crafting/full-config-techtrees' },
              { text: 'logs.lua', link: '/resources/crafting/full-config-logs' },
            ],
          },
          {
            text: 'Hooks',
            collapsed: true,
            items: [
              { text: 'Client Hooks', link: '/resources/crafting/hooks-client' },
              { text: 'Server Hooks', link: '/resources/crafting/hooks-server' },
            ],
          },
          { text: 'Blueprint Image Creator', link: '/resources/crafting/blueprint-creator' },
          { text: 'Placeable Workbenches', link: '/resources/crafting/placeable-workbenches' },
        ],
      },
      {
        text: 'Dumpster Diving',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/dumpsters/' },
          { text: 'Installation', link: '/resources/dumpsters/installation' },
          { text: 'Configuration', link: '/resources/dumpsters/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/dumpsters/full-config' },
              { text: 'rats.lua', link: '/resources/dumpsters/full-config-rats' },
              { text: 'recycler.lua', link: '/resources/dumpsters/full-config-recycler' },
            ],
          },
          { text: 'Rat Companions', link: '/resources/dumpsters/rat-companions' },
          { text: 'Recycler System', link: '/resources/dumpsters/recycler' },
        ],
      },
      {
        text: 'Beekeeping',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/beekeeping/' },
          { text: 'Installation', link: '/resources/beekeeping/installation' },
          { text: 'Configuration', link: '/resources/beekeeping/configuration' },
          { text: 'Full Config', link: '/resources/beekeeping/full-config' },
        ],
      },
      {
        text: 'Multijob & Boss Menu',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/multijob/' },
          { text: 'Installation', link: '/resources/multijob/installation' },
          { text: 'Configuration', link: '/resources/multijob/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/multijob/full-config' },
              { text: 'logs.lua', link: '/resources/multijob/full-config-logs' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Heists',
    items: [
      {
        text: 'Dead Drop',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/deaddrop/' },
          { text: 'Installation', link: '/resources/deaddrop/installation' },
          { text: 'Configuration', link: '/resources/deaddrop/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/deaddrop/full-config' },
              { text: 'shared/world.lua', link: '/resources/deaddrop/full-config-world' },
              { text: 'shared/event.lua', link: '/resources/deaddrop/full-config-event' },
              { text: 'shared/containers.lua', link: '/resources/deaddrop/full-config-containers' },
              { text: 'shared/contact.lua', link: '/resources/deaddrop/full-config-contact' },
              { text: 'shared/pressure.lua', link: '/resources/deaddrop/full-config-pressure' },
              { text: 'shared/trigger.lua', link: '/resources/deaddrop/full-config-trigger' },
              { text: 'client/scenes.lua', link: '/resources/deaddrop/full-config-scenes' },
              { text: 'client/minigame.lua', link: '/resources/deaddrop/full-config-minigame' },
              { text: 'client/terminal.lua', link: '/resources/deaddrop/full-config-terminal' },
              { text: 'server/world.lua', link: '/resources/deaddrop/full-config-server-world' },
              { text: 'server/containers.lua', link: '/resources/deaddrop/full-config-server-containers' },
              { text: 'server/contact.lua', link: '/resources/deaddrop/full-config-server-contact' },
              { text: 'server/trigger.lua', link: '/resources/deaddrop/full-config-server-trigger' },
              { text: 'server/pressure.lua', link: '/resources/deaddrop/full-config-server-pressure' },
              { text: 'server/loot.lua', link: '/resources/deaddrop/full-config-loot' },
              { text: 'server/heat.lua', link: '/resources/deaddrop/full-config-heat' },
              { text: 'server/logs.lua', link: '/resources/deaddrop/full-config-logs' },
            ],
          },
        ],
      },
      {
        text: 'Bobcat Security Heist',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/bobcat/' },
          { text: 'Installation', link: '/resources/bobcat/installation' },
          { text: 'Configuration', link: '/resources/bobcat/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/bobcat/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Pacific Bank Heist',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/pacificbank/' },
          { text: 'Installation', link: '/resources/pacificbank/installation' },
          { text: 'Configuration', link: '/resources/pacificbank/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/pacificbank/full-config' },
              { text: 'logs.lua', link: '/resources/pacificbank/full-config-logs' },
            ],
          },
        ],
      },
      {
        text: 'Warehouse Heist',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/warehouse/' },
          { text: 'Installation', link: '/resources/warehouse/installation' },
          { text: 'Configuration', link: '/resources/warehouse/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/warehouse/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Yacht Heist',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/yacht/' },
          { text: 'Installation', link: '/resources/yacht/installation' },
          { text: 'Configuration', link: '/resources/yacht/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/yacht/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Oil Rig Heist',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/oilrig/' },
          { text: 'Installation', link: '/resources/oilrig/installation' },
          { text: 'Configuration', link: '/resources/oilrig/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/oilrig/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Traphouse Robbery',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/traphouse/' },
          { text: 'Installation', link: '/resources/traphouse/installation' },
          { text: 'Configuration', link: '/resources/traphouse/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/traphouse/full-config' },
              { text: 'logs.lua', link: '/resources/traphouse/full-config-logs' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Crime & Missions',
    items: [
      {
        text: 'Bombs & Breakable Walls',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/bombs/' },
          { text: 'Installation', link: '/resources/bombs/installation' },
          { text: 'Configuration', link: '/resources/bombs/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/bombs/full-config' },
              { text: 'admin.lua', link: '/resources/bombs/full-config-admin' },
              { text: 'bomb.lua', link: '/resources/bombs/full-config-bomb' },
              { text: 'items.lua', link: '/resources/bombs/full-config-items' },
              { text: 'walls.lua', link: '/resources/bombs/full-config-walls' },
              { text: 'breaking.lua', link: '/resources/bombs/full-config-breaking' },
              { text: 'placement.lua', link: '/resources/bombs/full-config-placement' },
              { text: 'props.lua', link: '/resources/bombs/full-config-props' },
            ],
          },
          { text: 'Building Bombs', link: '/resources/bombs/building' },
          { text: 'Walls Reference', link: '/resources/bombs/walls' },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/bombs/exports-client' },
              { text: 'Server Exports', link: '/resources/bombs/exports-server' },
            ],
          },
        ],
      },
      {
        text: 'Petty Crimes',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/pettycrime/' },
          { text: 'Installation', link: '/resources/pettycrime/installation' },
          { text: 'Configuration', link: '/resources/pettycrime/configuration' },
          { text: 'Minigames', link: '/resources/pettycrime/minigames' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/pettycrime/full-config' },
              { text: 'mailbox.lua', link: '/resources/pettycrime/full-config-mailbox' },
              { text: 'payphone.lua', link: '/resources/pettycrime/full-config-payphone' },
              { text: 'parkingmeter.lua', link: '/resources/pettycrime/full-config-parkingmeter' },
              { text: 'newsrack.lua', link: '/resources/pettycrime/full-config-newsrack' },
              { text: 'vending.lua', link: '/resources/pettycrime/full-config-vending' },
              { text: 'signrob.lua', link: '/resources/pettycrime/full-config-signrob' },
              { text: 'pickpocket.lua', link: '/resources/pettycrime/full-config-pickpocket' },
              { text: 'robaped.lua', link: '/resources/pettycrime/full-config-robaped' },
              { text: 'shoplift.lua', link: '/resources/pettycrime/full-config-shoplift' },
              { text: 'catalytic.lua', link: '/resources/pettycrime/full-config-catalytic' },
              { text: 'tiretheft.lua', link: '/resources/pettycrime/full-config-tiretheft' },
              { text: 'wheelloose.lua', link: '/resources/pettycrime/full-config-wheelloose' },
              { text: 'tireslash.lua', link: '/resources/pettycrime/full-config-tireslash' },
              { text: 'brakecut.lua', link: '/resources/pettycrime/full-config-brakecut' },
              { text: 'fuelsabotage.lua', link: '/resources/pettycrime/full-config-fuelsabotage' },
              { text: 'brickgas.lua', link: '/resources/pettycrime/full-config-brickgas' },
              { text: 'smashgrab.lua', link: '/resources/pettycrime/full-config-smashgrab' },
              { text: 'acstrip.lua', link: '/resources/pettycrime/full-config-acstrip' },
              { text: 'atmskimmer.lua', link: '/resources/pettycrime/full-config-atmskimmer' },
              { text: 'parceltheft.lua', link: '/resources/pettycrime/full-config-parceltheft' },
              { text: 'speedbomb.lua', link: '/resources/pettycrime/full-config-speedbomb' },
              { text: 'cardoor.lua', link: '/resources/pettycrime/full-config-cardoor' },
            ],
          },
        ],
      },
      {
        text: 'Horde Mission',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/horde/' },
          { text: 'Installation', link: '/resources/horde/installation' },
          { text: 'Configuration', link: '/resources/horde/configuration' },
          {
            text: 'Maps',
            collapsed: true,
            items: [
              { text: 'Server Farm', link: '/resources/horde/maps-server-farm' },
              { text: 'Cayo Estate', link: '/resources/horde/maps-cayo-estate' },
              { text: 'Doomsday Bunker', link: '/resources/horde/maps-doomsday-bunker' },
              { text: 'Gunrunning Bunker', link: '/resources/horde/maps-gunrunning-bunker' },
            ],
          },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/horde/full-config' },
              { text: 'logs.lua', link: '/resources/horde/full-config-logs' },
              { text: 'server_farm.lua', link: '/resources/horde/full-config-map-server-farm' },
              { text: 'cayo_estate.lua', link: '/resources/horde/full-config-map-cayo-estate' },
              { text: 'doomsday_bunker.lua', link: '/resources/horde/full-config-map-doomsday-bunker' },
              { text: 'gunrunning_bunker.lua', link: '/resources/horde/full-config-map-gunrunning-bunker' },
            ],
          },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/horde/exports-client' },
              { text: 'Server Exports', link: '/resources/horde/exports-server' },
            ],
          },
          { text: 'Creating New Maps', link: '/resources/horde/creating-maps' },
        ],
      },
      {
        text: 'Coke Mission',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/cokemission/' },
          { text: 'Installation', link: '/resources/cokemission/installation' },
          { text: 'Configuration', link: '/resources/cokemission/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/cokemission/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Corner Selling',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/selling/' },
          { text: 'Installation', link: '/resources/selling/installation' },
          { text: 'Configuration', link: '/resources/selling/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/selling/full-config' },
              { text: 'logs.lua', link: '/resources/selling/full-config-logs' },
            ],
          },
        ],
      },
      {
        text: 'Oxy Run',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/oxyrun/' },
          { text: 'Installation', link: '/resources/oxyrun/installation' },
          { text: 'Configuration', link: '/resources/oxyrun/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/oxyrun/full-config' },
            ],
          },
        ],
      },
      {
        text: 'Vehicle Hacking Device',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/vehhack/' },
          { text: 'Installation', link: '/resources/vehhack/installation' },
          { text: 'Configuration', link: '/resources/vehhack/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/vehhack/full-config' },
              { text: 'hacks.lua', link: '/resources/vehhack/full-config-hacks' },
              { text: 'logs.lua', link: '/resources/vehhack/full-config-logs' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Arcade & Games',
    items: [
      {
        text: 'Smash Down: Los Santos',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/smashdown/' },
          { text: 'Installation', link: '/resources/smashdown/installation' },
          { text: 'Configuration', link: '/resources/smashdown/configuration' },
          { text: 'Arcades & Admin Panel', link: '/resources/smashdown/admin-panel' },
          { text: 'Gameplay & Controls', link: '/resources/smashdown/gameplay' },
          { text: 'Economy & Wagers', link: '/resources/smashdown/economy' },
          { text: 'Progression & Shop', link: '/resources/smashdown/progression' },
          { text: 'Ranked', link: '/resources/smashdown/ranked' },
          { text: 'Tournaments', link: '/resources/smashdown/tournaments' },
          { text: 'Parties & Social', link: '/resources/smashdown/social' },
          { text: 'Commands & Logging', link: '/resources/smashdown/commands' },
          { text: 'Updating', link: '/resources/smashdown/updating' },
          { text: 'Troubleshooting', link: '/resources/smashdown/troubleshooting' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/smashdown/full-config' },
              { text: 'shared/admin.lua', link: '/resources/smashdown/full-config-admin' },
              { text: 'shared/cabinets.lua', link: '/resources/smashdown/full-config-cabinets' },
              { text: 'shared/rules.lua', link: '/resources/smashdown/full-config-rules' },
              { text: 'shared/net.lua', link: '/resources/smashdown/full-config-net' },
              { text: 'shared/progression.lua', link: '/resources/smashdown/full-config-progression' },
              { text: 'client/props.lua', link: '/resources/smashdown/full-config-props' },
              { text: 'client/ui.lua', link: '/resources/smashdown/full-config-ui' },
              { text: 'server/economy.lua', link: '/resources/smashdown/full-config-economy' },
              { text: 'server/limits.lua', link: '/resources/smashdown/full-config-limits' },
              { text: 'server/stats.lua', link: '/resources/smashdown/full-config-stats' },
              { text: 'server/logs.lua', link: '/resources/smashdown/full-config-logs' },
              { text: 'server/progression.lua', link: '/resources/smashdown/full-config-server-progression' },
              { text: 'server/ranked.lua', link: '/resources/smashdown/full-config-ranked' },
              { text: 'server/tournaments.lua', link: '/resources/smashdown/full-config-tournaments' },
              { text: 'server/party.lua', link: '/resources/smashdown/full-config-party' },
              { text: 'server/social.lua', link: '/resources/smashdown/full-config-social' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Housing & Properties',
    items: [
      {
        text: 'Advanced Housing',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/housing/' },
          { text: 'Installation', link: '/resources/housing/installation' },
          { text: 'Configuration', link: '/resources/housing/configuration' },
          { text: 'Walk-in Houses', link: '/resources/housing/walk-in-houses' },
          { text: 'Apartment Towers', link: '/resources/housing/apartments' },
          { text: 'Realtor, Buying & Selling', link: '/resources/housing/realtor' },
          { text: 'Keys, Locks & Property Page', link: '/resources/housing/keys-locks' },
          { text: 'Home Panel, Doorbell & Mailbox', link: '/resources/housing/home-panel' },
          { text: 'Security', link: '/resources/housing/security' },
          { text: 'Decorating & Building', link: '/resources/housing/decorating' },
          { text: 'Teleport Properties & Shell Creator', link: '/resources/housing/shell-creator' },
          { text: 'Admin Panel', link: '/resources/housing/admin-panel' },
          { text: 'Commands, Exports & Events', link: '/resources/housing/developers' },
          { text: 'Updating', link: '/resources/housing/updating' },
          { text: 'Troubleshooting', link: '/resources/housing/troubleshooting' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/housing/full-config' },
              { text: 'shared/properties.lua', link: '/resources/housing/full-config-properties' },
              { text: 'shared/realtor.lua', link: '/resources/housing/full-config-realtor' },
              { text: 'shared/doors.lua', link: '/resources/housing/full-config-doors' },
              { text: 'shared/points.lua', link: '/resources/housing/full-config-points' },
              { text: 'shared/walkin.lua', link: '/resources/housing/full-config-walkin' },
              { text: 'shared/apartments.lua', link: '/resources/housing/full-config-apartments' },
              { text: 'shared/interiors.lua', link: '/resources/housing/full-config-interiors' },
              { text: 'shared/panel.lua', link: '/resources/housing/full-config-panel' },
              { text: 'shared/security.lua', link: '/resources/housing/full-config-security' },
              { text: 'shared/safes.lua', link: '/resources/housing/full-config-safes' },
              { text: 'shared/decor.lua', link: '/resources/housing/full-config-decor' },
              { text: 'shared/catalog.lua', link: '/resources/housing/full-config-catalog' },
              { text: 'shared/admin.lua', link: '/resources/housing/full-config-admin' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Vehicles & Transport',
    items: [
      {
        text: 'Scooters',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/scooters/' },
          { text: 'Installation', link: '/resources/scooters/installation' },
          { text: 'Configuration', link: '/resources/scooters/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/scooters/full-config' },
              { text: 'admin.lua', link: '/resources/scooters/full-config-admin' },
              { text: 'rentals.lua', link: '/resources/scooters/full-config-rentals' },
              { text: 'battery.lua', link: '/resources/scooters/full-config-battery' },
              { text: 'bunkers.lua', link: '/resources/scooters/full-config-bunkers' },
              { text: 'stations.lua', link: '/resources/scooters/full-config-stations' },
              { text: 'scooters.lua', link: '/resources/scooters/full-config-scooters' },
              { text: 'handling.lua', link: '/resources/scooters/full-config-handling' },
              { text: 'extras.json', link: '/resources/scooters/full-config-extras' },
            ],
          },
          { text: 'Admin Panel', link: '/resources/scooters/admin-panel' },
          { text: 'Rentals & Charging', link: '/resources/scooters/rentals' },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/scooters/exports-client' },
              { text: 'Server Exports', link: '/resources/scooters/exports-server' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Phone, Tablet & Computers',
    items: [
      {
        text: 'Phone',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/phone/' },
          { text: 'Installation', link: '/resources/phone/installation' },
          { text: 'Configuration', link: '/resources/phone/configuration' },
          { text: 'Unique Phones & SIMs', link: '/resources/phone/unique-phones' },
          { text: 'Custom Apps', link: '/resources/phone/custom-apps' },
          { text: 'Dispatch on the MDT', link: '/resources/phone/dispatch-mdt' },
          { text: 'Live Broadcasts', link: '/resources/phone/live-video' },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/phone/exports-client' },
              { text: 'Server Exports', link: '/resources/phone/exports-server' },
            ],
          },
          {
            text: 'Events',
            collapsed: true,
            items: [
              { text: 'Client Events', link: '/resources/phone/events-client' },
              { text: 'Server Events', link: '/resources/phone/events-server' },
            ],
          },
          { text: 'lb-phone Compatibility', link: '/resources/phone/lb-phone-compatibility' },
          { text: 'lb-tablet Compatibility', link: '/resources/phone/lb-tablet-compatibility' },
        ],
      },
      {
        text: 'Tablet',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/tablet/' },
          { text: 'Installation', link: '/resources/tablet/installation' },
        ],
      },
      {
        text: 'Computers',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/computers/' },
          { text: 'Installation', link: '/resources/computers/installation' },
          { text: 'Configuration', link: '/resources/computers/configuration' },
          {
            text: 'Full Config Files',
            collapsed: true,
            items: [
              { text: 'config.lua', link: '/resources/computers/full-config' },
              { text: 'shared/computers.lua', link: '/resources/computers/full-config-computers' },
              { text: 'shared/desktop.lua', link: '/resources/computers/full-config-desktop' },
              { text: 'shared/interact.lua', link: '/resources/computers/full-config-interact' },
              { text: 'shared/admin.lua', link: '/resources/computers/full-config-admin' },
              { text: 'shared/screens.lua', link: '/resources/computers/full-config-screens' },
              { text: 'shared/mail.lua', link: '/resources/computers/full-config-mail' },
              { text: 'shared/phone.lua', link: '/resources/computers/full-config-phone' },
              { text: 'shared/files.lua', link: '/resources/computers/full-config-files' },
              { text: 'shared/photos.lua', link: '/resources/computers/full-config-photos' },
              { text: 'shared/browser.lua', link: '/resources/computers/full-config-browser' },
              { text: 'shared/bank.lua', link: '/resources/computers/full-config-bank' },
              { text: 'shared/board.lua', link: '/resources/computers/full-config-board' },
              { text: 'shared/cameras.lua', link: '/resources/computers/full-config-cameras' },
              { text: 'shared/printers.lua', link: '/resources/computers/full-config-printers' },
              { text: 'shared/hacks.lua', link: '/resources/computers/full-config-hacks' },
              { text: 'shared/boss.lua', link: '/resources/computers/full-config-boss' },
              { text: 'shared/apps.lua', link: '/resources/computers/full-config-apps' },
              { text: 'server/security.lua', link: '/resources/computers/full-config-server-security' },
              { text: 'server/targets.lua', link: '/resources/computers/full-config-server-targets' },
              { text: 'server/hacks.lua', link: '/resources/computers/full-config-server-hacks' },
              { text: 'server/logs.lua', link: '/resources/computers/full-config-server-logs' },
              { text: 'server/mail.lua', link: '/resources/computers/full-config-server-mail' },
              { text: 'server/boss.lua', link: '/resources/computers/full-config-server-boss' },
            ],
          },
          { text: 'Admin Panel', link: '/resources/computers/admin-panel' },
          { text: 'Props & Screens', link: '/resources/computers/props-screens' },
          { text: 'Printers', link: '/resources/computers/printers' },
          { text: 'Hacking & Breach Targets', link: '/resources/computers/hacking' },
          { text: 'Hacks in Your Scripts', link: '/resources/computers/hacks-in-scripts' },
          { text: 'Browser Sites', link: '/resources/computers/browser' },
          { text: 'sd-phone Link', link: '/resources/computers/phone-link' },
          { text: 'Security', link: '/resources/computers/security' },
          { text: 'Custom Apps', link: '/resources/computers/custom-apps' },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/computers/exports-client' },
              { text: 'Server Exports', link: '/resources/computers/exports-server' },
            ],
          },
        ],
      },
      {
        text: 'Trap Phone',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/trapphone/' },
          { text: 'Installation', link: '/resources/trapphone/installation' },
          { text: 'Configuration', link: '/resources/trapphone/configuration' },
          {
            text: 'Exports',
            collapsed: true,
            items: [
              { text: 'Client Exports', link: '/resources/trapphone/exports-client' },
              { text: 'Server Exports', link: '/resources/trapphone/exports-server' },
            ],
          },
        ],
      },
    ],
  },
  {
    text: 'Developer Tools',
    items: [
      {
        text: 'Interact',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/resources/interact/' },
          { text: 'Installation', link: '/resources/interact/installation' },
          { text: 'Adding Prompts', link: '/resources/interact/adding-prompts' },
          { text: 'Examples', link: '/resources/interact/examples' },
          { text: 'Client Exports', link: '/resources/interact/exports-client' },
          { text: 'Configuration', link: '/resources/interact/configuration' },
          { text: 'Replacing ox_target / qb-target', link: '/resources/interact/target-compatibility' },
        ],
      },
    ],
  },
  {
    text: 'Tools',
    items: [
      { text: 'Blip Library', link: '/tools/blips' },
    ],
  },
  {
    text: 'FAQ',
    items: [
      { text: 'General FAQ', link: '/faq/' },
      { text: 'Changing Locales', link: '/faq/changing-locales' },
      { text: 'Adding Police Alerts', link: '/faq/police-alerts' },
      { text: 'Dirty Money Types', link: '/faq/dirty-money' },
      { text: 'requestModel / joaat Errors', link: '/faq/requestmodel-joaat-error' },
    ],
  },
]

export default defineConfig({
  title: "Samuel's Development",
  description: 'Documentation for FiveM scripts by Samuel\'s Development',
  lang: 'en-US',
  cleanUrls: true,

  /*
   * Machine-readable copies of these pages, written after every build.
   *
   * An assistant asked about one of these scripts otherwise has to read a
   * VitePress theme wrapped around the answer, when the answer is markdown in
   * this repository already. This emits /llms.txt and a .md beside every page;
   * see .vitepress/llms.ts for the conventions and why nothing is committed.
   */
  buildEnd(siteConfig) {
    writeLlmsFiles(siteConfig.srcDir, siteConfig.outDir, globalSidebar)
    // After the generic pass, which only sees the page's component tag.
    writeBlipsMarkdown(siteConfig.outDir)
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }],
    ['meta', { name: 'theme-color', content: '#94DD0C' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: "Samuel's Development — Docs" }],
    ['meta', { property: 'og:description', content: 'Documentation for premium FiveM scripts' }],

    /*
     * Cloudflare Web Analytics, matching heartbeat.re so both sites report
     * into one dashboard rather than two products with two mental models.
     *
     * Cookieless, so there is no consent banner to add, and it costs the
     * Vercel deployment nothing — the browser talks straight to Cloudflare
     * instead of to a function.
     *
     * The token is public by construction: it ships in the HTML of every page.
     * It is read from the environment so a local `vitepress dev` reports
     * nothing, not to keep it hidden. Set CF_BEACON_TOKEN in the Vercel
     * project's environment variables; unset, this spreads to nothing and the
     * head is exactly as it was.
     */
    ...(process.env.CF_BEACON_TOKEN
      ? [[
          'script',
          {
            defer: '',
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: process.env.CF_BEACON_TOKEN }),
          },
        ] as [string, Record<string, string>]]
      : []),
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: "Samuel's Development",

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Blip Library', link: '/tools/blips' },
      { text: 'Store', link: 'https://fivem.samueldev.shop' },
    ],

    sidebar: globalSidebar,

    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/FzPehMQaBQ' },
      { icon: 'github', link: 'https://github.com/Samuels-Development' },
    ],

    footer: {
      message: 'Scripts sold exclusively on <a href="https://fivem.samueldev.shop">fivem.samueldev.shop</a>',
      copyright: "Copyright &copy; 2024-2026 Samuel's Development",
    },

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/Samuels-Development/docs/edit/master/:path',
      text: 'Suggest changes to this page',
    },

    outline: {
      level: [2, 3],
    },
  },
})
