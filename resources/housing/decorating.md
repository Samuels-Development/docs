# Decorating & Building

Decorate mode is where a household furnishes and rebuilds a property from the inside. It opens from **Start decorating** on the home panel, or with `/decorate` in the property you stand in (`Decor.Command`).

## Who May Decorate

- The owner always may.
- Keyholders may when `Decor.Keyholders = true`. They pay themselves.
- With `Decor.AdminFree = true`, whoever holds the admin edit ace decorates any property free of charge.

Decor is paid from `Decor.Account`. Removing a piece pays back `Decor.Refund` of what it cost (50 % by default). A property holds up to `Decor.MaxPieces` pieces (350 by default): every item, wall, floor and flight of stairs counts as one.

## Controls

| Tool | Controls |
|------|----------|
| Catalogue | `Tab` puts it away to walk about, and brings it back. `Esc` is done. |
| Furniture | Click a card and it is in your hands. The wheel turns it, a click puts it down. `Shift` + click buys another. `G` for the gizmo, `X` for snap. |
| Walls | Click where a wall starts, click where it ends. The next wall carries on from there. `Shift`: any angle. `Backspace` ends the run. |
| Floors | `PgUp` / `PgDn` sets the level (`Shift`: 50 cm, `Home`: back on the floor), then two corners. **Cut an opening** takes a hole out. |
| Stairs | The flight that reaches the floor above is chosen. `PgUp` / `PgDn` makes it 10 cm taller or shorter, `Shift` + `PgUp` the next floor. |
| Doors | Aim at a wall you built: the doorway snaps along it. Click fits it. `F` the other jamb, `R` turn it round, `Q` single or double, `Space` hold. Aim at a doorway to change its door. `Del` fills it in. |
| Finishes | **Rooms**: pick a finish and a colour for the house's own walls, floor, ceiling and garage. **Doors**: pick a door, then a style. **Windows**: open a window or tick several, then pick glass, frame, grille and treatment. **Apply** buys what is shown. |
| Walking | Aim at anything placed: `E` to edit (move, repaint, another like it, remove), `Del` to remove. Aim at one of the house's doors: `E` to restyle it. |

### Build Camera and House View

| Key | Does |
|-----|------|
| `C` | The build camera: a free camera inside the property. `W` `A` `S` `D` to move, `Space` and `Ctrl` up and down, `Shift` faster. Hold the right mouse button to look around. The mouse cursor aims every tool while it is on. |
| `V` | House view: over the house, one floor at a time, with the walls cut away. |

Both keys can be rebound in the FiveM key bindings. With `Camera.Sandbox = true` house view shows the house copied alone into an empty space high over the map.

## Furniture

The catalogue holds 1,877 pieces of the game's own props in 19 categories, each with a rendered thumbnail and a price: Seating, Tables, Beds, Storage, Lighting, Electronics, Kitchen, Bar, Bathroom, Decor, Plants, Office, Outdoor, Garage, Gym, Seasonal, Party, Contraband and Misc.

131 of them came with newer game builds and are sold only when `sv_enforceGameBuild` is high enough. All of them need 3889.

Four themed sets can be switched off in `CatalogSets`: `criminal`, `holiday`, `party` and `workshop`.

On top of the catalogue file:

- **86 light fittings** head the Lighting category: ceiling lights, pendants, chandeliers, wall lights, floor lamps, table lamps and accent lighting. Each is lit by lights in its own model. Set `Lights.Fixtures = false` to leave them out.
- **Picture frames** in Decor.
- **Safes** at the head of Storage. See [Security](./security#safes).

Labels and prices in `configs/shared/catalog.lua` are yours to edit. See the [full catalogue](./full-config-catalog).

Everything placed can be moved, repainted, copied and removed for the refund share.

### Picture Frames

Hang a frame, paste an image link on its card, and everyone near sees the picture in it. Only `https` links to the hosts in `Pictures.Hosts` are kept. An empty list lets any host through. The property's activity says who hung what.

::: warning
A link shows whatever is at it. Keep `Pictures.Hosts` to hosts you trust.
:::

## Walls, Floors and Stairs

- **Walls** are drawn in two clicks. They snap to wall ends, the house's grid and 15° turns, and reach the ceiling by themselves. 36 styles in `Walls.Styles`, priced per metre.
- **Floors** are laid on any level, so a tall house becomes two storeys. 28 styles in `Floors.Styles`, priced per m². A floor must leave `Floors.Headroom` metres under and over it.
- **Stairs** are chosen to land on the floor above, and the stairwell is cut out for you. Four styles in `Stairs.Styles`, priced per flight, plus `RailPrice` per handrail.
- **Doors** are fitted anywhere into walls you built. They are framed and lock like any door of the house. Unlocked, a door is a push door: walk into it and it swings open, then shuts.

A style left out of the config is not offered.

## Finishes

A walk-in house's own walls, floor, ceiling and garage can be repainted, papered and re-floored. Everything shows live in the room before it is bought. Prices in `Finishes` are per m² of the surface. Putting a surface back as built is free.

The **wall painter** gives any single wall its own look, whole or a stretch of it. It costs `Walls.Styles[style].look` per m². A doorway cut in a built wall costs `Plan.OpeningPrice`.

### Door Styles

Every door of a walk-in house can take another style: a base-game door made to fit each doorway. A door costs `DoorStyles.Price` (650), or its own price in `DoorStyles.Styles`. With `Frames = true` a door's frame can take another finish for `FramePrice`. Putting the door back is free.

### Windows

Every window of a walk-in house is restyled from **Finishes > Windows**, one at a time or several at once:

| Part | Choices |
|------|---------|
| Glass | 37, including tints, a one-way mirror, frosted, fogged, reeded, rain, leaded, etched, art deco and stained |
| Frame | 12 finishes: paints, oak, walnut, brass, steel, bronze |
| Grille | 11, including Georgian, colonial, prairie, diamond, sunburst and security bars |
| Treatment | 49: roller, Roman, venetian and vertical blinds, curtains, sheers and lace, café curtains and plantation shutters |

Each is made to the window's size and priced by the window's m² (a frame by the metre round it). Anyone in the house opens and closes what hangs at a window by aiming at it, or with a prompt when no target resource runs.

With a walk-in pack built for it, a window can also be walled up (`Windows.Fill` per m²) and a new one put in along the outer walls (`Windows.Open`).

### Garage Doors

Every garage door of the walk-in pack takes one of 12 designs, sectional and roller, from **Finishes > Doors**. A painted design takes any colour of the paint chart. Doors open and close the same for every player.

Until its owner picks one, a door shows `GarageDoors.Default`: `'mixed'` (a sectional design for each door), `'stock'` (the pack's own) or one design's key for all. The same design in another colour costs `Repaint`.

### Sliding Doors, Railing and Joinery

- **Sliding balcony doors** of walk-in houses take another design from Finishes > Doors (`SlidingDoors`).
- **The railing** round a walk-in house's basement stairs takes another style from Finishes > Railing, priced per metre (`Railing`).
- **Joinery** from Finishes > Joinery: stair dressing, mouldings (skirting, cornice, dado and picture rails) and casings round doors and windows (`Joinery`).

## What a Sale Does to the Decor

`Decor.OnSale` decides what happens when a property is sold back to the market:

| Value | Result |
|-------|--------|
| `'refund'` | Decor is removed and the refund share is paid to the seller. Default. |
| `'keep'` | Decor stays for the next owner. |
| `'clear'` | Decor is removed, nothing is paid back. |

## Flats and Teleport Properties

A tower flat is decorated like a walk-in house, with decor held to the flat's own walls. See [Apartment Towers](./apartments#decorating-a-flat). A teleport property is decorated inside its own world. In a property whose shape is not known (made by hand), decor may go within `Decor.Radius` metres of the entrance.

Restyling windows, garage doors, sliding doors, the basement railing and joinery applies to the walk-in houses.

## Configuration

`configs/shared/decor.lua`:

| Option | Default | Description |
|--------|---------|-------------|
| `Enabled` | `true` | Turns decorating on. |
| `Command` | `'decorate'` | Opens and closes decorate mode. `false`: from the home panel only. |
| `Keyholders` | `false` | Keyholders may decorate too. |
| `AdminFree` | `true` | Admins with the edit ace decorate any property for free. |
| `Account` | `'bank'` | What decor is paid from. |
| `Refund` | `0.5` | Share that comes back when a piece is removed. |
| `OnSale` | `'refund'` | `'refund'`, `'keep'` or `'clear'`. |
| `MaxPieces` | `350` | Pieces per property. |
| `StreamDistance` | `70.0` | Metres from a property its decor is spawned. |
| `Radius` | `22.0` | Metres from the entrance decor may go in a hand-made property. |
| `BoxMargin` | `0.6` | Metres a walk-in house's box is grown by. |
| `ForceRooms` | `true` | Put every spawned piece in the room of the interior it stands in. |
| `Lights.Max` | `12` | Catalogue lamps lit at once, the nearest to you. |
| `Lights.Fixtures` | `true` | The 86 light fittings. |
| `Lights.Shadows` | `true` | Light fittings cast shadows. `false` helps FPS in rooms with many lamps, but light passes through walls. |
| `Lights.ShadowCommand` | `'lampshadows'` | A player's own switch for lamp shadows. `false` for no command. |
| `Camera` | | The build camera and house view: speeds, field of view, the sandbox. |
| `Walls` | | `MaxLength`, `Snap`, `Angle` and `Styles`. |
| `Floors` | | `MaxSize`, `Grid`, `Headroom` and `Styles`. |
| `Stairs` | | `RailPrice` and `Styles`. |
| `PaintPrice` | `0` | Repainting something already placed. |
| `Finishes` | | `Enabled`, and prices per m² for `Wall`, `Floor` and `Ceiling`. |
| `Plan` | | The wall painter: `Enabled` and `OpeningPrice` (250). |
| `Pictures` | | `Enabled`, `Hosts`, `MaxLength`, `Range`, `Resolution`. |
| `DoorStyles` | | `Enabled`, `Price`, `Styles`, `Frames`, `FramePrice`. |
| `Windows` | | `Enabled`, `PriceScale`, `Prices`, `Disabled`, `Fill`, `Open`. |
| `Railing` | | `Enabled`, `PriceScale`, `Prices`. |
| `GarageDoors` | | `Enabled`, `Default`, `PriceScale`, `Prices`, `Disabled`, `Repaint`. |
| `SlidingDoors` | | `Enabled`, `Default`, `Wide`, `WideFrom`, `PriceScale`, `Prices`, `Disabled`. |
| `Joinery` | | `Enabled`, `PriceScale`, `Stairs`, `Mouldings`, `Casings`. |

See the [full file](./full-config-decor).
