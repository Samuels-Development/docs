# Walk-in Houses

`sd-housing-interiors` is the walk-in pack: generated interiors inside the game's own houses. Players open the real front door and walk in. There is no teleport and no separate instance, so the windows look out onto the street and the street sees into the house.

## What the Pack Contains

| | Count |
|---|---|
| Walk-in houses | 180 |
| Detached garages | 15 |
| Working garage doors | 25 |
| Houses with a basement | 177 |

The pack lists 195 entries: the 180 houses plus the 15 detached garages, which are entries of their own. The houses are in Mirror Park and South Los Santos (Rancho, Davis, Strawberry, Grove Street and nearby).

Each house carries its own data: porch position, doors, floor area, floor plan, levels and surfaces. `sd-housing` reads it through the pack's exports, so there is nothing to configure per house.

## Importing

Open `/housingadmin` and press **Import walk-in houses**, or run `sdh_walkin_import` in the server console.

- Each house is named after its street and put up for sale.
- Its price is its floor area times `PricePerSqm`, rounded to `RoundTo`, and never below `MinPrice`.
- A detached garage is imported with its house.
- Importing again adds houses that are new and brings the doors and entrances of the others up to date. Owners, keys, prices and names are never touched.

Import again after every update of `sd-housing-interiors`.

## Basements

Most walk-in houses have a basement the size of the house's floor plan, 2.6 m high, reached by stairs from a stairwell in the ground floor. It is part of the house: decorated, finished, locked and keyed with it. The property page and the listing show its size. Nothing can be placed in the stairs.

## Garages

A house's garage comes with it. With `BundleGarages = true` a detached garage is owned, locked and keyed with its house and is never sold on its own. A house with a garage gets a garage point on import, inside the garage and facing out of its door (`qbx_garages`).

A garage door only opens for the people who may enter the house: the owner, a key that opens the doors or the garage, or an admin. The prompt shows on foot within `Doors.Garage.Distance` metres and from a vehicle within `Doors.Garage.Vehicle` metres. Owners can pick another garage door design in decorate mode, see [Decorating](./decorating#garage-doors).

## Regions

The pack's houses are grouped into regions. A region is either open or work in progress. Every house of a region that is work in progress is closed: it is the house the game built, with no interior, nobody gets in and it is not for sale. Owners, keys and decor are kept until the region is opened again.

An admin opens and closes regions on the admin panel's **Overview**. What is chosen there is saved and wins over the config. The `enabled` value in the config is how a region stands until an admin says otherwise.

Default regions:

| Region | Areas | Default |
|--------|-------|---------|
| Mirror Park | `mirr`, `lmesa`, `eastv`, `tatav` | Open |
| Grove Street, Davis, Rancho and Strawberry | `grove`, `davis`, `rancho`, `straw` | Open |
| Vinewood | `hills`, `wvine`, `dtvine` | Work in progress |
| Vespucci Canals | `canals` | Work in progress |
| Everywhere else | every area no other region names | Work in progress |

An area is the part of a house's key after `sdwi_`, for example `mirr` in `sdwi_mirr_04_0`. It is the map file the house is in, which is not always the district its street name suggests.

::: info
The current pack has houses in the first two regions and a few in **Everywhere else**. Open that region on the Overview if you want those houses on the market.
:::

## Open Houses

With `Doors.OpenHouse = true` a house for sale stands unlocked so buyers can look round. It is locked again when it sells. See [Keys & Locks](./keys-locks#door-settings).

## Configuration

`configs/shared/walkin.lua`:

| Option | Default | Description |
|--------|---------|-------------|
| `Resource` | `'sd-housing-interiors'` | The walk-in pack's resource name. |
| `PricePerSqm` | `2200` | A house's price per square metre of floor area. |
| `MinPrice` | `85000` | No house costs less. |
| `RoundTo` | `5000` | Prices are rounded to this. |
| `BundleGarages` | `true` | A detached garage comes with its house. |
| `GaragePrice` | `45000` | What a garage costs when `BundleGarages` is off. |
| `Regions` | see above | Each region: `id`, `label`, `areas` or `rest = true`, and `enabled`. |

See the [full file](./full-config-walkin).
