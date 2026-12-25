# Realtor, Buying & Selling

Every house for sale is on one realtor page. Players reach it at the house's own porch, at the agency desk, on a realtor tablet or through a player realtor. Realtors work from a Dynasty 8 tablet in their hands: they sell to the client beside them at the price they agree, for cash or on a mortgage, and the agency keeps its own account. Tower flats are not on this market. They are sold at the tower's [front desk](./apartments#the-front-desk).

## The Realtor Page

The page shows a list of every house for sale beside a map of San Andreas (satellite or atlas). Each house has a pin with its price where it stands. Pins that are close together gather into a bubble that zooms in on them.

- Search a street or an area.
- Sort by price, size, value per m² or distance.
- Filter by budget, storeys, a garage, a basement or a photo, or narrow the list to an area.

A listing shows:

- Its photos. A house without one shows a white 3D model of the house.
- What it has: floor area, storeys, basement and garage.
- Its price, per m², against what it last sold for, and how far away it is.
- Its sales and price history, and the agency's remarks.
- Its floor plan: the walk-in pack's ground floor, with the street door at the bottom.

From a listing a player can:

- Set a **GPS route**. A blip also flashes on the house for a while.
- **Look at it from the street**. The camera goes to the house and turns round it. Drag to look about, scroll to move closer.
- **Buy it**, where buying is allowed, or **ask for a realtor**.

## Ways to Buy

| Way | Setting | How it works |
|-----|---------|--------------|
| At the door | `Buy.Door` | The porch prompt of a house for sale opens its listing. |
| At the agency | `Buy.Office` | A ped at a desk, with a blip. Anyone looks through the listings and buys there. |
| On a tablet | `Items.Who = 'anyone'` | Anyone with a realtor tablet item looks through the listings on it. |
| From a realtor | `Job.Enabled` | A player with the realtor job sells the house to the client beside them, for cash or on a [mortgage](#mortgages). |

With `Buy.OnlyWhenNoAgents = true` players can buy by themselves only while no realtor is on duty. Turn `Buy.Door` and `Buy.Office` off and only realtors sell houses.

A property is paid for from `Properties.Account`. A character may own up to `Properties.MaxOwned` properties. With `Doors.LockOnPurchase = true` a property is bought with its doors locked.

## The Agency Desk

The agency is a ped standing at each position in `Office.Locations`. The default is in front of the offices on West Eclipse Boulevard in West Vinewood. The map has no Dynasty 8 office of its own, so move the desk into your agency's MLO if you have one. Positions are `vec4(x, y, z, heading)`.

Players use the ped through the target resource, or through a prompt when none runs.

## Player Realtors

Players with a job in `Job.Jobs` (`realestate` from grade 0 by default) are realtors. With `Job.OnDuty = true` they must be on duty. They open their agent page:

- With a **realtor tablet item** from their inventory. See [The Tablet](#the-tablet).
- Through the `OpenRealtor` and `OpenAgency` exports, from a radial menu or another tablet. See [Exports](./developers#client-exports).
- With `/realtor`, only when `Command.Enabled = true`. The command is off by default.

To sell a house:

1. The realtor picks a house and a client from the players within `Job.Reach` metres, nearest first.
2. They set a price. Any whole dollar amount is allowed up to `Job.MaxPrice`, but never more than `Job.MaxDiscount` (25 %) under the list price, nor under `Agency.MinPrice`. Set `Job.PriceRange = { 0.90, 1.25 }` to keep prices between 90 % and 125 % of the list price instead.
3. They offer it for cash, or on a [mortgage](#mortgages).
4. The client sees the house and the offer on their own screen and has `Job.OfferTime` seconds to buy it or turn it down.
5. When the client buys, the realtor is paid `Job.Commission` of the price and the rest goes into the [agency's account](#the-agency-s-account).

After a sale the realtor hands the keys over in person when the two are still close: the realtor holds them out and the client takes them (`Handover`, its clips are in `sd-housing-assets` 1.2.0). It never holds anyone up: when either of them is busy or too far apart, the client is just told they have the keys.

The server raises the event `sd-housing:server:realtorSale` on every realtor sale. See [Events](./developers#events).

## The Tablet

Realtors hold their page on a Dynasty 8 tablet: they take it out, the camera eases down onto its screen, and they work it with the mouse. Escape puts it away, right click goes back. In a vehicle the page opens full screen instead.

There are two tablet items, one per style:

| Item | Style |
|------|-------|
| `realtor_tablet` | Dynasty green metal |
| `realtor_tablet_folio` | In a stitched leather folio |

A realtor on duty who uses one gets their agent page. Anyone else gets the listings, every home for sale with its sheet and floor plan, while `Items.Who = 'anyone'`. With `Items.Who = 'realtors'` they are told they can't use it. Every use is checked on the server. Add the items to your inventory as [Installation, step 5](./installation#_5-add-items) shows. The tablet's models are in `sd-housing-assets` 1.2.0; without them the page opens on the monitor.

### Control Centre

The right side of the tablet's status bar (signal, wifi, battery) opens the Control Centre, tapped or pulled down:

- **Brightness**, and **auto-brightness**: the screen dims itself after dark (`Tablet.Brightness`).
- **Light, dark or auto**. Switching spreads the new theme as a soft circle from where you tapped.
- **Lock** the screen. A tap or a swipe up unlocks it.
- The battery, time and date.

Each player's settings are kept on their own game. `Tablet.ControlCentre = false` turns it off, and light or dark is picked in the page's top bar instead.

A realtor's own page starts with the Dynasty 8 logo for about three seconds the first time, and again after `Boot.AfterMinutes` without opening it. A click skips it.

## Listing Photos

Listing photos are taken in game by an admin, from the admin panel:

- The **Properties** tab photographs every listing, or only the ones without a photo.
- A property's drawer photographs that one house, or takes what the admin sees with **From where I stand**.

The camera finds the front of the house from the street by itself, sets the hour and weather from `Photos` on that client only, and keeps other peds out of the picture.

Realtors take their own photos too: **Take photo** on a listing's sheet in the tablet puts them behind a camera where they look. The mouse aims, the wheel zooms and a click takes it. A listing keeps up to `Camera.PerListing` (8) photos, and a realtor must be within `Camera.Range` metres of the house. Whoever took a photo, the agency's managers and admins can delete it.

## AirShare

**Share** on a listing sends its floor plan and photos to the phone of a player beside the realtor (within `Share.Range`, with their phone out). They take them into their phone's gallery or turn them down.

- With sd-phone, the images go through sd-phone.
- Phones that let another resource fill their gallery (17mov_Phone, RoadPhone, npwd, qb-phone) get them there.
- Other phones get them by mail, or as a notification with the link.

A gallery keeps web links, so each image is uploaded once. `Share.Upload = 'auto'` uploads through sd-phone when it runs, else with your own Fivemanage key. Put the key in your `server.cfg`:

```cfg
set sd_housing_fivemanage_key "your-key"
```

Use `set`, never `setr`: the key is a secret. With neither sd-phone nor a key, sharing images is off and the realtor is told why.

## Mortgages

With `Mortgage.Enabled = true` a realtor may offer a house on a mortgage instead of cash. The agency lends the rest of the price:

- The buyer pays a part down at once, at least `Mortgage.MinDown` (20 %) of the price.
- The realtor picks a plan from `Mortgage.Terms`: how many payments.
- The rate is the agency's, set by its managers between `Rates.Min` and `Rates.Max` %. It is interest over the whole loan, not a yearly rate. The client sees the whole plan on the offer before they buy.

A payment is taken from the owner's bank by itself every `Mortgage.Period` (7 days, real time), or on their next join when they are away. They can pay early, or pay it all off, from the house's own page.

A missed payment is late. The owner is warned when it falls due, while it stays unpaid and on the last day. Still unpaid `Mortgage.Grace` (7 days) after it fell due, the house is taken back: its stash and safes are emptied, its decor and keys removed, and it goes back on the agency's market. What was paid is not given back.

While a mortgage is open the house can't be sold back or given away. Payments pause while the agency has no account, and the time the server was off is added back, so nobody loses a house for either. `Mortgage.MaxOpen` (1) is how many mortgages one person may have open.

## Asking for a Realtor

While realtors are on duty, a client asks for one from the page's top bar, a listing or the porch menu. Every realtor on duty sees the request at once, with a count on the page and the tablet and a notification when the page is down. The first to take it gets a waypoint to the client, and the client is told who is coming.

A request lapses after `Requests.Expire` (5 minutes) untaken, and closes `Requests.Claimed` (15 minutes) after it was taken, or when the realtor makes the client an offer.

## The Agency

With `Agency.Enabled = true` realtors have an Agency page:

- **Overview**: your commission and sales this week and month, where you stand, the agency's sales and account, and the stock by area.
- **My week**: your commission against last week's, the homes you sold and where you stand among the realtors. The week starts at `Agency.WeekStart`.
- **Portfolio**: the houses nobody owns are the agency's stock. Job grade `Agency.ManageGrade` (3) and above set a house's list price (between `Agency.MinPrice` and `Agency.MaxPrice`), put it on the market or hold it back, feature it and write its remarks.
- **Sales**: every sale in the ledger: what the house was listed at, what it went for and who sold it.
- **Team**: the realtors.

### The Agency's Account

What a buyer pays less the realtor's commission, and every mortgage payment, goes into the agency's account. `Agency.Account` sets where it is kept:

| Value | Where the money is |
|-------|--------------------|
| `'sd-housing'` | Its own account, kept by sd-housing, with a log of every movement. The default. |
| `'bridge'` | The job's society account in your banking resource: sd-banking, qb-banking, Renewed-Banking, qbx_management, qb-management or esx_addonaccount, found by itself. The log is still kept. |
| `false` | None. A sale's agency share leaves the economy, and there are no mortgages. |

### The Boss Menu

Managers (`Agency.ManageGrade` and above) also get:

- **Staff**: everyone on the job, on duty or not, with this week's sales. Hire someone standing within `Staff.Reach` metres (they must accept), move people up or down to any grade up to the manager's own, or let them go.
- **Account**: the balance and its log, and the staff log. Put money in from the manager's bank, take it out (`Staff.Withdraw`), or pay a bonus of up to `Staff.Bonus` to someone on the staff.
- **Mortgages**: the rate, every mortgage, and who is behind.

## Live Settings

An admin turns these on and off in `/housingadmin`, on the **Realtor** tab, without a restart. The config's value is the default, and an admin's choice overrides it until it is reset.

| Switch | Config | When off |
|--------|--------|----------|
| The `/realtor` command | `Command.Enabled` | The command is refused. |
| The tablet items | `Items.Enabled` | The items can't be used. |
| Who may use them | `Items.Who` | `anyone` or `realtors`. |
| The start screen | `Boot.Enabled` | No logo. |
| Mortgages | `Mortgage.Enabled` | No new mortgage offers. Open mortgages keep running. |
| Asking for a realtor | `Requests.Enabled` | Clients can't ask, and open requests close. |
| The key handover | `Handover.Enabled` | No handover after a sale. |
| Hiring | `Agency.Staff.Hire` | Managers can't hire. Promoting and letting go stay. |

The rest of the tab shows each agency's account and staff, the last 30 days' sales, the mortgages, the clients waiting for a realtor and the stock. No money moves from it.

## Browsing Anywhere

With `Anywhere = true` anyone may open the listings anywhere with the command or the export. Buying still follows the `Buy` settings.

## Selling and Giving Away

From the property page or the home panel, an owner can:

- **Sell to the market** for `Properties.SellBack` of the price (60 % by default). `SellBack = 0` turns selling off. What happens to the decor is set by `Decor.OnSale`: `'refund'` removes it and pays the refund share to the seller, `'keep'` leaves it for the next owner, `'clear'` removes it with nothing back.
- **Give it away** to another player.

::: warning The agency pays when a house is sold back
The money comes out of the account of the agency that sold the house. If the account is short, the sale is refused.

- Recommended: keep money in the account from the boss menu.
- Or set `Agency.Account = false` in `configs/shared/realtor.lua`. The money then comes from nowhere, and mortgages are off.
:::

Neither is possible while the house has an open mortgage. Letters and parcels go with the household when a house changes hands. The mailbox stays with the house.

## Configuration

`configs/shared/realtor.lua`, the main options:

| Option | Default | Description |
|--------|---------|-------------|
| `Name` | `'Dynasty 8'` | The agency's name, on the page and the office blip. |
| `Buy.Door` / `Buy.Office` | `true` / `true` | Players may buy by themselves at the house's porch / the agency desk. |
| `Buy.OnlyWhenNoAgents` | `true` | Players buy by themselves only while no realtor is on duty. |
| `Office.Enabled` | `true` | The agency desk. `Office.Locations`, `Model`, `Scenario`, `Distance` and `Blip` place it. |
| `Job.Enabled` | `true` | Player realtors. |
| `Job.Jobs` | `{ realestate = 0 }` | Job name and lowest grade. |
| `Job.OnDuty` | `true` | Only while on duty. |
| `Job.Commission` | `0.10` | The realtor's share of the price. |
| `Job.PriceRange` | `false` | `false`: any price up to `MaxPrice`. `{ 0.90, 1.25 }`: a share of the list price. |
| `Job.MaxPrice` | `50000000` | The most a realtor may ask. |
| `Job.MaxDiscount` | `0.25` | The most a realtor may knock off the list price. `false`: no floor but `Agency.MinPrice`. |
| `Job.Reach` / `Job.OfferTime` | `6.0` / `90` | Metres the client may stand from the realtor / seconds they have to answer. |
| `Handover.Enabled` | `true` | The keys handed over after a sale. |
| `Tablet.Enabled` | `true` | Realtors on foot hold their page on the tablet. |
| `Tablet.Style` | `'plain'` | `'plain'` or `'folio'`, when no item says which. |
| `Tablet.Brightness` | `{ Day = 1.0, Night = 0.68, Min = 0.35, Max = 1.0 }` | How bright the screen is by day and night, and the range a player may set. |
| `Tablet.ControlCentre` | `true` | The Control Centre. |
| `Boot.Enabled` / `Boot.AfterMinutes` | `true` / `30` | The start screen, and how long until it plays again. |
| `Agency.Enabled` | `true` | The realtors' Agency page. |
| `Agency.ManageGrade` | `3` | The lowest job grade that runs the agency. |
| `Agency.Account` | `'sd-housing'` | Where the agency's money is kept: `'sd-housing'`, `'bridge'` or `false`. |
| `Agency.MinPrice` / `Agency.MaxPrice` | `1000` / `50000000` | Limits for a list price. |
| `Agency.Staff` | | The boss menu: `Hire`, `Reach`, `Grade`, `Withdraw`, `Bonus`, `OfferTime`. |
| `Mortgage.Enabled` | `true` | Mortgages. |
| `Mortgage.MinDown` | `20` | The least a buyer puts down, % of the price. |
| `Mortgage.Terms` | `{ 4, 8, 12 }` | The plans a realtor may offer: how many payments. |
| `Mortgage.Rates` | `{ Min = 2, Max = 15, Default = 6 }` | Interest over the whole loan, %. |
| `Mortgage.Period` / `Mortgage.Grace` | 7 days / 7 days | Time between payments / before a missed one loses the house. |
| `Mortgage.CommissionOn` | `'price'` | The realtor's commission on the full price, or `'down'`: on the down payment only. |
| `Requests.Enabled` | `true` | Clients may ask for a realtor. |
| `Command.Name` / `Command.Enabled` | `'realtor'` / `false` | The `/realtor` command, off by default. |
| `Anywhere` | `false` | Anyone may browse the listings anywhere. |
| `Items.Enabled` | `true` | The tablet items. |
| `Items.Who` | `'anyone'` | `'anyone'` or `'realtors'`. |
| `Items.List` | `{ realtor_tablet = 'plain', realtor_tablet_folio = 'folio' }` | Item names and their tablet style. |
| `Photos.Hour`, `Photos.Weather`, `Photos.Fov` | `'auto'`, `'CLEAR'`, `50.0` | How the admin's listing photos are taken. `'auto'` picks an hour around midday by the way the house faces, or set 0 to 23. |
| `Camera.Enabled` | `true` | Realtors' own photos. `PerListing`, `Range`, `Width`, `Quality`, `Fov` set them up. |
| `Share.Enabled` | `true` | AirShare. |
| `Share.Upload` | `'auto'` | `'auto'`, `'sd-phone'`, `'fivemanage'` or `false`. |
| `Share.Range` | `10.0` | Metres from the realtor a player may stand to be offered a share. |

See the [full file](./full-config-realtor).
