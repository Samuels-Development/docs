# Teleport Properties & Shell Creator

A property's inside does not have to be where its front door is. Next to the walk-in houses, the tower flats and properties made from doors in the world, a property can be a **teleport property**: its door in the world is an entrance players walk up to and go in at, with a screen fade.

## Kinds of Inside

| Type | Its inside | Where it stands |
|------|------------|-----------------|
| `ipl` | One of GTA's own interiors: Online apartments, the stilt houses and story-mode homes (`Interiors.Ipl`) | Where the game has it |
| `shell` | A shell model from a shell pack (`Interiors.Shells`) | The property's own slot |
| `build` | A shell built in game with the Shell Creator. The property gets its own copy, as its own decor. | The property's own slot |

Everyone inside a property is in a routing bucket of its own (`BucketBase` plus the property's id). One GTA interior therefore serves any number of properties, and households never meet each other inside. Slots are a grid high over the sea (`ShellOrigin`, `ShellSpacing`, `ShellPerRow`), one per shell or built property and one per workshop.

## Making One

In `/housingadmin`, go to **Properties > New property**. Set its name, kind and price, then choose **Its inside**:

| Choice | What you pick |
|--------|---------------|
| In place | A normal property with doors in the world. |
| GTA interior | An interior from a list sorted by tier. |
| Shell | A shell model. Models whose pack is not streamed by a running resource are greyed out. |
| Built | A published Shell Creator shell, drawn as its blueprint. |

The entrance is where the admin stands. A GTA interior's way in is found from the interior's own front door. A shell's way in comes from its config entry, and a built one's from its shell.

The property's drawer gets an **Inside** section: what the inside is, whether its entrance is locked, who is in it now, a button to go in past the lock, and a button to set the way in where you stand. The clutter of a GTA Online apartment (bottles, ashtrays, poles) is switched there too.

## Going In and Out

| Where | Key | Does |
|-------|-----|------|
| At the entrance | `E` | Goes in. When the property is locked to you, it opens the property's menu instead (ring, buy). |
| At the entrance | `G` | The lock and the menu. |
| Inside, at the way in | `E` | Leaves. |
| Inside, at the way in | `G` | The lock, and letting in whoever waits at the door. |

An owned property's entrance is locked unless its household unlocked it. One nobody owns stands open, so a buyer can walk round it first. The doorbell still rings the household's panel and phones.

Inside, everything works as in any property: decorate mode, the stash and wardrobe, the home panel (put up on the wall behind the way in), cameras and the alarm. All of it is drawn only for whoever is in that property's world.

A player who logs out inside comes back at the property's door. A player whose game or the resource restarts goes back in.

## GTA Interiors

`Interiors.Ipl` lists 18 interiors with a label, a tier (`low`, `mid`, `high`, `luxury`) and a suggested price:

- Low-end and mid-range apartments.
- 4 Integrity Way (Apt 28 and 30) and Richard Majestic, Apt 2.
- Eight stilt houses: Wild Oats Drive, North Conker Avenue, Hillcrest Avenue, Whispymound Drive and Mad Wayne Thunder Drive.
- Story-mode homes: the Forum Drive bungalow, the Vespucci Beach apartment, the Sandy Shores trailer, the Whispymound hillside villa and the Rockford Hills mansion.

The interiors that stood where the apartment towers are have been removed from this list, because the towers' own floors are there now.

## Shell Models

`Interiors.Shells` lists 18 shell models with a label, tier, price and entry point. `sd-housing` does not ship these models. A shell shows on the create page when a running resource streams its model. The rest are greyed out.

To add a shell, add an entry with its model name:

```lua
my_shell_model = { label = 'My shell', tier = 'mid', price = 120000, entry = vector4(0.0, 0.0, 0.0, 0.0) },
```

`entry` is where a player stands inside, relative to the model's origin (x, y, z, heading). The admin can set it again from inside when making the property.

## The Shell Creator

The Shell Creator builds interiors in game from decorate mode's pieces: walls with doors, floors, stairs, light fittings and furniture.

### Who May Use It

- Admins with the edit ace, always.
- Anyone with the ace `sd_housing.creator`.
- The jobs in `Creator.Jobs` (`realestate` from grade 0 by default), on duty when `OnDuty = true`.

An author may have up to `Creator.MaxShells` shells (25). Admins have no limit. Only admins make properties from shells.

### The Library

`/shellcreator` opens a library of shells: yours and the published ones, each drawn as its blueprint with a tab per storey. **New shell** starts one from a template, or duplicates an existing shell.

Templates: a blank room, a studio flat, a one-bed apartment, an office suite, a garage, a two-storey house, a penthouse loft and a warehouse.

### The Workshop

Each shell has a workshop: a property of its own in a slot, where its author builds. **Build in its workshop** takes you there. A strip at the foot of the screen shows the shell and what it is made of. `F7` (`Creator.Key`, rebindable in the FiveM key bindings) brings up the tools:

| Tool | Does |
|------|------|
| Build | Opens decorate mode, free of charge in a workshop, including the Rooms tool. |
| Time of day inside | Previewed as the slider moves and kept with the shell. |
| Make where I stand the way in | Sets where players arrive. |
| Start again from a template | Replaces the workshop's contents. |
| Publish | The workshop as it stands becomes the shell's snapshot, and its version goes up. |

The **Rooms** tool lays a floor, four walls and a ceiling in two clicks. It is in every property's decorate mode, not only in workshops.

### Published Shells

A published shell can be picked as a property's inside on the admin page. Each property gets its own copy, and its owner is free to rebuild it in decorate mode. Properties built from a shell before it was published again keep what they were given. New ones get the new version.

### Console

```text
sdh_shells list
sdh_shells templates
sdh_shells new <template> <name>
sdh_shells publish <id>
sdh_shells place <id> <x> <y> <z> <name>
sdh_shells unplace <property>
sdh_shells delete <id>
```

`templates` lays each template out and checks every piece. `place` makes a property for sale built from a published shell at those coordinates.

## Configuration

`configs/shared/interiors.lua`:

| Option | Default | Description |
|--------|---------|-------------|
| `Enabled` | `true` | Turns teleport properties on. |
| `BucketBase` | `41000` | Routing bucket of a property: this plus its id. |
| `AdminBucketBase` | `46000` | Admins setting a property up work in a bucket of their own: this plus their id. |
| `ShellOrigin` | `vector3(-6800.0, -6800.0, 1200.0)` | Where shells and built interiors stand. |
| `ShellSpacing` / `ShellPerRow` | `160.0` / `40` | The slot grid. |
| `PromptDistance` | `1.6` | How near the entrance prompt shows. |
| `FadeMs` | `450` | How long the screen fades. |
| `Ipl` | 18 interiors | GTA's interiors. |
| `Clutter` | | The entity sets an Online flat comes with. |
| `Shells` | 18 models | Shell models from shell packs. |
| `Creator.Enabled` | `true` | Turns the Shell Creator on. |
| `Creator.Command` | `'shellcreator'` | The command. |
| `Creator.Ace` | `'sd_housing.creator'` | The ace that may build shells. |
| `Creator.Jobs` | `{ realestate = 0 }` | Jobs that may build shells, from this grade. `false`: none. |
| `Creator.OnDuty` | `true` | A job only while on duty. |
| `Creator.MaxShells` | `25` | Shells per author. |
| `Creator.WorkshopHalf` | `40.0` | Metres from a workshop's middle it may be built out to (an 80 x 80 m plot). |
| `Creator.Key` | `'F7'` | The key that brings up the tools in a workshop. |

See the [full file](./full-config-interiors).
