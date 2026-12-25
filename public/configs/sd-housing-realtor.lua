-- The realtor: every house for sale on one page - its photo, its floor plan, how big it is, where it is on the map of
-- San Andreas - with the way there (a GPS route), a look at it from the street, and buying it. Two ways in, each on or
-- off: the agency (a ped at a desk anyone walks up to and looks through the listings with) and realtors (players with
-- a job, who sell a house to the client beside them at a price they agree, and are paid a commission on it).
return {
    Name = 'Dynasty 8', -- the agency, at the top of the page and on the office's blip

    -- Where a player may buy a house by themselves, without a realtor. Both off: only realtors sell houses.
    Buy = {
        Door = true, -- at the house's own porch (it opens the house's listing)
        Office = true, -- at the agency's desk
        -- true: only while no realtor is on duty. With one on, they are who sells houses; with none, nobody is left
        -- unable to buy a home.
        OnlyWhenNoAgents = true,
    },

    -- The agency: a ped at a desk where anyone looks through every house for sale.
    Office = {
        Enabled = true,
        -- Where each desk's agent stands (as /coords reads a ped: x, y, z, heading). The map has no Dynasty 8 office of
        -- its own; put it in your agency's MLO if you have one.
        Locations = {
            vec4(-703.5, 256.8, 80.59, 185.0), -- in front of the offices on West Eclipse Blvd, West Vinewood
        },
        Model = 'cs_debra', -- the agent at the desk
        Scenario = 'WORLD_HUMAN_CLIPBOARD', -- what they do while they wait (false: stand)
        Distance = 2.2, -- metres from the ped the prompt shows (or the target option reaches)
        Blip = { Sprite = 374, Color = 2, Scale = 0.8 }, -- false: no blip
    },

    -- Realtors: players with one of these jobs (name = lowest grade) open the agent page anywhere - with the command, or
    -- exports['sd-housing']:OpenRealtor() from a radial or a tablet (docs/realtor.md, Exports) - and sell a house to a
    -- player beside them: the client sees the house on their own screen with the offer, and buys it or turns it down.
    Job = {
        Enabled = true,
        Jobs = { realestate = 0 },
        OnDuty = true, -- only while on duty
        Commission = 0.10, -- the realtor's share of the sale price, paid into their account when the client buys
        -- What a realtor may ask. false: any price (from $1 up to MaxPrice). { 0.90, 1.25 }: from 90 % to 125 % of the
        -- house's list price (and never over MaxPrice).
        PriceRange = false,
        MaxPrice = 50000000, -- the most a realtor may ask for a house, whatever PriceRange says
        -- The most a realtor may knock off a house's list price: an offer can't go below list x (1 - MaxDiscount), nor
        -- below Agency.MinPrice. false: no discount floor (Agency.MinPrice still holds). PriceRange, when set, still
        -- applies on top.
        MaxDiscount = 0.25,
        Reach = 6.0, -- metres the client may stand from the realtor: to be offered a house, and to buy it
        OfferTime = 90, -- seconds the client has to answer
    },

    -- The keys handed over: when a realtor sells a house to a client and the two are still close, the realtor holds out
    -- the keys and the client takes them, looks at them and pockets them (two clips made for it, tools/handover: the
    -- client steps in front of the realtor first). It is only a ceremony after the sale - the house is the client's
    -- already - and it never holds anyone up: when either of them is busy (a page or menu open, in a vehicle, hurt,
    -- falling, swimming, cuffed), moves off, the two are too far apart or on different levels, or there is no room for
    -- the client in front of the realtor (a wall, a ledge, something between them), the client is just told they have
    -- the keys. Its clips are in sd-housing-assets (stream/handover); without them the game's own give/take pair is used.
    Handover = {
        Enabled = true,
        Distance = 3.5, -- metres: the realtor and the client within this of each other when the sale goes through
        MaxRise = 0.8, -- metres between their feet at most (stairs, a kerb, a porch step)
        Walk = 3.0, -- seconds the client has to walk into place in front of the realtor: else no handover
        Cooldown = 30, -- seconds: a player takes part in a handover at most this often
    },

    -- The realtor's tablet: a realtor on foot has their page on a Dynasty 8 tablet in their hands rather than on the
    -- monitor - they take it out, the camera eases down onto its screen, and the page runs on it, worked with the mouse
    -- (Escape puts it away, right click goes back). In a vehicle, and for anyone who is not a realtor (the desk, a
    -- porch), the page opens on the monitor as before. Its models are in sd-housing-assets (stream/tablet); without them
    -- the page opens on the monitor too.
    Tablet = {
        Enabled = true,
        Style = 'plain', -- 'plain': Dynasty green anodised metal; 'folio': in a stitched brown leather case
        Camera = true, -- false: no camera onto the screen (the player looks at the tablet in their hands themselves)
        Fov = 38.0, -- the camera's field of view (degrees, vertical)
        Fill = 0.8, -- how much of the monitor's height the screen takes
        EaseMs = 650, -- ms the camera takes onto the tablet and back
        -- How bright the screen is drawn (0-1): at noon and at night (Day, Night: it dims itself after dark, as a real one
        -- does), and the range a player may set it to in the Control Centre: Min the darkest (0.2-0.9, so never black),
        -- Max the brightest (at most 1, the page's own white, so never blown out).
        Brightness = { Day = 1.0, Night = 0.68, Min = 0.35, Max = 1.0 },
        -- The Control Centre: the right side of the screen's status bar (signal, wifi, battery) opens it, tapped or pulled
        -- down - the brightness and auto-brightness, light or dark, the lock screen. Each player's settings are kept on
        -- their own client. On the tablet, and on its page full screen in a vehicle. false: none (light or dark is picked
        -- in the page's top bar instead).
        ControlCentre = true,
        -- The page is drawn over the screen unlit, as a real screen looks: the game's light (the sun on the glass, a bright
        -- sky or snow reflected in it) never washes it out. false: only the screen model's own texture, lit by the game.
        Unlit = true,
        Follow = true, -- the tablet moved with the hand by the script, so the page never trails the glass (false: attached)
        Steady = true, -- the hold held still while the tablet is up, so small type never shimmers (false: the hands sway)
        -- How much of the curve that corrects the page's colours for the game's tone mapping it gets (0-1): 1 the whole
        -- curve (measured on a lit screen: right with Unlit = false), less to lift the greys, 0 or false none.
        Tone = 0.85,
        Saturation = 1.08, -- how strong the page's colours are: 1 as designed, more for punchier colours (1.2 at most)
    },

    -- The start screen: the Dynasty 8 logo drawn as a realtor's own page starts (their tablet, their agent page, the
    -- agency's page, the desk when a realtor uses it) - about three seconds, a click skips it. It plays the first time a
    -- player ever opens it, and again once it has not been open for AfterMinutes of real time. Never for a client: a
    -- porch, an offer, the desk to someone who is not a realtor. (Each player's light or dark choice is kept the same way,
    -- on their own client.)
    Boot = {
        Enabled = true,
        AfterMinutes = 30,
    },

    -- The agency: the realtors' own page (the Agency tab of theirs). The houses nobody owns are its stock; every sale
    -- goes in its ledger - what it was listed at, what it went for, who sold it - and its figures are of that.
    Agency = {
        Enabled = true,
        -- The lowest job grade that runs it: sets a house's list price, puts it on the market or holds it back, features
        -- it and writes its remarks. Every realtor sees the stock, the sales and the team.
        ManageGrade = 3,
        -- Where the agency's money is kept - what a buyer pays less the realtor's commission, a mortgage's payments, what
        -- its managers put in or take out:
        --   'sd-housing' its own account, kept by sd-housing (a balance and a log of every movement: who, what, how much,
        --                why), run from the boss menu and the exports (docs/realtor.md, "The agency's account")
        --   'bridge'     the job's society account in a banking resource, found by itself: sd-banking, qb-banking,
        --                Renewed-Banking, qbx_management, qb-management or esx_addonaccount (the log is still kept)
        --   false        none: a sale's agency share leaves the economy, and there are no mortgages
        Account = 'sd-housing',
        Society = true, -- (older configs) false: the same as Account = false
        Job = nil, -- the job whose account a sale made without a realtor goes to (nil: the first of Job.Jobs)
        MinPrice = 1000, -- what a list price may be set between
        MaxPrice = 50000000,
        -- When the agency's week starts (My week, the team's standings): Day 1 Monday ... 7 Sunday, at Hour, the
        -- server's own clock.
        WeekStart = { Day = 1, Hour = 0 },
        -- The boss menu, for ManageGrade and up: the staff, the account, the mortgages. Nobody is ever moved above the
        -- grade of the manager doing it, and every change is kept in the agency's staff log.
        Staff = {
            Enabled = true,
            Hire = true, -- managers may hire (false: they still move people up or down and let them go). Live: admin panel
            Reach = 3.0, -- metres: how near someone must stand to be hired
            Grade = 0, -- the grade someone hired starts at
            Withdraw = true, -- managers may take money out of the account into their own bank. false: deposits only
            Bonus = 250000, -- the most one bonus may be (paid out of the account to someone on the staff who is on)
            OfferTime = 30, -- seconds someone offered a job has to accept it (nothing changes until they do)
        },
    },

    -- Mortgages: a realtor may offer one instead of cash (the agent page's offer). The agency lends the rest of the price:
    -- the buyer pays a part down at once, then a payment every Period, taken from their bank by itself (on their next
    -- join when they are away; they may pay early, or all of it, from the house's own page). A payment still unpaid
    -- Grace after it fell due loses them the house - it goes back on the agency's market with everything in it gone, as
    -- when sold - and they are warned by phone and mail when it falls due, half way through the grace and on its last
    -- day. The down payment and every payment go into the agency's account (Agency.Account must not be false). While
    -- one is open the house can't be sold back or given away. false (Enabled): cash only.
    Mortgage = {
        Enabled = true,
        MinDown = 20, -- the least a buyer puts down, % of the price (never less than the realtor's commission)
        Terms = { 4, 8, 12 }, -- the plans a realtor may offer: how many payments
        Rates = { Min = 2, Max = 15, Default = 6 }, -- interest over the whole loan, %: the managers set it between Min and Max
        Period = 7 * 24 * 3600, -- seconds between payments (real time, counted across restarts)
        Grace = 7 * 24 * 3600, -- seconds a missed payment may stay unpaid before the house is taken back
        -- The realtor's commission on a mortgage sale: 'price' (on the full price, paid at once out of the down payment)
        -- or 'down' (on the down payment only)
        CommissionOn = 'price',
        MaxOpen = 1, -- how many mortgages one person may have open at once
        Check = 60, -- seconds between the server's looks at what has fallen due
    },

    -- Asking for a realtor: while realtors are on duty (and Buy.OnlyWhenNoAgents keeps clients from buying alone), a
    -- client at a house's door, on a listing or at the desk asks for one. Every realtor on duty sees it at once, on the
    -- page and the tablet (a notification when it is put away); the first to take it gets a waypoint to the client, and
    -- the client is told who is coming.
    Requests = {
        Enabled = true,
        Expire = 300, -- seconds a request waits for a realtor before it lapses
        Claimed = 900, -- seconds a taken one lasts (the realtor on their way) before it is closed
        Cooldown = 30, -- seconds before a client may ask again once theirs is cancelled, lapsed or closed
    },

    -- The command: opens the agent page for a realtor (on their tablet when on foot); for anyone else only with Anywhere.
    -- Off by default - the tablet items and the exports (docs/realtor.md) are the usual ways in. Switchable live from the
    -- admin panel's Realtor tab (that overrides Enabled); it is registered the first time it is on, so a server that
    -- keeps it off never has /realtor taken. Name = false (or Command = false): no command at all, whatever the panel says.
    Command = {
        Name = 'realtor',
        Enabled = false,
    },
    Anywhere = false, -- true: anyone may look through the listings anywhere (command, export); buying is still as Buy says

    -- The tablet items: using one takes the tablet out, in that item's style ('plain': the Dynasty green metal one;
    -- 'folio': in its leather case). A realtor on duty gets their agent page on it; anyone else (Who = 'anyone') the
    -- listings - every house for sale, its sheet and plan, and asking for a realtor. Who = 'realtors': anyone else is told
    -- they can't use it. Both switchable live from the admin panel's Realtor tab. The items must be in the inventory:
    -- install/ox_inventory_items.lua for ox_inventory (its pictures: install/images/), install/qb_items.lua and
    -- install/esx_items.sql otherwise (docs/realtor.md, "The tablet items").
    Items = {
        Enabled = true,
        Who = 'anyone', -- 'anyone' | 'realtors'
        List = {
            realtor_tablet = 'plain',
            realtor_tablet_folio = 'folio',
        },
    },

    -- Every listing's photo is taken in the game by an admin: the admin panel's Properties tab, or a property's drawer.
    -- The camera finds the house's front from the street by itself and takes it at this hour, under this weather, with
    -- no snow on the ground whatever the server's weather is.
    Photos = {
        Hour = 'auto', -- 'auto': midday (10:30-15:00), earlier for a front that looks east, later for one that looks west; or 0-23
        Weather = 'CLEAR', -- CLEAR is sunny and soft; EXTRASUNNY is brighter and harsher
        Fov = 50.0,
        Inside = 4, -- photos of a walk-in house's inside an admin's shoot adds to its listing (a storey each, then a second of a big one); 0: none
        InsideFov = 60.0, -- the lens inside (vertical degrees): wide, as rooms are photographed
    },

    -- A realtor's own photos of a listing: on its sheet in the tablet, Take photo puts the realtor behind a camera where
    -- they look (the mouse aims, the wheel zooms, a click takes it). Each one is kept with the listing on the server and
    -- shown on its sheet beside the white model. Realtors (and admins, config.Admin.EditAce) take them; whoever took one,
    -- the agency's managers and admins delete them.
    Camera = {
        Enabled = true,
        PerListing = 8, -- photos a listing keeps at most
        Range = 150.0, -- metres from the house (its door, or inside it) a realtor must be to photograph it; false: anywhere
        Width = 1280, -- the photo's width in pixels (16:9: 1280 x 720); the list's small copy is 480 wide
        Quality = 0.84, -- JPEG quality, 0.5-0.95
        Fov = { Min = 18.0, Max = 80.0, Start = 50.0 }, -- the lens: how far the wheel zooms in and out, and where it starts
    },

    -- AirShare: Share on a listing sends its floor plan and photos to the phone of a player beside the realtor, who takes
    -- them into their phone's gallery or turns them down. With sd-phone it is sd-phone's own AirShare; with another phone
    -- a prompt of this resource's, and the image saved the way that phone allows (bridge/server/phone.lua: a gallery
    -- where it has one, else mail). A gallery keeps web links, so each image is uploaded once and its link kept: through
    -- sd-phone (its uploadMedia) when sd-phone runs, else with this server's own Fivemanage key, the convar
    -- sd_housing_fivemanage_key in server.cfg - `set`, never `setr`: it is a secret, and this file goes to every client.
    -- With neither, sharing images is off, and the realtor is told why.
    Share = {
        Enabled = true,
        Range = 10.0, -- metres: the players offered (with their phone out) stand within this of the realtor
        Upload = 'auto', -- 'auto' (sd-phone, else the key) | 'sd-phone' | 'fivemanage' | false (no uploads: sharing off)
        Expire = 60, -- seconds the recipient has to answer this resource's prompt (sd-phone's own lasts 60 too)
        Cooldown = 4, -- seconds between two shares from one realtor
        ListSelf = false, -- true: the realtor is listed in their own share sheet, to try the whole flow alone (testing)
    },
}
