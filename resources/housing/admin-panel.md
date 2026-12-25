# Admin Panel

The admin panel (`/housingadmin`) is where staff import houses, make properties, set owners and keys, open and close regions and read the log.

## Permissions

| Access | Who | Setting |
|--------|-----|---------|
| Open the panel and change things | `group.admin` | `Admin.Group` |
| Open the panel and look only | Nobody by default | `Admin.ViewGroup`, for example `'group.mod'` |
| Every change | Whoever holds `sd_housing.edit` | `Admin.EditAce` |

Grant the edit ace in your permissions:

```cfg
add_ace group.admin sd_housing.edit allow
```

To let another group edit, add the ace to it as well. A user without the edit ace sees the panel as view only.

With `Admin.OpenAnyDoor = true` whoever holds the edit ace may turn any lock in the world, not only from the panel. With `Decor.AdminFree = true` they also decorate any property free of charge.

## Overview

The Overview shows the server's properties at a glance, with the rules from the config that shape them: how many properties a character may own, the sell-back share, whether a property for sale stands unlocked, whether doors lock on purchase and whether a detached garage comes with its house.

From the Overview an admin can:

- **Import walk-in houses**. See [Walk-in Houses](./walk-in-houses#importing).
- Open a **walk-in region** or mark it work in progress. See [Regions](./walk-in-houses#regions).
- **Lock every door** or **unlock every door** on every property.

## Properties

A searchable list of every property. Search by name, key, owner or keyholder, and filter by All, For sale, Owned, Garages, No garage or Closed. Each property opens in a drawer:

| Section | What an admin does there |
|---------|--------------------------|
| Sale | Status and price. A garage that comes with a house is sold with it. |
| Owner | Set the owner from the players online or by identifier (the citizenid on Qbox and QBCore), or take the property back. |
| Keys | Give a key, or take one back. |
| Doors | Pick the property's doors from the world, and turn their locks. |
| Garage | See where the garage is and teleport to it. Move it with a see-through car (aim, turn it with the wheel, click to park) or type the coordinates. Reset it to the pack's spot, or remove it. |
| Inside | Place or remove the stash and wardrobe points. |
| Decor | See the pieces and what they cost, and clear the decor. |
| Entrance | Move the entrance: where the property's prompt for buying, its menu and the doorbell is. |
| Walk-in house | Close one house or open it again, and take its basement away or give it back. |
| Listing photo | Take, retake or remove the photo. See [Listing Photos](./realtor#listing-photos). |

A teleport property also has an **Inside** section for its interior. See [Teleport Properties](./shell-creator#making-one).

**Photograph listings** at the top of the tab photographs every listing, or only the ones without a photo.

### Making a Property by Hand

1. Stand at the building's door.
2. Open `/housingadmin` and choose **Add a property here**. Set its name, kind and price.
3. Open its drawer and pick its doors: aim at a door and press `E`. A double door takes both leaves.
4. Place its stash and wardrobe points, and its garage, if you want them.

Deleting a property removes it with its owner and keys. Its log stays.

## Map

Every house on the map of San Andreas, satellite or atlas. Each house is a dot coloured by whether it is owned, for sale or held back, with its garages tied to it. Picking a house shows who owns it, its keys and its locks, and leads on to its drawer.

## Doors

Every lock on the server in one list.

## Log

What staff and players changed. The tab loads the last `Admin.LogLimit` entries (300 by default).

## Apartments

Tower flats have their own admin command, `/apartment`. See [Apartment Towers](./apartments#the-apartment-command).

## Configuration

See the [Admin table](./configuration#admin) and the [full file](./full-config-admin).
