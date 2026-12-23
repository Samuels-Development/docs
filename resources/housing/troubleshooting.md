# Troubleshooting

Check the server console at start first, then the affected player's **F8 console**. Set `Debug = true` in `configs/config.lua` for more logging while you test, and turn it off again afterwards.

::: warning Beta
Advanced Housing is in beta. If you find a bug, report it with the details listed under [Getting Support](#getting-support).
:::

## Resource Does Not Start

`sd-housing` needs `ox_lib`, `oxmysql` and `sd-housing-assets` started before it. Keep the folder names unchanged, with `fxmanifest.lua` directly inside each folder.

The error **No supported framework detected** means neither `qb-core` (also provided by `qbx_core`) nor `es_extended` was started before `sd-housing`. Fix the start order.

`sd-housing-towers` needs `ox_lib` and `ox_target`.

## Database Errors

Check that `oxmysql` connects to the intended database and that its user may create tables. `sd-housing` creates every `sd_housing_` table itself at start. Do not drop tables to troubleshoot a permission problem.

## Admin Panel Opens but Nothing Can Be Changed

The panel shows **View only** without the edit ace. Add it and restart the server or re-run your permissions:

```cfg
add_ace group.admin sd_housing.edit allow
```

If `/housingadmin` does not open at all, check that the player is in `Admin.Group` (`group.admin` by default).

## No Houses After Installing

- Run **Import walk-in houses** in `/housingadmin`, or `sdh_walkin_import` in the server console.
- If the import says the pack is not running, start `sd-housing-interiors` before `sd-housing` and check `Walkin.Resource`.
- Houses in a region marked work in progress are closed and not for sale. Open the region on the panel's Overview. See [Regions](./walk-in-houses#regions).

## A House Has No Interior

A house of a region that is work in progress is the house the game built, with no interior. A single house can also be closed from its drawer in the admin panel. Open the region or the house again.

If every house is missing its interior, check that `sd-housing-interiors` is started.

## No Flats, or No Front Desk

- `sd-housing-towers` must be running, with `ox_target`.
- `Apartments.Enabled` and `Apartments.Reception.Enabled` must be `true`.
- The flats are created the first time the server starts with both `sd-housing` and `sd-housing-towers` running, from the files in `Apartments.Files`.

## New Characters Still Get the qbx_properties Apartment Picker

Starter flats need `Apartments.Enabled = true` and `Apartments.Starter.Enabled = true`. `sd-housing` then sets the replicated convar `sd-housing:apartments`, which `qbx_properties` reads to step aside. Make sure `sd-housing` is started.

## No Stash, Garage or Wardrobe

A property only offers what is running:

| Missing | Check |
|---------|-------|
| Stash | `ox_inventory` is started, and a stash point is placed. |
| Garage | A [supported garage script](./keys-locks#garage-scripts) is started, `Points.Garage.Enabled = true`, and the property has a garage point. |
| Wardrobe | `Points.Wardrobe.Event` is the client event of your clothing resource, and a wardrobe point is placed. |

The admin panel's drawer says so when `ox_inventory` or a supported garage script is not running.

## Lock Prompt Does Not Show

- Stand within `Doors.Distance` metres of the door. The floating lock shows within `Doors.Sprite.Range` metres and never through a wall.
- A property's doors are put in the game's door system within `Doors.StreamRange` metres.
- A property made by hand needs its doors picked in its drawer.
- Try `Doors.Prompt = 'textui'` to rule out the sprite.

## Home Panel Is Missing or Cannot Be Used

- `Panel.Enabled` and `Panel.AutoPlace` must be `true` for a panel to be placed automatically. It is placed the first time the owner is inside.
- The panel's model comes from `sd-housing-assets`. Check that it is started.
- Stand within `Panel.Interact.Distance` metres. Without a target resource, use the prompt.
- A panel can be reset with the [`ResetHomePanel`](./developers#resethomepanel) export.

## Decorating: Pieces Are Missing

The Build tab says so when the walls, floors and stairs are missing. They are streamed by `sd-housing-assets`. Check that it is started. After new files were added, run `refresh` in the server console before starting it.

## A Picture Frame Stays Empty

Only `https` links to the hosts in `Decor.Pictures.Hosts` are kept. Add the host, or use one that is listed.

## Shells Are Greyed Out on the Create Page

A shell model shows when a running resource streams it. `sd-housing` does not ship shell models. Start the shell pack that contains the model named in `Interiors.Shells`.

## Phone Alerts or Police Calls Do Not Arrive

The server log says at start which phone and dispatch were selected. If it picked the wrong one, name it in `Security.Phone` or `Security.Dispatch`. For dispatch, check that the police jobs of your server are in `Security.Police` and `Security.DispatchJobs`.

## No Voice on the Intercom

Intercom calls use `pma-voice`. Check that it is started and that `Security.Intercom.Voice` is not `false`.

## Break-ins Do Nothing

- `Security.Burglary.Enabled` must be `true`.
- The player needs an item named in `Burglary.Picks`. Item names must match your inventory.
- Enough police must be on duty (`MinPolice`), and the house must be off its `Cooldown`.
- A house for sale and a player's own house cannot be broken into.
- A reinforced door only takes the items in `Burglary.Reinforced.Picks`.

## The Battering Ram Does Nothing

- The item must be registered as `battering_ram`, or match `Doors.Ram.Item`.
- The player must be on duty in a job from `Doors.Ram.Jobs`, or from `Security.Police` when `Jobs` is `nil`.
- The door must be locked.

## Players Crash After a Restart

Do not restart `sd-housing-assets` with players connected. A resource that streams models under live entities can crash a client when it restarts. Restart `sd-housing` alone for config and script changes.

## Getting Support

Include the versions of all four resources, your framework, target and inventory, exact steps to reproduce, the relevant server and F8 console errors, and the property id or key. Say whether the problem started after an update or a config change. Never include database credentials or license keys in a public ticket.

[Open a support ticket](https://discord.gg/FzPehMQaBQ)
