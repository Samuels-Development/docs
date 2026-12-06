---
title: Installation
description: Dependencies, database, phone items, and convars for setting up the phone.
---

# Installation

## Download

There are two ways to get the phone. Pick **one**. If you are not sure, use the Release.

### Recommended: the Release (already built, ready to drop in)

This is what almost everyone should use. It is the phone fully built, with nothing left to compile. Just download, unzip, and drop it in.

1. Go to the [Releases page](https://github.com/Samuels-Development/sd-phone/releases).
2. Open the latest release, expand **Assets**, and download the file named `sd-phone.zip`.
3. Unzip it. You get a folder called `sd-phone`. Drop that folder into your server's `resources`.
4. Skip the rest of this section and continue with [Dependencies](#dependencies) below.

::: danger Download `sd-phone.zip`, NOT "Source code (zip)"
Every release also shows a **Source code (zip)** / **Source code (tar.gz)** link. That one is **not built** and the phone will open to a blank black screen if you use it. Only download the asset named `sd-phone.zip`. If you genuinely want to edit the code, read the next part.
:::

### Building from source (only if you want to edit the code)

The **Source code** download and `git clone` give you the raw project. They do **not** include the built phone screen (the `web/build` folder), so if you drop them in as-is the phone opens to a blank screen. You have to build it once yourself. It is easy, just follow these steps exactly.

**First, install Node.js.** Download it from [nodejs.org](https://nodejs.org) and install the **LTS** version (the big green button). This gives you the `npm` command used below. After installing, close and reopen any terminal you had open.

**Then build the phone:**

1. Get the source: either download the ZIP from the [repo](https://github.com/Samuels-Development/sd-phone) (green **Code** button > **Download ZIP**) and unzip it, or run `git clone https://github.com/Samuels-Development/sd-phone.git`.
2. If you downloaded the ZIP, the folder is named `sd-phone-main`. **Rename it to `sd-phone`**, or the resource will not start in-game.
3. Open a terminal **inside the `web` folder** of the resource. On Windows, any of these works, pick whatever is easiest:
   - **Copy the path and `cd` to it (easiest):** find the `web` folder inside `sd-phone`, right-click it and choose **Copy as path** (this copies the path with quotes already added). Open **Command Prompt** or **PowerShell**, type `cd ` (with a space after it), paste the path, and press Enter. Example: `cd "C:\FiveM\resources\sd-phone\web"`.
   - Or open the `web` folder in File Explorer, click the address bar, type `cmd`, and press Enter.
   - Or right-click inside the `web` folder and choose **Open in Terminal**.

   You are in the right place when the terminal line ends with `...\sd-phone\web>`.
4. Run these two commands, one at a time, waiting for each to finish:

```sh
npm install
npm run build
```

5. When the second command prints something like `built in 6.07s`, you are done. A new `web/build` folder has appeared. That is the compiled phone.
6. Drop the whole `sd-phone` folder into your server's `resources` and continue with [Dependencies](#dependencies).

::: tip Edited the code later? Rebuild.
Every time you change the phone's files, run `npm run build` again inside the `web` folder. The server loads the compiled `web/build` folder, not your raw source edits, so nothing changes in-game until you rebuild.
:::

::: warning Phone screen is blank or black?
This almost always means the `web/build` folder is missing, because the build was skipped or the "Source code" zip was used. Build it with the steps above, or just download the Release zip instead.
:::

## Dependencies

Hard requirements, both must start before the phone:

| Resource | Purpose |
|---|---|
| [ox_lib](https://github.com/CommunityOx/ox_lib) | require loader, callbacks, notifications |
| [oxmysql](https://github.com/CommunityOx/oxmysql) | database access |
| [sd-phone-props](https://github.com/Samuels-Development/sd-phone-props) | streams the in-hand phone models, one per frame colour |

The phone auto-detects the running framework (qb-core, qbx_core, ESX, ox_core, ND) and whichever inventory, banking, housing, garage, and voice resources are installed; there is nothing to configure for the common setups, ND included. Only ox_core needs a step: map your group types to jobs and gangs in `configs/framework.lua`. Calls and the Radio app carry audio over pma-voice.

## <span class="step-num">1</span> Add the Resource

Place `sd-phone` and [`sd-phone-props`](https://github.com/Samuels-Development/sd-phone-props) in your resources folder and ensure them after the dependencies:

```cfg
ensure ox_lib
ensure oxmysql
ensure sd-phone-props
ensure sd-phone
```

::: tip No SQL to import
Database tables create themselves on first boot. The only SQL on this page is the ESX item list below, and that is for your inventory, not the phone.
:::

## <span class="step-num">2</span> Add Items

Register one item per phone you want on your server. The item decides what the phone is: its frame colour, whether it folds, and which design it has.

| Item | What it is |
| --- | --- |
| `phone_<colour>` | the regular phone |
| `phone_fold_<colour>` | the foldable: a hinge down the back, and it opens to twice the width |
| `phone_slate_<colour>` | the Slate design: flat sides and a camera bar |
| `phone_slate_fold_<colour>` | the Slate foldable |

There are 41 colours, so 164 items in all. Add as many or as few as you like; a phone that is not in your inventory simply cannot be given. The blocks below hold every item, grouped by kind, with the phone case item at the end; copy the whole block or just the groups you want. The same lists as files:

<a href="/configs/sd-phone-items-ox.lua" download class="download-link">ox_inventory: all items</a>
<a href="/configs/sd-phone-items-qb.lua" download class="download-link">qb-core / qbx_core: all items</a>
<a href="/configs/sd-phone-items-esx.sql" download class="download-link">ESX: all items (SQL)</a>

::: tip Which version has what
Release 1.1.0 has the first eight regular colours. The other colours, the foldable and Slate items and [phone cases](#phone-cases) are on the `main` branch and ship with the next release. Trimming the list is done in `Items` in `configs/phone.lua`.
:::

::: code-group

<<< @/public/configs/sd-phone-items-ox.lua{lua} [ox_inventory]

<<< @/public/configs/sd-phone-items-qb.lua{lua} [qb-core / qbx_core]

<<< @/public/configs/sd-phone-items-esx.sql{sql} [ESX]

:::

::: tip ESX without a separate inventory: this is done for you
ESX keeps its items in the `items` table, and an item missing from it can never be given or used. On ESX with no separate inventory resource, sd-phone adds the missing phone rows at boot and refreshes ESX's catalogue in place, no restart needed. To do it yourself instead, set `SeedEsxItems = false` in `configs/phone.lua` and import `sql/esx_items.sql`. Servers running ox_inventory, qs, tgiann or codem are untouched: add the items to that inventory as above.
:::

Players can also open the phone with a keybind (<kbd>F1</kbd> by default), which still needs one of these items. The **Racing** app is unlocked separately by a `racing_usb` item, used up when it is used: take the `requires` out of its row in `configs/apps.lua` to give it to everyone.

## <span class="step-num">3</span> Add Item Images

Copy the item icons from sd-phone's `images/` folder into your inventory's image folder (`ox_inventory/web/images/`, `qb-inventory/html/images/`, and so on). You can also download them directly from the container below.

<ItemImageGrid
  title="Phone Item Images"
  zipName="sd-phone-images"
  :images="[
    { src: '/items/phone/phone_black.png', name: 'phone_black.png', alt: 'Black Phone' },
    { src: '/items/phone/phone_blue.png', name: 'phone_blue.png', alt: 'Blue Phone' },
    { src: '/items/phone/phone_green.png', name: 'phone_green.png', alt: 'Green Phone' },
    { src: '/items/phone/phone_orange.png', name: 'phone_orange.png', alt: 'Orange Phone' },
    { src: '/items/phone/phone_pink.png', name: 'phone_pink.png', alt: 'Pink Phone' },
    { src: '/items/phone/phone_purple.png', name: 'phone_purple.png', alt: 'Purple Phone' },
    { src: '/items/phone/phone_red.png', name: 'phone_red.png', alt: 'Red Phone' },
    { src: '/items/phone/phone_yellow.png', name: 'phone_yellow.png', alt: 'Yellow Phone' },
    { src: '/items/phone/phone_white.png', name: 'phone_white.png', alt: 'White Phone' },
    { src: '/items/phone/phone_silver.png', name: 'phone_silver.png', alt: 'Silver Phone' },
    { src: '/items/phone/phone_graphite.png', name: 'phone_graphite.png', alt: 'Graphite Phone' },
    { src: '/items/phone/phone_titanium.png', name: 'phone_titanium.png', alt: 'Titanium Phone' },
    { src: '/items/phone/phone_gold.png', name: 'phone_gold.png', alt: 'Gold Phone' },
    { src: '/items/phone/phone_rosegold.png', name: 'phone_rosegold.png', alt: 'Rose Gold Phone' },
    { src: '/items/phone/phone_bronze.png', name: 'phone_bronze.png', alt: 'Bronze Phone' },
    { src: '/items/phone/phone_mocha.png', name: 'phone_mocha.png', alt: 'Mocha Phone' },
    { src: '/items/phone/phone_cream.png', name: 'phone_cream.png', alt: 'Cream Phone' },
    { src: '/items/phone/phone_burgundy.png', name: 'phone_burgundy.png', alt: 'Burgundy Phone' },
    { src: '/items/phone/phone_coral.png', name: 'phone_coral.png', alt: 'Coral Phone' },
    { src: '/items/phone/phone_peach.png', name: 'phone_peach.png', alt: 'Peach Phone' },
    { src: '/items/phone/phone_lime.png', name: 'phone_lime.png', alt: 'Lime Phone' },
    { src: '/items/phone/phone_mint.png', name: 'phone_mint.png', alt: 'Mint Phone' },
    { src: '/items/phone/phone_sage.png', name: 'phone_sage.png', alt: 'Sage Phone' },
    { src: '/items/phone/phone_forest.png', name: 'phone_forest.png', alt: 'Forest Phone' },
    { src: '/items/phone/phone_teal.png', name: 'phone_teal.png', alt: 'Teal Phone' },
    { src: '/items/phone/phone_cyan.png', name: 'phone_cyan.png', alt: 'Cyan Phone' },
    { src: '/items/phone/phone_skyblue.png', name: 'phone_skyblue.png', alt: 'Sky Blue Phone' },
    { src: '/items/phone/phone_navy.png', name: 'phone_navy.png', alt: 'Navy Phone' },
    { src: '/items/phone/phone_indigo.png', name: 'phone_indigo.png', alt: 'Indigo Phone' },
    { src: '/items/phone/phone_lavender.png', name: 'phone_lavender.png', alt: 'Lavender Phone' },
    { src: '/items/phone/phone_magenta.png', name: 'phone_magenta.png', alt: 'Magenta Phone' },
    { src: '/items/phone/phone_rose.png', name: 'phone_rose.png', alt: 'Rose Phone' },
    { src: '/items/phone/phone_jetblack.png', name: 'phone_jetblack.png', alt: 'Jet Black Phone' },
    { src: '/items/phone/phone_pearl.png', name: 'phone_pearl.png', alt: 'Pearl Phone' },
    { src: '/items/phone/phone_ruby.png', name: 'phone_ruby.png', alt: 'Ruby Phone' },
    { src: '/items/phone/phone_sapphire.png', name: 'phone_sapphire.png', alt: 'Sapphire Phone' },
    { src: '/items/phone/phone_blackgold.png', name: 'phone_blackgold.png', alt: 'Black & Gold Phone' },
    { src: '/items/phone/phone_whitegold.png', name: 'phone_whitegold.png', alt: 'White & Gold Phone' },
    { src: '/items/phone/phone_leather_brown.png', name: 'phone_leather_brown.png', alt: 'Brown Leather Phone' },
    { src: '/items/phone/phone_leather_black.png', name: 'phone_leather_black.png', alt: 'Black Leather Phone' },
    { src: '/items/phone/phone_leather_tan.png', name: 'phone_leather_tan.png', alt: 'Tan Leather Phone' },
    { src: '/items/phone/phone_fold_black.png', name: 'phone_fold_black.png', alt: 'Foldable Black Phone' },
    { src: '/items/phone/phone_fold_blue.png', name: 'phone_fold_blue.png', alt: 'Foldable Blue Phone' },
    { src: '/items/phone/phone_fold_green.png', name: 'phone_fold_green.png', alt: 'Foldable Green Phone' },
    { src: '/items/phone/phone_fold_orange.png', name: 'phone_fold_orange.png', alt: 'Foldable Orange Phone' },
    { src: '/items/phone/phone_fold_pink.png', name: 'phone_fold_pink.png', alt: 'Foldable Pink Phone' },
    { src: '/items/phone/phone_fold_purple.png', name: 'phone_fold_purple.png', alt: 'Foldable Purple Phone' },
    { src: '/items/phone/phone_fold_red.png', name: 'phone_fold_red.png', alt: 'Foldable Red Phone' },
    { src: '/items/phone/phone_fold_yellow.png', name: 'phone_fold_yellow.png', alt: 'Foldable Yellow Phone' },
    { src: '/items/phone/phone_fold_white.png', name: 'phone_fold_white.png', alt: 'Foldable White Phone' },
    { src: '/items/phone/phone_fold_silver.png', name: 'phone_fold_silver.png', alt: 'Foldable Silver Phone' },
    { src: '/items/phone/phone_fold_graphite.png', name: 'phone_fold_graphite.png', alt: 'Foldable Graphite Phone' },
    { src: '/items/phone/phone_fold_titanium.png', name: 'phone_fold_titanium.png', alt: 'Foldable Titanium Phone' },
    { src: '/items/phone/phone_fold_gold.png', name: 'phone_fold_gold.png', alt: 'Foldable Gold Phone' },
    { src: '/items/phone/phone_fold_rosegold.png', name: 'phone_fold_rosegold.png', alt: 'Foldable Rose Gold Phone' },
    { src: '/items/phone/phone_fold_bronze.png', name: 'phone_fold_bronze.png', alt: 'Foldable Bronze Phone' },
    { src: '/items/phone/phone_fold_mocha.png', name: 'phone_fold_mocha.png', alt: 'Foldable Mocha Phone' },
    { src: '/items/phone/phone_fold_cream.png', name: 'phone_fold_cream.png', alt: 'Foldable Cream Phone' },
    { src: '/items/phone/phone_fold_burgundy.png', name: 'phone_fold_burgundy.png', alt: 'Foldable Burgundy Phone' },
    { src: '/items/phone/phone_fold_coral.png', name: 'phone_fold_coral.png', alt: 'Foldable Coral Phone' },
    { src: '/items/phone/phone_fold_peach.png', name: 'phone_fold_peach.png', alt: 'Foldable Peach Phone' },
    { src: '/items/phone/phone_fold_lime.png', name: 'phone_fold_lime.png', alt: 'Foldable Lime Phone' },
    { src: '/items/phone/phone_fold_mint.png', name: 'phone_fold_mint.png', alt: 'Foldable Mint Phone' },
    { src: '/items/phone/phone_fold_sage.png', name: 'phone_fold_sage.png', alt: 'Foldable Sage Phone' },
    { src: '/items/phone/phone_fold_forest.png', name: 'phone_fold_forest.png', alt: 'Foldable Forest Phone' },
    { src: '/items/phone/phone_fold_teal.png', name: 'phone_fold_teal.png', alt: 'Foldable Teal Phone' },
    { src: '/items/phone/phone_fold_cyan.png', name: 'phone_fold_cyan.png', alt: 'Foldable Cyan Phone' },
    { src: '/items/phone/phone_fold_skyblue.png', name: 'phone_fold_skyblue.png', alt: 'Foldable Sky Blue Phone' },
    { src: '/items/phone/phone_fold_navy.png', name: 'phone_fold_navy.png', alt: 'Foldable Navy Phone' },
    { src: '/items/phone/phone_fold_indigo.png', name: 'phone_fold_indigo.png', alt: 'Foldable Indigo Phone' },
    { src: '/items/phone/phone_fold_lavender.png', name: 'phone_fold_lavender.png', alt: 'Foldable Lavender Phone' },
    { src: '/items/phone/phone_fold_magenta.png', name: 'phone_fold_magenta.png', alt: 'Foldable Magenta Phone' },
    { src: '/items/phone/phone_fold_rose.png', name: 'phone_fold_rose.png', alt: 'Foldable Rose Phone' },
    { src: '/items/phone/phone_fold_jetblack.png', name: 'phone_fold_jetblack.png', alt: 'Foldable Jet Black Phone' },
    { src: '/items/phone/phone_fold_pearl.png', name: 'phone_fold_pearl.png', alt: 'Foldable Pearl Phone' },
    { src: '/items/phone/phone_fold_ruby.png', name: 'phone_fold_ruby.png', alt: 'Foldable Ruby Phone' },
    { src: '/items/phone/phone_fold_sapphire.png', name: 'phone_fold_sapphire.png', alt: 'Foldable Sapphire Phone' },
    { src: '/items/phone/phone_fold_blackgold.png', name: 'phone_fold_blackgold.png', alt: 'Foldable Black & Gold Phone' },
    { src: '/items/phone/phone_fold_whitegold.png', name: 'phone_fold_whitegold.png', alt: 'Foldable White & Gold Phone' },
    { src: '/items/phone/phone_fold_leather_brown.png', name: 'phone_fold_leather_brown.png', alt: 'Foldable Brown Leather Phone' },
    { src: '/items/phone/phone_fold_leather_black.png', name: 'phone_fold_leather_black.png', alt: 'Foldable Black Leather Phone' },
    { src: '/items/phone/phone_fold_leather_tan.png', name: 'phone_fold_leather_tan.png', alt: 'Foldable Tan Leather Phone' },
    { src: '/items/phone/phone_slate_black.png', name: 'phone_slate_black.png', alt: 'Black Slate Phone' },
    { src: '/items/phone/phone_slate_blue.png', name: 'phone_slate_blue.png', alt: 'Blue Slate Phone' },
    { src: '/items/phone/phone_slate_green.png', name: 'phone_slate_green.png', alt: 'Green Slate Phone' },
    { src: '/items/phone/phone_slate_orange.png', name: 'phone_slate_orange.png', alt: 'Orange Slate Phone' },
    { src: '/items/phone/phone_slate_pink.png', name: 'phone_slate_pink.png', alt: 'Pink Slate Phone' },
    { src: '/items/phone/phone_slate_purple.png', name: 'phone_slate_purple.png', alt: 'Purple Slate Phone' },
    { src: '/items/phone/phone_slate_red.png', name: 'phone_slate_red.png', alt: 'Red Slate Phone' },
    { src: '/items/phone/phone_slate_yellow.png', name: 'phone_slate_yellow.png', alt: 'Yellow Slate Phone' },
    { src: '/items/phone/phone_slate_white.png', name: 'phone_slate_white.png', alt: 'White Slate Phone' },
    { src: '/items/phone/phone_slate_silver.png', name: 'phone_slate_silver.png', alt: 'Silver Slate Phone' },
    { src: '/items/phone/phone_slate_graphite.png', name: 'phone_slate_graphite.png', alt: 'Graphite Slate Phone' },
    { src: '/items/phone/phone_slate_titanium.png', name: 'phone_slate_titanium.png', alt: 'Titanium Slate Phone' },
    { src: '/items/phone/phone_slate_gold.png', name: 'phone_slate_gold.png', alt: 'Gold Slate Phone' },
    { src: '/items/phone/phone_slate_rosegold.png', name: 'phone_slate_rosegold.png', alt: 'Rose Gold Slate Phone' },
    { src: '/items/phone/phone_slate_bronze.png', name: 'phone_slate_bronze.png', alt: 'Bronze Slate Phone' },
    { src: '/items/phone/phone_slate_mocha.png', name: 'phone_slate_mocha.png', alt: 'Mocha Slate Phone' },
    { src: '/items/phone/phone_slate_cream.png', name: 'phone_slate_cream.png', alt: 'Cream Slate Phone' },
    { src: '/items/phone/phone_slate_burgundy.png', name: 'phone_slate_burgundy.png', alt: 'Burgundy Slate Phone' },
    { src: '/items/phone/phone_slate_coral.png', name: 'phone_slate_coral.png', alt: 'Coral Slate Phone' },
    { src: '/items/phone/phone_slate_peach.png', name: 'phone_slate_peach.png', alt: 'Peach Slate Phone' },
    { src: '/items/phone/phone_slate_lime.png', name: 'phone_slate_lime.png', alt: 'Lime Slate Phone' },
    { src: '/items/phone/phone_slate_mint.png', name: 'phone_slate_mint.png', alt: 'Mint Slate Phone' },
    { src: '/items/phone/phone_slate_sage.png', name: 'phone_slate_sage.png', alt: 'Sage Slate Phone' },
    { src: '/items/phone/phone_slate_forest.png', name: 'phone_slate_forest.png', alt: 'Forest Slate Phone' },
    { src: '/items/phone/phone_slate_teal.png', name: 'phone_slate_teal.png', alt: 'Teal Slate Phone' },
    { src: '/items/phone/phone_slate_cyan.png', name: 'phone_slate_cyan.png', alt: 'Cyan Slate Phone' },
    { src: '/items/phone/phone_slate_skyblue.png', name: 'phone_slate_skyblue.png', alt: 'Sky Blue Slate Phone' },
    { src: '/items/phone/phone_slate_navy.png', name: 'phone_slate_navy.png', alt: 'Navy Slate Phone' },
    { src: '/items/phone/phone_slate_indigo.png', name: 'phone_slate_indigo.png', alt: 'Indigo Slate Phone' },
    { src: '/items/phone/phone_slate_lavender.png', name: 'phone_slate_lavender.png', alt: 'Lavender Slate Phone' },
    { src: '/items/phone/phone_slate_magenta.png', name: 'phone_slate_magenta.png', alt: 'Magenta Slate Phone' },
    { src: '/items/phone/phone_slate_rose.png', name: 'phone_slate_rose.png', alt: 'Rose Slate Phone' },
    { src: '/items/phone/phone_slate_jetblack.png', name: 'phone_slate_jetblack.png', alt: 'Jet Black Slate Phone' },
    { src: '/items/phone/phone_slate_pearl.png', name: 'phone_slate_pearl.png', alt: 'Pearl Slate Phone' },
    { src: '/items/phone/phone_slate_ruby.png', name: 'phone_slate_ruby.png', alt: 'Ruby Slate Phone' },
    { src: '/items/phone/phone_slate_sapphire.png', name: 'phone_slate_sapphire.png', alt: 'Sapphire Slate Phone' },
    { src: '/items/phone/phone_slate_blackgold.png', name: 'phone_slate_blackgold.png', alt: 'Black & Gold Slate Phone' },
    { src: '/items/phone/phone_slate_whitegold.png', name: 'phone_slate_whitegold.png', alt: 'White & Gold Slate Phone' },
    { src: '/items/phone/phone_slate_leather_brown.png', name: 'phone_slate_leather_brown.png', alt: 'Brown Leather Slate Phone' },
    { src: '/items/phone/phone_slate_leather_black.png', name: 'phone_slate_leather_black.png', alt: 'Black Leather Slate Phone' },
    { src: '/items/phone/phone_slate_leather_tan.png', name: 'phone_slate_leather_tan.png', alt: 'Tan Leather Slate Phone' },
    { src: '/items/phone/phone_slate_fold_black.png', name: 'phone_slate_fold_black.png', alt: 'Foldable Black Slate Phone' },
    { src: '/items/phone/phone_slate_fold_blue.png', name: 'phone_slate_fold_blue.png', alt: 'Foldable Blue Slate Phone' },
    { src: '/items/phone/phone_slate_fold_green.png', name: 'phone_slate_fold_green.png', alt: 'Foldable Green Slate Phone' },
    { src: '/items/phone/phone_slate_fold_orange.png', name: 'phone_slate_fold_orange.png', alt: 'Foldable Orange Slate Phone' },
    { src: '/items/phone/phone_slate_fold_pink.png', name: 'phone_slate_fold_pink.png', alt: 'Foldable Pink Slate Phone' },
    { src: '/items/phone/phone_slate_fold_purple.png', name: 'phone_slate_fold_purple.png', alt: 'Foldable Purple Slate Phone' },
    { src: '/items/phone/phone_slate_fold_red.png', name: 'phone_slate_fold_red.png', alt: 'Foldable Red Slate Phone' },
    { src: '/items/phone/phone_slate_fold_yellow.png', name: 'phone_slate_fold_yellow.png', alt: 'Foldable Yellow Slate Phone' },
    { src: '/items/phone/phone_slate_fold_white.png', name: 'phone_slate_fold_white.png', alt: 'Foldable White Slate Phone' },
    { src: '/items/phone/phone_slate_fold_silver.png', name: 'phone_slate_fold_silver.png', alt: 'Foldable Silver Slate Phone' },
    { src: '/items/phone/phone_slate_fold_graphite.png', name: 'phone_slate_fold_graphite.png', alt: 'Foldable Graphite Slate Phone' },
    { src: '/items/phone/phone_slate_fold_titanium.png', name: 'phone_slate_fold_titanium.png', alt: 'Foldable Titanium Slate Phone' },
    { src: '/items/phone/phone_slate_fold_gold.png', name: 'phone_slate_fold_gold.png', alt: 'Foldable Gold Slate Phone' },
    { src: '/items/phone/phone_slate_fold_rosegold.png', name: 'phone_slate_fold_rosegold.png', alt: 'Foldable Rose Gold Slate Phone' },
    { src: '/items/phone/phone_slate_fold_bronze.png', name: 'phone_slate_fold_bronze.png', alt: 'Foldable Bronze Slate Phone' },
    { src: '/items/phone/phone_slate_fold_mocha.png', name: 'phone_slate_fold_mocha.png', alt: 'Foldable Mocha Slate Phone' },
    { src: '/items/phone/phone_slate_fold_cream.png', name: 'phone_slate_fold_cream.png', alt: 'Foldable Cream Slate Phone' },
    { src: '/items/phone/phone_slate_fold_burgundy.png', name: 'phone_slate_fold_burgundy.png', alt: 'Foldable Burgundy Slate Phone' },
    { src: '/items/phone/phone_slate_fold_coral.png', name: 'phone_slate_fold_coral.png', alt: 'Foldable Coral Slate Phone' },
    { src: '/items/phone/phone_slate_fold_peach.png', name: 'phone_slate_fold_peach.png', alt: 'Foldable Peach Slate Phone' },
    { src: '/items/phone/phone_slate_fold_lime.png', name: 'phone_slate_fold_lime.png', alt: 'Foldable Lime Slate Phone' },
    { src: '/items/phone/phone_slate_fold_mint.png', name: 'phone_slate_fold_mint.png', alt: 'Foldable Mint Slate Phone' },
    { src: '/items/phone/phone_slate_fold_sage.png', name: 'phone_slate_fold_sage.png', alt: 'Foldable Sage Slate Phone' },
    { src: '/items/phone/phone_slate_fold_forest.png', name: 'phone_slate_fold_forest.png', alt: 'Foldable Forest Slate Phone' },
    { src: '/items/phone/phone_slate_fold_teal.png', name: 'phone_slate_fold_teal.png', alt: 'Foldable Teal Slate Phone' },
    { src: '/items/phone/phone_slate_fold_cyan.png', name: 'phone_slate_fold_cyan.png', alt: 'Foldable Cyan Slate Phone' },
    { src: '/items/phone/phone_slate_fold_skyblue.png', name: 'phone_slate_fold_skyblue.png', alt: 'Foldable Sky Blue Slate Phone' },
    { src: '/items/phone/phone_slate_fold_navy.png', name: 'phone_slate_fold_navy.png', alt: 'Foldable Navy Slate Phone' },
    { src: '/items/phone/phone_slate_fold_indigo.png', name: 'phone_slate_fold_indigo.png', alt: 'Foldable Indigo Slate Phone' },
    { src: '/items/phone/phone_slate_fold_lavender.png', name: 'phone_slate_fold_lavender.png', alt: 'Foldable Lavender Slate Phone' },
    { src: '/items/phone/phone_slate_fold_magenta.png', name: 'phone_slate_fold_magenta.png', alt: 'Foldable Magenta Slate Phone' },
    { src: '/items/phone/phone_slate_fold_rose.png', name: 'phone_slate_fold_rose.png', alt: 'Foldable Rose Slate Phone' },
    { src: '/items/phone/phone_slate_fold_jetblack.png', name: 'phone_slate_fold_jetblack.png', alt: 'Foldable Jet Black Slate Phone' },
    { src: '/items/phone/phone_slate_fold_pearl.png', name: 'phone_slate_fold_pearl.png', alt: 'Foldable Pearl Slate Phone' },
    { src: '/items/phone/phone_slate_fold_ruby.png', name: 'phone_slate_fold_ruby.png', alt: 'Foldable Ruby Slate Phone' },
    { src: '/items/phone/phone_slate_fold_sapphire.png', name: 'phone_slate_fold_sapphire.png', alt: 'Foldable Sapphire Slate Phone' },
    { src: '/items/phone/phone_slate_fold_blackgold.png', name: 'phone_slate_fold_blackgold.png', alt: 'Foldable Black & Gold Slate Phone' },
    { src: '/items/phone/phone_slate_fold_whitegold.png', name: 'phone_slate_fold_whitegold.png', alt: 'Foldable White & Gold Slate Phone' },
    { src: '/items/phone/phone_slate_fold_leather_brown.png', name: 'phone_slate_fold_leather_brown.png', alt: 'Foldable Brown Leather Slate Phone' },
    { src: '/items/phone/phone_slate_fold_leather_black.png', name: 'phone_slate_fold_leather_black.png', alt: 'Foldable Black Leather Slate Phone' },
    { src: '/items/phone/phone_slate_fold_leather_tan.png', name: 'phone_slate_fold_leather_tan.png', alt: 'Foldable Tan Leather Slate Phone' },
    { src: '/items/phone/phone_case.png', name: 'phone_case.png', alt: 'Phone Case' },
    { src: '/items/phone/sim_card.png', name: 'sim_card.png', alt: 'SIM Card' },
  ]"
/>

The files are named after the items, so ox_inventory picks them up automatically with no `image` field needed. Foldables are drawn standing half open, so the four kinds are easy to tell apart in a slot. `phone_case.png` goes with the [phone case item](#phone-cases), and `sim_card.png` is only needed if you turn on [unique phones](/resources/phone/unique-phones); see below.

## <span class="step-num">4</span> Add Your API Keys

Third-party keys live in `configs/server/apikeys.lua`, which is deliberately excluded from the client download. Set them before you start the phone for the first time:

| Key | Purpose |
|---|---|
| `Giphy` | The Messages GIF picker. Free key from developers.giphy.com; left blank the picker shows a setup hint |
| `FivemanageMedia` | **Required** for the Camera, Photos and Voice Memos apps on the default provider. Photo, video, and voice-note uploads go through fivemanage.com. Use a Fivemanage token of type **Media**. Left blank, the uploader falls back to the legacy `sd_fivemanage_key` convar; with neither set, capture UI still opens but nothing uploads or saves |
| `QboxCdn` | Only used when you switch the media provider to Qbox (see [below](#choosing-a-media-provider)). A token from the [Qbox Dashboard](https://dashboard.qbox.re) CDN. Left blank, the uploader falls back to the `sd_qbox_cdn_key` convar |
| `FiveMeshCdn` | Only used when you switch the media provider to FiveMesh (see [below](#choosing-a-media-provider)). A Server API Key (`fm_server_...`) or a Developer API Key (`fm_live_...`) with `cdn:write` from [app.fivemesh.io](https://app.fivemesh.io). Left blank, the uploader falls back to the `sd_fivemesh_cdn_key` convar, set with `set` (never `setr` or `sets`) so the key stays on the server |

::: warning The media apps need a media key
Camera photos and videos, Photos uploads, and Voice Memos all need somewhere to store their files. Without a key for whichever provider you are on, those apps open but captures never upload or save. On the default provider, create a free token in the [Fivemanage](https://refer.fivemanage.com/samuel) dashboard: open the **Tokens** tab, click Create Token, and pick token type **Media**. The rest of the phone works fine without it.
:::

<div align="center" style="margin: 2.5rem 0; padding: 2rem 1rem; border: 1px solid var(--vp-c-divider); border-radius: 14px;">

<a href="https://refer.fivemanage.com/samuel" target="_blank" rel="noreferrer"><img src="/fivemanage-banner.png" alt="Fivemanage" width="360" style="border-radius: 10px;" /></a>

<h3 style="border: 0; margin: 0.75rem 0 0.5rem;">Media hosting for the phone</h3>

Photos, camera clips and voice memos upload to **[Fivemanage](https://refer.fivemanage.com/samuel)** and come back as fast CDN URLs, so you never run your own media server. Required for those apps: in the dashboard, open the **Tokens** tab, create a token of type **Media**, and drop it into `FivemanageMedia`.

<a href="https://refer.fivemanage.com/samuel" target="_blank" rel="noreferrer"><img src="https://img.shields.io/badge/Get%20started%20with%20Fivemanage-%E2%86%92-0D0D0D?style=for-the-badge" alt="Get started with Fivemanage" /></a>

</div>

### Choosing a media provider

Uploads go to **Fivemanage** out of the box. If you already pay for a [Qbox Dashboard](https://dashboard.qbox.re) plan or use [FiveMesh](https://app.fivemesh.io), you can send them there instead. It is the same set of apps either way, only the destination changes.

<div style="display: flex; flex-wrap: wrap; gap: 14px; margin: 1.25rem 0 1.5rem;">
<a href="https://dashboard.qbox.re" target="_blank" rel="noreferrer" style="flex: 1 1 240px; display: flex; align-items: center; gap: 16px; padding: 14px 18px; border: 1px solid var(--vp-c-divider); border-radius: 14px; background: var(--vp-c-bg-soft); text-decoration: none; color: inherit;"><img src="/qbox-logo.png" alt="Qbox" style="height: 52px; width: auto; flex-shrink: 0;" /><span style="line-height: 1.45;"><strong style="color: var(--vp-c-text-1);">Qbox CDN</strong><br /><span style="font-size: 13px; color: var(--vp-c-text-2);">Part of the Qbox Dashboard. 2 GB free, paid tiers up to 120 GB.</span></span></a>
<a href="https://app.fivemesh.io" target="_blank" rel="noreferrer" style="flex: 1 1 240px; display: flex; align-items: center; gap: 16px; padding: 14px 18px; border: 1px solid var(--vp-c-divider); border-radius: 14px; background: var(--vp-c-bg-soft); text-decoration: none; color: inherit;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 12px; background: #111111; flex-shrink: 0;"><img src="/fivemesh-logo.svg" alt="FiveMesh" style="height: 30px; width: auto;" /></span><span style="line-height: 1.45;"><strong style="color: var(--vp-c-text-1);">FiveMesh CDN</strong><br /><span style="font-size: 13px; color: var(--vp-c-text-2);">Cloud infrastructure for FiveM servers. Supports direct uploads.</span></span></a>
</div>

```lua
-- configs/photos.lua
Provider = 'fivemanage',   -- 'fivemanage' (default), 'qbox' or 'fivemesh'
```

```lua
-- configs/server/apikeys.lua
FivemanageMedia = 'your-fivemanage-media-token',
QboxCdn         = 'your-qbox-cdn-token',
FiveMeshCdn     = 'your-fivemesh-api-key',
```

To get a Qbox token: sign in at [dashboard.qbox.re](https://dashboard.qbox.re) with Discord, open **CDN → API**, and generate one. The free tier includes 2 GB of storage; paid tiers go up to 120 GB. Uploaded files come back as `https://r2.qbox.re/...` URLs, and a single file may be up to 100 MB.

To get a FiveMesh key: sign in at [app.fivemesh.io](https://app.fivemesh.io), enable CDN, and generate a Server API Key (`fm_server_...`) or a Developer API Key (`fm_live_...`) with the `cdn:write` permission. Uploads land in the folder set by `FiveMeshPath` in `configs/photos.lua`: `phone` by default, nested folders such as `phone/production` work, and an empty string uses the CDN root. If you restrict the key to certain CDN paths, include that folder.

::: tip Only `'qbox'` and `'fivemesh'` switch it
Anything other than `'qbox'` or `'fivemesh'`, including a typo, keeps uploads on Fivemanage, so your media never quietly moves somewhere you did not choose. Whichever provider is active, the server prints a startup warning naming it if its key is missing.
:::

Each key is only read by its own provider, so it is safe to leave all of them filled in while you try one out. Every app that uploads (Camera, Photos, Voice Memos, bodycams, Photogram and Weazel News) follows the same switch.

#### Direct uploads (optional)

By default every upload goes through your game server first, where `UploadLimits` in `configs/photos.lua` applies to every byte before anything reaches the CDN. Setting `AllowDirectUpload = true` in the same file lets supported uploads go straight from the player's phone to the CDN instead, which keeps large clips off the game network. It is off by default.

- **FiveMesh:** each direct upload gets a short-lived link for a single file, with a size limit, allowed file types and its own folder, and the server checks the uploaded file before saving it. Supported uploads fall back to the server route if a direct upload fails.
- **Fivemanage:** read the warning above `AllowDirectUpload` in `configs/photos.lua` before turning it on. A Fivemanage upload link can be used for any number of uploads of any size until it expires, so a modified client could fill your storage during that window.
- **Qbox:** always uploads through your server, so the setting changes nothing.

## <span class="step-num">5</span> Video Calls Across Networks (Optional TURN) {#_5-turn-on-video-calls-turn}

::: tip This step is optional
Video calls work without it. Skip it and most calls still connect. Set it up and the calls that
cannot connect directly work too.
:::

Video calls send their picture **directly between the two players**. To find each other, both
phones ask a public **STUN** server (Google's, free, built in) for their public address. STUN only
introduces the two players and carries no video, so nobody pays for it. After that the picture
goes straight from one player to the other.

That direct connection works on most home connections, including two players on different
networks. It fails when one of the two is on a network that blocks it, such as:

- **carrier-grade NAT**, where an internet provider shares one public address between many customers
- a **mobile hotspot**
- a strict **uni, work or public** network

For those players a **TURN** relay carries the picture instead. The phone always tries the direct
route first and only falls back to the relay when that fails, so calls that can connect directly
never touch it. lb-phone works the same way: STUN by default, Cloudflare TURN as an option.

Without a relay, a call that cannot connect directly is easy to mistake for a bug: the call
connects, the timer runs, the audio works (it goes through your voice resource), each player sees
their own camera perfectly, and the other person's half of the screen stays black.

The relay covers **video calls** and the **nearby-voice capture** that camera clips record. It does
**not** touch Photogram Live, Vibez Live or bodycams: broadcasts are one-to-many and take their own
[relay](./live-video) instead of TURN, and bodycams are rendered on the watching terminal and send no
video at all.

### The easy way: Cloudflare (free tier)

::: warning Needs sd-phone v0.9.10 or newer
On **v0.9.9 and older**, video calls do not read the Cloudflare convars: they only accept a fixed
relay through `sd_phone_turn_*`. If you are on an older build, either update, or use
[the fixed-relay option below](#the-alternative-your-own-turn-server). The Cloudflare pair still
works on older builds for camera-clip audio, Photogram Live and bodycams, just not for calls.
:::

sd-phone talks to Cloudflare's TURN service directly, so you only paste four values (a TURN key
here, then the [cost cap](#cap-the-cost)'s two) and it handles the rest, including refreshing
credentials before they expire.

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) (a free account is fine).
2. In the sidebar open **Realtime**, then the **TURN** tab.
3. Click **Create TURN key** and give it any name, for example `sd-phone`.
4. Cloudflare shows a **Turn Token ID** and a **API Token**. Copy both now; the API token is only
   shown once.
5. Put them in your `server.cfg` with `set`, exactly as below, and restart. Read
   [Keep the keys private](#keep-the-keys-private) before you share your config with anyone.

```cfg
set sd_cf_turn_token_id  "paste-the-turn-token-id"
set sd_cf_turn_api_token "paste-the-api-token"
```

`configs/voice.lua` already has `Turn.Provider = 'cloudflare'` switched on. Then add the two values
for the [cost cap](#cap-the-cost) below: until they are set the phone keeps the relay off, so it
can never bill you past the free allowance.

**What it costs.** The key lives on your own Cloudflare account, which gets **1,000 GB of relayed
traffic free every month**. Past that Cloudflare charges $0.05 per GB
([Cloudflare's pricing](https://developers.cloudflare.com/realtime/sfu/pricing/)). Only calls that
actually go through the relay count, and only the data Cloudflare sends out to players. A relayed
video call at full quality uses roughly 3 GB an hour, so the free allowance covers a few hundred
hours of relayed calls a month. Calls that connect directly cost nothing, and the
[cap](#cap-the-cost) below stops the relay before it ever goes past the free allowance.

**You set these once and never touch them again.** The two values are a long-lived key, not a
password that expires. The phone uses them to give each player a relay login of their own the first
time they need one, lasting at most two hours. It renews the login well before it lapses, so a call
always starts with at least an hour on it, and a login copied out of the game stops working within
two hours. Nothing to rotate, nothing to renew.

::: tip How do I know it worked?
While no relay is configured, sd-phone prints a reminder in your server console at boot. It is
only a reminder and switches nothing off. If you are happy running without a relay, silence it with
`WarnAboutTurn = false` in `configs/phone.lua`. With the Cloudflare key set but not the cap's two
values, a red line says the relay is off. Once all four are set, the console prints
`TURN cap on: … GB of 990 GB used in the last 31 days` instead.
To test the relay you need two players on **different** internet connections, not two clients on
one PC, and at least one of them on a network that blocks direct connections. Two ordinary home
connections usually connect directly and never touch the relay.
:::

### Cap the cost {#cap-the-cost}

Cloudflare has no setting that stops TURN at the free 1,000 GB, so the phone does it for you. Every
5 minutes it reads how much your account relayed over the last 31 days. At the cap it stops handing
out relay logins and revokes the ones already out: calls already on the relay end within about five
minutes, new calls connect directly only, the same as running without TURN. Relaying turns back on
by itself once older usage drops out of the 31-day window.

The cap is on by default, and the Cloudflare relay only runs once it can read your usage. It needs
two more values from Cloudflare:

1. Your **account ID**: the long string in the dashboard's address bar, straight after
   `dash.cloudflare.com/`.
2. An **API token** that can read your usage: open **My Profile → API Tokens → Create Token →
   Create Custom Token**, add the permission **Account → Account Analytics → Read**, choose your
   account under **Account Resources**, and create it. Copy the token; it is only shown once.

```cfg
set sd_cf_account_id      "paste-the-account-id"
set sd_cf_analytics_token "paste-the-analytics-token"
```

The cap is `Turn.MonthlyCapGB` in `configs/voice.lua`: **990 GB** by default, which leaves room
under the free 1,000 GB for the few minutes between checks and the calls still finishing. Set it
lower if you like. `0` turns the cap off and relays with no limit, so Cloudflare bills you for
anything past the free allowance.

- With the cap working, the server console prints `TURN cap on: … GB of 990 GB used in the last 31
  days` shortly after start. Run `sdphone:turn` in the server console to check the usage any time.
- It counts the **last 31 days** rather than the calendar month, so every Cloudflare billing month
  stays under the cap whatever day yours starts on.
- If the usage cannot be read (a wrong token or account ID, or no reading for 30 minutes), the
  phone stops relaying rather than relay blind, and the console says why.
- Without the two values the Cloudflare relay stays off and the server says so at boot. Set them
  from the console while the server runs and the relay comes on at the next check, or right away
  with `sdphone:turn`.
- With the cap on, relay logins last at most two hours whatever `Turn.TtlSeconds` says, so a login
  copied out of the game cannot keep relaying long after the cap trips.
- It counts every TURN key on the account. If the same account also uses Cloudflare's Realtime SFU
  for something else, that shares the 1,000 GB and is not counted here.

### Keep the keys private {#keep-the-keys-private}

The TURN key is the one that can cost money. Anyone holding its token ID and API token can make
their own relay logins on your account, and the cap cannot stop them: it only controls the logins
the phone hands out. sd-phone keeps all four values on the server. Players only ever receive a relay
login of their own (at most two hours long while the cap is on), and the console never prints a key.

- Set them with `set`, exactly as shown above. Never use `setr`, which sends the value to every
  player's game, or `sets`, which publishes it in the server list.
- Keep `server.cfg` out of screenshots, tickets and Discord. Anyone who can open it (txAdmin's
  config editor, FTP, your host's panel) can read the keys. So can every server script you run, the
  same as your database password, so only run resources you trust.
- Give the analytics token nothing but **Account Analytics: Read** on your one account. It can read
  your account's statistics but cannot spend or change anything. For extra safety, set **Client IP
  Address Filtering** while creating it to your FiveM server's public IP, so a copied token is
  useless anywhere else. If your server's IP ever changes, the cap can no longer read usage, so the
  relay turns off and the console says why.
- If a key leaks, replace it. For the TURN key, delete it under **Realtime → TURN** and create a new
  one. For the analytics token, roll it under **My Profile → API Tokens**. Put the new values in
  `server.cfg` and restart.

### The alternative: your own TURN server

Running [coturn](https://github.com/coturn/coturn)? Give it a `static-auth-secret` and sd-phone issues
every player a login of their own that expires, so nothing worth copying sits in the game. A relay
on a server you already rent costs nothing beyond that server's bandwidth. It can also sit
alongside the Cloudflare pair as an extra relay. It covers **video calls only**: the nearby-voice
capture in camera clips uses just the Cloudflare pair.

```cfg
set sd_phone_turn_url    "turn:turn.example.com:3478"
set sd_phone_turn_secret "the static-auth-secret from turnserver.conf"
```

A provider that only gives you a **fixed** username and password, such as
[Metered](https://www.metered.ca/stun-turn), uses this pair instead. It is one login shared by every
player, which anyone can copy out of the game, so the server warns about it at boot:

```cfg
set sd_phone_turn_url        "turn:turn.example.com:3478"
set sd_phone_turn_username   "your-username"
set sd_phone_turn_credential "your-password"
```

::: warning Do not paste a generated Cloudflare or Twilio credential here
These three convars are for a relay with a **fixed** password that you control, such as your own
coturn box. Cloudflare and Twilio hand out credentials that expire within a day, and these convars
have no way to renew one, so a pasted value would stop working overnight.

That is not a reason to avoid Cloudflare: use the `sd_cf_turn_*` pair in the section above instead,
where the phone renews credentials for you and you never have to touch them.
:::

::: tip Running Photogram Live or Vibez Live? That is a separate setup
Live broadcasts do not use TURN. They go through their own relay, and without it a stream cuts out
for anyone not on the streamer's network. The steps are on the [Live Broadcasts](./live-video) page,
under [Set up the relay](./live-video#step-2-set-up-the-relay-stops-the-cutting-out). Bodycams need
nothing extra.
:::

## <span class="step-num">6</span> Start the Resource

To load the resource, either restart your server entirely, or run the following in your **server console** (F8 or txAdmin live console):

```cfg
refresh
ensure sd-phone
```

## Optional item setup

### SIM tray button (only for `SimTray`)

Skip this unless you are running [unique phones](/resources/phone/unique-phones) with `SimTray = true`, where the SIM is a physical card dragged into the phone. In every other mode the phone item above is complete as-is.

On **one_inventory** there is nothing to add: sd-phone puts the **SIM Tray** entry on every phone item itself. On **ox_inventory**, using the phone opens the phone, so the tray needs its own right-click entry. Add a `buttons` field to **each** phone item:

```lua
buttons = {
    { label = 'SIM Tray', action = function(slot) exports['sd-phone']:openSimTray(slot) end },
},
```

Which gives you, for example:

```lua
['phone_black'] = {
    label = 'Phone',
    weight = 190,
    stack = false,
    consume = 0,
    server = { export = 'sd-phone.usePhone_black' },
    buttons = {
        { label = 'SIM Tray', action = function(slot) exports['sd-phone']:openSimTray(slot) end },
    }
},
```

Note the comma added after `server = { ... }` once a field follows it. Repeat for every phone item you added; an item without the entry simply has no way to reach its tray.

`buttons` is an ox_inventory feature; one_inventory lets a resource register the entry itself instead, which is why it needs no edit. Leaving the entry in place on a server that later switches away from tray mode is harmless, since [`openSimTray`](/resources/phone/exports-client#opensimtray) is a no-op outside it.

### Phone store

From 1.1.2 the case stores' clerks also sell the phones themselves, so a server has somewhere to buy every phone item without a shop script of its own. Each clerk carries two options: **Buy a Phone** and **Customise Your Phone & Case**. Without a target resource the phone store opens with <kbd>G</kbd> (the case studio stays on <kbd>E</kbd>).

The store lists every phone item in `configs/phone.lua` `Items`, sorted into Classic, Slate, Foldable and Foldable Slate, each with its inventory picture and price. A bought phone is the plain item in the player's pockets, the same as one given by any other script.

Everything is set in `configs/phonestore.lua`:

```lua
return {
    Enabled = true,                  -- false: the clerks only sell cases
    Accounts = { 'bank', 'cash' },   -- what a phone can be paid from; the first is picked when the store opens
    Prices = {                       -- by kind; a kind left out is not sold
        classic   = 750,
        slate     = 900,
        fold      = 1500,
        slatefold = 1700,
    },
    Items = {                        -- a price of its own for single items; false: not sold
        phone_blackgold = 1500,
        phone_whitegold = 1500,
    },
}
```

The stores themselves are the case stores (`Stores` in `configs/cases.lua`): the two Digital Dens and, from 1.1.2, the LifeInvader office's front doors. Their blip reads "Phone Store & Cases" (`Blip.label`), or `Blip.casesLabel` when the phone store is switched off. With `Cases.Enabled = false` there are no stores, so there is no phone store either.

The item pictures are sd-phone's own `images/` folder, which the resource now serves to its page, so nothing has to be copied for the store to show them.

To open the store from another script while the player stands at one, call `exports['sd-phone']:openPhoneStore()` on the client; `exports['sd-phone']:closePhoneStore()` closes it. The server refuses a purchase made away from every store.

### Phone cases

Players design and buy phone cases at case stores in the world: a clerk outside two Digital Den shops by default (`Stores` in `configs/cases.lua`, with the price list and blip). Talking to the clerk opens a 3D customiser for the phone the player is holding: case colour, pattern, accessory, charm, and up to six stickers that can be placed, sized and turned anywhere on the back. Set `Enabled = false` in that file to switch cases off altogether.

A bought case is a `phone_case` item with the design stored on it, so it can be given, traded or sold like anything else. It belongs to the phone it is fitted to: each phone a player carries keeps its own case, and the case a phone had comes back as an item when another goes on.

Add the item. On **ox_inventory**, in `data/items.lua`:

```lua
['phone_case'] = {
    label = 'Phone Case',
    weight = 40,
    stack = false,   -- every case carries its own design
    close = true,
    consume = 0,     -- required: sd-phone takes the item itself when the case goes on
    description = 'A phone case. Use it to put it on your phone.',
    server = { export = 'sd-phone.usePhone_case' },
    buttons = {
        { label = 'Put On a Phone', action = function(slot) exports['sd-phone']:fitPhoneCase(slot) end },
    },
},
```

and give each phone item a button for its own case, next to the SIM Tray one if you have it:

```lua
buttons = {
    { label = 'Phone Case', action = function(slot) exports['sd-phone']:openPhoneCaseMenu(slot) end },
},
```

Right-clicking a case then offers **Put On a Phone** (a list when the player carries several phones), and right-clicking a phone offers **Phone Case**: take off the one it has, or fit one from the pockets.

On **qb-core / qbx_core**, in `shared/items.lua`:

```lua
phone_case = { name = 'phone_case', label = 'Phone Case', weight = 40, type = 'item', image = 'phone_case.png', unique = true, useable = true, shouldClose = true, description = 'A phone case. Use it to put it on your phone.' },
```

Inventories without buttons on their items get the same lists from the `/phonecase` command (`Command` in `configs/cases.lua`). Using the case item works everywhere: with one phone it goes straight on, with several the player picks. A case can also be taken off in Settings, Phone Case, on the phone itself.

The case models, the store's studio room and the stickers are streamed by [sd-phone-props](https://github.com/Samuels-Development/sd-phone-props), so keep it up to date alongside sd-phone.

To hand a player a ready-made case from another script, give the item with the design as its data:

```lua
exports.ox_inventory:AddItem(source, 'phone_case', 1, {
    case = { style = 'leather', color = 4, charm = 'heart', charmColor = 17 },
    description = 'Leather case, heart charm',
})
```

### SIM card item (optional)

Only needed if you turn on [unique phones](/resources/phone/unique-phones) in `configs/uniqueandsim.lua` (off by default), where phone numbers live on SIM items instead of characters. Not needed in the `BuiltInNumbers` variant, where phones mint their own numbers. Copy `sim_card.png` from sd-phone's `images/` folder into `ox_inventory/web/images/` like the phone icons, then add the item:

::: code-group

```lua [ox_inventory]
['sim_card'] = {
    label = 'SIM Card',
    weight = 5,
    stack = false,
    close = true,
    consume = 0, -- required: sd-phone consumes the item itself on install
    server = { export = 'sd-phone.useSim_card' }
},
```

```lua [qb-core / qbx_core]
['sim_card'] = { name = 'sim_card', label = 'SIM Card', weight = 5, type = 'item', image = 'sim_card.png', unique = true, useable = true, shouldClose = true, description = 'A SIM card. Install it in a phone to get a number.' },
```

```sql [ESX]
INSERT INTO `items` (`name`, `label`, `weight`, `rare`, `can_remove`) VALUES
  ('sim_card', 'SIM Card', 5, 0, 1);
```

:::

That's the whole integration. Sell or spawn `sim_card` anywhere you like — an ox_inventory shop, a loot table, an admin give — and a blank card **activates itself on first use**, minting a fresh registered number on the spot. The `giveSimCard` export exists only for special cases (character-bound SIMs or hardcoded numbers), and `ActivateBlankSims = false` in `configs/uniqueandsim.lua` disables self-activation if you want every SIM to come through it.

## Convars

| Convar | Default | Purpose |
|---|---|---|
| `sd_fivemanage_key` | empty | Legacy location for the Fivemanage media token; prefer `configs/server/apikeys.lua` |
| `sd_qbox_cdn_key` | empty | The Qbox CDN token, when `Provider = 'qbox'`; prefer `configs/server/apikeys.lua` |
| `sd_phone_lbcompat` | `true` | The [lb-phone compatibility layer](./lb-phone-compatibility); set `false` to disable |
| `sd_cf_turn_token_id`<br>`sd_cf_turn_api_token` | empty | Optional Cloudflare TURN relay for players who cannot connect directly, used by the WebRTC features: video calls and nearby-voice capture in camera clips. Live broadcasts and bodycams do not use it. See [step 5](#_5-turn-on-video-calls-turn) |
| `sd_cf_account_id`<br>`sd_cf_analytics_token` | empty | Needed for the Cloudflare relay. Your Cloudflare account ID and an API token with **Account Analytics: Read**, so the phone can [cap TURN usage](#cap-the-cost) under the free allowance. Without them the Cloudflare relay stays off, unless `Turn.MonthlyCapGB = 0` |
| `sd_phone_turn_url`<br>`sd_phone_turn_secret` | empty | Optional. Your own coturn server, with its `static-auth-secret`: every player gets their own expiring login. Video calls only. Used in addition to the above |
| `sd_phone_turn_url`<br>`sd_phone_turn_username`<br>`sd_phone_turn_credential` | empty | Optional. A TURN server with one fixed login (Metered), used in addition to the above. Video calls only. Shared by every player, so the server warns about it |

All of these are optional. With none of them set, the phone uses public STUN only. Most video calls
and nearby voices still connect directly, including between different home connections, and
recordings always capture the player's own microphone. Players on networks that block direct
connections (carrier-grade NAT, hotspots, strict networks) get a black picture in video calls and
miss nearby voices in camera clips. A relay fixes that.

## Migrating from lb-phone

If the server previously ran lb-phone, the built-in importer carries player data over (numbers, passcodes, contacts, call history, blocked numbers, SMS including groups, photos, notes):

```
sdphone:migrate dry   # preview, writes nothing
sdphone:migrate       # import, idempotent and marker-guarded
```

Third-party lb-phone integrations keep working through the [compatibility layer](./lb-phone-compatibility) without edits.
